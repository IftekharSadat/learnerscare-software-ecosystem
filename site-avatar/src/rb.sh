cd . && python3 - <<'PY'
t=open('site_tpl.js',encoding='utf-8').read();d=open('site_data.json',encoding='utf-8').read()
open('lc-site-avatar.js','w',encoding='utf-8').write(t.replace('/*DATA*/{}',d))
PY
node --check lc-site-avatar.js && echo "built OK (run test-site.js with jsdom: npm i jsdom)"
