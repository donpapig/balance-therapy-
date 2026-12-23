import {booking} from './booking.mjs'
import {copy,langs} from './copy.mjs'
import {readFileSync,writeFileSync,cpSync,mkdirSync} from 'node:fs'
const origin=(process.env.SITE_URL|| (process.env.VERCEL_PROJECT_PRODUCTION_URL?'https://'+process.env.VERCEL_PROJECT_PRODUCTION_URL:'http://localhost:3000')).replace(/\/$/,'')
const live=process.env.VERCEL_ENV==='production'||process.env.INDEX_SITE==='yes'
const path=l=>l==='fr'?'/':'/'+l+'/'
const locale={fr:'fr_MA',ar:'ar_MA',en:'en_GB',es:'es_ES'}
const instagram='https://www.instagram.com/hijama_massage_marrakech/'
const trip='https://www.tripadvisor.com/Attraction_Review-g293734-d34307295-Reviews-Balance_Therapy_Marrakech-Marrakech_Marrakech_Safi.html'
const map='https://www.google.com/maps/place/Balance+therapy/@31.6335906,-8.0098431,17z/data=!4m6!3m5!1s0xdafef31d01c1def:0xb9e020edad2d59a6!8m2!3d31.6335906!4d-8.0098431!16s%2Fg%2F11n9s1cn55'
const tel='<a dir="ltr" href="tel:+212711264151">+212 711 26 41 51</a>'
const mark=readFileSync('assets/mark.svg','utf8').replace('#fff8e9','currentColor').replace('<svg ','<svg class="mark" aria-hidden="true" ')
const icon=body=>`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.45">${body}</svg>`
const arrow=icon('<path d="M3 12h18m-7-7 7 7-7 7"/>')
const up=icon('<path d="M5 19 19 5M6 5h13v13"/>')
const wa=icon('<path d="M3.5 17a10 10 0 1 1 3.7 3.7L2 22z"/><path fill="currentColor" stroke="none" d="M8.1 6.7q1-.5 1.4.2l1.2 2.7c.2.6-.9 1.3-1.1 1.7.4 1.1 2.2 2.9 3.6 3.3l1.3-1.4c.3-.3 2.7.9 3.1 1.3.5.4-.3 3.2-2.7 3.1-3.7-.1-8.7-5.1-8.4-8.7.1-.9.7-1.8 1.6-2.2"/>')
const cross=icon('<path d="M5 5l14 14M19 5 5 19"/>')
const star=icon('<path d="M12 0Q12 12 24 12Q12 12 12 24Q12 12 0 12Q12 12 12 0" fill="currentColor" stroke="none"/>')
const ig=icon('<rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="12" cy="12" r="4.6"/><circle cx="18" cy="6" r=".6"/>')
const servicePhotos={
 massage:'massage.jpg',madero:'madero.jpg',lymphatic:'lymphatic.jpg',therapeutic:'therapeutic.jpg',
 abdominal:'ta.webp',hijama:'hijama.jpg',lift:'5-0.webp',heat:'warm-towels.jpg'
}
const services=Object.keys(servicePhotos)
const reels={
 hijama:{code:'DfSlqThDTRd',file:'hijama.mp4',cover:'moon.webp',duration:'0:54'},
 lift:{code:'Dfu6UKlm0Y_',file:'lifting.mp4',cover:servicePhotos.lift,duration:'0:44'},
 abdominal:{code:'DfK3Py_FLnm',file:'abdominal.mp4',cover:'red-dress.jpg',duration:'1:05'}
}
const posts=[['cups','Dg8NdEpnAIS',1,6],['lift'],['treatments','Dgx27qtFGo_',3,1],['chin','DhJFmlSjiwF',0,4],['hijama','Dgx2tp2FDO5',4,1],['location','Dgx3gRIFEhb',2,1]]
mkdirSync('dist',{recursive:true})
cpSync('assets','dist/assets',{recursive:true})
for(const f of ['style.css','pages.css','crm.css'])cpSync(f,'dist/'+f)

cpSync('client/website.js','dist/app.js')
cpSync('client/booking.js','dist/booking.js')
cpSync('booking.css','dist/booking.css')
cpSync('client/motion.js','dist/motion.js')
cpSync('client/crm.js','dist/crm.js')
import {pageCopy} from './pages.mjs'
const pages=['home','about','treatments','gallery','faq','contact']
const route=(l,p)=>path(l)+(p==='home'?'':p+'/')
const alternates=p=>[...langs,'x-default'].map(lang=>({lang,url:origin+route(lang==='x-default'?'fr':lang,p)}))
const sitemap=[]
for(const l of langs) for(const page of pages){
 const t={...copy(l),...pageCopy(l)},url=origin+route(l,page),variants=alternates(page)
 const link=p=>route(l,p)
 const home=page==='home'
 const title=home?t.title:(page==='contact'?t.book:t[page])+' | Balance Therapy Marrakech'
 const description=({home:t.description,about:t.meet,treatments:t.description,gallery:t.galleryDesc,faq:t.faqDesc,contact:t.contactDesc})[page]
 const nav=pages.map(p=>`<a href="${link(p)}" ${p===page?'aria-current="page"':''}>${p==='gallery'?t.shortGallery:t[p]}</a>`).join('')
 const whatsapp=service=>'https://wa.me/212711264151?text='+encodeURIComponent(t.request+(service?' ('+service+')':''))
 const structured={"@context":"https://schema.org","@type":"HealthAndBeautyBusiness","@id":origin+"/#studio",name:"Balance Therapy Marrakech",url:origin+path(l),description:t.description,telephone:"+212711264151",image:origin+"/assets/moon.webp",sameAs:[instagram,trip],hasMap:map,address:{"@type":"PostalAddress",streetAddress:"Résidence Elite, Guéliz",addressLocality:"Marrakech",addressCountry:"MA",postalCode:"40000"},geo:{"@type":"GeoCoordinates",latitude:31.6335906,longitude:-8.0098431},openingHours:["Mo,Tu,We,Fr,Sa,Su 09:00-20:30","Th 09:00-20:00"],hasOfferCatalog:{"@type":"OfferCatalog",name:t.treatments,itemListElement:services.map(k=>({"@type":"Offer",itemOffered:{"@type":"Service",name:t[k]}}))}}
 const close=`<button class="round close" aria-label="${t.close}">${cross}</button>`
 const arrows=`<button class="round prev" aria-label="${t.prev}">${arrow}</button><button class="round next" aria-label="${t.next}">${arrow}</button>`
 const languages=langs.map(c=>`<a href="${route(c,page)}" lang="${c}" hreflang="${c}" ${l===c?'aria-current="page"':''}>${copy(c).lang}</a>`).join('')
 const cta=`<a class="pill book" href="${link("contact")}${page==="contact"?"#booking":""}">${t.book} ${up}</a>`

 const questions=Array.from({length:8},(_,i)=>({q:t['q'+(i+1)],a:t['a'+(i+1)]}))
 const schema=[structured,{'@context':'https://schema.org','@type':page==='faq'?'FAQPage':page==='contact'?'ContactPage':page==='about'?'AboutPage':'WebPage',name:title,url,inLanguage:l,description,...(page==='faq'?{mainEntity:questions.map(({q,a})=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))}:{})}]
 const watch=(k,mode='standard')=>{
  const reel=reels[k]
  if(!reel)return ''
  const title=t.watch+' · '+t[k]
  return `<button type="button" class="watch ${mode}" aria-label="${title}" aria-haspopup="dialog" data-code="${reel.code}" data-count="1" data-treatment="${k}" data-video="/assets/${reel.file}" data-poster="/assets/${reel.cover}"><span class="round">${icon('<path d="M8 5v14l11-7z" fill="currentColor"/>')}</span>${mode==='film'?`<img width="44" height="58" loading="lazy" alt="" src="/assets/${reel.cover}">${t[k]}`:t.watch}${mode==='standard'?'':`<bdi>${reel.duration}</bdi>`}</button>`
 }
 const head=`<header>
<div class="leftnav"><button class="menu" aria-haspopup="dialog" aria-controls="navigation"><span></span>${t.menu}</button><a href="${link('treatments')}">${t.treatments}</a>${home?`<a href="#studio">${t.location}</a>`:''}<a href="${link('faq')}">${l==='ar'?t.faq:'FAQ'}</a></div>
<a href="${path(l)}" class="emblem" aria-label="Balance Therapy">${mark}</a>
<div class="utilities"><details id="language"><summary dir="ltr">${l.toUpperCase()} ${icon('<path d="m5 9 7 7 7-7"/>')}</summary><div>${languages}</div></details>
<a class="whatsapp pill" dir="ltr" href="${whatsapp()}" aria-label="WhatsApp">${wa}<span>WhatsApp</span></a></div>
</header>
`
 const hero=`<section class="hero" id="home">
 <div class="backdrop" aria-hidden="true"><div class="cups"></div><div class="glow"></div><div class="portrait"><div class="still"><img src="/assets/moon.webp" alt="" fetchpriority="high"></div></div></div>
 ${head}
 <div class="center">
<div class="eyebrow city">${t.city}</div>
<h1 dir="ltr">Balance <i>Therapy</i></h1>
<p>${t.tag}</p>
${cta}
</div>

 <div class="controls" dir="ltr"><div class="social"><a href="${instagram}">${ig}<span>Instagram</span>${up}</a><button class="toggle" aria-label="${t.pause}" data-play="${t.play}" data-pause="${t.pause}"><span></span></button></div>
 <a href="#intro" class="explore">${t.scroll}${arrow}</a>${watch("hijama")}</div></section>`
 const sectionTitle=`<div class="intro"><div class="eyebrow">${star} Balance Therapy</div><h1>${t[page]}</h1></div>`
 const callout=(target,label)=>`<a class="textlink" href="${link(target)}">${label} ${up}</a>`
 const about=`<section class="bio block" id="intro"><div class="arch"><img loading="lazy" src="/assets/${reels.lift.cover}" alt="${t.lift}">${watch("lift")}</div><div>
 ${home?`<div class="eyebrow">${star} Balance Therapy</div><h2>${t.about}</h2>`:sectionTitle}
 <p>${t.meet}</p>${home?callout('about',t.first):`<h3>${t.first}</h3><p>${t.before}</p><p>${t.during}</p>${callout('treatments',t.discover)}`}</div></section>`
 const treatments=`<section class="services block" id="treatments"><div class="arch"><img id="service-preview" alt="${t.massage}" src="/assets/${servicePhotos.massage}"></div>
<div class="list"><div class="eyebrow">${star}${t.care}</div><h2>${t.treatments}</h2><p>${t.massageNote}</p>
${services.map((k,i)=>`<details id="${k}" name="services" ${i===0?'open':''}><summary><small>0${i+1}</small>${t[k]}<span>+</span></summary><img class="treatment-photo" loading="lazy" src="/assets/${servicePhotos[k]}" alt="${t[k]}"><p>${['madero','lymphatic','therapeutic'].includes(k)?t.womenOnly+' · ':''}${t[k+'Text']}</p><div class="actions">${watch(k,"clip")}<a class="textlink" href="${link("contact")}?service=${k}#booking">${t.book}${up}</a></div></details>`).join('')}</div></section>
`.replace('<h2>','<h1>').replace('</h2>','</h1>')
 const gallery=`<section class="gallery block" id="gallery"><div class="eyebrow">${star}${t.photos}</div><div class="row"><h2>Instagram</h2><a class="textlink" href="${instagram}">${ig} @hijama_massage_marrakech ${up}</a></div>
<div class="grid">${posts.map(([key,code,n,count])=>key==='lift'?
 `<div class="gallery-video"><img loading="lazy" src="/assets/${reels.lift.cover}" alt="${t.lift}">${watch('lift','tile')}</div>`:
 `<button class="post" data-code="${code}" data-id="${n}" data-count="${count}"><img src="/assets/${n}-0.webp" alt="${t[key]}" loading="lazy">${count>1?'<b>'+icon('<rect x="3" y="6" width="15" height="15" rx="3"/><path d="M7 3h11q3 0 3 3v11"/>')+'</b>':''}</button>`).join('')}</div></section>
`
 const contact=`<section class="reservation"><aside><div>${mark}<span dir="ltr">Balance <i>Therapy</i></span><small>${t.address}</small></div></aside>${booking({t,l,services,wa,tel,watch})}</section><section class="contact block" id="contact">
<div class="place"><div class="eyebrow">${star}${t.location}</div><h2>${t.city}</h2><p>${t.address}<br>${tel}</p><p>${t.hours} &nbsp; <bdi>09:00 – 20:30</bdi><br>${t.thursday} &nbsp; <bdi>09:00 – 20:00</bdi></p><a href="${map}" class="textlink">${t.map} ${up}</a>${cta}</div>
<div class="booking-column"><details class="callback"><summary>${t.info} &nbsp; +</summary>
<form id="callback" method="post" data-ok="${t.ok}" data-fail="${t.fail}" data-invalid="${t.invalid}">
<h3>${t.info}</h3><p>${t.ask}</p>
<label>${t.email}<input name="email" type="email" autocomplete="email" dir="ltr" maxlength="254" placeholder="name@example.com"></label>
<label>${t.phone}<input name="phone" type="tel" autocomplete="tel" dir="ltr" maxlength="32" placeholder="+212 …"></label>
<input tabindex="-1" name="company" autocomplete="off" hidden>
<label class="check"><input name="accept" type="checkbox" required>${t.consent}</label>
<details class="privacy"><summary>${t.privacy}</summary><p>${t.policy} ${tel}.</p></details>
<button class="pill" type="submit">${t.send}${arrow}</button><div role="status"></div></form></details></div>
</section>`
 const faq=`<section class="questions block"><div>${home?`<div class="eyebrow">${star} FAQ</div><h2>${t.faq}</h2>`:sectionTitle}<p>${t.faqDesc}</p>${home?callout('faq',t.more):cta}</div>
 <div class="list">${questions.slice(0,home?3:8).map(({q,a},i)=>`<details name="faq" ${!home&&!i?'open':''}><summary>${q}<span>+</span></summary><p>${a}</p></details>`).join('')}</div></section>`
 const overview=`<section class="overview block"><div class="eyebrow">${star}${t.care}</div><h2>${t.treatments}</h2><p>${t.massageNote}</p>
 <div class="service-links">${services.map(k=>`<a href="${link('treatments')}#${k}"><img class="service-thumb" loading="lazy" src="/assets/${servicePhotos[k]}" alt=""><span>${t[k]}</span>${up}</a>`).join('')}</div>${callout('treatments',t.discover)}</section>`
 const inside=`<div class="interior">${head}</div><nav class="page-nav">${nav}</nav>`
 const feature=`<section class="feature block"><div>${sectionTitle}<p>${t.galleryDesc}</p><div class="films">${Object.keys(reels).map(k=>watch(k,'film')).join('')}</div></div><div class="cover">${watch('hijama')}<img alt="${t.hijama}" src="/assets/moon.webp"></div></section>`
 const [portfolioTitle,photoLabel,reviewTitle,reviewText,writeReview,listing,routeLabel]={
  fr:['Les soins en images','photos','Votre avis sur Tripadvisor','Vous avez visité le studio ? Racontez votre accueil et le déroulement de votre séance.','Écrire un avis','Voir la fiche','Itinéraire'],
  en:['Treatments in focus','photos','Your visit on Tripadvisor','Have you visited the studio? Share what the welcome and your treatment were like.','Write a review','View listing','Directions'],
  ar:['جلساتنا بالصور والفيديو','صور','رأيكم على Tripadvisor','هل زرتم المركز؟ شاركونا تجربتكم من لحظة الاستقبال حتى نهاية الجلسة.','اكتبوا تقييماً','صفحة المركز','الاتجاهات'],
  es:['Tratamientos en imágenes','fotos','Tu visita en Tripadvisor','¿Has visitado el centro? Cuéntanos cómo te recibieron y cómo fue tu sesión.','Escribir una opinión','Ver la ficha','Cómo llegar']
 }[l]
 const portfolio=`<section id="portfolio" class="portfolio block">
 <div class="eyebrow">${star} Balance Therapy</div>
 <div class="row"><h2>${portfolioTitle}</h2>${callout('gallery',t.shortGallery)}</div>
 <div class="reel-grid">${Object.entries(reels).map(([k,r])=>`<article>
 <div class="reel-image"><img loading="lazy" src="/assets/${r.cover}" alt="${t[k]}">${watch(k,'poster')}</div>
 <a href="${link('treatments')}#${k}">${t[k]}${up}</a></article>`).join('')}</div>
 <div class="albums">${posts.filter(p=>p[3]>1).map(([key,code,n,count])=>`<button class="post album" data-code="${code}" data-id="${n}" data-count="${count}" aria-haspopup="dialog"><img loading="lazy" src="/assets/${n}-0.webp" alt="${t[key]}"><span>${t[key]}<small>${count} ${photoLabel}</small></span>${up}</button>`).join('')}</div>
 </section>`
 const review=`<section class="feedback block" id="reviews"><div><a class="eyebrow" href="${trip}">Tripadvisor ${up}</a><h2>${reviewTitle}</h2><p>${reviewText}</p></div>
 <div><a class="pill" href="https://www.tripadvisor.com/UserReviewEdit-g293734-d34307295-Balance_Therapy_Marrakech-Marrakech_Marrakech_Safi.html">${writeReview} ${up}</a><a class="textlink" href="${trip}">${listing} ${up}</a></div></section>`
 const studio=`<section id="studio" class="studio block">
 <div><div class="eyebrow">${star} ${t.city}</div><h2>${t.location}</h2>
 <h3>${t.address}</h3><p>${tel}</p>
 <dl><dt>${t.hours}</dt><dd dir="ltr">09:00 – 20:30</dd><dt>${t.thursday}</dt><dd dir="ltr">09:00 – 20:00</dd></dl>
 <a class="pill" href="https://www.google.com/maps/dir/?api=1&amp;destination=31.6335906%2C-8.0098431">${routeLabel} ${up}</a></div>
 <div class="map-frame"><iframe title="${t.location} · Balance Therapy Marrakech" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" src="https://www.openstreetmap.org/export/embed.html?bbox=-8.015%2C31.6306%2C-8.0047%2C31.6366&amp;layer=mapnik&amp;marker=31.6335906%2C-8.0098431"></iframe><a class="textlink" href="${map}">${t.map} ${up}</a></div></section>`
 const body=({home:hero+about+portfolio+overview+review+faq+studio,about,treatments,gallery:feature+gallery,faq,contact})[page]
 const banner=`<section class="visit"><div class="eyebrow">${t.city}</div><h2>${t.address}</h2>${callout('contact',t.contact)}</section>`
 const html=`<!doctype html>
<html lang="${l}" dir="${l==='ar'?'rtl':'ltr'}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title><meta name="description" content="${description}"><meta name="robots" content="${live?'index,follow,max-image-preview:large':'noindex,nofollow'}">
<link rel="canonical" href="${url}">
${variants.map(v=>`<link rel="alternate" hreflang="${v.lang}" href="${v.url}">`).join('\n')}
<meta property="og:locale" content="${locale[l]}"><meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:url" content="${url}"><meta property="og:image" content="${origin}/assets/moon.webp"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/mark.svg">
<link rel="preload" href="/assets/serif.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/italic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css"><link rel="stylesheet" href="/pages.css">
<script type="application/ld+json">${JSON.stringify(schema)}</script>${page==="contact"?'<link rel="stylesheet" href="/booking.css"><script defer src="/booking.js"></script>':""}<script defer src="/app.js"></script>${home?'<script defer src="/motion.js"></script>':''}</head>
<body id="top" class="${home?'landing':'inner'} welcome">
<div class="intro-mark" aria-hidden="true">${mark}<span dir="ltr">Balance <i>Therapy</i></span></div>
${!home?inside:''}
<main>${body}${!home&&page!=='contact'?banner:''}</main>
<nav class="end-nav">${nav}</nav>
<footer>${mark}<span dir="ltr">© Balance Therapy Marrakech</span><a href="${instagram}">Instagram ${up}</a><a href="${trip}">Tripadvisor ${up}</a><a class="round" href="#top" aria-label="${t.home}">${arrow}</a></footer>
<dialog id="navigation" aria-label="${t.menu}">${close}${mark}<nav>${nav}${home?`<a href="#studio">${t.location}</a>`:""}</nav><div class="langs">${languages}</div>${cta}</dialog>
<dialog id="lightbox" aria-label="${t.photos}">${close}<div class="view"></div><div class="viewer-controls" dir="ltr"><a class="textlink" target="_blank" rel="noopener">Instagram ${up}</a><span></span>${arrows}</div></dialog>
</body></html>`
 mkdirSync('dist'+link(page),{recursive:true})
 writeFileSync('dist'+link(page)+'index.html',html)
 if(home&&l==='fr'){
  const samples=[
   ['Massage bien-être','Après une journée à pied dans la médina, j’avais surtout envie de souffler. La praticienne a pris le temps de me demander quelle pression me convenait.'],
   ['Hijama','Pour ma première séance, j’avais beaucoup de questions. On m’a montré les ventouses et expliqué chaque geste avant de commencer.'],
   ['Lifting colombien','J’ai apprécié les explications sur la sensation d’aspiration. On a commencé doucement et ajusté l’intensité ensemble.'],
   ['Accueil à Guéliz','J’ai réservé sur WhatsApp. Les indications pour rejoindre la résidence étaient précises et j’ai trouvé le studio facilement.']
  ]
  const preview=`<section class="block examples" id="examples"><div class="eyebrow">Maquette · Avis fictifs</div><h2>Vos expériences</h2>
  <p>Ces quatre textes illustrent la mise en page. Ils sont fictifs et ne proviennent pas de Tripadvisor.</p>
  <div>${samples.map(([topic,quote])=>`<article><small>Exemple fictif · ${topic}</small><blockquote>« ${quote} »</blockquote></article>`).join('')}</div></section>`
  mkdirSync('dist/preview/reviews',{recursive:true})
  writeFileSync('dist/preview/reviews/index.html',html.replace(review,preview+review)
   .replace(/<meta name="robots"[^>]*>/,'<meta name="robots" content="noindex,nofollow">')
   .replace(/<title>.*?<\/title>/,'<title>Maquette des avis fictifs | Balance Therapy</title>'))
 }
 sitemap.push(`<url><loc>${url}</loc>${variants.map(v=>`<xhtml:link rel="alternate" hreflang="${v.lang}" href="${v.url}"/>`).join('')}</url>`)
}
mkdirSync('dist/crm',{recursive:true})
cpSync('crm.html','dist/crm/index.html')
writeFileSync('dist/robots.txt','User-agent: *\n'+(live?'Allow: /\nDisallow: /crm/\nSitemap: '+origin+'/sitemap.xml\n':'Disallow: /\n'))
writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${sitemap.join('')}</urlset>`)

import {checkSEO} from './scripts/check-seo.mjs'
checkSEO(origin,live,langs.flatMap(l=>pages.map(p=>origin+route(l,p))))
