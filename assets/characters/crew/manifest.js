/* 찌옹이의 부티크: 알바 그림 목록. 게임 안의 알바 순서(보미, 나래, 태오)대로 staff의 첫째, 둘째, 셋째 그림을 쓴다.
   같은 이름의 파일을 새 그림으로 바꾸면 바로 반영된다. eye, eyeDist, feet의 뜻은 주인공 목록(player/manifest.js)과 같다.
   layout.eye를 키우면 알바가 커진다. 17.6이면 몸 크기가 주인공과 같다.
   guests는 손님 그림이다. 게임 안의 손님 순서(지우, 순자 할머니, 민준, 로즈, 김 신사, 하나)대로 쓰고, front는 앞모습, back은 걸어 나갈 때 보이는 뒷모습이다. */
window.CREW_ASSETS={
 "version": 1,
 "base": "assets/characters/crew/",
 "layout": {
  "eye": 18.8,
  "hop": 4
 },
 "staff": [
  {
   "id": "A01",
   "file": "staff/A01.png",
   "eye": [
    0.5,
    0.4074
   ],
   "eyeDist": 0.3755,
   "feet": [
    0.5044,
    0.9943
   ]
  },
  {
   "id": "A02",
   "file": "staff/A02.png",
   "eye": [
    0.4976,
    0.4031
   ],
   "eyeDist": 0.3065,
   "feet": [
    0.5,
    0.9943
   ]
  },
  {
   "id": "A03",
   "file": "staff/A03.png",
   "eye": [
    0.5217,
    0.3632
   ],
   "eyeDist": 0.3465,
   "feet": [
    0.5217,
    0.9943
   ]
  }
 ],
 "guests": [
  {
   "id": "G01",
   "name": "지우",
   "front": {
    "file": "guests/G01_front.png",
    "feet": [
     0.5613,
     0.991
    ],
    "eyeDist": 0.3073
   },
   "back": {
    "file": "guests/G01_back.png",
    "feet": [
     0.5315,
     0.9912
    ],
    "eyeDist": 0.3254
   }
  },
  {
   "id": "G02",
   "name": "순자 할머니",
   "front": {
    "file": "guests/G02_front.png",
    "feet": [
     0.507,
     0.9912
    ],
    "eyeDist": 0.3845
   },
   "back": {
    "file": "guests/G02_back.png",
    "feet": [
     0.5189,
     0.9915
    ],
    "eyeDist": 0.3899
   }
  },
  {
   "id": "G03",
   "name": "민준",
   "front": {
    "file": "guests/G03_front.png",
    "feet": [
     0.5221,
     0.9915
    ],
    "eyeDist": 0.3657
   },
   "back": {
    "file": "guests/G03_back.png",
    "feet": [
     0.5093,
     0.9915
    ],
    "eyeDist": 0.3862
   }
  },
  {
   "id": "G04",
   "name": "로즈",
   "front": {
    "file": "guests/G04_front.png",
    "feet": [
     0.5647,
     0.9913
    ],
    "eyeDist": 0.3241
   },
   "back": {
    "file": "guests/G04_back.png",
    "feet": [
     0.494,
     0.9915
    ],
    "eyeDist": 0.3306
   }
  },
  {
   "id": "G05",
   "name": "김 신사",
   "front": {
    "file": "guests/G05_front.png",
    "feet": [
     0.5502,
     0.9914
    ],
    "eyeDist": 0.332
   },
   "back": {
    "file": "guests/G05_back.png",
    "feet": [
     0.4936,
     0.9915
    ],
    "eyeDist": 0.3502
   }
  },
  {
   "id": "G06",
   "name": "하나",
   "front": {
    "file": "guests/G06_front.png",
    "feet": [
     0.4927,
     0.9915
    ],
    "eyeDist": 0.4012
   },
   "back": {
    "file": "guests/G06_back.png",
    "feet": [
     0.5024,
     0.9917
    ],
    "eyeDist": 0.3936
   }
  }
 ]
};
