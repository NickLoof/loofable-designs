import "./LiveDemo.css";
import { Monitor, Tablet, Smartphone } from "lucide-react";
import {useState, useRef} from "react";
import RestaurantDemo from "./RestaurantDemo";
import HandwerkDemo from "./HandwerkDemo";
import OnlineShopDemo from "./OnlineShopDemo";

function LiveDemo() {
    const [selectedDemo, setSelectedDemo] = useState("restaurant");
    const [selectedScreen, setSelectedScreen] = useState("desktop");
    const demoScreenRef = useRef<HTMLDivElement>(null);

    return (
        <section className="live-demo" id="live-demo">
            <div className="live-demo-header">
                <p><strong>Live demo</strong></p>
                <h2>See what your website could look like!</h2>
                <p>Explore different website designs and test how they adapt to desktop, tablet and mobile.</p>
            </div>
            <div className="live-demo-selectors">
                <div className="live-demo-website-selector">
                    <button type="button" className={selectedDemo === "restaurant"?"live-demo-website live-demo-website-active":"live-demo-website"} 
                    onClick={() => setSelectedDemo("restaurant")}>Restaurant</button>
                    <button type="button" className={selectedDemo === "handwerk"?"live-demo-website live-demo-website-active":"live-demo-website"} 
                    onClick={() => setSelectedDemo("handwerk")}>Trades</button>
                    <button type="button" className={selectedDemo === "online-shop"?"live-demo-website live-demo-website-active":"live-demo-website"} 
                    onClick={() => setSelectedDemo("online-shop")}>Online store</button>
                </div>
                <div className="live-demo-screen-selector">
                    <button type="button" className={selectedScreen === "desktop"?"live-demo-screen-icon live-demo-screen-icon-active":"live-demo-screen-icon"} 
                    onClick={() => setSelectedScreen("desktop")}>
                        <Monitor/>
                    </button>
                    <button type="button" className={selectedScreen === "tablet"?"live-demo-screen-icon live-demo-screen-icon-active":"live-demo-screen-icon"} 
                    onClick={() => setSelectedScreen("tablet")}>
                        <Tablet className="tablet"/>
                    </button>
                    <button type="button" className={selectedScreen === "smartphone"?"live-demo-screen-icon live-demo-screen-icon-active":"live-demo-screen-icon"} 
                    onClick={() => setSelectedScreen("smartphone")}>
                        <Smartphone/>
                    </button>
                </div>
            </div>
            <div className="live-demo-screen-container">
                <div  className={`live-demo-viewport demo-${selectedScreen}`}>
                    <div ref={demoScreenRef} className="live-demo-demo-screen">
                        {selectedDemo === "restaurant"&&<RestaurantDemo demoScreenRef={demoScreenRef}/>}
                        {selectedDemo === "handwerk"&&<HandwerkDemo demoScreenRef={demoScreenRef}/>}
                        {selectedDemo === "online-shop"&&<OnlineShopDemo demoScreenRef={demoScreenRef}/>}
                    </div>
                </div>
                <p className="live-demo-disclaimer"><strong>Note:</strong> The businesses, content and images shown in these live demos are for demonstration purposes only. Some images were AI-generated. The sample sites currently use German content.</p>
            </div>
        </section>
    )
}

export default LiveDemo;