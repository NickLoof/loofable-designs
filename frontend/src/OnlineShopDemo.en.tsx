import "./OnlineShopDemo.css";
import "./DemoEnglishFixes.css";
import logo from "./assets/shop img/northbound-logo.svg";
import summitDaypack from "./assets/shop img/summitDaypack.png";
import trailBottle from "./assets/shop img/trailBottle.png";
import alpineFleece from "./assets/shop img/alpineFleece.png";
import campfireMug from "./assets/shop img/campfireMug.png";
import ridgeCap from "./assets/shop img/ridgeCap.png";
import basecampBlanket from "./assets/shop img/basecampBlanket.png";
import pathfinderBackpack from "./assets/shop img/pathfinderBackpack.png";
import beaconLantern from "./assets/shop img/beaconLantern.png";
import explorerTee from "./assets/shop img/explorerTee.png";
import summitThermos from "./assets/shop img/summitThermos.png";
import trailOrganizer from "./assets/shop img/trailOrganizer.png";
import weekendDuffel from "./assets/shop img/weekendDuffel.png";
import { Search, ChevronDown, Heart, User, ShoppingCart, ArrowBigRight, Star, Truck, RotateCcw, ShieldCheck, Mountain, CircleX, Eye, EyeClosed, Trash, CircleCheck, Menu } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useState, useRef, useEffect, type RefObject } from "react";
import hero from "./assets/shop img/hero.png";
import backpacks from "./assets/shop img/category-backpacks.png";
import bottles from "./assets/shop img/category-bottles.png";
import outdoorCamping from "./assets/shop img/category-outdoor-camping.png";
import accessories from "./assets/shop img/category-accessories.png";
import promoImage from "./assets/shop img/promo-image.png";
import { createPortal } from "react-dom";


    type OnlineShopDemoProps = {
        demoScreenRef: RefObject<HTMLDivElement | null>
    }

function OnlineShopDemo({demoScreenRef}: OnlineShopDemoProps) {
    type Product = {
        id: number;
        name: string;
        category: string;
        price: number;
        oldPrice: number | null;
        image: string;
        description: string;
        rating: number;
        reviews: number;
        stock: number;
        featured: boolean;
        colors: string[];
    }
    const products: Product[] = [
        {
            id: 1,
            name: "Summit daypack",
            category: "Backpacks",
            price: 79.90,
            oldPrice: null,
            image: summitDaypack,
            description: "Lightweight daypack with a padded back and water-resistant exterior.",
            rating: 4.8,
            reviews: 124,
            stock: 18,
            featured: true,
            colors: ["Forest", "Sand", "Black"]
        },
        {
            id: 2,
            name: "Trail water bottle",
            category: "Water bottles",
            price: 29.90,
            oldPrice: null,
            image: trailBottle,
            description: "Double-walled stainless steel bottle for hot and cold drinks on the go.",
            rating: 4.7,
            reviews: 86,
            stock: 0,
            featured: true,
            colors: ["Sage", "Black", "Stone"]
        },
        {
            id: 3,
            name: "Alpine fleece pullover",
            category: "Clothing",
            price: 64.90,
            oldPrice: 79.90,
            image: alpineFleece,
            description: "Soft fleece pullover for cool evenings around the campfire or on the trail.",
            rating: 4.9,
            reviews: 203,
            stock: 11,
            featured: true,
            colors: ["Rust", "Forest", "Cream"]
        },
        {
            id: 4,
            name: "Camping mug",
            category: "Camping",
            price: 18.90,
            oldPrice: null,
            image: campfireMug,
            description: "Durable enamel mug for morning coffee and tea under the open sky.",
            rating: 4.6,
            reviews: 67,
            stock: 42,
            featured: false,
            colors: ["Cream", "Forest"]
        },
        {
            id: 5,
            name: "Ridge outdoor cap",
            category: "Accessories",
            price: 24.90,
            oldPrice: null,
            image: ridgeCap,
            description: "Adjustable outdoor cap made from durable cotton with an embroidered NORTHBOUND logo.",
            rating: 4.5,
            reviews: 48,
            stock: 26,
            featured: false,
            colors: ["Forest", "Sand", "Black"]
        },
        {
            id: 6,
            name: "Basecamp camping blanket",
            category: "Camping",
            price: 54.90,
            oldPrice: 69.90,
            image: basecampBlanket,
            description: "Warm, compact blanket for camping, van life and relaxing evenings outdoors.",
            rating: 4.9,
            reviews: 151,
            stock: 7,
            featured: true,
            colors: ["Rust", "Olive"]
        },
        {
            id: 7,
            name: "Pathfinder hiking backpack",
            category: "Backpacks",
            price: 119.90,
            oldPrice: null,
            image: pathfinderBackpack,
            description: "Spacious 35-litre backpack with multiple compartments for longer day trips.",
            rating: 4.8,
            reviews: 97,
            stock: 9,
            featured: false,
            colors: ["Forest", "Black"]
        },
        {
            id: 8,
            name: "Beacon LED lantern",
            category: "Camping",
            price: 39.90,
            oldPrice: null,
            image: beaconLantern,
            description: "Rechargeable LED lantern with warm light and continuously adjustable brightness.",
            rating: 4.7,
            reviews: 112,
            stock: 21,
            featured: false,
            colors: ["Black", "Sand"]
        },
        {
            id: 9,
            name: "Explorer T-shirt",
            category: "Clothing",
            price: 32.90,
            oldPrice: null,
            image: explorerTee,
            description: "Simple cotton T-shirt with a small NORTHBOUND print for everyday wear and adventures.",
            rating: 4.4,
            reviews: 39,
            stock: 31,
            featured: false,
            colors: ["Cream", "Forest", "Charcoal"]
        },
        {
            id: 10,
            name: "Summit insulated bottle",
            category: "Water bottles",
            price: 34.90,
            oldPrice: 42.90,
            image: summitThermos,
            description: "Insulated flask with a cup lid for long days in cold weather.",
            rating: 4.8,
            reviews: 73,
            stock: 14,
            featured: false,
            colors: ["Black", "Rust"]
        },
        {
            id: 11,
            name: "Organizer Trail",
            category: "Accessories",
            price: 22.90,
            oldPrice: null,
            image: trailOrganizer,
            description: "Compact pouch for cables, tools and small gear.",
            rating: 4.5,
            reviews: 31,
            stock: 28,
            featured: false,
            colors: ["Olive", "Black"]
        },
        {
            id: 12,
            name: "Weekend travel bag",
            category: "Bags",
            price: 89.90,
            oldPrice: null,
            image: weekendDuffel,
            description: "Durable 40-litre travel bag for weekend trips and spontaneous adventures.",
            rating: 4.9,
            reviews: 89,
            stock: 12,
            featured: true,
            colors: ["Forest", "Sand"]
        }
    ];
    type PriceFilter =
    | "Under €30"
    | "€30 – €60"
    | "€60 – €100"
    | "Over €100";


    const [inputValue, setInputValue] = useState("");
    const [isSearching, setIsSearching] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [shopOpen, setShopOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [selectedPrice, setSelectedPrice] = useState<PriceFilter | null>(null);
    const [availability, setAvailability] = useState(false);
    const [storyOpen, setStoryOpen] = useState(false);
    const [loginOpen, setLoginOpen] = useState(false);
    const [cartOpen, setCartOpen] = useState(false);
    const [loginEmail, setLoginEmail] = useState("");
    const [loginPassword, setLoginPassword] = useState("");
    const [signupOpen, setSignupOpen] = useState(false);
    const [signupFirstName, setSignupFirstName] = useState("");
    const [signupLastName, setSignupLastName] = useState("");
    const [signupEmail, setSignupEmail] = useState("");
    const [signupPassword, setSignupPassword] = useState("");
    const [signupPasswordConfirm, setSignupPasswordConfirm] = useState("");
    const [showLoginPassword, setShowLoginPassword] = useState(false);
    const [showSignupPassword, setShowSignupPassword] = useState(false);
    const [showSignupConfirmPassword, setShowSignupConfirmPassword] = useState(false);
    const [signupPasswordError, setSignupPasswordError] = useState("");
    const [signupEmptyFieldError, setSignupEmptyFieldError] = useState("");
    const [signupSuccessOpen, setSignupSuccessOpen] = useState(false);
    const [cart, setCart] = useState<CartItem[]>([]);
    const [checkoutOpen, setCheckoutOpen] = useState(false);
    const [checkoutError, setCheckoutError] = useState("");
    const [checkoutSuccessOpen, setCheckoutSuccessOpen] = useState(false);
    const [checkoutForm, setCheckoutForm] = useState({
        email: "",
        firstName: "",
        lastName: "",
        street: "",
        houseNumber: "",
        postalCode: "",
        city: "",
        country: "",
    });
    const [shippingMethod, setShippingMethod] = useState("standard");
    const [paymentMethod, setPaymentMethod] = useState("");
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [filtersOpen, setFiltersOpen] = useState(false);

    const countries = [
        "Germany",
        "Austria",
        "Switzerland",
        "Netherlands",
        "Belgium",
        "France",
        "Denmark",
        "Poland",
        "Italy",
        "Spain"
    ]
    const shippingCost = shippingMethod === "standard" ? 4.90 : 9.90;
    

    

    type TrustItem = {
        title: string,
        description: string,
        icon: LucideIcon
    }

    interface CartItem extends Product{quantity: number;}

    function addToCart(product: Product){
        const itemInCart = cart.some((item) => item.id === product.id)

            if(itemInCart){
            setCart(cart.map((item) => {
                if(item.id === product.id){
                    return {...item, quantity: item.quantity + 1}; 
                }
                return item;
            })
        );
        }else{
            setCart([...cart, {...product, quantity: 1}]);
        }
    }

    const subTotal = cart.reduce((total, item) => {
        return total + (item.price * item.quantity)
    }, 0);

    function increaseQuantity(id: number){
        setCart(cart.map((item) => {
                if(item.id === id){
                    return {...item, quantity: item.quantity + 1}; 
                }
                return item;
            })
        );
    }
    function decreaseQuantity(id: number) {

    const itemToDecrease = cart.find((item) => item.id === id);

    if (itemToDecrease?.quantity === 1) {
        setCart(cart.filter((item) => item.id !== id));
    } else {
        setCart(
            cart.map((item) => {
                if (item.id === id) {
                    return {...item, quantity: item.quantity - 1};
                }
                return item;
            })
        );
    }
}
    
    

    function removeFromCart(id: number){
        setCart(cart.filter((item) => item.id !== id))
    }

    const cartCount = cart.reduce((total, item) => {
        return total + item.quantity;
    }, 0)

    const trustItems: TrustItem[] = [
        {
            title: "Free shipping",
            description: "Orders over €75",
            icon: Truck
        },
        {
            title: "30-day returns",
            description: "Simple & hassle-free",
            icon: RotateCcw
        },
        {
            title: "Secure payments",
            description: "Protected checkout",
            icon: ShieldCheck
        },
        {
            title: "Made for the outdoors",
            description: "Durable gear",
            icon: Mountain
        }
    ]
    const filteredProducts = products.filter(product => (product.name.toLowerCase().includes(inputValue.toLowerCase())) ||
        product.category.toLowerCase().includes(inputValue.toLowerCase()));

    const searchRef = useRef<HTMLDivElement>(null);
    const shopRef = useRef<HTMLDivElement>(null);
    const storyRef = useRef<HTMLDivElement>(null);
    const loginRef = useRef<HTMLDivElement>(null);
    const cartRef = useRef<HTMLDivElement>(null);
    const signupRef = useRef<HTMLDivElement>(null);
    const checkoutRef = useRef<HTMLDivElement>(null);
    const checkoutSuccessRef = useRef<HTMLDivElement>(null);
    const filtersOpenRef = useRef<HTMLDivElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {

            if (
                searchRef.current &&
                !searchRef.current.contains(event.target as Node)
            ) {
                setIsSearching(false);
            }
            if (
                shopRef.current &&
                !shopRef.current.contains(event.target as Node)
            ) {
                setDropdownOpen(false);
            }
            if (
                storyRef.current &&
                !storyRef.current.contains(event.target as Node)
            ){
                setStoryOpen(false);
            }
            if (
                loginRef.current &&
                !loginRef.current.contains(event.target as Node)
            ){
                setLoginOpen(false);
                resetLoginForm();
            }
            if (
                cartRef.current &&
                !cartRef.current.contains(event.target as Node)
            ){
                setCartOpen(false);
            }
            if (
                signupRef.current &&
                !signupRef.current.contains(event.target as Node)
            ){
                setSignupOpen(false);
                resetSignupForm();
                
            }if(
                checkoutRef.current &&
                !checkoutRef.current.contains(event.target as Node)
            ){
                setCheckoutOpen(false);
            }
            if(
                checkoutSuccessRef.current &&
                !checkoutSuccessRef.current.contains(event.target as Node)
            ){
                setCheckoutSuccessOpen(false);
            }
            if(
                filtersOpenRef.current &&
                !filtersOpenRef.current.contains(event.target as Node)
            ){
                setFiltersOpen(false);
            }
            if(
                menuRef.current &&
                !menuRef.current.contains(event.target as Node)
            ){
                setMobileMenuOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    
    const categories = [...new Set(products.map(product => product.category))];
    const shopProducts = selectedCategory === null ? products : products.filter(product => product.category === selectedCategory);
    const filteredPriceShopProducts = shopProducts.filter((product) => {if(selectedPrice === "Under €30"){
                                        return product.price < 30;
                                        }else if(selectedPrice === "€30 – €60"){
                                            return product.price >= 30 && product.price < 60;
                                        }else if(selectedPrice === "€60 – €100"){
                                            return product.price >= 60 && product.price < 100;
                                        }else if(selectedPrice === "Over €100"){
                                            return product.price >= 100;
                                        }else{
                                            return true;
                                        }
                                    })
    const productsToDisplay = filteredPriceShopProducts.filter((product => {if (availability){
                                                                                return product.stock > 0;
                                                                            }else{
                                                                                return true;
                                                                            }
                                                                            }));

function resetSignupForm() {
    setSignupFirstName("");
    setSignupLastName("");
    setSignupEmail("");
    setSignupPassword("");
    setSignupPasswordConfirm("");

    setSignupEmptyFieldError("");
    setSignupPasswordError("");
    
}
function resetLoginForm() {
    setLoginEmail("");
    setLoginPassword("");
}

    function handleSignupSubmit(event: React.SubmitEvent<HTMLFormElement>){
        event.preventDefault();

        setSignupEmptyFieldError("");
        setSignupPasswordError("");

        if(signupFirstName === "" || signupLastName === "" || signupEmail === "" || signupPassword === "" || signupPasswordConfirm === ""){
            setSignupEmptyFieldError("Please complete all fields");
            return;
        }
        if(signupPassword !== signupPasswordConfirm){
            setSignupPasswordError("Passwords do not match.")
            return;
        }
        

        setSignupOpen(false);
        setSignupSuccessOpen(true);
        resetSignupForm();
    }

    function handleCheckoutSubmit(event: React.SubmitEvent<HTMLFormElement>){
        event.preventDefault();
        

        if(checkoutForm.email === "" || checkoutForm.firstName === "" || checkoutForm.lastName === "" || checkoutForm.street === "" || checkoutForm.houseNumber === "" || 
            checkoutForm.postalCode === "" || checkoutForm.city === "" || checkoutForm.country === "" || shippingMethod === "" || paymentMethod === ""){
                setCheckoutError("Please complete all fields");
                return;
            }
            setCheckoutOpen(false);
            setCheckoutSuccessOpen(true);
            setCheckoutForm({
            email: "",
            firstName: "",
            lastName: "",
            street: "",
            houseNumber: "",
            postalCode: "",
            city: "",
            country: "",
            });
            setShippingMethod("standard");
            setPaymentMethod("");
            setCart([]);
    }
    

    const total = subTotal + shippingCost;

    function ShopFilters() {
        return (
            <div className="online-shop-shop-content-filter-container">
                        <div className="online-shop-shop-content-filters">
                            <h2>Category</h2>
                            <ul className="online-shop-shop-content-filters-list">
                                <li><button className={selectedCategory === null
                                    ?"online-shop-shop-content-filtered-category-active online-shop-shop-content-filtered-category"
                                    :"online-shop-shop-content-filtered-category"}
                                    onClick={() => setSelectedCategory(null)}>All products</button></li>
                                {categories.map((category) => (<li key={category}>
                                    <button className={selectedCategory === category
                                    ?"online-shop-shop-content-filtered-category-active online-shop-shop-content-filtered-category"
                                    :"online-shop-shop-content-filtered-category"}
                                    onClick={() => setSelectedCategory(selectedCategory === category
                                        ? null : category)}>{category}</button></li>))}
                            </ul>
                        </div>
                        <div className="online-shop-shop-content-filters">
                            <h2>Price</h2>
                            <ul>
                                <li><button onClick={() => setSelectedPrice(selectedPrice === "Under €30"
                                ? null : "Under €30")} className={selectedPrice === "Under €30"
                                ?"online-shop-shop-content-filtered-price-active online-shop-shop-content-filtered-price"
                                :"online-shop-shop-content-filtered-price"}>Under €30</button></li>
                                <li><button onClick={() => setSelectedPrice(selectedPrice === "€30 – €60"
                                ? null : "€30 – €60")} className={selectedPrice === "€30 – €60"
                                ?"online-shop-shop-content-filtered-price-active online-shop-shop-content-filtered-price"
                                :"online-shop-shop-content-filtered-price"}>€30 – €60</button></li>
                                <li><button onClick={() => setSelectedPrice(selectedPrice === "€60 – €100"
                                ? null : "€60 – €100")} className={selectedPrice === "€60 – €100"
                                ?"online-shop-shop-content-filtered-price-active online-shop-shop-content-filtered-price"
                                :"online-shop-shop-content-filtered-price"}>€60 – €100</button></li>
                                <li><button onClick={() => setSelectedPrice(selectedPrice === "Over €100"
                                ? null : "Over €100")} className={selectedPrice === "Over €100"
                                ?"online-shop-shop-content-filtered-price-active online-shop-shop-content-filtered-price"
                                :"online-shop-shop-content-filtered-price"}>Over €100</button></li>
                            </ul>
                        </div>
                        <div className="online-shop-shop-content-filters">
                            <h2>Availability</h2>
                            <ul>
                                <li><button onClick={() => setAvailability(!availability)} className={availability
                                ?"online-shop-shop-content-filtered-availability-active online-shop-shop-content-filtered-availability"
                                :"online-shop-shop-content-filtered-availability"}>In stock</button></li>
                            </ul>
                        </div>
                        <button className="online-shop-shop-content-clear-filter-button" 
                        onClick={() => {setAvailability(false); setSelectedPrice(null); setSelectedCategory(null)}}>Reset filters</button>
                    </div>
        )
    }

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
        <div className="online-shop-demo online-shop-demo-en" id="home">
            <div className="online-shop-topbar">
                <div className="online-shop-topbar-top">
                    <div className="online-shop-topbar-logo-container">
                        <img className="online-shop-topbar-logo" src={logo} alt="Northbound Logo" />
                    </div>
                    <div className="online-shop-topbar-search-container">
                        <div ref={searchRef} className="online-shop-topbar-search-wrapper">
                            <Search className="online-shop-search-icon" />
                            <input className="online-shop-topbar-searchbar" placeholder="Search shop ..." value={inputValue}
                                onChange={(event) => { setInputValue(event.target.value); setIsSearching(event.target.value !== "") }} />
                            {isSearching && (
                                <div className="online-shop-topbar-search-dropdown">
                                    {filteredProducts.length > 0 ? filteredProducts.map((product) => (
                                        <div key={product.id} className="online-shop-topbar-search-dropdown-item">
                                            <img className="online-shop-topbar-search-dropdown-image" src={product.image} alt={product.name} />
                                            <div className="online-shop-topbar-search-dropdown-text">
                                                <h3>{product.name}</h3>
                                                <p>{product.category}</p>
                                                <h3>{new Intl.NumberFormat("en-IE", {style: "currency", currency: "EUR",}).format(product.price)}€</h3>
                                            </div>
                                        </div>)) : <p>No products found.</p>}
                                </div>)}
                        </div>
                    </div>
                </div>
            </div>
                <div className="online-shop-topbar-bottom">
                    <div className="online-shop-navbar">
                        <div className="online-shop-navbar-left">
                            <div ref={shopRef} className="online-shop-shop-wrapper">
                                <button className="online-shop-navbar-shop-dropdown-button" onClick={() => setDropdownOpen(!dropdownOpen)}>Shop<ChevronDown /></button>
                                {dropdownOpen &&
                                    <div className="online-shop-navbar-shop-dropdown">
                                        <h2 className="online-shop-navbar-shop-dropdown-header">Explore our products:</h2>
                                        <button className="online-shop-navbar-shop-dropdown-category-button" onClick={() => 
                                            {setShopOpen(true); 
                                            setSelectedCategory(null);
                                            setDropdownOpen(false);
                                            }}>All products</button>
                                        <div className="online-shop-navbar-shop-dropdown-category-button-wrapper">{categories.map((category) => (
                                            <button key={category} className="online-shop-navbar-shop-dropdown-category-button" onClick={() => 
                                            {setShopOpen(true); 
                                            setSelectedCategory(category);
                                            setDropdownOpen(false);
                                            }}>{category}</button>))}
                                        </div>
                                    </div>}
                            </div>
                            <button onClick={() => {setShopOpen(false); scrollToDemoSection("home");}} className="online-shop-navbar-button">Home</button>
                            <button onClick={() => {setShopOpen(false); scrollToDemoSection("popular");}} className="online-shop-navbar-button">Popular categories</button>
                            <button onClick={() => {setShopOpen(false); scrollToDemoSection("bestseller");}} className="online-shop-navbar-button">Bestsellers</button>
                            <button onClick={() => {setShopOpen(false); scrollToDemoSection("promo");}} className="online-shop-navbar-button">Northbound</button>
                        </div>
                        <div className="online-shop-navbar-right">
                            <Heart className="online-shop-navbar-right-icon" />
                            <User className="online-shop-navbar-right-icon" onClick={() => setLoginOpen(true)} />
                            <div className="online-shop-cart-icon-wrapper">
                                <ShoppingCart className="online-shop-navbar-right-icon" onClick={() => setCartOpen(true)} />
                                {cartCount > 0 && (<span className="online-shop-cart-badge">{cartCount}</span>)}
                            </div>
                            <button className="online-shop-mobile-menu-button" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}><Menu /></button>
                            {mobileMenuOpen && demoScreenRef.current && createPortal(
                                <div className="online-shop-overlay">
                                    <div ref={menuRef} className="online-shop-menu-window">
                                        <div className="online-shop-menu-logo-wrapper">
                                            <img className="online-shop-topbar-logo" src={logo} alt="Northbound Logo" />
                                        </div>
                                        <div className="online-shop-menu-links">
                                            <button className="online-shop-menu-shop-button" onClick={() => {setShopOpen(true); setMobileMenuOpen(false)}}>Shop</button>
                                            <a onClick={() => {setShopOpen(false); setMobileMenuOpen(false)}} className="online-shop-menu-button" href="#home">Home</a>
                                            <a onClick={() => {setShopOpen(false); setMobileMenuOpen(false)}} className="online-shop-menu-button" href="#popular">Popular categories</a>
                                            <a onClick={() => {setShopOpen(false); setMobileMenuOpen(false)}} className="online-shop-menu-button" href="#bestseller">Bestsellers</a>
                                            <a onClick={() => {setShopOpen(false); setMobileMenuOpen(false)}} className="online-shop-menu-button" href="#promo">Northbound</a>
                                        </div>
                                        <button className="online-shop-close-menu-button" onClick={() => setMobileMenuOpen(false)}><CircleX/></button>
                                    </div>
                                </div>
                                , demoScreenRef.current)}
                            {loginOpen&& demoScreenRef.current && createPortal(
                                <div className="online-shop-overlay">
                                    <div ref={loginRef} className="online-shop-login-window">
                                        <div className="online-shop-login-content">
                                        <h2>Welcome back!</h2>
                                        <h3>Sign in to your account.</h3>
                                        <form className="online-shop-login-form">
                                            <fieldset>
                                                <legend>Login</legend>
                                                <label htmlFor="login-email-input">Email</label>
                                                <input id="login-email-input" type="email" placeholder="Enter your email" value={loginEmail} onChange={(event) => 
                                                    setLoginEmail(event.target.value)} className="online-shop-login-email-input"/>
                                                <label htmlFor="login-password-input">Password</label>
                                                <div className="online-shop-login-password-container">
                                                    <input className="online-shop-login-password" id="login-password-input" 
                                                    type={showLoginPassword?"Text":"password"} placeholder="Enter password" value={loginPassword} 
                                                    onChange={(event) => setLoginPassword(event.target.value)}/>
                                                    {!showLoginPassword?(<button className="online-shop-login-closedeye-button" onClick={() => 
                                                    setShowLoginPassword(!showLoginPassword)}><EyeClosed/></button>)
                                                    :(<button className="online-shop-login-eye-button" onClick={() => setShowLoginPassword(!showLoginPassword)}><Eye/></button>)}
                                                </div>
                                                <a className="online-shop-login-forgot-password">Forgot password?</a>
                                                <button type="button" className="online-shop-login-button" onClick={() => resetLoginForm()}>Sign in</button>
                                            </fieldset>
                                        </form>
                                        <div className="online-shop-login-outside-form">
                                        <h3>No account yet?</h3>
                                        <button className="online-shop-to-signup-button" onClick={() => {setLoginOpen(false); setSignupOpen(true); resetLoginForm()}}>Create account</button>
                                        </div>
                                        <button className="online-shop-close-login-button" onClick={() => {setLoginOpen(false); resetSignupForm(); resetLoginForm();}}><CircleX/></button>
                                    </div>
                                    </div>
                                </div>, demoScreenRef.current)}
                                {signupOpen&& demoScreenRef.current && createPortal(
                                    <div className="online-shop-overlay"> 
                                        <div ref={signupRef} className="online-shop-signup-window">
                                            <div className="online-shop-signup-window-content">
                                            <form className="online-shop-signup-form" onSubmit={handleSignupSubmit}>
                                                <fieldset>
                                                    <legend>Create account</legend>
                                                    <label htmlFor="firstname-input">First name</label>
                                                    <input id="firstname-input" type="text" value={signupFirstName} placeholder="First name" onChange={(event) => 
                                                        setSignupFirstName(event.target.value)}/>
                                                    <label htmlFor="lastname-input">Last name</label> 
                                                    <input id="lastname-input" type="text" value={signupLastName} placeholder="Last name" onChange={(event) => 
                                                        setSignupLastName(event.target.value)}/>
                                                    <label htmlFor="signup-email-input">Email</label>
                                                    <input id="signup-email-input" type="email" value={signupEmail} placeholder="Enter your email" onChange={(event) => 
                                                        setSignupEmail(event.target.value)}/>
                                                    <label htmlFor="signup-password-input">Password</label>
                                                    <div className="online-shop-signup-password-container">
                                                        <input id="signup-password-input" type={showSignupPassword?"Text":"password"} value={signupPassword} placeholder="Enter password" onChange={(event) => 
                                                        setSignupPassword(event.target.value)}/>
                                                        {!showSignupPassword?(<button className="online-shop-signup-closedeye-button" onClick={() => 
                                                        setShowSignupPassword(!showSignupPassword)}><EyeClosed/></button>)
                                                        :(<button className="online-shop-signup-eye-button" onClick={() => setShowSignupPassword(!showSignupPassword)}><Eye/></button>)}
                                                    </div>
                                                    <label htmlFor="signup-password-confirm">Confirm password</label>
                                                    <div className="online-shop-signup-confirm-password-container">
                                                        <input id="signup-password-confirm" type={showSignupConfirmPassword?"Text":"password"} 
                                                        value={signupPasswordConfirm} placeholder="Re-enter password" 
                                                        onChange={(event) => setSignupPasswordConfirm(event.target.value)}/>
                                                        {!showSignupConfirmPassword?(<button className="online-shop-signup-confirm-closedeye-button" onClick={() => 
                                                        setShowSignupConfirmPassword(!showSignupConfirmPassword)}><EyeClosed/></button>)
                                                        :(<button className="online-shop-signup-confirm-eye-button" onClick={() => 
                                                        setShowSignupConfirmPassword(!showSignupConfirmPassword)}><Eye/></button>)}
                                                    </div>
                                                    {signupPasswordError && <p>{signupPasswordError}</p>}
                                                    {signupEmptyFieldError && <p>{signupEmptyFieldError}</p>}
                                                    <button type="submit" className="online-shop-signup-button">Create account</button>
                                                    <button type="button" className="online-shop-signup-close-button" onClick={() => 
                                                        {setSignupOpen(false); resetSignupForm();}}><CircleX/></button>
                                                </fieldset>
                                            </form>
                                            <div className="online-shop-signup-outside-form">
                                            <p>Already have an account?</p>
                                            <button type="button" className="online-shop-to-login-button" onClick={() => 
                                                {setSignupOpen(false); setLoginOpen(true); resetSignupForm();}}>Back to sign in</button>
                                            </div>
                                        </div>
                                        </div>
                                    </div>, demoScreenRef.current
                                )}
                                {signupSuccessOpen && demoScreenRef.current && createPortal(
                                                <div className="online-shop-overlay">
                                                    <div className="online-shop-signup-confirmation-window">
                                                        <h2>Account created!</h2>
                                                        <p>Your NORTHBOUND account was created successfully.</p>
                                                        <p>Demo notice: No real account data has been stored.</p>
                                                        <button onClick={() => {setSignupSuccessOpen(false); resetSignupForm();}}>Continue shopping</button>
                                                    </div>
                                                </div>, demoScreenRef.current)}
                            {cartOpen&& demoScreenRef.current && createPortal(
                                <div className="online-shop-cart-overlay">
                                    <div ref={cartRef} className="online-shop-cart-window">
                                        <h2>Cart</h2>
                                        {cart.length > 0?
                                        <div className="online-shop-cart-grid">
                                            {cart.map((item) => (
                                                <div key={item.id} className="online-shop-cart-item">
                                                    <img src={item.image} alt={item.name}/>
                                                    <div className="online-shop-cart-mobile-right">
                                                    <p>{item.name}</p>
                                                    <p>{new Intl.NumberFormat("en-IE", {style: "currency", currency: "EUR",}).format(item.price)}</p>
                                                    <div className="online-shop-cart-quantity-container">
                                                        <p>Quantity:</p>
                                                        <p className="online-shop-cart-quantity">
                                                            <button onClick={() => decreaseQuantity(item.id)}>-</button>{item.quantity}<button onClick={() => 
                                                                increaseQuantity(item.id)}>+</button></p>
                                                    </div>  
                                                    </div>       
                                                    <button className="online-shop-cart-trash-button" onClick={() => removeFromCart(item.id)}><Trash/></button>
                                                </div>))} 
                                        </div>
                                        :<div className="online-shop-cart-empty">
                                            <h3>Your cart is empty!</h3>    
                                        </div>}
                                        <div className="online-shop-cart-bottom">
                                        <div className="online-shop-cart-subtotal">
                                            <h3>Subtotal: </h3>
                                            <p>{new Intl.NumberFormat("en-IE", {style: "currency", currency: "EUR",}).format(subTotal)}</p>
                                        </div>
                                        <button className="online-shop-cart-checkout-button" onClick={() => {setCheckoutOpen(true); setCartOpen(false)}}>Proceed to checkout</button>
                                        </div>
                                        <button className="online-shop-x-button" onClick={() => setCartOpen(false)}><CircleX/></button>
                                    </div>
                                </div>, demoScreenRef.current)}
                        </div>
                        {checkoutOpen && demoScreenRef.current && createPortal( 
                            <div className="online-shop-overlay">
                                <div ref={checkoutRef} className="online-shop-checkout-window">
                                    <form onSubmit={handleCheckoutSubmit}>
                                    <div className="online-shop-checkout-header">
                                        <h2>Checkout</h2>
                                    </div>
                                    <div className="online-shop-middle-content">
                                        <div className="online-shop-checkout-details">
                                            <div className="online-shop-contact-info">
                                                <h3>Contact details</h3>
                                                <label htmlFor="checkout-email">Email: </label>
                                                <input id="checkout-email" placeholder="Email" type="email" value={checkoutForm.email} onChange={(event) => 
                                                setCheckoutForm({...checkoutForm, email: event.target.value})}/>
                                            </div>
                                            <div className="online-shop-checkout-address">
                                                <h3>Shipping address</h3>
                                                <div className="online-shop-checkout-input-fields">
                                                    <label htmlFor="checkout-firstname">First name:</label>
                                                    <input id="checkout-firstname" placeholder="First name" value={checkoutForm.firstName} onChange={(event) => 
                                                    setCheckoutForm({...checkoutForm, firstName: event.target.value})}/>
                                                </div>
                                                <div className="online-shop-checkout-input-fields">
                                                    <label htmlFor="checkout-lastname">Last name:</label>
                                                    <input id="checkout-lastname" placeholder="Last name" value={checkoutForm.lastName} onChange={(event) => 
                                                    setCheckoutForm({...checkoutForm, lastName: event.target.value})}/>
                                                </div>
                                                <div className="online-shop-checkout-input-fields">
                                                    <label htmlFor="checkout-street">Street:</label>
                                                    <input id="checkout-street" placeholder="Street" value={checkoutForm.street} onChange={(event) => 
                                                    setCheckoutForm({...checkoutForm, street: event.target.value})}/>
                                                </div>
                                                <div className="online-shop-checkout-input-fields">
                                                    <label htmlFor="checkout-housenumber">House number:</label>
                                                    <input id="checkout-housenumber" placeholder="House number" value={checkoutForm.houseNumber} onChange={(event) => 
                                                    setCheckoutForm({...checkoutForm, houseNumber: event.target.value})}/>
                                                </div>
                                                <div className="online-shop-checkout-input-fields">
                                                    <label htmlFor="checkout-postalcode">Postal code:</label>
                                                    <input id="checkout-postalcode" placeholder="Postal code" value={checkoutForm.postalCode} onChange={(event) => 
                                                    setCheckoutForm({...checkoutForm, postalCode: event.target.value})}/>
                                                </div>
                                                <div className="online-shop-checkout-input-fields">
                                                    <label htmlFor="checkout-city">City:</label>
                                                    <input id="checkout-city" placeholder="City" value={checkoutForm.city} onChange={(event) => 
                                                    setCheckoutForm({...checkoutForm, city: event.target.value})}/>
                                                </div>
                                                <div className="online-shop-checkout-input-fields">
                                                    <label htmlFor="checkout-country">Country:</label>
                                                    <select id="checkout-country" value={checkoutForm.country} onChange={(event) => 
                                                    setCheckoutForm({...checkoutForm, country: event.target.value})}>
                                                        <option value={""} disabled>Select country</option>
                                                        {countries.map((country) => (<option key={country} value={country}>{country}</option>))}
                                                    </select>
                                                </div>
                                            </div>
                                            <div className="online-shop-checkout-shipping">
                                                <h3>Shipping</h3>
                                                <label>
                                                <input type="radio" name="shipping" checked={shippingMethod === "standard"} value="standard" onChange={() => 
                                                    setShippingMethod("standard")}/>Standard shipping — €4.90
                                                </label>
                                                <label>
                                                <input type="radio" name="shipping" checked={shippingMethod === "express"} value="express" onChange={() => 
                                                    setShippingMethod("express")}/>Express shipping — €9.90
                                                </label>
                                            </div>
                                            <div className="online-shop-checkout-payment">
                                                <h3>Payment method</h3>
                                                <label>
                                                <input type="radio" name="payment" checked={paymentMethod === "card"} value="card" onChange={() => 
                                                    setPaymentMethod("card")
                                                }/>Card
                                                </label>
                                                <label>
                                                <input type="radio" name="payment" checked={paymentMethod === "paypal"} value="paypal" onChange={() => 
                                                    setPaymentMethod("paypal")
                                                }/>Paypal
                                                </label>
                                            </div>
                                        </div>
                                        <div className="online-shop-checkout-summary">
                                            <div className="online-shop-checkout-summary-header">
                                            <h3>Order summary</h3>
                                            </div>
                                            <div className="online-shop-checkout-summary-product-grid">
                                                {cart.map((item) => (
                                                <div key={item.id} className="online-shop-checkout-summary-item">
                                                    <img src={item.image} alt={item.name}/>
                                                    <div className="online-shop-checkout-quantity-container">
                                                        <p>{item.name}</p>
                                                        <p>Quantity:</p>
                                                        <p className="online-shop-checkout-quantity">{item.quantity}</p>
                                                    </div>
                                                    <p>{new Intl.NumberFormat("en-IE", {style: "currency", currency: "EUR",}).format(item.price*item.quantity)}</p>
                                                    
                                                </div>))} 
                                            </div>
                                            <div className="online-shop-checkout-summary-wrapper">
                                                <h3>Subtotal: {new Intl.NumberFormat("en-IE", {style: "currency", currency: "EUR",}).format(subTotal)}</h3>
                                                <h3>Shipping: {new Intl.NumberFormat("en-IE", {style: "currency", currency: "EUR",}).format(shippingCost)}</h3>
                                                <div className="online-shop-checkout-total">
                                                    <h3>Total: {new Intl.NumberFormat("en-IE", {style: "currency", currency: "EUR",}).format(total)}</h3>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="online-shop-checkout-sumbit-button-container">
                                        <p>{checkoutError}</p>
                                        <button type="submit" className="online-shop-checkout-submit-button">Place order</button>
                                    </div>
                                    <button className="online-shop-checkout-x-button" onClick={() => setCheckoutOpen(false)}><CircleX/></button>
                                    </form>
                                </div>
                                
                            </div>,demoScreenRef.current)}
                            {checkoutSuccessOpen && demoScreenRef.current && createPortal(
                                <div className="online-shop-overlay">
                                    <div ref={checkoutSuccessRef} className="online-shop-checkout-success-window">
                                        
                                        <h2>Thank you! <CircleCheck className="online-shop-checkout-success-icon"/></h2>
                                        <p>Your order was submitted successfully.</p>
                                        <p>In a real store, you would now receive an order confirmation by email.</p>
                                        <p className="online-shop-checkout-demo-note">
                                             **Demo store — No real order has been placed or payment processed.</p>
                                        <button onClick={() => setCheckoutSuccessOpen(false)}>Continue shopping</button>
                                    </div>
                                </div>, demoScreenRef.current)}
                    </div>
                </div>
            {shopOpen?
            <div className="online-shop-shop">
                <div className="online-shop-shop-header">
                    <h2>{selectedCategory === null ? "All products": selectedCategory}</h2>
                </div>
                    {filtersOpen && demoScreenRef.current && createPortal(
                        <div className="online-shop-overlay">
                            <div  ref={filtersOpenRef} className="online-shop-shop-filter-window">
                                 <button type="button" className="online-shop-shop-filter-close-button" onClick={() => setFiltersOpen(false)}><CircleX /></button>
                                <ShopFilters/>
                            </div>
                        </div>, demoScreenRef.current)}
                    <div className="online-shop-shop-content">
                    <ShopFilters/>
                    <button className="online-shop-mobile-filter-button" onClick={() => setFiltersOpen(true)}>Filter</button>
                    <div className="online-shop-shop-content-catalog">
                        {productsToDisplay.length === 0
                        ?(<div className="online-shop-shop-no-content"><h2>No products found</h2>
                         <p>Adjust or reset your filters.</p></div>)
                        :productsToDisplay.map((product) => (<div key={product.id} className="online-shop-catalog-product">
                                <img className="online-shop-catalog-product-image" src={product.image} alt={product.name} />
                                <div className="online-shop-catalog-product-info">
                                    <p className="online-shop-catalog-product-name">{product.name}</p>
                                    <p className="online-shop-catalog-product-category">{product.category}</p>
                                    <p className="online-shop-catalog-product-rating">{Array(5).fill(null).map((_, index) =>
                                        (<Star key={index} fill={index < Math.round(product.rating) ? "orange" : "none"} />))}<span>{product.rating}</span>({product.reviews})</p>
                                        <p className="online-shop-catalog-product-price">{product.oldPrice !== null && (<span className="online-shop-catalog-product-oldPrice">{product.oldPrice.toFixed(2)}€</span>)}
                                            {new Intl.NumberFormat("en-IE", {style: "currency", currency: "EUR",}).format(product.price)}</p>
                                    <div className="online-shop-catalog-addToCart-container">
                                        <button className="online-shop-catalog-addToCart-button" onClick={() => addToCart(product)}><ShoppingCart/>Add to cart</button>
                                    </div>
                                    <Heart className="online-shop-catalog-product-icon" />
                                </div>
                            </div>))}
                    </div>
                </div>
            </div>:
            <div className="online-shop-home">
                <section className="online-shop-hero">
                    <img className="online-shop-hero-image" src={hero} alt="Man and dog viewing sunset" />
                    <div className="online-shop-hero-content">
                        <div className="online-shop-hero-text-container">
                            <h2>Get outside.</h2>
                            <h2>Go further.</h2>
                            <p>Gear for the journey, made for little escapes and big adventures.</p>
                        </div>
                        <div className="online-shop-hero-cta-container">
                            <a className="online-shop-hero-cta-primary" href="#popular">Explore now</a>
                            <a className="online-shop-hero-cta-secondary" href="#bestseller">View bestsellers</a>
                        </div>
                    </div>
                </section>
                <section className="online-shop-popular" id="popular">
                    <div className="online-shop-popular-header">
                        <h2>Popular categories</h2>
                        <p>Find the right gear for your next adventure.</p>
                    </div>
                    <div className="online-shop-popular-cards">
                        <div className="online-shop-popular-card-backpacks">
                            <div className="online-shop-card-image-wrapper">
                                <img className="online-shop-card-image" src={backpacks} alt="Backpack" />
                                <h2 className="online-shop-card-h2">Backpacks<ArrowBigRight className="online-shop-popular-icon" /></h2>
                            </div>
                        </div>
                        <div className="online-shop-popular-card-bottles">
                            <div className="online-shop-card-image-wrapper">
                                <img className="online-shop-card-image" src={bottles} alt="Bottles" />
                                <h2 className="online-shop-card-h2">Water bottles<ArrowBigRight className="online-shop-popular-icon" /></h2>
                            </div>
                        </div>
                        <div className="online-shop-popular-card-outdoor-camping">
                            <div className="online-shop-card-image-wrapper">
                                <img className="online-shop-card-image" src={outdoorCamping} alt="Camping tent" />
                                <h2 className="online-shop-card-h2">Outdoor & Camping<ArrowBigRight className="online-shop-popular-icon" /></h2>
                            </div>
                        </div>
                        <div className="online-shop-popular-card-accessories">
                            <div className="online-shop-card-image-wrapper">
                                <img className="online-shop-card-image" src={accessories} alt="Accessories" />
                                <h2 className="online-shop-card-h2">Accessories<ArrowBigRight className="online-shop-popular-icon" /></h2>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="online-shop-bestseller" id="bestseller">
                    <div className="online-shop-bestseller-header">
                        <h2>Our favourites</h2>
                        <p>Bestsellers for your next adventure.</p>
                        <p>Loved by our community.</p>
                    </div>
                    <div className="online-shop-bestseller-grid">
                        {products.filter((product) => (product.featured)).map((product) => (
                            <div key={product.id} className="online-shop-bestseller-product">
                                <img className="online-shop-bestseller-product-image" src={product.image} alt={product.name} />
                                <div className="online-shop-bestseller-product-info">
                                    <h3 className="online-shop-bestseller-product-name">{product.name}</h3>
                                    <p className="online-shop-bestseller-product-category">{product.category}</p>
                                    <p className="online-shop-bestseller-product-rating">{Array(5).fill(null).map((_, index) =>
                                        (<Star key={index} fill={index < Math.round(product.rating) ? "orange" : "none"} />))}<span>{product.rating}</span>({product.reviews})</p>
                                        <p className="online-shop-bestseller-product-price">{product.oldPrice !== null && 
                                        (<span className="online-shop-bestseller-product-oldPrice">{new Intl.NumberFormat("en-IE", {style: "currency", currency: "EUR",}).format(product.oldPrice)}</span>)}
                                        {new Intl.NumberFormat("en-IE", {style: "currency", currency: "EUR",}).format(product.price)}</p>
                                    <Heart className="online-shop-bestseller-product-icon" />
                                </div>
                            </div>))}
                    </div>
                </section>
                <section className="online-shop-trust">
                    {trustItems.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <div key={index} className="online-shop-trust-item">
                                <Icon className="online-shop-trust-item-icon" />
                                <div className="online-shop-trust-item-text">
                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>
                                </div>
                            </div>)
                    })}
                </section>
                <section className="online-shop-promo" id="promo">
                    <div className="online-shop-promo-left">
                        <img className="online-shop-promo-left-image" src={promoImage} alt="Man sitting and watching sunset" />
                    </div>
                    <div className="online-shop-promo-right">
                        <h2 className="online-shop-promo-right-h2">The outdoors begins where everyday life ends.</h2>
                        <p className="online-shop-promo-right-p">NORTHBOUND stands for straightforward gear for weekends, hikes and spontaneous adventures. Functional, durable and made for people who love being outdoors.
                        </p>
                        <button className="online-shop-promo-right-button" onClick={() => setStoryOpen(true)}>Our story</button>
                        {storyOpen&& demoScreenRef.current && createPortal(
                            <div className="online-shop-overlay online-shop-story-overlay">
                                <div ref={storyRef} className="online-shop-our-story-window">
                                    <h2>For the love of the outdoors.</h2>
                                    <p><span><strong>NORTHBOUND</strong></span> was born from the idea that great outdoor gear need not be complicated.</p>
                                    <p>We develop products for people who prefer spending time outside, whether on a multi-day hike, a weekend camping trip or a spontaneous escape into nature.</p> 
                                        <p>We focus on functional design, durable materials and gear you can rely on wherever you go.</p>
                                        <p>Because in the end, it is not about how far you go, but about getting started.</p>
                                    <button className="online-shop-our-story-window-close-button" onClick={() => setStoryOpen(false)}><CircleX/></button>
                                </div>
                            </div>, demoScreenRef.current)}
                    </div>
                </section>
            </div>}
            <section className="online-shop-footer">
                <div className="online-shop-footer-top">
                    <div className="online-shop-footer-top-northbound">
                        <img className="online-shop-footer-top-northbound-image" src={logo} alt="Northbound Logo" />
                        <p className="online-shop-footer-top-northbound-p">Gear for the outdoors.</p>
                        <p className="online-shop-footer-top-northbound-p"> Made for the journey.</p>
                    </div>
                    <nav className="online-shop-footer-top-section">
                        <h2>SHOP</h2>
                        <a>Backpacks</a>
                        <a>Water bottles</a>
                        <a>Outdoor & Camping</a>
                        <a>Accessories</a>
                    </nav>
                    <nav className="online-shop-footer-top-section">
                        <h2>SERVICE</h2>
                        <a>Contact</a>
                        <a>Shipping & returns</a>
                        <a>FAQ</a>
                    </nav>
                    <nav className="online-shop-footer-top-section">
                        <h2>LEGAL</h2>
                        <a>Legal notice</a>
                        <a>Privacy</a>
                    </nav>
                </div>
                <div className="online-shop-footer-bottom">
                    <p className="online-shop-footer-bottom-p">© 2026 NORTHBOUND</p>
                    <nav className="online-shop-footer-bottom-social">
                        <a>Instagram</a>
                        <a>Facebook</a>
                    </nav>
                </div>
            </section>
        </div>
    )
}

export default OnlineShopDemo;