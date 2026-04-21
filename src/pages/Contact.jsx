import React, { useEffect } from 'react';
import './Contact.css';
import Footer from '../components/Footer';
import { Mail, MapPin, Phone, Send, ChevronRight } from 'lucide-react';

// Assets
import contactHeroImg from '../assets/contact_hero_reception_1776405661330.png';

const LocationCard = ({ country, city, address, phone, index }) => (
    <div className={`tv-location-card reveal-on-scroll stagger-${index + 1}`}>
        <div className="loc-header">
            <h3>{country}</h3>
            <span>{city}</span>
        </div>
        <div className="loc-body">
            <p><MapPin size={14} /> {address}</p>
            {phone && <p><Phone size={14} /> <a href={`tel:${phone}`}>{phone}</a></p>}
        </div>
    </div>
);

const Contact = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const locations = [
        {
            country: 'Canada',
            city: 'Sherwood Park',
            address: '281 Seneca Road, Sherwood Park, AB TBA 486, Canada',
            phone: '(780) 908-2366'
        },
        {
            country: 'UAE',
            city: 'Dubai',
            address: 'Autohub INFOTECH, FZCO, Dubai Silicon Oasis, DOP Building A1, Dubai, UAE'
        },
        {
            country: 'UK',
            city: 'Chertsey',
            address: 'Regus Chertsey, 3000 Hillswood Dr. Hillswood Business Park, Chertsey KT16 ORG, United Kingdom',
            phone: '+44 7307879714'
        },
        {
            country: 'India (Kochi)',
            city: 'Infopark',
            address: 'First Floor, Lulu Cyber Tower, Infopark, Cochin, Kerala - 682 030',
            phone: '+91 484 401 4666'
        },
        {
            country: 'India (TVM)',
            city: 'Technopark',
            address: 'Module No: 2306, Third Floor, Yamuna, Tower II, Technopark Phase III, Trivandrum, Kerala - 695581',
            phone: '+91 471 401 4953'
        }
    ];

    return (
        <div className="home-wrapper Autohub-theme">
            {/* --- HERO SECTION --- */}
            <section className="bg-dark section-padding" style={{paddingTop: '12rem'}}>
                <div className="container">
                    <div className="wwd-split-layout">
                        <div className="reveal-on-scroll">
                            <span className="tv-badge">CONTACT US</span>
                            <h1>
                                <span className="scroll-fill-text fill-accent">Let's Craft Your</span> <br />
                                <span className="scroll-fill-text fill-main-light">Digital Strategy</span>
                            </h1>
                            <p className="text-white opacity-80 max-600">
                                Get in touch with us to transform your ideas into reality. 
                                Whether you're looking for enterprise modernization or AI-driven growth 
                                strategies, our experts are here to help.
                            </p>
                        </div>
                        <div className="reveal-on-scroll stagger-1">
                            <div className="img-reveal-wrap">
                                <img src={contactHeroImg} alt="Contact Us" />
                                <div className="img-accent-border"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- CONTACT FORM --- */}
            <section className="section-padding">
                <div className="container">
                    <div className="wwd-split-layout">
                        <div className="reveal-on-scroll">
                            <span className="tv-badge">SEND A MESSAGE</span>
                            <h2 className="section-title">
                                <span className="scroll-fill-text fill-accent">Have a Project?</span> <br />
                                <span className="scroll-fill-text fill-main-dark">Let's Connect</span>
                            </h2>
                            <p className="text-muted">Fill in your details, and our technical consultants will reach out within 24 hours.</p>
                            
                            <div className="contact-quick-info">
                                <div className="q-item">
                                    <Mail size={20} className="text-secondary" />
                                    <span>info@autohubmobility.link</span>
                                </div>
                                <div className="q-item">
                                    <Phone size={20} className="text-secondary" />
                                    <span>+91 471 401 4953</span>
                                </div>
                            </div>
                        </div>
                        
                        <div className="reveal-on-scroll stagger-1">
                            <form className="tv-contact-form">
                                <div className="form-grid">
                                    <input type="text" placeholder="Full Name" required />
                                    <input type="tel" placeholder="Phone Number" />
                                </div>
                                <input type="email" placeholder="Email Address" required />
                                <textarea placeholder="How can we help you?" rows="5" required></textarea>
                                <button className="btn btn-primary w-full">Submit Inquiry <ChevronRight size={18} /></button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- LOCATIONS --- */}
            <section className="bg-light section-padding">
                <div className="container">
                    <div className="section-header centered mb-5">
                        <span className="tv-badge justify-center">GLOBAL PRESENCE</span>
                        <h2 className="section-title">
                            <span className="scroll-fill-text fill-accent">Our Global</span> <br />
                            <span className="scroll-fill-text fill-main-dark">Offices</span>
                        </h2>
                    </div>
                    
                    <div className="tv-locations-grid">
                        {locations.map((loc, i) => (
                            <LocationCard key={i} {...loc} index={i} />
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Contact;
