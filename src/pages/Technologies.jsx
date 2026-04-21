import React, { useEffect } from 'react';
import './Technologies.css';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { 
  Terminal, Server, Zap, Smartphone, Cloud, Grid, 
  Database, Shield, Layout, Cpu, Globe, Workflow,
  ChevronRight, ArrowRight, Brain, Eye, MessageSquare, 
  Code2, Share2, Layers, Monitor, Tablet, Box, Smartphone as PhoneIcon
} from 'lucide-react';
import { useTilt } from '../hooks/useTilt';
import { useMagnetic } from '../hooks/useMagnetic';

// Specialized Assets
import heroImg from '../assets/modern_office_tech_showcase_1776498783692.png';
import whyUsImg from '../assets/tech_mobile_capabilities_stack_v2_1776498852061.png';
import contactImg from '../assets/team_collaboration_joining_hands_v2_1776498863600.png';

const techCategories = [
    {
        title: "AI & Machine Learning",
        subtitle: "TECHNOLOGIES WE EXCEL IN",
        items: [
            { name: "Python", icon: Terminal, color: "#3776AB" },
            { name: "NLP", icon: MessageSquare, color: "#FF9900" },
            { name: "Computer Vision", icon: Eye, color: "#00D1FF" },
            { name: "Agentic AI", icon: Brain, color: "#743AD5" },
        ]
    },
    {
        title: "Enterprise SaaS Platforms",
        subtitle: "TECHNOLOGIES WE EXCEL IN",
        items: [
            { name: "ServiceNow", icon: Workflow, color: "#81B5A1" },
            { name: "SalesForce", icon: Cloud, color: "#00A1E0" },
            { name: "Zoho", icon: Database, color: "#F4D03F" },
        ]
    },
    {
        title: "Web Development",
        subtitle: "TECHNOLOGIES WE EXCEL IN",
        items: [
            { name: "ColdFusion", icon: Zap, color: "#FF6F00" },
            { name: ".NET", icon: Code2, color: "#512BD4" },
            { name: "Java", icon: Server, color: "#ED8B00" },
            { name: "Python", icon: Terminal, color: "#3776AB" },
            { name: "React JS", icon: Share2, color: "#61DAFB" },
            { name: "Angular", icon: Shield, color: "#DD0031" },
            { name: "Node.js", icon: Cpu, color: "#339933" },
            { name: "PHP", icon: Globe, color: "#777BB4" },
            { name: "Moodle", icon: Layers, color: "#F98012" },
            { name: "Go", icon: Terminal, color: "#00ADD8" },
            { name: "UI/UX", icon: Layout, color: "#E91E63" },
        ]
    },
    {
        title: "Mobile Development",
        subtitle: "TECHNOLOGIES WE EXCEL IN",
        items: [
            { name: "Android", icon: PhoneIcon, color: "#3DDC84" },
            { name: "iOS", icon: Tablet, color: "#000000" },
            { name: "Flutter", icon: Smartphone, color: "#02569B" },
            { name: "React Native", icon: Share2, color: "#61DAFB" },
        ]
    },
    {
        title: "Cloud Solutions",
        subtitle: "TECHNOLOGIES WE EXCEL IN",
        items: [
            { name: "AWS", icon: Cloud, color: "#FF9900" },
            { name: "Azure", icon: Box, color: "#0078D4" },
            { name: "Google Cloud Platform", icon: Cloud, color: "#4285F4" },
            { name: "Docker", icon: Box, color: "#2496ED" },
            { name: "Kubernetes", icon: Grid, color: "#326CE5" },
        ]
    }
];
const Technologies = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const [heroRef, heroStyle] = useTilt(10);
    const [whyRef, whyStyle] = useTilt(15);
    const [magRef, magStyle] = useMagnetic(0.3);

    return (
        <div className="home-wrapper Autohub-theme technologies-page">
            <Navbar />

            <main>
                {/* --- HERO SECTION --- */}
                <section className="wwd-hero section-padding">
                    <div className="container">
                        <div className="hero-grid">
                            <div className="hero-text reveal-on-scroll">
                                <span className="tv-badge">TECHNOLOGY</span>
                                <h1 className="display-title main-heading-standard">
                                    <span className="text-teal-combo">Future-Proof Digital Solutions</span>
                                </h1>

                                <p className="section-subtext">
                                    We help you build powerful digital solutions with ColdFusion, Python, .NET, Go, Java, 
                                    JavaScript, AWS, Azure, PHP, iOS, and Kotlin delivering seamless performance 
                                    across web and mobile platforms.
                                </p>
                                <button className="btn btn-primary mt-4" ref={magRef} style={magStyle}>Contact Now <ChevronRight size={18} /></button>
                            </div>
                            <div className="hero-visual reveal-on-scroll stagger-1" ref={heroRef} style={heroStyle}>
                                <div className="rounded-office-frame">
                                    <img src={heroImg} alt="Modern Tech Office" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* --- WHY CHOOSE US --- */}
                <section className="wwd-why-us section-padding bg-light">
                    <div className="container">
                        <div className="why-grid">
                            <div className="why-visual reveal-on-scroll" ref={whyRef} style={whyStyle}>
                                <div className="image-stack-wrapper">
                                    <div className="main-stack-img">
                                        <img src={whyUsImg} alt="Mobile Connectivity" />
                                    </div>
                                    <div className="overlay-accent accent-bar-wow"></div>
                                </div>
                            </div>
                            <div className="why-text reveal-on-scroll stagger-1">
                                <div className="section-header">
                                    <span className="tv-badge">→ WHY CHOOSE US</span>
                                    <h2 className="section-title main-heading-standard">
                                        <span className="text-teal-combo">Innovative & Reliable Technology Solutions</span>
                                    </h2>

                                    <p className="section-subtext">
                                        We specialize in cutting-edge IT solutions designed to enhance efficiency, 
                                        security, and scalability for businesses of all sizes.
                                    </p>
                                </div>
                                <div className="features-check-grid">
                                    <div className="check-item">
                                        <div className="check-icon"><Shield size={20} /></div>
                                        <span>Scalable & Future-Ready Solutions</span>
                                    </div>
                                    <div className="check-item">
                                        <div className="check-icon"><Zap size={20} /></div>
                                        <span>Advanced AI & Automation Provider</span>
                                    </div>
                                    <div className="check-item">
                                        <div className="check-icon"><Cloud size={20} /></div>
                                        <span>Robust Cybersecurity & Cloud Services</span>
                                    </div>
                                    <div className="check-item">
                                        <div className="check-icon"><Smartphone size={20} /></div>
                                        <span>Seamless Web & Mobile Integration</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* --- TECH GRID --- */}
                <section className="tech-master-grid section-padding">
                    <div className="container">
                        {techCategories.map((cat, idx) => (
                            <div key={idx} className="tech-category-group">
                                <div className="category-header reveal-on-scroll">
                                    <span className="cat-badge">→ {cat.subtitle}</span>
                                    <h2 className="cat-title main-heading-standard">
                                      <span className="text-teal-combo">{cat.title}</span>
                                    </h2>

                                </div>
                                <div className="tech-tiles-grid">
                                    {cat.items.map((item, i) => (
                                        <div key={i} className="tech-tile-card">
                                            <div className="tile-icon-wrap" style={{ color: item.color }}>
                                                <item.icon size={32} />
                                            </div>
                                            <span className="tile-name">{item.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* --- TALK TO US (Consultation) --- */}
                <section className="bg-dark tv-consultation">
                    <div className="container">
                        <div className="consult-grid">
                            <div className="consult-visual reveal-on-scroll">
                                <img src={contactImg} alt="Partnership" className="consult-img" />
                            </div>
                            <div className="consult-form-wrap reveal-on-scroll stagger-1">
                                <div className="section-header">
                                    <span className="tv-badge">→ TALK TO US</span>
                                    <h2 className="section-title main-heading-standard">
                                      <span className="text-teal-combo">Crafting digital strategies that work</span>
                                    </h2>

                                </div>
                                <form className="compact-form">
                                    <div className="form-group">
                                        <input type="text" placeholder="Your Name" />
                                    </div>
                                    <div className="form-group">
                                        <input type="text" placeholder="Enter Phone" />
                                    </div>
                                    <div className="form-group">
                                        <input type="email" placeholder="Email Address" />
                                    </div>
                                    <div className="form-group">
                                        <textarea placeholder="Message"></textarea>
                                    </div>
                                    <button className="btn btn-primary w-100">CONNECT WITH US</button>
                                </form>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default Technologies;
