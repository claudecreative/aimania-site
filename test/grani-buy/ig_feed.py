#!/usr/bin/env python3
"""公式サイトの「INSTAGRAM」に並べる投稿を作り直す。
   test/grani-creative/ig-src/ig-log.json の新しい順に12件 → test/grani-buy/ig/（小さい画像）と ig.json
   写真の投稿だけを並べる（漫画と動画は入れない）。
   使い方： python3 test/grani-buy/ig_feed.py   （投稿を記録したあとに実行して、一緒に commit する）"""
import json, os, re
from PIL import Image
R = os.path.dirname(os.path.abspath(__file__)); S = os.path.join(R, '..', 'grani-creative', 'ig-src'); O = os.path.join(R, 'ig')
SKIP = {'DhWmsHUTpal'}            # 季節が終わった投稿（クリスマス）
os.makedirs(O, exist_ok=True)
posts = json.load(open(os.path.join(S, 'ig-log.json'), encoding='utf-8'))['posts']
posts = sorted(posts, key=lambda p: (p['date'], str(p.get('slot') or 0)), reverse=True)
out = []
for p in posts:
    m = re.search(r'/(p|reel)/([\w-]+)', p.get('url') or '')
    if not m or m.group(2) in SKIP: continue
    i, f = m.group(2), p.get('file') or ''
    if p.get('type') in ('video', 'illustration', 'manga', 'model_manga'): continue   # ブランドの見た目をそろえるため、写真の投稿だけ
    cov = os.path.join(O, 'cover_' + i + '.jpg'); src = cov if os.path.exists(cov) else os.path.join(S, f)
    if not (src.lower().endswith(('.jpg', '.jpeg', '.png')) and os.path.exists(src)): continue
    t = os.path.join(O, i + '.jpg')
    if not os.path.exists(t):
        im = Image.open(src).convert('RGB'); w, h = im.size; r = 3 / 4
        cw, ch = (int(h * r), h) if w / h > r else (w, int(w / r)); l, tp = (w - cw) // 2, (h - ch) // 2
        im.crop((l, tp, l + cw, tp + ch)).resize((480, 640), Image.LANCZOS).save(t, quality=80, progressive=True)
    out.append({'u': 'https://www.instagram.com/' + ('reel/' if p.get('type') == 'video' else 'p/') + i + '/', 'i': i + '.jpg', 'v': 1 if p.get('type') == 'video' else 0, 't': (p.get('caption_head') or '').strip()[:40]})
    if len(out) == 12: break
json.dump(out, open(os.path.join(R, 'ig.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(out), '件', [x['i'] for x in out])
