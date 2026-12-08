import { useEffect, useState } from 'react';
import './analytics.css';
const key = 'loofable-analytics-consent-v1';
const domains = ['loofable-designs.com','www.loofable-designs.com','loofable-designs.de','www.loofable-designs.de'];
const allowed = domains.includes(window.location.hostname);
type Choice = 'yes' | 'no' | '';
type TrackerWindow = Window & {umami?: {track: (event: string) => unknown}; loofableBeforeSend?: (type: string, payload: Record<string, unknown>) => Record<string, unknown> | false};
const w = window as TrackerWindow;
function read(): Choice {try {const v=localStorage.getItem(key); return v==='yes'||v==='no'?v:'';} catch{return '';}}
let consent = read();
function permitted(){return allowed && consent==='yes' && navigator.doNotTrack!=='1';}
export function trackConversion(event: 'contact-success' | 'quick-inquiry-success' | 'project-inquiry-success') {if(permitted()) {try {w.umami?.track(event);} catch {/* analytics must not affect forms */}}}
function start(){if(!permitted()||document.getElementById('lf-umami'))return;
 w.loofableBeforeSend=(_type,payload)=>{if(!permitted())return false; const clean={...payload}; for(const k of ['url','referrer']) {if(typeof clean[k]==='string'){try{const u=new URL(clean[k] as string,location.origin); clean[k]=k==='referrer'?(u.origin===location.origin?u.pathname:u.origin):(u.pathname);}catch{delete clean[k];}}} return clean;};
 const s=document.createElement('script'); s.id='lf-umami';s.src='https://cloud.umami.is/script.js';s.defer=true;s.dataset.websiteId='c90b8e0b-4c52-4919-85c1-aaabf5d8e40d';s.dataset.domains=domains.join(',');s.dataset.excludeSearch='true';s.dataset.excludeHash='true';s.dataset.doNotTrack='true';s.dataset.beforeSend='loofableBeforeSend';s.dataset.tag=location.hostname.endsWith('.de')?'germany':'international';s.referrerPolicy='no-referrer';s.onerror=()=>s.remove();document.head.appendChild(s);
}
export default function Analytics({international}:{international:boolean}){
 const [choice,setChoice]=useState<Choice>(read); const [open,setOpen]=useState(!choice);
 useEffect(()=>{if(choice==='yes')start();},[choice]);
 useEffect(()=>{const sync=(e:StorageEvent)=>{if(e.key===key||e.key===null){consent=read();setChoice(consent);setOpen(!consent);}};window.addEventListener('storage',sync);return()=>window.removeEventListener('storage',sync);},[]);
 useEffect(()=>{const click=(e:MouseEvent)=>{if(!permitted()||!(e.target instanceof Element))return;const a=e.target.closest('a[href]');if(!a)return;try{const url=new URL(a.getAttribute('href')||'',location.origin);const host=url.hostname.replace(/^www\./,'');if(url.protocol==='https:'&&['amazon.com','amazon.co.uk','amazon.de','amazon.ca','amazon.fr','amazon.it','amazon.es','amazon.com.au'].includes(host))w.umami?.track('amazon-click');else if(url.protocol==='https:'&&host==='ko-fi.com')w.umami?.track('kofi-click');}catch{/* optional tracking */}};document.addEventListener('click',click,true);return()=>document.removeEventListener('click',click,true);},[]);
 function choose(v:Choice){consent=v;try{localStorage.setItem(key,v);}catch{/* preference lasts for this page only */}setChoice(v);setOpen(false);}
 if(!allowed && !['localhost','127.0.0.1'].includes(location.hostname))return null;
 const en=international;
 return <><div className="lf-analytics-settings"><button type="button" onClick={()=>setOpen(true)}>{en?'Privacy settings':'Datenschutzeinstellungen'}</button></div>{open&&<section className="lf-analytics-banner" aria-label={en?'Analytics preferences':'Analyse-Einstellungen'}><h2>{en?'Optional website analytics':'Optionale Website-Analyse'}</h2><p>{en?'Allow Umami to measure page visits and link clicks to help improve this website? Analytics is optional. Your choice is saved in this browser and can be changed at any time.':'Darf Umami Seitenaufrufe und Link-Klicks messen, um diese Website zu verbessern? Die Analyse ist freiwillig. Ihre Auswahl wird in diesem Browser gespeichert und kann jederzeit geändert werden.'} <a href="/datenschutz">{en?'Privacy notice':'Datenschutzerklärung'}</a></p><div className="lf-analytics-actions"><button type="button" onClick={()=>choose('no')}>{en?'Decline analytics':'Analyse ablehnen'}</button><button type="button" onClick={()=>choose('yes')}>{en?'Accept analytics':'Analyse erlauben'}</button></div></section>}</>;
}
