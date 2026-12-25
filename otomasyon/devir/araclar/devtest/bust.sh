#!/bin/bash
# önbellek kırıcı ?v= : app,data,uyl,pos,form,gecmis,kariyer,takip.css,tema.css
cd /home/claude/td
V=$(cat app.js data.js uyl.js pos.js foto.js yayin.js ilk11.js canli.js form.js gecmis.js kariyer.js milli.js kariyer-ek.js $( [ -f tekrar.js ] && echo tekrar.js) takip.css tema.css | md5sum | cut -c1-8)
for f in index.html 404.html */index.html; do sed -i -E "s/\?v=[0-9a-f]{8}/?v=$V/g" "$f"; done
echo $V
