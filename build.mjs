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
const slides=['3998011','oil','3997995']
const services=['massage','hijama','lift','heat','abdominal']
const posts=[['lift','Dfu6UKlm0Y_',5,1],['cups','Dg8NdEpnAIS',1,6],['treatments','Dgx27qtFGo_',3,1],['chin','DhJFmlSjiwF',0,4],['hijama','Dgx2tp2FDO5',4,1],['location','Dgx3gRIFEhb',2,1]]
mkdirSync('dist',{recursive:true})
cpSync('assets','dist/assets',{recursive:true})
for(const f of ['style.css','app.js'])cpSync(f,'dist/'+f)
const variants=[...langs,'x-default'].map(l=>({lang:l,url:origin+path(l==='x-default'?'fr':l)}))
for(const l of langs){
 const t=copy(l),url=origin+path(l)
 const whatsapp=service=>'https://wa.me/212711264151?text='+encodeURIComponent(t.request+(service?' ('+service+')':''))
 const structured={"@context":"https://schema.org","@type":"HealthAndBeautyBusiness","@id":origin+"/#studio",name:"Balance Therapy Marrakech",url,description:t.description,telephone:"+212711264151",image:origin+"/assets/share.jpg",sameAs:[instagram,trip],hasMap:map,address:{"@type":"PostalAddress",streetAddress:"Résidence Elite, Guéliz",addressLocality:"Marrakech",addressCountry:"MA",postalCode:"40000"},geo:{"@type":"GeoCoordinates",latitude:31.6335906,longitude:-8.0098431},openingHours:["Mo,Tu,We,Fr,Sa,Su 09:00-20:30","Th 09:00-20:00"],hasOfferCatalog:{"@type":"OfferCatalog",name:t.treatments,itemListElement:services.map(k=>({"@type":"Offer",itemOffered:{"@type":"Service",name:t[k]}}))}}
 const close=`<button class="round close" aria-label="${t.close}">${cross}</button>`
 const arrows=`<button class="round prev" aria-label="${t.prev}">${arrow}</button><button class="round next" aria-label="${t.next}">${arrow}</button>`
 const languages=langs.map(c=>`<a href="${path(c)}" lang="${c}" hreflang="${c}" ${l===c?'aria-current="page"':''}>${copy(c).lang}</a>`).join('')
 const cta=`<a class="pill book" href="${whatsapp()}">${t.book} ${up}</a>`
 const html=`<!doctype html>
<html lang="${l}" dir="${l==='ar'?'rtl':'ltr'}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t.title}</title><meta name="description" content="${t.description}"><meta name="robots" content="${live?'index,follow,max-image-preview:large':'noindex,nofollow'}">
<link rel="canonical" href="${url}">
${variants.map(v=>`<link rel="alternate" hreflang="${v.lang}" href="${v.url}">`).join('\n')}
<meta property="og:locale" content="${locale[l]}"><meta property="og:type" content="website"><meta property="og:title" content="${t.title}"><meta property="og:description" content="${t.description}"><meta property="og:url" content="${url}"><meta property="og:image" content="${origin}/assets/share.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/mark.svg">
<link rel="preload" href="/assets/serif.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/italic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css">
<script type="application/ld+json">${JSON.stringify(structured)}</script><script defer src="/app.js"></script></head>
<body>
<main>
<section id="home" class="hero">
<div class="backdrop" aria-hidden="true">${slides.map((id,i)=>`<picture class="scene ${i?'':'active'}"><source media="(max-width:800px)" srcset="/assets/${id}-sm.webp"><img fetchpriority="${i?'low':'high'}" src="/assets/${id}.webp" alt=""></picture>`).join('')}</div>
<header>
<button class="menu" aria-haspopup="dialog" aria-controls="navigation"><span></span>${t.menu}</button>
<a href="#home" class="emblem" aria-label="Balance Therapy">${mark}</a>
<div class="utilities"><details id="language"><summary dir="ltr">${l.toUpperCase()} ${icon('<path d="m5 9 7 7 7-7"/>')}</summary><div>${languages}</div></details>
<a class="whatsapp pill" dir="ltr" href="${whatsapp()}" aria-label="WhatsApp">${wa}<span>WhatsApp</span></a></div>
</header>
<div class="center">
<div class="eyebrow city">${t.city}</div>
<h1 dir="ltr">Balance <i>Therapy</i></h1>
<p>${t.tag}</p>
${cta}
</div>
<div class="controls" dir="ltr"><div class="meter"><span class="number">01</span><span class="track"><span></span></span>03<button class="toggle" aria-label="${t.pause}" data-play="${t.play}" data-pause="${t.pause}"><span></span></button></div>
<a href="#treatments" class="explore">${t.scroll}${arrow}</a><div class="arrows">${arrows}</div></div>
</section>
<section class="services block" id="treatments"><div class="arch"><img loading="lazy" alt="${t.abdominal}" src="/assets/ta.webp"></div>
<div class="list"><div class="eyebrow">${star}${t.care}</div><h2>${t.treatments}</h2><p>${t.intro}</p>
${services.map((k,i)=>`<details name="services"><summary><small>0${i+1}</small>${t[k]}<span>+</span></summary><p>${t[k+'Text']}</p><a class="textlink" href="${whatsapp(t[k])}">${t.book}${up}</a></details>`).join('')}</div></section>
<section class="gallery block" id="gallery"><div class="eyebrow">${star}${t.photos}</div><div class="row"><h2>${t.gallery}</h2><a class="textlink" href="${instagram}">${ig} Instagram ${up}</a></div>
<div class="grid">${posts.map(([key,code,n,count])=>`<button class="post" data-code="${code}" data-id="${n}" data-count="${count}"><img src="/assets/${n}-0.webp" alt="${t[key]}" loading="lazy">${n===5?'<b>▶</b>':count>1?'<b>'+icon('<rect x="3" y="6" width="15" height="15" rx="3"/><path d="M7 3h11q3 0 3 3v11"/>')+'</b>':''}</button>`).join('')}</div></section>
<section class="contact block" id="contact">
<div class="place"><div class="eyebrow">${star}${t.location}</div><h2>${t.city}</h2><p>${t.address}<br>${tel}</p><p>${t.hours} &nbsp; <bdi>09:00 – 20:30</bdi><br>${t.thursday} &nbsp; <bdi>09:00 – 20:00</bdi></p><a href="${map}" class="textlink">${t.map} ${up}</a>${cta}</div>
<form method="post" data-ok="${t.ok}" data-fail="${t.fail}" data-invalid="${t.invalid}">
<h3>${t.info}</h3><p>${t.ask}</p>
<label>${t.email}<input name="email" type="email" autocomplete="email" dir="ltr" maxlength="254" placeholder="name@example.com"></label>
<label>${t.phone}<input name="phone" type="tel" autocomplete="tel" dir="ltr" maxlength="32" placeholder="+212 …"></label>
<input tabindex="-1" name="company" autocomplete="off" hidden>
<label class="check"><input name="accept" type="checkbox" required>${t.consent}</label>
<details class="privacy"><summary>${t.privacy}</summary><p>${t.policy} ${tel}.</p></details>
<button class="pill" type="submit">${t.send}${arrow}</button><div role="status"></div></form>
</section></main>
<footer>${mark}<span dir="ltr">© Balance Therapy Marrakech</span><a href="${instagram}">Instagram ${up}</a><a href="${trip}">Tripadvisor ${up}</a><a class="round" href="#home" aria-label="${t.home}">${arrow}</a></footer>
<dialog id="navigation" aria-label="${t.menu}">${close}${mark}<nav>${['home','treatments','gallery','contact'].map(k=>`<a href="#${k}">${t[k]}</a>`).join('')}</nav><div class="langs">${languages}</div>${cta}</dialog>
<dialog id="lightbox" aria-label="${t.photos}">${close}<div class="view"></div><div class="viewer-controls" dir="ltr"><a class="textlink" target="_blank" rel="noopener">Instagram ${up}</a><span></span>${arrows}</div></dialog>
</body></html>`
 mkdirSync('dist'+path(l),{recursive:true})
 writeFileSync('dist'+path(l)+'index.html',html)
}
writeFileSync('dist/robots.txt','User-agent: *\n'+(live?'Allow: /\nSitemap: '+origin+'/sitemap.xml\n':'Disallow: /\n'))
writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${langs.map(l=>`<url><loc>${origin+path(l)}</loc>${variants.map(v=>`<xhtml:link rel="alternate" hreflang="${v.lang}" href="${v.url}"/>`).join('')}</url>`).join('')}</urlset>`)
