(() => {
 const booking=document.getElementById('booking')
 const find=s=>booking.querySelector(s)
 const {service,period,day,number,email,accept}=booking.elements
 const go=find('[type=submit]'), result=find('.result'), body=find('.request-body')
 const lang=document.documentElement.lang
 const zone='Africa/Casablanca'
 const calendar=new Intl.DateTimeFormat('sv-SE',{timeZone:zone})
 const hours=new Intl.DateTimeFormat('en-GB',{timeZone:zone,hour:'2-digit',hourCycle:'h23'})
 const dateLabel=new Intl.DateTimeFormat(lang+'-MA',{dateStyle:'full',timeZone:'UTC',calendar:'gregory'})
 function message(phone){
  const date=day.value?dateLabel.format(new Date(day.value+'T12:00:00Z')):''
  const treatment=service.selectedOptions[0].text
  const advice=service.value==='advice'
  const i=period.selectedIndex
  const lines={
   fr:['Bonjour à l’équipe Balance Therapy,',
    advice?'Je souhaiterais bénéficier de vos conseils pour choisir un soin adapté avant de prendre rendez-vous.':`Je souhaiterais réserver une séance de ${treatment.toLowerCase()} dans votre studio à Guéliz.`,
    (date?'Je suis disponible le '+date:'Je suis flexible sur la date')+['.',', de préférence le matin.',', de préférence l’après-midi.',', de préférence en soirée.'][i],
    'Merci de me proposer un créneau et de me préciser le tarif de la séance.','Mon numéro de contact'],
   en:['Hello Balance Therapy,',
    advice?'I’d appreciate your advice on which treatment to choose before booking.':`I’d like to book a session at your Guéliz studio for ${treatment.toLowerCase()}.`,
    (date?'I’m available on '+date:'My dates are flexible')+['.',', preferably in the morning.',', preferably in the afternoon.',', preferably in the evening.'][i],
    'Please let me know a suitable appointment time and the price of the session. Thank you.','Contact number'],
   es:['Hola, equipo de Balance Therapy,',
    advice?'Me gustaría recibir orientación para elegir un tratamiento antes de reservar.':`Me gustaría reservar una sesión de ${treatment.toLowerCase()} en su centro de Guéliz.`,
    (date?'Tengo disponibilidad el '+date:'Tengo flexibilidad de fechas')+['.',', preferiblemente por la mañana.',', preferiblemente por la tarde.',', preferiblemente a última hora de la tarde.'][i],
    'Les agradecería que me indicaran un horario disponible y el precio de la sesión. Muchas gracias.','Teléfono de contacto'],
   ar:['السلام عليكم فريق بالانس ثيرابي،',
    advice?'أرغب في استشارتكم لاختيار الجلسة المناسبة قبل الحجز.':`أرغب في حجز جلسة في مركزكم بكليز لخدمة «${treatment}».`,
    (date?'يناسبني يوم '+date:'يمكنني اختيار اليوم حسب المواعيد المتاحة')+['.','، وأفضّل الفترة الصباحية.','، وأفضّل فترة ما بعد الظهر.','، وأفضّل الفترة المسائية.'][i],
    'يرجى اقتراح موعد مناسب وإخباري بسعر الجلسة. شكراً لكم.','رقم التواصل']
  }[lang]
  return [lines[0],lines[1]+' '+lines[2],lines[3],phone?lines[4]+(lang==='ar'?'\n':' · ')+phone:''].filter(Boolean).join('\n\n')
 }
 function normalize(){
  let phone=number.value.replace(/[٠-٩]/g,x=>x.charCodeAt(0)-1632).replace(/[\s().-]/g,'').replace(/^00/,'+')
  if(/^[5-7]\d{8}$/.test(phone))phone='+212'+phone
  if(/^0[5-7]\d{8}$/.test(phone))phone='+212'+phone.slice(1)
  if(/^212[5-7]\d{8}$/.test(phone))phone='+'+phone
  return (/^\+212/.test(phone)?/^\+212[5-7]\d{8}$/:/^\+[1-9]\d{7,14}$/).test(phone)?phone:''
 }
 function update(){
  const now=new Date()
  day.min=calendar.format(now)
  const hour=day.value===day.min?Number(hours.format(now)):-1
  Array.from(period.options).forEach((opt,i)=>{opt.disabled=hour>=[24,12,17,20][i]})
  if(period.selectedOptions[0].disabled)period.value='flexible'
  find('.clear-day').hidden=!day.value
  const selected=service.value
  find('.selection').hidden=!selected||selected==='advice'
  find('.selection span').textContent=['hijama','heat'].includes(selected)?booking.dataset.all:booking.dataset.women
  booking.querySelectorAll('.watch').forEach(btn=>btn.hidden=btn.dataset.treatment!==selected)
  find('.draft').hidden=!selected
  find('.draft p').textContent=selected?message(normalize()):''
 }
 const key=new URLSearchParams(location.search).get('service')
 if(Array.from(service.options).some(opt=>opt.value===key))service.value=key
 booking.oninput=()=>{number.setCustomValidity('');update()}
 booking.onchange=update
 find('.clear-day').onclick=()=>{day.value='';update();day.focus()}
 find('.edit').onclick=()=>{result.hidden=true;body.hidden=false;service.focus()}
 window.addEventListener('pageshow',update)
 update()
 booking.onsubmit=async e=>{
  e.preventDefault()
  if(body.hidden||go.disabled||booking.elements.company.value)return
  const requested=period.value
  update()
  if(requested!==period.value){period.focus();return}
  const phone=normalize()
  number.setCustomValidity(phone?'':booking.dataset.invalid)
  if(!booking.reportValidity())return
  const data={day_input:day.value||null,phone_input:phone,email_input:email.value.trim(),language_input:lang,choice:service.value,period:period.value,accepted:accept.checked}
  const destination='https://wa.me/212711264151?text='+encodeURIComponent(message(phone))
  result.querySelector('a').href=destination
  go.disabled=true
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
  go.disabled=false
  go.removeAttribute('aria-busy')
  result.hidden=false
  body.hidden=true
  result.querySelector('p').focus()
  if(saved)location.assign(destination)
 }
})()
