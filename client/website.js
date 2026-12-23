const $ = selector => document.querySelector(selector)
const toggle = $('.toggle')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
let paused=motion.matches,visible=true
function schedule(){
 if(!toggle)return
 const stop=paused||document.hidden||!visible||!!$('dialog[open]')
 $('.hero').classList.toggle('paused',stop)
 toggle.setAttribute('aria-label',paused?toggle.dataset.play:toggle.dataset.pause)
}
if(toggle){
 toggle.hidden=motion.matches
 toggle.onclick=()=>{paused=!paused;schedule()}
 motion.onchange=()=>{paused=motion.matches;toggle.hidden=paused;schedule()}
 document.addEventListener('visibilitychange',schedule)
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe($('.hero'))
 schedule()
}
const preview=document.querySelector('#service-preview')
if(preview) document.querySelectorAll('details[name=services]').forEach(item=>{
 item.addEventListener('toggle',()=>{
  if(!item.open)return
  const photo=item.querySelector('.treatment-photo')
  preview.src=photo.src
  preview.alt=photo.alt
 })
})
function expandService(){
 const item=document.getElementById(location.hash.slice(1))
 if(item?.matches('details[name=services]')){
  item.open=true
  item.scrollIntoView({block:'center'})
 }
}
addEventListener('hashchange',expandService)
expandService()
const menu=$('#navigation'),language=$('#language'),box=$('#lightbox'),view=$('.view')
$('.menu').onclick=()=>{menu.showModal();schedule()}
document.addEventListener('click',event=>{if(!language.contains(event.target))language.open=false})
document.addEventListener('keydown',event=>{if(event.key==='Escape')language.open=false})
menu.querySelectorAll('a').forEach(a=>a.onclick=()=>menu.close())
for(const d of [menu,box]){
  d.querySelector('.close').onclick=()=>d.close()
  d.onclick=e=>{if(e.target===d){
    const r=d.getBoundingClientRect()
    if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)d.close()
  }}
  d.addEventListener('close',schedule)
}
let current,frame
function show(delta){
  const {id,count,code,video,poster}=current.dataset
  frame=(frame+delta+Number(count))%Number(count)
  const media=document.createElement(video?'video':'img')
  if(video){
    media.controls=true
    media.playsInline=true
    media.poster=poster
    media.src=video
    media.setAttribute('aria-label',current.getAttribute('aria-label'))
  }else{
    media.src=`/assets/${id}-${frame}.webp`
    media.alt=current.querySelector('img').alt
  }
  view.replaceChildren(media)
  $('.viewer-controls a').href=`https://www.instagram.com/${video?'reel':'p'}/${code}/`
  $('.viewer-controls span').textContent=count>1?`${frame+1} / ${count}`:''
  box.querySelectorAll('.prev,.next').forEach(el=>el.hidden=count<=1)
  if(video)media.play().catch(()=>{})
}
document.querySelectorAll('.post,.watch').forEach(post=>post.onclick=()=>{
  current=post;frame=0;box.showModal();show(0);schedule()
})
box.addEventListener('close',()=>{view.querySelector('video')?.pause();view.replaceChildren()})
$('#lightbox .prev').onclick=()=>show(-1)
$('#lightbox .next').onclick=()=>show(1)
box.onkeydown=e=>{if(current.dataset.count>1 && ['ArrowLeft','ArrowRight'].includes(e.key))show(e.key==='ArrowLeft'?-1:1)}
function swipe(target,action){
  let x,y
  target.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true})
  target.addEventListener('touchend',e=>{
    const dx=e.changedTouches[0].clientX-x, dy=e.changedTouches[0].clientY-y
    if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.6)action(dx<0?1:-1)
  },{passive:true})
}

swipe(view,delta=>{if(current.dataset.count>1)show(delta)})

const form=$('#callback'),statusBox=$('#callback [role=status]'),submit=$('#callback button')
if(form)form.onsubmit=async e=>{
 e.preventDefault()
 const data=new FormData(form)
 const email=data.get('email').trim()
 const phone=data.get('phone').replace(/[\s().-]/g,'').replace(/[٠-٩]/g,x=>x.charCodeAt(0)-1632)
 if(data.get('company')||submit.disabled)return
 if((!email&&!phone)||(email&&!/^[^@\s]+@[^@\s]+\.[^@.\s]{2,}$/.test(email))||(phone&&!/^\+?\d{8,15}$/.test(phone))){
   statusBox.textContent=form.dataset.invalid;return
 }
 submit.disabled=true
 statusBox.textContent='…'
 try{
   const res=await fetch('https://qjmctfhtnllgreuarxfh.supabase.co/rest/v1/rpc/balance_therapy_signup',{
     method:'POST',headers:{'Content-Type':'application/json',apikey:'sb_publishable_0bL5t736sQGm9-E_Wov8Qw_9JNXrOTP'},
     signal:AbortSignal.timeout(15000),
     body:JSON.stringify({email_input:email,phone_input:phone,language_input:document.documentElement.lang,accepted:data.has('accept')})
   })
   if(!res.ok)throw Error()
   form.reset()
   statusBox.textContent=form.dataset.ok
 }catch{statusBox.textContent=form.dataset.fail}
 finally{submit.disabled=false}
}


const intro=$('.intro-mark')
function replayBrand(){
 if(!intro||motion.matches)return
 document.body.classList.remove('welcome')
 void intro.offsetWidth
 document.body.classList.add('welcome')
}
addEventListener('pageshow',event=>{if(event.persisted)replayBrand()})
addEventListener('hashchange',replayBrand)
document.addEventListener('click',event=>{
 const anchor=event.target.closest('a[href]')
 if(anchor?.hash && anchor.href===location.href)replayBrand()
})
// On scroll, reveal the section itself without covering the reader's screen.
if('IntersectionObserver' in window && !motion.matches){
 const sections=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue
   const title=entry.target.querySelector('h2,h1')
   if(title)title.animate([{opacity:.4,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:520,easing:'ease-out'})
  }
 },{rootMargin:'0px 0px -12% 0px'})
 document.querySelectorAll('main>section:not(.hero)').forEach(el=>sections.observe(el))
}
