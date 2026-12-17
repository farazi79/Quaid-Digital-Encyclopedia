import './App.css'
import Quotes from './pages/Quotes.jsx'
import References from './pages/References.jsx'
import HistoricalDocuments from './pages/HistoricalDocuments.jsx'
import Gallery from './pages/Gallery.jsx'
import Vision from './pages/Vision.jsx'
import Speeches from './pages/Speeches.jsx'
import Biography from './pages/Biography.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import timeline from './data/timeline.jsx'

function App() {
  return (
    <div className="site-shell">
      <Navbar />
      <main id="home">
        <section className="hero-section">
          <div className="hero-grain" />
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow"><span /> The founder of Pakistan · 1876–1948</p>
              <h1>Muhammad Ali <em>Jinnah.</em></h1>
              <p className="hero-description">A life of conviction. A vision that shaped a nation. Explore the story, words and enduring legacy of Quaid e Azam.</p>
              <div className="hero-actions">
                <a href="#biography" className="button button-gold">Explore his story <span>↗</span></a>
                <a href="#timeline" className="hero-text-link">Discover the timeline <span>↓</span></a>
              </div>
              <div className="hero-note"><span className="note-line" /> A DIGITAL ARCHIVE OF HIS LIFE & LEGACY</div>
            </div>
            <div className="hero-visual">
              <div className="hero-image-frame">
                <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Muhammad_Ali_Jinnah.png" alt="Portrait of Muhammad Ali Jinnah" />
              </div>
              <div className="hero-image-caption"><span>01 / THE LEADER</span><span>Muhammad Ali Jinnah</span></div>
              <div className="hero-seal">THE<br/>QUAID<br/><span>1876 · 1948</span></div>
            </div>
          </div>
          <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /><span>01 — 09</span></div>
        </section>

        <div className="intro-strip"><span>HISTORY</span><span className="intro-rule"/><span>LEADERSHIP</span><span className="intro-rule"/><span>LEGACY</span><span className="intro-rule"/><span>PAKISTAN</span></div>

        <Biography />

        <section id="timeline" className="timeline-section">
          <div className="section-wrap">
            <div className="section-heading split-heading">
              <div><p className="eyebrow">A journey through time</p><h2>Moments that<br/><em>made history.</em></h2></div>
              <p className="section-intro">Trace the defining milestones in the life of Muhammad Ali Jinnah, from his early years to the creation of Pakistan.</p>
            </div>
            <div className="timeline-list">
              {timeline.map((event, index) => (
                <article key={event.year} className="timeline-item">
                  <div className="timeline-index">0{index + 1}</div>
                  <div className="timeline-year">{event.year}</div>
                  <div className="timeline-detail"><h3>{event.title}</h3><p>{event.text}</p></div>
                  <span className="timeline-arrow">↗</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Speeches />
        <Vision />
        <Gallery />
        <HistoricalDocuments />
        <Quotes />
        <References />
      </main>
      <Footer />
    </div>
  )
}

export default App
