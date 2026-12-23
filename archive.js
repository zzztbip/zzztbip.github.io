'use strict'
const $=selector=>document.querySelector(selector)
const icon=d=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+d+'"/></svg>'
const down=icon('M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5')
const linkIcon=icon('M10 13a5 5 0 0 0 7.1 0l3-3a5 5 0 0 0-7-7L11 5M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2')
function node(tag,text,cls) {
  const el=document.createElement(tag)
  if(text)el.textContent=text
  if(cls)el.className=cls
  return el
}
function pressed(button,isOn){button.setAttribute('aria-pressed',String(isOn))}
function setting(name,value) {
  try {
    if(value===undefined)return localStorage.getItem(name)==='true'
    localStorage.setItem(name,value)
  } catch {return false}
}
function mode(dark){
  document.body.classList.toggle('dark',dark)
  $('#mode').setAttribute('aria-label',dark?'밝게 보기':'어둡게 보기')
  $('#mode').innerHTML=icon(dark?'M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2':'M21 14A9 9 0 0 1 10 3a9.2 9.2 0 1 0 11 11Z')
  setting('dark',dark)
}
function layout(list) {
  $('#catalog').classList.toggle('list',list)
  pressed($('#list'),list)
  pressed($('#grid'),!list)
  setting('list',list)
}
mode(setting('dark'))
layout(setting('list'))
$('#mode').onclick=()=>mode(!document.body.classList.contains('dark'))
$('#grid').innerHTML=icon('M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z')
$('#list').innerHTML=icon('M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12')
$('#grid').onclick=()=>layout(false)
$('#list').onclick=()=>layout(true)
$('#guide').insertAdjacentHTML('afterbegin',icon('M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15'))
$('#guide').onclick=()=>$('#instructions').showModal()
$('.how').append($('#instructions ol').cloneNode(true))
$('#back').insertAdjacentHTML('afterbegin',icon('M20 12H4m7 7-7-7 7-7'))
$('#original').insertAdjacentHTML('beforeend',icon('M6 18 18 6M7 6h11v11'))
$('#zoom').innerHTML=icon('M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6')
const secondNotice=$('.notice').cloneNode(true)
secondNotice.querySelector('h2').id='detail-notice-title'
secondNotice.setAttribute('aria-labelledby','detail-notice-title')
$('#detailNotice').append(secondNotice)
document.querySelectorAll('dialog').forEach(dlg=>{
  const btn=dlg.querySelector('.close')
  btn.innerHTML=icon('M6 6l12 12M18 6 6 18')
  btn.onclick=()=>dlg.close()
  dlg.onclick=e=>{
    if(e.target!==dlg)return
    const r=dlg.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()
  }
})
let copyTimer,shareHash=''
function resetCopy(){clearTimeout(copyTimer);$('#copy').innerHTML=linkIcon+'주소 복사'}
$('#copy').onclick=async()=>{
  const url=new URL(location.href)
  url.hash=shareHash
  try {
    await navigator.clipboard.writeText(url.href)
    if(shareHash!==url.hash)return
    $('#copy').innerHTML=icon('M4 12l5 5L20 6')+'복사 완료'
    copyTimer=setTimeout(resetCopy,1900)
  } catch {window.prompt('이 주소를 복사하세요.',url.href)}
}
function meta(el,items){
  el.replaceChildren()
  items.forEach((item,i)=>{if(i)el.append(node('i'));el.append(node('span',item))})
}
function zipLink(file,label) {
  const a=node('a')
  a.download=file+'.zip'
  a.href=file+'.zip'
  a.innerHTML=down
  if(label)a.append(label)
  return a
}
function resourceFor(theme){
  return Object.hasOwn(themeResources,theme.id)?themeResources[theme.id]:null
}
function updateTime(date,prefix=''){
  const time=node('time',prefix+date.replaceAll('-','.'))
  time.dateTime=date
  return time
}
function showUpdates(entries=[],published){
  const list=$('#changes')
  list.replaceChildren()
  $('#updates').hidden=!entries.length
  const latest=entries[0]
  const date=latest?.date||published
  const prefix=!latest?'등록 ':latest.kind==='background'?'배경 추가 ':'최종 수정 '
  if(date)$('#version').append(node('i'),updateTime(date,prefix))
  for(const entry of entries){
    const block=node('div','','release')
    const heading=node('div','','release-head')
    heading.append(node('strong',entry.kind==='background'?'배경 추가':entry.version||'테마 수정'))
    heading.append(updateTime(entry.date))
    const changes=node('ul')
    for(const line of entry.changes)changes.append(node('li',line))
    block.append(heading,changes)
    list.append(block)
  }
}
// Request only the chosen file. Save the original bytes without opening a JSON viewer.
async function saveTheme(event){
  if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button!==0)return
  const link=event.currentTarget
  event.preventDefault()
  if(link.hasAttribute('aria-busy'))return
  link.setAttribute('aria-busy','true')
  const filename=link.download,src=link.href
  try{
    const response=await fetch(src,{cache:'no-cache'})
    if(!response.ok)throw Error('HTTP '+response.status)
    const bytes=await response.arrayBuffer()
    const theme=JSON.parse(new TextDecoder().decode(bytes))
    if(!theme.name||!theme.custom_css)throw Error('Invalid theme')
    const url=URL.createObjectURL(new Blob([bytes],{type:'application/octet-stream'}))
    const temp=node('a')
    temp.download=filename
    temp.href=url
    temp.hidden=true
    const host=link.closest('dialog[open]')||document.body
    host.append(temp)
    temp.click()
    temp.remove()
    setTimeout(()=>URL.revokeObjectURL(url),60000)
  }catch{
    if(window.confirm('테마를 저장하지 못했습니다. 원본 파일을 직접 여시겠어요?'))location.href=src
  }finally{
    link.removeAttribute('aria-busy')
  }
}
function directLink(file,label,description){
  const a=node('a')
  a.href='downloads/'+encodeURIComponent(file)
  a.download=file
  if(file.endsWith('.json')&&location.protocol!=='file:')a.addEventListener('click',saveTheme)
  a.innerHTML=down
  if(label)a.append(label)
  if(description)a.setAttribute('aria-label',description)
  return a
}
function swatch(colors){
  const dot=node('i')
  dot.setAttribute('aria-hidden','true')
  dot.style.background='linear-gradient(135deg,'+colors[1]+' 52%,'+colors[2]+' 52%)'
  return dot
}
function backgrounds(theme,container){
  const res=resourceFor(theme)
  container.replaceChildren()
  container.hidden=!res?.backgrounds
  if(container.hidden)return
  container.append(node('h2','배경 이미지'))
  const hasDeviceOptions=res.backgrounds.some(([, ,mobile])=>mobile)
  for(const [name,pc,phone] of res.backgrounds){
    const row=node('div','','wall-row')
    const label=node('button')
    label.type='button'
    label.className='wall-view'
    const thumb=node('img')
    thumb.alt=''
    thumb.loading='lazy'
    thumb.decoding='async'
    thumb.width=54
    thumb.height=34
    thumb.onerror=()=>thumb.remove()
    thumb.src='thumbnails/'+encodeURIComponent(pc.replace(/\.[^.]+$/,'.webp'))
    label.append(thumb,node('span',name))
    label.setAttribute('aria-label',name+' 배경 미리보기')
    label.title='배경 미리보기'
    label.onclick=()=>{
      const gallery=$('.canvas')
      gallery.replaceChildren()
      const list=phone?[[pc,'PC'],[phone,'모바일']]:[[pc,'공용']]
      $('#caption').textContent=name+' 배경'
      const controls=node('div','','wall-controls tabs')
      const img=node('img')
      const save=node('div')
      const view=i=>{
        const [file,kind]=list[i]
        img.alt=name+' '+kind+' 배경'
        img.src='downloads/'+encodeURIComponent(file)
        img.className=i||!phone?'tall':''
        save.replaceChildren(directLink(file,kind+' 배경 받기'))
        Array.from(controls.children).forEach((b,n)=>pressed(b,n===i))
      }
      for(const [i,[,kind]] of list.entries()){
        const button=node('button',kind)
        button.onclick=()=>view(i)
        controls.append(button)
      }
      if(phone)gallery.append(controls)
      save.className='save-wall'
      gallery.append(img,save)
      view(0)
      $('#viewer').style.setProperty('--actual','960px')
      $('#viewer').showModal()
      $('#viewer').scrollTop=0
    }
    row.append(label)
    if(phone) {
      row.append(directLink(pc,'PC',name+' PC 배경 다운로드'),directLink(phone,'모바일',name+' 모바일 배경 다운로드'))
    } else {
      const format=pc.split('.').pop().toUpperCase()
      const link=directLink(pc,hasDeviceOptions?'공용':format,name+(hasDeviceOptions?' 공용':'')+' 배경 '+format+' 다운로드')
      if(hasDeviceOptions)link.title='PC·모바일 공용 · '+format
      row.append(link)
    }
    container.append(row)
  }
}
function helpSection(info){
  const section=node('section','','help-section')
  section.append(node('h2',info.title))
  if(info.text)section.append(node('p',info.text))
  for(const [device,details] of info.lines||[]){
    const line=node('p')
    line.append(node('strong',device),details)
    section.append(line)
  }
  return section
}
function guidance(theme){
  const res=resourceFor(theme)
  const tips=$('#tips'),info=$('#specifics')
  tips.replaceChildren()
  info.replaceChildren()
  tips.hidden=!res?.tip
  if(res?.tip){
    const [title,copy]=res.tip
    const tag=node('span',title)
    tag.insertAdjacentHTML('afterbegin',icon('M9 18h6m-5 3h4M8.5 15.5C8.5 13 5 13 5 8.7a7 7 0 0 1 14 0c0 4.3-3.5 4.3-3.5 6.8'))
    tips.append(tag,node('p',copy))
  }
  for(const help of res?.help||[])info.append(helpSection(help))
  if(res?.guide){
    const [title,path]=res.guide
    const a=directLink(path,title)
    a.className='guideFile'
    info.append(a)
  }
  info.hidden=!info.childElementCount
}
function picker(theme,card) {
  const res=resourceFor(theme)
  const panel=$('.pickBody')
  panel.replaceChildren()
  $('#pickTitle').textContent=theme.title
  const files=node('div','','pick-files')
  panel.append(node('h2','테마 파일 · JSON'),files)
  const colors=getEditions(theme)
  for(const [name,file] of Object.entries(res.themes)){
    const choice=directLink(file,name,name+' JSON 다운로드')
    const palette=colors.find(c=>c[0]===name)
    if(palette)choice.prepend(swatch(palette))
    files.append(choice)
  }
  const walls=node('div','','pick-walls')
  backgrounds(theme,walls)
  panel.append(walls)
  const route=node('a','미리보기 및 사용 안내','see-details')
  route.href=card.href
  route.onclick=()=>{lastCard=card;homeY=window.scrollY;$('#picker').close()}
  panel.append(route)
  $('#picker').showModal()
  $('#picker').scrollTop=0
}
function quickDownload(theme,card){
  const res=resourceFor(theme)
  const files=Object.values(res?.themes||{})
  let control
  if(files.length>1||res?.backgrounds){
    control=node('button')
    control.innerHTML=down
    control.setAttribute('aria-haspopup','dialog')
    control.title='파일 선택'
    control.onclick=()=>picker(theme,card)
  }else if(files.length===1){
    control=directLink(files[0])
    control.title='테마 JSON 다운로드'
  }else{
    control=zipLink(theme.files[0][0])
    control.title='테마 ZIP 다운로드'
  }
  control.setAttribute('aria-label',theme.title+' '+control.title)
  control.className='icon down'
  return control
}
function showDownloads(theme,edition) {
  const res=resourceFor(theme)
  const files=$('.files')
  files.replaceChildren()
  files.classList.toggle('pair',!edition && Object.keys(res?.themes||{}).length===2)
  // Retain compatibility with new ZIP-only entries from the local editor.
  if(!res){
    for(const [key,label] of theme.files)files.append(zipLink(key,label+' ZIP'))
    return
  }
  const available=Object.entries(res.themes)
  const chosen=edition?available.filter(([name])=>name===edition):available
  for(const [name,file] of chosen){
    const title=available.length===1?'테마 JSON 받기':name+' · JSON'
    const a=directLink(file,title,name+' JSON 다운로드')
    a.className='primary'
    files.append(a)
  }
  if(res.revisionPlanned)files.append(node('p','향후 일부 디자인 및 기능이 수정될 예정입니다.','revision-note'))
}
// Defer off-screen covers even when a visitor opens a theme directly.
const coverObserver='IntersectionObserver' in window?new IntersectionObserver(entries=>{
  for(const entry of entries){
    if(!entry.isIntersecting)continue
    const img=entry.target.querySelector('img')
    img.src=img.dataset.cover
    coverObserver.unobserve(entry.target)
  }
},{rootMargin:'140px 0px'}):null
let lastCard,homeY=0
$('#count').textContent=themes.length
for(const theme of themes){
  const article=node('article'),card=node(theme.files?'a':'div','','card'),pic=node('div','','pic')
  if(theme.files){
    card.href='#'+encodeURIComponent(theme.id)
    const image=node('img')
    image.alt=''
    image.loading='lazy'
    image.decoding='async'
    image.dataset.cover=theme.id+'-cover.webp'
    pic.append(image)
    if(coverObserver)coverObserver.observe(pic)
    else image.src=image.dataset.cover
    card.addEventListener('click',()=>{homeY=window.scrollY;lastCard=card})
  }
  const info=node('div','','info'),details=node('div','','meta')
  meta(details,theme.meta)
  info.append(node('h2',theme.title),details)
  card.append(pic,info)
  article.append(card)
  if(theme.files)article.append(quickDownload(theme,card))
  $('#catalog').append(article)
}
function frame(view,alt) {
  const holder=node('span','','frame'),img=node('img')
  img.src=view.key+'.webp'
  img.alt=alt
  if(view.rect) {
    const [x,y,w,h]=view.rect
    holder.classList.add('cropped')
    holder.style.aspectRatio=w+'/'+h
    img.style.width=(view.size[0]/w*100)+'%'
    img.style.left=(-x/w*100)+'%'
    img.style.top=(-y/h*100)+'%'
  }
  holder.append(img)
  return holder
}
function display(view,alt) {
  const preview=$('#preview')
  preview.style.setProperty('--cap',view.limit?view.limit+'px':'100%')
  preview.replaceChildren(frame(view,alt))
  $('#original').href=view.key+'.webp'
  $('#preview').onclick=$('#zoom').onclick=()=>{
    $('#caption').textContent=alt
    $('.canvas').replaceChildren(frame(view,alt))
    $('#viewer').style.setProperty('--actual',Math.max(530,view.rect?.[2]||preview.querySelector('img').naturalWidth||1100)+'px')
    $('#viewer').showModal()
    $('#viewer').scrollTop=0
  }
}
// Use edition names in shared links so reordering a palette won't change a link.
function editionKey(name){
  return encodeURIComponent(name.toLowerCase().trim().replace(/\s+/g,'-'))
}
function detail(theme,requested) {
  const editions=getEditions(theme)
  const multi=editions.length>0
  let index=0,tab=0
  $('#title').textContent=theme.title
  $('#note').textContent=theme.note||''
  meta($('#version'),theme.meta)
  document.querySelectorAll('#downloads details').forEach(el=>el.open=false)
  $('#choices').hidden=!multi
  $('#swatches').replaceChildren()
  const res=resourceFor(theme)
  showUpdates(res?.updates,res?.published)
  $('#choice-label').textContent=res?.selector||'색상 선택'
  $('#swatches').setAttribute('aria-label',$('#choice-label').textContent)
  $('#hint').hidden=!res?.hint
  $('#hint').textContent=res?.hint||''
  backgrounds(theme,$('#backgrounds'))
  guidance(theme)
  function selectView(){
    const options=previewOptions(theme,index)
    const current=options.views[tab]||options.views[0]
    const label=['기본 화면','색상표','아이콘 비교','두 버전'].includes(current.label)?theme.title:editions[index]?.[0]||theme.title
    $('.stage').style.setProperty('--tint',options.tint)
    const tabs=$('.tabs')
    if(tabs.childElementCount!==options.views.length) {
      tabs.replaceChildren()
      options.views.forEach((view,i)=>{
        const b=node('button',view.label)
        b.onclick=()=>{tab=i;selectView()}
        tabs.append(b)
      })
    }
    Array.from(tabs.children).forEach((b,i)=>pressed(b,tab===i))
    const note=$('#preview-note')
    note.textContent=current.label==='PC'?(res?.pcNote||''):''
    note.hidden=!note.textContent
    display(current,label+' · '+current.label)
  }
  function choose(i,fromClick=false) {
    index=i
    const name=editions[i]?.[0]
    shareHash='#'+encodeURIComponent(theme.id)+(name?'/'+editionKey(name):'')
    $('#copy').title=name?name+' 주소 복사':'테마 주소 복사'
    if(fromClick){
      resetCopy()
      // One Back action should still return to the catalog after changing colors.
      try{history.replaceState(history.state,'',shareHash)}catch{}
    }
    if(!['soft','aero'].includes(theme.id))tab=0
    Array.from($('#swatches').children).forEach((b,n)=>pressed(b,n===i))
    selectView()
    showDownloads(theme,editions[index]?.[0])
  }
  $('.tabs').replaceChildren()
  editions.forEach(([name,base,accent],i)=>{
    const b=node('button'),dot=swatch([name,base,accent])
    b.append(dot,name)
    b.onclick=()=>choose(i,true)
    $('#swatches').append(b)
  })
  choose(Math.max(0,editions.findIndex(([name])=>editionKey(name)===requested)))
}
function route() {
  document.querySelectorAll('dialog[open]').forEach(d=>d.close())
  const [id,requested]=location.hash.slice(1).split('/')
  const theme=themes.find(t=>t.files&&encodeURIComponent(t.id)===id)
  $('#home').hidden=!!theme
  $('#detail').hidden=!theme
  document.title=theme?theme.title+' · SillyTavern Archive':'SillyTavern Archive · 테마'
  if(theme) {
    resetCopy()
    detail(theme,requested)
    window.scrollTo(0,0)
    $('#title').focus({preventScroll:true})
  } else if(lastCard) {
    window.scrollTo(0,homeY)
    lastCard.focus({preventScroll:true})
  }
}
if('scrollRestoration' in history)history.scrollRestoration='manual'
window.addEventListener('hashchange',route)
route()
