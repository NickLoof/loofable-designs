import "./HandwerkDemo.css";
import "./DemoEnglishFixes.css";
import { Phone, ArrowRight, ArrowLeft, ArrowBigRight, Mail, Menu, CircleX } from "lucide-react";
import logo from "./assets/handwerk img/nordwerk-logo.svg";
import heroBackground from "./assets/handwerk img/hero-background.png";
import { useState, useRef, useEffect, type RefObject } from "react";
import sanierungImage from "./assets/handwerk img/sanierung.png";
import renovierungImage from "./assets/handwerk img/renovierung.png";
import innenausbauImage from "./assets/handwerk img/innenausbau.png";
import before1 from "./assets/handwerk img/vorher1.png";
import before2 from "./assets/handwerk img/vorher2.png";
import before3 from "./assets/handwerk img/vorher3.png";
import after1 from "./assets/handwerk img/nachher1.png";
import after2 from "./assets/handwerk img/nachher2.png";
import after3 from "./assets/handwerk img/nachher3.png";
import team from "./assets/handwerk img/team.png";

type TradeDemoProps = {
        demoScreenRef: RefObject<HTMLDivElement | null>
    }

function HandwerkDemo({demoScreenRef}: TradeDemoProps) {
    const [currentService, setCurrentService] = useState(0);
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    type Service = {
        number: number,
        title: string,
        description: string,
        image: string,
        features: string[],
        tag: string
    }
    const tradeService: Service[] = [
        {number: 1, title: "Refurbishment", description: "We bring existing buildings up to date. From individual rooms to full refurbishments, we coordinate the work reliably and deliver quality results.", image: sanierungImage, features: ["Period property refurbishment", "Full refurbishment", "Modernisation", "Drywall & wall finishes"], tag: "REIMAGINING EXISTING SPACES"},
        {number: 2, title: "Renovation", description: "New floors, fresh walls or a complete redesign: we renovate homes and commercial spaces to suit your vision, handling everything from start to finish.", image: renovierungImage, features: ["Painting & wall finishes", "Floor installation", "Ceilings & cladding", "Interior design"], tag: "SPACES THAT FEEL NEW"},
        {number: 3, title: "Interior fit-out", description: "We create spaces that look great and work well. Thoughtful planning and precise execution deliver an interior fit-out tailored to your building and requirements.", image: innenausbauImage, features: ["Drywall", "Wall & ceiling systems", "Custom built-ins", "Complete interior fit-out"], tag: "PRECISION IN EVERY DETAIL"}
    ]

    function nextService() {
        if(currentService < (tradeService.length-1)) {
            setCurrentService(currentService + 1)
        }else{
            setCurrentService(0);
        }
    }
    function prevService() {
        if(currentService > 0){
            setCurrentService(currentService - 1)
        }else{
            setCurrentService(tradeService.length-1)
        }
    }

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {

            if (
                menuRef.current &&
                !menuRef.current.contains(event.target as Node)
            ) {
                setMenuOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const scrollToDemoSection = (sectionId: string) => {
    const container = demoScreenRef.current;
    const section = container?.querySelector(`#${sectionId}`);

    if (!container || !section) return;

    const containerTop = container.getBoundingClientRect().top;
    const sectionTop = section.getBoundingClientRect().top;

    container.scrollTo({
        top: container.scrollTop + sectionTop - containerTop,
        behavior: "smooth"
    });
};

    return(
        <div className="trade-demo trade-demo-en">
            <div className="trade-topbar">
                <div className="trade-topbar-left-container">
                        <div className="trade-topbar-phone-container">
                            <Phone className="trade-topbar-phone-icon"/>
                            <a className="trade-topbar-phone-number" href="tel:+49431123456 ">0431 123456</a>
                        </div>|
                        <p>Mon–Fri 07:00–17:00</p>|
                        <p>Kiel +50 km</p>
                </div>
                <div className="trade-topbar-logo">
                    <img src={logo} alt="Nordwerk Logo"/>
                </div>
            </div>
                <nav className="trade-navbar">
                        <div className="trade-navbar-links">
                            <div className="trade-navbar-mobile-hidden-links">
                            <button className="trade-navbar-button" onClick={() => scrollToDemoSection("trade-services")}>Services</button>|
                            <button className="trade-navbar-button" onClick={() => scrollToDemoSection("projects")}>Projects</button>|
                            <button className="trade-navbar-button" onClick={() => scrollToDemoSection("about-us")}>About us</button>|
                            </div>
                            <button className="trade-navbar-offer-button" onClick={() => scrollToDemoSection("contact")}>Request a quote</button>
                            <button className="trade-navbar-menu-button-container" onClick={() => setMenuOpen(true)}><Menu/></button>
                        </div>
                </nav>
                {menuOpen &&(
                    <div className="trade-menu-overlay">
                        <div ref={menuRef} className="trade-menu-window">
                            <div className="trade-topbar-menu-logo">
                                <img src={logo} alt="Nordwerk Logo"/>
                            </div>
                            <div className="trade-navbar-mobile-menu-links">
                                <button className="trade-navbar-button" onClick={() => scrollToDemoSection("trade-services")}>Services</button>
                                <button className="trade-navbar-button" onClick={() => scrollToDemoSection("projects")}>Projects</button>
                                <button className="trade-navbar-button" onClick={() => scrollToDemoSection("about-us")}>About us</button>
                            </div>
                            <div className="trade-menu-bottom-info-container">
                                <div className="trade-menu-phone-container">
                                    <Phone className="trade-menu-phone-icon"/>
                                    <a className="trade-menu-phone-number" href="tel:+49431123456 ">0431 123456</a>
                                </div>
                                <p>Mon–Fri 07:00–17:00</p>
                                <p>Kiel +50 km</p>
                            </div>
                            <button className="trade-menu-x-button-container" onClick={() => setMenuOpen(false)}><CircleX/></button>
                        </div>
                    </div>
                )}
            <section className="trade-hero">
                <img className="trade-hero-background" src={heroBackground} alt=""/>
                <div className="trade-hero-content">
                    <div className="trade-hero-content-header">
                        <p className="trade-hero-content-header-p1">Refurbishment <span>•</span> Renovation <span>•</span> Interior fit-out</p>
                        <h2 className="trade-hero-content-header-h1">Craftsmanship that lasts.</h2>
                        <p className="trade-hero-content-header-p2">From initial planning to the finishing touches. Reliable work, clear communication and quality results in Kiel and the surrounding area.</p>
                    </div>
                    <div className="trade-hero-content-ctas">
                        <button className="trade-hero-content-cta" onClick={() => scrollToDemoSection("contact")}><span>Discuss your project</span></button>
                        <button className="trade-hero-content-cta" onClick={() => scrollToDemoSection("projects")}><span>View projects</span></button>
                    </div>
                </div>
            </section>
            <section id="trade-services" className="trade-services">
                <div className="trade-services-header">
                    <h2 className="trade-services-header-h2">Our services</h2>
                    <p className="trade-services-header-p">Everything from one team</p>
                </div>
                <div className="trade-services-card">
                    <div className="trade-services-card-arrows">
                        <ArrowLeft className="trade-services-card-arrow-left-icon" onClick={prevService}/>
                        <div className="trade-services-card-middle">
                            <div className="trade-services-card-content">
                                <div className="trade-services-card-image-container">
                                    <img className="trade-services-card-image" src={tradeService[currentService].image} alt={tradeService[currentService].title}/>
                                </div>
                                <div className="trade-services-card-info">
                                    <h2 className="trade-services-card-info-h2">{tradeService[currentService].title}</h2>
                                    <p className="trade-services-card-info-p1">{tradeService[currentService].description}</p>                                                                    
                                    <ul>
                                        {tradeService[currentService].features.map((feature) => (<li className="trade-services-card-info-li" key={feature}>{feature}</li>))}
                                    </ul>
                                    <p className="trade-services-card-info-p2">{tradeService[currentService].tag}</p>
                                </div>
                            </div>
                            <div className="trade-services-card-dots">
                                <button onClick={() => setCurrentService(0)} className={currentService === 0?"active":""}></button>
                                <button onClick={() => setCurrentService(1)} className={currentService === 1?"active":""}></button>
                                <button onClick={() => setCurrentService(2)} className={currentService === 2?"active":""}></button>
                            </div>
                        </div>
                        <ArrowRight className="trade-services-card-arrow-right-icon" onClick={nextService}/>
                    </div>
                </div>
            </section>
            <section id="projects" className="trade-projects">
                <div className="trade-projects-header">
                    <h2 className="trade-projects-header-h1">Our projects</h2>
                    <p className="trade-projects-header-p">Results you can see</p>
                </div>
                <div className="trade-projects-displays">
                    <div className="trade-projects-display">
                        <div className="trade-projects-display-before-after">
                            <img className="trade-projects-display-image" src={before1} alt="Living room before refurbishment"/>
                            <ArrowBigRight className="trade-projects-display-icon"/>
                            <img className="trade-projects-display-image" src={after1} alt="Living room after refurbishment"/>
                        </div>
                        <div className="trade-projects-display-before-after-description">
                            <h2 className="trade-projects-display-before-after-description-h2">Period property refurbishment<span>·</span>Kiel</h2>
                            <p className="trade-projects-display-before-after-description-p">Complete refurbishment of a living area</p>
                        </div>
                    </div>
                    <div className="trade-projects-display">
                        <div className="trade-projects-display-before-after">
                            <img className="trade-projects-display-image" src={before2} alt="Bathroom before refurbishment"/>
                            <ArrowBigRight className="trade-projects-display-icon"/>
                            <img className="trade-projects-display-image" src={after2} alt="Bathroom after refurbishment"/>
                        </div>
                        <div className="trade-projects-display-before-after-description">
                            <h2 className="trade-projects-display-before-after-description-h2">Bathroom refurbishment<span>·</span>Kiel</h2>
                            <p className="trade-projects-display-before-after-description-p">Modernisation of an existing bathroom</p>
                        </div>
                    </div>
                    <div className="trade-projects-display">
                        <div className="trade-projects-display-before-after">
                            <img className="trade-projects-display-image" src={before3} alt="Terrace before refurbishment"/>
                            <ArrowBigRight className="trade-projects-display-icon"/>
                            <img className="trade-projects-display-image" src={after3} alt="Terrace after refurbishment"/>
                        </div>
                        <div className="trade-projects-display-before-after-description">
                            <h2 className="trade-projects-display-before-after-description-h2">Terrace refurbishment<span>·</span>Kiel</h2>
                            <p className="trade-projects-display-before-after-description-p">Outdoor area redesign</p>
                        </div>
                    </div>
                </div>
            </section>
            <section className="trade-about-us" id="about-us">
                <div className="trade-about-us-content-container">
                    <p className="trade-about-us-content-p1">ABOUT US</p>
                    <h2 className="trade-about-us-content-h2">Craftsmanship with responsibility.</h2>
                    <p className="trade-about-us-content-p2">Nordwerk stands for quality work, honest communication and lasting solutions. From the first site visit to the final handover, we support our customers personally and reliably.</p>
                    <div className="trade-about-us-stats-container">
                        <div>
                            <h3 className="trade-about-us-stats-h3">15+ years</h3>
                            <p className="trade-about-us-stats-p">Experience</p>
                        </div>
                        <div>
                            <h3 className="trade-about-us-stats-h3">150+</h3>
                            <p className="trade-about-us-stats-p">Completed projects</p>
                        </div>
                        <div>
                            <h3 className="trade-about-us-stats-h3">Kiel +50 km</h3>
                            <p className="trade-about-us-stats-p">At your service</p>
                        </div>
                    </div>
                </div>
                <div className="trade-about-us-image-container">
                    <img className="trade-about-us-image" src={team} alt="Renovation team reviewing plans"/>
                </div>
            </section>
            <section className="trade-contact" id="contact">
                <div className="trade-contact-left">
                    <div className="trade-contact-inquiry-heading">
                        <p className="trade-contact-inquiry-heading-p1">DISCUSS YOUR PROJECT</p>
                        <h2 className="trade-contact-inquiry-heading-h2">Let's talk about your project</h2>
                        <p className="trade-contact-inquiry-heading-p2">Planning a renovation, refurbishment or interior fit-out? Tell us about your project and we will get back to you personally.</p>
                    </div>
                    <div className="trade-contact-inquiry-contact-info">
                        <div className="trade-contact-inquiry-contact-info-phone-container">
                        <Phone/>
                        <a className="trade-contact-inquiry-contact-info-a1" href="tel:+49431123456">0431 123456</a>
                        </div>
                        <div className="trade-contact-inquiry-contact-info-email-container">
                        <Mail/>
                        <a className="trade-contact-inquiry-contact-info-a2" href="mailto:info@nordwerk-kiel.de">info@nordwerk-kiel.de</a>
                        </div>
                        <p className="trade-contact-inquiry-contact-info-p">Kiel +50 km</p>
                    </div>
                </div>
                <div className="trade-contact-right">
                    <form className="trade-contact-form">
                        <h3 className="trade-contact-form-h3">Get in touch</h3>
                        <div className="trade-contact-form-inputs">
                            <label>Name:
                                <input className="trade-contact-form-input" type="text" placeholder="Enter your name"/>
                            </label>
                            <label>Email:
                                <input className="trade-contact-form-input" type="email" placeholder="Enter your email"/>
                            </label>
                            <label>Phone <em>(optional)</em>:
                                <input className="trade-contact-form-input" type="tel" placeholder="+49 431 123456"/>
                            </label>
                            <label>Project type:
                                <select className="trade-contact-form-select" defaultValue="">
                                    <option value="" disabled>Please select</option>
                                    <option>Refurbishment</option>
                                    <option>Renovation</option>
                                    <option>Interior fit-out</option>
                                    <option>Other</option>
                                </select>
                            </label>
                        </div>
                        <div className="trade-contact-form-message">
                            <label>Message: 
                                <textarea className="trade-contact-form-texarea" placeholder="Write your message..."/>
                            </label>
                        </div>
                        <button type="button" className="trade-contact-form-button">Send inquiry</button>
                    </form>
                </div>
            </section>
            <section className="trade-footer">
                <div className="trade-footer-links">
                    <div className="trade-footer-logo-container">
                        <img className="trade-footer-logo" src={logo} alt="Nordwerk Logo"/>
                        <div className="trade-footer-header">
                            <p>Refurbishment · Renovation · Interior fit-out</p>
                            <p>In Kiel and the surrounding area</p>
                        </div>
                    </div>
                    <div className="trade-footer-links-container">
                        <div className="trade-footer-links-navigation">
                            <h3 className="trade-footer-links-navigation-h3">Navigation</h3>
                            <button className="trade-footer-links-navigation-a" onClick={() => scrollToDemoSection("trade-services")}>Services</button>
                            <button className="trade-footer-links-navigation-a" onClick={() => scrollToDemoSection("projects")}>Projects</button>
                            <button className="trade-footer-links-navigation-a" onClick={() => scrollToDemoSection("about-us")}>About us</button>
                            <button className="trade-footer-links-navigation-a" onClick={() => scrollToDemoSection("contact")}>Contact</button>
                        </div>
                        <div className="trade-footer-links-contact">
                            <h3 className="trade-footer-links-contact-h3">Contact</h3>
                        <div className="trade-footer-phone-container">
                            <Phone/>
                            <a className="trade-footer-a" href="tel:+49431123456">0431 123456</a>
                        </div>
                        <div className="trade-footer-email-container">
                            <Mail/>
                            <a className="trade-footer-a" href="mailto:info@nordwerk-kiel.de">info@nordwerk-kiel.de</a>
                        </div>
                        </div>
                        <div className="trade-footer-links-legalities">
                            <h3 className="trade-footer-links-legalities-h3">Legal</h3>
                            <a className="trade-footer-links-legalities-a">Legal notice</a>
                            <a className="trade-footer-links-legalities-a">Privacy</a>
                        </div>
                    </div>
                </div>
                <div className="trade-footer-bottom">
                    <p>© 2026 Nordwerk</p>
                </div>
            </section>
        </div>
    )
}

export default HandwerkDemo;