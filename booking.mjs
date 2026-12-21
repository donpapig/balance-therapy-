const labels={
 treatment:['Soin','الجلسة','Treatment','Tratamiento'],when:['Date & heure','الموعد','Date & time','Fecha y hora'],
 details:['Coordonnées','التواصل','Details','Contacto'],
 women:['Femmes','للنساء','Women','Mujeres'],all:['Femmes et hommes','للنساء والرجال','Women and men','Mujeres y hombres'],
 guide:['Aidez-moi à choisir','ساعدوني في الاختيار','Help me choose','Ayúdame a elegir'],
 unsure:['Avec la praticienne','مع الأخصائية','Ask the practitioner','Con la terapeuta'],
 help:['Choisissez un soin ou demandez conseil à votre praticienne.','اختاروا جلسة أو اطلبوا نصيحة الأخصائية.','Choose a treatment or ask your practitioner for guidance.','Elige un tratamiento o pide consejo a la terapeuta.'],
 date:['Jour souhaité','اليوم المفضل','Preferred day','Día preferido'],
 custom:['Autre date','تاريخ آخر','Other date','Otra fecha'],
 noDate:['Date flexible','أي يوم','Any day','Cualquier día'],
 later:['Horaire souhaité','الوقت المفضل','Preferred time','Hora preferida'],
 any:['Flexible','أي وقت','Flexible','Flexible'],
 confirm:['Le studio vous confirmera la disponibilité sur WhatsApp.','سيؤكد المركز التوفر عبر واتساب.','The studio will confirm availability on WhatsApp.','El centro confirmará la disponibilidad por WhatsApp.'],
 recap:['Vérifiez votre demande','راجعوا طلبكم','Review your request','Revisa tu solicitud'],
 sending:['Enregistrement…','جارٍ الحفظ…','Saving…','Guardando…'],
 invalidPhone:['Indiquez un numéro valide, par exemple 06 12 34 56 78 ou +33…','أدخلوا رقماً مغربياً صحيحاً أو رقماً دولياً مع رمز البلد.','Enter a Moroccan number or include your country code, e.g. +44…','Introduce un número marroquí o incluye el prefijo internacional, por ejemplo +34…'],
 choice:['Quel soin vous intéresse ?','ما الجلسة التي تهمّكم؟','Which treatment interests you?','¿Qué tratamiento te interesa?'],
 advice:['Je souhaite un conseil','أحتاج إلى نصيحة','Help me choose','Necesito orientación'],
 time:['Quand êtes-vous disponible ?','ما الوقت المناسب لكم؟','When are you available?','¿Cuándo te viene bien?'],
 morning:['Le matin','صباحاً','Morning','Por la mañana'],
 afternoon:['L’après-midi','بعد الظهر','Afternoon','Por la tarde'],
 evening:['En soirée','مساءً','Evening','Al final del día'],
 flexible:['Peu importe','أي وقت','Any time','Cualquier hora'],
 number:['Votre numéro WhatsApp','رقم واتساب الخاص بكم','Your WhatsApp number','Tu número de WhatsApp'],
 hint:['Numéro marocain ou international avec indicatif.','رقم مغربي أو دولي مع رمز البلد.','Moroccan number or international number with country code.','Número marroquí o internacional con prefijo de país.'],
 optional:['facultatif','اختياري','optional','opcional'],
 review:['Votre demande','طلبكم','Your request','Tu solicitud'],
 go:['Continuer sur WhatsApp','المتابعة عبر واتساب','Continue to WhatsApp','Continuar en WhatsApp'],
 note:['Votre demande sera enregistrée. Appuyez ensuite sur Envoyer dans WhatsApp. Le studio confirmera le créneau.','سيتم حفظ طلبكم. اضغطوا بعدها على إرسال في واتساب، وانتظروا تأكيد الموعد من المركز.','We’ll save your request. Tap Send in WhatsApp, then wait for the studio to confirm a time.','Guardaremos tu solicitud. Pulsa Enviar en WhatsApp y espera a que el centro confirme la hora.'],
 agree:['J’accepte que Balance Therapy enregistre mes choix et mes coordonnées pour répondre à cette demande sur WhatsApp.','أوافق على حفظ اختياراتي وبيانات التواصل الخاصة بي لدى بالانس ثيرابي للرد على طلبي عبر واتساب.','I agree that Balance Therapy can save my choices and contact details to respond to this request on WhatsApp.','Acepto que Balance Therapy guarde mis preferencias y datos de contacto para responder por WhatsApp.'],
 saved:['Demande enregistrée. Envoyez le message dans WhatsApp pour convenir de l’heure.','تم حفظ طلبكم. أرسلوا الرسالة عبر واتساب للاتفاق على الموعد.','Request saved. Send the message on WhatsApp to arrange a time.','Solicitud guardada. Envía el mensaje por WhatsApp para concretar la hora.'],
 notSaved:['Enregistrement impossible. Envoyez directement votre demande sur WhatsApp.','تعذر حفظ الطلب. أرسلوه مباشرة عبر واتساب.','Unable to save. Send your request directly on WhatsApp.','No se pudo guardar. Envía la solicitud directamente por WhatsApp.'],
}
export function booking({t,l,services,arrow,wa,tel,watch}){
 const c={...t,...Object.fromEntries(Object.entries(labels).map(([name,values])=>[name,values[['fr','ar','en','es'].indexOf(l)]]))}
 const drawings={
 massage:'M5 31h25c11 0 10 9 1 9H14c-10 0-12-9-2-9m-1-5c-6 0-6-8 1-9l16-2c8-1 10 7 2 9zM23 11C21 5 28 3 39 4c-1 8-7 11-16 7Zm0 0 10-4',
 hijama:'M3 39h39M7 34q-1-14 6-15v-6h6v6q7 1 6 15Zm17-17q1-5 5-6V5h6v6q7 1 6 19H30M12 29q0-4 2-5M32 16q-3 2-3 6',
 lift:'M9 3c11 13-9 21 1 38M35 3c-11 13 9 21-1 38M14 30c3 0 5 2 8 6 3-4 5-6 8-6M15 23l7-6 7 6m-14 5 7-6 7 6',
 heat:'M2 30h40M6 36h32M10 41h24M10 24c7-8-7-10 0-19m12 19c7-8-7-11 0-21m12 21c7-8-7-10 0-19',
 abdominal:'M11 4c4 12-9 20-3 36M33 4c-4 12 9 20 3 36M22 24c7-8-8-10-8-1-1 12 18 13 18-1 0-12-13-14-19-7',
 advice:'M39 20c0 10-8 16-18 16l-13 5 3-9C-2 20 7 5 22 5c9 0 17 6 17 15ZM17 16a5 5 0 1 1 8 4c-2 1-3 2-3 4m0 4v1',
 morning:'M3 32h38M8 38h28M11 28a11 11 0 0 1 22 0M22 11V5M6 13l4 4m28-4-4 4',
 afternoon:'M32 22a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM22 2v5m0 30v5M2 22h5m30 0h5M8 8l4 4m20 20 4 4M8 36l4-4M32 12l4-4',
 evening:'M39 27A18 18 0 1 1 18 4a17 17 0 0 0 21 23ZM33 5v12m-6-6h12',
 flexible:'M23 40a18 18 0 1 1 0-36 18 18 0 1 1 0 36ZM22 10v13l9 4'}
 const art=k=>`<svg viewBox="0 0 44 44" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${drawings[k]}"/></svg>`
 const option=(key,k,title,caption)=>`<button class="pick" type="button" data-${key}="${k}" data-label="${title}" aria-pressed="false">${art(k)}<span>${title}<small>${caption}</small></span></button>`
 const periods=['morning','afternoon','evening','flexible']
 return `<form id="booking" method="post" data-invalid="${c.invalidPhone}" data-saved="${c.saved}" data-not-saved="${c.notSaved}" data-greeting="${t.request}" data-phone="${t.phone}">
 <div class="journey">${[c.treatment,c.when,c.details].map((name,i)=>`<button type="button" data-step="${i}"><b>${i+1}</b>${name}</button>`).join('')}</div>
 <fieldset><legend tabindex="-1">${c.choice}</legend><p class="sub">${c.help}</p>
 <div class="choices">${[...services,'advice'].map(k=>`<div class="treatment-pick">${option('choice',k,k==='advice'?c.guide:t[k],k==='advice'?c.unsure:['hijama','heat'].includes(k)?c.all:c.women)}${watch(k,'clip')}</div>`).join('')}</div></fieldset>
 <fieldset hidden><legend tabindex="-1">${c.time}</legend><p class="sub">${c.confirm}</p>
 <div class="dateline"><strong>${c.date}</strong><button class="reset-date" type="button">${c.noDate}</button></div>
 <div class="dates"></div>
 <label class="custom-date"><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4m8-4v4M8 15h2m4 0h2"/></svg>${c.custom}<input type="date" name="day" aria-label="${c.custom}"></label>
 <strong>${c.later}</strong>
 <div class="choices periods">${periods.map((k,i)=>option('period',k,c[k],['09:00 – 12:00','12:00 – 17:00','17:00 – 20:00',c.any][i])).join('')}</div></fieldset>
 <fieldset hidden><legend tabindex="-1">${c.recap}</legend>
 <div class="recap"></div>
 <label>${c.number}<input type="tel" dir="ltr" required autocomplete="tel" name="number" minlength="8" maxlength="32" placeholder="+212 6 …"></label>
  <label>${t.email} (${c.optional})<input type="email" dir="ltr" name="email" autocomplete="email" maxlength="254" placeholder="name@example.com"></label>
 <input hidden name="company" autocomplete="off" tabindex="-1">
 <label class="check"><input name="accept" type="checkbox" required>${c.agree}</label>
 <details class="privacy"><summary>${t.privacy}</summary><p>${t.policy} ${tel}.</p></details>
 <p class="hint">${c.note}</p><button class="pill" type="submit" data-saving="${c.sending}">${wa}${c.go}</button></fieldset>
 <div class="wizard-nav"><button type="button" class="back">${arrow}${t.prev}</button><button type="button" class="pill forward">${t.next}${arrow}</button></div>
 <div class="result" hidden><h3>${c.review}</h3><p role="status"></p><a class="pill">${wa}${c.go}</a></div>
 </form>`
}
