import Footer from '../components/Footer'

const AISolutions = () => {
  return (
    <div className="home-wrapper Autohub-theme">
      {/* --- HERO SECTION --- */}
      <section className="bg-flow-dark section-padding" style={{paddingTop: '12rem'}}>
        <div className="container">
          <div className="reveal-on-scroll">
            <span className="tv-badge">Auto Hub AI</span>
            <h1>
                <span className="scroll-fill-text fill-accent">AI Solutions for</span> <br />
                <span className="scroll-fill-text fill-main-light">the Future of Mobility.</span>
            </h1>
            <p className="opacity-80 max-600" style={{color: 'white'}}>
              From generative design to autonomous intelligence, we build the algorithms that drive the next generation of transportation.
            </p>
          </div>
        </div>
      </section>

      {/* --- CORE PILLARS --- */}
      <section className="section-padding">
        <div className="container">
          <div className="section-header reveal-on-scroll">
            <h2 className="section-title">
                <span className="scroll-fill-text fill-accent">Our AI</span> <br />
                <span className="scroll-fill-text fill-main-dark">Pillars</span>
            </h2>
          </div>
          <div className="card-grid">
            <div className="capability-card reveal-on-scroll stagger-1">
              <h3>Generative AI for Design</h3>
              <p>Accelerating vehicle development cycles by 40% through AI-driven aerodynamic and structural optimization.</p>
            </div>
            <div className="capability-card reveal-on-scroll stagger-2">
              <h3>Vision-Based ADAS</h3>
              <p>Robust computer vision models for real-time object detection, lane tracking, and predictive hazard analysis.</p>
            </div>
            <div className="capability-card reveal-on-scroll stagger-3">
              <h3>Predictive Fleet Intelligence</h3>
              <p>Predicting system failures before they occur with 98% accuracy using deep learning on sensor data telemetry.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- FEATURED TECH SECTION --- */}
      <section className="bg-flow-dark section-padding">
        <div className="container">
          <div className="impact-grid reveal-on-scroll">
            <div className="impact-text">
              <h2>
                <span className="scroll-fill-text fill-accent">Generative AI:</span> <br />
                <span className="scroll-fill-text fill-main-light">The New Architect</span>
              </h2>
              <p className="opacity-80" style={{color: 'white'}}>We leverage Large Language Models and Diffusion models to revolutionize HMI (Human-Machine Interface) and engineering workflows.</p>
              <ul className="card-list" style={{color: 'white', marginBottom: '2rem'}}>
                <li>NLP-Powered Voice Assistants</li>
                <li>Synthetic Data Generation for Training</li>
                <li>AI-Augmented Code for ECU Firmware</li>
              </ul>
            </div>
            <div className="impact-featured">
              <div className="story-card" style={{background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.1)'}}>
                <h3>Download Whitepaper</h3>
                <p>The Future of Generative AI in Automotive Engineering (2026)</p>
                <button className="btn btn-outline" style={{color: 'white', borderColor: 'white'}}>Get Access →</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default AISolutions
