(async()=>{
  await new Promise(r=>setTimeout(r,1500));
  const H=document.documentElement.scrollHeight-innerHeight, step=40;
  const ids=['main-content','about','skills','projects','resume','contact'];
  const tops=ids.map(id=>[id,(document.getElementById(id)?.getBoundingClientRect().top??0)+scrollY]);
  const sec=y=>{let s='hero';for(const [id,t] of tops) if(y+innerHeight/2>=t && id!=='main-content') s=id; if(y<innerHeight*0.8) s='hero'; else if(s==='hero') s='board'; return s};
  const stats={}; let y=0, last=performance.now(); let long=0;
  const po=new PerformanceObserver(l=>{for(const e of l.getEntries()) long+=e.duration}); try{po.observe({type:'longtask',buffered:false})}catch{}
  await new Promise(done=>{
    function f(now){const dt=now-last; last=now; const s=sec(y); (stats[s]??=[]).push(dt);
      y+=step; window.scrollTo(0,y); if(y<H) requestAnimationFrame(f); else done()}
    requestAnimationFrame(t=>{last=t;requestAnimationFrame(f)})
  });
  po.disconnect();
  const out={}; let all=[];
  for(const [k,v] of Object.entries(stats)){const s=[...v].sort((a,b)=>a-b); all=all.concat(v);
    out[k]={n:v.length,avg:+(v.reduce((a,b)=>a+b,0)/v.length).toFixed(1),p95:+s[Math.floor(s.length*0.95)].toFixed(1),janky:v.filter(d=>d>20).length}}
  const s=[...all].sort((a,b)=>a-b);
  out.ALL={n:all.length,avg:+(all.reduce((a,b)=>a+b,0)/all.length).toFixed(1),p95:+s[Math.floor(s.length*0.95)].toFixed(1),janky:all.filter(d=>d>20).length,longTaskMs:Math.round(long),pageH:H};
  return JSON.stringify(out);
})()
