import json,re
OKATTR={'aria-label','title','placeholder','alt','content','data-tip'}
RUN=re.compile(r'(?:[^<>"=`{}$\\]|</?(?:b|i|em|strong|br)\s*/?>)+')
def runs(seg,kind):
    """segment içindeki çevrilebilir metin parçaları: (başlangıç, bitiş, metin)"""
    out=[]
    # etiket içinde miyiz? baştan tara
    i=0;intag=False
    # segment ortada bir etiketle başlıyorsa: ilk '>' den önce '<' yoksa ve '="' varsa etiket içindeyiz
    first_gt=seg.find('>');first_lt=seg.find('<')
    if first_gt!=-1 and (first_lt==-1 or first_gt<first_lt) and re.search(r'^[^<>]*"\s*/?>',seg): intag=True
    for m in RUN.finditer(seg):
        a,b=m.span();t=m.group()
        if not re.search(r'[A-Za-zçğıöşüÇĞİÖŞÜ]{2}',t):continue
        before=seg[:a]
        # bu parça bir etiketin içinde mi?
        lt=before.rfind('<');gt=before.rfind('>')
        inside = (lt>gt) or (intag and lt==-1 and gt==-1)
        if inside:
            q=before.rfind('"')
            am=re.search(r'([\w-]+)="$',before)
            if am:
                if am.group(1) not in OKATTR: continue
            else:
                # tırnak içinde değil (etiket adı/özellik adı) ya da başta açık kalan özellik
                if lt>gt: continue
                # segment başında açık özellik değeri: kabul (ör. ' gol"><b>')
                if '"' not in before and seg[b:b+1]=='"': pass
                else: continue
        lead=len(t)-len(t.lstrip());trail=len(t)-len(t.rstrip())
        core=t.strip()
        if core: out.append((a+lead,b-trail,core))
    return out
