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
let copyTimer
function resetCopy(){clearTimeout(copyTimer);$('#copy').innerHTML=linkIcon+'주소 복사'}
$('#copy').onclick=async()=>{
  try {
    await navigator.clipboard.writeText(location.href)
    $('#copy').innerHTML=icon('M4 12l5 5L20 6')+'복사 완료'
    copyTimer=setTimeout(resetCopy,1900)
  } catch {window.prompt('이 주소를 복사하세요.',location.href)}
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
let lastCard,homeY=0
$('#count').textContent=themes.length
for(const theme of themes){
  const article=node('article'),card=node(theme.files?'a':'div','','card'),pic=node('div','','pic')
  if(theme.files){
    card.href='#'+encodeURIComponent(theme.id)
    const image=node('img')
    image.alt=''
    image.src=theme.id+'-cover.webp'
    pic.append(image)
    card.addEventListener('click',()=>{homeY=window.scrollY;lastCard=card})
  }
  const info=node('div','','info'),details=node('div','','meta')
  meta(details,theme.meta)
  info.append(node('h2',theme.title),details)
  card.append(pic,info)
  article.append(card)
  if(theme.files) {
    const link=zipLink(theme.files[0][0])
    link.className='icon down'
    link.setAttribute('aria-label',theme.title+' 테마 ZIP 다운로드')
    link.title='테마 ZIP 다운로드'
    article.append(link)
  }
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
let generation=0,blobURL
function releaseJSON() {
  generation++
  if(blobURL)URL.revokeObjectURL(blobURL)
  blobURL=null
}
function detail(theme) {
  const editions=getEditions(theme)
  const multi=editions.length>0
  let index=0,tab=0,archive
  $('#title').textContent=theme.title
  $('#note').textContent=theme.note||''
  meta($('#version'),theme.meta)
  $('#downloads details').open=false
  $('#choices').hidden=!multi
  $('#swatches').replaceChildren()
  const files=$('.files')
  files.replaceChildren()
  const single=node('a')
  if(multi){single.className='primary';files.append(single)}
  theme.files.forEach(([key,label],i)=>{
    const a=zipLink(key,(i===0&&multi?'테마 '+editions.length+'종':label)+' ZIP')
    if(!i&&!multi){a.className='primary';files.append(a,single)}
    else files.append(a)
  })
  // Retain the ZIP as the permanent download, even on devices without raw deflate.
  async function prepareJSON(){
    releaseJSON()
    const token=generation
    const label=multi?editions[index][0]:''
    single.hidden=false
    single.setAttribute('aria-busy','true')
    single.removeAttribute('href')
    single.textContent='JSON 준비 중'
    $('#feedback').textContent=theme.id==='dark'?'테마 9종 ZIP에 사용 안내와 라이선스가 포함되어 있습니다.':''
    if(location.protocol==='file:') {
      single.hidden=true
      $('#feedback').textContent='로컬에서는 ZIP을 받아 압축을 풀어 주세요.'
      return
    }
    try{
      archive??=fetch(theme.files[0][0]+'.zip').then(r=>{if(!r.ok)throw Error();return r.arrayBuffer()})
      const file=await selectedFile(await archive,label)
      if(token!==generation)return
      blobURL=URL.createObjectURL(file.data)
      single.href=blobURL
      single.download=file.name
      single.innerHTML=down
      single.append(label?label+' · JSON':'테마 JSON')
      single.removeAttribute('aria-busy')
    }catch{
      if(token!==generation)return
      single.hidden=true
      $('#feedback').textContent='개별 JSON을 불러오지 못했습니다. 테마 ZIP을 이용해 주세요.'
    }
  }
  function selectView(){
    const options=previewOptions(theme,index)
    const current=options.views[tab]||options.views[0]
    const label=current.label==='기본 화면'?theme.title:editions[index]?.[0]||theme.title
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
    display(current,label+' · '+current.label)
  }
  function choose(i) {
    index=i
    if(theme.id!=='soft')tab=0
    Array.from($('#swatches').children).forEach((b,n)=>pressed(b,n===i))
    selectView()
    prepareJSON()
  }
  $('.tabs').replaceChildren()
  editions.forEach(([name,base,accent],i)=>{
    const b=node('button'),dot=node('i')
    dot.style.background='linear-gradient(135deg,'+base+' 52%,'+accent+' 52%)'
    b.append(dot,name)
    b.onclick=()=>choose(i)
    $('#swatches').append(b)
  })
  choose(0)
}
function route() {
  document.querySelectorAll('dialog[open]').forEach(d=>d.close())
  releaseJSON()
  const theme=themes.find(t=>t.files&&encodeURIComponent(t.id)===location.hash.slice(1))
  $('#home').hidden=!!theme
  $('#detail').hidden=!theme
  document.title=theme?theme.title+' · SillyTavern Archive':'SillyTavern Archive · 테마'
  if(theme) {
    resetCopy()
    detail(theme)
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
