window.CHAPTER={
 letter:'B', title:'데굴데굴 파란 공',
 words:{
 LOOK:{meaning:'봐요',file:'../a/assets/look.mp3',spoken:'Look'},
 B:{meaning:'알파벳 이름 · 비',file:'assets/letter-b.mp3',spoken:'Bee'},
 BALL:{meaning:'공',file:'assets/ball.mp3',spoken:'Ball'},
 ROLL:{meaning:'굴러요',file:'assets/roll.mp3',spoken:'Roll'},
 STOP:{meaning:'멈춰요',file:'assets/stop.mp3',spoken:'Stop'}
 },
 scenes:[
 {id:'discover',title:'풀숲 속 동그란 것',word:'LOOK',hint:'풀숲을 눌러 숨은 공을 찾아요.',img:'assets/b1.webp',alt:'두 토끼가 언덕 풀숲에서 무언가를 찾아요.',
 ko:'사과를 나눠 먹은 다음 날, 두 토끼는 언덕길을 걸었어요. 풀숲에서 뭔가 동그란 게 보여요.',en:"Look! It's a ball!",question:'파랑 토끼 친구가 풀숲을 콕 눌러 볼까? 초록 토끼 친구는 뭐가 나왔는지 눌러 봐요.',
 ball:{img:'assets/ball.webp',x:50,y:70,size:17,hidden:true,min:50,max:50},
 hot:[{name:'풀숲을 찾아봐요, Look!',x:50,y:74,w:27,h:25,word:'LOOK',action:'reveal'},{name:'파랑 토끼가 발견해요, Look!',x:29,y:58,w:24,h:58,word:'LOOK',action:'reveal'},{name:'초록 토끼가 발견해요, Look!',x:69,y:58,w:24,h:58,word:'LOOK',action:'reveal'}]},
 {id:'letter',title:'공 위의 B',word:'B',hint:'커다란 B와 공을 눌러 보세요.',img:'assets/b2.webp',alt:'두 토끼가 큰 파란 공 양쪽에 있어요.',
 ko:"공에 커다란 B가 그려져 있어요. B는 '비'라고 불러요.",en:'This is B.',question:'누가 B를 눌러 볼까? 볼록볼록 B 모양을 손가락으로 그려 볼까? (보호자 참고: ball의 첫소리는 /b/, 입술을 붙였다 떼요.)',
 hot:[{name:'대문자 B와 소문자 b, 비',x:50,y:59,w:25,h:27,word:'B',kind:'letter'},{name:'파란 공, Ball!',x:49,y:82,w:18,h:13,word:'BALL'}]},
 {id:'roll',title:'언덕길을 따라 데굴데굴',word:'ROLL',hint:'토끼를 한 마리씩 눌러서 공을 굴려 주세요.',img:'assets/b3.webp',alt:'두 토끼가 언덕에서 공을 굴려 보내요.',
 ko:'토끼들이 공을 살살 밀었더니 공이 언덕길을 따라 저 멀리 데굴데굴 굴러가요.',en:'Roll, roll!',question:'앉아서 두 손을 빙글빙글 굴려 볼까? 파랑 토끼 한 번, 초록 토끼 한 번.',
 twins:true,ball:{img:'assets/ball.webp',x:51,y:75,size:13,min:51,max:83,step:8,dy:-3},
 hot:[{name:'파랑 토끼가 공을 굴려요, Roll!',x:17,y:58,w:24,h:60,word:'ROLL',action:'roll',actor:'blue'},{name:'초록 토끼가 공을 굴려요, Roll!',x:40,y:56,w:22,h:56,word:'ROLL',action:'roll',actor:'green'}]},
 {id:'friend',title:'고슴도치 친구의 공',word:'BALL',hint:'공을 눌러 소리를 듣고 고슴도치도 만나 보세요.',img:'assets/b4.webp',alt:'두 토끼가 파란 공을 들고 작은 고슴도치를 만나요.',
 ko:'언덕 아래에서 작은 고슴도치가 두리번거려요. 잃어버린 공을 찾고 있었대요.',en:"That's your ball!",question:'이 공, 친구에게 돌려줄까? 고슴도치를 콕 눌러 볼까? 그림 속 친구를 만나 봐요.',
 hot:[{name:'고슴도치 친구가 공을 봐요',x:81,y:65,w:23,h:36,action:'silent',silent:'고슴도치 친구가 공을 찾았어요.'},{name:'파란 공, Ball!',x:39,y:52,w:22,h:30,word:'BALL'}]},
 {id:'share',title:'함께 굴리고 멈춰요',word:'B',hint:'토끼는 ROLL, 고슴도치는 STOP, B와 공도 눌러요.',img:'assets/b5.webp',alt:'두 토끼와 고슴도치가 함께 공놀이를 해요.',
 ko:'토끼들이 공을 굴려 주자 고슴도치가 멈췄어요. 셋이 공놀이를 하고 고슴도치가 공을 잠시 빌려줬어요. 다음 모험에 챙겨 가요. 오늘의 B, ball.',en:'Roll... Stop! B. Ball. Bye-bye!',question:'손바닥을 쫙 펴서 멈춰 볼까? B를 눌러 볼 사람? 공을 눌러 볼 사람? 집에서 앉아 공을 굴려 주고받아요.',
 twins:true,ball:{img:'assets/ball.webp',x:49,y:76,size:14,min:49,max:65,step:7,dy:-2},
 hot:[{name:'B와 b, 비',x:53,y:19,w:27,h:25,word:'B',kind:'letter'},{name:'파랑 토끼, Roll!',x:17,y:65,w:21,h:45,word:'ROLL',action:'roll',actor:'blue'},{name:'초록 토끼, Roll!',x:37,y:67,w:20,h:48,word:'ROLL',action:'roll',actor:'green'},{name:'고슴도치 친구, Stop!',x:83,y:69,w:21,h:36,word:'STOP',action:'stop'}]}
 ]
};
