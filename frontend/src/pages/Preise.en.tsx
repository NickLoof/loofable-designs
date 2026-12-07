import "./Preise.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import type { Package, AddOn } from "../types/calculator";

function Prices() {
    const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);
    const [addonQuantities, setAddonQuantities] = useState<Record<string, number>>({});
    const [selectedAddons, setSelectedAddons] = useState<AddOn[]>([]);

    
    useEffect(() => {
    document.title = "Pricing · Loofable WebStudio";

    const description = document.querySelector('meta[name="description"]');

    description?.setAttribute(
        "content",
        "Transparent pricing for custom websites, online stores and web design for independent professionals and small businesses."
    );
    }, []);


    const addOn : AddOn[] = [
        {
            name: "Additional standard page",
            price: 100,
            startingAt: false,
            allowsQuantity: true
        },
        {
            name: "Complex additional page",
            price: 150,
            startingAt: true,
            allowsQuantity: true 
        },
        {
            name: "Additional language",
            price: 250,
            startingAt: false,
            allowsQuantity: true
        },
        {
            name: "Additional gallery",
            price: 100,
            startingAt: false,
            allowsQuantity: true
        },
        {
            name: "Custom animation",
            price: 100,
            startingAt: true,
            allowsQuantity: false
        },
        {
            name: "Local SEO optimisation",
            price: 250,
            startingAt: false,
            allowsQuantity: false
        },
        {
            name: "Google Business Profile",
            price: 125,
            startingAt: false,
            allowsQuantity: false
        },
        {
            name: "Map / location integration",
            price: 50,
            startingAt: false,
            allowsQuantity: false
        },
        {
            name: "Booking system integration",
            price: 150,
            startingAt: true,
            allowsQuantity: false
        },
        {
            name: "Advanced contact / inquiry form",
            price: 100,
            startingAt: false,
            allowsQuantity: false
        }
    ]

    const packages : Package[] = [
        {
            name: "One Page",
            price: 449,
            startingAt: false,
            description: "A compact, professional website for businesses that want to present all essential information clearly on one page.",
            features: [
                "1 custom-designed content page",
                "Legal notice & privacy policy pages",
                "Custom web design",
                "Optimised for desktop, tablet & smartphone",
                "Contact form",
                "Basic search engine optimisation (SEO)",
                "Subtle animations & hover effects",
                "Website setup & launch",
                "1 month of support included"]
        },
        {
            name: "Business Starter",
            price: 649,
            startingAt: false,
            description: "Ideal for small businesses that want to professionally present their services and company across several pages.",
            features: [
                "Up to 4 custom-designed content pages",
                "Legal notice & privacy policy pages",
                "Custom web design",
                "Optimised for desktop, tablet & smartphone",
                "Contact form",
                "Basic search engine optimisation (SEO)",
                "Subtle animations & hover effects",
                "Website setup & launch",
                "1 month of support included"]
        },
        {
            name: "Business Website",
            price: 899,
            startingAt: false,
            description: "For businesses that want to present more content and offer visitors a more extensive, custom-designed website.",
            features: [
                "Up to 7 custom-designed content pages",
                "Legal notice & privacy policy pages",
                "Custom web design",
                "Optimised for desktop, tablet & smartphone",
                "Advanced contact & inquiry forms",
                "Advanced search engine optimisation (SEO)",
                "Advanced animations & interactive elements",
                "Gallery, portfolio or references section",
                "More extensive structure & content planning",
                "Website setup & launch",
                "1 month of support included"]
        },
        {
            name: "Online Store",
            price: 999,
            startingAt: true,
            description: "A custom online store for businesses that want to professionally showcase and sell products online.",
            features: [
                "Custom store design",
                "Optimised for desktop, tablet & smartphone",
                "Contact form",
                "Basic store SEO",
                "Animations & hover effects",
                "Homepage & essential store pages",
                "Product listing & categories",
                "Product detail pages",
                "Cart & checkout",
                "Secure online payment setup",
                "Setup of up to 20 products",
                "Website setup & launch",
                "1 month of support included"]
        },
        {
            name: "Custom Website",
            price: 1200,
            startingAt: true,
            description: "For custom projects that go beyond a traditional business website and require specialised technical features.",
            features: [
                "Custom project planning",
                "Legal notice & privacy policy pages",
                "Custom design & page structure",
                "Optimised for desktop, tablet & smartphone",
                "Contact form",
                "SEO tailored to project scope",
                "Custom animations & interactive elements",
                "Backend & database functionality",
                "API integrations",
                "User accounts & login areas",
                "Complex forms & workflows",
                "Custom interactive features",
                "Technical planning & development",
                "Website setup & launch",
                "1 month of support included"]
        }
    ]
    const redesignPackages: Package[] = [
        {
    name: "Website Redesign",
    price: 499,
    startingAt: true,
    description: "For businesses with an existing website that want to modernise and optimise its design, structure or technology.",
    features: [
    "Existing website analysis",
    "Design modernisation",
    "Page structure revision",
    "Optimisation for desktop, tablet & smartphone",
    "Improved usability",
    "Basic search engine optimisation (SEO)",
    "Existing contact form revision",
    "Updated animations & interactions",
    "Technical improvements",
    "Setup & launch of the redesigned website",
    "1 month of support included"]
},
        {
            name: "Custom Web Applications",
            price: null,
            startingAt: false,
            description: "For businesses that want to extend their existing website with custom features or simplify digital business processes.",
            features: [
            "Online ordering systems",
            "Appointment booking & reservations",
            "Customer portals & user accounts",
            "Custom forms",
            "Administration areas & dashboards",
            "Automatic notifications",
            "Database integrations",
            "Integration into existing websites"]
        }
]; 

    const selectedAddonsTotal = selectedAddons.reduce((sum, addon) =>{return sum + addon.price;}, 0);
    const quantityAddonsTotal = addOn.reduce((sum, addon) => {const quantity = addonQuantities[addon.name] || 0; return sum + addon.price * quantity;}, 0);
    const total = (selectedPackage?.price || 0) + selectedAddonsTotal + quantityAddonsTotal;

    const navigate = useNavigate();
    

    return(
        <>
            <div className="prices-container">
                <div className="prices-header">
                    <h1>Pricing</h1>
                    <p className="prices-header-p">Transparent. Fair. No surprises.</p>
                    <p>Know what to expect from the start. Choose a suitable package for your project and add custom features as needed.
                    </p>
                </div>
                <div className="prices-packages-heading">
                    <h2>Choose a package:
                    </h2>
                </div>
                <div className="prices-packages">
                    {packages.map((item) => (
                        <div className={`prices-package ${item.name === "Business Website" ? "bestseller" : ""} ${selectedPackage?.name === item.name 
                        ? "selected" : ""}`} key={item.name}>
                                <div className="prices-package-heading">
                                    <div className="bestseller-package-heading">
                                        <h2>{item.name}</h2>
                                        {item.name === "Business Website"&&(<p className="bestseller-p">Bestseller</p>)}
                                    </div>
                                    <h2>{item.startingAt && "From "}{new Intl.NumberFormat("en-IE", {style: "currency", currency: "EUR",}).format(item.price ?? 0)}</h2>  
                                </div>
                                <div className="prices-package-info">
                                    <p>{item.description}</p>
                                    <ul>
                                    {item.features.map((feature) => (
                                            <li key={feature}>{feature}</li>
                                        ))}
                                    </ul>
                                </div>
                                <button className="prices-package-button" onClick={() => setSelectedPackage(selectedPackage?.name === item.name? null : item)}>
                                    {selectedPackage?.name === item.name ?"Selected ✓":"Select package"}</button>
                        </div>))}
                </div>
                <div className="prices-packages-redesign">
                        <div className="prices-packages-redesign-header">
                            <h3>Already have a website?</h3>
                            <h2>Modernise & extend your website</h2>
                            <p>Does your website need a new look or extra features? I modernise existing websites and develop custom web applications to support your everyday business.</p>
                        </div>
                        <div className="prices-redesign-packages-grid">
                        {redesignPackages.map((pkg) => (
                        <div key={pkg.name} className={`prices-redesign-package ${selectedPackage?.name === pkg.name ? "selected" : ""}`}>
                            <div className="prices-package-heading">
                                <div className="bestseller-package-heading">
                                    <h2>{pkg.name}</h2>
                                    {pkg.name === "Business Website" &&(<p className="bestseller-p">Bestseller</p>)}
                                </div>
                                <h2>{pkg.price === null
                                    ? "Price on request"
                                    : (
                                    <>
                                        {pkg.startingAt && "From "}
                                        {new Intl.NumberFormat("en-IE", {
                                        style: "currency",
                                        currency: "EUR",
                                        }).format(pkg.price)}
                                    </>
                                    )}
                                </h2>  
                            </div>
                            <div className="prices-package-info">
                                <p>{pkg.description}</p>
                                <ul>
                                    {pkg.features.map((feature) => (
                                            <li key={feature}>{feature}</li>
                                        ))}
                                    </ul>
                            </div>
                            <button className="prices-package-button" onClick={() => setSelectedPackage(selectedPackage?.name === pkg.name ? null : pkg)}>
                                    {selectedPackage?.name === pkg.name ?"Selected ✓": pkg.price === null 
                                    ?"Request a quote":"Select package"}</button>
                        </div>
                        ))} 
                        </div>    
                    </div>
                    <div className="prices-addons-heading">
                        <h3>Your website. Your extras.</h3>
                        <h2>Optional add-ons</h2>
                        <p>Enhance your chosen package with the features your website needs.</p>
                    </div>
                        {selectedPackage === null && (<p className="addons-hint"> Select a package first to add optional features.</p>)}
                    <div className="prices-addon-packages">
                        {addOn.map((addon) => (
                        <div key={addon.name} className={`prices-addon-package ${selectedPackage === null ? "addon-disabled" : ""}`}>
                            <div className="prices-addon-top">
                            <h2>{addon.name}</h2>
                            <h2 className="prices-addon-price">{addon.startingAt && "From "}{new Intl.NumberFormat("en-IE", {style: "currency", currency: "EUR",}).format(addon.price)}</h2>
                            </div>
                            <div className="prices-addon-bottom">
                                {addon.allowsQuantity?(
                                    <div className="prices-addon-button">
                                        <button disabled={selectedPackage === null} onClick={() => setAddonQuantities((prev) => ({...prev, [addon.name]: Math.max(0, (prev[addon.name] || 0) - 1)}))}>-</button>
                                        <p>{addonQuantities[addon.name] || 0}</p>
                                        <button disabled={selectedPackage === null} onClick={() => setAddonQuantities((prev) => ({...prev, [addon.name]: (prev[addon.name] || 0) + 1}))}>+</button>
                                    </div>)
                                    :(<button disabled={selectedPackage === null} onClick={() => setSelectedAddons((prev) => prev.some((item) => item.name === addon.name)
                                        ? prev.filter((item) => item.name !== addon.name)
                                        :[...prev, addon])} className={selectedAddons.some((item) => item.name === addon.name)?"prices-addon-button prices-addon-button-active"
                                            :"prices-addon-button"}>{selectedAddons.some((item) => item.name === addon.name)
                                    ?"Added ✓":"Add"}</button>)}
                            </div>
                        </div>))}
                    </div>
            </div>
                    <div className="prices-calculator-section">
                        <div className="prices-calculator-container">
                            <div className="prices-selected-package">
                                <h2>1. Selected package: </h2>
                                <div className="prices-selected-package-name-price">
                                    <h3>{selectedPackage?.name}</h3>
                                    <h3>{selectedPackage?.price === null
                                        ? "Price on request"
                                        : new Intl.NumberFormat("en-IE", {style: "currency", currency: "EUR",}).format(selectedPackage?.price ?? 0)}</h3>
                                </div>
                            </div>
                            <div className="prices-selected-addon">
                                <h2>2. Selected add-ons: </h2>
                                {addOn.filter((item) => (addonQuantities[item.name] || 0) > 0).map((item) => (
                                    <div key={item.name} className="prices-selected-package-quantity-name-price">
                                            <h3>{item.name} x {addonQuantities[item.name]}</h3>
                                            <h3>+{new Intl.NumberFormat("en-IE", {style: "currency", currency: "EUR",}).format((addonQuantities[item.name] || 0) * item.price)}</h3>
                                    </div>))}
                                {selectedAddons.map((addon) => (
                                <div className="prices-selected-package-name-price" key={addon.name}>
                                    <h3>{addon.name}</h3>
                                    <h3 className="prices-selected-package-price">+{new Intl.NumberFormat("en-IE", {style: "currency", currency: "EUR",}).format(addon.price)}</h3>
                                </div>
                                ))}
                            </div>
                            <div className="prices-calculator-sum-header">
                                <h2>3. Estimated investment</h2>
                                <p>Non-binding estimate. Your final quote will be confirmed after an initial consultation.</p>
                                {selectedPackage === null &&(<h2>Please select a package first!</h2>) }
                            </div>
                            <div className="prices-calculator-sum-body">
                                {selectedPackage && (
                                <h3>{selectedPackage.price === null
                                    ? "Custom quote required"
                                    : `Approx. ${new Intl.NumberFormat("en-IE", {style: "currency", currency: "EUR",}).format(total)}`}
                                </h3>)}
                            </div>
                            <button className="prices-calculator-cta" onClick={() => navigate("/webdesign/contact", {state: {selectedPackage, selectedAddons, addonQuantities, total}})}>
                                {selectedPackage?.price === null
                                ? "Request a custom quote"
                                : "Continue to inquiry form"}
                            </button>
                        </div>
                    </div>
        </>
    )
}

export default Prices;