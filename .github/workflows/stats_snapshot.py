#!/usr/bin/env python3
"""Instantané des compteurs CountAPI -> stats-snapshot.json (LECTURE SEULE).

Pourquoi : le navigateur peut bloquer countapi.mileshilliard.com (NordVPN
"Potential malware blocked", filtres DNS, etc.). GitHub Actions lit les
compteurs à la place du navigateur et publie un instantané JSON que l'outil
HTML « relance-de-l-analyse... » lit depuis GitHub Pages.

Les clés reprennent exactement le format du suivi v4 (voir suivi_v2.py) :
  ymc7k2x9_<ID>_total | _<AAAA-MM> | _<AAAA-MM-JJ>   (ID = GLOBAL ou id document)
  ymc7k2x9_D<NN>[_<AAAA-MM>][_<AAAA-MM-JJ>]          (paniers de postes, 00..63)
  ymc7k2x9_<doc>_D<NN>[_<AAAA-MM-JJ>]                (v4 : poste x fichier x date)

Fonctionnement incrémental : l'instantané précédent est rechargé ; seuls les
totaux, le mois courant et les jours récents sont relus. Un document
nouvellement actif est relu entièrement (backfill). En cas d'échec de lecture,
l'ancienne valeur est conservée (jamais remplacée par 0). Si plus de 20 % des
lectures échouent, l'instantané n'est PAS régénéré (le workflow échoue).

Usage : python3 stats_snapshot.py [--full]
"""
import datetime
import json
import os
import re
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from urllib.error import HTTPError
from urllib.parse import quote
from urllib.request import Request, urlopen

NS = 'ymc7k2x9'
API = 'https://countapi.mileshilliard.com/api/v1/get/'
START = datetime.date(2026, 11, 30)    # début du suivi (défaut de l'outil HTML)
OUT = 'stats-snapshot.json'
REF = 'STATISTIQUES_GITHUB.html'
WORKERS = 4                            # modestes : service gratuit, sans SLA
MAX_ERROR_RATIO = 0.20


def K(doc_id, sfx=None, sfx2=None):
    """Identique à la fonction K() de l'outil HTML."""
    k = NS + '_' + doc_id
    if sfx:
        k += '_' + sfx
    if sfx2:
        k += '_' + sfx2
    return k


def daterange(a, b):
    d = a
    while d <= b:
        yield d
        d += datetime.timedelta(days=1)


def mkey(d):
    return d.strftime('%Y-%m')


def months_between(a, b):
    out = []
    y, m = a.year, a.month
    while (y, m) <= (b.year, b.month):
        out.append('%04d-%02d' % (y, m))
        m += 1
        if m == 13:
            y, m = y + 1, 1
    return out


def load_doc_ids(path=REF):
    """Extrait les ids documents du même référentiel que l'outil HTML."""
    src = open(path, encoding='utf-8').read()
    m = re.search(r'(?:const|var)\s+DOCS\s*=\s*', src)
    if not m:
        raise RuntimeError('DOCS introuvable dans ' + path)
    end = src.index('];', m.end())
    raw = src[m.end():end + 1]
    try:
        rows = json.loads(raw)
    except ValueError:
        import ast
        rows = ast.literal_eval(raw)
    ids = [str(r[0]) for r in rows]
    if not ids:
        raise RuntimeError('référentiel vide')
    return ids


def fetch_one(key):
    """Retourne (valeur, None) ou (None, message_erreur). 404 = 0."""
    url = API + quote(key, safe='')
    err = 'erreur inconnue'
    for attempt in range(4):
        try:
            req = Request(url, headers={'User-Agent': 'stats-snapshot/1.0'})
            with urlopen(req, timeout=25) as r:
                data = json.loads(r.read().decode('utf-8'))
            return int(data.get('value') or 0), None
        except HTTPError as e:
            if e.code == 404:
                return 0, None
            err = 'HTTP %s' % e.code
            if e.code not in (429, 500, 502, 503):
                return None, err
        except Exception as e:  # réseau, timeout, JSON invalide...
            err = '%s: %s' % (type(e).__name__, e)
        time.sleep(2.0 * (attempt + 1))
    return None, err


def fetch_many(keys, workers=WORKERS):
    """Lecture parallèle. Retourne (valeurs, échecs)."""
    values, failures = {}, {}
    keys = list(dict.fromkeys(keys))
    if not keys:
        return values, failures

    def work(k):
        try:
            v, err = fetch_one(k)
        except Exception as e:  # une clé ne doit jamais faire échouer tout le lot
            v, err = None, '%s: %s' % (type(e).__name__, e)
        return k, v, err

    with ThreadPoolExecutor(max_workers=workers) as ex:
        for k, v, err in ex.map(work, keys):
            if err is None:
                values[k] = v
            else:
                failures[k] = err
    return values, failures


def generate(doc_ids, today, prev, full, fetch_fn=fetch_many):
    """Construit le nouvel instantané. Retourne (instantané, stats) ou (None, stats)."""
    prev = prev or {}
    prev_values = dict(prev.get('values') or {})
    prev_totals = dict(prev.get('totals') or {})
    incremental = bool(prev) and not full
    prev_end = None
    if incremental and prev.get('end'):
        prev_end = datetime.date.fromisoformat(prev['end'])

    all_days = list(daterange(START, today))
    all_months = months_between(START, today)
    if incremental and prev_end:
        # on relit le jour de la précédente génération (il peut encore bouger)
        fetch_days = [d for d in all_days if d >= prev_end]
        fetch_months = [m for m in all_months if m >= mkey(prev_end)]
    else:
        fetch_days = all_days
        fetch_months = all_months

    requested = 0
    failures = {}
    results = {}

    def stage(keys):
        nonlocal requested
        keys = list(dict.fromkeys(keys))
        requested += len(keys)
        vals, fails = fetch_fn(keys)
        results.update(vals)
        failures.update(fails)
        print('  lot de %d lectures : %d ok, %d échecs' % (len(keys), len(vals), len(fails)))

    # ---- étape 1 : total global + totaux de tous les documents ----
    print('Étape 1/3 : totaux (%d documents)...' % len(doc_ids))
    stage([K('GLOBAL', 'total')] + [K(d, 'total') for d in doc_ids])

    def total_of(doc_id):
        k = K(doc_id, 'total')
        if k in results:
            return results[k]
        return int(prev_totals.get(doc_id) or 0)  # repli si lecture en échec

    totals = {d: total_of(d) for d in doc_ids}
    active = {d for d in doc_ids if totals[d] > 0}
    prev_active = {d for d, t in prev_totals.items() if t}
    backfill = set() if incremental else set(active)
    if incremental:
        backfill = {d for d in active if d not in prev_active}
    changed = {d for d in active if d not in backfill and totals[d] != int(prev_totals.get(d) or 0)}
    print('Documents actifs : %d (nouveaux : %d, totaux modifiés : %d)'
          % (len(active), len(backfill), len(changed)))

    # ---- étape 2 : jours, mois, paniers, totaux v4 ----
    print('Étape 2/3 : jours, mois, paniers et compteurs v4...')
    keys = []
    # global
    keys += [K('GLOBAL', m) for m in fetch_months]
    keys += [K('GLOBAL', d.isoformat()) for d in fetch_days]
    # paniers de postes (clé de total SANS suffixe)
    for n in range(64):
        b = 'D%02d' % n
        keys.append(K(b))
        keys += [K(b, m) for m in fetch_months]
        keys += [K(b, d.isoformat()) for d in fetch_days]
    # documents actifs
    for d in sorted(active):
        days = all_days if d in backfill else fetch_days
        months = all_months if d in backfill else fetch_months
        keys.append(K(d, 'total'))
        keys += [K(d, m) for m in months]
        keys += [K(d, day.isoformat()) for day in days]
        if d in backfill or d in changed:
            keys += [K(d, 'D%02d' % n) for n in range(64)]
    stage(keys)

    # ---- étape 3 : dates v4 (poste x fichier x date) ----
    print('Étape 3/3 : dates v4...')

    def merged_value(k):
        if k in results:
            return results[k]
        return prev_values.get(k, 0)

    keys = []
    for d in sorted(active):
        if d not in backfill and d not in changed:
            continue  # total inchangé => aucune nouvelle visite => v4 inchangé
        paniers = [n for n in range(64) if merged_value(K(d, 'D%02d' % n)) > 0]
        if not paniers:
            continue
        if d in backfill:
            days = all_days
        else:
            days = fetch_days
        for n in paniers:
            keys += [K(d, 'D%02d' % n, day.isoformat()) for day in days]
    stage(keys)

    # ---- fusion ----
    if requested and len(failures) > MAX_ERROR_RATIO * requested:
        print('ÉCHEC : %d/%d lectures en erreur (> %d %%) : instantané non régénéré.'
              % (len(failures), requested, int(MAX_ERROR_RATIO * 100)))
        for k, e in list(failures.items())[:10]:
            print('   ', k, '->', e)
        return None, {'requested': requested, 'failures': failures}

    values = dict(prev_values)
    for k, v in results.items():
        if v > 0:
            values[k] = v
        else:
            values.pop(k, None)
    # les clés en échec conservent leur ancienne valeur (déjà dans values)

    out = {
        'generated': datetime.datetime.now(datetime.timezone.utc).replace(microsecond=0).isoformat().replace('+00:00', 'Z'),
        'start': START.isoformat(),
        'end': today.isoformat(),
        'mode': 'incremental' if incremental else 'full',
        'errors': len(failures),
        'totals': {d: totals[d] for d in sorted(totals)},
        'values': {k: values[k] for k in sorted(values)},
    }
    stats = {'requested': requested, 'failures': failures, 'active': len(active),
             'keys_stored': len(values)}
    return out, stats


def main():
    full = '--full' in sys.argv
    today = datetime.datetime.now(datetime.timezone.utc).date()
    doc_ids = load_doc_ids()
    print('%d documents dans le référentiel.' % len(doc_ids))
    probe = [K('GLOBAL', 'total'), K('D00'), K(doc_ids[0], 'total')]
    vals, fails = fetch_many(probe)
    print('Sonde CountAPI : %d/%d lectures réussies.' % (len(vals), len(probe)))
    for k, e in fails.items():
        print('    %s -> %s' % (k, e))
    if not vals:
        print('CountAPI injoignable depuis GitHub Actions : arrêt immédiat.')
        sys.exit(1)
    prev = None
    if os.path.exists(OUT) and not full:
        try:
            prev = json.load(open(OUT, encoding='utf-8'))
            print('Instantané précédent du %s rechargé (%d clés).'
                  % (prev.get('generated'), len(prev.get('values') or {})))
        except Exception as e:
            print('Instantané précédent illisible (%s) : reconstruction complète.' % e)
            prev = None
    out, stats = generate(doc_ids, today, prev, full)
    if out is None:
        sys.exit(1)
    with open(OUT, 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, separators=(',', ':'))
        f.write('\n')
    print('Instantané écrit : %s (%d clés non nulles, %d documents actifs, %d lectures, %d échecs)'
          % (OUT, stats['keys_stored'], stats['active'], stats['requested'], len(stats['failures'])))


if __name__ == '__main__':
    main()
