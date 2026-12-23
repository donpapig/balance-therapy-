const $=q=>document.querySelector(q)
const base='https://qjmctfhtnllgreuarxfh.supabase.co'
const apikey='sb_publishable_0bL5t736sQGm9-E_Wov8Qw_9JNXrOTP'
const stages={new:'Nouvelles',contacted:'Contactées',booked:'Réservées',closed:'Clôturées'}
const services={massage:'Massage bien-être',madero:'Madérothérapie',lymphatic:'Massage lymphatique',therapeutic:'Massage thérapeutique',hijama:'Hijama',lift:'Lifting colombien',heat:'Chaleur thérapeutique',abdominal:'Massage abdominal',advice:'Conseil'}
const times={morning:'Matin',afternoon:'Après-midi',evening:'Soir',flexible:'Horaire libre'}
const replies={fr:'Bonjour, Balance Therapy Marrakech a bien reçu votre demande. Quel jour vous conviendrait pour votre séance ?',en:'Hello from Balance Therapy Marrakech. We received your request. Which day would work best for your session?',ar:'مرحباً من بالانس ثيرابي مراكش، توصلنا بطلبكم. ما اليوم المناسب لكم للجلسة؟',es:'Hola, somos Balance Therapy Marrakech. Hemos recibido tu solicitud. ¿Qué día te vendría bien para la sesión?'}
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Africa/Casablanca'}).format(new Date())
let token='',demo=false,rows=[],expiry
async function post(path,data){
 const res=await fetch(base+path,{method:'POST',cache:'no-store',signal:AbortSignal.timeout(12000),
 headers:{apikey,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify(data)})
 if(!res.ok)throw Error('Rejected')
 if(res.status!==204)return res.json()
}
const rpc=data=>post('/rest/v1/rpc/balance_therapy_crm',data)
function populate(el){for(const [id,label] of Object.entries(stages))el.add(new Option(label,id))}
populate($('#filter'))
function render(){
 const list=$('#records')
 list.replaceChildren();$('#stats').replaceChildren()
 for(const [id,label] of Object.entries(stages)){
  const stat=document.createElement('span')
  stat.textContent=rows.filter(r=>r.stage===id).length+' · '+label
  $('#stats').append(stat)
 }
 const term=$('#query').value.trim().toLowerCase()
 for(const r of rows){
  if($('#filter').value&&$('#filter').value!==r.stage)continue
  if($('#due').checked&&(!r.follow_up||r.follow_up>today()||r.stage==='closed'))continue
  const service=services[r.service]||'Prise de contact'
  if(![r.phone,r.email,service].join(' ').toLowerCase().includes(term))continue
  const card=$('#card').content.cloneNode(true)
  const find=q=>card.querySelector(q)
  find('strong').textContent=r.phone||r.email
  find('.stamp').textContent=new Date(r.consented_at).toLocaleDateString('fr-FR',{timeZone:'Africa/Casablanca'})
  find('.stage').textContent=stages[r.stage];find('.stage').dataset.stage=r.stage
  find('.treatment').textContent=service
  find('.info p').textContent=[r.email,r.phone,r.preferred_date ? "Date souhaitée · "+r.preferred_date : "",times[r.preferred_time],r.locale.toUpperCase(),r.follow_up?'Relance · '+r.follow_up:''].filter(Boolean).join('\n')
  function action(label,url){
   const a=document.createElement('a');a.textContent=label
   a.href=url;a.rel='noreferrer';a.target='_blank'
   find('.actions').append(a)
  }
  if(!demo){
   if(r.phone){
    action('Appeler','tel:'+r.phone)
    const phone=r.phone.replace(/^0(?=[567]\d{8}$)/,'212').replace(/\D/g,'')
    action('Répondre sur WhatsApp','https://wa.me/'+phone+'?text='+encodeURIComponent(replies[r.locale]))
   }
   if(r.email)action('E-mail','mailto:'+encodeURIComponent(r.email).replace('%40','@'))
  }
  const f=find('form')
  populate(f.elements.stage)
  f.elements.stage.value=r.stage;f.elements.follow.value=r.follow_up||'';f.elements.memo.value=r.reminder||''
  f.onsubmit=async e=>{
   e.preventDefault()
   const change={stage:f.elements.stage.value,follow_up:f.elements.follow.value||null,reminder:f.elements.memo.value}
   f.querySelector('button').disabled=true
   try{
    if(demo)Object.assign(r,change)
    else rows=await rpc({action:'save',entry:r.id,next_stage:change.stage,followup:change.follow_up,memo:change.reminder,expected:r.revision})
    $('#message').textContent=demo?'Démo mise à jour.':'Demande mise à jour.'
    render()
   }catch{f.querySelector('button').disabled=false;f.querySelector('p').textContent='Modification non enregistrée. Actualisez la liste puis réessayez.'}
  }
  list.append(card)
 }
 if(!list.childElementCount)list.textContent='Aucune demande pour cette sélection.'
}
function show(){
 $('#sample').hidden=!demo;$('#refresh').hidden=demo
 $('#dashboard').hidden=$('#logout').hidden=false;$('#access').hidden=true
 render()
}
$('#demo').onclick=()=>{
 demo=true
 rows=['new','contacted','booked','closed'].map((stage,i)=>({id:i,email:'demo'+(i+1)+'@example.com',phone:null,locale:['fr','ar','es','en'][i],stage,service:Object.keys(services)[i],preferred_time:Object.keys(times)[i],consented_at:new Date(Date.now()-86400000*i),follow_up:i===1?today():null}))
 show()
}
$('#login').onsubmit=async e=>{
 e.preventDefault()
 const f=e.currentTarget
 f.querySelector('button').disabled=$('#demo').disabled=true
 try{
  const session=await post('/auth/v1/token?grant_type=password',{email:f.elements.email.value.trim(),password:f.elements.password.value})
  token=session.access_token
  rows=await rpc({action:'list'})
  expiry=setTimeout(()=>location.reload(),Math.min(1800000,session.expires_in*1000))
  show()
 }catch{token='';f.querySelector('p').textContent='Connexion impossible. Vérifiez vos identifiants et votre accès au studio.'}
 finally{f.elements.password.value='';f.querySelector('button').disabled=$('#demo').disabled=false}
}
$('#logout').onclick=async()=>{
 clearTimeout(expiry)
 $('#dashboard').hidden=true;$('#records').replaceChildren();rows=[]
 if(token)try{await post('/auth/v1/logout?scope=local',{})}catch{}
 location.reload()
}
$('#refresh').onclick=async()=>{
 try{rows=await rpc({action:'list'});$('#message').textContent='';render()}
 catch{location.reload()}
}
for(const el of document.querySelectorAll('.tools>*:is(input,select),#due'))el.oninput=render
addEventListener('pagehide',()=>{$('#dashboard').hidden=true;$('#records').replaceChildren();rows=[];token=''})
addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
