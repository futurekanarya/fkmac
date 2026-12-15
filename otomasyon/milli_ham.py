import sys,os;sys.path.insert(0,'otomasyon');import milli,urllib.request,http.cookiejar
os.makedirs('ham',exist_ok=True)
kid=sys.argv[1];url=f'https://www.tff.org/Default.aspx?pageId=30&kisiId={kid}'
op=urllib.request.build_opener(urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))
s0=milli._oku(op,url);sm=milli._sekme(op,url,s0,'milli');open('ham/m.html','w',encoding='utf-8').write(sm);print(len(sm))
