const labels={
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
export function booking({t,l,services,arrow,wa,tel}){
 const c={...t,...Object.fromEntries(Object.entries(labels).map(([name,values])=>[name,values[['fr','ar','en','es'].indexOf(l)]]))}
 const options=(list,key)=>list.map(k=>`<button class="option" type="button" data-${key}="${k}">${c[k]}${arrow}</button>`).join('')
 return `<form id="booking" method="post" data-saved="${c.saved}" data-not-saved="${c.notSaved}" data-greeting="${t.request}" data-phone="${t.phone}">
 <div class="progress"><button type="button" class="back" aria-label="${t.prev}">${arrow}</button><span dir="ltr">01 / 03</span></div>
 <fieldset><legend tabindex="-1">${c.choice}</legend>${options([...services,'advice'],'choice')}</fieldset>
 <fieldset hidden><legend tabindex="-1">${c.time}</legend>${options(['morning','afternoon','evening','flexible'],'period')}</fieldset>
 <fieldset hidden><legend tabindex="-1">${c.number}</legend>
 <p class="recap"></p>
 <label>${c.hint}<input type="tel" dir="ltr" required autocomplete="tel" name="number" minlength="8" maxlength="32" placeholder="+212 6 …"></label>
 <label>${t.email} (${c.optional})<input type="email" dir="ltr" name="email" autocomplete="email" maxlength="254" placeholder="name@example.com"></label>
 <input hidden name="company" autocomplete="off" tabindex="-1">
 <label class="check"><input name="accept" type="checkbox" required>${c.agree}</label>
 <details class="privacy"><summary>${t.privacy}</summary><p>${t.policy} ${tel}.</p></details>
 <p class="hint">${c.note}</p><button class="pill" type="submit">${wa}${c.go}</button></fieldset>
 <div class="result" hidden><h3>${c.review}</h3><p role="status"></p><a class="pill">${wa}${c.go}</a></div>
 </form>`
}
