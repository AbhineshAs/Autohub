import React, { useEffect } from 'react';
import './Career.css';
import Footer from '../components/Footer';
import { Users, Clock, Globe, Award, Smile, Calendar, ChevronRight } from 'lucide-react';

// Images
import careerHeroImg from '../assets/career_hero_office_1776400791072.png';
import teamJoyImg from '../assets/team_joy_celebration_1776400831674.png';

const BenefitCard = ({ title, desc, icon: Icon, index }) => (
    <div className={`tv-benefit-card reveal-on-scroll stagger-${(index % 3) + 1}`}>
        <div className="benefit-icon-box">
            <Icon size={24} />
        </div>
        <h3>{title}</h3>
        <p>{desc}</p>
    </div>
);

const Career = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const benefits = [
        { title: "Excellent team", desc: "Collaborate with certified software engineers and industry veterans.", icon: Users },
        { title: "Freedom to work", desc: "Flexible timings designed to maximize personal and professional productivity.", icon: Clock },
        { title: "Fun & Engagement", desc: "Trips, indoor games, and social leagues focused on team wellness.", icon: Smile },
        { title: "Global Scale", desc: "Exposure to international projects across North America and Europe.", icon: Globe },
        { title: "Competitive Pay", desc: "Industry-leading compensation packages and performance bonuses.", icon: Award },
        { title: "Workplace Events", desc: "Annual celebrations and talent showcases for every employee.", icon: Calendar },
    ];

    const jobCategories = [
        { title: "Engineering", count: 12 },
        { title: "QA & Testing", count: 5 },
        { title: "Data Science", count: 3 },
        { title: "Human Resources", count: 2 },
    ];

    return (
        <div className="home-wrapper Autohub-theme">
            {/* --- HERO SECTION --- */}
            <section className="bg-flow-dark section-padding" style={{paddingTop: '12rem'}}>
                <div className="container">
                    <div className="wwd-split-layout">
                        <div className="reveal-on-scroll">
                            <span className="tv-badge">CAREERS</span>
                            <h1>
                                <span className="scroll-fill-text fill-accent">Build Your Future</span> <br />
                                <span className="scroll-fill-text fill-main-light">at a Great Place to Work</span>
                            </h1>
                            <p className="opacity-80 max-600">
                                Join a "Great Place to Work-Certified™" organization where innovation meets 
                                a high-trust, high-performance culture. Empowering every individual to lead and learn.
                            </p>
                            <div className="hero-actions">
                                <button className="btn btn-primary">Browse Openings <ChevronRight size={18} /></button>
                            </div>
                        </div>
                        <div className="reveal-on-scroll stagger-1">
                            <div className="img-reveal-wrap">
                                <img src={careerHeroImg} alt="Careers at Autohub" />
                                <div className="img-accent-border"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- CULTURE SECTION --- */}
            <section className="section-padding">
                <div className="container">
                    <div className="wwd-split-layout invert">
                        <div className="reveal-on-scroll">
                            <div className="img-reveal-wrap">
                                <img src={teamJoyImg} alt="Life at Autohub" />
                                <div className="img-accent-border"></div>
                            </div>
                        </div>
                        <div className="reveal-on-scroll stagger-1">
                            <span className="tv-badge">LIFE AT AUTOHUB</span>
                            <h2>
                                <span className="scroll-fill-text fill-accent">Feel the Joy</span> <br />
                                <span className="scroll-fill-text fill-main-dark">of Work</span>
                            </h2>
                            <p className="text-muted">
                                We value creativity, collaboration, and professional growth. 
                                Our workplace is built on mutual respect and commitment to excellence. 
                                We don't just build software; we build careers and lifelong friendships.
                            </p>
                            <div className="val-pillars">
                                <div className="p-item">
                                    <div className="p-dot"></div>
                                    <span>Diversity & Inclusion</span>
                                </div>
                                <div className="p-item">
                                    <div className="p-dot"></div>
                                    <span>Continuous Learning</span>
                                </div>
                                <div className="p-item">
                                    <div className="p-dot"></div>
                                    <span>Innovation Mindset</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- BENEFITS --- */}
            <section className="bg-light section-padding">
                <div className="container">
                    <div className="section-header centered mb-5">
                        <span className="tv-badge justify-center">OUR PERKS</span>
                        <h2 className="section-title">
                            <span className="scroll-fill-text fill-accent">Why Join</span> <br />
                            <span className="scroll-fill-text fill-main-dark">Us?</span>
                        </h2>
                    </div>
                    <div className="tv-benefits-grid">
                        {benefits.map((b, i) => (
                            <BenefitCard key={i} {...b} index={i} />
                        ))}
                    </div>
                </div>
            </section>

            {/* --- JOB LIST --- */}
            <section className="section-padding">
                <div className="container">
                    <div className="section-header centered mb-5">
                        <span className="tv-badge justify-center">OPEN POSITIONS</span>
                        <h2 className="section-title">
                            <span className="scroll-fill-text fill-accent">Choose Your</span> <br />
                            <span className="scroll-fill-text fill-main-dark">Opportunity</span>
                        </h2>
                    </div>
                    
                    <div className="job-cat-list">
                        {jobCategories.map((cat, i) => (
                            <div key={i} className="job-cat-item reveal-on-scroll">
                                <div className="cat-info">
                                    <h3>{cat.title}</h3>
                                    <span>{cat.count} Openings</span>
                                </div>
                                <button className="text-btn">Explore <ChevronRight size={16} /></button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Career;
