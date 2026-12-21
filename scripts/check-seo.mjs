import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'

export function checkSEO(origin,live,urls){
 const read=path=>readFileSync('dist'+path,'utf8')
 const robots=read('/robots.txt'), sitemap=read('/sitemap.xml')
 if(live){
   assert.match(origin,/^https:\/\//)
   assert(robots.includes('Allow: /\n') && robots.includes('Sitemap: '+origin+'/sitemap.xml'))
 }
 assert(read('/crm/index.html').includes('noindex'))
 assert(read('/preview/reviews/index.html').includes('noindex'))
 assert(!sitemap.includes('/preview/')&&!sitemap.includes('/crm/'))
 const titles=new Set()
 for(const url of urls){
   const html=read(url.slice(origin.length)+'index.html')
   const title=html.match(/<title>(.+?)<\/title>/)?.[1]
   assert(title&&!titles.has(title),url)
   titles.add(title)
   assert(html.includes('name="robots" content="'+(live?'index,follow':'noindex,nofollow')),url)
   assert(html.includes('rel="canonical" href="'+url+'"')&&sitemap.includes('<loc>'+url+'</loc>'),url)
   assert.equal(html.match(/<h1\b/g)?.length,1,url)
   assert.match(html,/<meta name="description" content="[^"]+"/)
   assert.match(html,/<meta name="viewport"/)
   const alternates=[...html.matchAll(/rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)]
   assert.deepEqual(new Set(alternates.map(m=>m[1])),new Set(['fr','ar','en','es','x-default']))
   for(const [,lang,href] of alternates)assert(urls.includes(href),url+' '+lang)
   const schema=JSON.parse(html.match(/application\/ld\+json">(.+?)<\/script>/)[1])
   assert(schema[0].name && schema[1].url===url,url)
   for(const [,path] of html.matchAll(/(?:src|data-video|data-poster)="(\/assets\/[^"]+)"/g))assert(existsSync('dist'+path),path)
 }
 console.log('SEO checks passed for',urls.length,'pages')
}
