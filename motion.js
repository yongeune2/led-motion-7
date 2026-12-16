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
 // 손으로 그은 듯 흔들리는 네모. 씨앗이 같으면 같은 모양이라 화면이 떨지 않는다.
 function rough(d,amp,s){
  let q=s;const r=()=>(q=q*16807%2147483647)/2147483647-.5,pts=[]
  const side=(ax,ay,bx,by)=>{
   const L=Math.hypot(bx-ax,by-ay),k=Math.round(L/34)
   pts.push([ax+r()*amp*.3,ay+r()*amp*.3])
   for(let i=0;i<=k;i++){const u=(8+(L-16)*i/k)/L;pts.push([ax+(bx-ax)*u+r()*amp,ay+(by-ay)*u+r()*amp])}
  }
  side(-d,-d,W+d,-d);side(W+d,-d,W+d,H+d);side(W+d,H+d,-d,H+d);side(-d,H+d,-d,-d)
  const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],p=new Path2D()
  p.moveTo(...mid(pts[pts.length-1],pts[0]))
  pts.forEach((a,i)=>p.quadraticCurveTo(a[0],a[1],...mid(a,pts[(i+1)%pts.length])))
  p.closePath();return p
 }
 // 가는 선을 여러 번 겹쳐 크레용 결을 낸다.
 function crayon(s,color,width,count=10){
  for(let j=0;j<count;j++){
   g.save();g.globalAlpha*=.2+rand()*.34
   g.translate((rand()-.5)*width,(rand()-.5)*width)
   line(s,color,.5+rand()*1.6);g.restore()
  }
 }
 function grain(count,corner,wide=24){
  // 가루가 빠진 자리: 작은 점을 긁어내 종이 결을 낸다(결은 움직이지 않는다).
  g.save();g.globalCompositeOperation='destination-out'
  for(const alpha of [.45,.85]){
   const tooth=new Path2D()
   for(let j=0;j<count;j++){
    const u=rand()*2*(W+H),off=(rand()-.5)*wide+3*(rand()<.5?1:-1),size=.3+rand()*.7
    const [x,y]=u<W?[u,-off]:u<W+H?[W+off,u-W]:u<2*W+H?[u-W-H,H+off]:[-off,u-2*W-H]
    tooth.rect(x,y,size*(1+rand()),size)
   }
   for(let j=0;j<corner;j++){
    const x=rand()*62-40,y=rand()*62-38,flip=rand()<.5,size=.3+rand()*.7
    tooth.rect(flip?W-x:x,flip?H-y:y,size,size)
   }
   g.globalAlpha=alpha;g.fillStyle='#000';g.fill(tooth)
  }
  g.restore()
 }
 // 3장짜리 손그림 떨림. k 는 3의 배수라 한 바퀴 끝과 처음이 같다.
 const boil=k=>Math.floor(t/tau*k+1e-6)%3
 const sparkle=r=>{const q=(r*.14).toFixed(1),w=(r*.8).toFixed(1);r=r.toFixed(1);return 'M0 -'+r+'Q'+q+' -'+q+' '+w+' 0Q'+q+' '+q+' 0 '+r+'Q-'+q+' '+q+' -'+w+' 0Q-'+q+' -'+q+' 0 -'+r+'Z'}
 const ease=v=>{v=Math.min(1,Math.max(0,v));return v*v*(3-2*v)}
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
 if(n===54){
  // 01 손그림: 은빛 두 줄을 분필로 긋고, 빛 대신 흰 획이 한 바퀴 덧칠된다.
  const pose=boil(18)
  line(box(),ink,9)
  crayon(rough(1,2.6,541+pose),'#f1f5ff',3,12)
  crayon(rough(9,3.2,641+pose),'#b4c6ea',2.2,8)
  g.save();g.setLineDash([76,1628]);g.lineDashOffset=-1704*t/tau;crayon(box(1),'#ffffff',5,12);g.restore()
  corners(i=>at(-9,-9,[-.12,.04,.18][(pose+i)%3],()=>{
   const s=sparkle(10+5*pulse(i*1.6))
   line(s,ink,4);g.globalAlpha=.8;fill(s,'#fff3dc');g.globalAlpha=1;crayon(s,'#fff6dd',1.8,7)
  }))
  grain(1300,300)
 }
 if(n===55){
  // 03 손그림: 금선과 별을 크레용으로. 큰 별이 피었다 줄고 작은 별이 선을 따라 오간다.
  const pose=boil(24)
  line(box(),ink,8)
  crayon(rough(1,2.8,551+pose),'#ffd27a',2.6,11)
  const drawn=(x,y,r,c,a=0)=>at(x,y,a,()=>{const s=sparkle(r);line(s,ink,4);g.globalAlpha=.8;fill(s,c);g.globalAlpha=1;crayon(s,c,1.7,6)})
  corners(i=>{
   if(i===1||i===2){drawn(-2,-2,9+3*wave(i),'#ffd27a',[.1,.2,.3][pose]);return}
   const a=t+(i===3?Math.PI:0),bloom=(.5+.5*Math.cos(a))**2
   crayon('M-10 77V28Q-10 -10 28 -10H84','#ffe9c0',1.8,6)
   drawn(-6,-5,15+17*bloom,'#fff3dc',.13*Math.sin(a)+[-.07,0,.07][pose])
   drawn(40+24*Math.sin(a),-15,9+5*Math.sin(a+.4),'#ffbd36',.21)
   drawn(-17,42-23*Math.sin(a+.45),8-4*Math.sin(a),'#ffb3c7')
   for(let j=0;j<6;j++){
    const u=a+j*2.4,x=rand()*63-21,y=rand()*19-26
    at(x+4*Math.sin(u),y+3*Math.cos(u),j*1.1,()=>crayon('M-2 0H2',['#ffbd36','#ffb3c7','#a9e6c8'][j%3],2,3))
   }
  })
  grain(1300,300)
 }
 if(n===56){
  // 06 손그림: 줄과 십자가를 크레용으로 그리고 빗금으로 칠했다. 줄마다 따로 흔들린다.
  const pose=boil(18)
  line(box(),ink,9)
  crayon(rough(1,2.8,561+pose),'#fff3dc',3,12)
  const cross=new Path2D('M-3 0H3V11H14V17H3V39H-3V17H-14V11H-3Z')
  both(()=>{
   for(const [x,len,k,phase,c] of [[-24,137,1.05,0,'#ffd166'],[32,23,.65,1,'#ffb3c7'],[76,14,.47,2,'#a9e6c8'],[-24,319,.65,0,'#ffd166']]){
    at(x,-56,(len>100?.042:.12)*Math.sin(t+phase),()=>{
     const from=len===319?179:0
     crayon('M0 '+from+'Q'+(pose-1)*1.5+' '+(from+len)/2+' 0 '+len,'#fff3dc',1.5,4)
     g.translate(0,len);g.scale(k,k)
     line(cross,ink,5)
     g.save();g.clip(cross);g.globalAlpha=.85;for(let j=0;j<13;j++)line('M-16 '+(j*4.5-4+pose)+'l32 -9',c,2.3);g.restore()
     crayon(cross,'#fff6dd',1.8,5)
    })
   }
   crayon('M-20 498Q-19 524 7 519T26 496','#ffd166',1.8,4)
  })
  grain(1300,300)
 }
 if(n===57){
  // 10 손그림: 굵은 파스텔 털실로 감은 십자가. 매듭은 그대로, 풀린 끝만 살랑인다.
  const pose=boil(27)
  line(box(),ink,8)
  crayon(rough(1,2.8,571+pose),'#ffdc94',2.8,11)
  threadCross(g,t,-2,1,false,true)
  threadCross(g,t+2.2,W-1,H-17,true,true)
  crayon('M360 66Q367 -16 287 -8','#ffb3c7',2,5);crayon('M-8 430Q-15 512 65 504','#ffb3c7',2,5)
  grain(4200,900,84)
 }
 if(n===51){
  // 손그림 애니메이션처럼 선이 세 가지 모양을 번갈아 가며 떤다. 18칸을 3으로 나눠 이음매가 없다.
  const pose=Math.floor(t/tau*18+1e-6)%3
  line(box(),ink,9)
  crayon(rough(1,3.2,71+pose),'#fff3dc',3.4,13)
  crayon(rough(9,3.8,171+pose),'#ff8a4c',2.8,9)
  const penta=r=>'M'+[0,2,4,1,3].map(k=>(r*Math.sin(k*tau/5)).toFixed(1)+' '+(-r*Math.cos(k*tau/5)).toFixed(1)).join('L')+'Z'
  corners(i=>{
   if(i===1||i===2){
    // 색종이 조각 같은 크레용 점 세 개
    ;[['#fb5a44',-15,-12],['#ffbd36',-5,-21],['#3fbb86',-21,-24]].forEach(([c,x,y],j)=>at(x,y,[.3,-.2,.5][(pose+j)%3],()=>crayon('M-3 0H3',c,2.4,6)))
    return
   }
   at(-15,-17,[-.14,.04,.2][pose],()=>{
    crayon(penta(15),'#ffbd36',2.2,9)
    for(let j=0;j<3;j++)at(0,0,-2.3+j*.42,()=>crayon('M'+(21+2*((pose+j)%3))+' 0h'+(6+3*((pose+j+1)%3)),'#fff3dc',1.6,4))
   })
  })
 }
 if(n===52){
  // 파스텔 다섯 색이 테두리를 따라 반 바퀴 돈다. 색 배열이 두 번 되풀이돼 끝과 처음이 같다.
  const colors=['#ffb3c7','#ffdc94','#a9e6c8','#b7caff','#dcbcff']
  const flow=g.createConicGradient?g.createConicGradient(t/2,W/2,H/2):g.createLinearGradient(0,0,W,H)
  for(let i=0;i<=10;i++)flow.addColorStop(i/10,colors[i%5])
  const frame=rough(3,2.4,52)
  line(box(3,8),ink,16)
  g.save();g.lineCap='butt'
  g.globalAlpha=.5;line(frame,flow,9);g.globalAlpha=1
  crayon(frame,flow,11,24)
  g.restore()
  // 모서리에 손가락으로 문지른 자국. 천천히 숨 쉬듯 커졌다 줄어든다.
  corners(i=>{
   if(i===1||i===2)return
   ;[[0,-15,-13,15],[1,3,-22,11],[2,-23,6,10]].forEach(([c,x,y,size],j)=>{
    // 동그라미 안을 지그재그로 칠한 낙서. 칠하는 폭만 숨 쉬듯 바뀐다.
    const r=size+3*Math.sin(t+j*2.1+i);let scribble='M0 '+(-r).toFixed(1)
    for(let k=1;k<12;k++){const v=-r+2*r*k/12;scribble+='L'+((k%2?1:-1)*Math.sqrt(r*r-v*v)).toFixed(1)+' '+v.toFixed(1)}
    at(x,y,.5+j*.9,()=>crayon(scribble,colors[c],3.2,7))
   })
  })
  grain(2600,500)
  line(rough(-4,1.3,9),'#fff8ea70',.9)
 }
 if(n===53){
  line(box(),ink,7)
  // 연필로 두 번 겹쳐 그은 선
  line(rough(0,2.2,5),'#fff3dce0',1.5);line(rough(2,2.8,6),'#fff3dc85',1.1)
  const leaf=new Path2D('M0 0Q4 -7 9 -4Q11 -9 16 -5Q20 -9 23 -4Q27 -5 30 0Q27 5 23 4Q20 9 16 5Q11 9 9 4Q4 7 0 0Z')
  corners(i=>{
   if(i===1||i===2){
    // 작은 손그림 별이 번갈아 반짝인다
    ;[[-13,-15,7,0],[-27,-6,4,2.4],[-4,-29,4.5,4.1]].forEach(([x,y,size,phase])=>at(x,y,.2,()=>{
     g.globalAlpha=.25+.75*pulse(phase+i)
     for(let k=0;k<3;k++)at(0,0,k*tau/6,()=>line('M-'+size+' 0H'+size,ivory,1.2))
    }))
    g.globalAlpha=1;return
   }
   // 한 바퀴: 가지가 자라고, 잎이 차례로 돋고, 열매가 맺히고, 머물다 옅어진다.
   const turn=((t+(i===3?Math.PI:0))/tau)%1,fade=1-ease((turn-.84)/.16),grow=ease((turn-.03)/.36)
   const sway=.05*Math.sin(3*t+i)
   g.save();g.globalAlpha=fade
   const stem='M-21 30Q-23 -16 12 -17Q62 -16 126 -24'
   if(grow>0){g.save();g.setLineDash([178*grow,400]);line(stem,ink,5);line(stem,'#58c796',1.9);g.restore()}
   ;[[-22,8,-2.5,.72,.1],[-17,-9,-.62,.8,.17],[6,-18,-1.25,.86,.24],[30,-17,.5,.9,.3],[56,-18,-.95,.84,.36],[82,-20,.42,.78,.42],[108,-23,-.6,.66,.48]].forEach(([x,y,angle,size,when])=>{
    const pop=ease((turn-when)/.1),over=1+.18*Math.sin(Math.PI*pop)
    if(!pop)return
    at(x,y,angle+sway*(angle>0?1:-1),()=>{
     g.scale(size*pop*over,size*pop*over)
     fill(leaf,'#17805acc')
     g.save();g.clip(leaf);for(let k=0;k<9;k++)line('M'+(k*4-5)+' -10l7 20','#6fdcaa9c',1);g.restore()
     line(leaf,'#eafff2c9',1.1);line('M3 0H27','#eafff29e',.8)
    })
   })
   ;[[-12,-12,.56],[-4,-22,.62],[-21,-21,.68]].forEach(([x,y,when])=>{
    const pop=ease((turn-when)/.08)
    if(!pop)return
    dot(x,y,4.3*pop*(1+.2*Math.sin(Math.PI*pop)),'#101320');dot(x,y,3.5*pop,'#fb4e3a');dot(x-1,y-1.2,.9*pop,'#fff3dc')
   })
   g.restore()
  })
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
 if(n===15||n===20||n===58||n===59){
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
  function chalk(d,width,color,base=true){
   for(let j=0;j<26;j++){
    g.save();g.globalAlpha=.09+rand()*.17
    g.translate((rand()-.5)*width,(rand()-.5)*width)
    line(arch(d,base),color,.6+rand()*2.4);g.restore()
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
  // 아치를 따라 가루가 빠진 자리(손그림 버전만).
  function dust(count){
   g.save();g.globalCompositeOperation='destination-out';g.fillStyle='#000'
   for(const alpha of [.45,.85]){
    const tooth=new Path2D()
    for(let j=0;j<count;j++){
     const off=6+(rand()-.5)*18,size=.3+rand()*.7,u=rand(),v=rand()
     if(u<.46){const a=Math.PI*(1+v);tooth.rect(176+(176+off)*Math.cos(a),176+(176+off)*Math.sin(a),size*2,size)}
     else tooth.rect(u<.73?-off:W+off,176+v*(H-166),size,size*2)
    }
    g.globalAlpha=alpha;g.fill(tooth)
   }
   g.restore()
  }
  if(n===58){
   // 15 손그림: 아치를 분필로 칠하고, 손으로 그은 햇살이 물결치듯 길어졌다 짧아진다.
   const pose=boil(30),sun=g.createLinearGradient(0,-34,0,H+20)
   for(const [s,c] of [[0,'#fff0c4'],[.25,'#ffc470'],[.6,'#ff9a76'],[1,'#ff9a7600']])sun.addColorStop(s,c)
   g.save();g.translate(pose-1,0);chalk(5,9,sun);chalk(5,9,sun);g.restore()
   dust(1700);line(arch(2),'#fff3dcd0',1.4)
   for(let k=0;k<13;k++){
    const a=Math.PI+(k+.5)*Math.PI/13,len=7+15*pulse(-k*.55)
    at(176+193*Math.cos(a),176+193*Math.sin(a),a+[-.07,0,.07][(pose+k)%3],()=>crayon('M0 0H'+len.toFixed(1),k%2?'#ffd166':'#ffb3a0',2.4,5))
   }
  }
  if(n===59){
   // 20 손그림: 양쪽 아래에서 꼭대기로 파스텔 선이 그어지고, 꼭대기에 불꽃 셋이 켜진다. 끝에 함께 옅어진다.
   const turn=(t/tau)%1,fade=1-ease((turn-.9)/.1),grow=ease(turn/.4),pose=boil(48)
   const c=g.createLinearGradient(-12,H,W+12,0)
   ;['#ffb3c7','#ffdc94','#a9e6c8','#b7caff','#dcbcff','#ffb3c7','#ffdc94'].forEach((v,i)=>c.addColorStop(i/6,v))
   const total=2*(H+6-176)+Math.PI*182,part=total/2*grow
   g.save();g.globalAlpha=fade;g.setLineDash([part,total-2*part,part,0])
   if(grow>0){chalk(6,10,c,false);chalk(6,10,c,false);g.globalAlpha=fade*grow;line(arch(2,false),'#fff3dc',1.5)}else for(let j=0;j<208;j++)rand()
   g.restore()
   dust(1700)
   const flame=new Path2D('M0 0Q-9 -7 -3 -16Q-1 -11 2 -24Q10 -9 0 0Z')
   ;[[176,-15,1.35,.44],[134,-10,1.1,.5],[218,-10,1.1,.56]].forEach(([x,y,size,when],j)=>{
    const pop=ease((turn-when)/.08)
    at(x,y,(j-1)*.28+[-.06,0,.06][(pose+j)%3],()=>{
     g.scale(size*pop,size*pop*(1+.1*Math.sin(5*t+j*2)))
     g.globalAlpha=fade*(pop?.9:0);fill(flame,'#ffc59a');g.globalAlpha=fade*(pop?1:0)
     crayon(flame,'#ff8f6b',2,6);crayon('M0 -3Q-3 -7 1 -13','#ffe9a8',1.6,3)
    })
   })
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
