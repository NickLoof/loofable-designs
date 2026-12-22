import "./Navbar.css";
import "./GermanCrossLinks.css";
import logo from "./assets/branding/loofable-designs-logo-3d.svg";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Globe } from "lucide-react";

function Navbar () {
    const location = useLocation();
    const [activeSection, setActiveSection] = useState("loofable-home");
    const [navbarMenuOpen, setNavbarMenuOpen] = useState(false);

    useEffect(() => {
        const sectionIds = [
            "loofable-home",
            "leistungen",
            "warum-loofable",
            "live-demo",
            "prozess"
        ];
        const handleScroll = () => {
            if (window.scrollY < 10) {
                setActiveSection("loofable-home");
            } else{
                const screenMiddle = window.innerHeight / 2;
                sectionIds.forEach((id) => {
                    const section = document.getElementById(id);
                    if (section) {
                        const rect = section.getBoundingClientRect();
                        if (
                            rect.top <= screenMiddle &&
                            rect.bottom >= screenMiddle
                        ) {
                            setActiveSection(id);
                        }
                    }
                });
            }
        };
        window.addEventListener("scroll", handleScroll);
        handleScroll();
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, [])

    useEffect(() => {
    setNavbarMenuOpen(false);
    }, [location.pathname, location.hash]);

    return (
        <nav className="navbar">
            <div className="navbar-logo-links">
                <div className="navbar-logo-container">
                    <Link to="/" className="de-logo-home" aria-label="Loofable Designs – Startseite" onClick={() => { window.scrollTo(0, 0); setNavbarMenuOpen(false); }}>
                        <img className="navbar-logo" src={logo} alt="Loofable Designs"/>
                    </Link>
                </div>
                <div className="nav-links">
                    <ul>
                        <li><Link to="/" onClick={() => window.scrollTo(0, 0)} 
                        className={location.pathname === "/" && activeSection === "loofable-home"?"active":""}>Startseite</Link></li>
                        <li><Link to="/#leistungen" 
                        className={location.pathname === "/" && activeSection === "leistungen"?"active":""}>Leistungen</Link></li>
                        <li><Link to="/#warum-loofable" 
                        className={location.pathname === "/" && activeSection === "warum-loofable"?"active":""}>Warum Loofable?</Link></li>
                        <li><Link to="/#live-demo" 
                        className={location.pathname === "/" && activeSection === "live-demo"?"active":""}>Live-Demo</Link></li>
                        <li><Link to="/#prozess"
                        className={location.pathname === "/" && activeSection === "prozess"?"active":""}>Prozess</Link></li>
                        <li><a href="https://loofable-designs.com/games">Spiele ↗</a></li>
<li><Link to="/preise" className={location.pathname === "/preise" ? "active" : ""}>Preise</Link></li>
                    </ul>
                </div>
            </div>
            <div className="navbar-mobile-button-container">
                <div className="de-crosslinks"><a href="https://loofable-designs.com/" className="de-international"><Globe size={16} aria-hidden="true"/> International</a><a href={window.location.pathname.startsWith('/games')?(['localhost','127.0.0.1'].includes(window.location.hostname)?window.location.pathname+'?site=international':'https://loofable-designs.com'+window.location.pathname):'https://loofable-designs.com/webdesign'} lang="en"  aria-label={window.location.pathname.startsWith("/games")?"English Games":"English WebStudio"} className="de-language">EN</a></div>
                <Link to="/kontakt" className="navbar-button">Kostenloses Angebot</Link>
                <button className="navbar-menu-button-container" onClick={() => setNavbarMenuOpen(!navbarMenuOpen)}>{navbarMenuOpen
                ?<X size={50} className="navbar-menu-x"/>
                :<Menu size={50} className="navbar-menu"/>}</button>
            </div>
                {navbarMenuOpen === true &&(
                    <div className="navbar-menu-overlay">
                        <div className="navbar-menu-window">
                            <div className="navbar-menu-links">
                                <ul>
                                    <li><Link to="/" onClick={() => {window.scrollTo(0, 0); setNavbarMenuOpen(false)}}
                                    className={location.pathname === "/" && activeSection === "loofable-home"?"active":""}>Startseite</Link></li>
                                    <li><Link to="/#leistungen" onClick={() => setNavbarMenuOpen(false)} 
                                    className={location.pathname === "/" && activeSection === "leistungen"?"active":""}>Leistungen</Link></li>
                                    <li><Link to="/#warum-loofable" onClick={() => setNavbarMenuOpen(false)}  
                                    className={location.pathname === "/" && activeSection === "warum-loofable"?"active":""}>Warum Loofable?</Link></li>
                                    <li><Link to="/#live-demo" onClick={() => setNavbarMenuOpen(false)} 
                                    className={location.pathname === "/" && activeSection === "live-demo"?"active":""}>Live-Demo</Link></li>
                                    <li><Link to="/#prozess" onClick={() => setNavbarMenuOpen(false)} 
                                    className={location.pathname === "/" && activeSection === "prozess"?"active":""}>Prozess</Link></li>
                                    <li><a href="https://loofable-designs.com/games" onClick={() => setNavbarMenuOpen(false)}>Spiele ↗</a></li>
<li><Link to="/preise" onClick={() => setNavbarMenuOpen(false)}  className={location.pathname === "/preise" ? "active" : ""}>Preise</Link></li>
                                    <li><a href="https://loofable-designs.com/">International ↗</a></li>
                                    <li><a href={window.location.pathname.startsWith('/games')?(['localhost','127.0.0.1'].includes(window.location.hostname)?window.location.pathname+'?site=international':'https://loofable-designs.com'+window.location.pathname):'https://loofable-designs.com/webdesign'} lang="en" >{window.location.pathname.startsWith('/games')?'English Games':'English WebStudio ↗'}</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                )}
        </nav>
    )
}

export default Navbar;