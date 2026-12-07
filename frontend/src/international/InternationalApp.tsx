import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, NavLink, Outlet, Route, Routes, useLocation, useParams, Navigate } from 'react-router-dom';
import { books } from './books';
import type { Book } from './books';
import Impressum from '../pages/Impressum';
import Datenschutz from '../pages/Datenschutz';
import './international.css';
import WebStudioHome from './WebStudioHome';
import Prices from '../pages/Preise.en';
import OriginalContact from '../pages/Kontakt.en';
import designsLogo from '../assets/logos/loofable-designs.svg';
import webstudioLogo from '../assets/logos/loofable-webstudio.svg';
import publishingLogo from '../assets/logos/loofable-publishing.svg';
import gamesLogo from '../assets/logos/loofable-games.svg';
import designsIcon from '../assets/logos/icon-designs.svg';
import webstudioIcon from '../assets/logos/icon-webstudio.svg';
import publishingIcon from '../assets/logos/icon-publishing.svg';
import gamesIcon from '../assets/logos/icon-games.svg';
const branding = {
 designs: {name:'Loofable Designs',logo:designsLogo,icon:designsIcon},
 webstudio: {name:'Loofable WebStudio',logo:webstudioLogo,icon:webstudioIcon},
 publishing: {name:'Loofable Publishing',logo:publishingLogo,icon:publishingIcon},
 games: {name:'Loofable Games',logo:gamesLogo,icon:gamesIcon},
};
const german = 'https://loofable-designs.de';
export function isInternational() {
 const host = window.location.hostname.toLowerCase();
 if (host === 'localhost' || host === '127.0.0.1') { const mode = new URLSearchParams(window.location.search).get('site'); if (mode === 'international' || mode === 'german') sessionStorage.setItem('lf-site', mode); return (sessionStorage.getItem('lf-site') ?? import.meta.env.VITE_SITE) === 'international'; }
 return host === 'loofable-designs.com' || host === 'www.loofable-designs.com' || host === 'loofable.com' || host === 'www.loofable.com';
}
function Layout() {
 const {pathname, hash, key} = useLocation();
 const [menuOpen,setMenuOpen]=useState(false);
 const [sectionOpen,setSectionOpen]=useState(false);
 useEffect(()=>{setMenuOpen(false);setSectionOpen(false);},[key]);
 useEffect(()=>{if(hash) requestAnimationFrame(()=>document.getElementById(hash.slice(1))?.scrollIntoView({behavior:"smooth"}));},[pathname,hash]);
 const branch = pathname.startsWith('/publishing') ? 'publishing' : pathname.startsWith('/games') ? 'games' : pathname.startsWith('/webdesign') ? 'webstudio' : 'designs';
 const brand = branding[branch];
 useEffect(() => {
   const nav = document.querySelector<HTMLElement>('.lf-sticky-nav');
   if (!nav) return;
   const update = () => document.documentElement.style.setProperty('--lf-nav-height', `${nav.offsetHeight}px`);
   update(); const observer = new ResizeObserver(update); observer.observe(nav);
   return () => { observer.disconnect(); document.documentElement.style.removeProperty('--lf-nav-height'); };
 }, []);
 useEffect(() => {
   document.body.classList.add('lf-international-body');
   return () => document.body.classList.remove('lf-international-body');
 }, []);
 useEffect(() => {
   const previous = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
   const oldHref = previous?.getAttribute('href');
   const icon = previous ?? document.createElement('link');
   icon.rel = 'icon'; icon.type = 'image/svg+xml'; icon.href = brand.icon;
   if (!previous) document.head.appendChild(icon);
   return () => { if (!previous) icon.remove(); else if (oldHref !== null && oldHref !== undefined) icon.setAttribute('href',oldHref); };
 }, [brand]);
 useEffect(()=>{if (!window.location.hash) window.scrollTo(0,0); document.documentElement.lang='en'; const title=pathname.startsWith('/publishing')?'Publishing':pathname.startsWith('/games')?'Games':pathname.startsWith('/webdesign')?'Web Design':pathname==='/contact'?'Contact':pathname==='/support'?'Support':'Creative Studio'; document.title=`Loofable | ${title}`; document.querySelector('meta[name="description"]')?.setAttribute('content', `Loofable — independent creative studio for web design, books and games. ${title}.`);},[pathname]);
 return <div className={`lf-studio lf-theme-${branch}`}><div className="lf-sticky-nav"><header className="lf-header"><Link className="lf-logo" to="/" aria-label="Loofable Designs home"><img src={brand.logo} alt={brand.name}/></Link><button type="button" className="lf-mobile-toggle" aria-expanded={menuOpen} aria-controls="lf-main-menu" onClick={()=>{setMenuOpen(!menuOpen);setSectionOpen(false);}}> {menuOpen ? "Close ✕" : "Menu ☰"}</button><nav id="lf-main-menu" className={menuOpen?"lf-menu-open":""} aria-label="Main navigation" onClick={()=>setMenuOpen(false)}> <NavLink to="/webdesign">WebStudio</NavLink><NavLink to="/publishing">Publishing</NavLink><NavLink to="/games">Games</NavLink><NavLink to="/contact">Contact</NavLink><NavLink className="lf-support-nav" to="/support"><span className="lf-support-heart" aria-hidden="true">♡</span> Support</NavLink><a href={german} lang="de">DE</a></nav></header>{branch==='webstudio' && <><button type="button" className="lf-section-toggle" aria-expanded={sectionOpen} aria-controls="lf-section-menu" onClick={()=>{setSectionOpen(!sectionOpen);setMenuOpen(false);}}>WebStudio menu {sectionOpen?"▴":"▾"}</button><nav id="lf-section-menu" className={"lf-webstudio-nav "+(sectionOpen?"lf-menu-open":"")} aria-label="WebStudio navigation" onClick={()=>setSectionOpen(false)}><Link to="/webdesign">Home</Link><Link to="/webdesign#leistungen">Services</Link><Link to="/webdesign#warum-loofable">Why Loofable?</Link><Link to="/webdesign#live-demo">Live demos</Link><Link to="/webdesign#prozess">Process</Link><Link to="/webdesign/pricing">Pricing</Link><Link to="/webdesign/contact">Get a quote</Link></nav></>}</div><main><Outlet/></main><footer className="lf-footer"><span>© {new Date().getFullYear()} Loofable Designs</span><Link to="/support">Support Loofable</Link><Link to="/impressum">Legal notice (DE)</Link><Link to="/datenschutz">Privacy (DE)</Link><a href={german}>German website</a></footer></div>;
}
const branches=[{name:'WebStudio',logo:webstudioLogo,desc:'Thoughtful websites for small businesses.',path:'/webdesign',kind:'design',cta:'Discover our services'},{name:'Publishing',logo:publishingLogo,desc:'Imagination on every page.',path:'/publishing',kind:'books',cta:'Explore our books'},{name:'Games',logo:gamesLogo,desc:'Discover worlds beyond the ordinary.',path:'/games',kind:'games',cta:'Discover our worlds'}];
function Home(){return <><section className="lf-hero"><p className="lf-kicker">Independent creative studio</p><h1>Creativity without<br/>boundaries.</h1><p>Digital experiences. Imaginative books. Extraordinary worlds.</p></section><section className="lf-grid" aria-label="Our creative branches">{branches.map(b=><Link className={'lf-branch '+b.kind} to={b.path} key={b.path}><div><h2 className="lf-branch-title"><img src={b.logo} alt={`Loofable ${b.name}`}/></h2><p>{b.desc}</p><span className="lf-branch-cta">{b.cta} →</span></div></Link>)}</section></>}
function Cover({book}:{book:Book}){const [failed,setFailed]=useState(false);return <div className="lf-cover">{failed?<div className="lf-cover-placeholder">{book.title}<small>Cover preview pending</small></div>:<img src={book.cover} alt={`${book.title} cover`} onError={()=>setFailed(true)}/>}</div>}
function Publishing(){return <section className="lf-publishing"><div className="lf-section-head"><p className="lf-kicker">Loofable Publishing</p><h1>A little imagination on every page.</h1><p>Discover cozy coloring books and creative adventures.</p></div><h2>Our books</h2><div className="lf-grid">{books.map(book=><Link className="lf-book" key={book.slug} to={`/publishing/books/${book.slug}`}><Cover book={book}/><h3>{book.title}</h3><p>{book.audience}</p><span>{book.asin?'View book →':'Coming soon · Preview →'}</span></Link>)}</div></section>}
function Details(){const {slug}=useParams();const book=books.find(b=>b.slug===slug);if(!book)return <Missing/>;return <section className="lf-publishing"><Link to="/publishing">← All books</Link><div className="lf-detail"><Cover key={book.slug} book={book}/><div><p className="lf-kicker">{book.audience}</p><h1>{book.title}</h1><p>{book.description}</p><h2>Paperback edition</h2><AmazonPurchase book={book}/></div></div>{book.previews.length>0&&<><h2>Look inside</h2><div className="lf-grid">{book.previews.map((src,i)=><a className="lf-preview-link" key={src} href={src} target="_blank" rel="noopener noreferrer" aria-label={`Enlarge interior preview ${i+1}`}><img className="lf-preview" src={src} loading="lazy" alt={`${book.title} interior preview ${i+1}`}/></a>)}</div></>}</section>}

const markets = [
 {name:'United States',domain:'amazon.com'}, {name:'United Kingdom',domain:'amazon.co.uk'},
 {name:'Germany',domain:'amazon.de'}, {name:'Canada',domain:'amazon.ca'},
 {name:'France',domain:'amazon.fr'}, {name:'Italy',domain:'amazon.it'},
 {name:'Spain',domain:'amazon.es'}, {name:'Australia',domain:'amazon.com.au'},
];
function AmazonPurchase({book}:{book:Book}) {
 const [domain,setDomain]=useState(()=>{try{const saved=localStorage.getItem('lf-amazon-market'); if(markets.some(m=>m.domain===saved)) return saved!;}catch{/* storage unavailable */} return 'amazon.com';});
 const market=markets.find(m=>m.domain===domain) ?? markets[0];
 if(!book.asin) return <p className="lf-release-status">Coming soon — awaiting publication. Explore the previews below.</p>;
 return <div className="lf-purchase"><label htmlFor="lf-amazon-market">Choose your Amazon marketplace</label><select id="lf-amazon-market" value={domain} onChange={e=>{setDomain(e.target.value);try{localStorage.setItem('lf-amazon-market',e.target.value);}catch{/* storage unavailable */}}}>{markets.map(m=><option key={m.domain} value={m.domain}>{m.name}</option>)}</select><a className="lf-button" href={`https://www.${market.domain}/dp/${book.asin}`} target="_blank" rel="noopener noreferrer">Buy on Amazon · {market.name} ↗</a><small>Prices and availability vary by marketplace. English-language paperback.</small></div>;
}
// Set this to your real Ko-fi profile URL when ready to accept contributions.
const supportUrl: string = 'https://ko-fi.com/loofabledesigns';
function Support(){return <section className="lf-support"><div className="lf-section-head"><p className="lf-kicker">Support independent creativity</p><h1>Help imagination come to life.</h1><p>Support the independent creator behind Loofable and help bring new books and extraordinary worlds to life.</p></div><div className="lf-support-grid"><Link className="lf-support-card lf-support-publishing" to="/publishing"><img src={publishingLogo} alt="Loofable Publishing"/><p>Help create new books, illustrations and free coloring pages.</p><span className="lf-support-cta">Explore our books <span aria-hidden="true">→</span></span></Link><Link className="lf-support-card lf-support-games" to="/games"><img src={gamesLogo} alt="Loofable Games"/><p>Help bring Jelly Town and future indie games to life.</p><span className="lf-support-cta">Discover our worlds <span aria-hidden="true">→</span></span></Link></div><div className="lf-support-panel"><h2>Make a voluntary contribution</h2>{supportUrl?<a className="lf-button" href={supportUrl} target="_blank" rel="noopener noreferrer">Support on Ko-fi ↗</a>:<p>Online contributions are coming soon.</p>}<p>Support is entirely optional. Contributions are not charitable donations and no rewards are promised.</p><h2>Other ways to support Loofable</h2><p>Share our books, tell friends about our games or follow our future development updates. Every bit of encouragement helps.</p></div></section>}

function Designs(){return <WebStudioHome/>;}
function Games(){return <section className="lf-hero"><p className="lf-kicker">Loofable Games · In development</p><h1>Worlds beyond the ordinary.</h1><p>Our first project, Jelly Town (working title), is a cozy fantasy adventure in development.</p><p>Development updates coming soon.</p><Link className="lf-button lf-game-support" to="/support">Support our development →</Link></section>}
function Contact(){const [status,setStatus]=useState('');const [busy,setBusy]=useState(false);async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();if(busy)return;const f=new FormData(e.currentTarget);const form=e.currentTarget;setBusy(true);setStatus('');try{const response=await fetch('/api/inquiries/quick',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({firstName:f.get('firstName'),lastName:f.get('lastName'),companyName:f.get('companyName'),email:f.get('email'),phone:'',message:`[International / ${f.get('topic')}]\n${f.get('message')}`,privacyAccepted:true,selectedPackage:null,selectedAddons:[],addonQuantities:{},total:null})});if(!response.ok)throw new Error('Request failed');form.reset();setStatus('Thank you! Your inquiry has been sent.');}catch{setStatus('Unable to send your inquiry. Please email contact@loofable-designs.de.');}finally{setBusy(false);}}return <section className="lf-contact"><h1>Get in touch</h1><p>Have a question about our books, games or studio?</p><p>Need a website? <Link to="/webdesign/contact">Request a WebStudio quote →</Link></p><form onSubmit={submit}><label>First name<input name="firstName" required/></label><label>Last name<input name="lastName" required/></label><label>Company (optional)<input name="companyName"/></label><label>Email<input name="email" type="email" required/></label><label>Topic<select name="topic"><option>Publishing</option><option>Games</option><option>Other</option></select></label><label>Message<textarea name="message" minLength={20} required rows={6}/></label><label className="lf-consent"><input type="checkbox" required/> <span>I have read the <Link to="/datenschutz">privacy notice (German)</Link>.</span></label><button className="lf-button" disabled={busy}>{busy?'Sending…':'Send inquiry'}</button><p role="status">{status}</p></form></section>}
function LegacyContact(){const {state}=useLocation();return <Navigate to="/webdesign/contact" state={state} replace/>;}
function Missing(){return <section className="lf-hero"><h1>Page not found</h1><Link to="/">Return home</Link></section>}
export function InternationalApp(){return <Routes><Route element={<Layout/>}><Route index element={<Home/>}/><Route path="webdesign" element={<Designs/>}/><Route path="webdesign/pricing" element={<div className="lf-original-webstudio" lang="en"><Prices/></div>}/><Route path="webdesign/contact" element={<div className="lf-original-webstudio"><OriginalContact/></div>}/><Route path="kontakt" element={<LegacyContact/>}/><Route path="publishing" element={<Publishing/>}/><Route path="publishing/books/:slug" element={<Details/>}/><Route path="games" element={<Games/>}/><Route path="contact" element={<Contact/>}/><Route path="support" element={<Support/>}/><Route path="publishing/books/christmas-on-mistletoe-lane" element={<Navigate to="/publishing/books/hollybell-hollow" replace/>}/><Route path="impressum" element={<Impressum/>}/><Route path="datenschutz" element={<Datenschutz/>}/><Route path="*" element={<Missing/>}/></Route></Routes>}
