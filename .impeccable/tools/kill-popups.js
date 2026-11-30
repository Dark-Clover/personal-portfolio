(async()=>{document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
await new Promise(r=>setTimeout(r,600));
const vw=innerWidth,vh=innerHeight;let n=0;
for(const el of document.querySelectorAll('body *')){const cs=getComputedStyle(el);if(cs.position!=='fixed')continue;const r=el.getBoundingClientRect();
 const big=r.width>=vw*0.9&&r.height>=vh*0.9;const dlg=el.matches('[role=dialog],[role=alertdialog],[data-state=open][aria-modal]')||el.closest('[role=dialog]');
 if(big||dlg){el.remove();n++}}
document.body.style.overflow='';document.documentElement.style.overflow='';document.body.removeAttribute('data-scroll-locked');
return 'removed '+n})()
