import "./Hero.css";
import { Link } from "react-router-dom";

function Hero() {

    return (
        <section className="hero" id="loofable-home">
                <div className="hero-headline">
                    <p className="hero-eyebrow">WEB DESIGN & DEVELOPMENT · WORLDWIDE</p>
                <h1>Websites for small businesses that want to <span>stand out.</span></h1>
                </div>
                <div className="hero-support-text">
                    <p>Work directly with the person who designs and develops your website. 
                        No middlemen, no templates – just custom web design tailored to your business.
                    </p>
                </div>
                <div className="hero-CTAs">
                    <Link to="/webdesign/contact" className="hero-primary">Get a free quote</Link>
                    <Link to="/webdesign/pricing" className="hero-secondary">View pricing</Link>
                </div>
                <div className="hero-additional-info">
                    <div className="hero-info">
                        <p className="hero-info-top">One-to-one</p>
                        <p>Direct collaboration</p>
                    </div >
                    <div className="hero-info">
                        <p className="hero-info-top">100% custom</p>
                        <p>No website builders</p>
                    </div>
                    <div className="hero-info">
                        <p className="hero-info-top">Fast</p>
                        <p>Optimized load times</p>
                    </div>
                    <div className="hero-info">
                        <p className="hero-info-top">Fair</p>
                        <p>Transparent pricing</p>
                    </div>
                </div>
        </section>
    )
}

export default Hero;