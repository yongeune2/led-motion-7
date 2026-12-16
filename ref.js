// 참고 시안: 원본 사이트의 그림·영상을 그대로 불러온다(복사본을 두지 않는다).
const ORIGIN='https://team-luke-worship.netlify.app/yongin1219/design/'
const SONGS=[
 ['A-1','참 반가운 성도여'],['A-2','천사들의 노래가'],['A-3','찬양해 그 이름'],['A-4','고요한 밤 하늘 별들 반짝일 때'],['A-5','그 이름'],
 ['A-6','빛 되신 주 · 만왕의 왕 내 주께서'],['A-7','내 구주 예수님 · 오 거룩한 밤'],['B-1','생명의 말씀'],
 ['C-1','자유를 선포해'],['C-2','WASHED'],['C-3','주와 함께 걸어가네 · 주를 찾는 모든 자들이'],['C-4','내 아버지 집에는 기쁨이 넘쳐나네'],['C-5','일어나라 주의 백성 (예비)'],['C-6','함께 지어져 가네']
]
const DUETS=['A-5','C-3','C-5','C-6']
const CONCEPTS=[
 {id:'c1',no:'1안',short:'Holy Spirit',name:'한 글자씩 켜지는 Holy Spirit',pick:true,
  idea:'포스터의 Holy Spirit 레터링을 가사 위에 한 줄로 두고, 곡이 지날 때마다 글자에 하나씩 불이 들어와요. 찬양 A가 끝나면 Holy, 마지막 곡 "함께 지어져 가네"에서 Holy Spirit이 다 켜져요.',
  why:'이번 주제 "성령으로 행하는 사람"이 예배 흐름 그대로 화면에 쌓여요. 포스터 원본 글자를 손대지 않고 써서 포스터와 LED가 한눈에 같은 예배로 보여요. 중계 화면에서도 지금이 예배 어디쯤인지 보여요.',
  move:'켜진 글자는 천천히 숨 쉬듯 밝아졌다 어두워지고, 새로 켜지는 글자는 곡 시작 5초 동안 아래에서 위로 차올라요. 위로 작은 눈송이가 떠다녀요.',
  care:'곡 순서가 바뀌면 켜지는 글자도 같이 바꿔야 해요. C-5(예비)를 안 하면 C-6에서 바로 완성되게 만들어 둘게요.',
  map:'A-1 H · A-2 o · A-3 l · A-4 y (A-5 ~ A-7 유지) · B-1 S · C-1 p · C-2 i · C-3 r · C-4 i · C-5 t · C-6 완성'},
 {id:'c4',no:'2안',short:'검정 입체',name:'검정 위의 입체',
  idea:'LED 바탕을 깊은 검정으로 비우고, 포스터 레터링을 입체로 세워요. 글자마다 두께와 그림자가 생기고, 뒤로는 빛줄기 아치가 겹겹이 멀어지며 공간이 깊어 보여요.',
  why:'검정은 LED가 꺼진 부분이라 무대 조명과 사람이 더 또렷해지고, 빛나는 선과 글자만 떠 있어 입체감이 가장 커요. 양옆 아치와 PGM 창도 도톰한 액자처럼 튀어나와 보여요.',
  move:'아치 빛줄기가 안쪽으로 천천히 흘러 들어가고, 빛망울이 앞뒤 깊이를 두고 떠다녀요. 글자 테두리에 빛이 스쳐 지나가요.',
  care:'크레용 그림(이전 2안)을 대신하는 안이에요. 검정이 많아 LED 밝기를 낮춰도 되지만, 카메라에 무대가 어둡게 잡히지 않게 무대 조명을 조금 올려야 해요.',
  map:'곡 분위기에 맞춰 아치 빛줄기 색만 바뀌어요. 글자는 14곡 모두 같은 입체 레터링'},
 {id:'c3',no:'3안',short:'성령의 바람',name:'성령의 바람',
  idea:'포스터 다섯 색 크레용 선이 바람처럼 화면을 가로질러 흘러요. 가사 자리는 비워 두고 위아래로만 지나가요.',
  why:'가사가 가장 잘 읽히고, 어떤 곡에 틀어도 어색하지 않아요. 순서가 바뀌거나 곡이 추가돼도 그대로 쓸 수 있어요.',
  move:'빠른 곡(WASHED, 내 아버지 집에는)은 선이 많고 빠르게, 느린 곡(빛 되신 주, 함께 지어져 가네)은 적고 천천히 흘러요.',
  care:'곡마다 차이가 색과 빠르기뿐이라 1·2안보다 이야기는 약해요.',
  map:'곡 BPM으로 선 개수와 빠르기, 곡 분위기로 색 조합'}
]
const KINDS=[
 ['led','인물','노래 구간에 나가는 화면이에요. 원본의 인물 자리는 가리고, 그 위에 고른 모션 창을 규격 위치(한쪽 1408 × 1984)에 올렸어요.'],
 ['pgm','PGM','큰 후렴과 간주에는 가운데 16:9 창에 중계 화면(PGM)이 나가고 가사는 맨 위로 올라가요. 양옆 인물 창이 없어서 모션은 얹지 않아요.'],
 ['w','디자인만','인물도 PGM도 없이 디자인만 나가는 화면이에요. 인트로와 엔딩에 가사 없이 이 배경으로 써요. 모션은 얹지 않아요.']
]
const SHAPES=[
 ['L','아치 (지금)','양옆 세로 아치. 창문 너머로 보이는 느낌이고 화면 가장자리를 꽉 써요. 카메라 화면 양옆이 많이 잘려 인물을 가운데 두고 가슴 위로 잡아야 해요.'],
 ['O','트리 오너먼트','트리 장식 구슬처럼 위에서 매달린 둥근 창. 성탄 느낌이 가장 강해요. 원이라 얼굴을 정가운데 두면 가장 예뻐요.'],
 ['W','눈 쌓인 창문','빨강·초록 크레용 테두리 위에 눈이 쌓인 창. 가로가 넓어(약 4:3) 카메라 화면이 덜 잘리고, 한 창에 두 사람도 들어가요.'],
 ['M','가운데 와이드 창','카메라 화면을 16:9 그대로 한 화면으로. 잘림이 없고 가사는 맨 위에 와요. PGM 창과 같은 모양이라 인물에도 쓰면 화면이 한 가지로 통일돼요. 듀엣은 CAM 9 투샷. 창 아래쪽이 밴드에 조금 가릴 수 있어요.']
]
const SHAPE_SONGS=[['A-1','한 사람'],['A-5','듀엣']]
const VIDEOS=[['00_인트로_30초','인트로 30초, 음악 포함'],['대기1_HolySpirit불빛','대기 1 Holy Spirit 불빛'],['대기2_성령의바람','대기 2 성령의 바람'],['대기3_크레용성탄','대기 3 크레용 성탄'],['대기4_예배안내','대기 4 예배 안내']]
const refUrl=p=>ORIGIN+encodeURI(p)
const refSrc=(k,c,i,small)=>refUrl(k+'/'+c+'/'+SONGS[i][0]+(small?'_s':'')+'.jpg')
const concept=c=>CONCEPTS.find(x=>x.id===c)
function parseRef(v){
 const [c,s,k]=(v||'').split('.'),i=SONGS.findIndex(x=>x[0]===s)
 return [concept(c)?c:'c1',i<0?0:i,KINDS.some(x=>x[0]===k)?k:'led']
}
// 눌린 상태가 보이는 단추 줄. 같은 줄을 여러 곳에 그려도 한 값을 가리킨다.
function seg(where,options,current,pick){
 for(const el of document.querySelectorAll(where)){
  el.innerHTML=options.map(([v,t])=>'<button aria-pressed="'+(v===current)+'" data-v="'+v+'">'+t+'</button>').join('')
  el.onclick=e=>{const b=e.target.closest('[data-v]');if(b)pick(b.dataset.v)}
 }
}
const shot=(box,src,label)=>'<button class="shot" data-box="'+box+'"><img src="'+src+'" alt="" loading="lazy"><span>'+label+'</span></button>'
const conceptTabs=ids=>CONCEPTS.filter(c=>ids.includes(c.id)).map(c=>[c.id,c.no+' '+c.short])
let shapeC='c1',videoF='led',drawn={}
// 값이 바뀐 묶음만 다시 그린다(재생 중인 영상이 끊기지 않게).
function once(key,value,fn){if(drawn[key]!==value){drawn[key]=value;fn()}}
function refSync(){
 $('#pick').hidden=$('#ref').hidden=!mode
 if(!mode)return
 const [code,title]=SONGS[rs],c=concept(rc),kind=KINDS.find(k=>k[0]===rk)
 seg('.cseg',conceptTabs(['c1','c4','c3']),rc,v=>{rc=v;sync()})
 seg('.kseg',KINDS,rk,v=>{rk=v;sync()})
 once('chips',1,()=>{
  $('#chips').innerHTML=SONGS.map(([s,t],i)=>'<button data-i="'+i+'" title="'+t+'"'+(i&&s[0]!==SONGS[i-1][0][0]?' class="gap"':'')+'>'+s+'</button>').join('')
  $('#chips').onclick=e=>{const b=e.target.closest('[data-i]');if(b){rs=+b.dataset.i;sync()}}
 })
 document.querySelectorAll('#chips button').forEach((b,i)=>b.setAttribute('aria-pressed',i===rs))
 $('#refnow').innerHTML='<b>'+code+'</b>'+title+'<span>'+(rk==='led'?(DUETS.includes(code)?'듀엣 곡, 왼쪽 CAM 2와 오른쪽 CAM 9':'한 사람이 부르는 곡, 양옆에 같은 카메라'):kind[1]+' 화면')+'</span>'
 $('#kindnote').textContent=kind[2]
 $('#galhead').textContent='14곡 한눈에 보기, '+c.no+' '+kind[1]
 once('gallery',rk+rc,()=>{$('#gallery').innerHTML=SONGS.map(([s,t],i)=>shot(rk+','+rc+','+i,refSrc(rk,rc,i,1),'<b>'+s+'</b>'+t)).join('')})
 document.querySelectorAll('#gallery .shot').forEach((b,i)=>b.classList.toggle('on',i===rs))
 $('#trihead').textContent=code+' '+title
 once('tri',rk+rs,()=>{
  $('#tri').innerHTML=CONCEPTS.map(x=>'<article>'+shot(rk+','+x.id+','+rs,refSrc(rk,x.id,rs,1),'크게 보기')+
   '<h3><b>'+x.no+'</b>'+x.name+(x.pick?'<em>추천</em>':'')+'</h3><p>'+x.idea+'</p><dl><dt>좋은 점</dt><dd>'+x.why+'</dd><dt>움직임</dt><dd>'+x.move+'</dd><dt>곡별 구성</dt><dd>'+x.map+'</dd><dt>주의</dt><dd class="care">'+x.care+'</dd></dl></article>').join('')
 })
 seg('#sseg',conceptTabs(['c1','c3']),shapeC,v=>{shapeC=v;refSync()})
 once('shapes',shapeC,()=>{
  $('#shapes').innerHTML=SHAPES.map(([k,t,d],i)=>'<article><h3>'+t+'</h3><p>'+d+'</p><div>'+
   SHAPE_SONGS.map(([s,who],j)=>shot('alt,'+shapeC+','+(i*2+j),shapeSrc(k,shapeC,s,1),who+' '+s)).join('')+'</div></article>').join('')
 })
 seg('#vseg',[['led','현장 LED 6272 × 2432'],['yt','유튜브 3840 × 2160']],videoF,v=>{videoF=v;refSync()})
 once('videos',videoF,()=>{
  $('#videos').innerHTML=VIDEOS.map(([n,t],i)=>'<figure><video src="'+refUrl('intro/'+n+'_'+videoF+'.mp4')+'" poster="'+refUrl('intro/'+n+'_'+videoF+'.jpg')+'" '+(i?'loop muted ':'')+
   'playsinline controls preload="none" style="aspect-ratio:'+(videoF==='led'?'2.58':'16/9')+'"></video><figcaption>'+t+'</figcaption></figure>').join('')
 })
}
const shapeSrc=(k,c,s,small)=>k==='L'?refUrl('led/'+c+'/'+s+(small?'_s':'')+'.jpg'):refUrl('alt/'+k+'_'+c+'_'+s+(small?'_s':'')+'.jpg')
// 크게 보기 창: 곡·안·화면을 넘기고, 그림을 눌러 실제 크기로 본다.
let bk='led',bc='c1',bi=0
const boxItems=()=>bk==='alt'
 ?SHAPES.flatMap(([k,t])=>SHAPE_SONGS.map(([s,who])=>[shapeSrc(k,bc,s),t+', '+who+' '+s]))
 :SONGS.map(([s,t],i)=>[refSrc(bk,bc,i),s+' '+t])
function boxSync(){
 const list=boxItems(),im=$('#boxim img')
 bi=(bi+list.length)%list.length
 $('#boxim').classList.remove('big','miss')
 im.src=list[bi][0];im.alt=list[bi][1]
 $('#boxtitle').textContent=concept(bc).no+' '+(bk==='alt'?'':KINDS.find(k=>k[0]===bk)[1]+' ')+list[bi][1]
 $('#boxcount').textContent=(bi+1)+' / '+list.length
 seg('#boxc',conceptTabs(bk==='alt'?['c1','c3']:['c1','c4','c3']),bc,v=>{bc=v;boxSync()})
 seg('#boxk',bk==='alt'?[]:KINDS,bk,v=>{bk=v;boxSync()})
 $('#boxuse').hidden=bk==='alt'
 $('#boxuse').textContent=bk==='led'?'이 화면에 모션 얹어 보기':'이 화면을 위 화면에 띄우기'
}
function openBox(k,c,i){bk=k;bc=c;bi=i;boxSync();$('#box').showModal()}
function refInit(){
 document.addEventListener('click',e=>{const b=e.target.closest('[data-box]');if(b){const [k,c,i]=b.dataset.box.split(',');openBox(k,c,+i)}})
 // 불러오지 못한 그림은 빈칸 대신 까닭을 보여 준다.
 document.addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.parentElement.classList.add('miss')},true)
 $('#boxprev').onclick=()=>{bi--;boxSync()}
 $('#boxnext').onclick=()=>{bi++;boxSync()}
 $('#boxclose').onclick=()=>$('#box').close()
 $('#boxuse').onclick=()=>{rk=bk;rc=bc;rs=bi;bare=false;$('#box').close();sync();$('#stage').scrollIntoView({block:'center'})}
 $('#boxim').onclick=e=>{
  if(e.target.tagName!=='IMG')return
  const area=$('#boxim'),fx=e.offsetX/e.target.clientWidth,fy=e.offsetY/e.target.clientHeight
  area.classList.toggle('big')
  area.scrollTo(fx*area.scrollWidth-area.clientWidth/2,fy*area.scrollHeight-area.clientHeight/2)
 }
 $('#box').addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft')$('#boxprev').click()
  if(e.key==='ArrowRight')$('#boxnext').click()
 })
}
