import fs from 'node:fs'
import assert from 'node:assert/strict'
const pages=JSON.parse(fs.readFileSync('src/gamePages.json','utf8'))
for(const lang of ['en','de']){
 const base='dist/seo/'+lang
 const domain='https://loofable-designs.'+(lang==='en'?'com':'de')
 const sitemap=fs.readFileSync(base+'/sitemap.xml','utf8')
 for(const [path,page] of Object.entries(pages)){
   if(lang==='de'){
     assert(!fs.existsSync(base+path+'/index.html'),path);
     assert(!sitemap.includes('<loc>'+domain+path+'</loc>'),path);
     continue;
   }
   const html=fs.readFileSync(base+path+'/index.html','utf8')
   assert.equal((html.match(/<title>/g)||[]).length,1)
   assert(html.includes('<title>'+page[lang][0]+'</title>'),path)
   assert(html.includes('name="description" content="'+page[lang][1]+'"'),path)
   assert(html.includes('property="og:image" content="'+domain+page.image+'"'),path)
   assert(html.includes('rel="canonical" href="'+domain+path+'"'),path)
   assert(!html.includes('hreflang="de"'),path)
   assert(fs.existsSync('dist'+page.image))
   assert(sitemap.includes('<loc>'+domain+path+'</loc>'),path)
 }
 console.log(lang,Object.keys(pages).length,lang==='de'?'German game routes absent':'game pages verified')
}
assert(!fs.readdirSync('dist/jellytown').some(x=>!(/\.(webp|mp4|png)$/).test(x)))
console.log('Public media formats verified')
