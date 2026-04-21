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
    <a href={story.link} target="_blank" rel="noopener noreferrer" className={`tv-story-card reveal-on-scroll stagger-${(index % 3) + 1}`} style={{ textDecoration: 'none', color: 'inherit' }}>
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
            <div className="text-btn" style={{ color: 'var(--secondary)', fontWeight: '700', marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                Visit Website <ChevronRight size={16} />
            </div>
        </div>
    </a>
);

const Insights = () => {
    const [activeFilter, setActiveFilter] = useState('All');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const stories = useMemo(() => [
        {
            category: 'Cultural',
            tech: 'CMS / Web Presence',
            title: 'Pangod Ukavil Bhagavathy',
            desc: 'Digital sanctuary for devotees, featuring virtual tours and event management.',
            image: 'https://images.unsplash.com/photo-1544006659-f0b21f04cb1d?auto=format&fit=crop&w=800&q=80',
            link: 'https://www.pangodukavilbhagavathy.com/'
        },
        {
            category: 'Healthcare',
            tech: 'Patient Management',
            title: 'Krystal Aligners',
            desc: 'Modern dental solution platform specializing in orthodontic alignment and smile design.',
            image: imgCloud,
            link: 'https://krystalaligners.com/'
        },
        {
            category: 'Retail',
            tech: 'Food Tech / Delivery',
            title: 'SurEats',
            desc: 'A seamless food ordering and delivery ecosystem connecting local kitchens with diners.',
            image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
            link: 'https://sureats.in/'
        },
        {
            category: 'Personal',
            tech: 'Portfolio / React',
            title: 'ShivYodha',
            desc: 'Advanced personal branding and portfolio platform for digital professionals.',
            image: imgEng,
            link: 'https://shivyodha.vercel.app/'
        },
        {
            category: 'Real Estate',
            tech: 'SaaS / Prop-Tech',
            title: 'Better Serv Real Estate',
            desc: 'End-to-end real estate service management and property listing platform.',
            image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80',
            link: 'https://better-servrealestate.vercel.app/'
        },
        {
            category: 'IT Services',
            tech: 'Support System',
            title: 'Tech Assist Online',
            desc: 'Remote IT assistance and troubleshooting platform for global tech support.',
            image: imgDataAI,
            link: 'https://tech-assist-online.vercel.app/'
        },
        {
            category: 'Education',
            tech: 'LMS / Student Portal',
            title: 'Yuvantar',
            desc: 'Empowering youth through skills development and interactive learning environments.',
            image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
            link: 'https://yuvantar.com/'
        },
        {
            category: 'Trading',
            tech: 'Global Trade',
            title: 'DKV International',
            desc: 'Professional trading network facilitating global exchange and logistics management.',
            image: imgSDV,
            link: 'https://dkvintl.com/'
        },
        {
            category: 'Trading',
            tech: 'Supply Chain',
            title: 'DKV General Trading',
            desc: 'Comprehensive distribution platform for multi-sector general trading operations.',
            image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
            link: 'https://dkvgeneraltrading.com/'
        },
        {
            category: 'Real Estate',
            tech: 'Property Management',
            title: 'DKV Real Estate',
            desc: 'Specialized real estate solutions focusing on property acquisition and valuation.',
            image: 'https://images.unsplash.com/photo-1448630360428-6e9ea3862423?auto=format&fit=crop&w=800&q=80',
            link: 'https://dkvrealestate.com/'
        },
        {
            category: 'IT Services',
            tech: 'Infrastructure',
            title: '800 IT Care',
            desc: 'Enterprise-grade IT infrastructure management and cybersecurity consultation.',
            image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
            link: 'https://800itcare.com/'
        },
        {
            category: 'Agriculture',
            tech: 'Agri-Tech',
            title: 'Kathiz Agro',
            desc: 'Modernizing agriculture through sustainable practices and supply chain transparency.',
            image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=800&q=80',
            link: 'https://kathizagro.com/'
        },
        {
            category: 'Cybersecurity',
            tech: 'Defense / Security',
            title: 'Rai Defend',
            desc: 'Advanced threat protection and strategic defense mechanisms for digital assets.',
            image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&w=800&q=80',
            link: 'https://raidefend.com/'
        },
        {
            category: 'Education',
            tech: 'Edutech',
            title: 'Alliance Education',
            desc: 'Global education consultancy and training pathfinder for international students.',
            image: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=800&q=80',
            link: 'https://alliancedu.com/'
        }
    ], []);

    const filters = ['All', 'Real Estate', 'Healthcare', 'Education', 'Trading', 'Retail', 'IT Services', 'Cybersecurity'];

    const filteredStories = activeFilter === 'All'
        ? stories
        : stories.filter(story => story.category === activeFilter);

    return (
        <div className="home-wrapper Autohub-theme">
            {/* --- HERO SECTION --- */}
            <section className="bg-flow-dark section-padding" style={{ paddingTop: '12rem' }}>
                <div className="container">
                    <div className="reveal-on-scroll text-center" style={{ maxWidth: '800px', margin: '0 auto' }}>
                        <span className="tv-badge justify-center">CUSTOMER STORIES</span><br />
                        <h1 className="main-heading-standard">
                            <span className="text-teal-combo">Delivering Guaranteed Business Value</span>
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
                            <h2 className="main-heading-standard">
                                <span className="text-teal-combo">Ready to write your Success Story?</span>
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
