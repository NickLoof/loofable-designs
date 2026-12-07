import "./CTA.css"
import { Link } from "react-router-dom";

function CTA () {
    return (
        <section className="cta-container">
            <h2>Ready for your new website?</h2>
            <p>Let’s find the right solution for your business.</p>
            <Link to="/webdesign/contact" className="cta-button">Request a free quote</Link>
        </section>
    )
}

export default CTA;