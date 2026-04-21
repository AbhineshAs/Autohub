import React, { useState, useMemo, useEffect } from 'react';
import './Insights.css';
import Footer from '../components/Footer';
import { ArrowRight, Filter, ChevronRight } from 'lucide-react';

// Reuse high-quality assets
import imgDataAI from '../assets/media_1273e5ffa574ba0e8a2f4000ef61060facffbcf8c.jpg';
import imgSDV from '../assets/media_1479a41f68a4743ac427875b886ee0c846239cbe2.jpg';
import imgCloud from '../assets/media_1777a0a70b9c762522fc5c4099f221e2f60a1b925.jpg';
import imgEng from '../assets/colleagues-working-project-discussing-details.jpg';

const StoryCard = ({ story, index }) => (
    <div className={`tv-story-card reveal-on-scroll stagger-${(index % 3) + 1}`}>
        <div className="story-img-wrap">
            <img src={story.image} alt={story.title} />
            <div className="story-industry">{story.category}</div>
        </div>
        <div className="story-content">
            <div className="story-meta">
                <span className="story-tech">{story.tech}</span>
            </div>
            <h3>{story.title}</h3>
            <p>{story.desc}</p>
            <button className="text-btn">View Case Study <ChevronRight size={16} /></button>
        </div>
    </div>
);

const Insights = () => {
    const [activeFilter, setActiveFilter] = useState('All');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const stories = useMemo(() => [
        {
            category: 'Retail',
            tech: 'AI / Machine Learning',
            title: 'Automated Product Classification',
            desc: 'Developed an AI solution for GPC code prediction with 95% accuracy for global retail standards.',
            image: imgDataAI
        },
        {
            category: 'Mobility',
            tech: 'Cloud / IoT',
            title: 'Fleet Intelligence Platform',
            desc: 'Modernized risk management for a global fleet, reducing insurance premiums through real-time scoring.',
            image: imgSDV
        },
        {
            category: 'Healthcare',
            tech: 'Computer Vision',
            title: 'AI Diagnostic Assistance',
            desc: 'Revolutionized wound care diagnosis with specialized computer vision models for clinicians.',
            image: imgCloud
        },
        {
            category: 'Logistics',
            tech: 'Data Science',
            title: 'Supply Chain Optimization',
            desc: 'Implemented predictive modeling to reduce logistics overhead and improve last-mile delivery efficiency.',
            image: imgEng
        },
        {
            category: 'Finance',
            tech: 'Blockchain',
            title: 'Secure Asset Registry',
            desc: 'Redefining real estate transparency with a smart-contract powered registry for secure property transfers.',
            image: imgDataAI
        },
        {
            category: 'Healthcare',
            tech: 'AI / NLP',
            title: 'Conversational Patient Care',
            desc: 'AI-powered proctoring and patient engagement solutions ensuring integrity and engagement.',
            image: imgSDV
        }
    ], []);

    const filters = ['All', 'Retail', 'Mobility', 'Healthcare', 'Finance', 'Logistics'];

    const filteredStories = activeFilter === 'All' 
        ? stories 
        : stories.filter(story => story.category === activeFilter);

    return (
        <div className="home-wrapper Autohub-theme">
            {/* --- HERO SECTION --- */}
            <section className="bg-flow-dark section-padding" style={{paddingTop: '12rem'}}>
                <div className="container">
                    <div className="reveal-on-scroll text-center" style={{maxWidth: '800px', margin: '0 auto'}}>
                        <span className="tv-badge justify-center">CUSTOMER STORIES</span>
                        <h1>
                            <span className="scroll-fill-text fill-accent">Delivering Guaranteed</span> <br />
                            <span className="scroll-fill-text fill-main-light">Business Value</span>
                        </h1>
                        <p className="opacity-80">
                            Explore how we help global enterprises navigate digital disruption 
                            with scalable, secure, and innovative technology solutions.
                        </p>
                    </div>
                </div>
            </section>

            {/* --- FILTER BAR --- */}
            <div className="tv-filter-bar bg-light">
                <div className="container">
                    <div className="filter-inner reveal-on-scroll">
                        {filters.map(f => (
                            <button 
                                key={f} 
                                className={`filter-tag ${activeFilter === f ? 'active' : ''}`}
                                onClick={() => setActiveFilter(f)}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* --- STORIES GRID --- */}
            <section className="section-padding">
                <div className="container">
                    <div className="tv-stories-grid">
                        {filteredStories.map((story, idx) => (
                            <StoryCard key={idx} story={story} index={idx} />
                        ))}
                    </div>
                </div>
            </section>

            {/* --- CONTACT CTA --- */}
            {/* --- CONTACT CTA (Flow) --- */}
            <section className="bg-flow-dark section-padding text-center">
                <div className="container">
                    <div className="tv-cta-flow-grid reveal-on-scroll">
                        <div className="cta-flow-text">
                            <h2>
                                <span className="scroll-fill-text fill-accent">Ready to write</span> <br />
                                <span className="scroll-fill-text fill-main-light">your Success Story?</span>
                            </h2>
                            <p className="opacity-70">Partner with us to transform your vision into a digital reality.</p>
                        </div>
                        <div className="cta-flow-action">
                            <button className="btn btn-primary">Let's Talk <ChevronRight size={18} /></button>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Insights;
