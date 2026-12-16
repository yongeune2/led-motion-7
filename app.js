const $=s=>document.querySelector(s)
const styles={
 1:['이중 실버라인','은빛 선을 따라 빛이 한 바퀴 돕니다.',6],
 2:['손그림 크레용','모서리의 크레용 획이 한 줄씩 그어집니다.',7],
 3:['작은 별빛','별빛이 밝아지며 작은 별이 금선을 따라 움직입니다.',8],
 6:['매달린 십자가','길이가 다른 가는 줄에 매달린 십자가가 흔들립니다.',6],
 10:['금실 십자가','매듭은 그대로 두고 풀린 금실 끝이 살랑입니다.',9],
 15:['새벽빛','아치를 따라 호박색 빛이 천천히 번집니다.',10],
 20:['Holy Spirit','아치에 색이 차오르고 중앙 글자가 나타납니다.',16],
 51:['크레용 물결','크레용으로 그은 테두리와 별이 손그림처럼 살짝 떱니다.',6],
 52:['파스텔 번짐','파스텔 다섯 색이 테두리를 따라 천천히 흘러갑니다.',16],
 53:['연필 호랑가시','연필 선 위로 호랑가시 가지가 자라고 열매가 맺힙니다.',9],
 54:['실버라인 손그림','01을 분필로. 은빛 두 줄이 떨고 흰 획이 한 바퀴 덧칠됩니다.',6],
 55:['별빛 손그림','03을 크레용으로. 큰 별이 피었다 줄고 작은 별이 오갑니다.',8],
 56:['매달린 십자가 손그림','06을 크레용으로. 빗금으로 칠한 십자가가 줄에 매달려 흔들립니다.',6],
 57:['털실 십자가 손그림','10을 파스텔 털실로. 매듭은 그대로, 풀린 끝이 살랑입니다.',9],
 58:['새벽빛 손그림','15를 분필로. 아치 위로 손으로 그은 햇살이 물결칩니다.',10],
 59:['Holy Spirit 손그림','20을 파스텔로. 아치가 그어지고 꼭대기에 불꽃 셋이 켜집니다.',16]
}
const ids=Object.keys(styles).map(Number)
const arch=id=>[15,20,58,59].includes(id)
const query=new URLSearchParams(location.search)
let n=Number(query.get('frame')),bg=Number(query.get('bg'))
if(!ids.includes(n))n=2
if(!Number.isInteger(bg)||bg<0||bg>3)bg=0
let zoom=query.has('view')?query.get('view')==='side':!query.has('ref')&&matchMedia('(max-width:740px)').matches
// 참고 시안 보기: ref=안.곡.화면 (예: c1.A-1.led). bare 는 모션 창을 빼고 원본만.
let mode=query.has('ref'),[rc,rs,rk]=parseRef(query.get('ref')),bare=query.get('bare')==='1'
const ctx=$('.side canvas').getContext('2d'),other=$('.right canvas').getContext('2d')
const buttons=ids.map(id=>{
 const b=document.createElement('button'),c=document.createElement('canvas')
 c.width=620;c.height=608
 b.innerHTML='<b>'+String(id).padStart(2,'0')+'</b>'+styles[id][0]
 b.prepend(c);$('nav').append(b)
 const g=c.getContext('2d')
 g.translate(134,56)
 draw(g,id,id===20||id===59?4.5:1.95)
 g.globalCompositeOperation='destination-over'
 g.fillStyle='#23334b';g.beginPath()
 g.roundRect(0,0,352,496,arch(id)?[176,176,0,0]:0);g.fill()
 b.onclick=()=>select(id)
 return b
})
function select(id){n=id;bare=false;time=n===20||n===59?4.5:1.95;sync()}
const logo=new Image(),poster=$('#poster').getContext('2d')
const lettering=document.createElement('canvas')
lettering.width=1640;lettering.height=440
logo.onload=()=>{
 const c=lettering.getContext('2d')
 const top=new Path2D('M0 0H861V398H710L654 432L600 426L548 386L350 378L176 397L0 350Z')
 c.save();c.clip(top);c.drawImage(logo,0,0);c.restore()
 c.translate(783,-354)
 const bottom=new Path2D();bottom.rect(0,0,861,900);bottom.addPath(top)
 c.clip(bottom,'evenodd');c.drawImage(logo,0,0)
 paint()
}
logo.src='title.png'
function drawTitle(){
 if(!arch(n)||zoom||mode)return
 poster.clearRect(0,0,1640,440)
 if(n!==20){poster.drawImage(lettering,0,0);return}
 const u=time/(Math.PI*2)
 const end=[0,268,438,550,797,993,1180,1240,1372,1450,1640]
 poster.globalAlpha=.18;poster.drawImage(lettering,0,0)
 for(let i=0;i<10;i++){
  const h=440*Math.min(1,Math.max(0,u*15-i))
  if(!h)continue
  poster.globalAlpha=Math.min(1,(1-u)*10)
  const x=end[i],w=end[i+1]-x
  poster.drawImage(lettering,x,440-h,w,h,x,440-h,w,h)
 }
 poster.globalAlpha=1
}
const swatches=Array.from(document.querySelectorAll('.swatches button'))
swatches.forEach((b,i)=>b.onclick=()=>{bg=i;sync()})
let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,time=n===20?4.5:1.95,then=performance.now(),raf
function paint(){
 ctx.setTransform(2,0,0,2,96,112);ctx.clearRect(-48,-56,448,608)
 draw(ctx,n,time)
 drawTitle()
 if(!zoom){other.clearRect(0,0,896,1216);other.drawImage(ctx.canvas,0,0)}
}
function loop(now){
 if(now-then>=1000/32){
  const period=1000*styles[n][2]
  time=(time+Math.min(100,now-then)*2*Math.PI/period)%(2*Math.PI);then=now;paint()
 }
 raf=requestAnimationFrame(loop)
}
function play(){
 cancelAnimationFrame(raf)
 $('#play').setAttribute('aria-label',playing?'일시정지':'재생')
 $('#play').innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="'+(playing?'M6 4H10V20H6ZM14 4H18V20H14Z':'M6 3L21 12 6 21Z')+'"/></svg>'
 if(playing){then=performance.now();raf=requestAnimationFrame(loop)}
}
function sync(){
 const stage=$('#stage'),cams=!mode||(rk==='led'&&!bare)
 stage.dataset.bg=bg
 stage.classList.toggle('arch',arch(n))
 stage.classList.toggle('zoom',zoom)
 stage.classList.toggle('song',mode)
 stage.classList.toggle('nocam',!cams)
 stage.classList.toggle('c4',rc==='c4')
 document.body.classList.toggle('ref',mode)
 stage.setAttribute('aria-label',(mode?concept(rc).no+' '+SONGS[rs].join(' ')+' 시안, ':'')+(cams?(zoom?'왼쪽 카메라 장식 확대':'전체 LED의 좌우 카메라 장식'):'모션 없이 원본만'))
 const src=mode?refSrc(rk,rc,rs):''
 if($('#song').dataset.src!==src){
  // 큰 그림이 오기 전까지는 작은 그림을 깔아 둔다.
  $('#song').dataset.src=src;$('.led').classList.remove('miss');$('#song').classList.remove('ok')
  $('.led').style.backgroundImage=mode?'url("'+refSrc(rk,rc,rs,1)+'")':''
  if(mode)$('#song').src=src;else $('#song').removeAttribute('src')
 }
 $('#m7').setAttribute('aria-pressed',!mode);$('#mref').setAttribute('aria-pressed',mode)
 $('#bare').setAttribute('aria-pressed',bare);$('#bare').disabled=rk!=='led'
 $('#full').setAttribute('aria-pressed',!zoom);$('#detail').setAttribute('aria-pressed',zoom)
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',ids[i]===n))
 swatches.forEach((b,i)=>b.setAttribute('aria-pressed',i===bg))
 $('#name').innerHTML='<b>'+String(n).padStart(2,'0')+'</b>'+styles[n][0]
 $('#note').textContent=styles[n][1]
 $('#note').textContent+='  ·  '+styles[n][2]+'초'
 const url=new URL(location.href)
 url.searchParams.set('frame',n);url.searchParams.set('bg',bg);url.searchParams.set('view',zoom?'side':'full')
 if(mode)url.searchParams.set('ref',rc+'.'+SONGS[rs][0]+'.'+rk);else url.searchParams.delete('ref')
 if(mode&&bare)url.searchParams.set('bare',1);else url.searchParams.delete('bare')
 try{if(location.protocol!=="file:")history.replaceState(null,'',url)}catch{} // 다른 페이지 안에 끼워 보일 때는 주소를 못 바꾼다
 refSync()
 paint()
}
$('#song').onload=()=>$('#song').classList.add('ok')
$('#m7').onclick=()=>{mode=false;sync()}
$('#mref').onclick=()=>{mode=true;zoom=false;sync()}
$('#bare').onclick=()=>{bare=!bare;sync()}
$('#zoomsrc').onclick=()=>openBox(rk,rc,rs)
$('#play').onclick=()=>{playing=!playing;play()}
$('#detail').onclick=()=>{zoom=true;sync()}
$('#full').onclick=()=>{zoom=false;sync()}
$('#share').onclick=async()=>{
 try{await navigator.clipboard.writeText(location.href);$('#share span').textContent='복사 완료';setTimeout(()=>$('#share span').textContent='시안 링크 복사',1800)}
 catch{prompt('시안 주소를 복사하세요',location.href)}
}
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||$('#box').open||e.target.tagName==='VIDEO'||!['ArrowLeft','ArrowRight'].includes(e.key))return
 select(ids[(ids.indexOf(n)+ids.length+(e.key==='ArrowLeft'?-1:1))%ids.length])
})
refInit();sync();play()
