import { trackConversion } from "../Analytics";
import "./Kontakt.css";
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import type { CalculatorSelection } from "../types/calculator";
import Toast from "../Toast";
import { X } from "lucide-react";

function Contact () {

    useEffect(() => {
    document.title = "Contact | Loofable WebStudio";

    const description = document.querySelector('meta[name="description"]');

    description?.setAttribute(
    "content",
    "Contact Loofable WebStudio about your new website, online store or redesign. Let's discuss your project with no obligation."
    );
    }, []);

    const location = useLocation();
    const [formType, setFormType] = useState<"basic" | "advanced">(() => (location.state as CalculatorSelection | null)?.selectedPackage ? "advanced" : "basic");
    const [contactForm, setContactForm] = useState({
        firstName: "",
        lastName: "",
        companyName: "",
        email: "",
        phone: "",
        message: "",
        privacyAccepted: false
    });
    const [toast, setToast] = useState<{message: string; type: "success"|"error";} | null>(null);

    const features = [
    { value: "contact-form", label: "Contact / inquiry form" },
    { value: "maps", label: "Google Maps / location map" },
    { value: "gallery", label: "Gallery" },
    { value: "booking", label: "Booking system" },
    { value: "multilingual", label: "Multilingual website" },
    { value: "blog", label: "Blog" },
    { value: "newsletter", label: "Newsletter signup" },
    { value: "online-shop", label: "Online store" },
    { value: "customer-login", label: "Customer area / login" },
    { value: "misc", label: "Other" },
];

    const [projectForm, setProjectForm] = useState({
        firstName: "",
        lastName: "",
        companyName: "",
        email: "",
        phone: "",
        projectType: "",
        industry: "",
        companyDescription: "",
        websiteGoal: "",
        url: "",
        primaryColor: "#ffffff",
        secondaryColor: "#ffffff",
        accentColor: "#ffffff",
        style: "",
        inspiration: "",
        availableText: false,
        availableImages: false,
        availableLogo: false,
        availableBranding: false,
        textFile: null as File | null,
        logo: null as File | null,
        images: [] as File[],
        branding: null as File | null,
        pageCount: "",
        pages: [] as string[],
        otherPages: "",
        features: [] as string[],
        otherFeatures: "",
        timeline: "",
        message: "",
        privacyAccepted: false
    })

    const [contactErrors, setContactErrors] = useState({
        firstName: "",
        lastName: "",
        email: "",
        message: "",
        privacyAccepted: ""
    })

    const handleContactSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const newErrors = {
            firstName: "",
            lastName: "",
            email: "",
            message: "",
            privacyAccepted: ""
        }
        
        if(!contactForm.firstName.trim()){
            newErrors.firstName = "Please enter your first name.";
        }
        if(!contactForm.lastName.trim()){
            newErrors.lastName = "Please enter your last name.";
        }
        if(!contactForm.email.trim()){
            newErrors.email = "Please enter your email address.";
        }else if(!emailPattern.test(contactForm.email.trim())){
            newErrors.email = "Please enter a valid email address."
        }
        if(!contactForm.message.trim()){
            newErrors.message = "Please enter a message."
        }else if(contactForm.message.trim().length < 20){
            newErrors.message = "Your message must be at least 20 characters long."
        }
        if(!contactForm.privacyAccepted){
            newErrors.privacyAccepted = "Please accept the privacy notice."
        }
        setContactErrors(newErrors);
        const hasErrors = Object.values(newErrors).some(item => item !== "");
        if(hasErrors){
            return;
        }
        const quickFormData = {
            ...contactForm,
            selectedPackage: calculatorSelection?.selectedPackage?.name ?? null,
            selectedAddons: calculatorSelection?.selectedAddons ?? [],
            addonQuantities: calculatorSelection?.addonQuantities ?? {},
            total:
                calculatorSelection?.selectedPackage?.price == null
                ? null
                : calculatorSelection.total
            };

        const url = "/api/inquiries/quick";
        const response = await fetch(url, {method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify(quickFormData)})
        if (response.ok){
            trackConversion("quick-inquiry-success");
            setContactForm({
                firstName: "",
                lastName: "",
                companyName: "",
                email: "",
                phone: "",
                message: "",
                privacyAccepted: false
            });

            setToast({message: "Inquiry sent successfully!", type: "success"})
            setCalculatorSelection(null);
            window.scrollTo({
                top: 0,
                behavior: "smooth",
                });

        }else{
            setToast({
                message: "Something went wrong while sending your inquiry.",
                type: "error"
            })
        }  
}
    

    const [projectErrors, setProjectErrors] = useState({
        firstName: "",
        lastName: "",
        email: "",
        companyDescription: "",
        projectType: "",
        timeline: "",
        websiteGoal: "",
        privacyAccepted: "",
        message: "",
    })

    const handleProjectSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const newErrors = {
            firstName: "",
            lastName: "",
            email: "",
            companyDescription: "",
            projectType: "",
            timeline: "",
            websiteGoal: "",
            privacyAccepted: "",
            message: "",
        }
        const formData = new FormData();
        Object.entries(projectForm).forEach(([key, value]) => {
            if(value === null){
                return
            }
            else if (value instanceof File){
                formData.append(key, value);
            }
            else if(Array.isArray(value)){
                if(key !== "images"){
                formData.append(key, JSON.stringify(value));
                }else{
                    projectForm.images.forEach((image) => formData.append("images", image));
                }
            }else{
                formData.append(key, value.toString());
            }
        })
        
        
        
        if(!projectForm.firstName.trim()){
            newErrors.firstName = "Please enter your first name.";
        }
        if(!projectForm.lastName.trim()){
            newErrors.lastName = "Please enter your last name.";
        }
        if(!projectForm.email.trim()){
            newErrors.email = "Please enter your email address.";
        }else if(!emailPattern.test(projectForm.email.trim())){
            newErrors.email = "Please enter a valid email address."
        }
        if(!projectForm.companyDescription.trim()){
            newErrors.companyDescription = "Please briefly describe your business."
        }
        if(!projectForm.projectType.trim()){
            newErrors.projectType = "Please select a project type."
        }
        if(!projectForm.timeline.trim()){
            newErrors.timeline = "Please select a preferred timeline."
        }
        if(!projectForm.websiteGoal.trim()){
            newErrors.websiteGoal = "Please describe your website goals."
        }
        if(!projectForm.message.trim()){
            newErrors.message = "Please enter a message."
        }else if(projectForm.message.trim().length < 20){
            newErrors.message = "Your message must be at least 20 characters long."
        }
        if(!projectForm.privacyAccepted){
            newErrors.privacyAccepted = "Please accept the privacy notice."
        }
        if (calculatorSelection?.selectedPackage) {
            formData.append(
                "selectedPackage",
                calculatorSelection.selectedPackage.name
            );
            }
        if (calculatorSelection) {
            formData.append(
                "selectedAddons",
                JSON.stringify(calculatorSelection.selectedAddons)
            );
            formData.append(
                "addonQuantities",
                JSON.stringify(calculatorSelection.addonQuantities)
                );
            }
        if (
            calculatorSelection &&
            calculatorSelection.selectedPackage?.price != null
            ) {
            formData.append(
                "total",
                calculatorSelection.selectedPackage?.price == null
                    ? ""
                    : calculatorSelection.total?.toString() ?? ""
                );
            }
        setProjectErrors(newErrors);
        const hasErrors = Object.values(newErrors).some(item => item !== "");
        if(hasErrors){
            return;
        }
        const url = "/api/inquiries/project";
        const response = await fetch(url, {method: "POST", body: formData})
        const data = await response.json();
        console.log(data);
        if (response.ok){
            trackConversion("project-inquiry-success");
            setToast({
                message: "Project inquiry sent successfully!",
                type: "success"
            });
            setCalculatorSelection(null);
            setProjectForm({
                firstName: "",
                lastName: "",
                companyName: "",
                email: "",
                phone: "",
                projectType: "",
                industry: "",
                companyDescription: "",
                websiteGoal: "",
                url: "",
                primaryColor: "#ffffff",
                secondaryColor: "#ffffff",
                accentColor: "#ffffff",
                style: "",
                inspiration: "",
                availableText: false,
                availableImages: false,
                availableLogo: false,
                availableBranding: false,
                textFile: null as File | null,
                logo: null as File | null,
                images: [] as File[],
                branding: null as File | null,
                pageCount: "",
                pages: [] as string[],
                otherPages: "",
                features: [] as string[],
                otherFeatures: "",
                timeline: "",
                message: "",
                privacyAccepted: false
            });
            window.scrollTo({
                top: 0,
                behavior: "smooth",
                });
        }else{
            setToast({
                message: "Something went wrong while sending your project inquiry.",
                type: "error"
            });
        }
    }

    const [calculatorSelection, setCalculatorSelection] =
    useState<CalculatorSelection | null>(
        location.state as CalculatorSelection | null
    );


    const handleImageUpload = (
    event: React.ChangeEvent<HTMLInputElement>
    ) => {
        const newImages = Array.from(event.target.files ?? []);
        const uniqueImages = newImages.filter((newImage) =>
            !projectForm.images.some((image) => image.name === newImage.name)
        );
        setProjectForm({
            ...projectForm,
            images: [...projectForm.images, ...uniqueImages]
        });
    }

    return(
        <>
            <div className="contact-page">
                {toast && (
                    <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)}/>
                )}
                <div className="contact-page-header">
                    <h1>Request a free quote</h1>
                    <h2>Tell me about your project. I will get in touch personally to discuss the next steps.</h2>
                    <div className="contact-page-form-selector">
                        <button type="button" className={formType === "basic" ? "contact-page-form-button contact-page-form-button-active": "contact-page-form-button"} 
                        onClick={() => setFormType("basic")}>Quick inquiry</button>
                        <button type="button" className={formType === "advanced" ? "contact-page-form-button contact-page-form-button-active": "contact-page-form-button"} 
                        onClick={() => setFormType("advanced")}>Project inquiry</button>
                    </div>
                    {calculatorSelection?.selectedPackage && (
                        <div className="contact-calculator-selection">
                            <h2>Your selection</h2>
                            <div className="contact-calculator-package">
                                <h2>Package</h2>
                                <div className="contact-calculator-package-name-price">
                                    <h3>{calculatorSelection.selectedPackage.name}</h3>
                                    <h3>{calculatorSelection.selectedPackage.price === null ? "Price on request" : new Intl.NumberFormat("en-IE", {style: "currency", currency: "EUR",}).format(calculatorSelection.selectedPackage.price)}</h3>
                                </div>
                            </div>
                            <div className="contact-calculator-addons">
                                <h2>Add-ons</h2>
                                {Object.entries(calculatorSelection.addonQuantities).filter(([, quantity]) => quantity > 0).map(([name, quantity]) => (
                                    <div key={name} className="contact-calculator-addons-name">
                                        <h3>{name}{" "}{quantity} x</h3>
                                        <h3></h3>
                                    </div>
                                )
                                )}
                                {calculatorSelection.selectedAddons.map((addOn) => (
                                    <div key={addOn.name} className="contact-calculator-addons-name">
                                        <h3>{addOn.name}</h3>
                                    </div>))}
                            </div>
                            <div className="contact-calculator-total">
                                <h3>Estimated investment</h3>
                                <h3>{calculatorSelection.selectedPackage.price === null ? "Custom quote required" : new Intl.NumberFormat("en-IE", {style: "currency", currency: "EUR",}).format(calculatorSelection.total)}</h3>
                            </div>
                        </div>
                    )}
                </div>
                    {formType === "basic"
                    ? <div className="contact-page-form">
                        <form onSubmit={handleContactSubmit} noValidate>
                            <fieldset>
                                <legend>Contact</legend>
                                <div className="contact-form-content">
                                    <div className="contact-form-input-container">
                                        <label htmlFor="contact-form-firstName">First name: </label>
                                        <input type="text" id="contact-form-firstName" value={contactForm.firstName} placeholder="First name"
                                        onChange={(event) => {setContactForm({...contactForm, firstName: event.target.value}); 
                                        setContactErrors({...contactErrors, firstName: ""})}}/>
                                        {contactErrors.firstName &&(<p className="contact-form-error">{contactErrors.firstName}</p>)}
                                    </div>
                                    <div className="contact-form-input-container">
                                        <label htmlFor="contact-form-lastName">Last name: </label>
                                        <input type="text" id="contact-form-lastName" value={contactForm.lastName} placeholder="Last name"
                                        onChange={(event) => {setContactForm({...contactForm, lastName: event.target.value});
                                        setContactErrors({...contactErrors, lastName: ""})}}/>
                                        {contactErrors.lastName && (<p className="contact-form-error">{contactErrors.lastName}</p>)}
                                    </div>
                                    <div className="contact-form-input-container">
                                        <label htmlFor="contact-form-companyName">Company name (optional):</label>
                                        <input type="text" id="contact-form-companyName" value={contactForm.companyName} placeholder="Company name"
                                        onChange={(event) => setContactForm({...contactForm, companyName: event.target.value})}/>
                                    </div>
                                    <div className="contact-form-input-container">
                                        <label htmlFor="contact-form-email">Email:</label>
                                        <input type="email" id="contact-form-email" value={contactForm.email} placeholder="Email"
                                        onChange={(event) => {setContactForm({...contactForm, email: event.target.value});
                                        setContactErrors({...contactErrors, email: ""})}} />
                                        {contactErrors.email && (<p className="contact-form-error">{contactErrors.email}</p>)}
                                    </div>
                                    <div className="contact-form-input-container">
                                        <label htmlFor="contact-form-phone">Phone number (optional): </label>
                                        <input type="tel" id="contact-form-phone" value={contactForm.phone} placeholder="e.g. +49 170 1234567"
                                        onChange={(event) => setContactForm({...contactForm, phone: event.target.value})} />
                                    </div>
                                </div>
                                <div className="contact-form-textarea-container">
                                    <div className="contact-form-input-container">
                                        <label htmlFor="contact-form-message">Your message: </label>
                                        <textarea className="contact-form-content-textarea" id="contact-form-message" value={contactForm.message} placeholder="Write your message here..." 
                                        onChange={(event) => {setContactForm({...contactForm, message: event.target.value});
                                        setContactErrors({...contactErrors, message: ""})}} />
                                        {contactErrors.message && (<p className="contact-form-error">{contactErrors.message}</p>)}
                                    </div>
                                </div>
                                <div className="contact-form-privacy-container">
                                    <div className="contact-form-privacy">
                                        <input type="checkbox" id="contact-form-privacy-check" checked={contactForm.privacyAccepted} 
                                        onChange={(event) => {setContactForm({...contactForm, privacyAccepted: event.target.checked});
                                        setContactErrors({...contactErrors, privacyAccepted: ""})}} />
                                        <label htmlFor="contact-form-privacy-check">I have read the <a href="/datenschutz" target="_blank" rel="noopener noreferrer">privacy notice</a>.</label>
                                    </div>
                                    {contactErrors.privacyAccepted && (<p className="contact-form-error">{contactErrors.privacyAccepted}</p>)}
                                </div>
                                <div className="contact-form-submit-button-container">
                                    <button type="submit" className="contact-form-submit-button">Send inquiry</button>
                                </div>
                            </fieldset>
                        </form>
                      </div>
                    :<div className="project-page-form">
                        <form onSubmit={handleProjectSubmit} noValidate>
                            <fieldset className="project-page-form-outer-fieldset">
                                <legend className="project-form-project-legend">Project inquiry</legend>
                            <fieldset>
                                <legend>Contact details</legend>
                                <div className="project-form-content">
                                    <div className="project-form-input-container">
                                        <label htmlFor="project-form-firstName">First name: </label>
                                        <input type="text" id="project-form-firstName" value={projectForm.firstName} placeholder="First name"
                                        onChange={(event) => {setProjectForm({...projectForm, firstName: event.target.value});
                                        setProjectErrors({...projectErrors, firstName: ""})}}/>
                                        {projectErrors.firstName &&(<p className="project-form-error">{projectErrors.firstName}</p>)}
                                    </div>
                                    <div className="project-form-input-container">
                                        <label htmlFor="project-form-lastName">Last name: </label>
                                        <input type="text" id="project-form-lastName" value={projectForm.lastName} placeholder="Last name"
                                        onChange={(event) => {setProjectForm({...projectForm, lastName: event.target.value});
                                        setProjectErrors({...projectErrors, lastName: ""})}}/>
                                        {projectErrors.lastName &&(<p className="project-form-error">{projectErrors.lastName}</p>)}
                                    </div>
                                    <div className="project-form-input-container">
                                        <label htmlFor="project-form-email">Email:</label>
                                        <input type="email" id="project-form-email" value={projectForm.email} placeholder="Email"
                                        onChange={(event) => {setProjectForm({...projectForm, email: event.target.value});
                                        setProjectErrors({...projectErrors, email: ""})}} />
                                        {projectErrors.email &&(<p className="project-form-error">{projectErrors.email}</p>)}
                                    </div>
                                    <div className="project-form-input-container">
                                        <label htmlFor="project-form-phone">Phone number (optional): </label>
                                        <input type="tel" id="project-form-phone" value={projectForm.phone} placeholder="e.g. +49 170 1234567"
                                        onChange={(event) => setProjectForm({...projectForm, phone: event.target.value})} />
                                    </div>
                                </div>
                            </fieldset>
                            <fieldset>
                                <legend>About your business</legend>
                                <div className="project-form-content">
                                    <div className="project-form-input-container">
                                        <label htmlFor="project-form-companyName">Company name (optional):</label>
                                        <input type="text" id="project-form-companyName" value={projectForm.companyName} placeholder="Company name"
                                        onChange={(event) => setProjectForm({...projectForm, companyName: event.target.value})}/>
                                    </div>
                                    <div className="project-form-input-container">
                                        <label htmlFor="project-form-companyIndustry">Industry (optional):</label>
                                        <input type="text" id="project-form-companyIndustry" value={projectForm.industry} placeholder="Industry"
                                        onChange={(event) => setProjectForm({...projectForm, industry: event.target.value})}/>
                                    </div>
                                    <div className="project-form-input-container">
                                        <label htmlFor="project-form-companyWebsite">Existing website? (optional)</label>
                                        <input type="text" id="project-form-companyWebsite" value={projectForm.url} placeholder="https://example.com"
                                        onChange={(event) => setProjectForm({...projectForm, url: event.target.value})}/>
                                    </div>
                                </div>
                                <div className="project-form-input-container">
                                    <label htmlFor="project-form-companyDescription">Briefly describe your business:</label>
                                    <textarea className="project-form-content-textarea" id="project-form-companyDescription" value={projectForm.companyDescription} placeholder="Business description..."
                                    onChange={(event) => {setProjectForm({...projectForm, companyDescription: event.target.value});
                                    setProjectErrors({...projectErrors, companyDescription: ""})}}/>
                                    {projectErrors.companyDescription &&(<p className="project-form-error">{projectErrors.companyDescription}</p>)}
                                </div>
                            </fieldset>
                            <fieldset>
                                <legend>About your project</legend>
                                <div className="project-form-content">
                                    <div className="project-form-input-container">
                                        <label htmlFor="project-form-projecttype">Project type:</label>
                                        <select id="project-form-projecttype" value={projectForm.projectType} 
                                        onChange={(event) => {setProjectForm({...projectForm, projectType: event.target.value});
                                        setProjectErrors({...projectErrors, projectType: ""})}}>
                                            <option value="" disabled>Choose your project type</option>
                                            <option value="new-website">New website</option>
                                            <option value="web-redesign">Website redesign</option>
                                            <option value="online-shop">Online store</option>
                                            <option value="miscellaneous">Other</option>
                                        </select>
                                        {projectErrors.projectType &&(<p className="project-form-error">{projectErrors.projectType}</p>)}
                                    </div>
                                    <div className="project-form-input-container">
                                        <label htmlFor="project-form-timeline">Preferred timeline:</label>
                                        <select id="project-form-timeline" value={projectForm.timeline}
                                        onChange={(event) => {setProjectForm({...projectForm, timeline: event.target.value});
                                        setProjectErrors({...projectErrors, timeline: ""})}}>
                                            <option value="" disabled>Select a timeline</option>
                                            <option value="asap">As soon as possible</option>
                                            <option value="1-2-weeks">1–2 weeks</option>
                                            <option value="1-2-months">1–2 months</option>
                                            <option value="none">No fixed deadline</option>
                                        </select>
                                        {projectErrors.timeline &&(<p className="project-form-error">{projectErrors.timeline}</p>)}
                                    </div>
                                </div>
                                <div className="project-form-input-container">
                                    <label htmlFor="project-form-websiteGoal">What would you like your website to achieve?</label>
                                    <textarea className="project-form-content-textarea" id="project-form-websiteGoal" value={projectForm.websiteGoal} 
                                    placeholder="e.g. more inquiries or a professional business presence"
                                    onChange={(event) => {setProjectForm({...projectForm, websiteGoal: event.target.value});
                                    setProjectErrors({...projectErrors, websiteGoal: ""})}}/>
                                    {projectErrors.websiteGoal &&(<p className="project-form-error">{projectErrors.websiteGoal}</p>)}
                                </div>
                            </fieldset>
                            <fieldset>
                                <legend>Design & colors</legend>
                                <div className="project-form-content">
                                    <div className="project-form-input-container">
                                        <label htmlFor="project-form-primaryColor">Primary color (optional):</label>
                                        <input type="color" id="project-form-primaryColor" className="project-form-colorPicker" value={projectForm.primaryColor} 
                                        onChange={(event) => setProjectForm({...projectForm, primaryColor: event.target.value})}/>
                                    </div>
                                    <div className="project-form-input-container">
                                        <label htmlFor="project-form-secondaryColor">Secondary color (optional):</label>
                                        <input type="color" id="project-form-secondaryColor" className="project-form-colorPicker" value={projectForm.secondaryColor} 
                                        onChange={(event) => setProjectForm({...projectForm, secondaryColor: event.target.value})}/>
                                    </div>
                                    <div className="project-form-input-container">
                                        <label htmlFor="project-form-accentColor">Accent color (optional):</label>
                                        <input type="color" id="project-form-accentColor" className="project-form-colorPicker" value={projectForm.accentColor} 
                                        onChange={(event) => setProjectForm({...projectForm, accentColor: event.target.value})}/>
                                    </div>
                                    <div className="project-form-input-container">
                                        <label htmlFor="project-form-style">Style (optional):</label>
                                        <select id="project-form-style" value={projectForm.style} 
                                        onChange={(event) => setProjectForm({...projectForm, style: event.target.value})}>
                                            <option value="" disabled>Select a style</option>
                                            <option value="modern-minimalist">Modern & minimalist</option>
                                            <option value="elegant-high-quality">Elegant & premium</option>
                                            <option value="natural-organic">Natural & organic</option>
                                            <option value="strong-noticable">Bold & striking</option>
                                            <option value="professional-serious">Professional & formal</option>
                                            <option value="playful-creative">Playful & creative</option>
                                            <option value="no-preference">No preference</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="project-form-input-container">
                                    <label htmlFor="project-form-inspiration">Are there websites or designs you like? (optional):</label>
                                    <textarea id="project-form-inspiration" value={projectForm.inspiration} placeholder="Links or a short description..." 
                                    onChange={(event) => setProjectForm({...projectForm, inspiration: event.target.value})} ></textarea>
                                </div>
                            </fieldset>
                            <fieldset>
                                <legend>Content & files</legend>
                                <div className="project-form-content">
                                    <div className="project-form-contents-and-documents">
                                        <div className="project-form-checkbox-container">
                                            <input  type="checkbox" id="project-form-text-check" checked={projectForm.availableText} 
                                                onChange={(event) => setProjectForm({...projectForm, availableText: event.target.checked})} />
                                            <label htmlFor="project-form-text-check">Will you provide text?</label>
                                        </div>
                                        {projectForm.availableText &&(
                                        <div className="project-form-input-container">
                                            <p>Upload text:</p>
                                            <label htmlFor="project-form-text-input" className="project-form-upload-button">Choose file</label>
                                            <input id="project-form-text-input" type="file" accept=".pdf, .doc, .docx, .txt" className="project-form-upload-input"
                                            onChange={(event) => {
                                                const file = event.target.files?.[0] ?? null;
                                                setProjectForm({
                                                    ...projectForm,
                                                    textFile: file
                                                });
                                                event.target.value = "";
                                            }}/>
                                            <p>Accepted formats: .pdf, .doc, .docx, .txt</p>
                                        </div>)}
                                        {projectForm.textFile && (
                                            <div className="project-form-selected-file">
                                                <p>{projectForm.textFile.name}</p>
                                                <button type="button" onClick={() => setProjectForm({...projectForm, textFile: null})}><X 
                                                className="project-form-selected-x" /></button>
                                            </div>
                                        )}
                                    </div>
                                    <div className="project-form-contents-and-documents">
                                        <div className="project-form-checkbox-container">
                                            <input type="checkbox" id="project-form-images-check" checked={projectForm.availableImages} 
                                                onChange={(event) => setProjectForm({...projectForm, availableImages: event.target.checked})} />
                                            <label htmlFor="project-form-images-check">Will you provide images?</label>
                                        </div>
                                        {projectForm.availableImages &&(
                                        <div className="project-form-input-container">
                                            <p>Upload images:</p>
                                            <label
                                                htmlFor="project-form-image-input"
                                                className="project-form-upload-button">
                                                Select images
                                            </label>
                                            <input id="project-form-image-input" type="file" accept="image/*" multiple className="project-form-upload-input"
                                            onChange={handleImageUpload}/>
                                            <p>Accepted image formats: .png, .jpg, .jpeg, .webp</p>
                                            {projectForm.images.length > 0 && (
                                                <div className="project-form-selected-images">
                                                    {projectForm.images.map((image, index) => (
                                                        <div key={index} className="project-form-selected-image">
                                                            <p>{image.name}</p>
                                                            <button type="button"  
                                                            onClick={() => setProjectForm({...projectForm, images: projectForm.images.filter((_image, imageIndex) => 
                                                                imageIndex !== index)})}><X className="project-form-selected-x"/></button>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>)}
                                    </div>
                                    <div className="project-form-contents-and-documents">
                                        <div className="project-form-checkbox-container">
                                            <input type="checkbox" id="project-form-logo-check" checked={projectForm.availableLogo}  
                                                onChange={(event) => setProjectForm({...projectForm, availableLogo: event.target.checked})} />
                                            <label htmlFor="project-form-logo-check">Will you provide a logo?</label>
                                        </div>
                                        {projectForm.availableLogo &&(
                                        <div className="project-form-input-container">
                                            <p>Upload logo:</p>
                                            <label htmlFor="project-form-logo-input" className="project-form-upload-button">Choose file </label>
                                            <input id="project-form-logo-input" type="file" accept=".png,.jpg,.jpeg,.svg,.webp" className="project-form-upload-input" 
                                            onChange={(event) => {
                                                const file = event.target.files?.[0] ?? null;
                                                setProjectForm({
                                                    ...projectForm,
                                                    logo: file
                                                });
                                                event.target.value = "";
                                            }}/>
                                            <p>Accepted image formats: .png, .jpg, .jpeg, .svg, .webp</p>
                                        </div>)}
                                        {projectForm.logo && (
                                            <div className="project-form-selected-file">
                                                <p>{projectForm.logo.name}</p>
                                                <button type="button" onClick={() => setProjectForm({...projectForm, logo: null})}><X 
                                                className="project-form-selected-x"/></button>
                                            </div>
                                        )}
                                    </div>
                                    <div className="project-form-contents-and-documents">
                                        <div className="project-form-checkbox-container">
                                            <input type="checkbox" id="project-form-branding-check" checked={projectForm.availableBranding} 
                                                onChange={(event) => setProjectForm({...projectForm, availableBranding: event.target.checked})} />
                                            <label htmlFor="project-form-branding-check">Will you provide existing branding?</label>
                                        </div>
                                        {projectForm.availableBranding &&(
                                        <div className="project-form-input-container">
                                            <p>Upload branding: </p>
                                            <label htmlFor="project-form-branding-input" className="project-form-upload-button">Choose file </label>
                                            <input id="project-form-branding-input" type="file" accept=".pdf,.png,.jpg,.jpeg" className="project-form-upload-input"
                                            onChange={(event) => {
                                                const file = event.target.files?.[0] ?? null;
                                                setProjectForm({
                                                    ...projectForm,
                                                    branding: file
                                                });
                                                event.target.value = "";
                                            }}/>
                                            <p>Accepted formats: .pdf, .png, .jpg, .jpeg</p>
                                        </div>)}
                                        {projectForm.branding && (
                                            <div className="project-form-selected-file">
                                                <p>{projectForm.branding.name}</p>
                                                <button type="button" onClick={() => setProjectForm({...projectForm, branding: null})}><X 
                                                className="project-form-selected-x"/></button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </fieldset>
                            <fieldset>
                                <legend>Pages & structure</legend>
                                <div className="project-form-content">
                                    <div className="project-form-input-container">
                                        <label htmlFor="project-form-page-count">Preferred number of pages (optional):</label>
                                        <select id="project-form-page-count" value={projectForm.pageCount} 
                                        onChange={(event) => setProjectForm({...projectForm, pageCount: event.target.value})}>
                                            <option value="" disabled>Select number of pages</option>
                                            <option value="one-page">1 page (One-Page)</option>
                                            <option value="business-starter">2–4 pages (Business-Starter)</option>
                                            <option value="business-website">5–7 pages (Business-Website)</option>
                                            <option value="custom-website">8+ pages (Custom-Website)</option>
                                            <option value="unsure">Not sure yet</option>
                                        </select>
                                    </div>
                                    <div className="project-form-input-container">
                                        <h3>Which pages do you need? (optional)</h3>
                                        <div className="project-form-page-checkboxes">
                                            <div className="project-form-input-wrapper">
                                                <input type="checkbox" id="project-form-home" checked={projectForm.pages.includes("home")} 
                                                onChange={(event) => setProjectForm({...projectForm, pages: event.target.checked? [...projectForm.pages, "home"]
                                                :projectForm.pages.filter(page => page !== "home")})}/>
                                                <label htmlFor="project-form-home">Home</label>
                                            </div>
                                            <div className="project-form-input-wrapper">
                                                <input type="checkbox" id="project-form-about-us" checked={projectForm.pages.includes("about-us")} 
                                                onChange={(event) => setProjectForm({...projectForm, pages: event.target.checked? [...projectForm.pages, "about-us"]
                                                :projectForm.pages.filter(page => page !== "about-us")})}/>
                                                <label htmlFor="project-form-about-us">About us</label>
                                            </div>
                                            <div className="project-form-input-wrapper">
                                                <input type="checkbox" id="project-form-services" checked={projectForm.pages.includes("services")} 
                                                onChange={(event) => setProjectForm({...projectForm, pages: event.target.checked? [...projectForm.pages, "services"]
                                                :projectForm.pages.filter(page => page !== "services")})}/>
                                                <label htmlFor="project-form-services">Services</label>
                                            </div>
                                            <div className="project-form-input-wrapper">
                                                <input type="checkbox" id="project-form-contact" checked={projectForm.pages.includes("contact")} 
                                                onChange={(event) => setProjectForm({...projectForm, pages: event.target.checked? [...projectForm.pages, "contact"]
                                                :projectForm.pages.filter(page => page !== "contact")})}/>
                                                <label htmlFor="project-form-contact">Contact</label>
                                            </div>
                                            <div className="project-form-input-wrapper">
                                                <input type="checkbox" id="project-form-gallery" checked={projectForm.pages.includes("gallery")} 
                                                onChange={(event) => setProjectForm({...projectForm, pages: event.target.checked? [...projectForm.pages, "gallery"]
                                                :projectForm.pages.filter(page => page !== "gallery")})}/>
                                                <label htmlFor="project-form-gallery">Gallery</label>
                                            </div>
                                            <div className="project-form-input-wrapper">
                                                <input type="checkbox" id="project-form-faq" checked={projectForm.pages.includes("faq")} 
                                                onChange={(event) => setProjectForm({...projectForm, pages: event.target.checked? [...projectForm.pages, "faq"]
                                                :projectForm.pages.filter(page => page !== "faq")})}/>
                                                <label htmlFor="project-form-faq">FAQ</label>
                                            </div>
                                            <div className="project-form-input-wrapper">
                                                <input type="checkbox" id="project-form-blog" checked={projectForm.pages.includes("blog")} 
                                                onChange={(event) => setProjectForm({...projectForm, pages: event.target.checked? [...projectForm.pages, "blog"]
                                                :projectForm.pages.filter(page => page !== "blog")})}/>
                                                <label htmlFor="project-form-blog">Blog</label>
                                            </div>
                                            <div className="project-form-input-wrapper">
                                                <input type="checkbox" id="project-form-misc" checked={projectForm.pages.includes("misc")} 
                                                onChange={(event) => setProjectForm({...projectForm, pages: event.target.checked? [...projectForm.pages, "misc"]
                                                :projectForm.pages.filter(page => page !== "misc")})}/>
                                                <label htmlFor="project-form-misc">Other</label>
                                            </div>
                                        </div>
                                        {projectForm.pages.includes("misc") &&(
                                            <div className="project-form-input-container">
                                                <label htmlFor="project-form-other-pages">
                                                    What other pages do you need?
                                                </label>
                                                <textarea id="project-form-other-pages" value={projectForm.otherPages}
                                                onChange={(event) => setProjectForm({...projectForm, otherPages: event.target.value})} />
                                            </div>)}
                                    </div>
                                </div>
                            </fieldset>
                            <fieldset>
                                <legend>Features (optional)</legend>
                                <div className="project-form-feature-checkboxes">
                                    {features.map((feature) => (<div key={feature.value} className="project-form-input-wrapper">
                                        <input type="checkbox" id={`project-form-${feature.value}`} checked={projectForm.features.includes(feature.value)} 
                                        onChange={(event) => setProjectForm({...projectForm, features: event.target.checked? [...projectForm.features, feature.value]
                                            :projectForm.features.filter(selectedFeature => selectedFeature !== feature.value)
                                        })} />
                                        <label htmlFor={`project-form-${feature.value}`}>{feature.label}</label>
                                    </div>))}
                                </div>
                                {projectForm.features.includes("misc") &&(
                                            <div className="project-form-input-container">
                                                <label htmlFor="project-form-other-features">
                                                    What other features do you need?
                                                </label>
                                                <textarea id="project-form-other-features" value={projectForm.otherFeatures}
                                                onChange={(event) => setProjectForm({...projectForm, otherFeatures: event.target.value})} />
                                            </div>)}
                            </fieldset>
                            <fieldset>
                                <legend>Additional information</legend>
                                <div className="project-form-textarea-container">
                                    <div className="project-form-input-container">
                                        <label htmlFor="project-form-message">Is there anything else I should know about your project?</label>
                                        <textarea id="project-form-message" value={projectForm.message} placeholder="Write your message here..." 
                                        onChange={(event) => {setProjectForm({...projectForm, message: event.target.value});
                                        setProjectErrors({...projectErrors, message: ""})}} />
                                        {projectErrors.message &&(<p className="project-form-error">{projectErrors.message}</p>)}
                                    </div>
                                </div>
                            </fieldset>
                            <div className="project-form-privacy">
                                    <input type="checkbox" id="project-form-privacy-check" checked={projectForm.privacyAccepted} 
                                    onChange={(event) => {setProjectForm({...projectForm, privacyAccepted: event.target.checked});
                                    setProjectErrors({...projectErrors, privacyAccepted: ""})}} />
                                    <label htmlFor="project-form-privacy-check">I have read the <a href="/datenschutz" target="_blank" rel="noopener noreferrer">privacy notice</a>.</label>
                                </div>
                                {projectErrors.privacyAccepted &&(<p className="project-form-error privacy-error">{projectErrors.privacyAccepted}</p>)}
                                <div className="project-form-submit-button-container">
                                    <button type="submit" className="project-form-submit-button">Send inquiry</button>
                                </div>
                            </fieldset>
                        </form>
                    </div>}
            </div>
        </>
    )
}

export default Contact;