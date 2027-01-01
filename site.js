const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const pick=a=>a[Math.random()*a.length|0];
const pic=n=>{const i=new Image();i.src=`img/${n}.webp`;return i};
// Runs a drawing loop only while its element is on screen.
function loop(el,fn){let id=0,last=0;const go=t=>{const dt=Math.min(.033,(t-last)/1000||.016);last=t;fn(dt,t/1000);id=requestAnimationFrame(go)};
new IntersectionObserver(e=>{const on=e.at(-1).isIntersecting;if(on&&!id){last=performance.now();id=requestAnimationFrame(go)}else if(!on&&id){cancelAnimationFrame(id);id=0}}).observe(el)}
// Keeps a canvas sharp at any size and returns its CSS size.
function fit(c){const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2),w=Math.round(r.width*d),h=Math.round(r.height*d);if(c.width!==w||c.height!==h){c.width=w;c.height=h}const g=c.getContext('2d');g.setTransform(d,0,0,d,0,0);return[g,r.width,r.height]}
// Bobbleheads: each head is a small spring. Flick one, or wave the pointer past Frank.
const heads=$$('.bob').map(b=>({b,h:$('.h',b),a:0,v:0,y:0,w:0}));
heads.forEach(o=>o.b.addEventListener('click',e=>{const r=o.b.getBoundingClientRect(),d=e.detail?(e.clientX<r.left+r.width/2?1:-1):1;o.v+=d*(calm?140:420);o.w-=calm?30:120}));
const frank=heads[0];let px=null;
if(!calm)$('.hero').addEventListener('pointermove',e=>{if(px!==null)frank.v+=Math.max(-60,Math.min(60,(e.clientX-px)*.9));px=e.clientX});
function bob(o,dt){for(let i=0;i<2;i++){const d=dt/2;o.v+=(-o.a*190-o.v*2.6)*d;o.a+=o.v*d;o.w+=(-o.y*260-o.w*4)*d;o.y+=o.w*d}
o.a=Math.max(-34,Math.min(34,o.a));o.h.style.transform=`rotate(${o.a}deg) translateY(${o.y*.4}px)`}
loop($('.buds'),dt=>heads.slice(1).forEach(o=>bob(o,dt)));
// The road.
const c=$('.hero canvas');let z=0,jolt=2;
const cars=[{x:-.66,z:.2,s:.20,c:'#ffc61a',k:'#c98a00'},{x:.64,z:.62,s:.25,c:'#9a4dff',k:'#5f22b5'},{x:.66,z:.05,s:.17,c:'#1f86ff',k:'#0f52ad'}];
function car(g,x,y,w,o){const h=w*.72,b=(X,Y,W,H,r,f)=>{g.fillStyle=f;g.beginPath();g.roundRect(x+X*w,y-h+Y*h,W*w,H*h,r*w);g.fill()};
g.fillStyle='#0f214655';g.beginPath();g.ellipse(x,y,w*.6,w*.09,0,0,7);g.fill();
b(-.46,.78,.2,.22,.04,'#0f2146');b(.26,.78,.2,.22,.04,'#0f2146');b(-.38,0,.76,.6,.14,o.c);b(-.3,.08,.6,.34,.07,'#12305e');b(-.27,.1,.25,.12,.04,'#7cc6ff');b(-.5,.4,1,.5,.12,o.c);b(-.5,.72,1,.18,.07,o.k);b(-.45,.5,.16,.14,.05,'#ff4b57');b(.29,.5,.16,.14,.05,'#ff4b57');b(-.14,.56,.28,.12,.02,'#fff')}
loop($('.hero'),(dt,t)=>{const[g,W,H]=fit(c),hz=H*.5,sp=calm?0:1;z+=dt*sp*.55;
if(!calm&&(jolt-=dt)<0){frank.v+=(Math.random()-.5)*260;frank.w-=60;jolt=1.4+Math.random()*2}bob(frank,dt);
let s=g.createLinearGradient(0,0,0,hz);s.addColorStop(0,'#3aa7f8');s.addColorStop(1,'#c9efff');g.fillStyle=s;g.fillRect(0,0,W,hz+1);
g.fillStyle='#ffffffd0';for(const[a,b,r]of[[.12,.62,60],[.84,.5,80],[.66,.78,44]]){const x=W*a,y=hz*b;g.beginPath();g.ellipse(x,y,r*1.5,r*.32,0,0,7);g.ellipse(x-r*.4,y-r*.25,r*.5,r*.42,0,0,7);g.ellipse(x+r*.35,y-r*.3,r*.62,r*.52,0,0,7);g.fill()}
g.fillStyle='#7cc08f';g.beginPath();g.moveTo(0,hz);for(let x=0;x<=W;x+=20)g.lineTo(x,hz-18-14*Math.sin(x/130)-9*Math.sin(x/47));g.lineTo(W,hz);g.fill();
g.fillStyle='#5ecb4b';g.fillRect(0,hz,W,H-hz);const half=Math.max(W*.62,430),cx=W/2,D=H-hz;
for(let i=0;i<14;i++){const q=((i+z*3)%14)/14,a=q**3,b=Math.min(1,((i+.5+z*3)%14/14))**3;if(b>a){g.fillStyle='#50ba3f';g.fillRect(0,hz+D*a,W,D*(b-a))}}
const tri=(l,r,f)=>{g.fillStyle=f;g.beginPath();g.moveTo(cx+l*8,hz);g.lineTo(cx+r*8,hz);g.lineTo(cx+r*half,H);g.lineTo(cx+l*half,H);g.fill()};
tri(-1.12,1.12,'#dfe7f3');tri(-1.06,1.06,'#4b566f');
for(const m of[-.34,.34])for(let i=0;i<8;i++){const a=(((i+z*2)%8)/8)**2.6,b=Math.min(1,((i+.42+z*2)%8)/8)**2.6;if(b<=a)continue;const X=q=>cx+m*(8+(half-8)*q),w=q=>1+half*.022*q;g.fillStyle='#fff';g.beginPath();g.moveTo(X(a)-w(a),hz+D*a);g.lineTo(X(a)+w(a),hz+D*a);g.lineTo(X(b)+w(b),hz+D*b);g.lineTo(X(b)-w(b),hz+D*b);g.fill()}
cars.forEach(o=>{o.z+=dt*sp*o.s;if(o.z>1.25){o.z=0;o.x=pick([-.66,.66])}});
[...cars].sort((a,b)=>a.z-b.z).forEach(o=>{const q=o.z**2.6;if(o.z>.08)car(g,cx+o.x*(8+(half-8)*q),hz+D*q+4,10+half*.5*q,o)})});
// Play the clip only while it can be seen.
const v=$('video');if(!calm)new IntersectionObserver(e=>e[0].isIntersecting?v.play().catch(()=>{}):v.pause(),{threshold:.4}).observe(v);
