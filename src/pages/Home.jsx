import React, { useState, useEffect } from 'react'
import {
    Bot,
    Cloud,
    CpuIcon,
    ChevronRight,
    ArrowRight,
    CheckCircle2,
    Users,
    Globe,
    Mail,
    Phone,
    MessageSquare,
    ShieldCheck,
    Zap,
    Layout,
    Smartphone,
    BarChart3,
    Search,
    Database
} from 'lucide-react'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import TopMarquee from '../components/TopMarquee'
import './Home.css'
import { useMousePosition } from '../hooks/useMousePosition'
import { useTilt } from '../hooks/useTilt'
import { useMagnetic } from '../hooks/useMagnetic'

// New Assets
import slide1 from '../assets/Web-banner-option 3 (1).webp'
import slide2 from '../assets/cyberpunk-cyborg-analyzing-data-screen.jpg'
import slide3 from '../assets/rear-view-programmer-working-all-night-long.jpg'
import teamPhoto from '../assets/home_team.png'
import mapImg from '../assets/minimalist_map.png'
import partnersBanner from '../assets/partners_banner.png'


const AnimatedCounter = ({ target, duration = 2000, suffix = "" }) => {
    const [count, setCount] = useState(0);
    const [triggered, setTriggered] = useState(false);
    const countRef = React.useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting && !triggered) {
                setTriggered(true);
            }
        }, { threshold: 0.1 });

        if (countRef.current) observer.observe(countRef.current);
        return () => observer.disconnect();
    }, [triggered]);

    useEffect(() => {
        if (!triggered) return;

        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            // Cubic easing for a premium feel
            const easedProgress = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(easedProgress * target));

            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }, [triggered, target, duration]);

    return <span ref={countRef}>{count.toLocaleString()}{suffix}</span>;
};

const Home = () => {
    const [currentSlide, setCurrentSlide] = useState(0)
    const mouse = useMousePosition();
    const [heroRef, heroStyle] = useTilt(10);
    const [magRef, magStyle] = useMagnetic(0.3);

    const heroSlides = [
        { image: slide1 },
        { image: slide2 },
        { image: slide3 },
    ]

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
        }, 5000)
        return () => clearInterval(interval)
    }, [heroSlides.length])

    return (
        <div className="home-wrapper Autohub-theme">
            <Navbar />

            <main>

                {/* --- HERO SECTION --- */}
                <section className="tv-hero spotlight-wrap" ref={heroRef}>
                    <div
                        className="spotlight-glow"
                        style={{
                            left: mouse.x,
                            top: mouse.y,
                            opacity: 0.6
                        }}
                    ></div>
                    <div className="tv-hero-slider">
                        {heroSlides.map((slide, index) => (
                            <div
                                key={index}
                                className={`tv-slide ${index === currentSlide ? 'active' : ''}`}
                            >
                                <img src={slide.image} alt={`Slide ${index + 1}`} />
                            </div>
                        ))}
                        <div className="tv-hero-overlay"></div>
                    </div>
                    <div className="container tv-hero-container">
                        <div className="tv-hero-content reveal-on-scroll reveal-visible">
                            <h1 className="reveal-on-scroll reveal-perspective reveal-visible" style={heroStyle}>
                                <span className="scroll-fill-text fill-accent with-shimmer">Enterprise Modernization</span> <br />
                                <span className="scroll-fill-text fill-main-light">& Mobility</span>
                            </h1>
                            <p className="tv-hero-lead reveal-on-scroll reveal-blur reveal-visible stagger-1">
                                Transforming systems into agile, future-ready applications. Autohub empowers enterprises to unlock smarter growth in the digital era.
                            </p>
                            <div className="tv-hero-actions reveal-on-scroll reveal-visible stagger-2">
                                <button className="btn btn-primary" ref={magRef} style={magStyle}>Our Solutions <ChevronRight size={18} /></button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* --- WHO WE ARE (Innovation Together) --- */}
                <section className="section-padding tv-who-we-are decor-bg">
                    <div className="container">
                        <div className="tv-split-layout">
                            <div className="tv-who-text reveal-on-scroll">
                                <span className="tv-badge">WHO WE ARE</span>
                                <h2 className="section-title">
                                    <span className="scroll-fill-text fill-accent">Driving innovation,</span> <br />
                                    <span className="scroll-fill-text fill-main-dark">together</span>
                                </h2>

                                <div className="tv-feature-list">
                                    <div className="tv-feature-item stagger-1">
                                        <div className="tv-feat-icon"><ShieldCheck /></div>
                                        <div className="tv-feat-info">
                                            <h4>Highest Quality Services</h4>
                                            <p>Delivering top-tier IT services backed by 16 years of expertise.</p>
                                        </div>
                                    </div>
                                    <div className="tv-feature-item stagger-2">
                                        <div className="tv-feat-icon"><Zap /></div>
                                        <div className="tv-feat-info">
                                            <h4>Perfect Business Solution</h4>
                                            <p>Customized solutions that fit your business like a glove.</p>
                                        </div>
                                    </div>
                                    <div className="tv-feature-item stagger-3">
                                        <div className="tv-feat-icon"><CheckCircle2 /></div>
                                        <div className="tv-feat-info">
                                            <h4>Commitment to Deliver</h4>
                                            <p>Driven by dedication, we deliver on every promise - always.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="tv-who-visual reveal-on-scroll stagger-1">
                                <div className="tv-image-stack">
                                    <img src={teamPhoto} alt="Our Team" className="tv-main-img" />
                                    <div className="tv-google-rating">
                                        <div className="google-icon">G</div>
                                        <div className="rating-info">
                                            <div className="stars">★★★★★</div>
                                            <span>Google Customer Rating</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* --- PARTNERS --- */}
                <section className="tv-partners">
                    <div className="container">
                        <div className="partners-flex">
                            <div className="partner-logo"><span>BIS</span> SAFETY SOFTWARE</div>
                            <div className="partner-logo"><span>LUMA</span></div>
                            <div className="partner-logo">wagepoint</div>
                            <div className="partner-logo"><span>TUTORS</span> valley</div>
                        </div>
                    </div>
                </section>
                {/* --- GLOBAL METRICS --- */}
                <section className="tv-counters bg-light section-padding">
                    <div className="container">
                        <div className="counters-grid">
                            <div className="counter-item reveal-on-scroll">
                                <span className="c-num"><AnimatedCounter target={2000} suffix="+" /></span>
                                <span className="c-label">Projects Completed</span>
                            </div>
                            <div className="counter-item reveal-on-scroll stagger-1">
                                <span className="c-num"><AnimatedCounter target={1000} suffix="+" /></span>
                                <span className="c-label">Global Clients</span>
                            </div>
                            <div className="counter-item reveal-on-scroll stagger-2">
                                <span className="c-num"><AnimatedCounter target={30} suffix="+" /></span>
                                <span className="c-label">Countries Served</span>
                            </div>
                            <div className="counter-item reveal-on-scroll stagger-3">
                                <span className="c-num"><AnimatedCounter target={15} suffix="+" /></span>
                                <span className="c-label">Years of Expertise</span>
                            </div>
                        </div>
                    </div>
                </section>


                {/* --- INSIGHTS / PROJECTS --- */}
                <section className="section-padding tv-insights bg-light">
                    <div className="container">
                        <div className="section-header centered">
                            <span className="tv-badge">OUR INSIGHTS</span>
                            <h2 className="section-title">
                                <span className="scroll-fill-text fill-accent">Transforming Ideas</span> <br />
                                <span className="scroll-fill-text fill-main-dark">Into Reality</span>
                            </h2>
                            <p className="section-subtext">Our expertise reflected through successful projects.</p>
                        </div>

                        <div className="tv-insights-grid reveal-on-scroll">
                            {[
                                {
                                    title: 'Streamlining Agricultural Trade: AI-Enabled E-Commerce',
                                    category: 'AGRITECH',
                                    img: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=800&q=80'
                                },
                                {
                                    title: 'Real Estate Surveyor Platform: Property Inspections',
                                    category: 'REAL ESTATE',
                                    img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80'
                                },
                                {
                                    title: 'Healthcare Advancement: Advanced Records Platform',
                                    category: 'HEALTHCARE',
                                    img: 'https://images.unsplash.com/photo-1576091160550-217359f41f4a?auto=format&fit=crop&w=800&q=80'
                                }
                            ].map((item, idx) => (
                                <div key={idx} className={`tv-insight-card stagger-${idx + 1}`}>
                                    <div className="insight-img-wrap">
                                        <img src={item.img} alt={item.title} />
                                        <div className="insight-overlay">
                                            <span className="category">{item.category}</span>
                                            <h4>{item.title}</h4>
                                            <a href="#" className="read-more">See Case Study <ArrowRight size={16} /></a>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="centered-btn-row">
                            <button className="btn btn-outline">See More Projects</button>
                        </div>
                    </div>
                </section>

                {/* --- INDUSTRIES --- */}
                <section className="section-padding tv-industries">
                    <div className="container">
                        <div className="section-header">
                            <span className="tv-badge">INDUSTRIES WE TRANSFORM</span>
                            <h2 className="section-title">
                                <span className="scroll-fill-text fill-accent">Tailored solutions</span> <br />
                                <span className="scroll-fill-text fill-main-dark">for every sector</span>
                            </h2>
                            <p className="section-subtext">We understand the unique needs of every industry. Our strategies are built to deliver measurable impact.</p>
                        </div>

                        <div className="tv-industry-grid reveal-on-scroll">
                            {[
                                { name: 'Healthcare & Life Sciences', desc: 'Secure patient portals and AI-driven clinical insights.', img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=400&q=80' },
                                { name: 'Financial Services & Fintech', desc: 'Next-gen banking platforms and automated wealth management.', img: 'https://images.unsplash.com/photo-1550565118-3d143c4a186c?auto=format&fit=crop&w=400&q=80' },
                                { name: 'Education & Learning', desc: 'LMS ecosystems and immersive virtual training environments.', img: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=400&q=80' },
                                { name: 'Retail & eCommerce', desc: 'Hyper-personalized shopping journeys and supply chain automation.', img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=400&q=80' },
                                { name: 'Real Estate & Property', desc: 'Smart building IoT and interactive digital property twins.', img: 'https://images.unsplash.com/photo-1582408921715-18e7806367c1?auto=format&fit=crop&w=400&q=80' },
                                { name: 'HR & Workforce', desc: 'Talent acquisition AI and global payroll harmonization.', img: 'https://images.unsplash.com/photo-1454165833767-1390e70a6fd6?auto=format&fit=crop&w=400&q=80' }
                            ].map((ind, idx) => (
                                <div key={idx} className="tv-industry-card reveal-on-scroll">
                                    <div className="ind-img-wrap">
                                        <img src={ind.img} alt={ind.name} />
                                    </div>
                                    <div className="card-inner">
                                        <h3>{ind.name}</h3>
                                        <p className="ind-desc">{ind.desc}</p>
                                        <div className="explore-line">Explore Solutions <ArrowRight size={14} /></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* --- SERVICES --- */}
                <section className="section-padding tv-services bg-dark">
                    <div className="container">
                        <div className="section-header centered">
                            <span className="tv-badge">OUR SERVICES</span>
                            <h2 className="section-title text-white">
                                <span className="text-accent">Specialized services</span> we offer
                            </h2>
                            <p className="section-subtext text-muted">Explore our comprehensive IT services designed to accelerate your business growth.</p>
                        </div>
                        <div className="tv-services-grid reveal-on-scroll">
                            {[
                                { name: 'Artificial Intelligence', icon: <Bot /> },
                                { name: 'Web Application', icon: <Layout /> },
                                { name: 'Mobile Application', icon: <Smartphone /> },
                                { name: 'IT Consulting', icon: <Users /> },
                                { name: 'Data Science', icon: <BarChart3 /> },
                                { name: 'Cyber Security', icon: <ShieldCheck /> },
                                { name: 'Business Intelligence', icon: <Database /> },
                                { name: 'Quality Assurance', icon: <Search /> }
                            ].map((svc, idx) => (
                                <div key={idx} className="tv-service-card">
                                    <div className="svc-icon">{svc.icon}</div>
                                    <h4>{svc.name}</h4>
                                    <div className="svc-hover">Learn More <ChevronRight size={14} /></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* --- CLIENT MARQUEE (Right to Left Flow) --- */}
                <section className="tv-marquee-section section-padding">
                    <div className="container">
                        <div className="section-header centered mb-5">
                            <h2><span className="tv-badge">OUR TRUSTED PARTNERS</span></h2>

                        </div>

                    </div>

                    <div className="tv-marquee">
                        <div className="tv-marquee-track">
                            {/* Doubled list for seamless infinite scroll */}
                            {[...Array(2)].map((_, i) => (
                                <div key={i} className="marquee-content">
                                    <div className="brand-item"><span>Google</span></div>
                                    <div className="brand-item"><span>Microsoft</span></div>
                                    <div className="brand-item"><span>Amazon</span></div>
                                    <div className="brand-item"><span>Adobe</span></div>
                                    <div className="brand-item"><span>Salesforce</span></div>
                                    <div className="brand-item"><span>SAP</span></div>
                                    <div className="brand-item"><span>Oracle</span></div>
                                    <div className="brand-item"><span>IBM</span></div>
                                    <div className="brand-item"><span>Intel</span></div>
                                    <div className="brand-item"><span>NVIDIA</span></div>
                                    <div className="brand-item"><span>Cisco</span></div>
                                    <div className="brand-item"><span>HP</span></div>
                                    <div className="brand-item"><span>Dell</span></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* --- GLOBAL PRESENCE --- */}
                <section className="section-padding tv-map-section bg-black">
                    <div className="container">
                        <div className="centered mb-5">
                            <span className="tv-op-badge">→ WE OPERATE</span>
                            <h2 className="section-title scroll-fill-text scroll-fill-light">
                                <span className="text-accent">Our Global</span> Footprint
                            </h2>
                        </div>
                        <div className="tv-map-wrap reveal-on-scroll">
                            <img src={mapImg} alt="Global Presence" />
                            <div className="location-dot dot-red pulse-1" style={{ top: '32%', left: '46%' }}></div>
                            <div className="location-dot dot-red pulse-2" style={{ top: '45%', left: '59%' }}></div>
                            <div className="location-dot dot-red pulse-3" style={{ top: '52%', left: '65%' }}></div>
                        </div>
                    </div>
                </section>

                {/* --- CAREER CTA --- */}
                <section className="section-padding tv-career-cta">
                    <div className="container">
                        <div className="tv-career-flex">
                            <div className="tv-career-text">
                                <span className="tv-badge">JOIN WITH US</span>
                                <h2>Be a part of our amazing team</h2>
                                <p>Join a passionate and driven group of individuals working together to create meaningful impact. We value collaboration, innovation, and a positive work culture.</p>
                                <button className="btn btn-primary">Explore Careers</button>
                            </div>
                            <div className="tv-career-testimonials">
                                <div className="tv-testimonial">
                                    <p>"Being part of Autohub has given me immense opportunities to learn and grow every day."</p>
                                    <div className="t-user">
                                        <div className="t-avatar">DJ</div>
                                        <div>
                                            <strong>Deepak Jose</strong>
                                            <span>Technical Accounts Manager</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <TopMarquee />

                {/* --- TALK TO US (Contact) --- */}
                <section className="bg-flow-dark tv-contact">
                    <div className="container">
                        <div className="tv-contact-grid">
                            <div className="tv-contact-info reveal-on-scroll">
                                <span className="tv-badge">TALK TO US</span>
                                <h2 className="section-title">
                                    <span className="scroll-fill-text fill-accent">Crafting digital strategies</span> <br />
                                    <span className="scroll-fill-text fill-main-light">that work</span>
                                </h2>
                                <div className="contact-person">
                                    <div className="p-avatar">AD</div>
                                    <div>
                                        <strong>Let's Strategize Together</strong>
                                        <p>Describe your project and let our experts help you build the future.</p>
                                    </div>
                                </div>
                            </div>
                            <form className="tv-contact-form reveal-on-scroll stagger-1">
                                <div className="form-row">
                                    <input type="text" placeholder="Full Name" />
                                    <input type="text" placeholder="Indian Phone" />
                                </div>
                                <input type="email" placeholder="Email Address" />
                                <textarea placeholder="Message"></textarea>
                                <button className="btn btn-primary w-100">CONNECT WITH US</button>
                            </form>
                        </div>
                    </div>
                </section>

            </main>
            <Footer />
        </div>
    )
}

export default Home
