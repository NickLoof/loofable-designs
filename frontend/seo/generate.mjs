import {readFileSync,writeFileSync,mkdirSync,rmSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
const config=JSON.parse(readFileSync(new URL('./routes.json',import.meta.url),'utf8'));
const template=readFileSync('dist/index.html','utf8');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const pairs={'/webdesign':'/','/webdesign/pricing':'/preise','/webdesign/contact':'/kontakt','/impressum':'/impressum','/datenschutz':'/datenschutz'};
const gamePages=JSON.parse(readFileSync(new URL('../src/gamePages.json',import.meta.url),'utf8'));
for(const [path,page] of Object.entries(gamePages)){
  config.en[path]=page.en;
  delete config.de[path];
}
rmSync('dist/seo/de/games',{recursive:true,force:true});
const covers={'christmas-at-tinselwood':'tinselwood','hollybell-hollow':'hollybell','secrets-of-moonbriar-woods':'moonbriar'};
for(const [lang,routes] of Object.entries(config)){
 const domain='https://loofable-designs.'+(lang==='en'?'com':'de');
 for(const [path,[title,description]] of Object.entries(routes)){
  const url=domain+path;const cover=path.startsWith('/publishing/books/')?covers[path.split('/').at(-1)]:null;
  const image=domain+(gamePages[path]?.image ?? (cover?`/publishing/${cover}-cover.webp`:'/seo/loofable-share.png'));
  const alt=lang==='en'?pairs[path]:Object.keys(pairs).find(k=>pairs[k]===path);
  const alternate=alt?`<link rel="alternate" hreflang="${lang}" href="${url}"><link rel="alternate" hreflang="${lang==='en'?'de':'en'}" href="https://loofable-designs.${lang==='en'?'de':'com'}${alt}">`:'';
  const tags=`<title>${esc(title)}</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${url}">${alternate}`+Object.entries({'og:title':title,'og:description':description,'og:url':url,'og:image':image,'og:type':cover?'book':'website','og:site_name':gamePages[path]?'Loofable Games':'Loofable Designs','og:locale':lang==='en'?'en_US':'de_DE'}).map(([k,v])=>`<meta property="${k}" content="${esc(v)}">`).join('')+Object.entries({'twitter:card':'summary_large_image','twitter:title':title,'twitter:description':description,'twitter:image':image}).map(([k,v])=>`<meta name="${k}" content="${esc(v)}">`).join('');
  const result=template.replace(/<html lang="[^"]*">/,`<html lang="${lang}">`).replace(/<title>.*?<\/title>/s,'').replace(/<meta\s+name="description"[^>]*\/?\s*>/s,'').replace('</head>',tags.replaceAll('<link ', '<link data-lf-seo="true" ' )+'\n</head>');
  const file=resolve('dist/seo',lang,'.'+path,'index.html');mkdirSync(dirname(file),{recursive:true});writeFileSync(file,result);
 }
}
console.log('Generated domain-specific HTML metadata for all configured routes.');
// Vite copies public/seo before this step. Do not overwrite generated pages.
for(const [lang,routes] of Object.entries(config)){
 const origin='https://loofable-designs.'+(lang==='en'?'com':'de');
 const xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
 Object.keys(routes).map(path=>'  <url><loc>'+esc(origin+path)+'</loc></url>').join('\n')+'\n</urlset>\n';
 writeFileSync('dist/seo/'+lang+'/sitemap.xml',xml);
 if(lang==='en')writeFileSync('dist/sitemap.xml',xml);
}
