import { useState, useEffect, type RefObject } from "react";
import "./RestaurantDemo.css";
import "./DemoEnglishFixes.css";
import { CircleX, Menu } from "lucide-react";
import logo from "./assets/restaurant img/antica tavola logo.png"
import restaurantImage from "./assets/restaurant img/hero/inside-dining-with-olive-tree.png";
import insideDiningWineGlass from "./assets/restaurant img/hero/inside-dining-with-wineglass.png";
import italianPizza from "./assets/restaurant img/hero/italian-pizza.png";
import outsideDining from "./assets/restaurant img/hero/outside-dining-with-wineglass.png";
import pasta from "./assets/restaurant img/hero/pasta.png";
import tiramisu from "./assets/restaurant img/hero/tiramisu.png";
import wineAndCheese from "./assets/restaurant img/hero/wine-and-cheese.png";
import appetizer from "./assets/restaurant img/unsereKueche/appetizer-tomato-cheese.png";
import lasagna from "./assets/restaurant img/unsereKueche/lasagna.png";
import margharita from "./assets/restaurant img/unsereKueche/margherita-pizza.png";
import pastaDelMar from "./assets/restaurant img/unsereKueche/pasta-del-mar.png";
import pepperPasta from "./assets/restaurant img/unsereKueche/pepper-pasta.png";
import tiramisu2 from "./assets/restaurant img/unsereKueche/tiramisu2.png";
import wineCheeseProcciutto from "./assets/restaurant img/unsereKueche/wine-cheese-procciutto.png";
import aboutUsImage from "./assets/restaurant img/unsereKueche/rustic-italian-pasta-making.png";

type RestaurantDemoProps = {
        demoScreenRef: RefObject<HTMLDivElement | null>
    }

function RestaurantDemo({demoScreenRef}: RestaurantDemoProps) {
    const [menuOpen, setMenuOpen] = useState(false);

    const heroImages = [
        restaurantImage,
        insideDiningWineGlass,
        italianPizza,
        outsideDining,
        pasta,
        tiramisu,
        wineAndCheese
    ]
    type Dish = {
        image: string;
        name: string;
        description: string;
        price: number;
    }
    const unsereKuecheDishes: Dish[] = [
        {image: appetizer, name: "Carpese Classica", description: "Buffalo mozzarella, sun-ripened tomatoes, fresh basil and olive oil.", price: 8.90},
        {image: margharita, name: "Pizza Margherita", description: "San Marzano tomatoes, fior di latte, fresh basil and olive oil.", price: 12.90},
        {image: lasagna, name: "Lasagne della Casa", description: "Homemade lasagna with beef ragù, béchamel and aged Parmesan.", price: 15.90},
        {image: pastaDelMar, name: "Pasta del Mare", description: "Fresh pasta with prawns, mussels, tomatoes, garlic and parsley.", price: 18.90},
        {image: pepperPasta, name: "Cacio e Pepe", description: "Homemade pasta with Pecorino Romano and freshly ground black pepper.", price: 14.90},
        {image: tiramisu2, name: "Tiramisù Classico", description: "Mascarpone, espresso, ladyfingers and fine cocoa, made to a traditional recipe.", price: 7.90},
        {image: wineCheeseProcciutto, name: "Tagliere Italiano", description: "Italian cheeses and cured meats with olives and homemade bread.", price: 16.90}
    ]
    const [currentImage, setCurrentImage] = useState(0);

    const reservationTimes = [
        "17:00",
        "17:30",
        "18:00",
        "18:30",
        "19:00",
        "19:30",
        "20:00",
        "20:30",
        "21:00"
    ]
    const partySize = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

    useEffect(() => {

        const interval = setInterval(() => {
                if(currentImage != (heroImages.length-1)){
                    setCurrentImage(currentImage +1)
                }else{
                    setCurrentImage(0);
                    }
        }, 5000);

        return() => {
            clearInterval(interval);
        }
    }, [currentImage])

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


    return (
        <div className="restaurant-demo restaurant-demo-en">
            <nav id="restaurant-home" className="restaurant-navbar">
                <div className="restaurant-navbar-container">
                    <img className="restaurant-navbar-logo" src={logo} alt="Antica Tavola"/>
                </div>
            </nav>
            <nav className="restaurant-navlinks">
                <div className="restaurant-navlinks-list">
                    <ul >
                        <li><button className="restaurant-navlinks-link" onClick={() => scrollToDemoSection("restaurant-home")}>Home</button></li> 
                        <li><button className="restaurant-navlinks-link" onClick={() => scrollToDemoSection("unsere-kueche")}>Our cuisine</button></li>
                        <li><button className="restaurant-navlinks-link" onClick={() => scrollToDemoSection("über-uns")}>About us</button></li>  
                        <li><button className="restaurant-navlinks-link" onClick={() => scrollToDemoSection("reservieren")}>Book a table</button></li>  
                    </ul>
                </div>
                <button className="restaurant-navlinks-menu-icon" onClick={() => setMenuOpen(true)}><Menu/></button>
            </nav>
            {menuOpen &&(
                <div className="restaurant-menu-overlay" onClick={() => setMenuOpen(false)}>
                    <div className="restaurant-menu-window" onClick={(event) => event.stopPropagation()}>
                        <img className="restaurant-menu-logo" src={logo} alt="Antica Tavola"/>
                        <div className="restaurant-menu-navlinks-list">
                            <ul >
                                <li><button className="restaurant-navlinks-link" onClick={() => {scrollToDemoSection("restaurant-home"); setMenuOpen(false)}}>Home</button></li> 
                                <li><button className="restaurant-navlinks-link" onClick={() => {scrollToDemoSection("unsere-kueche"); setMenuOpen(false)}}>Our cuisine</button></li>
                                <li><button className="restaurant-navlinks-link" onClick={() => {scrollToDemoSection("über-uns"); setMenuOpen(false)}}>About us</button></li>  
                                <li><button className="restaurant-navlinks-link" onClick={() => {scrollToDemoSection("reservieren"); setMenuOpen(false)}}>Book a table</button></li>  
                            </ul>
                        </div>
                        <div>
                            <button className="restaurant-mobile-menu-x" onClick={() => setMenuOpen(false)}><CircleX/></button>
                        </div>
                    </div>
                    
                </div>)}
            <section className="restaurant-hero">
                <div className="restaurant-hero-background">
                    {heroImages.map((image, index) => <img key={index} src={image} alt=""
                    className={index == currentImage?"restaurant-hero-image restaurant-hero-image-active":"restaurant-hero-image"}/>)}
                    <div className="restaurant-hero-content">
                        <div className="restaurant-hero-text">
                            <h2>Tradizione, servita con eleganza</h2>
                            <p>Italian cuisine, handmade pasta and selected wines, inspired by traditional Italian cooking.</p>
                        </div>
                        <div className="restaurant-hero-ctas">
                            <a className="restaurant-hero-primary" href="#reservieren" onClick={(event) => { event.preventDefault(); scrollToDemoSection("reservieren"); }}>Book a table</a>
                            <a className="restaurant-hero-secondary" href="#unsere-kueche" onClick={(event) => { event.preventDefault(); scrollToDemoSection("unsere-kueche"); }}>Explore the menu</a>
                        </div>
                    </div>
                </div>
            </section>
            <section id="unsere-kueche" className="restaurant-cuisine">
                <div className="restaurant-cuisine-heading">
                    <p className="restaurant-cuisine-heading-uppercase">Our cuisine</p>
                    <h2>Tradition meets passion</h2>
                    <p className="restaurant-cuisine-description">Homemade pasta, carefully selected ingredients and recipes that bring Italian culinary traditions to your table.</p>
                </div>
                <div className="restaurant-cuisine-dishes">
                {unsereKuecheDishes.map((dish) => (
                    <div key={dish.name} className="restaurant-cuisine-dish">
                        <img src={dish.image} className="restaurant-unsere-kueche-image" alt={dish.name}/>
                        <div className="restaurant-cuisine-dish-text">
                            <p className="restaurant-dish-name">{dish.name}</p>
                            <p className="restaurant-dish-description">{dish.description}</p>
                            <p className="restaurant-dish-price">{new Intl.NumberFormat("en-IE", {style: "currency", currency: "EUR",}).format(dish.price)}</p>
                        </div>
                    </div>))}
                    <div className="restaurant-cuisine-menu-button">
                        <a href="#unsere-kueche" onClick={(event) => { event.preventDefault(); scrollToDemoSection("unsere-kueche"); }} className="restaurant-cuisine-menu-button-h2"><strong>View the menu</strong></a>
                        <p className="restaurant-cuisine-menu-button-p"><strong>Discover more</strong></p>
                        <p className="restaurant-cuisine-menu-button-p">Antipasti, pasta, pizza, desserts and selected wines</p>
                    </div>
                </div>
            </section>
            <section id="über-uns" className="restaurant-about-us">
                    <div className="restaurant-about-us-left-side">
                        <img className="restaurant-about-us-left-side-image" src={aboutUsImage} alt="rustic-italian-pasta-making" />
                    </div>
                    <div className="restaurant-about-us-right-side">
                        <p className="restaurant-about-us-label">ABOUT US</p>
                        <h2>A little piece of Italy in the heart of the city</h2>
                        <p>At Antica Tavola, we combine warm Italian hospitality with the recipes we grew up with. We use carefully selected ingredients, homemade pasta and dishes inspired by the regions of Italy.</p>
                        <p>To us, good food means more than a meal. It means gathering around the table, sharing stories and making time for each other.</p>
                        <div className="restaurant-about-us-values-container">
                            <div className="restaurant-about-us-value">
                                <h2>Tradizione</h2>
                                <p>Recipes with a story</p>
                            </div>
                            <div className="restaurant-about-us-value">
                                <h2>Fatto a mano</h2>
                                <p>Homemade with love</p>
                            </div>
                            <div className="restaurant-about-us-value">
                                <h2>Famiglia</h2>
                                <p>Hospitality that brings people together</p>
                            </div>
                        </div>
                    </div>
            </section>
            <section id="reservieren" className="restaurant-reservation">
                <div className="restaurant-reservation-content">
                <div className="restaurant-reservation-heading">
                    <h3>Book a table</h3>
                    <h2>An evening at Antica Tavola</h2>
                    <p>Reserve your table and enjoy an evening of Italian food and hospitality.</p>
                </div>
                <div className="restaurant-reservation-form">
                    <label >Date:
                    <input className="restaurant-reservation-input" id="datePicker" type="date"/>
                    </label>
                    <label>Time: 
                    <select className="restaurant-reservation-select">
                        {reservationTimes.map((time) => <option key={time}>{time}</option>)}
                    </select>
                    </label>
                    <label>Guests: 
                    <select className="restaurant-reservation-select">
                        {partySize.map((party) => <option key={party}>{party}</option>)}
                    </select>
                    </label>
                </div>
                <div className="restaurant-reservation-submit-button-container">
                    <button type="button" className="restaurant-reservation-submit-button">Book a table</button>
                </div>
                <div className="restaurant-reservation-info">
                    <div className="restaurant-reservation-opening-hours">
                        <h2>Opening hours</h2>
                        <p>Mon–Thu 5–10 pm </p>
                        <p>Fri–Sat 5–11 pm </p>
                        <p>Sun closed</p>
                    </div>
                    <div className="restaurant-reservation-contact">
                        <h2>Contact</h2>
                        <p>0431 ...</p>
                        <p>Musterstraße 12</p>
                        <p>24103 Kiel</p>
                    </div>
                </div>
                </div>
            </section>
            <section className="restaurant-footer">
                <div className="restaurant-footer-logo-info-container">
                    <div className="restaurant-footer-logo-container">
                        <img className="restaurant-footer-logo" src={logo} alt="Antica Tavola"/>
                    </div>
                    <div className="restaurant-footer-info">
                        <div className="restaurant-footer-navigation">
                            <ul> 
                                <h3>Navigation</h3>
                                <li><button className="restaurant-navlinks-link" onClick={() => {scrollToDemoSection("unsere-kueche"); setMenuOpen(false)}}>Our cuisine</button></li>
                                <li><button className="restaurant-navlinks-link" onClick={() => {scrollToDemoSection("über-uns"); setMenuOpen(false)}}>About us</button></li>  
                                <li><button className="restaurant-navlinks-link" onClick={() => {scrollToDemoSection("reservieren"); setMenuOpen(false)}}>Book a table</button></li>  
                            </ul>
                        </div>
                        <div className="restaurant-footer-contact">
                            <h3>Contact</h3>
                            <p>Musterstraße 12</p>
                            <p>24103 Kiel</p>
                            <p>0431 ...</p>
                            <a href="mailto:info@anticatavola.de">info@anticatavola.de</a>
                        </div>
                        <div className="restaurant-footer-legal-info">
                            <h3>Legal</h3>
                            <a>Legal notice</a>
                            <a>Privacy</a>
                        </div>
                    </div>
                </div>
                <div className="restaurant-footer-bottom-line">
                    <p>© 2026 Antica Tavola. All rights reserved.</p>
                </div>
            </section>
        </div>
    )
}

export default RestaurantDemo;