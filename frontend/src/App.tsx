import {useEffect} from "react";
import Analytics from "./Analytics";
import Seo from "./Seo";
import './App.css'
import Home  from "./pages/Home";
import Prices from './pages/Preise';
import Contact from './pages/Kontakt';
import {Routes, Route, useLocation} from "react-router-dom";
import AboutLoofable from './pages/AboutLoofable';
import Impressum from './pages/Impressum';
import Datenschutz from './pages/Datenschutz';
import Layout from './Layout';

import { InternationalApp, isInternational } from "./international/InternationalApp";

function App() {
  // For international testing
const international = isInternational();

// For German testing
// const international = !import.meta.env.DEV && isInternational();
  return <><Seo international={international}/>{international ? <InternationalApp/> : <GermanApp/>}<Analytics international={international}/></>;
}

function EnglishGamesRedirect() {
  const {pathname, search, hash} = useLocation();
  const target = new URL(pathname + search + hash, window.location.origin);
  if (['localhost','127.0.0.1'].includes(window.location.hostname)) {
    target.searchParams.set('site','international');
  } else {
    target.protocol = 'https:';
    target.host = 'loofable-designs.com';
    target.searchParams.delete('site');
  }
  const href = target.href;
  useEffect(() => { window.location.replace(href); }, [href]);
  return <a href={href}>Continue to Loofable Games (English)</a>;
}

function GermanApp() {

  return (
    <Routes>
        <Route path="/games/*" element={<EnglishGamesRedirect/>}/>
        <Route element={<Layout/>}>
        <Route path="/" element={<Home/>}/>
        <Route path="/preise" element={<Prices/>}/>
        <Route path="/kontakt" element={<Contact/>}/>
        <Route path="/about-loofable" element={<AboutLoofable/>}/>
        <Route path="/impressum" element={<Impressum/>}/>
        <Route path="/datenschutz" element={<Datenschutz/>}/>
      </Route>
    </Routes>
  )
}

export default App
