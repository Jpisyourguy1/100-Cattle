"""Turns QUESTIONS.md into src/data/questions.js. Run: python3 tools/build_questions.py"""
import json, re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
md = (root / 'QUESTIONS.md').read_text()

STYLE = [  # first keyword found in the card type wins
    ('video', 'video'), ('tv', 'tv'), ('fact', 'fact'), ('clipping', 'oldpaper'), ('newspaper ad', 'oldpaper'),
    ('app', 'app'), ('memo', 'memo'), ('law', 'memo'), ('military', 'memo'), ('poster', 'poster'),
    ('product', 'product'), ('ad /', 'product'), ('announcement', 'product'), ('travel', 'post'),
]
def style(t):
    t = t.lower()
    for k, s in STYLE:
        if k in t: return s
    return 'news'

def inline(s):  # tiny markdown → html for reveals
    s = s.replace('&', '&amp;').replace('<', '&lt;')
    return re.sub(r'\*(.+?)\*', r'<em>\1</em>', s)

days, qs = [], {}
for day in re.split(r'\n## Day \d+\n', md)[1:]:
    ids = []
    for block in re.split(r'\n### ', '\n' + day)[1:]:
        head, body = block.split('\n', 1)
        num, typ = [x.strip() for x in head.split('·', 1)]
        f = {}
        fakes = []
        for line in body.splitlines():
            m = re.match(r'- \*\*REAL:\*\* (.+)', line)
            if m: f['real'] = m.group(1)
            m = re.match(r'- FAKE: (.+)', line)
            if m: fakes.append(m.group(1))
            m = re.match(r'- \*\*Reveal:\*\* (.+)', line)
            if m: f['reveal'] = inline(m.group(1))
            m = re.match(r'- Sources: (.+)', line)
            if m: f['sources'] = [{'name': a, 'url': b} for a, b in re.findall(r'\[([^\]]+)\]\(([^)]+)\)', m.group(1))]
            m = re.match(r'- Art: (.+)', line)
            if m:
                f['art'] = [a.split() for a in m.group(1).split('|')]
            m = re.match(r'- Roast: (.+)', line)
            if m: f['roast'] = m.group(1)
        qid = num.lower()
        assert len(f.get('art', [])) == 3 and f.get('real') and len(fakes) == 2 and f.get('reveal') and f.get('sources') and f.get('roast'), qid
        qs[qid] = dict(type=typ, style=style(typ), real=f['real'], fakes=fakes, reveal=f['reveal'], sources=f['sources'], roast=f['roast'], art=f['art'])
        ids.append(qid)
    days.append(ids)

out = '// Made by tools/build_questions.py from QUESTIONS.md. Edit the .md, then rerun the script.\nwindow.CATTLE_Q = ' + json.dumps({'days': days, 'questions': qs}, ensure_ascii=False, indent=1) + ';\n'
(root / 'src/data/questions.js').write_text(out)
print(len(qs), 'questions,', len(days), 'days;', 'styles:', sorted({q["style"] for q in qs.values()}))
