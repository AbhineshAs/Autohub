import React, { useEffect } from 'react';
import './WhatWeDo.css';
import Footer from '../components/Footer';
import { Bot, Cpu, Globe, Database, Shield, Layout, PenTool, BarChart3, Cloud, Search, Smartphone, ChevronRight } from 'lucide-react';

// Image Imports (Fallback to Home page assets for consistency)
import collabImg from '../assets/rear-view-programmer-working-all-night-long.jpg';
import heroTech from '../assets/hero-tech.png';


const ServiceCategory = ({ title, stack, desc, features, icon: Icon }) => (
    <div className="tv-service-cat reveal-on-scroll">
        <div className="cat-icon-header">
            <div className="cat-icon-wrap">
                <Icon size={32} />
            </div>
            <div className="cat-title-stack">
                <h3>{title}</h3>
                <span className="cat-stack">{stack}</span>
            </div>
        </div>
        <p className="cat-desc">{desc}</p>
        <ul className="cat-features">
            {features.map((f, i) => <li key={i}>{f}</li>)}
        </ul>
        <div className="cat-action">
            <button className="text-btn">Learn More <ChevronRight size={16} /></button>
        </div>
    </div>
);

const WhatWeDo = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const serviceCategories = [
        {
            title: 'Web Development',
            stack: 'Coldfusion, Java, Python, React.js, Angular, PHP',
            desc: 'We build future-ready web ecosystems designed for scale and performance.',
            icon: Globe,
            features: [
                'Progressive Web Apps (PWAs)',
                'Enterprise Portals & E-commerce',
                'API & System Integrations',
                'SEO & Accessibility Compliance'
            ]
        },
        {
            title: 'Mobile Development',
            stack: 'Swift, Kotlin, React Native, Flutter',
            desc: 'Creating immersive mobile experiences that drive results and user loyalty.',
            icon: Smartphone,
            features: [
                'Enterprise Mobility Solutions',
                'IoT-Integrated Mobile Apps',
                'App Store Optimization (ASO)',
                'Secure Offline Functionality'
            ]
        },
        {
            title: 'AI & Machine Learning',
            stack: 'TensorFlow, PyTorch, NLP, Computer Vision',
            desc: 'Intelligent automation and predictive analytics to empower your data.',
            icon: Bot,
            features: [
                'Predictive Business Analytics',
                'Conversational AI & Chatbots',
                'Ethical AI Design Practices',
                'Intelligent RPA Solutions'
            ]
        },
        {
            title: 'Cybersecurity',
            stack: 'SIEM, Encryption Frameworks, Zero-Trust',
            desc: 'Protecting your digital legacy with enterprise-grade security protocols.',
            icon: Shield,
            features: [
                'GDPR, HIPAA & SOC2 Compliance',
                'Threat Detection & Response',
                'Secure DevOps (DevSecOps)',
                'Penetration Testing & Audits'
            ]
        },
        {
            title: 'Cloud & DevOps',
            stack: 'AWS, Azure, GCP, Docker, Kubernetes',
            desc: 'Cloud-native architecture designed for 99.9% availability and rapid scale.',
            icon: Cloud,
            features: [
                'Cloud Migration Strategies',
                'CI/CD Pipeline Automation',
                'Microservices Architecture',
                'Cost & Performance Optimization'
            ]
        },
        {
            title: 'Emerging Technologies',
            stack: 'Blockchain, IoT, AR/VR',
            desc: 'Stay ahead of the disruption with Industry 4.0 readiness.',
            icon: Cpu,
            features: [
                'Decentralized App (dApp) Dev',
                'Smart Device & Edge Computing',
                'Immersive Visual Experiences',
                'Sustainable Tech Innovations'
            ]
        }
    ];

    return (
        <div className="home-wrapper Autohub-theme">
            {/* --- HERO SECTION --- */}
            <section className="wwd-hero-cinematic">
                <div className="hero-bg-overlay">
                    <img src={heroTech} alt="Innovation" />
                    <div className="vignette"></div>
                </div>
                <div className="container">
                    <div className="hero-cinematic-content reveal-on-scroll">
                        <span className="tv-badge">OUR SERVICES</span>
                        <h1>
                            <span className="scroll-fill-text fill-accent">Innovative & Scalable</span> <br /> 
                            <span className="scroll-fill-text fill-main-light">Technology Solutions</span>
                        </h1>
                        <p className="max-600">
                            We offer cutting-edge solutions tailored to your industry, 
                            empowering businesses to thrive in a dynamic digital landscape. 
                        </p>
                        <div className="hero-actions">
                            <button className="btn btn-primary">Contact Now <ChevronRight size={18} /></button>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- COUNTERS SECTION --- */}
            <section className="tv-counters bg-light">
                <div className="container">
                    <div className="counters-grid">
                        <div className="counter-item reveal-on-scroll">
                            <span className="c-num">2000+</span>
                            <span className="c-label">Projects Completed</span>
                        </div>
                        <div className="counter-item reveal-on-scroll stagger-1">
                            <span className="c-num">1000+</span>
                            <span className="c-label">Global Clients</span>
                        </div>
                        <div className="counter-item reveal-on-scroll stagger-2">
                            <span className="c-num">30+</span>
                            <span className="c-label">Countries Served</span>
                        </div>
                        <div className="counter-item reveal-on-scroll stagger-3">
                            <span className="c-num">15+</span>
                            <span className="c-label">Years of Expertise</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- WHY AUTOHUB --- */}
            <section className="wwd-value section-padding">
                <div className="container">
                    <div className="wwd-split-layout">
                        <div className="wwd-val-text reveal-on-scroll">
                            <span className="tv-badge">WHY CHOOSE US?</span>
                            <h2>
                                <span className="scroll-fill-text fill-accent">Driving Transformation</span> <br />
                                <span className="scroll-fill-text fill-main-dark">with Unmatched Competencies</span>
                            </h2>
                            <p className="text-muted">
                                With over a decade of expertise serving global clients, we combine 
                                deep domain knowledge with innovative technologies like AI, Web, 
                                and Mobile to deliver transformative solutions.
                            </p>
                            
                            <div className="val-pillars">
                                <div className="p-item">
                                    <div className="p-dot"></div>
                                    <div>
                                        <strong>Domain Expertise</strong>
                                        <p>Tailored solutions for healthcare, finance, and manufacturing.</p>
                                    </div>
                                </div>
                                <div className="p-item">
                                    <div className="p-dot"></div>
                                    <div>
                                        <strong>Agile Adaptability</strong>
                                        <p>Rapid response to market trends and tech advancements.</p>
                                    </div>
                                </div>
                                <div className="p-item">
                                    <div className="p-dot"></div>
                                    <div>
                                        <strong>Global Partnerships</strong>
                                        <p>Strategic alliances with Adobe, AWS, and GCP.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="wwd-val-image reveal-on-scroll stagger-1">
                            <div className="img-reveal-wrap">
                                <img src={collabImg} alt="Transformation" />
                                <div className="img-accent-border"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- CATEGORIES GRID --- */}
            <section className="wwd-categories bg-light section-padding">
                <div className="container">
                    <div className="section-header centered mb-5">
                        <h2 className="section-title">
                            <span className="scroll-fill-text fill-accent">Our Core Service</span> <br />
                            <span className="scroll-fill-text fill-main-dark">Capabilities</span>
                        </h2>
                        <p className="section-subtext">Comprehensive technology services designed to navigate complex digital terrain.</p>
                    </div>
                    
                    <div className="tv-cat-grid">
                        {serviceCategories.map((cat, idx) => (
                            <ServiceCategory key={idx} {...cat} />
                        ))}
                    </div>
                </div>
            </section>

            {/* --- FINAL CTA (Consultation Flow) --- */}
            <section className="bg-flow-dark section-padding">
                <div className="container">
                    <div className="tv-cta-flow-grid reveal-on-scroll">
                        <div className="cta-flow-text">
                            <span className="tv-badge">READY TO START?</span>
                            <h2 className="text-white">
                                <span className="scroll-fill-text fill-accent">Need a winning</span> <br />
                                <span className="scroll-fill-text fill-main-light">digital strategy?</span>
                            </h2>
                            <p className="text-white opacity-70">Describe your project and let our experts build the future.</p>
                        </div>
                        <div className="cta-flow-action">
                            <button className="btn btn-primary">Start Your Conversation <ChevronRight size={18} /></button>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default WhatWeDo;
