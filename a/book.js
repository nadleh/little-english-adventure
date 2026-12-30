'use strict';
const asset = name => (window.BOOK_ASSETS && window.BOOK_ASSETS[name]) || 'assets/' + name;
const BOOK = [
 {id:'gate',title:'뾰족한 문',word:'LOOK',meaning:'봐요',hint:'문이나 토끼를 콕 눌러 보세요.',img:'gate.webp',alt:'두 작은 크림색 토끼가 뾰족한 나무 문을 발견해요.',
  ko:'파랑 토끼와 초록 토끼가 정원 끝에서 뾰족한 문을 찾았어요. 문 모양이 꼭 산 같아요.',en:'Look at the door!',question:'파랑 토끼 친구가 먼저 문을 콕 눌러 볼까? 초록 토끼도 문을 찾아 봐요.'},
 {id:'open',title:'문 안의 A',word:'A',meaning:"알파벳 이름 · 에이",hint:'커다란 A를 눌러 이름을 들어 보세요. 문 위 사과도 찾아요.',img:'open.webp',alt:'두 토끼가 열린 문 양쪽에 서 있고 밝은 오솔길이 보여요.',
  ko:"문이 열렸어요. 문 안에 커다란 A가 서 있어요. A는 '에이'라고 불러요.",en:'This is A.',question:'초록 토끼 친구가 A를 눌러 볼까? 손가락으로 A 모양을 그려 볼까?'},
 {id:'run',title:'사과나무 길',word:'RUN',meaning:'달려요',hint:'각자의 토끼를 눌러 달리게 해 주세요.',img:'path.webp',alt:'사과나무 사이로 햇빛이 비치는 오솔길이에요.',
  ko:'문을 지나니 사과나무 길이 나왔어요. 토끼들이 신나게 달려가요.',en:'Run, run!',question:'손가락 두 개로 무릎 위를 달려 볼까? 파랑 토끼 먼저, 다음은 초록 토끼.'},
 {id:'look',title:'빨간 사과',word:'APPLE',meaning:'사과',hint:'토끼를 누르면 LOOK, 사과를 누르면 APPLE!',img:'look.webp',alt:'두 토끼가 나무에 매달린 빨간 사과를 올려다봐요.',
  ko:'토끼들이 나무 아래에서 멈췄어요. 위를 봐요. 빨간 사과가 있어요. 영어로 apple이에요.',en:'Look up. Apple!',question:'누가 사과를 찾았지? 초록 토끼 친구 먼저, 파랑 토끼도 눌러 볼까? (보호자 참고: apple의 첫소리 /æ/.)'},
 {id:'jump',title:'콩콩, 함께 뛰어요',word:'JUMP',meaning:'뛰어 올라요',hint:'토끼를 한 마리씩 콕. 두 토끼가 뛰면 사과가 바구니로 떨어져요.',img:'tree.webp',alt:'사과나무 아래에 두 토끼와 바구니가 있어요.',
  ko:'사과가 너무 높아요. 둘이 같이 콩콩 뛰면 닿을까?',en:'Jump! Jump!',question:'손가락 두 개로 콩콩! 파랑 토끼 한 번, 초록 토끼 한 번.'},
 {id:'final',title:'반쪽씩 나누어요',word:'A',meaning:'오늘 만난 친구 · A, Apple',hint:'A와 사과를 눌러 오늘의 소리를 다시 들어요.',img:'final.webp',alt:'두 토끼가 바구니 옆에 앉아 사과를 반쪽씩 나누어 먹어요.',
  ko:'토끼들은 사과를 반으로 나눠 먹었어요. 오늘 영어 세상에서 만난 친구는 A, 그리고 apple. 내일은 어떤 문이 나올까?',en:'A. Apple. Bye-bye!',question:'A를 눌러 볼 사람? 사과를 눌러 볼 사람? 집에서 빨간 것 하나 찾아봐요.'}
];
const WORDS={LOOK:{meaning:'봐요',file:'look.mp3',spoken:'Look'},A:{meaning:'알파벳 이름 · 에이',file:'letter-a.mp3',spoken:'Ay'},RUN:{meaning:'달려요',file:'run.mp3',spoken:'Run'},APPLE:{meaning:'사과',file:'apple.mp3',spoken:'Apple'},JUMP:{meaning:'뛰어 올라요',file:'jump.mp3',spoken:'Jump'}};
const $ = s => document.getElementById(s);
let index=0, activeWord='LOOK', sound=true, taps=new Set(), burstTimer, fallTimer, generation=0;
let cleanupTimers = new Map();
const motionReduced=matchMedia('(prefers-reduced-motion: reduce)');
const player=$('speechAudio');
const assets=Object.fromEntries(Object.values(WORDS).map(w=>[w.file,asset(w.file)]));
const allowed = new Set(Object.keys(WORDS));
function wordsMarkup(w){return w==='A'?'A <span class="lower">a</span>':w==='APPLE'?'<span class="initial">A</span>PPLE':w}
function announce(msg){$('audioStatus').textContent=msg}
function stopAudio(){try{player.pause();player.currentTime=0}catch(e){}}
function selectWord(w){if(!allowed.has(w))return;activeWord=w;$('wordText').innerHTML=wordsMarkup(w);$('meaning').textContent=WORDS[w].meaning;$('wordButton').setAttribute('aria-label',WORDS[w].spoken+' 듣기')}
function speak(w){
 if(!allowed.has(w)) return;
 stopAudio();
 if(!sound){announce('소리 꺼짐 · 부모님이 읽어 주세요.');return}
 // Local, bundled MP3 is played directly within the user gesture. No microphone,
 // remote voice service, account or analytics. Letter A uses the spoken name "Ay".
 player.src=assets[WORDS[w].file];player.dataset.word=w;
 const request=generation;const promise=player.play();
 if(promise && promise.then)promise.then(()=>{if(request===generation && player.dataset.word===w)announce(WORDS[w].spoken+' · 듣는 중')}).catch(()=>{if(request===generation)announce('소리를 재생하지 못했어요. 낱말을 다시 누르거나 부모님이 읽어 주세요.')});
}
player.addEventListener('ended',()=>{if(sound)announce('다시 누르면 소리를 들어요.')});
player.addEventListener('error',()=>{if(sound)announce('소리를 재생할 수 없어요. 부모님이 읽어 주세요.')});
function showWord(w){selectWord(w);speak(w);clearTimeout(burstTimer);
 const burst=$('burst');burst.innerHTML=wordsMarkup(w);burst.classList.remove('show');
 void burst.offsetWidth;burst.classList.add('show');burstTimer=setTimeout(()=>burst.classList.remove('show'),1450);
}
function makeHot(label,x,y,width,height,word,{letter=false,mark=true,fx=false}={}){
 const b=document.createElement('button');b.type='button';b.className='hotspot'+(letter?' letter-target':'')+(mark?'':' marker-off');
 b.setAttribute('aria-label',label);b.style.left=x+'%';b.style.top=y+'%';b.style.setProperty('--w',width+'%');b.style.setProperty('--h',height+'%');
 if(letter)b.innerHTML='A <span class="lower">a</span>'; else if(mark)b.innerHTML='<span aria-hidden="true" class="touchmark"></span>';
 b.addEventListener('click',()=>{showWord(word);if(fx&&!motionReduced.matches){b.classList.add('flash');clearTimeout(cleanupTimers.get(b));cleanupTimers.set(b,setTimeout(()=>b.classList.remove('flash'),600))}});
 $('hotspots').appendChild(b);return b;
}
function setTwinState(){
 const c=$('twinsState');c.replaceChildren();
 if(!['run','jump'].includes(BOOK[index].id))return;
 for (const [color,label] of [['blue','파랑 토끼'],['green','초록 토끼']]){
  const span=document.createElement('span');span.className=color+(taps.has(color)?' done':'');span.textContent=label+(taps.has(color)?' · 함께했어요':' · 콕 눌러요');c.appendChild(span)
 }
 $('next').classList.toggle('ready',taps.size===2)
}
function makeSprite(color,kind,left,top,size,ratio){
 const b=document.createElement('button');b.type='button';b.className='sprite';
 const label=color==='blue'?'파랑':'초록';const w=kind.toUpperCase();
 b.setAttribute('aria-label',label+' 토끼 '+WORDS[w].meaning+' '+w);
 b.style.left=left+'%';b.style.top=top+'%';b.style.setProperty('--size',size+'%');b.style.setProperty('--ratio',ratio);let position=left;const runEnd=color==='blue'?27:72;if(kind==='run')b.classList.add('runner');
 const img=document.createElement('img');img.src=asset(color+'-'+kind+'.webp');img.alt='';b.appendChild(img);
 b.addEventListener('click',()=>{
  showWord(w);taps.add(color);setTwinState();
  if(kind==='run'){position=Math.min(runEnd,position+7);b.style.left=position+'%';}
  if(!motionReduced.matches){
   b.classList.remove('run-hop','jump-hop');void b.offsetWidth;b.classList.add(kind+'-hop');
   clearTimeout(cleanupTimers.get(b));cleanupTimers.set(b,setTimeout(()=>b.classList.remove(kind+'-hop'),760))
  }
  if(kind==='jump'&&taps.size===2){clearTimeout(fallTimer);const marker=generation;fallTimer=setTimeout(()=>{if(marker===generation)$('fallingApple')?.classList.add('fallen')},motionReduced.matches?0:720)}
 });$('actors').appendChild(b);return b;
}
function art(){
 $('actors').replaceChildren();$('hotspots').replaceChildren();
 switch(BOOK[index].id){
  case 'gate':
   makeHot('나무 문, Look!',50,47,31,59,'LOOK',{fx:true});
   makeHot('파랑 토끼, Look!',22,64,22,57,'LOOK');makeHot('초록 토끼, Look!',78,65,23,57,'LOOK');break;
  case 'open':
   makeHot('대문자 A와 소문자 a, 에이',50,44,27,30,'A',{letter:true,mark:false,fx:true});makeHot('문 위 작은 사과, Apple!',50,12,16,18,'APPLE',{fx:true});break;
  case 'run':
   makeSprite('blue','run',8,43,19,'352 / 500');
   makeSprite('green','run',50,40,19,'365 / 485');break;
  case 'look':
   makeHot('파랑 토끼가 위를 봐요, Look!',26,65,28,56,'LOOK');
   makeHot('초록 토끼가 위를 봐요, Look!',68,64,27,56,'LOOK');
   makeHot('빨간 사과, Apple!',49,25,22,23,'APPLE',{fx:true});break;
  case 'jump': {
   const a=document.createElement('button');a.type='button';a.className='apple-piece';a.id='fallingApple';
   a.setAttribute('aria-label','사과, Apple!');a.innerHTML='<img alt="" src="'+asset('apple.webp')+'">';a.addEventListener('click',()=>showWord('APPLE'));$('actors').appendChild(a);
   makeSprite('blue','jump',16,47,20,'355 / 524');
   makeSprite('green','jump',65,47,20,'350 / 516');break;
  }
  case 'final':
   makeHot('A와 a, 에이',50,20,29,23,'A',{letter:true,mark:false,fx:true});
   makeHot('파랑 토끼의 사과 반쪽, Apple!',42,53,16,23,'APPLE',{fx:true});
   makeHot('초록 토끼의 사과 반쪽, Apple!',59,53,16,23,'APPLE',{fx:true});break;
 }
}
function render(){
 generation++;clearTimeout(burstTimer);clearTimeout(fallTimer);for(const id of cleanupTimers.values())clearTimeout(id);cleanupTimers.clear();stopAudio();
 taps=new Set();$('next').classList.remove('ready');$('burst').classList.remove('show');
 const d=BOOK[index];$('sceneImage').src=asset(d.img);$('sceneImage').alt=d.alt;
 $('chapterLabel').textContent='CHAPTER A · '+String(index+1).padStart(2,'0');
 $('sceneTitle').textContent=d.title;$('sceneNumber').textContent=String(index+1).padStart(2,'0')+' / '+String(BOOK.length).padStart(2,'0');
 $('instruction').textContent=d.hint;$('narration').textContent=d.ko;$('english').textContent=d.en;$('question').textContent=d.question;
 selectWord(d.word);announce(sound?'그림이나 낱말을 누르면 소리가 나요.':'소리 꺼짐 · 부모님이 읽어 주세요.');
 art();setTwinState();
 $('prev').disabled=index===0;$('next').textContent=index===BOOK.length-1?'처음부터':'이어서';
 if(index===BOOK.length-1)$('next').classList.add('ready');
 $('pageDots').replaceChildren();
 BOOK.forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.textContent=i+1;b.setAttribute('aria-label',(i+1)+'장 '+p.title);if(i===index)b.setAttribute('aria-current','page');b.addEventListener('click',()=>{index=i;render()});$('pageDots').appendChild(b)});
}
$('prev').addEventListener('click',()=>{if(index>0){index--;render()}});
$('next').addEventListener('click',()=>{index=(index+1)%BOOK.length;render()});
$('wordButton').addEventListener('click',()=>showWord(activeWord));
$('soundToggle').addEventListener('click',()=>{sound=!sound;$('soundToggle').textContent=sound?'소리 켜짐':'소리 꺼짐';$('soundToggle').setAttribute('aria-pressed',String(sound));if(!sound){stopAudio();announce('소리 꺼짐 · 부모님이 읽어 주세요.')}else announce('그림이나 낱말을 눌러 주세요.')});
render();
// Preload the next backgrounds, local images only.
for(const d of BOOK){const im=new Image();im.src=asset(d.img)}
