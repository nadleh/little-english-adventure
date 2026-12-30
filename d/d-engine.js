'use strict';
const CH=window.CHAPTER;const BOOK=CH.scenes,WORDS=CH.words,$=s=>document.getElementById(s);
const resolveAsset=name=>(window.BOOK_ASSETS && window.BOOK_ASSETS[name])||name;
const safeWords=new Set(Object.keys(WORDS));
const player=$('speechAudio');const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let index=0,activeWord=BOOK[0].word,sound=true,taps=new Set(),generation=0,burstTimer,ball=null,ballX=0,ballY=0,rotation=0,cleanup=new Map(),dogTarget=null;
function wordsMarkup(w){if(w===CH.letter)return w+' <span class="lower">'+w.toLowerCase()+'</span>';if(w[0]===CH.letter&&w.length>1)return '<span class="initial">'+w[0]+'</span>'+w.slice(1);return w}
function announce(t){$('audioStatus').textContent=t}
function stopAudio(){try{player.pause();player.currentTime=0}catch(e){}}
function selectWord(w){if(!safeWords.has(w))return;activeWord=w;$('wordText').innerHTML=wordsMarkup(w);$('wordText').dataset.long=String(w.length>4);$('meaning').textContent=WORDS[w].meaning;$('wordButton').setAttribute('aria-label',w+' 듣기')}
function speak(w){
 if(!safeWords.has(w))return;stopAudio();
 if(!sound){announce('소리 꺼짐 · 부모님이 읽어 주세요.');return}
 player.src=resolveAsset(WORDS[w].file);player.dataset.word=w;let g=generation;
 const p=player.play();if(p?.then)p.then(()=>{if(g===generation&&player.dataset.word===w)announce(w+' · 듣는 중')}).catch(()=>{if(g===generation)announce('소리를 재생하지 못했어요. 다시 누르거나 부모님이 읽어 주세요.')});
}
player.addEventListener('ended',()=>{if(sound)announce('다시 누르면 소리를 들어요.')});
player.addEventListener('error',()=>{if(sound)announce('소리를 재생할 수 없어요. 부모님이 읽어 주세요.')});
function word(w){if(!safeWords.has(w))return;selectWord(w);speak(w);clearTimeout(burstTimer);const b=$('burst');b.innerHTML=wordsMarkup(w);b.classList.remove('show');void b.offsetWidth;b.classList.add('show');burstTimer=setTimeout(()=>b.classList.remove('show'),1450)}
function twinState(){const box=$('twinsState');box.replaceChildren();if(!BOOK[index].twins)return;for(const [color,label] of [['blue','파랑 토끼'],['green','초록 토끼']]){const s=document.createElement('span');s.className=color+(taps.has(color)?' done':'');s.textContent=label+(taps.has(color)?' · 함께했어요':' · 콕 눌러요');box.appendChild(s)}$('next').classList.toggle('ready',taps.size===2)}
function moveBall(){
 if(!ball||ball.hidden)return;const cfg=BOOK[index].ball;let step=cfg.step||0;let next=Math.max(cfg.min,Math.min(cfg.max,ballX+step));if(next===ballX)return;
 // A stopped transition is released on the next intentional roll.
 ball.classList.remove('stopped');void ball.offsetWidth;
 ballY+=Math.abs(next-ballX)/Math.max(Math.abs(step),1)*(cfg.dy||0);ballX=next;rotation+=step>0?95:-95;
 ball.style.left=ballX+'%';ball.style.top=ballY+'%';ball.children[0].style.transform='rotate('+rotation+'deg)';
}
function stopBall(){
 if(!ball||ball.hidden)return;
 // Freeze a move where it is now. On a DOM-double/non-browser fallback, retain the last target.
 try{const parent=ball.parentElement.getBoundingClientRect(),r=ball.getBoundingClientRect();if(parent.width&&parent.height){ballX=(r.left+r.width/2-parent.left)/parent.width*100;ballY=(r.top+r.height/2-parent.top)/parent.height*100;const current=getComputedStyle(ball.children[0]).transform;const cfg=BOOK[index].ball;ballX=Math.max(cfg.min,Math.min(cfg.max,ballX));ball.classList.add('stopped');ball.style.left=ballX+'%';ball.style.top=ballY+'%';if(current&&current!=='none')ball.children[0].style.transform=current;return}}catch(e){}
 ball.classList.add('stopped');
}
function flash(b){if(reduced.matches)return;b.classList.add('flash');clearTimeout(cleanup.get(b));cleanup.set(b,setTimeout(()=>b.classList.remove('flash'),600))}
function interaction(h,b){
 if(h.word)word(h.word);
 if(h.action==='reveal'&&ball){ball.hidden=false;if(h.name.startsWith('풀숲'))b.hidden=true;}
 if(h.action==='revealDog'&&dogTarget){dogTarget.hidden=false;if(h.name.startsWith('덤불'))b.hidden=true;}
 if(h.action==='give'&&h.actor){if(!taps.has(h.actor))moveBall();taps.add(h.actor);twinState()}
 if(h.word==='HELP'&&h.actor){taps.add(h.actor);twinState()}
 if(h.action==='roll'){moveBall();if(h.actor){taps.add(h.actor);twinState()}}
 if(h.action==='stop')stopBall();
 if(h.action==='silent'){announce(h.silent||'그림 속 친구예요.');flash(b);return}
 flash(b);
}
function addHot(h){
 const b=document.createElement('button');b.type='button';b.className='hotspot'+(h.kind==='letter'?' letter-target':'');b.setAttribute('aria-label',h.name);b.style.left=h.x+'%';b.style.top=h.y+'%';b.style.setProperty('--w',h.w+'%');b.style.setProperty('--h',h.h+'%');
 if(h.kind==='letter')b.innerHTML=wordsMarkup(CH.letter);else b.innerHTML='<span class="touchmark" aria-hidden="true"></span>';
 if(h.action==='stop')b.style.zIndex='9';b.addEventListener('click',()=>interaction(h,b));$('hotspots').appendChild(b);return b;
}
function addBall(cfg){
 ballX=cfg.x;ballY=cfg.y;rotation=0;const b=document.createElement('button');b.type='button';b.className='ball-target';b.setAttribute('aria-label','파란 공, Ball!');b.style.left=ballX+'%';b.style.top=ballY+'%';b.style.setProperty('--ball-size',cfg.size+'%');b.hidden=!!cfg.hidden;if(cfg.carry)b.classList.add('carry');
 const img=document.createElement('img');img.src=resolveAsset(cfg.img);img.alt='';b.appendChild(img);b.addEventListener('click',()=>word('BALL'));$('hotspots').appendChild(b);ball=b;
}
function addSit(color,left){
 const b=document.createElement('button');b.type='button';b.className='sit-target';b.style.left=left+'%';
 b.setAttribute('aria-label',(color==='blue'?'파랑':'초록')+' 토끼 앉아요, Sit!');
 const img=document.createElement('img');img.src=resolveAsset('assets/'+color+'-stand.webp');img.alt='';b.appendChild(img);
 b.addEventListener('click',()=>{word('SIT');img.src=resolveAsset('assets/'+color+'-sit.webp');b.classList.add('seated');taps.add(color);twinState()});$('actors').appendChild(b);
}
function addWalker(color,left,max){
 const b=document.createElement('button');b.type='button';b.className='walk-target';b.style.left=left+'%';let pos=left;
 b.setAttribute('aria-label',(color==='blue'?'파랑':'초록')+' 토끼 걸어요, Walk!');
 const img=document.createElement('img');img.src=resolveAsset('assets/'+color+'-walk.webp');img.alt='';b.appendChild(img);
 b.addEventListener('click',()=>{word('WALK');taps.add(color);twinState();pos=Math.min(max,pos+6);b.style.left=pos+'%';if(color==='green'&&ball){ballX=pos+15;ball.style.left=ballX+'%';ball.style.top=ballY+'%'}if(!reduced.matches){b.classList.remove('walking');void b.offsetWidth;b.classList.add('walking');clearTimeout(cleanup.get(b));cleanup.set(b,setTimeout(()=>b.classList.remove('walking'),960))}});
 $('actors').appendChild(b);
}
function addDog(cfg){
 const b=document.createElement('button');b.type='button';b.className='dog-target';b.style.left=cfg.x+'%';b.style.top=cfg.y+'%';b.style.width=cfg.size+'%';b.hidden=!!cfg.hidden;
 b.setAttribute('aria-label','길을 알려 준 강아지, Dog!');const img=document.createElement('img');img.alt='';img.src=resolveAsset(cfg.img);b.appendChild(img);let pos=cfg.x;
 b.addEventListener('click',()=>{word('DOG');if(cfg.step){pos=Math.min(cfg.max,pos+cfg.step);b.style.left=pos+'%';if(!reduced.matches){b.classList.remove('sniff');void b.offsetWidth;b.classList.add('sniff');clearTimeout(cleanup.get(b));cleanup.set(b,setTimeout(()=>b.classList.remove('sniff'),960))}}});
 $('hotspots').appendChild(b);dogTarget=b;
}
function render(){
 generation++;clearTimeout(burstTimer);for(const id of cleanup.values())clearTimeout(id);cleanup.clear();stopAudio();taps=new Set();ball=null;dogTarget=null;$('next').classList.remove('ready');$('burst').classList.remove('show');$('actors').replaceChildren();$('hotspots').replaceChildren();
 const d=BOOK[index];$('sceneImage').src=resolveAsset(d.img);$('sceneImage').alt=d.alt;$('chapterLabel').textContent='CHAPTER '+CH.letter+' · '+String(index+1).padStart(2,'0');$('sceneTitle').textContent=d.title;$('sceneNumber').textContent=String(index+1).padStart(2,'0')+' / '+String(BOOK.length).padStart(2,'0');
 $('instruction').textContent=d.hint;$('narration').textContent=d.ko;$('english').textContent=d.en;$('question').textContent=d.question;selectWord(d.word);announce(sound?'그림이나 낱말을 누르면 소리가 나요.':'소리 꺼짐 · 부모님이 읽어 주세요.');
 if(d.walk){addWalker('blue',8,27);addWalker('green',50,70)}
 for(const h of d.hot)addHot(h);if(d.ball)addBall(d.ball);if(d.dog)addDog(d.dog);twinState();
 $('prev').disabled=index===0;$('next').textContent=index===BOOK.length-1?'처음부터':'이어서';if(index===BOOK.length-1)$('next').classList.add('ready');
 $('pageDots').replaceChildren();BOOK.forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.textContent=i+1;b.setAttribute('aria-label',(i+1)+'장 '+p.title);if(i===index)b.setAttribute('aria-current','page');b.addEventListener('click',()=>{index=i;render()});$('pageDots').appendChild(b)});
}
$('prev').addEventListener('click',()=>{if(index>0){index--;render()}});$('next').addEventListener('click',()=>{index=(index+1)%BOOK.length;render()});$('wordButton').addEventListener('click',()=>word(activeWord));
$('soundToggle').addEventListener('click',()=>{sound=!sound;$('soundToggle').textContent=sound?'소리 켜짐':'소리 꺼짐';$('soundToggle').setAttribute('aria-pressed',String(sound));if(!sound){stopAudio();announce('소리 꺼짐 · 부모님이 읽어 주세요.')}else announce('그림이나 낱말을 눌러 주세요.')});
render();for(const d of BOOK){const im=new Image();im.src=resolveAsset(d.img);if(d.ball){const b=new Image();b.src=resolveAsset(d.ball.img)}}for(const color of ['blue','green']){const img=new Image();img.src=resolveAsset('assets/'+color+'-walk.webp')}for(const d of BOOK){if(d.dog){const img=new Image();img.src=resolveAsset(d.dog.img)}}
