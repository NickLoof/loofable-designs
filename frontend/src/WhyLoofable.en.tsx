import "./WhyLoofable.css";
import { Handshake, SlidersHorizontal, CircleDollarSign } from "lucide-react";
import browserMockup from "./assets/branding/von-der-idee-zur-webseite.png"


function WhyLoofable() {

    return (
        <section id="warum-loofable" className="why-loofable">
            <div className="why-loofable-header">
                <p>Personal. Direct. Custom.</p>
                <h2>Why Loofable WebStudio?</h2>
            </div>
            <div className="why-loofable-columns">
                <div className="why-loofable-browser-mockup-container">
                    <img className="why-loofable-browser-mockup" src={browserMockup} alt="From idea to website"/>
                </div>
                <div className="why-loofable-reasons">
                    <div className="why-loofable-reason">
                        <Handshake className="why-loofable-icon"/>
                        <div className="why-loofable-reason-text">
                            <h2>Direct collaboration</h2>
                            <p>Work directly with the person who designs and builds your website. No account managers or unnecessary middlemen.</p>
                        </div>
                    </div>
                    <div className="why-loofable-reason">
                        <SlidersHorizontal className="why-loofable-icon"/>
                        <div className="why-loofable-reason-text">
                            <h2>Custom, not off the shelf</h2>
                            <p>Your website is built around your business, rather than a pre-made template.</p>
                        </div>
                    </div>
                    <div className="why-loofable-reason">
                        <CircleDollarSign className="why-loofable-icon"/>
                        <div className="why-loofable-reason-text">
                            <h2>Clear & transparent</h2>
                            <p>You should know what you are paying for and how your website works. 
                            That is why I keep the process clear, communication direct and costs transparent.</p>
                        </div>
                    </div>
                </div>
            </div>

        </section>
    )
}

export default WhyLoofable;