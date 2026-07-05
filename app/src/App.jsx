const methodPillars = [
  {
    number: "01",
    name: "Reputation",
    label: "Be the obvious choice",
    description: "Review velocity, proof systems, and local visibility that make trust immediate.",
    accent: "gold",
  },
  {
    number: "02",
    name: "Booking",
    label: "Turn intent into action",
    description: "Fast follow-up, automated requests, and frictionless paths from search to scheduled.",
    accent: "violet",
  },
  {
    number: "03",
    name: "Growth",
    label: "Own the next click",
    description: "Dedicated landing pages and focused campaigns built around your best work.",
    accent: "blue",
  },
];

const proofPoints = [
  ["4.8×", "more qualified booking conversations"],
  ["11 min", "average speed to lead"],
  ["31%", "lift in booked-job value"],
];

function Header() {
  return (
    <header className="site-header" data-site-header>
      <a className="wordmark" href="#hero" aria-label="Thy Booked home">
        Thy Booked<span>.</span>
      </a>
      <button className="menu-toggle" type="button" data-menu-toggle aria-expanded="false" aria-controls="site-nav">
        Menu
      </button>
      <nav className="site-nav" id="site-nav" data-site-nav aria-label="Primary navigation">
        <a href="#problem">Problem</a>
        <a href="#method">Method</a>
        <a href="#proof">Proof</a>
        <a className="nav-cta" href="#contact">Get the scorecard</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="hero" aria-labelledby="hero-title">
      <div className="hero__meta">
        <span>Growth systems</span>
        <span>For local service businesses</span>
      </div>

      <div className="hero__headline">
        <p className="eyebrow">The job before the job</p>
        <h1 id="hero-title">Book Better Jobs.<br />Not Just More Jobs.</h1>
      </div>

      <div className="hero__copy hero__copy--left">
        <p>Thy Booked is an outcome-first growth system. We build trust, deploy automated lead follow-up, and optimize conversion.</p>
      </div>

      <img className="hero__art" src="/assets/booking-vortex.png" alt="A technical wireframe funnel visualizing attention becoming booked work" />

      <div className="hero__copy hero__copy--right">
        <p className="hero__kicker">Not Just More Jobs.</p>
        <p>Stop feeding an unknown future. Build a system that turns local attention into premium bookings.</p>
        <div className="hero__actions">
          <a className="button button--gold" href="#diagnostic">Get your booking score</a>
          <a className="text-link" href="#method">See the method</a>
        </div>
      </div>

      <a className="scroll-cue" href="#problem">Scroll to the hard truth</a>
    </section>
  );
}

function ProblemSection() {
  return (
    <section className="problem-section" id="problem" aria-labelledby="problem-heading">
      <div className="problem-section__eyebrow" aria-hidden="true">
        <span>01</span><span>The problem</span>
      </div>
      <h2 id="problem-heading" className="sr-only">The problems keeping local service businesses from growing</h2>
      <div className="problem-section__statements">
        <h3 className="problem-statement" data-problem-statement>
          <span>YOUR REPUTATION</span>{" "}<span>IS INVISIBLE.</span>
          <i className="problem-statement__slash" aria-hidden="true" />
        </h3>
        <h3 className="problem-statement" data-problem-statement>
          <span>YOUR WEBSITE IS</span>{" "}<span>A PAPERWEIGHT.</span>
          <i className="problem-statement__slash" aria-hidden="true" />
        </h3>
        <h3 className="problem-statement" data-problem-statement>
          <span>YOUR LEADS GO</span>{" "}<span>SOMEWHERE ELSE.</span>
          <i className="problem-statement__slash" aria-hidden="true" />
        </h3>
      </div>
      <p className="problem-section__aside">Visibility is not vanity.<br />It is the first conversion.</p>
    </section>
  );
}

function MethodSection() {
  return (
    <section className="method" id="method" aria-labelledby="method-title">
      <div className="section-index"><span>02</span><span>The system</span></div>
      <div className="method__intro">
        <p className="eyebrow">The Thy Booked Method</p>
        <h2 id="method-title">Three systems.<br />One clean handoff.</h2>
        <p>Attention is fragile. Our method moves it through trust, action, and measurable growth without dropping the thread.</p>
      </div>
      <div className="method__pillars">
        {methodPillars.map((pillar) => (
          <article className={`method-pillar method-pillar--${pillar.accent}`} key={pillar.name}>
            <span className="method-pillar__number">{pillar.number}</span>
            <p>{pillar.label}</p>
            <h3>{pillar.name}</h3>
            <p className="method-pillar__description">{pillar.description}</p>
            <a href="#diagnostic">Explore the system</a>
          </article>
        ))}
      </div>
    </section>
  );
}

function DiagnosticSection() {
  const days = ["8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21"];
  return (
    <section className="diagnostic" id="diagnostic" aria-labelledby="diagnostic-title">
      <div className="section-index"><span>03</span><span>The diagnostic</span></div>
      <div className="diagnostic__headline">
        <p className="eyebrow">Find the friction</p>
        <h2 id="diagnostic-title">Want to know where your bookings are leaking?</h2>
      </div>
      <div className="diagnostic__body">
        <p>In ten minutes, see how your reputation, website, and follow-up system perform as one booking journey.</p>
        <a className="button button--white" href="#contact">Get your free scorecard</a>
      </div>
      <div className="score-preview" aria-label="Booking scorecard preview">
        <div className="score-preview__top"><span>Booking pulse</span><span>September</span></div>
        <div className="score-preview__metric"><strong>72</strong><span>/100</span></div>
        <div className="score-preview__calendar">
          {days.map((day, index) => <span className={index === 8 ? "is-highlighted" : ""} key={day}>{day}</span>)}
        </div>
        <div className="score-preview__footer"><span>Strong trust</span><span>Follow-up gap detected</span></div>
      </div>
    </section>
  );
}

function ProofSection() {
  return (
    <section className="proof" id="proof" aria-labelledby="proof-title">
      <div className="section-index"><span>04</span><span>The outcome</span></div>
      <div className="proof__header">
        <p className="eyebrow">Measured where it matters</p>
        <h2 id="proof-title">Growth you can hear<br />when the phone rings.</h2>
      </div>
      <div className="proof__metrics">
        {proofPoints.map(([value, label]) => (
          <div className="proof-metric" key={value}><strong>{value}</strong><span>{label}</span></div>
        ))}
      </div>
      <blockquote>
        “We stopped chasing every lead and started booking the right ones. The whole business feels calmer.”
        <cite>Owner, premium home services</cite>
      </blockquote>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <p className="eyebrow">Your market is already looking</p>
      <h2 id="contact-title">Be the business<br />they book.</h2>
      <p>Start with a clear view of what is working, what is leaking, and what to fix first.</p>
      <a className="button button--gold button--large" href="#hero">Get the booking scorecard</a>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <a className="wordmark" href="#hero">Thy Booked<span>.</span></a>
      <p>Premium growth systems for local service businesses.</p>
      <a href="#hero">Back to top</a>
    </footer>
  );
}

export function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProblemSection />
        <MethodSection />
        <DiagnosticSection />
        <ProofSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
