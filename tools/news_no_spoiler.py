# 2026-12-10 一次性整理農情報（NEWS_ISSUES_2025）：
# 1. 報紙裡的「全年最高／最低……」改成「今年以來……」，出刊當下就知道整年的最高最低等於劇透。
#    原本是全年最高（低），那到出刊日為止也一定是最高（低），所以改完的說法一定正確。
# 2. 指定的期數挪出刊日（dayIdx 跟著改），照日期重排、期數重編。
# 用法：python3 tools/news_no_spoiler.py index.html
import re, sys, datetime
p = sys.argv[1]
s = open(p, encoding='utf-8').read()
i = s.index('const NEWS_ISSUES_2025 = [') + len('const NEWS_ISSUES_2025 = [')
j = s.index('\n];', i)
body = s[i:j]
reps = [('全年最親民', '今年以來最親民'), ('全年最高', '今年以來最高'), ('全年最低', '今年以來最低'),
        ('全年高點', '今年以來高點'), ('全年低點', '今年以來低點'), ('全年谷底', '今年以來谷底'),
        ('全年高峰', '今年以來高峰'), ('全年天價', '今年以來天價'), ('全年新高', '今年新高'), ('全年新低', '今年新低')]
for a, b in reps:
    body = body.replace(a, b)
moves = {'n07': '2025-06-16', 'n10': '2025-08-14'}
blocks = re.findall(r'\n  \{\n.*?\n  \},?', body, re.S)
assert ''.join(blocks) == body
out = []
for b in blocks:
    b = b.rstrip(',')
    nid = re.search(r"id: '(n\d+)'", b).group(1)
    if nid in moves:
        d = moves[nid]
        di = (datetime.date.fromisoformat(d) - datetime.date(2025, 1, 1)).days
        b, c = re.subn(r"date: '[^']+', dayIdx: \d+", f"date: '{d}', dayIdx: {di}", b); assert c == 1
    out.append((int(re.search(r"dayIdx: (\d+)", b).group(1)), b))
out.sort(key=lambda x: x[0])
assert len({d for d, _ in out}) == len(out), '有兩期同一天'
res = [re.sub(r"issueNo: '\d+'", f"issueNo: '{k+1:02d}'", b) for k, (d, b) in enumerate(out)]
open(p, 'w', encoding='utf-8').write(s[:i] + ','.join(res) + s[j:])
print('完成', p)
