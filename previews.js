// Each preview is a window onto an existing poster. Coordinates use the original pixel size.
const editions = {
  aero: [
    ['Crystal','#75d8f7','#85dc91'], ['Fluent','#e2f6ff','#71b3db']
  ],
  soft: [
    ['Morning Prism','#f0ebfc','#b5ccea'], ['Morning Milk','#f9fafe','#aebfd6'],
    ['Midnight Prism','#393746','#c7b2e5'], ['Midnight Milk','#35363b','#bbcce7']
  ],
  light: [
    ['Snowlight','#f0f3f4','#9ebdcf'], ['Pearl White','#f4f4f4','#c0bfc2'],
    ['Lavender Mist','#f3f3f6','#b6a4cf'], ['Autumn Linen','#faf8f5','#cbad93'],
    ['Sage Mist','#f2f2ed','#a0b7a5'], ['Pearl Rose','#f8f4f6','#ceacbd']
  ],
  dark: [
    ['Pearl Black','#1e1e1c','#acaf9e'], ['Charcoal Pink','#353535','#e8cfd8'],
    ['Forest Mist','#1a201a','#acb395'], ['Corbeau','#171920','#afa086'],
    ['Blueberry Cacao','#251c18','#92a5bf'], ['Violet Dust','#2a1b2e','#b0b0cf'],
    ['Black Sheep','#0d0e0d','#b7b8ca'], ['Paris Noir','#302c29','#b4a99d'],
    ['Imperial Plum','#0f1420','#d1abbd']
  ]
}
const posterViews = {
  afterimage: {key:'spooky', tint:'#d7ccef', size:[1086,1448],
    windows:[['PC',118,307,911,469],['모바일',800,832,240,512],['설정',47,826,724,433]]},
  'dead-shift': {key:'dead', tint:'#c2ae92', size:[1024,1536],
    windows:[['PC',34,605,667,689],['모바일',707,605,289,689]]},
  'midnight-boo': {key:'halloween', tint:'#a896bd', size:[1200,3200],
    windows:[['PC',51,611,1098,845],['모바일',94,1605,452,964],['설정',656,1605,452,964]]},
  'ember-hollow': {key:'ember', tint:'#eac5a2', size:[1200,3120],
    windows:[['PC',54,445,1092,847],['모바일',60,1484,505,1053],['설정',637,1484,505,1053]]}
}

function getEditions(theme) {
  const id=theme.id
  // A renamed or newly added poster in the local editor should remain usable as-is.
  const required={aero:['aero-crystal-pc','aero-fluent-pc','aero-mobile','aero-cover'],soft:['soft','milk','morning','mid','night'],light:['light','lc'],dark:['dark','dc']}
  return Object.hasOwn(required,id) && required[id].every(k=>theme.images.some(([key])=>k===key))?editions[id]:[]
}

function previewOptions(theme,index) {
  const {images,id}=theme
  const direct=([key,label])=>({key,label})
  const crop=(key,label,size,rect,limit)=>({key,label,size,rect,limit})
  const poster=posterViews[id]
  const version=getEditions(theme)[index]
  if(poster && images[0][0]===poster.key) {
    const views=poster.windows.map(([label,...rect])=>
      crop(poster.key,label,poster.size,rect,label==='모바일'||rect[2]<rect[3]*.7?307:undefined))
    return {tint:poster.tint,views:[...views,{key:poster.key,label:'전체'},...images.slice(1).map(direct)]}
  }
  if(id==='christmas-postcard') {
    const views=images.map(direct)
    for(const view of views)if(view.key==='christmas-postcard-mobile')view.limit=315
    return {tint:'#d9c5a3',views}
  }
  if(!version) return {tint:'#dbe3ef',views:images.map(direct)}
  const tint=version[2]
  if(id==='aero') {
    const pc=index?'aero-fluent-pc':'aero-crystal-pc'
    const mobile=crop('aero-mobile','모바일',[2754,3006],[index?1410:78,451,1266,2470],322)
    return {tint,views:[{key:pc,label:'PC'},mobile,{key:'aero-cover',label:'아이콘 비교'},{key:'aero-mobile',label:'두 버전'}]}
  }
  if(id==='soft') {
    const pc=index<2?crop(index?'milk':'soft','PC',[1950,1418],[78,295,1794,1050])
      :crop('mid','PC',[1950,2607],[78,index===2?295:1485,1794,1050])
    const phone=crop(index>=2?'night':'morning','모바일',[1950,2117],[index%2?1000:92,385,858,1640],315)
    return {tint,views:[pc,phone,{key:pc.key,label:'전체'}]}
  }
  const row=Math.floor(index/3),col=index%3
  const selected=id==='light'?
    crop('lc','선택 색상',[1800,1680],[94+col*550,274+row*688,516,660],416):
    crop('dc','선택 색상',[1556,2048],[78+col*474,235+row*596,449,572],416)
  return {tint,views:[selected,{key:id,label:'기본 화면'},{key:selected.key,label:'색상표'}]}
}
