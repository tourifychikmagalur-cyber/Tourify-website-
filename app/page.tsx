const experiences = [
  {
    number: "01",
    title: "Mullayanagiri",
    type: "Mountain escape",
    detail: "Take in sweeping views from Karnataka's highest peak.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "02",
    title: "Coffee estate trails",
    type: "Local experience",
    detail: "Slow down among lush plantations and learn about coffee.",
    image:
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "03",
    title: "Hebbe Falls",
    type: "Nature & waterfalls",
    detail: "Find refreshing cascades tucked into green landscapes.",
    image:
      "https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=1000&q=85",
  },
];

const highlights = [
  ["01", "Mountain viewpoints", "Cloud-kissed peaks and scenic drives."],
  ["02", "Coffee country", "Discover the aroma and stories of local estates."],
  ["03", "Waterfall adventures", "Explore beautiful streams and forest trails."],
];

export default function Home() {
  return (
    <main>
      <header className="nav">
        <a className="brand" href="#home" aria-label="Tourify home">
          <span className="brand-mark">T</span>
          <span>tourify<span className="brand-dot">.</span></span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#experiences">Experiences</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="nav-cta" href="#contact">Plan your trip <span>↗</span></a>
      </header>

      <section className="hero" id="home">
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow light"><span /> YOUR WESTERN GHATS GETAWAY</p>
          <h1>Find your<br /><em>mountain</em> moment.</h1>
          <p className="hero-copy">
            Coffee-scented mornings, misty mountain roads and unforgettable
            little escapes. Discover Chikmagalur with Tourify.
          </p>
          <div className="hero-actions">
            <a className="button button-light" href="#experiences">Explore Chikmagalur <span>↗</span></a>
            <a className="text-link" href="#about">Discover our story</a>
          </div>
        </div>
        <div className="hero-note"><span>13° 19&apos; N</span><span>CHIKMAGALUR, KARNATAKA</span></div>
        <div className="hero-count"><strong>01</strong><span> / 03</span></div>
      </section>

      <section className="intro section-wrap" id="about">
        <div>
          <p className="eyebrow"><span /> A PLACE TO BREATHE</p>
          <h2>More than a destination.<br /><em>A feeling.</em></h2>
        </div>
        <div className="intro-copy">
          <p>
            Nestled in the Western Ghats, Chikmagalur invites you to trade busy
            days for winding roads, green horizons and the simple joy of
            exploring somewhere new.
          </p>
          <p>
            Tourify helps you find the experiences, places and local moments
            that make every visit your own.
          </p>
        </div>
      </section>

      <section className="experiences section-wrap" id="experiences">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span /> MAKE THE MOST OF THE HILLS</p>
            <h2>Explore the <em>beautiful</em><br />side of Chikmagalur.</h2>
          </div>
          <p className="section-aside">A few reasons to take the scenic route.</p>
        </div>

        <div className="experience-grid">
          <article className="experience-card experience-large">
            <div className="experience-image image-mountain" />
            <div className="card-bottom">
              <div><p className="card-type">01 / MOUNTAIN ESCAPE</p><h3>Mullayanagiri</h3></div>
              <span className="round-arrow">↗</span>
            </div>
          </article>
          <article className="experience-card">
            <div className="experience-image image-coffee" />
            <div className="card-bottom">
              <div><p className="card-type">02 / LOCAL EXPERIENCE</p><h3>Coffee country</h3></div>
              <span className="round-arrow">↗</span>
            </div>
          </article>
          <article className="experience-card">
            <div className="experience-image image-waterfall" />
            <div className="card-bottom">
              <div><p className="card-type">03 / NATURE TRAILS</p><h3>Waterfall days</h3></div>
              <span className="round-arrow">↗</span>
            </div>
          </article>
        </div>
      </section>

      <section className="quote-band">
        <p className="eyebrow light"><span /> TAKE THE LONG WAY</p>
        <p className="quote">“Some places stay with you<br />long after you leave.”</p>
        <span className="quote-caption">YOUR NEXT STORY STARTS HERE — TOURIFY</span>
      </section>

      <section className="why section-wrap">
        <div className="why-title">
          <p className="eyebrow"><span /> THE TOURIFY WAY</p>
          <h2>Go beyond<br />the <em>usual.</em></h2>
          <p>Make room for fresh air, new discoveries and the kind of memories that call you back.</p>
        </div>
        <div className="highlight-list">
          {highlights.map(([number, title, detail]) => (
            <div className="highlight" key={number}>
              <span className="highlight-number">{number}</span>
              <div><h3>{title}</h3><p>{detail}</p></div>
              <span className="highlight-arrow">↗</span>
            </div>
          ))}
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-inner">
          <p className="eyebrow light"><span /> LET'S PLAN SOMETHING GOOD</p>
          <h2>Your Chikmagalur<br /><em>story awaits.</em></h2>
          <p>Have a trip in mind? Get in touch and start planning your escape.</p>
          <a className="button button-light" href="https://wa.me/919876543210?text=Hello%20Tourify%2C%20I%20want%20to%20plan%20a%20Chikmagalur%20trip.">
            Chat on WhatsApp <span>↗</span>
          </a>
          <small>Replace the sample WhatsApp number in app/page.tsx with your business number.</small>
        </div>
      </section>

      <footer className="footer">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">T</span><span>tourify<span className="brand-dot">.</span></span></a>
        <p>Discover more. Wander well.</p>
        <span>© 2026 Tourify Chikmagalur</span>
      </footer>
    </main>
  );
}
