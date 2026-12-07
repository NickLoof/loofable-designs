import "./Services.css";
import {GlobeCode, WandSparkles, Store, ShieldHalf} from "lucide-react";

function Services() {

    return(
        <section className="services" id="leistungen">
            <div className="services-headline">
                <h2 className="services-headline-h2">Everything your business needs to succeed online</h2>
            </div>
            <div className="services-support-text">
                <p>Custom web design for freelancers and small businesses worldwide – 
                    from modern business websites to tailored online stores.</p>
            </div>
            <div className="services-cards">
                <div className="services-card">
                    <GlobeCode className="services-icon"/>
                    <h3 className="services-card-h3">Business websites</h3>
                    <p className="services-card-p">Modern, custom websites for tradespeople, salons, photographers and local service providers – designed 
                        to present your business professionally and turn visitors into inquiries.
                    </p>
                    <ul>
                        <li>Custom design & branding</li>
                        <li>Optimized for phones & tablets</li>
                        <li>Local SEO fundamentals</li>
                    </ul>
                </div>
                <div className="services-card">
                    <WandSparkles className="services-icon"/>
                    <h3 className="services-card-h3">Website redesigns</h3>
                    <p className="services-card-p">Does your existing website look outdated, load slowly or work poorly on phones? 
                       I can modernize both its design and technology.
                    </p>
                    <ul>
                        <li>Modern UI/UX redesign</li>
                        <li>Performance optimization</li>
                        <li>Content updates & migration</li>
                    </ul>
                </div>
                <div className="services-card">
                    <Store className="services-icon"/>
                    <h3 className="services-card-h3">Online stores</h3>
                    <p className="services-card-p">From the first product to secure checkout: custom stores for digital and physical products, tailored to your business.
                    </p>
                    <ul>
                        <li>Product management</li>
                        <li>Stripe & PayPal integration</li>
                        <li>Secure checkout</li>
                        <li>Simple inventory management</li>
                    </ul>
                </div>
                <div className="services-card">
                    <ShieldHalf className="services-icon"/>
                    <h3 className="services-card-h3">Maintenance & support</h3>
                    <p className="services-card-p">A website is not suddenly finished after launch. 
                        I continue to help with updates, changes and technical issues.
                    </p>
                    <ul>
                        <li>Regular updates & maintenance</li>
                        <li>Small content changes</li>
                        <li>Troubleshooting & technical support</li>
                        <li>Performance & security checks</li>
                    </ul>
                </div>
            </div>
        </section>
    )
}

export default Services;