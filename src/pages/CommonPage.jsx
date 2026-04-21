/* eslint-disable react/prop-types */
import Footer from '../components/Footer'

const CommonPage = ({ title }) => {
  const words = title.split(' ');
  const middleIndex = Math.ceil(words.length / 2);
  const firstHalf = words.slice(0, middleIndex).join(' ');
  const secondHalf = words.slice(middleIndex).join(' ');

  return (
    <div className="home-wrapper Autohub-theme">
      {/* --- HERO SECTION --- */}
      <section className="bg-flow-dark section-padding" style={{paddingTop: '12rem'}}>
        <div className="container">
          <div className="reveal-on-scroll">
            <span className="badge">Auto Hub | {title}</span>
            <h1 className="scroll-fill-text scroll-fill-light">
              <span className="text-accent">{firstHalf}</span> <br />{secondHalf}
            </h1>
            <p className="hero-subtext reveal-on-scroll reveal-blur stagger-2" style={{color: 'white'}}>
              Discover how we are driving the future of mobility through excellence in {title.toLowerCase()}.
            </p>
          </div>
        </div>
      </section>

      {/* --- CONTENT PLACEHOLDER --- */}
      <section className="section-padding" style={{minHeight: '40vh'}}>
        <div className="container">
          <div className="discovery-grid" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem'}}>
            <div className="capability-card reveal-on-scroll stagger-1">
              <h3>Strategy</h3>
              <p>Aligning {title} with long-term business goals in the automotive landscape.</p>
            </div>
            <div className="capability-card reveal-on-scroll stagger-2">
              <h3>Innovation</h3>
              <p>Leveraging cutting-edge technology to redefine {title.toLowerCase()}.</p>
            </div>
            <div className="capability-card reveal-on-scroll stagger-3">
              <h3>Scalability</h3>
              <p>Ensuring {title} solutions grow with your global manufacturing needs.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default CommonPage
