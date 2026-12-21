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
  const {id,count,code}=current.dataset
  frame=(frame+delta+Number(count))%Number(count)
  const video=id==='5'
  const media=document.createElement(video?'video':'img')
  if(video){
    media.controls=true
    media.playsInline=true
    media.poster='/assets/5-0.webp'
    media.src='/assets/lifting.mp4'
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
  $('.feature video')?.pause();current=post;frame=0;box.showModal();show(0);schedule()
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


const booking=$('#booking')
if(booking){
 const steps=[...booking.querySelectorAll("fieldset")], number=booking.elements.number
 const back=booking.querySelector('.back'),result=booking.querySelector('.result')
 const go=booking.querySelector('[type=submit]')
 let choice,period,stage=0
 function step(n,focus=true){
  stage=n
  steps.forEach((f,i)=>{f.hidden=i!==n;f.disabled=f.hidden})
  result.hidden=n!==3
  back.style.visibility=n===0?'hidden':'visible'
  booking.querySelector('.progress span').textContent='0'+Math.min(n+1,3)+' / 03'
  if(n===2)booking.querySelector('.recap').textContent=choice.textContent+' · '+period.textContent
  if(focus){
   if(n<3)steps[n].querySelector('legend').focus({preventScroll:true})
   booking.scrollIntoView({block:'start'})
  }
 }
 const options=[...booking.querySelectorAll('[data-choice]')]
 options.forEach(btn=>btn.onclick=()=>{choice=btn;step(1)})
 booking.querySelectorAll('[data-period]').forEach(btn=>btn.onclick=()=>{period=btn;step(2)})
 back.onclick=()=>step(stage-1)
 choice=options.find(o=>o.dataset.choice===new URLSearchParams(location.search).get('service'))
 step(choice?1:0,false)
 number.oninput=()=>number.setCustomValidity('')
 booking.onsubmit=async e=>{
  e.preventDefault()
  if(stage!==2||go.disabled||booking.elements.company.value)return
  let phone=number.value.replace(/[٠-٩]/g,x=>x.charCodeAt(0)-1632).replace(/[\s().-]/g,'').replace(/^00/,'+')
  if(/^0[5-7]\d{8}$/.test(phone))phone='+212'+phone.slice(1)
  if(/^212[5-7]\d{8}$/.test(phone))phone='+'+phone
  if(!/^\+[1-9]\d{7,14}$/.test(phone)){
   number.setCustomValidity(number.closest('label').textContent);number.reportValidity();return
  }
  const data={phone_input:phone,email_input:booking.elements.email.value.trim(),language_input:document.documentElement.lang,
   choice:choice.dataset.choice,period:period.dataset.period,accepted:booking.elements.accept.checked}
  const msg=[booking.dataset.greeting,choice.textContent,period.textContent,booking.dataset.phone+' '+phone].join('\n')
  const destination='https://wa.me/212711264151?text='+encodeURIComponent(msg)
  const link=result.querySelector('a')
  link.href=destination
  go.disabled=back.disabled=true
  go.setAttribute('aria-busy','true')
  let saved=false
  try{
   const res=await fetch('https://qjmctfhtnllgreuarxfh.supabase.co/rest/v1/rpc/balance_therapy_visit',{
    method:'POST',headers:{'Content-Type':'application/json',apikey:'sb_publishable_0bL5t736sQGm9-E_Wov8Qw_9JNXrOTP'},body:JSON.stringify(data),signal:AbortSignal.timeout(10000)
   })
   saved=res.ok
  }catch{}
  result.querySelector('p').textContent=saved?booking.dataset.saved:booking.dataset.notSaved
  go.disabled=back.disabled=false
  go.removeAttribute('aria-busy')
  step(3)
  if(saved){booking.reset();back.style.visibility='hidden';location.assign(destination)}
 }
}

// Start the portrait intro again on a restored homepage.
addEventListener('pageshow',event=>{
 if(event.persisted && document.body.classList.contains('landing')){
   document.body.classList.remove('welcome')
   void document.body.offsetWidth
   document.body.classList.add('welcome')
 }
})
