window.CHAPTER={
 letter:'C', title:'동그랗게 잠든 고양이',
 words:{
 CAT:{meaning:'고양이',file:'assets/cat.mp3',spoken:'Cat'},
 C:{meaning:'알파벳 이름 · 씨',file:'assets/letter-c.mp3',spoken:'See'},
 SIT:{meaning:'앉아요',file:'assets/sit.mp3',spoken:'Sit'},
 SLEEP:{meaning:'잠들어요',file:'assets/sleep.mp3',spoken:'Sleep'},
 LOOK:{meaning:'봐요',file:'../a/assets/look.mp3',spoken:'Look'},
 BALL:{meaning:'공',file:'../b/assets/ball.mp3',spoken:'Ball'},
 ROLL:{meaning:'굴러요',file:'../b/assets/roll.mp3',spoken:'Roll'}
 },
 scenes:[
 {id:'window',title:'창가의 고양이',word:'CAT',hint:'창문에 LOOK, 고양이에게 CAT!',img:'assets/c1.webp',alt:'작은 집 창가에 고양이가 낮잠 자고 두 토끼가 살펴봐요.',
 ko:'고슴도치에게 빌린 파란 공을 챙긴 두 토끼가 작은 집 창가에 왔어요. 고양이가 쿨쿨 자요.',en:"Look! It's a cat.",question:'누가 창문을 먼저 들여다볼까? 고양이를 그림에서 살짝 눌러 볼까?',
 hot:[{name:'창문을 봐요, Look!',x:51,y:29,w:29,h:25,word:'LOOK'},{name:'잠든 고양이, Cat!',x:51,y:56,w:27,h:23,word:'CAT'}]},
 {id:'letter',title:'동그랗게 말린 C',word:'C',hint:'커다란 C와 잠든 고양이를 눌러요.',img:'assets/c2.webp',alt:'고양이가 창가에서 몸을 둥글게 말고 잠들어 있어요.',
 ko:"고양이가 몸을 동그랗게 말았어요. 꼭 C 모양을 닮았어요. C는 '씨'라고 불러요.",en:'This is C.',question:'손가락으로 고양이처럼 둥근 C를 그려 볼까? (보호자 참고: cat의 첫소리는 /k/이에요. C는 다른 단어에서 다른 소리도 날 수 있어요.)',
 hot:[{name:'대문자 C와 소문자 c, 씨',x:29,y:40,w:31,h:31,word:'C',kind:'letter'},{name:'동그랗게 말린 고양이, Cat!',x:69,y:58,w:28,h:26,word:'CAT'}]},
 {id:'sit',title:'쉿, 앉아요',word:'SIT',hint:'토끼를 한 마리씩 눌러 앉게 해 주세요.',img:'assets/c3.webp',alt:'창가에 잠든 고양이 옆으로 부드러운 러그가 펼쳐져 있어요.',
 ko:'고양이가 깨지 않게 토끼들이 살금살금 옆에 앉았어요.',en:'Sit down.',question:'우리도 앉아서 쉬어 볼까? 파랑 토끼 먼저, 다음은 초록 토끼.',
 twins:true,sit:true,hot:[{name:'창가 고양이, Cat!',x:70,y:35,w:26,h:20,word:'CAT'}]},
 {id:'stretch',title:'고양이가 깼어요',word:'CAT',hint:'기지개 켜는 고양이를 눌러요.',img:'assets/c4.webp',alt:'고양이가 창가에서 기지개를 켜고 두 토끼가 앉아 손을 내밀어요.',
 ko:'고양이가 눈을 뜨고 쭉 기지개를 켰어요.',en:'Hello, cat!',question:'앉은 채로 팔을 쭉 뻗어 고양이처럼 기지개 켜 볼까?',
 hot:[{name:'깨어난 고양이, Cat!',x:53,y:56,w:32,h:38,word:'CAT'}]},
 {id:'play',title:'어제의 공',word:'ROLL',hint:'고양이를 누르면 공이 굴러요. 공을 누르면 BALL!',img:'assets/c5.webp',alt:'고양이가 두 토끼 쪽을 보며 공을 굴리려고 해요.',
 ko:'고양이가 어제 고슴도치에게 빌린 파란 공을 보고 톡톡 건드려요. 고양이도 공놀이가 좋은가 봐요.',en:'Ball! Roll!',question:'어제 만난 공 기억나? 공을 눌러 보고 고양이도 눌러 볼까?',
 ball:{img:'../b/assets/ball.webp',x:64,y:78,size:12,min:42,max:64,step:-7,dy:0},
 hot:[{name:'공을 굴리는 고양이, Roll!',x:81,y:67,w:25,h:38,word:'ROLL',action:'roll'}]},
 {id:'nap',title:'다 같이 낮잠',word:'C',hint:'토끼는 SLEEP, 고양이는 CAT, C는 글자 이름!',img:'assets/c6.webp',alt:'두 토끼와 고양이가 쿠션 위에서 함께 낮잠을 자요.',
 ko:'놀다 보니 졸려요. 고양이도, 토끼들도 동그랗게 잠이 들었어요. 오늘은 C, cat. 내일은 공을 돌려주러 길을 떠나요.',en:'Sleep well. C. Cat.',question:'손을 모아 볼에 대고 쿨쿨 흉내 내 볼까? C를 눌러 볼 사람? 고양이를 눌러 볼 사람?',
 hot:[{name:'C와 c, 씨',x:50,y:22,w:28,h:25,word:'C',kind:'letter'},{name:'잠든 파랑 토끼, Sleep!',x:28,y:67,w:23,h:38,word:'SLEEP'},{name:'잠든 초록 토끼, Sleep!',x:73,y:68,w:24,h:37,word:'SLEEP'},{name:'다시 잠든 고양이, Cat!',x:51,y:69,w:22,h:34,word:'CAT'}]}
 ]
};
