// Files are linked directly, so selecting a theme never preloads a ZIP or any background.
const messageHelp = {
  title:'메시지 편집·추가 버튼',
  lines:[
    ['PC','메시지에 마우스를 올리면 편집·추가 버튼이 나타납니다.'],
    ['모바일','사용자 설정에서 ‘메시지 액션 자동 확장’을 끄고 메시지의 ‘···’를 누르면 버튼이 여러 줄로 펼쳐집니다. 메뉴 안에서 위아래로 스크롤할 수 있고, 바깥을 누르면 닫힙니다.']
  ]
}
// Public updates are only for theme or wallpaper changes, newest first.
// Record site maintenance in Git, not here. published is the original release date.
const themeResources = {
  'christmas-postcard':{
    published:'2026-12-23',
    updates:[{
      date:'2026-12-23', kind:'theme', version:'v19',
      changes:[
        '긴 대화에서 화면 밖 메시지를 그리는 부담을 줄였습니다. 이 기능은 지원하는 브라우저에서 적용됩니다.',
        '설정 창에 배경색과 투명도가 반영되도록 수정하고 종이 질감을 복원했습니다.',
        '메뉴 글꼴을 간소화한 Lite판과 PC·모바일용 WebP 배경을 추가했습니다.'
      ]
    }],
    themes:{
      '일반판':'Merry_Christmas_19.json',
      'Lite판':'Merry_Christmas_19_Lite.json'
    },
    backgrounds:[
      ['WebP · 경량','Storybook_Desktop.webp','Storybook_Mobile.webp'],
      ['PNG · 원본','Storybook_Desktop.png','Storybook_Mobile.png']
    ],
    tip:['어떤 파일을 받을까요?','미리보기와 같은 글꼴을 원하면 일반판을, 처음 불러올 때 오래 걸린다면 Lite판을 선택하세요. 두 버전 모두 본문은 부크크명조입니다. PC와 모바일에서 같은 JSON을 씁니다.']
  },
  soft:{
    published:'2026-12-16',
    updates:[{
      date:'2026-12-17', kind:'theme',
      changes:['모바일에서 이름과 메시지 편집 버튼의 간격과 정렬을 조정했습니다.']
    },{
      date:'2026-12-17', kind:'background',
      changes:['Default · 연보라와 민트 그라데이션', 'Lavender Prism · 보라색 구름과 무지갯빛 하늘']
    }],
    selector:'스타일 선택',
    hint:'Morning은 밀크 화이트, Midnight은 차콜입니다. Milk는 파랑·보라 그라데이션, Prism은 무지갯빛입니다.',
    themes:{
      'Morning Prism':'Soft-Cloud-Morning-Prism.json',
      'Morning Milk':'Soft-Cloud-Morning-Milk.json',
      'Midnight Prism':'Soft-Cloud-Midnight-Prism.json',
      'Midnight Milk':'Soft-Cloud-Midnight-Milk.json'
    },
    backgrounds:[
      ['Morning Pearl','Morning-Pearl-PC.webp','Morning-Pearl-Mobile.webp'],
      ['Midnight Pearl','Midnight-Pearl-PC.webp','Midnight-Pearl-Mobile.webp'],
      ['Default','Soft-Cloud-Default-Background.webp'],
      ['Lavender Prism','Soft-Cloud-Lavender-Prism.webp']
    ],
    tip:['배경·투명도','화면이 답답해 보이면 사용자와 AI 메시지 배경의 투명도를 조금 높여 보세요. 밝은 그라데이션 배경과도 잘 어울립니다. 위 배경은 Cover(채우기)를 권장합니다.']
  },
  aero:{
    published:'2026-12-16',
    selector:'아이콘 선택',
    themes:{
      'Crystal':'Aero-Skies-Crystal.json',
      'Fluent':'Aero-Skies-Fluent.json'
    },
    backgrounds:[
      ['Paradise','Aero-Skies-Paradise-PC.webp','Aero-Skies-Paradise-Mobile.webp'],
      ['Aqua Veil','Aero-Skies-Aqua-Veil-PC.webp','Aero-Skies-Aqua-Veil-Mobile.webp']
    ],
    tip:['배경 조합','미리보기에서는 Crystal에 Paradise, Fluent에 Aqua Veil을 적용했습니다. 두 배경은 어느 테마에나 쓸 수 있습니다.']
  },
  light:{
    published:'2026-12-16',
    selector:'색상 선택',
    themes:{
      'Snowlight':'GLACIER-00-Snowlight-1.16.2.json',
      'Pearl White':'GLACIER-01-Pearl-White-1.16.2.json',
      'Lavender Mist':'GLACIER-03-Lavender-Mist-1.16.2.json',
      'Autumn Linen':'GLACIER-05-Autumn-Linen-1.16.2.json',
      'Sage Mist':'GLACIER-07-Sage-Mist-1.16.2.json',
      'Pearl Rose':'GLACIER-09-Pearl-Rose-1.16.2.json'
    },
    backgrounds:[['빙하','GLACIER-Lake.png']],
    tip:['배경·투명도','빙하 대신 다른 배경을 써도 됩니다. 사용자와 AI 메시지 배경의 투명도를 각각 조절하면 뒤쪽 이미지가 비치는 정도를 바꿀 수 있습니다.']
  },
  dark:{
    published:'2026-12-16',
    updates:[{
      date:'2026-12-16', kind:'background',
      changes:['푸른 황혼의 빙하 호수']
    }],
    selector:'색상 선택',
    themes:{
      'Pearl Black':'GLACIER-Pearl-Black-1.30.json',
      'Charcoal Pink':'GLACIER-Charcoal-Pink-1.30.json',
      'Forest Mist':'GLACIER-Forest-Mist-1.30.json',
      'Corbeau':'GLACIER-Corbeau-1.30.json',
      'Blueberry Cacao':'GLACIER-Blueberry-Cacao-1.30.json',
      'Violet Dust':'GLACIER-Violet-Dust-1.30.json',
      'Black Sheep':'GLACIER-Black-Sheep-1.30.json',
      'Paris Noir':'GLACIER-Paris-Noir-1.30.json',
      'Imperial Plum':'GLACIER-Imperial-Plum-1.30.json'
    },
    backgrounds:[['푸른 황혼의 빙하 호수','GLACIER-Dark-Lake.webp']],
    tip:['투명도','화면이 너무 어둡고 답답해 보이면 실리태번의 기본 테마 색상 설정에서 사용자와 AI 메시지 배경의 투명도를 조절해 보세요.'],
    guide:['사용 안내 및 라이선스 · ZIP','GLACIER-Dark-Guide.zip']
  },
  afterimage:{
    published:'2026-12-16',
    revisionPlanned:true,
    updates:[{
      date:'2026-12-16', kind:'background',
      changes:['잔상 · PC용, 모바일용']
    }],
    themes:{
      '대사 배경형':'Afterimage-1.7-External-Assets.json',
      '밑줄형':'Afterimage-1.7-Underline-External-Assets.json'
    },
    backgrounds:[['잔상','Afterimage-Desktop.webp','Afterimage-Mobile.webp']],
    pcNote:'PC 미리보기에서는 상단 메뉴바와 입력창이 좌우로 어긋나 보일 수 있습니다. 실리태번에 테마를 적용하면 둘 다 화면 가운데에 정렬됩니다.',
    help:[messageHelp,{
      title:'제작 및 저작권 안내',
      text:'게임 《호텔 소울즈》의 색감과 그레인 질감에서 영감을 받은 비공식 테마입니다. 원작의 이미지·로고 등 게임 리소스는 포함하지 않았습니다. 배경과 장식 캐릭터는 AI로 별도 제작했습니다. 원작 게임 및 제작사와는 관계가 없습니다.'
    }]
  },
  'dead-shift':{
    published:'2026-12-16',
    revisionPlanned:true,
    updates:[{
      date:'2026-12-16', kind:'background',
      changes:['야간근무 · PC용, 모바일용']
    }],
    themes:{'야간근무':'Dead-Shift-1.6-External-Assets.json'},
    backgrounds:[['야간근무','Dead-Shift-Desktop.webp','Dead-Shift-Mobile.webp']],
    help:[messageHelp],
    tip:['해골 메이드','답변을 생성하는 동안 해골 메이드가 빗자루질을 합니다. 애니메이션을 멈추려면 사용자 설정에서 ‘움직임 줄임’을 켜세요.']
  },
  'midnight-boo':{
    published:'2026-12-16',
    revisionPlanned:true,
    themes:{'미드나잇 부':'Boo-and-Moon-Midnight-1.11-External-Assets.json'},
    backgrounds:[['Midnight','Boo-and-Moon-Midnight-Desktop.webp','Boo-and-Moon-Midnight-Mobile.webp']],
    help:[{
      title:'모바일 메시지 편집 버튼',
      text:'메시지 상자에 편집 버튼이 일부만 보일 때는 버튼이 있는 줄을 좌우로 밀어 보세요. 나머지 버튼이 나타납니다.'
    }]
  },
  'ember-hollow':{
    published:'2026-12-16',
    revisionPlanned:true,
    themes:{'호박등 골목':'Ember-Hollow-4.15-External-Assets.json'},
    backgrounds:[['Moonlight','Ember-Hollow-Moonlight-Desktop.webp','Ember-Hollow-Moonlight-Mobile.webp']]
  }
}
