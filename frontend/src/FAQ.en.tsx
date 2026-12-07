import './FAQ.css';
import { useState } from 'react';

function FAQ () {
    const [openFAQ, setOpenFAQ] = useState<number | null>(null);


    const faqItems = [
        {
            question: "How long does it take to build a website?",
            answer: "The timeline depends on the scope and features. A smaller business website may be ready within a few days; larger projects can take longer. I provide a realistic estimate before work begins."
        },
        {
            question: "How much does a website cost?",
            answer: "Pricing depends on scope and functionality. A simple business website costs less than a large online store or custom application. The pricing page and calculator provide an initial estimate."
        },
        {
            question: "Do I need to provide text and images?",
            answer: "We can use your existing text, images and logo. If content is missing, we discuss what is needed and how to put it together."
        },
        {
            question: "How does payment work?",
            answer: "A 50% deposit is due at the start. The remaining 50% is paid after completion and approval."
        },
        {
            question: "Can I request changes during development?",
            answer: "Of course. I keep you informed and we make important decisions together so the finished website suits your business."
        },
        {
            question: "Can my website be expanded later?",
            answer: "Yes. Additional pages, features, languages, booking systems or an online store can be added later."
        },
        {
            question: "What happens after launch?",
            answer: "The first month of maintenance and support is included. Afterwards you can manage the website yourself or choose ongoing maintenance and support."
        },
        {
            question: "Can you redesign my existing website?",
            answer: "Yes. Depending on your existing website, an update or a complete rebuild may make sense. We can review it together."
        },
    ]

    return (
        <section className='faq-content' id="faq">
            <div className='faq-header'>
                <h2>Any questions?</h2>
                <p>Answers to common questions about your website and working together.</p>
            </div>
            <div className='faq-items'>
                {faqItems.map((item, index) => (
                <div className='faq-item' key={index}>
                    <button className='faq-question' onClick={() => setOpenFAQ(openFAQ === index? null: index)}>
                        <span>{item.question}</span>
                        <span className={`faq-plus ${openFAQ === index ? "open" : ""}`}>+</span>
                    </button>
                    <div className={`faq-answer ${openFAQ === index ? "open" : ""}`}>
                        <p>{item.answer}</p>
                    </div>
                </div>))}
            </div>
        </section>
    )
}

export default FAQ;