/* 찌옹이의 부티크: 주인공 인형 그림 목록
   - 그림 파일은 이 폴더 아래 hair/, outfits/, accessories/ 에 ID와 같은 이름으로 둔다 (예: hair/H01.png)
   - 같은 이름의 파일을 새 그림으로 바꾸면 게임에 바로 반영된다. 크기나 구도가 달라졌으면 아래 숫자만 고친다
   - eye: 두 눈의 가운데 위치 (그림 너비, 높이에 대한 비율). 머리와 옷은 이 점을 맞대어 겹친다
   - eyeDist: 두 눈 사이 거리 (그림 너비에 대한 비율). 이 값으로 크기를 통일한다
   - feet: 발이 바닥에 닿는 점 (비율). 옷 그림에만 있다
   - scale, dx, dy: 그림 하나만 미세하게 키우거나 옮길 때 쓴다 (dx, dy는 눈 사이 거리의 배수)
   - hair: 얼굴까지 들어 있는 완성형 머리 그림. 옷 위에 눈 위치를 맞춰 얹는다 (layout.headOffset으로 전체를 좌우, 위아래로 옮긴다)
   - mouth: 머리 그림에서 입의 가운데 x, neck: 옷 그림에서 몸의 가운데 x (비율). 이 둘을 맞대어 입과 목이 일직선이 되게 한다
   - outfits: 옷을 입은 몸 그림(머리 없이 목까지). eye는 머리의 눈이 놓일 자리, eyeDist는 목 너비로 정한 크기 기준이다
   - layout.neck: (지금은 쓰지 않는다) 머리와 옷 사이를 잇는 목 그림. 옷 뒤에 그린다 (width, top, height는 눈 사이 거리의 배수, top은 눈에서 아래로)
   - backBelow: 이 값(눈 사이 거리의 배수)보다 아래의 머리카락은 몸 뒤에 그린다 (긴 뒷머리용)
   - face: 지금은 쓰지 않는다 (비워 둔다)
   - packages: 머리와 옷이 한 몸인 특별 세트. 입으면 고른 머리와 옷 대신 이 그림 한 장만 그리고, 벗으면 원래 고른 것으로 돌아간다
   - hairColors: 머리 색. dot은 고르는 단추에 보이는 색
   - 색을 입힌 머리 그림은 hair_c/머리번호_색이름.webp 에 미리 만들어 둔다 (갈색은 원래 그림)
   - price: 값(원), level: 열리는 가게 레벨 */
window.PLAYER_ASSETS={
 "version":1,
 "base":"assets/characters/player/",
 "layout":{"eye": 17, "order": ["outfit", "face", "hair", "accessory"], "headOffset": [0, 0], "headScale": 1, "hop": 4.5},
 "face":[],
 "hair":[
  {"id": "H01", "name": "단발 (풀뱅)", "file": "hair/H01.png", "eye": [0.5331, 0.6892], "eyeDist": 0.3074, "back": "hair_back/H01.png", "mouth": 0.5201, "price": 0, "level": 1},
  {"id": "H02", "name": "C컬 단발", "file": "hair/H02.png", "eye": [0.5151, 0.6721], "eyeDist": 0.2808, "back": "hair_back/H02.png", "mouth": 0.5158, "price": 0, "level": 1},
  {"id": "H03", "name": "똥머리", "file": "hair/H03.png", "eye": [0.5163, 0.7423], "eyeDist": 0.3492, "back": "hair_back/H03.png", "mouth": 0.5169, "price": 0, "level": 1},
  {"id": "H06", "name": "양쪽 번", "file": "hair/H06.png", "eye": [0.5073, 0.6688], "eyeDist": 0.3026, "back": "hair_back/H06.png", "mouth": 0.5105, "price": 10000, "level": 1},
  {"id": "H08", "name": "리본 양갈래", "file": "hair/H08.png", "eye": [0.5008, 0.5653], "eyeDist": 0.2541, "mouth": 0.5033, "ribx": 0.95, "price": 20000, "level": 1},
  {"id": "H09", "name": "꽃 사이드 브레이드", "file": "hair/H09.png", "eye": [0.4782, 0.5403], "eyeDist": 0.288, "mouth": 0.4809, "scale": 0.92, "price": 30000, "level": 1},
  {"id": "H10", "name": "베레모 웨이브", "file": "hair/H10.png", "eye": [0.5165, 0.7316], "eyeDist": 0.2782, "mouth": 0.5186, "scale": 0.92, "price": 50000, "level": 1},
  {"id": "H12", "name": "꽃 번", "file": "hair/H12.png", "eye": [0.5063, 0.7352], "eyeDist": 0.2676, "mouth": 0.5069, "scale": 0.92, "price": 40000, "level": 1},
  {"id": "H14", "name": "꽃핀 웨이브", "file": "hair/H14.png", "eye": [0.5057, 0.6875], "eyeDist": 0.2517, "mouth": 0.5069, "scale": 0.92, "price": 25000, "level": 1},
  {"id": "H15", "name": "하이 포니테일", "file": "hair/H15.png", "eye": [0.3716, 0.6353], "eyeDist": 0.2464, "mouth": 0.3718, "scale": 0.92, "dy": 0.13, "price": 130000, "level": 1},
  {"id": "H17", "name": "리본 번 웨이브", "file": "hair/H17.png", "eye": [0.5081, 0.6173], "eyeDist": 0.2579, "mouth": 0.5091, "scale": 0.92, "dy": 0.13, "price": 200000, "level": 1},
  {"id": "H18", "name": "리본 로우 양갈래", "file": "hair/H18.png", "eye": [0.5046, 0.5679], "eyeDist": 0.2476, "mouth": 0.509, "ribx": 0.95, "scale": 0.92, "dy": 0.13, "price": 80000, "level": 1},
  {"id": "H20", "name": "꽃 땋은 올림머리", "file": "hair/H20.png", "eye": [0.5049, 0.6287], "eyeDist": 0.2777, "mouth": 0.5063, "scale": 0.92, "dy": 0.13, "price": 450000, "level": 1},
  {"id": "H21", "name": "헤어밴드 웨이브 단발", "file": "hair/H21.png", "eye": [0.5039, 0.6351], "eyeDist": 0.2482, "mouth": 0.5044, "scale": 0.92, "dy": 0.13, "price": 160000, "level": 1},
  {"id": "H22", "name": "리본 똥머리", "file": "hair/H22.png", "eye": [0.4775, 0.7057], "eyeDist": 0.2984, "mouth": 0.478, "scale": 0.92, "dy": 0.13, "price": 300000, "level": 1}
 ],
 "outfits":[
  {"id": "B01", "name": "카디건 세트", "file": "bodies/B01.png", "eye": [0.5025, -0.1967], "eyeDist": 0.4036, "feet": [0.5025, 0.9911], "neck": 0.5025, "price": 40000, "level": 1},
  {"id": "B02", "name": "세일러 원피스", "file": "bodies/B02.png", "eye": [0.4988, -0.1967], "eyeDist": 0.4056, "feet": [0.4988, 0.9911], "neck": 0.4988, "price": 0, "level": 1},
  {"id": "B03", "name": "파티 드레스", "file": "bodies/B03.png", "eye": [0.5038, -0.1967], "eyeDist": 0.4149, "feet": [0.5038, 0.9911], "neck": 0.5038, "price": 420000, "level": 1},
  {"id": "B04", "name": "리본 꽃 원피스", "file": "bodies/B04.png", "eye": [0.5025, -0.1972], "eyeDist": 0.4251, "feet": [0.5025, 0.9915], "neck": 0.5025, "price": 0, "level": 1},
  {"id": "B05", "name": "멜빵 스커트", "file": "bodies/B05.png", "eye": [0.5, -0.1972], "eyeDist": 0.4189, "feet": [0.5, 0.9915], "neck": 0.5, "price": 0, "level": 1},
  {"id": "B06", "name": "핑크 니트", "file": "bodies/B06.png", "eye": [0.4988, -0.1608], "eyeDist": 0.3916, "feet": [0.4988, 0.9915], "neck": 0.4988, "price": 10000, "level": 1},
  {"id": "B07", "name": "곰돌이 니트", "file": "bodies/B07.png", "eye": [0.5, -0.197], "eyeDist": 0.4585, "feet": [0.5, 0.9914], "neck": 0.5, "price": 25000, "level": 1},
  {"id": "B08", "name": "퍼 코트", "file": "bodies/B08.png", "eye": [0.5051, -0.197], "eyeDist": 0.4326, "feet": [0.5051, 0.9914], "neck": 0.5051, "price": 260000, "level": 1},
  {"id": "B09", "name": "앞치마 원피스", "file": "bodies/B09.png", "eye": [0.4835, -0.1607], "eyeDist": 0.4292, "feet": [0.4835, 0.9914], "neck": 0.4835, "price": 750000, "level": 1},
  {"id": "B10", "name": "분홍 한복", "file": "bodies/B10.png", "eye": [0.5027, -0.1973], "eyeDist": 0.4637, "feet": [0.5027, 0.9916], "neck": 0.5027, "price": 3000000, "level": 1},
  {"id": "B11", "name": "병아리 우비", "file": "bodies/B11.png", "eye": [0.4966, -0.1609], "eyeDist": 0.4397, "feet": [0.4966, 0.9916], "neck": 0.4966, "price": 100000, "level": 1},
  {"id": "B12", "name": "빨강 케이프", "file": "bodies/B12.png", "eye": [0.5, -0.1609], "eyeDist": 0.4314, "feet": [0.5, 0.9916], "neck": 0.5, "price": 1800000, "level": 1},
  {"id": "B13", "name": "아가일 조끼 세트", "file": "bodies/B13.png", "eye": [0.4962, -0.1509], "eyeDist": 0.4118, "feet": [0.4962, 0.9915], "neck": 0.4962, "price": 60000, "level": 1},
  {"id": "B14", "name": "야구 점퍼", "file": "bodies/B14.png", "eye": [0.4975, -0.1412], "eyeDist": 0.416, "feet": [0.4975, 0.9915], "neck": 0.4975, "price": 150000, "level": 1},
  {"id": "B15", "name": "꽃무늬 원피스", "file": "bodies/B15.png", "eye": [0.4963, -0.1509], "eyeDist": 0.4088, "feet": [0.4963, 0.9915], "neck": 0.4963, "price": 15000, "level": 1},
  {"id": "B16", "name": "트렌치 코트", "file": "bodies/B16.png", "eye": [0.4957, -0.137], "eyeDist": 0.4007, "feet": [0.4957, 0.9919], "neck": 0.4957, "price": 1100000, "level": 1},
  {"id": "B17", "name": "눈꽃 케이프", "file": "bodies/B17.png", "eye": [0.4955, -0.137], "eyeDist": 0.3699, "feet": [0.4955, 0.9919], "neck": 0.4955, "price": 2200000, "level": 1},
  {"id": "B18", "name": "곰돌이 점프수트", "file": "bodies/B18.png", "eye": [0.4974, -0.137], "eyeDist": 0.4192, "feet": [0.4974, 0.9919], "neck": 0.4974, "price": 360000, "level": 1},
  {"id": "B19", "name": "꼬마 요리사", "file": "bodies/B19.png", "eye": [0.4987, -0.1774], "eyeDist": 0.4495, "feet": [0.4987, 0.9912], "neck": 0.4987, "price": 300000, "level": 1},
  {"id": "B20", "name": "농부 멜빵바지", "file": "bodies/B20.png", "eye": [0.4973, -0.1747], "eyeDist": 0.4519, "feet": [0.4973, 0.9913], "neck": 0.4973, "price": 30000, "level": 1},
  {"id": "B21", "name": "의사 가운", "file": "bodies/B21.png", "eye": [0.4935, -0.1747], "eyeDist": 0.4367, "feet": [0.4935, 0.9913], "neck": 0.4935, "price": 900000, "level": 1},
  {"id": "B22", "name": "분홍 트레이닝복", "file": "bodies/B22.png", "eye": [0.4987, -0.1473], "eyeDist": 0.429, "feet": [0.4987, 0.9921], "neck": 0.4987, "price": 80000, "level": 1},
  {"id": "B23", "name": "바리스타 앞치마", "file": "bodies/B23.png", "eye": [0.5013, -0.154], "eyeDist": 0.4733, "feet": [0.5013, 0.9921], "neck": 0.5013, "price": 180000, "level": 1},
  {"id": "B24", "name": "탐험가", "file": "bodies/B24.png", "eye": [0.4907, -0.1518], "eyeDist": 0.4683, "feet": [0.4907, 0.9921], "neck": 0.4907, "price": 600000, "level": 1},
  {"id": "B25", "name": "파일럿 제복", "file": "bodies/B25.png", "eye": [0.4922, -0.1663], "eyeDist": 0.4369, "feet": [0.4922, 0.9916], "neck": 0.4922, "price": 1400000, "level": 1},
  {"id": "B26", "name": "레몬 원피스", "file": "bodies/B26.png", "eye": [0.5013, -0.1688], "eyeDist": 0.4462, "feet": [0.5013, 0.9916], "neck": 0.5013, "price": 20000, "level": 1},
  {"id": "B27", "name": "튤립 카디건", "file": "bodies/B27.png", "eye": [0.4884, -0.1309], "eyeDist": 0.4024, "feet": [0.4884, 0.9916], "neck": 0.4884, "price": 50000, "level": 1},
  {"id": "B28", "name": "체크 목도리 니트", "file": "bodies/B28.png", "eye": [0.4987, -0.117], "eyeDist": 0.4485, "feet": [0.4987, 0.9922], "neck": 0.4987, "price": 220000, "level": 1},
  {"id": "B29", "name": "하늘 패딩", "file": "bodies/B29.png", "eye": [0.4896, -0.1237], "eyeDist": 0.4133, "feet": [0.4896, 0.9921], "neck": 0.4896, "price": 500000, "level": 1},
  {"id": "B30", "name": "하트 잠옷", "file": "bodies/B30.png", "eye": [0.4949, -0.1237], "eyeDist": 0.4313, "feet": [0.4949, 0.9921], "neck": 0.4949, "price": 120000, "level": 1}
 ],
 "accessories":[],
 "packages":[
  {"id": "P01", "name": "마법사 세트", "file": "packages/P01.png", "eye": [0.5652, 0.4189], "eyeDist": 0.2326, "feet": [0.5652, 0.995], "eyeDist0": 0.2334, "price": 2500000, "level": 1},
  {"id": "P02", "name": "웨딩드레스 세트", "file": "packages/P02.png", "eye": [0.5701, 0.3802], "eyeDist": 0.2512, "feet": [0.5701, 0.9936], "eyeDist0": 0.2158, "price": 10000000, "level": 1},
  {"id": "P03", "name": "우주복 세트", "file": "packages/P03.png", "eye": [0.6028, 0.3426], "eyeDist": 0.3145, "feet": [0.6028, 0.995], "eyeDist0": 0.2696, "price": 6000000, "level": 1},
  {"id": "P04", "name": "공룡옷 세트", "file": "packages/P04.png", "eye": [0.6333, 0.4163], "eyeDist": 0.2491, "feet": [0.6333, 0.9951], "eyeDist0": 0.2466, "price": 1500000, "level": 1},
  {"id": "P05", "name": "고양이옷 세트", "file": "packages/P05.png", "eye": [0.5804, 0.3987], "eyeDist": 0.2597, "feet": [0.5804, 0.995], "eyeDist0": 0.2639, "price": 1500000, "level": 1},
  {"id": "P06", "name": "요정 세트", "file": "packages/P06.png", "eye": [0.5667, 0.3449], "eyeDist": 0.245, "feet": [0.5667, 0.9949], "eyeDist0": 0.218, "price": 4000000, "level": 1}
 ],
 "hairColors":[]
};
