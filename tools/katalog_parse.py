"""Fragenkatalog Amateurfunk 2009 (Fernmeldebüro) -> katalog/fragen.json

Eingabe: Ausgabe von `pdftotext -layout amateur_fragen.pdf` (siehe docs/quelle/README.md).
Nur die Teile für die Klassen 3 und 4 werden übernommen (Klasse-1-Technik 3.1 wird übersprungen).
Wo das PDF Nummern oder Zeilen verschiebt, korrigiert KORREKTUREN gezielt – jede mit Begründung.
"""
import json, re, sys

src, out = sys.argv[1], sys.argv[2]
lines = open(src, encoding='utf-8').read().replace('\f', '\n').split('\n')

HEAD = [
    (re.compile(r'^\s*1\.\s*Rechtliche Bestimmungen für alle Bewilligungsklassen\s*$'), 'R'),
    (re.compile(r'^\s*2\.1\s+Betrieb und Fertigkeiten'), 'B14'),
    (re.compile(r'^\s*2\.2\.\s+Betrieb und Fertigkeiten'), 'B3'),
    (re.compile(r'^\s*3\.1\.\s+Technische Grundlagen – Bewilligungsklasse 1\s*$'), None),  # Klasse 1: nicht übernehmen
    (re.compile(r'^\s*3\.1\.\s+Technische Grundlagen – Bewilligungsklasse 3 und 4'), 'T34'),
]
NOISE = re.compile(r'^\s*(Fragenkatalog Amateurfunk 2009|Seite \d+ von \d+|Bundesministerium.*|2\.\s*Betrieb und Fertigkeiten|3\.\s*Technische Grundlagen)\s*$')
Q = re.compile(r'^\s{0,3}(\d{2,3})(?:\s{2,}(.*))?$')

LIST = re.compile(r'^\s{9}-|^\s{18,}\S')   # Aufzählungszeile oder deren Fortsetzung
CLOSED = re.compile(r'[?.)!:]\s*$')

def closed(b):
    return bool(b['zeilen']) and bool(CLOSED.search(b['zeilen'][-1])) and not b.get('offen')

teil = None; started = False; fragen = []; cur = None; pending = None
for line in lines:
    for rx, t in HEAD:
        if rx.match(line):
            teil = t; started = True; cur = None; pending = None; break
    else:
        if not started or teil is None or NOISE.match(line) or not line.strip():
            continue
        m = Q.match(line)
        if m:
            text = [m.group(2).strip()] if m.group(2) else []
            if pending is not None:
                # Die Nummer steht im PDF auf der 2. Zeile (oder mitten in der Liste): gehört zur begonnenen Frage
                pending['nr'] = int(m.group(1)); pending['zeilen'] += text
                fragen.append(pending); cur = pending; pending = None
            else:
                cur = {'teil': teil, 'nr': int(m.group(1)), 'zeilen': text}
                fragen.append(cur)
            continue
        z = line.strip()
        target = pending if pending is not None else cur
        if LIST.match(line) and target is not None:
            target['zeilen'].append(z); target['offen'] = False
        elif pending is not None:
            pending['zeilen'].append(z)
        elif cur is not None and not closed(cur):
            cur['zeilen'].append(z)
        else:
            pending = {'teil': teil, 'nr': None, 'zeilen': [z]}

# Gezielte Korrekturen, wo die Satzzeichen-Regel nicht greift (Zeile ohne Satzzeichen vor der nächsten Frage)
ABK = [  # B14-42: zweispaltige Tabelle ohne Aufzählungszeichen, Nummer mitten in der Tabelle
    'BK engl. break (Aufforderung zur Unterbrechung)', 'CQ an alle (Funkstellen)', 'CW engl. continuous wave / Telegraphie',
    'DE von', 'K kommen', 'PSE engl. please / bitte',
    'RST Rapport (R = engl. Readability / Lesbarkeit; S = engl. Signalstrengh / Lautstärke; T = engl. Tonequality / Signalqualität, nur für CW)',
    'R engl. roger / verstanden', 'N engl. no / nein', 'UR engl your / dein, deine', 'FB engl. faible / gut',
    'DX Weitverbindung', 'RPT engl. Repeat / wiederholen', 'HW engl. how? / wie?',
    'CL engl. close / für „ich schließe die Funkstelle“',
]
KORREKTUREN = {
    # 39 endet ohne Satzzeichen; die nächste Zeile ist schon Frage 40 (Nummer auf ihrer 2. Zeile)
    ('B14', 39): ['Was verstehen Sie unter UTC (GMT) - Zusammenhang zu Lokalzeit, Sommerzeit'],
    ('B14', 40): ['Nennen Sie die konkreten Frequenzbereiche, die dem Amateurfunkdienst in den jeweiligen',
                  'Frequenzbändern zugewiesen sind (5 Beispiele)'],
    ('B14', 42): ['Was bedeuten die folgenden Abkürzungen? (5 Abkürzungen aus der folgenden Liste)'] + ['- ' + a for a in ABK],
    ('B14', 43): ['Wie wirkt sich Polarisationsfading auf den Kurzwellenbetrieb aus?'],
    # B3-27 läuft über zwei Zeilen („… Q - Gruppen:“ / „QSO - QSY - QRL.“); die 2. Zeile gehört zu 27, nicht zu 28
    ('B3', 27): ['Erklären Sie die Bedeutung der auch im Sprechfunk verwendeten Q - Gruppen: QSO - QSY - QRL.'],
    ('B3', 28): ['analog : QRM - QRB - QSB'],
}
for f in fragen:
    f.pop('offen', None)
    if (f['teil'], f['nr']) in KORREKTUREN: f['zeilen'] = KORREKTUREN[(f['teil'], f['nr'])]

# Zusammenfügen: Aufzählungen („- QRM …“) als eigene Zeilen behalten, Fließtext verbinden
for f in fragen:
    text, liste = [], []
    for z in f.pop('zeilen'):
        if z.startswith('-') or liste:
            if z.startswith('-'): liste.append(z.lstrip('- ').strip())
            elif liste: liste[-1] += ' ' + z
        else:
            text.append(z)
    f['frage'] = re.sub(r'\s+', ' ', ' '.join(text)).strip()
    if liste: f['liste'] = [re.sub(r'\s+', ' ', x) for x in liste]

def bereinigen(t):
    t = t.replace('u n d', 'und')                     # im PDF gesperrt gedruckt (Betonung)
    t = re.sub(r'\s+([?.,)])', r'\1', t)               # „30 MHz ?“ -> „30 MHz?“
    t = re.sub(r'\(\s+', '(', t)
    t = t.replace('\xad', '')                         # weiches Trennzeichen aus dem PDF
    return t.strip()

daten = {
    'quelle': {
        'titel': 'Fragenkatalog Amateurfunk 2009',
        'herausgeber': 'Fernmeldebüro (damals BMVIT)',
        'url': 'https://www.fb.gv.at/Pruefungen/fragenkataloge.html',
        'abgerufen': '2026-12-07',
        'hinweis': 'Wortlaut übernommen; nur die Teile für die Bewilligungsklassen 3 und 4. Erzeugt mit tools/katalog_parse.py.',
    },
    'fragen': [],
}
for f in fragen:
    e = {'id': f"{f['teil']}-{f['nr']:02d}", 'teil': f['teil'], 'nr': f['nr'], 'frage': bereinigen(f['frage'])}
    if 'liste' in f:
        e['liste'] = []
        for x in f['liste']:
            k, _, rest = bereinigen(x).partition(' ')
            e['liste'].append({'kuerzel': k, 'bedeutung': rest.rstrip(',').strip()})
    daten['fragen'].append(e)
json.dump(daten, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
fragen = daten['fragen']
from collections import Counter
print(Counter(f['teil'] for f in fragen))
for t in ['R', 'B14', 'B3', 'T34']:
    nrs = [f['nr'] for f in fragen if f['teil'] == t]
    print(t, 'fehlend:', sorted(set(range(1, max(nrs)+1)) - set(nrs)), 'doppelt:', [n for n, c in Counter(nrs).items() if c > 1],
          'leer:', [f['nr'] for f in fragen if f['teil'] == t and not f['frage']])
