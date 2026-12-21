(() => {
 const booking=document.getElementById('booking')
 if(!booking)return
 const find=s=>booking.querySelector(s)
 const steps=[...booking.querySelectorAll('fieldset')]
 const trail=[...booking.querySelectorAll('[data-step]')]
 const back=find('.back'), forward=find('.forward'), result=find('.result')
 const go=find('[type=submit]'), number=booking.elements.number, day=booking.elements.day
 const language=document.documentElement.lang
 const dateLabel=opts=>new Intl.DateTimeFormat(language,{...opts,timeZone:'UTC'})
 const asDate=value=>new Date(value+'T12:00:00Z')
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Africa/Casablanca'}).format(new Date())
 day.min=today
 const formatDay=()=>day.value?dateLabel({dateStyle:'long'}).format(asDate(day.value)):find('.reset-date').textContent
 let stage=0, choice, period
 const options=[...booking.querySelectorAll('[data-choice]')]
 const times=[...booking.querySelectorAll('[data-period]')]
 const days=[]
 for(let i=1;i<=6;i++){
   const d=asDate(today)
   d.setUTCDate(d.getUTCDate()+i)
   const button=document.createElement('button')
   button.type='button'
   button.dataset.day=d.toISOString().slice(0,10)
   button.textContent=dateLabel({weekday:'short'}).format(d)
   const num=document.createElement('b')
   num.textContent=dateLabel({day:'numeric'}).format(d)
   const month=document.createElement('span')
   month.textContent=dateLabel({month:'short'}).format(d)
   button.append(num,month)
   button.onclick=()=>{day.value=button.dataset.day;update()}
   days.push(button)
   find('.dates').append(button)
 }
 function update(){
   for(const btn of [...options,...times,...days]){
     const pressed=btn.dataset.day?btn.dataset.day===day.value:btn===choice||btn===period
     btn.setAttribute('aria-pressed',String(pressed))
   }
   find('.reset-date').setAttribute('aria-pressed',String(!day.value))
   if(day.value===today){
     const hour=Number(new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Casablanca',hour:'2-digit',hourCycle:'h23'}).format(new Date()))
     times.forEach((btn,i)=>{btn.disabled=hour>=[12,17,20,20][i]})
   }else times.forEach(btn=>btn.disabled=false)
   if(period?.disabled){period.setAttribute('aria-pressed','false');period=null}
   forward.disabled=stage===0?!choice:!period||!day.validity.valid
 }
 function step(n,focus=true){
   stage=n
   trail.forEach((btn,i)=>{
     btn.disabled=i>=n||n===3
     btn.setAttribute('aria-current',i===Math.min(n,2)?'step':'false')
     btn.querySelector('b').textContent=i<n?'✓':i+1
   })
   steps.forEach((f,i)=>{f.hidden=i!==n;f.disabled=f.hidden})
   back.hidden=n===0||n===3
   forward.hidden=n>=2
   result.hidden=n!==3
   find('.journey').hidden=n===3
   if(n===2)find('.recap').textContent=[choice.dataset.label,formatDay(),period.dataset.label].join('  ·  ')
   update()
   if(focus){
     if(n<3)steps[n].querySelector('legend').focus({preventScroll:true})
     const top=booking.getBoundingClientRect().top
     if(top<0||top>100||booking.getBoundingClientRect().bottom>innerHeight)booking.scrollIntoView({block:'start',behavior:'instant'})
   }
 }
 options.forEach(btn=>btn.onclick=()=>{choice=btn;update()})
 times.forEach(btn=>btn.onclick=()=>{period=btn;update()})
 trail.forEach((btn,i)=>btn.onclick=()=>step(i))
 day.oninput=update
 find('.reset-date').onclick=()=>{day.value='';update()}
 back.onclick=()=>step(stage-1)
 forward.onclick=()=>{if(stage===1&&!day.reportValidity())return;step(stage+1)}
 choice=options.find(btn=>btn.dataset.choice===new URLSearchParams(location.search).get('service'))
 step(choice?1:0,false)
 number.oninput=()=>number.setCustomValidity('')
 booking.onsubmit=async e=>{
  e.preventDefault()
  if(stage!==2||go.disabled||booking.elements.company.value)return
  let phone=number.value.replace(/[٠-٩]/g,x=>x.charCodeAt(0)-1632).replace(/[\s().-]/g,'').replace(/^00/,'+')
  if(/^[5-7]\d{8}$/.test(phone))phone='+212'+phone
  if(/^0[5-7]\d{8}$/.test(phone))phone='+212'+phone.slice(1)
  if(/^212[5-7]\d{8}$/.test(phone))phone='+'+phone
  if(!/^\+[1-9]\d{7,14}$/.test(phone)){
   number.setCustomValidity(booking.dataset.invalid);number.reportValidity();return
  }
  const data={day_input:day.value||null,phone_input:phone,email_input:booking.elements.email.value.trim(),language_input:document.documentElement.lang,
   choice:choice.dataset.choice,period:period.dataset.period,accepted:booking.elements.accept.checked}
  const msg=[booking.dataset.greeting,choice.dataset.label,formatDay(),period.dataset.label,booking.dataset.phone+' '+phone].join('\n')
  const destination='https://wa.me/212711264151?text='+encodeURIComponent(msg)
  const link=result.querySelector('a')
  link.href=destination
  go.disabled=back.disabled=true
  const previousLabel=go.innerHTML
  go.textContent=go.dataset.saving
  booking.setAttribute('inert','')
  go.setAttribute('aria-busy','true')
  let saved=false
  try{
   const res=await fetch('https://qjmctfhtnllgreuarxfh.supabase.co/rest/v1/rpc/balance_therapy_appointment',{
    method:'POST',headers:{'Content-Type':'application/json',apikey:'sb_publishable_0bL5t736sQGm9-E_Wov8Qw_9JNXrOTP'},body:JSON.stringify(data),signal:AbortSignal.timeout(10000)
   })
   saved=res.ok
  }catch{}
  result.querySelector('p').textContent=saved?booking.dataset.saved:booking.dataset.notSaved
  booking.removeAttribute('inert')
  go.innerHTML=previousLabel
  go.disabled=back.disabled=false
  go.removeAttribute('aria-busy')
  step(3)
  if(saved){booking.reset();location.assign(destination)}
 }
})()
