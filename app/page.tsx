 "use client";
import { useState } from "react";

const services = [
  ["🗺️","Trip Planner","AI Itinerary","Plan a personalised trip"],
  ["🏞️","Destinations","Top Places","Discover local highlights"],
  ["🏡","Stays","Hotels & Homestays","Find your perfect stay"],
  ["🚙","Transport","Routes & Travel","Plan how to get around"],
  ["💰","Budget","Trip Cost","Estimate your travel cost"],
  ["🌤️","Weather","Live Updates","Prepare for the weather"],
  ["🎟️","Bookings","Enquire & Reserve","Plan your reservations"],
];
const places = [
  ["Mullayanagiri","⛰️ Highest Peak in Karnataka","https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85"],
  ["Hebbe Falls","💧 Majestic Waterfall","https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=900&q=85"],
  ["Coffee Estates","☕ Coffee Tours & Experiences","https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=900&q=85"],
  ["Baba Budangiri","🌿 Historic Hills","https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=85"],
];

const routes = [
 {name:"Mullayanagiri",places:"Mullayanagiri · Bababudangiri · Z Point · Jhari, Honamma & Manikyadhara Falls · Shooting Point",price:"₹3,450",extra:"Extra: Jhari Falls ₹800 per jeep (up to 6 people) · Mullayanagiri jeep ₹400 (two-way)"},
 {name:"Kemmanagundi",places:"Hebbe Falls · Shanthi Falls · Kalhattigiri · Z Point Trek · Deviramma Temple",price:"₹4,500",extra:"Extra: Hebbe Falls approx. ₹500–₹700+ per person · Z Point Trek + Shanthi Falls ₹150 per person · Forest check post ₹200 extra per jeep"},
 {name:"Ukkuda Falls",places:"Estate Cafe · Mutthodi Forest · Bandekallu Gudda · Ukkuda Waterfalls · Mallandur Shooting Point",price:"₹4,400",extra:"No extra charges"},
 {name:"Belur Temple & Yagachi Boating",places:"Belur · Halebeedu Temples · Yagachi Dam Boating",price:"₹4,300",extra:"Extra: Yagachi Dam boating charges"},
];

type Msg={role:"user"|"assistant";text:string};
export default function Home(){
 const [chat,setChat]=useState(false),[draft,setDraft]=useState(""),[busy,setBusy]=useState(false),[listening,setListening]=useState(false),[voiceOn,setVoiceOn]=useState(true);
 const [messages,setMessages]=useState<Msg[]>([{role:"assistant",text:"Hello! I'm JARVIS, your personal Tourify travel assistant. Tell me your dates, group size or the kind of experience you want in Chikmagalur."}]);
 function speak(text:string){
  if(!voiceOn || typeof window==="undefined" || !("speechSynthesis" in window))return;
  window.speechSynthesis.cancel();
  const utterance=new SpeechSynthesisUtterance(text);
  utterance.lang="en-IN"; utterance.rate=1; window.speechSynthesis.speak(utterance);
 }
 function startVoice(){
  const w=window as any; const Speech=w.SpeechRecognition||w.webkitSpeechRecognition;
  if(!Speech){alert("Voice input is not supported in this browser. Please use Chrome or type your message.");return;}
  const recognition=new Speech(); recognition.lang="en-IN"; recognition.interimResults=false;
  recognition.onstart=()=>setListening(true); recognition.onend=()=>setListening(false);
  recognition.onerror=()=>setListening(false);
  recognition.onresult=(event:any)=>{const spoken=event.results?.[0]?.[0]?.transcript||"";setDraft(spoken);send(spoken);};
  recognition.start();
 }
 async function send(value?:string){
  const message=(value??draft).trim(); if(!message||busy)return;
  setMessages(m=>[...m,{role:"user",text:message}]);setDraft("");setBusy(true);
  try{const r=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message})});const d=await r.json();if(!r.ok)throw new Error(d.error||"JARVIS is temporarily unavailable.");const answer=String(d.reply??d.message??d.content??d.output??"I received your message. How else can I help?");setMessages(m=>[...m,{role:"assistant",text:answer}]);speak(answer);}
  catch(e){setMessages(m=>[...m,{role:"assistant",text:e instanceof Error?e.message:"Please check the JARVIS chat service configuration."}]);}
  finally{setBusy(false);}
 }
 return <main id="top">
  <header className="topbar"><a className="brand" href="#top"><span className="mountain">⌁</span><span><b>Tourify</b><small>Chikmagalur</small></span></a>
   <nav><a className="active" href="#top">Home</a><a href="#destinations">Explore⌄</a><a href="#stays">Stay</a><a href="#experiences">Experiences</a><a href="#planner">Trip Planner</a><a href="#jarvis">JARVIS AI</a></nav>
   <a className="search" href="#destinations" aria-label="Search">⌕</a><button className="pill" onClick={()=>setChat(true)}>Plan My Trip</button>
  </header>
  <section className="hero">
   <div className="hero-copy"><span className="eyebrow">✦ Explore Chikmagalur with AI</span><h1>Tourify Chikmagalur</h1><p>Your smart travel companion to explore mountains, coffee estates, waterfalls and hidden gems.</p>
    <div className="actions"><button className="pill" onClick={()=>setChat(true)}>✦ Plan with JARVIS</button><a className="outline" href="#destinations">Explore Places&nbsp; →</a></div>
    <div className="stats"><div><b>♧　4.9★</b><small>Traveler Rating</small></div><div><b>♟　10K+</b><small>Happy Travelers</small></div><div><b>◢　50+</b><small>Curated Experiences</small></div></div>
   </div>
   <div className="orb-wrap"><div className="orb"><span>Meet</span><b>JARVIS AI</b><small>Your Personal<br/>Travel Assistant</small></div><div className="wave"></div></div>
  </section>
  <section className="services" id="experiences">{services.map(([icon,title,sub,desc],i)=><button className="service" key={title} onClick={()=>{setChat(true);setDraft(`Help me with ${title.toLowerCase()} in Chikmagalur.`)}}><span>{icon}</span><b>{title}</b><small>{sub}</small></button>)}</section>
  <section className="destinations" id="destinations"><div className="section-head"><h2>Popular Destinations</h2><a href="#planner">View All →</a></div><div className="place-grid">{places.map(([name,desc,img])=><article className="place" key={name} style={{backgroundImage:`linear-gradient(0deg,rgba(0,15,14,.94),transparent 65%),url("${img}")`}}><button className="heart" aria-label={`Save ${name}`} onClick={e=>e.currentTarget.classList.toggle("liked")}>♡</button><div><h3>{name}</h3><p>{desc}</p></div></article>)}</div></section>
  <section className="route-section" id="routes">
   <div className="section-head"><h2>Chikmagalur One-Day Tour Routes</h2><a href="tel:9180160779">Call to enquire →</a></div>
   <p className="route-intro">Choose a route. Each option is a one-day tour. Prices shown are full-round amounts.</p>
   <div className="route-grid">{routes.map((route,i)=><article className="route-card" key={route.name}>
    <div className="route-number">ROUTE {i+1}</div><div className="route-content"><h3>{route.name}</h3><p>{route.places}</p><strong>{route.price} FULL ROUND{i===3?" (JEEP)":""}</strong><small>{route.extra}</small>
    <a className="route-book" href={`https://wa.me/919180160779?text=${encodeURIComponent(`Hello Tourify, I am interested in Route ${i+1}: ${route.name} (${route.price} full round). Please share availability.`)}`}>Enquire about this route →</a></div>
   </article>)}</div>
   <div className="sunset-note">Add a golden sunset at Hirekolale Lake</div>
  </section>
  <section className="bottom-grid" id="planner"><article className="feature planner"><span className="feature-icon">▦</span><h2>AI Trip Planner</h2><p>Get a personalised itinerary for your Chikmagalur trip in seconds.</p><button className="pill" onClick={()=>setChat(true)}>Create My Itinerary →</button></article>
   <article className="feature talk" id="jarvis"><span className="feature-icon">🤖</span><h2>Talk to JARVIS</h2><p>Ask anything about places, stays, weather, budget or travel plans.</p><button className="pill" onClick={()=>setChat(true)}>▣ Chat with JARVIS</button><span className="bot">🤖</span></article></section>
  <footer id="contact">© {new Date().getFullYear()} Tourify Chikmagalur · Explore more, worry less.<br/>
   <a href="tel:9180160779">Call 9180160779</a> · <a href="https://wa.me/919180160779">WhatsApp 9180160779</a> · <a href="mailto:tourifychikmagalur@gmail.com">tourifychikmagalur@gmail.com</a></footer>
  {chat&&<div className="modal-backdrop" onClick={()=>setChat(false)}><section className="chatbox" onClick={e=>e.stopPropagation()}><header><div><b>🤖 JARVIS AI</b><small>Your Tourify travel assistant</small></div><div className="chat-tools"><button title="Toggle spoken replies" onClick={()=>setVoiceOn(v=>!v)}>{voiceOn?"🔊":"🔇"}</button><button onClick={()=>setChat(false)}>✕</button></div></header><div className="messages">{messages.map((m,i)=><div className={`bubble ${m.role}`} key={i}>{m.text}</div>)}{busy&&<div className="bubble assistant">JARVIS is thinking…</div>}</div><div className="quick">{["Plan a 2-day trip","Best waterfalls","Estimate my budget"].map(x=><button key={x} onClick={()=>send(x)}>{x}</button>)}</div><form onSubmit={e=>{e.preventDefault();send()}}><button type="button" className="mic" onClick={startVoice} title="Speak to JARVIS">{listening?"🎙️ Listening…":"🎤"}</button><input value={draft} onChange={e=>setDraft(e.target.value)} placeholder="Ask JARVIS anything…" /><button className="pill" disabled={busy}>Send</button></form></section></div>}
 </main>
}
