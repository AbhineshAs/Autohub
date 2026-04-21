import React from 'react';
import './CoreCompetencies.css';
import { 
  Terminal, Server, Zap, Smartphone, Cloud, Grid, 
  Database, Shield, Layout, Cpu, Globe, Workflow 
} from 'lucide-react';
import useMouseTilt from '../hooks/useMouseTilt';

// New Realistic Asset Imports
import langImg from '../assets/technology/languages_v2.png';
import webImg from '../assets/technology/web_v2.png';
import mobileImg from '../assets/technology/mobile_v2.png';
import cloudImg from '../assets/technology/cloud_v2.png';

const TechShowcaseCard = ({ title, description, items, capabilities, image, index, span }) => {
    const { ref, tiltStyle } = useMouseTilt(5);

    return (
        <div 
            ref={ref}
            className={`tv-bento-card reveal-on-scroll stagger-${index % 4 + 1} span-${span}`}
            style={tiltStyle}
        >
            <div className="card-bg-wrapper">
                <img src={image} alt={title} className="card-bg" />
                <div className="card-overlay"></div>
            </div>
            
            <div className="card-content">
                <div className="card-header">
                    <h3 className="card-title">{title}</h3>
                    <p className="card-desc">{description}</p>
                </div>

                <div className="card-body">
                    <ul className="capability-list">
                        {capabilities.map((cap, i) => (
                            <li key={i}>{cap}</li>
                        ))}
                    </ul>
                </div>
                
                <div className="card-tech-stack">
                    {items.slice(0, 5).map((item, i) => (
                        <div key={i} className="tech-tag" title={item.name}>
                            <item.icon size={14} style={{ color: item.color }} />
                            <span>{item.name}</span>
                        </div>
                    ))}
                </div>

                <div className="card-footer">
                    <span className="learn-more">EXPLORE CASE STUDIES ↗</span>
                </div>
            </div>
        </div>
    );
};

const CoreCompetencies = () => {
    const techData = [
        {
            title: "Programming Languages",
            description: "High-performance enterprise engines.",
            span: "wide",
            image: langImg,
            capabilities: [
                "Full-stack Application Development",
                "High-frequency Data Processing",
                "Legacy Modernization (Java/ColdFusion)",
                "Scalable Microservices Architectures"
            ],
            items: [
                { name: "Python", icon: Terminal, color: "#3776AB" },
                { name: "Java", icon: Server, color: "#ED8B00" },
                { name: "ColdFusion", icon: Zap, color: "#FF6F00" },
                { name: "Node.js", icon: Cpu, color: "#339933" },
                { name: "Golang", icon: Terminal, color: "#00ADD8" },
            ]
        }
    ];

    return (
        <section className="section-padding bg-light tv-core-competencies">
            <div className="container">
                <div className="section-header centered mb-5">
                    <span className="tv-badge justify-center">—— TECHNOLOGY SHOWCASE ——</span>
                    <h2 className="display-title">Pioneering the <span className="text-secondary">Digital Frontier</span></h2>
                    <p className="section-subtext">Comprehensive technology services designed to navigate complex digital terrain.</p>
                </div>

                <div className="tv-bento-grid">
                    {techData.map((group, idx) => (
                        <TechShowcaseCard key={idx} {...group} index={idx} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CoreCompetencies;
