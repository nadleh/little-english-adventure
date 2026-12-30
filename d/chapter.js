window.CHAPTER={
 letter:'D', title:'길을 아는 강아지',
 words:{
 DOG:{meaning:'강아지',file:'assets/dog.mp3',spoken:'Dog'},
 D:{meaning:'알파벳 이름 · 디',file:'assets/letter-d.mp3',spoken:'Dee'},
 WALK:{meaning:'걸어요',file:'assets/walk.mp3',spoken:'Walk'},
 HELP:{meaning:'도와줘요',file:'assets/help.mp3',spoken:'Help'},
 GIVE:{meaning:'건네줘요',file:'assets/give.mp3',spoken:'Give'},
 LOOK:{meaning:'봐요',file:'../a/assets/look.mp3',spoken:'Look'},
 BALL:{meaning:'공',file:'../b/assets/ball.mp3',spoken:'Ball'}
 },
 scenes:[
 {id:'walk',title:'공을 돌려주러',word:'WALK',hint:'토끼를 한 마리씩 눌러 걸어가요. 초록 토끼는 머리나 발을, 파란 공도 눌러 보세요.',img:'assets/d1.webp',alt:'아침 햇살이 드는 숲길을 두 토끼가 걸어요.',
 ko:'고양이와 낮잠을 잔 다음 날, 두 토끼는 빌린 파란 공을 돌려주러 길을 나섰어요.',en:'Walk, walk!',question:'손가락 두 개로 무릎 위를 걸어 볼까? 파랑 토끼 먼저, 다음은 초록 토끼.',
 twins:true,walk:true,ball:{img:'../b/assets/ball.webp',x:65,y:70,size:10,min:65,max:85,step:0,dy:0,carry:true},hot:[]},
 {id:'fork',title:'길이 두 갈래',word:'LOOK',hint:'덤불을 눌러 숨어 있는 친구를 찾아요.',img:'assets/d2.webp',alt:'두 토끼가 숲의 갈림길에서 가운데 덤불을 살펴봐요.',
 ko:'길이 두 갈래로 나뉘었어요. 고슴도치 집은 어느 쪽일까? 덤불 뒤에서 누가 빼꼼 보고 있어요.',en:"Look! Who's there?",question:'누가 덤불을 콕 눌러 볼까? 나타난 친구도 그림에서 눌러 봐요.',
 dog:{img:'assets/dog-stand.webp',x:49,y:65,size:26,hidden:true},hot:[{name:'덤불에서 친구를 찾으면 Look!',x:50,y:57,w:28,h:30,word:'LOOK',action:'revealDog'},{name:'파랑 토끼가 둘러봐요, Look!',x:21,y:60,w:24,h:52,word:'LOOK',action:'revealDog'},{name:'초록 토끼가 둘러봐요, Look!',x:77,y:62,w:25,h:50,word:'LOOK',action:'revealDog'}]},
 {id:'letter',title:'강아지와 D',word:'D',hint:'D d를 누르면 글자 이름, 강아지를 누르면 DOG!',img:'assets/d3.webp',alt:'두 토끼 사이에 빨강 목걸이를 찬 작은 강아지가 있어요.',
 ko:"꼬리를 흔드는 강아지예요. 강아지의 목걸이 곁에 커다란 D가 보이네요. D는 '디'라고 불러요.",en:'This is D. Hello, dog!',question:'누가 D를 눌러 볼까? 쭉 내려와서 둥글게 D를 그려 볼까? (보호자 참고: dog의 첫소리는 /d/.)',
 hot:[{name:'대문자 D와 소문자 d, 디',x:50,y:24,w:28,h:27,word:'D',kind:'letter'},{name:'목걸이를 한 강아지, Dog!',x:47,y:67,w:24,h:42,word:'DOG'}]},
 {id:'help',title:'친구야, 도와줄래?',word:'HELP',hint:'두 토끼는 HELP, 강아지는 DOG! 누르면 앞장서요.',img:'assets/d4.webp',alt:'숲길의 두 토끼가 강아지에게 길 안내를 부탁해요.',
 ko:"토끼들이 물었어요. '고슴도치 집을 아니?' 강아지가 킁킁 냄새를 맡더니 앞장섰어요.",en:'Help, please!',question:'친구가 도와주면 기분이 어떨까? 두 토끼를 한 번씩 눌러 볼까?',
 twins:true,dog:{img:'assets/dog-sniff.webp',x:61,y:70,size:24,step:6,max:82},hot:[{name:'파랑 토끼가 부탁해요, Help!',x:17,y:60,w:22,h:54,word:'HELP',actor:'blue'},{name:'초록 토끼가 부탁해요, Help!',x:38,y:63,w:21,h:54,word:'HELP',actor:'green'}]},
 {id:'give',title:'공을 돌려줘요',word:'GIVE',hint:'각 토끼를 눌러 고슴도치에게 공을 건네줘요.',img:'assets/d5.webp',alt:'고슴도치 집 앞에 두 토끼와 강아지가 모였어요.',
 ko:'강아지 덕분에 고슴도치 집에 왔어요. 두 토끼가 빌린 공을 고슴도치에게 돌려줬어요.',en:'Give it back. Thank you!',question:'부모님이 먼저 인형을 건네 주며 Give! 해 볼까? 두 토끼도 도와주세요.',
 twins:true,ball:{img:'../b/assets/ball.webp',x:43,y:76,size:14,min:43,max:65,step:11,dy:-1},hot:[{name:'파랑 토끼가 공을 건네요, Give!',x:16,y:66,w:21,h:48,word:'GIVE',actor:'blue',action:'give'},{name:'초록 토끼가 공을 건네요, Give!',x:35,y:65,w:21,h:48,word:'GIVE',actor:'green',action:'give'},{name:'길을 알려 준 강아지, Dog!',x:58,y:40,w:21,h:28,word:'DOG'}]},
 {id:'clue',title:'함께 웃어요, 다음 단서',word:'D',hint:'오늘의 D와 강아지를 눌러요. 풀숲에는 작은 단서가 있어요.',img:'assets/d6.webp',alt:'두 토끼와 강아지, 고슴도치가 함께 웃고 풀숲에 작은 하얀 물건이 보여요.',
 ko:'고슴도치도, 강아지도, 두 토끼도 함께 웃었어요. 오늘은 D, dog! 그런데 풀숲에 동그랗고 하얀 게 보여요. 내일 알아보러 가요.',en:'D. Dog. See you tomorrow!',question:'D를 눌러 볼 사람? 강아지를 눌러 볼 사람? 하얀 물건이 무엇일지 함께 상상해 봐요.',
 hot:[{name:'D와 d, 디',x:48,y:18,w:27,h:24,word:'D',kind:'letter'},{name:'강아지 친구, Dog!',x:44,y:61,w:20,h:40,word:'DOG'},{name:'다음 모험의 하얀 단서',x:87,y:67,w:14,h:16,action:'silent',silent:'내일 함께 알아봐요!'}]}
 ]
};
