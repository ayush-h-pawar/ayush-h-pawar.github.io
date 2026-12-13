/* Decorative interaction only. Stops offscreen, in hidden tabs, and for reduced motion. */
(()=>{
 const hero=document.querySelector('.hero'),name=document.querySelector('.name-heading'),canvas=document.querySelector('#ambient-canvas'),header=document.querySelector('.header');
 const ctx=canvas.getContext('2d');let width=0,height=0,raf=0,last=0,t=0,inView=true;const media=matchMedia('(prefers-reduced-motion: reduce)');
 const isPaused=()=>document.documentElement.classList.contains('motion-paused')||media.matches;
 const nodes=Array.from({length:24},(_,i)=>({x:((i*47+13)%100)/100,y:((i*31+17)%100)/100,phase:i*1.7}));
 function resize(){const r=hero.getBoundingClientRect();width=r.width;height=r.height;const dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx?.setTransform(dpr,0,0,dpr,0,0);draw()}
 function draw(){if(!ctx)return;ctx.clearRect(0,0,width,height);const pts=nodes.map(n=>({x:n.x*width*.7+Math.sin(t*.22+n.phase)*18,y:n.y*height+Math.cos(t*.17+n.phase)*23}));
 for(let i=0;i<pts.length;i++){const p=pts[i];for(let j=i+1;j<pts.length;j++){const q=pts[j],distance=Math.hypot(q.x-p.x,q.y-p.y);if(distance<145){ctx.strokeStyle=`rgba(197,180,148,${.13*(1-distance/145)})`;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke()}}ctx.fillStyle='rgba(221,182,143,.24)';ctx.beginPath();ctx.arc(p.x,p.y,i%5===0?2:1,0,Math.PI*2);ctx.fill()}}
 function loop(now){raf=0;if(isPaused()||document.hidden||!inView)return;if(now-last>32){t+=Math.min((now-last)/1000,.05);last=now;draw()}raf=requestAnimationFrame(loop)}
 function update(){if(raf)cancelAnimationFrame(raf);raf=0;if(isPaused()||document.hidden||!inView){draw();return}last=performance.now();raf=requestAnimationFrame(loop)}
 new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:['class']});media.addEventListener('change',update);document.addEventListener('visibilitychange',update);
 new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;update()}).observe(hero);new ResizeObserver(resize).observe(hero);
 name.addEventListener('pointermove',e=>{if(isPaused())return;const r=name.getBoundingClientRect();name.style.setProperty('--name-x',`${(e.clientX-r.left)/r.width*100}%`);name.style.setProperty('--name-y',`${(e.clientY-r.top)/r.height*100}%`)});
 if(matchMedia('(hover:hover) and (pointer:fine)').matches){document.querySelectorAll('.project-visual').forEach(card=>{card.addEventListener('pointermove',e=>{if(isPaused())return;const r=card.getBoundingClientRect();card.style.transform=`perspective(1000px) rotateX(${-(e.clientY-r.top-r.height/2)/r.height*3}deg) rotateY(${(e.clientX-r.left-r.width/2)/r.width*3}deg) translateY(-3px)`});card.addEventListener('pointerleave',()=>{card.style.transform=''})})}
 let scrollPending=false;function onScroll(){if(scrollPending)return;scrollPending=true;requestAnimationFrame(()=>{const y=scrollY,max=document.documentElement.scrollHeight-innerHeight;document.documentElement.style.setProperty('--read-progress',max>0?Math.min(1,y/max):0);header.classList.toggle('scrolled',y>35);scrollPending=false})}window.addEventListener('scroll',onScroll,{passive:true});onScroll();resize();update();
})();
