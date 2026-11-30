cd "/c/Users/Developer Head/Downloads/personal-portfolio"
T=.impeccable/tools; OUT=$T/all-meta.jsonl; : > $OUT
PROBE='JSON.stringify({title:document.title,desc:(document.querySelector("meta[name=description]")||{}).content||"",h1:(document.querySelector("h1")||{}).innerText||"",h2:[...document.querySelectorAll("h2")].slice(0,6).map(e=>e.innerText.slice(0,80)),len:document.body.innerText.length,url:location.href,text:document.body.innerText.slice(0,900)})'
while read slug url; do
  [ -z "$slug" ] && continue
  for try in 1 2; do
    res=$(DPR=1 AFTER=2500 timeout 60 node $T/gpu-shot.mjs "$url" public/projects/live/$slug.png 1600 1000 9000 "$PROBE" 2>&1 | grep '^saved' | tail -1)
    [ -n "$res" ] && break
  done
  meta=${res#*| }; [ -z "$res" ] && meta='{"error":true}'
  echo "{\"slug\":\"$slug\",\"src\":\"$url\",\"meta\":$meta}" >> $OUT
  echo "done $slug"
done < $T/all-projects.txt
echo ALLDONE
