function draw(g,n,t){
const W=352,H=496, wave=(a=0)=>Math.sin(t+a),pulse=a=>(1+wave(a))/2
let seed=14, rand=()=>(seed=seed*16807%2147483647)/2147483647
let ivory='#fff6dd', gold='#fcd28a',ink='#101320ca',white='#fafafd',tau=Math.PI*2
const path=s=>typeof s=='string'?new Path2D(s):s
function line(s,c,w=1){g.strokeStyle=c;g.lineWidth=w;g.stroke(path(s))}
function fill(s,c){g.fillStyle=c;g.fill(path(s))}
function edge(s,c=ivory,w=2,b=2){line(s,ink,w+b);line(s,c,w)}
function dot(x,y,r,c){g.beginPath();g.arc(x,y,r,0,tau);g.fillStyle=c;g.fill()}
function at(x,y,a,fn){g.save();g.translate(x,y);g.rotate(a);fn();g.restore()}
function star(x,y,r,c=ivory,k=4,a=0){
 at(x,y,a,()=>{
  const intensity=.5+.5*Math.sin(t-x*.014-y*.018)
  g.globalAlpha=.77+.23*intensity
  g.shadowColor=c;g.shadowBlur=2+6*intensity
  const l=r*.86
  g.scale(l,l)
  fill('M0 -1 Q.026 -.046 .7 0 Q.026 .046 0 1 Q-.026 .046 -.7 0 Q-.026 -.046 0 -1Z',c)
  dot(0,0,.07,white)
 })
}
function metallic(h,colors){let a=g.createLinearGradient(0,0,0,h);colors.forEach((c,i)=>a.addColorStop(i/(colors.length-1),c));return a}
g.save();g.lineJoin='round';g.lineCap='round'
 let brass=metallic(H,['#ffe6ad','#fffbe0','#c59760','#ffe0aa','#ab784c','#fff4d8'])
 let pearl=metallic(H,['#ffffff','#cbd9dc','#fdf3df','#bcb7bb','#ffffff'])
 function box(d=0,r=0){let p=new Path2D();p.roundRect(-d,-d,W+2*d,H+2*d,r);return p}
 function corners(fn){for(let i=0;i<4;i++){g.save();g.translate(i%2?W:0,i>1?H:0);g.scale(i%2?-1:1,i>1?-1:1);fn(i);g.restore()}}
 function both(fn){fn();g.save();g.translate(W,0);g.scale(-1,1);fn();g.restore()}
 if(n===1){
 edge(box(),pearl,4,4)
 g.save();g.setLineDash([100,748]);g.lineDashOffset=-848*t/tau;line(box(),white,6);g.restore();edge(box(8,6),'#fffdf0bc',1.4)
 corners(()=>{star(-8,-8,6+8*pulse(0));edge('M-8 34V-8H34',ivory,3);fill('M-15 -8L-8 -15L-1 -8L-8 -1Z',ivory)})
 }
 if(n===2){
 line(box(),ink,8)
 for(let i=0;i<42;i++){g.save();g.translate(rand()*10-5,rand()*8-4);line(box(),i%4?'#fff3db27':'#ffc87e24',rand()*2);g.restore()}
 corners(i=>{
  for(let j=0;j<46;j++){
   const x=rand()*61-8,y=rand()*13-7
   line('M'+x+' '+y+'l'+(4+rand()*9)+' -2',ivory+'75',rand()*1.7)
  }
  if(i!==0&&i!==3)return
  // 한 바퀴: 획이 차례로 그어지고, 잠시 머물다, 함께 옅어진다. 끝에서 완전히 사라져 이음매가 없다.
  const turn=((t+(i===3?Math.PI:0))/tau)%1
  const ease=v=>{v=Math.min(1,Math.max(0,v));return v*v*(3-2*v)}
  const fade=1-ease((turn-.8)/.2)
  // 종이 결(난수 순서)은 그대로 두고 드러나는 길이만 바뀐다.
  for(let j=0;j<3;j++){
   const amount=ease((turn-.05-j*.09)/.2)
   const c=[ivory,'#ffb858','#fa7d50'][j]
   at(-12+14*j,-9-j*3,-.91+j*.53,()=>{
    const len=[27,33,24][j]*amount
    g.globalAlpha=(amount?.98:0)*fade
    line('M0 0V-'+len,ink,7)
    for(let k=0;k<14;k++){
     const x=rand()*7-3.5,y=rand()*4,dx=rand()*2-1,cut=rand()*5
     line('M'+x+' '+(-y*amount)+'l'+dx+' '+(-Math.max(0,len-cut)),c+'ab',.55+rand()*1.3)
    }
   })
  }
  // 긴 획 두 줄: 위쪽 변을 따라 먼저, 옆 변을 따라 조금 늦게.
  for(const [delay,turned] of [[.3,0],[.42,1]]){
   const length=136*ease((turn-delay)/.34)
   g.save();g.globalAlpha=fade
   if(turned){g.rotate(Math.PI/2);g.scale(1,-1)}
   for(let k=0;k<8;k++){
    const y=-10+rand()*4,x=20+rand()*7,bend=rand()*3-1.5
    if(length>1)line('M'+x+' '+y+'q'+length*.4+' -2 '+length+' '+bend,k%3?'#ffe1af62':'#fc95533f',.8)
   }
   g.restore()
  }
 })
 }
 if(n===3){
 edge(box(),brass,2.6,3)
 corners(i=>{
  if(i===1||i===2){star(0,0,8+3*wave(i),gold);return}
  const a=t+(i===3?Math.PI:0)
  const bloom=(.5+.5*Math.cos(a))**2
  edge('M-10 77V28Q-10 -10 28 -10H84',gold,1.35)
  star(-6,-5,17+21*bloom,ivory,4,.13*Math.sin(a))
  star(40+24*Math.sin(a),-15,10+6*Math.sin(a+.4),gold,4,.21)
  star(-17,42-23*Math.sin(a+.45),9-5*Math.sin(a),ivory)
  for(let j=0;j<7;j++){
   const u=a+j*2.4,x=rand()*63-21,y=rand()*19-26
   dot(x+4*Math.sin(u),y+3*Math.cos(u),1.04+.7*Math.cos(u),ivory)
  }
 })
 }
 if(n===6){
  edge(box(),pearl,3,3)
  pendants(g,t)
 }
 if(n===10){
  edge(box(),brass,2.7,3)
  threadCross(g,t,-2,1,false)
  threadCross(g,t+2.2,W-1,H-17,true)
  edge('M360 66Q367 -16 287 -8M-8 430Q-15 512 65 504',ivory,2)
 }
 // 중앙 영상은 비워 두고, 반사광은 프레임 위로만 통과시킨다.
 if(n===1||n===6){
  const pos=(1-Math.cos(t))*.76-.26
  const shine=g.createLinearGradient(W*pos-88,H*pos-124,W*pos+88,H*pos+124)
  for(const [p,a] of [[0,'00'],[.36,'80'],[.5,'ff'],[.64,'80'],[1,'00']])shine.addColorStop(p,'#fffbe9'+a)
  g.globalCompositeOperation='source-atop';g.globalAlpha=.72
  g.fillStyle=shine;g.fillRect(-48,-56,448,608)
  g.globalCompositeOperation='source-over';g.globalAlpha=1
  if(n===6){
   g.shadowBlur=15;g.shadowColor='#ffcf88'
   line(box(1),shine,4)
  }
 }
 if(n>=14){
  const arch=(d=0,base=true)=>{
   const p=new Path2D()
   p.moveTo(-d,H+d);p.lineTo(-d,176)
   p.arc(176,176,176+d,Math.PI,2*Math.PI)
   p.lineTo(W+d,H+d)
   if(base)p.closePath()
   return p
  }
  const outer=new Path2D();outer.rect(-48,-56,448,608)
  outer.addPath(arch());g.clip(outer,'evenodd')
  const paper='#ffefce',poppy='#fa492c',moss='#149b67',amber='#ffa335'
  const pos=.5-.5*Math.cos(t)
  function reflect(x,y,r,color,alpha=1){
   const light=g.createRadialGradient(x,y,0,x,y,r)
   light.addColorStop(0,color);light.addColorStop(.43,color+'68');light.addColorStop(1,color+'00')
   g.save();g.globalAlpha=alpha;dot(x,y,r,light);g.restore()
  }
  function chalk(d,width,color){
   for(let j=0;j<26;j++){
    g.save();g.globalAlpha=.09+rand()*.17
    g.translate((rand()-.5)*width,(rand()-.5)*width)
    line(arch(d),color,.6+rand()*2.4);g.restore()
   }
  }
  if(n===15){
   const sun=g.createLinearGradient(0,-34,0,H+20)
   for(const [s,c] of [[0,'#ffe5b8'],[.22,'#ffa42c'],[.57,'#ff5629'],[1,'#b7192000']])sun.addColorStop(s,c)
   g.save();g.globalAlpha=.33+.38*pos
   for(let i=0;i<15;i++){g.globalAlpha=(1-i/15)**2*(.5+.5*pos);line(arch(i*2,false),sun,2.6)}
   g.restore()
   line(arch(2),sun,4);reflect(176-165*wave(),-3+116*wave()**2,48,paper,.72)
  }
  if(n===20){
   const c=g.createLinearGradient(-12,0,W+12,0)
   ;[poppy,'#ff7725',amber,moss,'#168756',amber,poppy].forEach((v,i)=>c.addColorStop(i/6,v))
   chalk(6,10,c)
   line(arch(2),paper,1.6)
   const u=Math.min(1,t/tau*1.55)
   const h=610*(1-u*u*(3-2*u))-62
   const f=g.createLinearGradient(0,h-41,0,h+20)
   f.addColorStop(0,'#080b12a3');f.addColorStop(.72,'#080b1200');f.addColorStop(1,'#080b1200')
   g.globalCompositeOperation='source-atop'
   g.globalAlpha=1;g.fillStyle=f;g.fillRect(-25,-22,405,556)
   g.fillStyle='#080b12';g.globalAlpha=(163/255)*Math.max(0,(t/tau-.90)*10);g.fillRect(-25,-22,405,556)
  }
 }
 g.restore()
}
