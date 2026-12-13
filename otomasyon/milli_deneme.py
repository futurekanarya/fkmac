import re,sys,html,urllib.request,urllib.parse,http.cookiejar,os
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"
os.makedirs('ham',exist_ok=True)
for kid in sys.argv[1:]:
    cj=http.cookiejar.CookieJar();op=urllib.request.build_opener(urllib.request.HTTPCookieProcessor(cj))
    u=f'https://www.tff.org/Default.aspx?pageId=30&kisiId={kid}'
    r=op.open(urllib.request.Request(u,headers={'User-Agent':UA,'Accept-Language':'tr-TR'}),timeout=40);s=r.read().decode('cp1254','replace')
    f={}
    for m in re.finditer(r'<input[^>]*type="hidden"[^>]*>',s):
        t=m.group(0);n=re.search(r'name="([^"]+)"',t);v=re.search(r'value="([^"]*)"',t)
        if n: f[html.unescape(n.group(1))]=html.unescape(v.group(1)) if v else ''
    T='ctl00$MPane$m_30_202_ctnr$m_30_202$OyuncuIstatistikDisplay1$RadTabStrip1'
    f['__EVENTTARGET']=T;f['__EVENTARGUMENT']=T+'$'+os.environ.get('SEKME','goller')
    d=urllib.parse.urlencode(f,encoding='cp1254').encode()
    r=op.open(urllib.request.Request(u,data=d,headers={'User-Agent':UA,'Content-Type':'application/x-www-form-urlencoded','Referer':u,'Accept-Language':'tr-TR'}),timeout=40)
    b=r.read();open(f'ham/{os.environ.get("SEKME","goller")}_{kid}.html','wb').write(b);print(kid,len(b))
