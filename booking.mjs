const labels={
 women:["Réservé aux femmes", "للنساء فقط", "Women only", "Solo para mujeres"],all:['Femmes et hommes','للنساء والرجال','Women and men','Mujeres y hombres'],
 date:['Jour souhaité','اليوم المفضل','Preferred day','Día preferido'],
 later:['Horaire souhaité','الوقت المفضل','Preferred time','Hora preferida'],
 sending:['Enregistrement…','جارٍ الحفظ…','Saving…','Guardando…'],
 invalidPhone:['Indiquez un numéro valide, par exemple 06 12 34 56 78 ou +33…','أدخلوا رقماً مغربياً صحيحاً أو رقماً دولياً مع رمز البلد.','Enter a Moroccan number or include your country code, e.g. +44…','Introduce un número marroquí o incluye el prefijo internacional, por ejemplo +34…'],
 advice:['Je souhaite un conseil','أحتاج إلى نصيحة','Help me choose','Necesito orientación'],
 morning:['Le matin','صباحاً','Morning','Por la mañana'],
 afternoon:['L’après-midi','بعد الظهر','Afternoon','Por la tarde'],
 evening:['En soirée','مساءً','Evening','Al final del día'],
 number:['Votre numéro WhatsApp','رقم واتساب الخاص بكم','Your WhatsApp number','Tu número de WhatsApp'],
 optional:['facultatif','اختياري','optional','opcional'],
 go:['Continuer sur WhatsApp','المتابعة عبر واتساب','Continue to WhatsApp','Continuar en WhatsApp'],
 agree:['J’accepte que Balance Therapy enregistre mes choix et mes coordonnées pour répondre à cette demande sur WhatsApp.','أوافق على حفظ اختياراتي وبيانات التواصل الخاصة بي لدى بالانس ثيرابي للرد على طلبي عبر واتساب.','I agree that Balance Therapy can save my choices and contact details to respond to this request on WhatsApp.','Acepto que Balance Therapy guarde mis preferencias y datos de contacto para responder por WhatsApp.'],
 saved:['Demande enregistrée. Envoyez le message dans WhatsApp pour convenir de l’heure.','تم حفظ طلبكم. أرسلوا الرسالة عبر واتساب للاتفاق على الموعد.','Request saved. Send the message on WhatsApp to arrange a time.','Solicitud guardada. Envía el mensaje por WhatsApp para concretar la hora.'],
 notSaved:['Enregistrement impossible. Envoyez directement votre demande sur WhatsApp.','تعذر حفظ الطلب. أرسلوه مباشرة عبر واتساب.','Unable to save. Send your request directly on WhatsApp.','No se pudo guardar. Envía la solicitud directamente por WhatsApp.'],
 title:['Demande de rendez-vous','طلب موعد','Request an appointment','Solicitud de cita'],
 intro:['Envoyez votre demande sur WhatsApp. Le studio vous confirmera la date et l’heure.','أرسلوا الطلب عبر واتساب ليؤكد المركز تاريخ الموعد وساعته.','Send your request on WhatsApp. The studio will confirm the date and time.','Envía tu solicitud por WhatsApp. El centro confirmará la fecha y la hora.'],
 service:['Prestation','نوع الجلسة','Treatment','Tratamiento'],
 choose:['Sélectionner un soin','اختاروا الجلسة','Select a treatment','Elegir tratamiento'],
 flexible:['Selon disponibilité','حسب التوفر','Any available time','Según disponibilidad'],
 preview:['Aperçu du message WhatsApp','معاينة رسالة واتساب','Preview WhatsApp message','Vista previa del mensaje'],
 edit:['Modifier la demande','تعديل الطلب','Edit request','Editar solicitud'],
 clear:['Effacer la date','مسح التاريخ','Clear date','Borrar fecha'],
}
export function booking({t,l,services,wa,tel,watch}){
 const c=Object.fromEntries(Object.entries(labels).map(([key,v])=>[key,v[['fr','ar','en','es'].indexOf(l)]]))
 return `<form id="booking" data-all="${c.all}" data-women="${c.women}" method="post" data-invalid="${c.invalidPhone}" data-saved="${c.saved}" data-not-saved="${c.notSaved}">
 <div class="eyebrow">Balance Therapy · Marrakech</div>
 <h1>${c.title}</h1>
 <div class="request-body">
 <p class="lead">${c.intro}</p>
 <label for="treatment">${c.service}</label>
 <select id="treatment" name="service" required>
 <option value="" disabled selected>${c.choose}</option>
 ${services.map(k=>`<option value="${k}">${t[k]}</option>`).join('')}
 <option value="advice">${c.advice}</option></select>
 <div class="selection" hidden><span></span>${services.map(k=>watch(k,'clip')).join('')}</div>
 <div class="fields">
 <div><label for="visit-day">${c.date} <small>(${c.optional})</small></label>
 <input id="visit-day" name="day" type="date"><button class="clear-day" type="button" hidden>${c.clear}</button></div>
 <div><label for="visit-period">${c.later}</label>
 <select id="visit-period" name="period">${['flexible','morning','afternoon','evening'].map((k,i)=>`<option value="${k}">${c[k]}${['',' · 09–12',' · 12–17',' · 17–20'][i]}</option>`).join('')}</select></div>
 <div><label for="visit-phone">${c.number}</label><input id="visit-phone" type="tel" name="number" required dir="ltr" autocomplete="tel" maxlength="32" placeholder="+212 6 12 34 56 78"></div>
 <div><label for="visit-email">${t.email} <small>(${c.optional})</small></label><input id="visit-email" type="email" name="email" autocomplete="email" dir="ltr" maxlength="254" placeholder="name@example.com"></div>
 </div>
 <input hidden name="company" autocomplete="off" tabindex="-1">
 <details class="draft" hidden><summary>${c.preview}</summary><p></p></details>
 <label class="check"><input name="accept" type="checkbox" required>${c.agree}</label>
 <details class="privacy"><summary>${t.privacy}</summary><p>${t.policy} ${tel}.</p></details>
 <button class="pill" type="submit" data-saving="${c.sending}">${wa}${c.go}</button>
 </div>
 <div class="result" hidden><p role="status" tabindex="-1"></p><a class="pill">${wa}${c.go}</a><button class="edit" type="button">${c.edit}</button></div>
 </form>`
}
