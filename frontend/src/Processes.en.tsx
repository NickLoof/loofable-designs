import "./Processes.css";

function Processes () {

    return (
        <section id="prozess" className="process-content">
            <div className="process-content-header">
                <h2>How your project works.</h2>
                <p>From the first idea to your finished website – clear and straightforward</p>
            </div>
            <div className="process-content-info">
                <div className="process-timeline">
                    <span>01</span>
                    <span>02</span>
                    <span>03</span>
                    <span>04</span>
                </div>
                <div className="process-content-info-columns">
                <div className="process-content-info-column">
                    <h3>Discovery</h3>
                    <p>We discuss your business, requirements and goals</p>
                </div>
                <div className="process-content-info-column">
                    <h3>Planning</h3>
                    <p>Together we define the structure, content and right solution.</p>
                </div>
                <div className="process-content-info-column">
                    <h3>Development</h3>
                    <p>I design and develop your website and keep you updated</p>
                </div>
                <div className="process-content-info-column">
                    <h3>Launch</h3>
                    <p>Once you approve it, your website goes live.</p>
                </div>
                </div>
            </div>
        </section>
    )
}

export default Processes;