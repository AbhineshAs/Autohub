import React, { useEffect } from 'react';
import './WhoWeAre.css';
import Footer from './components/Footer';
import { Shield, Brain, Users, Award, Target, Star, Globe, TrendingUp, Cpu, Smartphone, Layout, Workflow, ChevronRight } from 'lucide-react';

// leadership images (Existing assets)
import leader1 from './assets/media_1273e5ffa574ba0e8a2f4000ef61060facffbcf8c.jpg';
import leader2 from './assets/media_1479a41f68a4743ac427875b886ee0c846239cbe2.jpg';
import leader3 from './assets/media_1777a0a70b9c762522fc5c4099f221e2f60a1b925.jpg';
import teamWorking from './assets/colleagues-working-project-discussing-details.jpg';
import jobyJohn from './assets/joby_john.png';
import awardTrophyImg from './assets/award_trophy.png';

const LeadershipCard = ({ leader, index }) => (
    <div className={`leader-card-v2 reveal-on-scroll stagger-${index + 1}`}>
        <div className="leader-visual">
            <div className="portrait-arc"></div>
            <div className="leader-portrait">
                <img src={leader.image} alt={leader.name} loading="lazy" />
            </div>
            <div className="social-trigger">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </div>
        </div>
        <div className="leader-info-v2">
            <h4>{leader.name}</h4>
            <span>{leader.title}</span>
        </div>
    </div>
);

const WhoWeAre = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const leadership = [
        { image: jobyJohn, name: 'Joby John', title: 'Chief Executive Officer' },
        { image: leader2, name: 'Quilo Soman', title: 'Chief Operating Officer' },
        { image: leader3, name: 'Milton F. Emmatty', title: 'Chief Technology Officer' },
    ];

    const partners = [
        { name: 'Adobe Certified', type: 'Adobe' },
        { name: 'Microsoft Azure', type: 'Microsoft' },
        { name: 'AWS Partner', type: 'AWS' },
        { name: 'Google Partner', type: 'Google' },
    ];

    return (
        <div className="home-wrapper Autohub-theme">
            {/* --- HERO SECTION --- */}
            <section className="bg-dark section-padding" style={{paddingTop: '12rem'}}>
                <div className="container">
                    <div className="reveal-on-scroll">
                        <span className="tv-badge">WHO WE ARE</span>
                        <h1>
                            <span className="scroll-fill-text fill-accent">Empowering Global</span> <br />
                            <span className="scroll-fill-text fill-main-light">Businesses with Next-Gen Tech</span>
                        </h1>
                        <p className="text-white opacity-80 max-600">
                            Autohub is a global technology services company with over 15 years 
                             of experience in delivering transformative software solutions to 1000+ clients across 30+ countries.
                        </p>
                    </div>
                </div>
            </section>

            {/* --- CORE NARRATIVE --- */}
            <section className="section-padding">
                <div className="container">
                    <div className="wwd-split-layout">
                        <div className="reveal-on-scroll">
                            <span className="tv-badge">OUR PHILOSOPHY</span>
                            <h2>
                                <span className="scroll-fill-text fill-accent">Fostering Innovation</span> <br />
                                <span className="scroll-fill-text fill-main-dark">through Global Expertise</span>
                            </h2>
                            <p className="text-muted">
                                Our journey began with a vision to bridge the gap between complex business logic 
                                and high-performance digital architecture. Today, we are a "Great Place to Work-Certified™" 
                                organization that prioritizes high-trust and high-performance culture.
                            </p>
                            
                            <div className="val-pillars">
                                <div className="p-item">
                                    <div className="p-dot"></div>
                                    <div>
                                        <strong>Customer Satisfaction</strong>
                                        <p>Ensuring 100% project success through meticulously crafted solutions.</p>
                                    </div>
                                </div>
                                <div className="p-item">
                                    <div className="p-dot"></div>
                                    <div>
                                        <strong>Agile Performance</strong>
                                        <p>Adapting rapidly to technological disruption and market shifts.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="reveal-on-scroll stagger-1">
                            <div className="img-reveal-wrap">
                                <img src={teamWorking} alt="Team Collaboration" />
                                <div className="img-accent-border"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- LEADERSHIP --- */}
            <section className="bg-light section-padding">
                <div className="container">
                    <div className="section-header centered mb-5">
                        <span className="tv-badge justify-center">LEADERSHIP TEAM</span>
                        <h2 className="section-title">
                            <span className="scroll-fill-text fill-accent">Expert Minds,</span> <br />
                            <span className="scroll-fill-text fill-main-dark">Global Solutions</span>
                        </h2>
                        <p className="section-subtext">Strategic guidance from industry veterans to help clients simplify IT transformation.</p>
                    </div>
                    <div className="leadership-cards-grid">
                        {leadership.map((leader, idx) => (
                            <LeadershipCard key={idx} leader={leader} index={idx} />
                        ))}
                    </div>
                </div>
            </section>

            {/* --- CLIENTS LOGO GRID --- */}
            <section className="section-padding">
                <div className="container">
                    <div className="section-header centered mb-5">
                        <span className="tv-badge justify-center">TRUSTED BY THE BEST</span>
                        <h2 className="section-title">
                            <span className="scroll-fill-text fill-accent">Enterprises that</span> <br />
                            <span className="scroll-fill-text fill-main-dark">Believe in Us</span>
                        </h2>
                    </div>
                    <div className="clients-logo-grid">
                        <div className="client-logo reveal-on-scroll">UST</div>
                        <div className="client-logo reveal-on-scroll stagger-1">intel</div>
                        <div className="client-logo reveal-on-scroll stagger-2">NISSAN</div>
                        <div className="client-logo reveal-on-scroll stagger-3">VOLVO</div>
                        <div className="client-logo reveal-on-scroll stagger-4">TATA</div>
                    </div>
                </div>
            </section>

            {/* --- AWARDS & PARTNERS --- */}
            <section className="bg-dark section-padding">
                <div className="container">
                    <div className="wwd-split-layout">
                        <div className="reveal-on-scroll">
                            <span className="tv-badge">RECOGNITIONS</span>
                            <h2 className="text-white">
                                <span className="scroll-fill-text fill-accent">Global Award Winners</span> <br />
                                <span className="scroll-fill-text fill-main-light">& Trusted Partners</span>
                            </h2>
                            <p className="text-white opacity-80 mb-5">
                                Our workplace culture and technological excellence have been recognized globally 
                                through various industry awards and strategic alliances with tech giants.
                            </p>
                            
                            <div className="partner-badges-grid">
                                {partners.map((p, i) => (
                                    <div key={i} className="partner-badge-mini">
                                        <div className="badge-dot"></div>
                                        <span className="text-white">{p.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="reveal-on-scroll stagger-1 centered">
                            <div className="award-visual-box">
                                <img src={awardTrophyImg} alt="Golden Award" className="trophy-img-bounce" />
                                <div className="award-banner">
                                    <span className="year">2024</span>
                                    <span className="title">GOLDEN AWARD WINNER</span>
                                    <span className="sub">Best IT Solution Provider</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default WhoWeAre;
