"use client";

import { useState } from "react";

const destinations = [
  {
    name: "Mullayanagiri",
    desc: "Highest Peak (1,930 m)",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600"
  },
  {
    name: "Hebbe Falls",
    desc: "Scenic Waterfall",
    image: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=600"
  },
  {
    name: "Bababudangiri",
    desc: "Sacred Hills",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600"
  },
  {
    name: "Kemmanagundi",
    desc: "Nature & Views",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600"
  }
];

const stays = [
  ["Coffee Valley Homestay", "₹3,499", "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=600"],
  ["Mistwood Estate Stay", "₹4,999", "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=600"],
  ["Hill Crest Resort", "₹7,499", "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600"]
];

const products = [
  ["Coffee Beans", "₹399", "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400"],
  ["Pure Wild Honey", "₹349", "https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=400"],
  ["Organic Spices", "₹299", "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400"],
  ["Estate Tea", "₹249", "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400"]
];

export default function Home() {
  const [tab, setTab] = useState("Stay");
  const [chat, setChat] = useState(false);
  const [question, setQuestion] = useState("");
  const [place, setPlace] = useState("Chikmagalur");

  return (
    <main className="site">

      <header className="navbar">
        <a className="logo" href="#home">
          <span>⛰</span>
          <b>TOURIFY<small>CHIKMAGALUR</small></b>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#destinations">Destinations</a>
          <a href="#stays">Homestays</a>
          <a href="#packages">Packages</a>
          <a href="#store">Store</a>
          <a href="#experiences">Experiences</a>
        </nav>

        <button className="jarvis-link" onClick={() => setChat(true)}>
          🤖 JARVIS AI
        </button>
        <a className="signin" href="#contact">Sign In</a>
        <a className="book-top" href="#booking">✉ Book Now</a>
      </header>

      <div className="dashboard" id="home">

        
<section className="hero">
  <div className="hero-text">
    <span className="eyebrow">
      EXPLORE · STAY · SHOP · EXPERIENCE
    </span>

    <h1>
      Discover<br />
      <em>Chikmagalur</em> 🌿
    </h1>

    <h3>
      The Land of Coffee, Misty Hills & Wild Adventures
    </h3>

    <div className="numbers">
      <span>
        🏆 5,000+
        <small>Happy Travelers</small>
      </span>
    </div>
  </div>

  <div className="jarvis-card">
    <div className="robot">🤖</div>
    <div>
      <h2>JARVIS AI</h2>
      <p>Your Personal Travel Assistant</p>
      <p>✓ Plan Trips</p>
      <p>✓ Find Homestays</p>
      <p>✓ Suggest Places</p>
      <p>✓ Travel Guidance</p>
      <button onClick={() => setChat(true)}>
        Talk to JARVIS →
      </button>
    </div>
  </div>
</section>
        

        <section className="booking" id="booking">
          <div className="tabs">
            {["Stay", "Package", "Activity", "Product"].map(item => (
              <button
                key={item}
                className={tab === item ? "selected" : ""}
                onClick={() => setTab(item)}
              >
                {item === "Stay" ? "🏨" : item === "Package" ? "🎒" : item === "Activity" ? "🥾" : "🛍"} {item}
              </button>
            ))}
          </div>

          <div className="search-fields">
            <label>📍 Where to?
              <input value={place} onChange={e => setPlace(e.target.value)} />
            </label>
            <label>📅 Check In
              <input type="date" />
            </label>
            <label>📅 Check Out
              <input type="date" />
            </label>
            <label>👤 Guests
              <select>
                <option>2 Adults</option>
                <option>1 Adult</option>
                <option>3 Adults</option>
                <option>4 Adults</option>
              </select>
            </label>
            <button className="green-btn" onClick={() => setChat(true)}>
              🔍 Search & Explore
            </button>
          </div>
        </section>

        <section className="category-row" id="experiences">
          {["☕ Coffee Estates", "💧 Waterfalls", "⛰ Trekking", "🏡 Homestays", "🏨 Resorts", "🌿 Local Products", "🌳 Nature Trails", "🥾 Adventure", "🍽 Cafés & Food", "🎉 Events"].map(x => (
            <a href="#destinations" key={x}>{x}</a>
          ))}
        </section>

        <div className="content-grid">

          <section className="dest-section" id="destinations">
            <div className="heading">
              <h2>⛰ Featured Destinations</h2>
              <a href="#packages">View All →</a>
            </div>
            <div className="destination-grid">
              {destinations.map(d => (
               <a
  className="destination"
  key={d.name}
  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(d.name + ", Chikmagalur, Karnataka")}`}
  target="_blank"
  rel="noreferrer"
  style={{ color: "inherit", textDecoration: "none" }}
>
  <img src={d.image} alt={d.name} />
  <div>
    <b>{d.name}</b>
    <small>{d.desc}</small>
  </div>
</a> 
              ))}
            </div>
          </section>

          <section className="stay-section" id="stays">
            <div className="heading">
              <h2>🏡 Handpicked Homestays & Resorts</h2>
              <a href="#contact">View All →</a>
            </div>
            <div className="stay-grid">
              {stays.map(s => (
                <a
  className="stay-card"
  key={s[0]}
  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s[0] + ", Chikmagalur, Karnataka")}`}
  target="_blank"
  rel="noreferrer"
  style={{ color: "inherit", textDecoration: "none" }}
>
  <img src={s[2]} alt={s[0]} />
  <b>{s[0]}</b>
  <span>⭐ 4.9 · Guest Favourite</span>
  <strong>From {s[1]} / night</strong>
  <span>📍 View Location →</span>
</a>
              ))}
            </div>
          </section>

          <aside className="right-panel">
            <section className="weather">
              <small>📍 Chikmagalur, Karnataka</small>
              <h2>🌤 22°C</h2>
              <p>Misty & Pleasant</p>
              <small>Live weather information coming soon</small>
            </section>

            <section className="map-card">
  <h3>⛰ TOURIFY Live Tourist Map</h3>

  <iframe
    title="Chikmagalur Tourist Map"
    src="https://maps.google.com/maps?q=Chikmagalur%2C%20Karnataka&output=embed"
    width="100%"
    height="300"
    style={{ border: 0, borderRadius: "12px" }}
    loading="lazy"
    allowFullScreen
  />

  <a
    href="https://www.google.com/maps/dir/?api=1&origin=Mullayanagiri,+Karnataka&destination=Kemmanagundi,+Karnataka&waypoints=Hebbe+Falls,+Karnataka%7CBaba+Budangiri,+Karnataka&travelmode=driving"
    target="_blank"
    rel="noreferrer"
  >
    📍 View 4-Place Driving Route →
  </a>
</section>
            <section className="trending">
              <h2>⚡ Trending Experiences</h2>
              {["☕ Coffee Estate Walk", "🌄 Sunrise Trek", "💧 Waterfall Trail", "🏕 Camping in Hills"].map(x => (
                <a href="https://wa.me/919180160779" key={x}>{x} <span>→</span></a>
              ))}
            </section>
          </aside>

          <section className="packages" id="packages">
            <div className="heading">
              <h2>🌿 Explore Tour Packages</h2>
              <a href="https://wa.me/919180160779">View All →</a>
            </div>
            <div className="package-card">
              <img src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=700" alt="Nature tour" />
              <div>
                <h2>2 Days Nature Escape</h2>
                <p>Mullayanagiri · Hebbe Falls · Coffee Estate</p>
                <p>◷ 2 Days · 1 Night · Stay, Meals, Guide</p>
                <h2>₹4,999 / person</h2>
                <a href="https://wa.me/919180160779">Book Package →</a>
              </div>
            </div>
          </section>

          <section className="store" id="store">
            <div className="heading">
              <h2>🛒 Coffee & Local Products Store</h2>
              <a href="https://wa.me/919180160779">View All →</a>
            </div>
            <div className="product-grid">
              {products.map(p => (
                <article className="product" key={p[0]}>
                  <img src={p[2]} alt={p[0]} />
                  <b>{p[0]}</b>
                  <strong>{p[1]}</strong>
                  <a href="https://wa.me/919180160779">Enquire →</a>
                </article>
              ))}
            </div>
          </section>

        </div>

        <section className="benefits">
          <span>🤖 AI Travel Planning<small>with JARVIS</small></span>
          <span>🚌 Instant Booking<small>Stays · Packages · Experiences</small></span>
          <span>💳 Secure Payments<small>Payment options</small></span>
          <span>🛡 Availability<small>Contact for confirmation</small></span>
          <span>🎧 Local Support<small>Travel assistance</small></span>
        </section>

        <footer id="contact">
          <h2>TOURIFY CHIKMAGALUR</h2>
          Explore more. Stay longer. Experience nature.
          <p><a href="https://wa.me/919180160779">WhatsApp</a> · <a href="tel:919180160779">Call Us</a></p>
          © 2026 Tourify Chikmagalur
        </footer>

      </div>

      {chat && (
        <div className="chat-overlay">
          <div className="chat-window">
            <button className="close" onClick={() => setChat(false)}>✕</button>
            <h2>🤖 JARVIS AI</h2>
            <p>Your Tourify Travel Assistant</p>
            <div className="chat-message">Hello! Welcome to Tourify. How can I help you plan your Chikmagalur trip?</div>
            <input value={question} onChange={e => setQuestion(e.target.value)} placeholder="Ask about Chikmagalur..." />
            <a href={`https://wa.me/919180160779?text=${encodeURIComponent(question)}`}>Send Enquiry →</a>
          </div>
        </div>
      )}

      <style jsx global>{`
        *{box-sizing:border-box}
        html{scroll-behavior:smooth}
        body{margin:0;background:#030d0a;color:#f3fff9;font-family:Arial,sans-serif}
        a{color:inherit;text-decoration:none}
        button{cursor:pointer;font:inherit}
        .site{min-height:100vh;background:#030d0a}
        .navbar{height:68px;position:sticky;top:0;z-index:20;display:flex;align-items:center;justify-content:space-between;gap:18px;padding:0 3%;background:#020907;border-bottom:1px solid #176c4e}
        .logo{display:flex;align-items:center;gap:8px;color:#50eeb7;font-size:23px}
        .logo b{font-size:20px;color:white}
        .logo small{display:block;font-size:9px;letter-spacing:1px;color:#8fa99c}
        .navbar nav{display:flex;gap:22px;font-size:13px;color:#d5e5dc}
        .navbar nav a:first-child{color:#50edb6}
        .jarvis-link,.signin,.book-top{border:1px solid #40dca8;border-radius:9px;padding:10px;background:transparent;color:white;font-size:12px}
        .book-top,.green-btn{background:#4cebb7;color:#00180f;border:0;font-weight:bold}
        .dashboard{max-width:1600px;margin:auto}
        .hero{min-height:330px;padding:40px 4%;display:flex;justify-content:space-between;align-items:center;gap:25px;background:linear-gradient(90deg,rgba(0,12,9,.95),rgba(0,20,14,.35)),url('https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1600') center/cover}
        .hero-text{max-width:650px}
        .eyebrow{font-size:12px;letter-spacing:3px;color:#b9dfd1}
        .hero h1{font-size:clamp(40px,5vw,70px);line-height:1;margin:16px 0}
        .hero h1 em{color:#50edb6;font-style:normal}
        .hero h3{font-size:17px}
        .numbers{display:flex;gap:25px;margin:25px 0}
        .numbers span{font-size:16px;font-weight:bold}
        .numbers small{display:block;font-size:11px;color:#b7cec3;margin-top:5px}
        .green-btn{padding:13px 24px;border-radius:30px}
        .jarvis-card{display:flex;align-items:center;gap:15px;background:rgba(0,24,17,.9);border:2px solid #37e9b0;border-radius:20px;padding:20px;box-shadow:0 0 20px #14dba455}
        .robot{font-size:90px}
        .jarvis-card h2{color:#50edb6;margin:0}
        .jarvis-card p{font-size:12px;margin:8px 0}
        .jarvis-card button,.package-card a{background:#43e6ae;color:#002319;border:0;border-radius:20px;padding:10px;font-weight:bold}
        .booking{margin:0 3%;padding:12px 20px;background:#06251c;border:2px solid #28d99b;border-radius:18px;position:relative;z-index:2}
        .tabs{display:flex;justify-content:space-around;gap:10px}
        .tabs button{flex:1;background:transparent;border:0;color:white;padding:12px}
        .tabs .selected{background:#46e9b2;color:#002017;border-radius:20px;font-weight:bold}
        .search-fields{display:grid;grid-template-columns:1fr 1fr 1fr 1fr auto;gap:12px;margin-top:12px}
        .search-fields label{font-size:11px;color:#a9c9bc;border-right:1px solid #315c4e;padding:5px}
        .search-fields input,.search-fields select{display:block;width:100%;background:transparent;color:white;border:0;padding:8px;font-size:13px;min-width:0}
        .search-fields option{background:#10251d}
        .category-row{display:flex;gap:10px;overflow-x:auto;padding:15px 3%}
        .category-row a{white-space:nowrap;border:1px solid #227c59;background:#09241a;border-radius:12px;padding:13px 18px;font-size:12px}
        .content-grid{display:grid;grid-template-columns:1fr 1fr 280px;gap:20px;padding:15px 3%}
        .dest-section{grid-column:1}
        .stay-section{grid-column:2}
        .right-panel{grid-column:3;grid-row:1 / span 3}
        .heading{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:15px}
        .heading h2,.trending h2{font-size:19px;margin:0}
        .heading>a{font-size:11px;color:#52eab5;white-space:nowrap}
        .destination-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}
        .destination,.stay-card,.product{overflow:hidden;position:relative;border:1px solid #245a43;border-radius:13px;background:#10231a}
        .destination img{width:100%;height:130px;object-fit:cover}
        .destination div{padding:9px}
        .destination b,.destination small{display:block}
        .destination small{font-size:11px;color:#b8c9c0;margin-top:5px}
        .stay-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
        .stay-card img{width:100%;height:130px;object-fit:cover}
        .stay-card b,.stay-card span,.stay-card strong,.stay-card>a{display:block;margin:7px;font-size:12px}
        .stay-card span{font-size:10px;color:#b4cbbf}
        .stay-card strong{color:#50edb6}
        .stay-card>a{color:#50edb6}
        .weather,.map-card,.trending{border:1px solid #247b58;background:#09251b;border-radius:14px;padding:15px;margin-bottom:15px}
        .weather h2{font-size:32px;margin:10px 0}
        .weather p{margin:0 0 10px}
        .weather small{color:#b8d2c5}
        .map-image{height:180px;background:linear-gradient(#001c1166,#001c1166),url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600') center/cover;border-radius:10px;display:flex;flex-direction:column;justify-content:space-around;padding:12px}
        .map-image span{background:#073b2c;border:1px solid #55edb8;border-radius:20px;padding:7px;font-size:11px;width:max-content}
        .map-card>a{display:block;text-align:center;color:#52eab5;border:1px solid #4be9b5;border-radius:20px;padding:10px;margin-top:10px;font-size:12px}
        .trending a{display:flex;justify-content:space-between;background:#102e23;border:1px solid #286c4c;padding:12px;margin-top:9px;border-radius:10px;font-size:12px}
        .trending a span{color:#4cebb7}
        .packages{grid-column:1 / 3}
        .package-card{display:flex;align-items:center;gap:15px;background:#09261c;border:1px solid #277c57;border-radius:14px;padding:12px}
        .package-card img{width:42%;height:180px;object-fit:cover;border-radius:10px}
        .package-card h2{color:#50edb6}
        .package-card p{font-size:12px;color:#c5d8ce}
        .store{grid-column:1 / 3}
        .product-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
        .product img{width:100%;height:120px;object-fit:cover}
        .product b,.product strong,.product a{display:block;margin:8px;font-size:12px}
        .product strong,.product a{color:#50edb6}
        .benefits{display:flex;justify-content:space-around;gap:12px;flex-wrap:wrap;padding:22px 3%;border-top:1px solid #28634a;border-bottom:1px solid #28634a;background:#062017}
        .benefits span{font-size:13px;font-weight:bold}
        .benefits small{display:block;color:#a8c9b9;font-weight:normal;margin-top:5px}
        footer{text-align:center;padding:30px;color:#9db7aa;font-size:12px}
        footer h2{color:#50edb6}
        footer a{color:#50edb6}
        .chat-overlay{position:fixed;inset:0;z-index:50;background:#000b;display:grid;place-items:center;padding:15px}
        .chat-window{width:min(420px,100%);background:#09251b;border:1px solid #4cebb7;border-radius:18px;padding:25px;position:relative}
        .chat-window h2{color:#50edb6}
        .chat-window input{width:100%;padding:13px;border-radius:9px;border:1px solid #4cebb7;background:#03140e;color:white;margin:18px 0}
        .chat-window>a{display:block;background:#4cebb7;color:#002017;padding:12px;text-align:center;border-radius:20px}
        .chat-message{background:#153c2c;padding:15px;border-radius:12px;font-size:13px}
        .close{position:absolute;right:15px;top:15px;background:transparent;color:white;border:0}
        @media(max-width:900px){
          .navbar{height:auto;min-height:60px;flex-wrap:wrap;padding:12px}
          .navbar nav{order:3;width:100%;overflow-x:auto;gap:18px;padding:10px 0}
          .navbar nav a{white-space:nowrap}
          .signin{display:none}
          .hero{min-height:300px}
          .content-grid{grid-template-columns:1fr 1fr}
          .right-panel{grid-column:1 / 3;grid-row:auto;display:grid;grid-template-columns:1fr 1fr;gap:12px}
          .trending{grid-column:1 / 3}
          .dest-section,.stay-section,.packages,.store{grid-column:1 / 3}
          .stay-grid{grid-template-columns:repeat(3,1fr)}
        }
        @media(max-width:550px){
          .hero{padding:28px 20px;display:block}
          .hero h1{font-size:42px}
          .hero h3{font-size:13px}
          .numbers{gap:15px}
          .numbers span{font-size:12px}
          .jarvis-card{margin-top:25px;padding:12px}
          .robot{font-size:55px}
          .booking{margin:0 10px;padding:10px}
          .tabs button{font-size:11px;padding:10px 3px}
          .search-fields{grid-template-columns:1fr 1fr}
          .search-fields .green-btn{grid-column:1 / 3}
          .category-row{padding:12px}
          .content-grid{padding:12px;gap:15px}
          .destination-grid{grid-template-columns:repeat(2,1fr)}
          .destination img{height:110px}
          .stay-grid{grid-template-columns:1fr 1fr}
          .stay-card:last-child{display:none}
          .right-panel{display:block}
          .package-card{display:block}
          .package-card img{width:100%;height:150px}
          .product-grid{grid-template-columns:repeat(2,1fr)}
          .benefits{display:grid;grid-template-columns:1fr 1fr}
          .heading h2{font-size:16px}
        /* TOURIFY ELECTRIC BLUE THEME */
:root {
  --cyan: #00CFFF;
  --bg: #080D18;
  --panel: #101B2B;
  --line: #203B55;
  --white: #F2F8FF;
}

body, main {
  background: #080D18 !important;
  color: #F2F8FF !important;
}

.navbar, .booking, .jarvis-card,
.weather, .map-card, .trending,
.stay-card, .destination, .package-card,
.product, .benefits, .chat-window {
  background-color: #101B2B !important;
  border-color: #167FA8 !important;
  color: #F2F8FF !important;
}

button, .green-btn {
  background-color: #00BFFF !important;
  border-color: #00CFFF !important;
  color: #06121F !important;
}

h1, h2, h3, .heading {
  color: #F2F8FF !important;
}

a, .price, .highlight {
  color: #00CFFF !important;
}
`}</style>
    );
      }.
      
