function pendants(g,t){
 const gold='#f6c475',cream='#fff5db'
 function wire(p,c,w){
  g.strokeStyle=c;g.lineWidth=w;g.stroke(new Path2D(p))
 }
 for(const side of [0,1]){
  g.save()
  if(side){g.translate(352,0);g.scale(-1,1)}
  for(const [x,len,k,phase] of [[-24,137,1.05,0],[32,23,.65,1],[76,14,.47,2],[-24,319,.65,0]]){
   g.save()
   const start=-56
   g.translate(x,start)
   g.rotate((len>100?.042:.12)*Math.sin(t+phase))
   const cord=(len===319?"M0 179V":"M0 0V")+len
   wire(cord,'#181827',3);wire(cord,cream,1.2)
   g.translate(0,len);g.scale(k,k)
   g.fillStyle=gold
   g.beginPath();g.arc(0,-6,2.4,0,2*Math.PI);g.fill()
   const cross='M-3 0H3V11H14V17H3V39H-3V17H-14V11H-3Z'
   const metal=g.createLinearGradient(-14,0,14,35)
   metal.addColorStop(0,gold);metal.addColorStop(.45+.32*Math.sin(t+phase),cream);metal.addColorStop(1,'#c99552')
   wire(cross,'#241924',3);g.shadowBlur=7+5*Math.cos(t+phase);g.shadowColor='#ffd085'
   g.fillStyle=metal;g.fill(new Path2D(cross))
   wire('M0 2V37M-12 14H12','#fffcec',1.2)
   g.restore()
  }
  wire('M-20 498Q-19 524 7 519T26 496',gold,1.6)
  g.restore()
 }
}
// chalk: 손그림 버전(57). 굵은 파스텔 털실로 그리고 빛은 지나가지 않는다.
function threadCross(g,t,x,y,flip,chalk){
 g.save();g.translate(x,y);g.rotate(flip?.12:-.105)
 // 손으로 감은 실: 가닥마다 길이·각도가 조금씩 다르다. 씨앗이 고정이라 프레임마다 모양은 같다.
 let seed=flip?977:331
 const rnd=()=>(seed=seed*16807%2147483647)/2147483647,j=a=>(rnd()-.5)*a
 const silk=g.createLinearGradient(-32,-37,33,64)
 ;(chalk?['#ffb3c7','#ffdc94','#fff3dc','#a9e6c8','#ffdc94','#ffb3c7']:['#af793f','#ffdfa0','#fff3ca','#bea16b','#fce0a6','#ba8144']).forEach((c,i)=>silk.addColorStop(i/5,c))
 const curve=p=>{
  const d=new Path2D();d.moveTo(p[0][0],p[0][1])
  for(let i=1;i<p.length-1;i++)d.quadraticCurveTo(p[i][0],p[i][1],(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2)
  d.lineTo(p[p.length-1][0],p[p.length-1][1]);return d
 }
 const yarn=(d,width,color)=>{g.lineWidth=chalk?width*1.55:width;g.strokeStyle=color;g.stroke(d)}
 // 매듭에서 나갔다 돌아오는 느슨한 고리. sag 는 처진 정도, sway 는 끝의 흔들림.
 const loop=(a,len,wide,sag=0,sway=0)=>{
  const c=Math.cos(a),s=Math.sin(a)
  return curve([[0,0],[.3,-wide],[.78,-wide*.85],[1.04,-wide*.2],[1,wide*.5],[.7,wide],[.26,wide*.7],[0,0]].map(([u,v],i)=>{
   const px=u*len+j(2.2),py=v+j(1.8)+sag*u*u+sway*u*u
   return i%7?[px*c-py*s,px*s+py*c]:[j(2),j(2)]
  }))
 }
 // 꼬리: 매듭에 묶인 쪽은 가만히 있고 끝으로 갈수록 크게, 늦게 흔들린다.
 const tail=(base,amp,phase,lag=.5)=>base.map(([px,py],i)=>{
  const u=i/(base.length-1),k=amp*u**1.6,a=t+phase-i*lag
  return [px+k*.45*Math.sin(a+.8),py+k*Math.sin(a)]
 })
 const fray=(p,n)=>{
  const [ex,ey]=p[p.length-1],[qx,qy]=p[p.length-2],dir=Math.atan2(ey-qy,ex-qx)
  for(let i=0;i<n;i++){
   const a=dir+(i-(n-1)/2)*.42+j(.2)+.1*Math.sin(2*t+i*1.9),l=5+rnd()*6
   yarn(curve([[ex,ey],[ex+l*.5*Math.cos(a-.2),ey+l*.5*Math.sin(a-.2)],[ex+l*Math.cos(a),ey+l*Math.sin(a)]]),.55,'#ffe9b4b0')
  }
 }
 // 꼬리는 프레임 쪽을 향하고, 십자가는 매듭에 묶인 채 바로 서 있다.
 g.save()
 if(flip)g.rotate(Math.PI-.24) // 아래 모서리 꼬리는 사진 밖(프레임 아래)으로 눕힌다
 const along=tail([[0,0],[13,-13],[31,-19],[47,-8],[58,-17],[52,-25],[45,-16],[63,-7],[84,-13],[104,-21],[122,-11],[139,-15],[153,-8]],8,0,.42)
 const down=tail([[0,0],[-12,9],[-23,24],[-15,41],[-26,58],[-31,77],[-19,93],[-28,111],[-24,127],[-30,141]],7,2.1,.48)
 const ply=(p,off)=>p.map(([a,b],i)=>[a+off*(i/p.length)**2*Math.sin(i*1.3),b+off*(i/p.length)**2*Math.cos(i*.9)])
 for(const p of [along,down]){
  yarn(curve(p),3.6,'#25191290');yarn(curve(p),1.7,silk)
  yarn(curve(ply(p,7)),.8,'#ffe9afc4')
  fray(p,3)
 }
 const stub=tail([[0,0],[-8,-9],[-10,-19],[-17,-26]],2.5,4,.9)
 yarn(curve(stub),1.3,silk);fray(stub,3)
 g.restore()
 const up=-Math.PI/2,arms=[
  [up,43,5.5],[up+.08,37,4],[up-.06,46,6.5],
  [-up,60,5.5],[-up-.07,53,4],[-up+.05,64,7],
  [Math.PI,37,5,-3],[Math.PI-.1,31,3.5,-5],
  [0,40,5,4],[.09,34,3.5,6]
 ].map(([a,len,wide,sag])=>loop(a+j(.07),len,wide,sag))
 // 한 가닥은 풀려서 아래로 늘어진다.
 const slack=loop(.5,29,8,9,2.2*Math.sin(t+1.2))
 arms.forEach(d=>yarn(d,3.9,'#251912a8'))
 yarn(slack,3,'#25191280')
 arms.forEach((d,i)=>yarn(d,i%3?1.25:2,i%3===1?'#ffe6ad':silk))
 yarn(slack,1.1,'#f3cd8a')
 for(let i=0;i<5;i++){
  const a=(i%2?-.8:.75)+j(.5),l=5+rnd()*3,ox=j(3),oy=j(3)
  const wrap=curve([[ox-l*Math.cos(a),oy-l*Math.sin(a)],[ox+j(2),oy+j(2)],[ox+l*Math.cos(a),oy+l*Math.sin(a)]])
  yarn(wrap,3.4,'#2519129c');yarn(wrap,1.9,silk)
 }
 if(chalk){g.restore();return}
 // 빛은 실을 따라 한 번 천천히 지나간다.
 g.shadowColor='#ffcd75';g.shadowBlur=6;g.globalAlpha=.8
 g.setLineDash([16,314]);g.lineDashOffset=-330*t/(2*Math.PI)
 yarn(arms[5],1.6,'#fff8d8');g.lineDashOffset-=150;yarn(arms[8],1.4,'#fff7db')
 g.restore()
}
