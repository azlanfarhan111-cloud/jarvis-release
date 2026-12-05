(() => {
  const canvas = document.getElementById('stars');
  const ctx = canvas.getContext('2d');
  let w, h, dots = [], raf;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function resize(){
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.width = Math.floor(innerWidth*dpr);
    h = canvas.height = Math.floor(innerHeight*dpr);
    canvas.style.width = innerWidth+'px'; canvas.style.height = innerHeight+'px';
    ctx.setTransform(dpr,0,0,dpr,0,0);
    dots = Array.from({length: Math.min(115, Math.floor(innerWidth/10))}, () => ({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.25+.2,a:Math.random()*.45+.12,s:(Math.random()*.18+.025)*(Math.random()>.5?1:-1)}));
  }
  function draw(){
    ctx.clearRect(0,0,innerWidth,innerHeight);
    for(const p of dots){p.a += p.s*.012;if(p.a>.62||p.a<.08)p.s*=-1;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=`rgba(135,205,255,${p.a})`;ctx.fill();}
    if(!reduced) raf=requestAnimationFrame(draw);
  }
  resize(); draw();
  addEventListener('resize',()=>{cancelAnimationFrame(raf);resize();draw()});
  if(!reduced && 'IntersectionObserver' in window){
    const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');io.unobserve(e.target)}}),{threshold:.12});
    document.querySelectorAll('.feature-card,.experience-panel,.download-card').forEach(el=>{el.style.opacity='0';el.style.transform='translateY(18px)';el.style.transition='opacity .7s ease,transform .7s ease';io.observe(el);});
    const style=document.createElement('style');style.textContent='.revealed{opacity:1!important;transform:translateY(0)!important}';document.head.appendChild(style);
  }
})();