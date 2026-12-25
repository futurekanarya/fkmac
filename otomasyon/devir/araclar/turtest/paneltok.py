import sqlite3,glob,hashlib,time,sys,secrets
d=sys.argv[1];t=secrets.token_hex(32)
for f in glob.glob(d+'/.wrangler/state/v3/d1/miniflare-D1DatabaseObject/*.sqlite'):
    if 'metadata' in f:continue
    c=sqlite3.connect(f,timeout=10);c.execute('CREATE TABLE IF NOT EXISTS panel_oturum (th TEXT PRIMARY KEY, bitis INTEGER NOT NULL)');c.execute('INSERT INTO panel_oturum VALUES (?,?)',(hashlib.sha256(t.encode()).hexdigest(),int(time.time())+86400));c.commit();c.close()
print(t)
