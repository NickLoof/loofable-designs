import gamePages from './gamePages.json'
import {useEffect} from "react";
import {useLocation} from "react-router-dom";
import {books} from "./international/books";
const en: Record<string,[string,string]> = {
  "/": [
    "Loofable Designs | Independent Creative Studio",
    "Discover Loofable Designs: custom websites, imaginative coloring books and indie games."
  ],
  "/games/jellytown": ["The Secrets of Jellytown | Loofable Games","Meet Pete and explore a wooden town in this 3D adventure and life and business simulation from Loofable Games."],
  "/webdesign": [
    "Custom Web Design for Small Businesses | Loofable WebStudio",
    "Explore custom websites and online shops for small businesses, with interactive demos and transparent pricing."
  ],
  "/webdesign/pricing": [
    "Web Design Pricing & Packages | Loofable WebStudio",
    "Explore website packages, redesign options and add-ons. Calculate a non-binding estimate for your project."
  ],
  "/webdesign/contact": [
    "Request a Website Quote | Loofable WebStudio",
    "Tell us about your website project and request a free, non-binding quote."
  ],
  "/publishing": [
    "Coloring Books for Kids & Adults | Loofable Publishing",
    "Discover cozy Christmas coloring books and magical fantasy worlds. Browse book covers and interior previews."
  ],
  "/games": [
    "Current Projects | Loofable Games",
    "Explore games in development at Loofable Games."
  ],
  "/contact": [
    "Contact | Loofable Designs",
    "Get in touch with Loofable Designs about publishing, games or our creative studio."
  ],
  "/support": [
    "Support Independent Creativity | Loofable Designs",
    "Support the creation of new books and indie games through optional contributions."
  ],
  "/impressum": [
    "Legal Notice | Loofable Designs",
    "Legal information and contact details for Loofable Designs."
  ],
  "/datenschutz": [
    "Privacy Notice | Loofable Designs",
    "Learn how Loofable Designs handles personal data and external services."
  ]
};
const de: Record<string,[string,string]> = {
  "/": [
    "Webdesign Kiel für kleine Unternehmen | Loofable Designs",
    "Individuelle Websites und Online-Shops für Selbstständige und kleine Unternehmen in Kiel und Umgebung."
  ],
  "/preise": [
    "Webdesign Preise & Pakete | Loofable Designs",
    "Entdecken Sie Website-Pakete, Redesigns und Zusatzleistungen mit transparenten Preisen."
  ],
  "/kontakt": [
    "Kontakt & Website-Angebot | Loofable Designs",
    "Kontaktieren Sie Loofable Designs für ein unverbindliches Angebot für Ihre Website."
  ],
  "/about-loofable": [
    "Über Loofable Designs | Webdesign Kiel",
    "Lernen Sie Loofable Designs und unser Angebot für kleine Unternehmen kennen."
  ],
  "/impressum": [
    "Impressum | Loofable Designs",
    "Rechtliche Angaben und Kontaktdaten von Loofable Designs."
  ],
  "/datenschutz": [
    "Datenschutzerklärung | Loofable Designs",
    "Informationen zur Verarbeitung personenbezogener Daten auf unserer Website."
  ]
};
const domains={en:"https://loofable-designs.com",de:"https://loofable-designs.de"};
const translations:Record<string,string>={"/webdesign":"/","/webdesign/pricing":"/preise","/webdesign/contact":"/kontakt","/impressum":"/impressum","/datenschutz":"/datenschutz"};
function meta(key:string,content:string,property=false){const attr=property?"property":"name";let el=document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);if(!el){el=document.createElement("meta");el.setAttribute(attr,key);document.head.appendChild(el);}el.content=content;}
const gameImages:Record<string,string>={}
for(const [route,entry] of Object.entries(gamePages)){
 en[route]=[entry.en[0],entry.en[1]]
 gameImages[route]=entry.image
}
export default function Seo({international}:{international:boolean}){
 const {pathname}=useLocation();
 useEffect(()=>{
  const update=()=>{
   const path=pathname.replace(/\/+$/,'')||'/';
   const lang=international?'en':'de'; const origin=domains[lang];
   const book=international?books.find(b=>path===`/publishing/books/${b.slug}`):undefined;
   const entry=book?[`${book.title} | Coloring Book | Loofable Publishing`,book.description]:(international?en:de)[path];
   const [title,description]=entry??[international?'Page not found | Loofable Designs':'Seite nicht gefunden | Loofable Designs','Loofable Designs'];
   const url=origin+path;
   document.documentElement.lang=lang; document.title=title;
   meta('description',description); meta('robots',entry?'index, follow':'noindex, follow');
   document.head.querySelectorAll('link[data-lf-seo],script[data-lf-seo]').forEach(x=>x.remove());
   const link=(rel:string,href:string,hreflang?:string)=>{const el=document.createElement('link');el.rel=rel;el.href=href;el.dataset.lfSeo='true';if(hreflang)el.hreflang=hreflang;document.head.appendChild(el);};
   if(entry){link('canonical',url);const other=international?translations[path]:Object.keys(translations).find(k=>translations[k]===path);if(other){link('alternate',url,lang);link('alternate',domains[international?'de':'en']+other,international?'de':'en');}}
   const image=origin+(book?.cover??gameImages[path]??'/seo/loofable-share.png');
   for(const [key,value] of Object.entries({'og:title':title,'og:description':description,'og:url':url,'og:type':book?'book':'website','og:site_name':gameImages[path]?'Loofable Games':'Loofable Designs','og:locale':international?'en_US':'de_DE','og:image':image}))meta(key,value,true);
   for(const [key,value] of Object.entries({'twitter:card':'summary_large_image','twitter:title':title,'twitter:description':description,'twitter:image':image}))meta(key,value);
   if(entry){const script=document.createElement('script');script.type='application/ld+json';script.dataset.lfSeo='true';script.textContent=JSON.stringify(book?{'@context':'https://schema.org','@type':'Book',name:book.title,description:book.description,url,image,inLanguage:'en',bookFormat:'https://schema.org/Paperback',publisher:{'@type':'Organization',name:'Loofable Publishing'}}:{'@context':'https://schema.org','@type':'Organization','@id':domains.en+'/#organization',name:'Loofable Designs',url:domains.en,logo:domains.en+'/seo/loofable-share.png'});document.head.appendChild(script);}
  }; update();
 },[pathname,international]);
 return null;
}
