import { useState, useRef, useCallback, useEffect } from "react";

// ─── DATA ─────────────────────────────────────────────────────────────────────

const CHALLENGES = [
  { id: 1, day: 1, emoji: "☕", title: "Corner Shop Regular", description: "Find the nearest independent café. Sit in for 20 minutes. No phone.", type: "solo", xp: 50 },
  { id: 2, day: 1, emoji: "🛍️", title: "Local Legend", description: "Find a local shop and chat to the owner.", type: "social", xp: 75 },
  { id: 3, day: 1, emoji: "📷", title: "Photo of the Day", description: "Take a photo that captures the vibe.", type: "solo", xp: 25 },
  { id: 4, day: 2, emoji: "🏋️", title: "Drop-In Day Pass", description: "Find a gym or fitness class and do a drop-in session.", type: "solo", xp: 60 },
  { id: 5, day: 2, emoji: "👋", title: "Name Exchange", description: "Learn the name of someone who works somewhere you visit regularly.", type: "social", xp: 70 },
  { id: 6, day: 3, emoji: "🍺", title: "Pub Scout", description: "Visit two pubs. Pick your local. You'll know when you find it.", type: "solo", xp: 55 },
  { id: 7, day: 3, emoji: "📍", title: "Post One Thing", description: "Share something about your new city online. Tag the city.", type: "social", xp: 45 },
  { id: 8, day: 4, emoji: "🎯", title: "Find Your Scene", description: "Look up one event or community thing happening this week.", type: "solo", xp: 35 },
  { id: 9, day: 4, emoji: "🤝", title: "Invite Someone", description: "Message anyone and suggest meeting up this week.", type: "social", xp: 90 },
  { id: 10, day: 5, emoji: "🌳", title: "Park It", description: "Find the nearest green space. Spend 30 minutes doing nothing.", type: "solo", xp: 40 },
  { id: 11, day: 5, emoji: "🍽️", title: "Table for One", description: "Eat at a sit-down restaurant alone. Bring a book or just watch.", type: "solo", xp: 80 },
  { id: 12, day: 6, emoji: "📣", title: "Show Up", description: "Attend that event from Day 4. Go alone if you have to. Stay an hour.", type: "social", xp: 100 },
  { id: 13, day: 7, emoji: "🏠", title: "This Is Home Now", description: "Write down 3 things you already like about this city.", type: "solo", xp: 60 },
];

const INIT_PEOPLE = [
  { id: 1, name: "Maya", age: 24, dist: "0.4 km", from: "Birmingham", vibe: "Gym, hiking, coffee shops", avatar: "👩🏽", matched: true, verified: true, online: true, movedAgo: "3 weeks ago", bio: "Moved here for a new job and haven't looked back. Always up for trying a new café or hitting a trail. Looking for people to actually do things with.", interests: ["🏋️ Gym","☕ Coffee","🥾 Hiking","🎵 Live Music","🌿 Outdoors"], photos: ["🌄","☕","🏋️"] },
  { id: 2, name: "Tom", age: 27, dist: "0.6 km", from: "Bristol", vibe: "Gigs, craft beer, running", avatar: "🧔", matched: true, verified: true, online: true, movedAgo: "1 week ago", bio: "Just got here, don't know anyone yet. Into live music, a good pint, and running badly. If you know a good pub quiz, I'm in.", interests: ["🍺 Craft Beer","🎸 Gigs","🏃 Running","🎯 Pub Quiz","🎮 Gaming"], photos: ["🎸","🍺","🏙️"] },
  { id: 3, name: "Jess", age: 22, dist: "0.8 km", from: "Glasgow", vibe: "Art, food markets, solo travel", avatar: "👩", matched: true, verified: false, online: true, movedAgo: "2 days ago", bio: "Fresh off the train from Glasgow. Art, street food, markets — if it's a bit weird and interesting, I'm probably already there.", interests: ["🎨 Art","🛒 Markets","✈️ Travel","📸 Photography","🍜 Street Food"], photos: ["🎨","📸","🌍"] },
  { id: 4, name: "Alex", age: 29, dist: "1.2 km", from: "London", vibe: "Football, gym, anything outdoors", avatar: "🧑🏾", matched: false, verified: true, online: false, movedAgo: "5 weeks ago", bio: "Left London for a quieter life. Big into football, gym, and finding green spaces. Down for a kickabout if anyone's organising one.", interests: ["⚽ Football","🏋️ Gym","🌳 Outdoors","🚴 Cycling","🏊 Swimming"], photos: ["⚽","🌳","🏋️"] },
  { id: 5, name: "Elif", age: 25, dist: "1.5 km", from: "Dublin", vibe: "Yoga, bookshops, rooftop bars", avatar: "👩🏻", matched: false, verified: false, online: false, movedAgo: "2 weeks ago", bio: "Swapped Dublin for here and loving it. Bookshops, yoga, and rooftop spots are my main priorities. Open to restaurant recommendations.", interests: ["📚 Books","🧘 Yoga","🍹 Bars","🍽️ Foodie","🎭 Theatre"], photos: ["📚","🧘","🌆"] },
];

const INIT_GROUPS = [
  { id: 1, emoji: "🎨", title: "Local Creatives", members: 128, description: "Art, music, design and everything creative.", joined: false },
  { id: 2, emoji: "🏃", title: "Runners", members: 86, description: "Weekly runs and coffee after.", joined: false },
  { id: 3, emoji: "🍕", title: "Foodies", members: 92, description: "Eat well, explore more.", joined: false },
  { id: 4, emoji: "🍺", title: "Pub Scouts", members: 54, description: "Systematic tour of every pub. Serious business.", joined: false },
  { id: 5, emoji: "🎯", title: "Scene Hunters", members: 41, description: "Sharing event picks every week.", joined: false },
];

const INIT_CONVOS = {
  1: [
    { id: 1, from: "them", text: "Hey! Just saw we matched 👋 How long have you been in the city?", time: "10:42 am" },
    { id: 2, from: "me", text: "Only about a week! Still figuring it all out honestly 😅", time: "10:45 am" },
    { id: 3, from: "them", text: "Same! I did the Bold Street coffee challenge yesterday, it was so good", time: "10:46 am" },
  ],
  2: [
    { id: 1, from: "them", text: "Hey, noticed you're doing the week one challenges too?", time: "Yesterday" },
    { id: 2, from: "me", text: "Yeah! On day 3 now. You?", time: "Yesterday" },
    { id: 3, from: "them", text: "Day 2 still 😂 want to do the pub scout one together?", time: "Yesterday" },
  ],
  3: [
    { id: 1, from: "them", text: "Hi! Love that you're new here too. Where did you move from?", time: "Mon" },
  ],
};

const PLACE_FILTERS = ["All", "Cafés", "Food", "Drinks", "Shops", "Parks"];
const FEATURED_CITIES = ["Liverpool", "Manchester", "Leeds", "Bristol"];
const UK_CITIES = [
  "Aberdeen","Bath","Birmingham","Bradford","Brighton","Bristol","Cambridge",
  "Canterbury","Cardiff","Carlisle","Chelmsford","Chester","Chichester",
  "Coventry","Derby","Durham","Edinburgh","Ely","Exeter","Glasgow",
  "Gloucester","Hereford","Kingston upon Hull","Lancaster","Leeds","Leicester",
  "Lichfield","Lincoln","Liverpool","London","Manchester","Newcastle upon Tyne",
  "Norwich","Nottingham","Oxford","Peterborough","Plymouth","Portsmouth",
  "Preston","Ripon","Salford","Salisbury","Sheffield","Southampton",
  "St Albans","Stoke-on-Trent","Sunderland","Truro","Wakefield","Wells",
  "Winchester","Wolverhampton","Worcester","York","Belfast","Swansea",
  "Newport","Inverness","Stirling","Perth","Dundee",
];

function getSuggestions(q) {
  if (!q || q.length < 2) return [];
  return UK_CITIES.filter(c => c.toLowerCase().startsWith(q.toLowerCase())).slice(0, 5);
}

// ─── AI ───────────────────────────────────────────────────────────────────────

async function fetchPlacesForCity(cityName) {
  const prompt = `You are a local expert for UK cities. Generate 8 real place recommendations for someone who just moved to ${cityName}, UK. Include a mix of: independent cafés, pubs, restaurants, parks/green spaces, markets, music/events venues, shops.
Return ONLY a valid JSON array of 8 objects. No markdown, no explanation.
Each object: {"name":"...","category":"Café|Pub|Restaurant|Park|Market|Venue|Shop|Bakery|Bar","vibe":"one punchy sentence max 10 words","dist":"0.X km","emoji":"one emoji","filter":"Cafés|Food|Drinks|Shops|Parks"}`;
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST", headers: { "Content-Type": "application/json", "x-api-key": import.meta.env.VITE_ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" },
    body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 1000, messages: [{ role: "user", content: prompt }] }),
  });
  if (!res.ok) throw new Error("API error");
  const data = await res.json();
  const text = data.content.filter(b => b.type === "text").map(b => b.text).join("");
  return JSON.parse(text.replace(/```json|```/g, "").trim());
}

async function fetchAIReply(personName, personVibe, history) {
  const histText = history.map(m => `${m.from === "me" ? "User" : personName}: ${m.text}`).join("\n");
  const prompt = `You are ${personName}, who recently moved to a UK city alone. Vibe: ${personVibe}. You're texting someone else who also just moved there — you matched on an app called New Here. Be casual, warm, brief (1-2 sentences). Natural texting style, no over-enthusiasm. Respond to the last message.

Conversation:
${histText}

Reply as ${personName} (message text only, no quotes):`;
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST", headers: { "Content-Type": "application/json", "x-api-key": import.meta.env.VITE_ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" },
    body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 100, messages: [{ role: "user", content: prompt }] }),
  });
  if (!res.ok) throw new Error();
  const data = await res.json();
  return data.content.filter(b => b.type === "text").map(b => b.text).join("").trim().replace(/^["']|["']$/g, "");
}

// ─── ICONS ────────────────────────────────────────────────────────────────────

const IcoChallenge = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>;
const IcoPlace = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>;
const IcoPeople = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>;
const IcoMsg = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>;
const IcoPin = () => <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>;
const IcoBack = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>;
const IcoSend = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>;
const IcoShield = () => <svg width="64" height="64" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="#7C3AED" stroke="#9F7AEA" strokeWidth="1"/><path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const IcoFlame = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="#FF6B35"><path d="M12 2c0 0-5 5-5 10a5 5 0 0010 0c0-5-5-10-5-10zm0 14a3 3 0 01-3-3c0-2 2-4.5 3-6 1 1.5 3 4 3 6a3 3 0 01-3 3z"/></svg>;
const IcoUser = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
const IcoPen = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>;

// ─── CSS ──────────────────────────────────────────────────────────────────────

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent;}
:root{
  --bg:#0F0F14;--bg2:#16161E;--bg3:#1E1E2A;--bg4:#252535;
  --purple:#7C3AED;--pl:#9F7AEA;--pdim:#2D1F5E;
  --grad:linear-gradient(135deg,#7C3AED,#9333EA);
  --green:#22C55E;--orange:#F97316;
  --text:#FFFFFF;--t2:#A0A0B8;--t3:#6B6B80;
  --border:#2A2A3A;--card:#1A1A26;--r:12px;--r2:8px;
}
html,body{background:var(--bg);color:var(--text);font-family:'Inter',sans-serif;}
.app{max-width:390px;margin:0 auto;min-height:100vh;background:var(--bg);position:relative;}

/* ONBOARD */
.ob{min-height:100vh;background:var(--bg);display:flex;flex-direction:column;padding:56px 24px 40px;}
.ob-logo{font-size:11px;font-weight:600;letter-spacing:4px;text-transform:uppercase;color:var(--t3);margin-bottom:36px;}
.ob-h{font-size:32px;font-weight:700;line-height:1.2;margin-bottom:8px;}
.ob-sub{font-size:15px;color:var(--t2);margin-bottom:36px;line-height:1.5;}
.detect-btn{width:100%;padding:16px 20px;background:var(--grad);border:none;border-radius:var(--r);display:flex;align-items:center;gap:12px;cursor:pointer;margin-bottom:16px;}
.detect-btn:disabled{opacity:0.5;cursor:default;}
.d-icon{width:36px;height:36px;background:rgba(255,255,255,0.15);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;}
.d-title{font-size:15px;font-weight:600;color:#fff;text-align:left;}
.d-sub{font-size:12px;color:rgba(255,255,255,0.6);margin-top:1px;text-align:left;}
.d-arrow{margin-left:auto;color:rgba(255,255,255,0.4);font-size:20px;}
.loc-fb{display:flex;align-items:center;gap:8px;padding:10px 14px;background:var(--bg3);border-radius:var(--r2);margin-bottom:14px;font-size:13px;color:var(--t2);}
.ldot{width:8px;height:8px;border-radius:50%;flex-shrink:0;}
.ldot.seek{background:var(--orange);animation:blink 1s infinite;}
.ldot.ok{background:var(--green);}
.ldot.err{background:#EF4444;}
@keyframes blink{0%,100%{opacity:1;}50%{opacity:0.2;}}
.or-row{display:flex;align-items:center;gap:12px;margin-bottom:16px;}
.or-line{flex:1;height:1px;background:var(--border);}
.or-txt{font-size:12px;color:var(--t3);}
.city-label{font-size:13px;font-weight:500;color:var(--t2);margin-bottom:10px;}
.sb{position:relative;margin-bottom:6px;}
.s-icon{position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:14px;color:var(--t3);}
.city-input{width:100%;padding:13px 14px 13px 38px;background:var(--bg3);border:1px solid var(--border);border-radius:var(--r2);font-family:'Inter',sans-serif;font-size:15px;color:var(--text);outline:none;transition:border-color 0.2s;}
.city-input::placeholder{color:var(--t3);}
.city-input:focus{border-color:var(--pl);}
.city-input.ok{border-color:var(--green);}
.suggs{background:var(--bg3);border:1px solid var(--border);border-radius:var(--r2);margin-bottom:10px;overflow:hidden;}
.sugg{padding:12px 16px;font-size:14px;color:var(--t2);cursor:pointer;border-bottom:1px solid var(--border);transition:background 0.15s;}
.sugg:last-child{border-bottom:none;}
.sugg:hover{background:var(--bg4);}
.sugg strong{color:var(--pl);font-weight:500;}
.city-list{display:flex;flex-direction:column;gap:8px;margin-bottom:20px;}
.city-row{display:flex;align-items:center;gap:12px;padding:14px 16px;background:var(--bg3);border:1px solid var(--border);border-radius:var(--r2);cursor:pointer;transition:border-color 0.2s;}
.city-row.sel{border-color:var(--pl);}
.city-av{width:36px;height:36px;border-radius:50%;background:var(--bg4);display:flex;align-items:center;justify-content:center;font-size:18px;}
.city-nm{font-size:15px;font-weight:500;}
.city-ck{margin-left:auto;width:22px;height:22px;border-radius:50%;background:var(--purple);display:flex;align-items:center;justify-content:center;font-size:11px;color:#fff;}
.cont-btn{width:100%;padding:17px;background:var(--grad);border:none;border-radius:var(--r);font-family:'Inter',sans-serif;font-size:16px;font-weight:600;color:#fff;cursor:pointer;margin-top:auto;}
.cont-btn:disabled{opacity:0.2;cursor:default;}
.ob-hint{text-align:center;font-size:12px;color:var(--t3);margin-top:10px;}

/* NAV */
.nav{position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:390px;background:var(--bg2);border-top:1px solid var(--border);display:flex;z-index:100;padding-bottom:env(safe-area-inset-bottom,8px);}
.nb{flex:1;padding:12px 8px 10px;display:flex;flex-direction:column;align-items:center;gap:4px;background:none;border:none;cursor:pointer;}
.nb-label{font-size:10px;font-weight:500;color:var(--t3);font-family:'Inter',sans-serif;}
.nb.active .nb-label{color:var(--pl);}
.nb.active svg{color:var(--pl);}
.nb svg{color:var(--t3);}
.nb-badge{position:absolute;top:-2px;right:-4px;width:16px;height:16px;background:#EF4444;border-radius:50%;font-size:9px;font-weight:700;color:#fff;display:flex;align-items:center;justify-content:center;}

/* TOPBAR */
.topbar{display:flex;align-items:center;justify-content:space-between;padding:52px 20px 12px;}
.tb-city{display:flex;align-items:center;gap:6px;font-size:17px;font-weight:600;cursor:pointer;}
.tb-right{display:flex;align-items:center;gap:10px;}
.streak{display:flex;align-items:center;gap:5px;background:var(--bg3);padding:6px 10px;border-radius:20px;font-size:13px;font-weight:600;}

/* SCROLL */
.scroll{padding:0 20px 100px;}

/* CHALLENGES */
.day-hdr{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:14px;}
.day-title{font-size:28px;font-weight:700;}
.view-all{font-size:13px;color:var(--pl);font-weight:500;cursor:pointer;}
.day-tabs{display:flex;gap:8px;margin-bottom:18px;overflow-x:auto;scrollbar-width:none;}
.day-tabs::-webkit-scrollbar{display:none;}
.dtab{width:36px;height:36px;border-radius:50%;border:1px solid var(--border);background:transparent;font-size:13px;font-weight:500;color:var(--t2);cursor:pointer;flex-shrink:0;font-family:'Inter',sans-serif;}
.dtab.active{background:var(--purple);border-color:var(--purple);color:#fff;}
.xp-card{background:var(--card);border:1px solid var(--border);border-radius:var(--r);padding:16px;margin-bottom:18px;}
.xp-row{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;}
.xp-lbl{font-size:12px;font-weight:500;color:var(--t2);}
.xp-val{font-size:12px;font-weight:600;}
.xp-track{background:var(--bg4);height:6px;border-radius:3px;overflow:hidden;margin-bottom:6px;}
.xp-fill{height:100%;background:var(--grad);border-radius:3px;transition:width 0.5s cubic-bezier(.34,1.56,.64,1);}
.xp-lvl{font-size:11px;color:var(--t3);}
.sec-title{font-size:15px;font-weight:600;margin-bottom:12px;}
.ch-card{background:var(--card);border:1px solid var(--border);border-radius:var(--r);padding:16px;margin-bottom:10px;}
.ch-card.done{border-color:rgba(124,58,237,0.4);background:#13101E;}
.ch-top{display:flex;gap:14px;align-items:flex-start;margin-bottom:12px;}
.ch-ico{width:44px;height:44px;background:var(--bg4);border-radius:var(--r2);display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;}
.ch-tr{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px;}
.ch-title{font-size:15px;font-weight:600;}
.ch-xp{font-size:13px;font-weight:700;color:var(--pl);white-space:nowrap;}
.ch-xp.earned{color:var(--green);}
.ch-desc{font-size:13px;color:var(--t2);line-height:1.45;}
.ch-place{display:flex;align-items:center;gap:8px;padding:8px 10px;background:var(--bg3);border-radius:var(--r2);margin-bottom:10px;}
.ch-pname{font-size:13px;color:var(--t2);flex:1;}
.ch-pdist{font-size:12px;color:var(--t3);}
.ch-place-load{display:flex;align-items:center;gap:8px;padding:8px 10px;background:var(--bg3);border-radius:var(--r2);margin-bottom:10px;}
.mspin{width:12px;height:12px;border:2px solid var(--border);border-top-color:var(--pl);border-radius:50%;animation:spin 0.7s linear infinite;}
@keyframes spin{to{transform:rotate(360deg);}}
.done-btn{width:100%;padding:12px;background:transparent;border:1px solid var(--purple);border-radius:var(--r2);font-family:'Inter',sans-serif;font-size:14px;font-weight:600;color:var(--pl);cursor:pointer;}
.done-btn.on{background:var(--pdim);}
.done-btn.on::before{content:"✓ ";}

/* PLACES */
.filter-row{display:flex;gap:8px;margin-bottom:18px;overflow-x:auto;scrollbar-width:none;}
.filter-row::-webkit-scrollbar{display:none;}
.ftab{flex-shrink:0;padding:7px 16px;background:var(--bg3);border:1px solid var(--border);border-radius:20px;font-size:13px;font-weight:500;color:var(--t2);cursor:pointer;font-family:'Inter',sans-serif;}
.ftab.active{background:var(--purple);border-color:var(--purple);color:#fff;}
.pl-card{display:flex;gap:12px;align-items:center;background:var(--card);border:1px solid var(--border);border-radius:var(--r);padding:14px;margin-bottom:10px;}
.pl-img{width:72px;height:72px;border-radius:var(--r2);background:var(--bg4);display:flex;align-items:center;justify-content:center;font-size:32px;flex-shrink:0;}
.pl-nm{font-size:15px;font-weight:600;margin-bottom:2px;}
.pl-cat{font-size:12px;color:var(--t2);margin-bottom:4px;}
.pl-vibe{font-size:12px;color:var(--t3);line-height:1.4;margin-bottom:6px;}
.pl-dist{display:flex;align-items:center;gap:3px;font-size:11px;color:var(--pl);}
.pl-save{width:32px;height:32px;background:var(--bg3);border-radius:var(--r2);display:flex;align-items:center;justify-content:center;font-size:14px;cursor:pointer;border:none;color:var(--t3);flex-shrink:0;align-self:flex-start;}
.big-spin{width:40px;height:40px;border:3px solid var(--border);border-top-color:var(--pl);border-radius:50%;animation:spin 0.8s linear infinite;margin:0 auto 16px;}
.load-wrap{padding:60px 20px;text-align:center;}
.load-txt{font-size:15px;font-weight:600;color:var(--t2);}
.load-sub{font-size:13px;color:var(--t3);margin-top:4px;}

/* PEOPLE */
.nearby-scroll{display:flex;gap:16px;overflow-x:auto;scrollbar-width:none;padding-bottom:4px;margin-bottom:24px;}
.nearby-scroll::-webkit-scrollbar{display:none;}
.np{display:flex;flex-direction:column;align-items:center;gap:6px;flex-shrink:0;cursor:pointer;}
.np-wrap{position:relative;}
.np-av{width:60px;height:60px;border-radius:50%;background:var(--bg4);display:flex;align-items:center;justify-content:center;font-size:28px;border:2px solid var(--border);}
.np-av.conn{border-color:var(--purple);}
.np-online{position:absolute;bottom:2px;right:2px;width:12px;height:12px;background:var(--green);border-radius:50%;border:2px solid var(--bg);}
.np-nm{font-size:12px;font-weight:500;text-align:center;}
.np-dist{font-size:11px;color:var(--t3);}
.p-card{background:var(--card);border:1px solid var(--border);border-radius:var(--r);padding:16px;margin-bottom:10px;display:flex;align-items:center;gap:14px;}
.pav-wrap{position:relative;flex-shrink:0;}
.pav{width:52px;height:52px;border-radius:50%;background:var(--bg4);display:flex;align-items:center;justify-content:center;font-size:26px;}
.pvbadge{position:absolute;bottom:-2px;right:-2px;width:18px;height:18px;background:var(--purple);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:9px;color:#fff;border:2px solid var(--bg);}
.p-nm{font-size:15px;font-weight:600;}
.p-meta{font-size:12px;color:var(--t3);margin-top:2px;}
.p-vibe{font-size:12px;color:var(--t2);margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.conn-btn{flex-shrink:0;padding:8px 14px;background:var(--pdim);border:1px solid var(--purple);border-radius:20px;font-family:'Inter',sans-serif;font-size:13px;font-weight:600;color:var(--pl);cursor:pointer;white-space:nowrap;}
.conn-btn.on{background:var(--purple);color:#fff;border-color:var(--purple);}
.grp-card{background:var(--card);border:1px solid var(--border);border-radius:var(--r);padding:16px;margin-bottom:10px;display:flex;align-items:center;gap:14px;}
.grp-ico{width:48px;height:48px;background:var(--bg4);border-radius:var(--r2);display:flex;align-items:center;justify-content:center;font-size:24px;flex-shrink:0;}
.grp-nm{font-size:15px;font-weight:600;}
.grp-meta{font-size:12px;color:var(--t3);margin-top:2px;}
.grp-desc{font-size:12px;color:var(--t2);margin-top:4px;line-height:1.4;}
.join-btn{flex-shrink:0;padding:9px 18px;background:var(--grad);border:none;border-radius:20px;font-family:'Inter',sans-serif;font-size:13px;font-weight:600;color:#fff;cursor:pointer;white-space:nowrap;}
.join-btn.on{background:var(--bg4);border:1px solid var(--border);color:var(--t2);}
.vfy-banner{background:var(--pdim);border:1px solid rgba(124,58,237,0.4);border-radius:var(--r);padding:16px;margin-bottom:16px;display:flex;align-items:center;justify-content:space-between;gap:12px;}
.vfy-title{font-size:14px;font-weight:600;margin-bottom:3px;}
.vfy-sub{font-size:12px;color:var(--t2);line-height:1.4;}
.vfy-btn{flex-shrink:0;padding:9px 16px;background:var(--grad);border:none;border-radius:20px;font-size:13px;font-weight:600;color:#fff;cursor:pointer;font-family:'Inter',sans-serif;}

/* MESSAGES LIST */
.msg-search{display:flex;align-items:center;gap:10px;background:var(--bg3);border:1px solid var(--border);border-radius:var(--r2);padding:11px 14px;margin-bottom:16px;}
.msg-search input{background:transparent;border:none;outline:none;font-family:'Inter',sans-serif;font-size:14px;color:var(--text);flex:1;}
.msg-search input::placeholder{color:var(--t3);}
.convo-card{display:flex;align-items:center;gap:14px;padding:14px 0;border-bottom:1px solid var(--border);cursor:pointer;}
.convo-av-wrap{position:relative;flex-shrink:0;}
.convo-av{width:52px;height:52px;border-radius:50%;background:var(--bg4);display:flex;align-items:center;justify-content:center;font-size:26px;}
.convo-online{position:absolute;bottom:1px;right:1px;width:12px;height:12px;background:var(--green);border-radius:50%;border:2px solid var(--bg);}
.convo-info{flex:1;min-width:0;}
.convo-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:3px;}
.convo-nm{font-size:15px;font-weight:600;}
.convo-time{font-size:12px;color:var(--t3);}
.convo-preview{font-size:13px;color:var(--t2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.convo-preview.unread{color:var(--text);font-weight:500;}
.unread-dot{width:8px;height:8px;background:var(--purple);border-radius:50%;flex-shrink:0;}
.empty-msgs{padding:60px 20px;text-align:center;}
.empty-icon{font-size:48px;margin-bottom:16px;}
.empty-title{font-size:18px;font-weight:600;margin-bottom:8px;}
.empty-sub{font-size:14px;color:var(--t2);line-height:1.5;}

/* CHAT SCREEN */
.chat-screen{position:fixed;inset:0;background:var(--bg);z-index:150;max-width:390px;left:50%;transform:translateX(-50%);display:flex;flex-direction:column;}
.chat-topbar{display:flex;align-items:center;gap:14px;padding:52px 20px 14px;border-bottom:1px solid var(--border);flex-shrink:0;}
.chat-back{background:none;border:none;cursor:pointer;color:var(--text);padding:4px;display:flex;align-items:center;}
.chat-av{width:38px;height:38px;border-radius:50%;background:var(--bg4);display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0;}
.chat-name{font-size:16px;font-weight:600;}
.chat-status{font-size:12px;color:var(--green);margin-top:1px;}
.chat-status.off{color:var(--t3);}
.chat-msgs{flex:1;overflow-y:auto;padding:16px 20px;display:flex;flex-direction:column;gap:8px;}
.msg-row{display:flex;}
.msg-row.me{justify-content:flex-end;}
.bubble{max-width:72%;padding:10px 14px;border-radius:18px;font-size:14px;line-height:1.45;}
.bubble.them{background:var(--bg3);color:var(--text);border-bottom-left-radius:4px;}
.bubble.me{background:var(--purple);color:#fff;border-bottom-right-radius:4px;}
.msg-time{font-size:10px;color:var(--t3);margin-top:2px;padding:0 4px;}
.msg-time.me{text-align:right;}
.typing-bubble{display:flex;align-items:center;gap:4px;padding:10px 14px;background:var(--bg3);border-radius:18px;border-bottom-left-radius:4px;width:fit-content;}
.typing-dot{width:7px;height:7px;background:var(--t3);border-radius:50%;animation:tdot 1.2s infinite;}
.typing-dot:nth-child(2){animation-delay:0.2s;}
.typing-dot:nth-child(3){animation-delay:0.4s;}
@keyframes tdot{0%,60%,100%{transform:translateY(0);}30%{transform:translateY(-6px);}}
.chat-input-bar{display:flex;align-items:center;gap:10px;padding:12px 20px 32px;border-top:1px solid var(--border);flex-shrink:0;background:var(--bg2);}
.chat-input{flex:1;background:var(--bg3);border:1px solid var(--border);border-radius:22px;padding:11px 16px;font-family:'Inter',sans-serif;font-size:14px;color:var(--text);outline:none;}
.chat-input::placeholder{color:var(--t3);}
.send-btn{width:40px;height:40px;background:var(--grad);border:none;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;}
.send-btn:disabled{opacity:0.3;cursor:default;}

/* MODAL */
.modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,0.8);z-index:200;display:flex;align-items:flex-end;justify-content:center;max-width:390px;left:50%;transform:translateX(-50%);}
.modal{background:var(--bg2);border-radius:20px 20px 0 0;padding:24px 24px 48px;width:100%;max-height:92vh;overflow-y:auto;position:relative;}
.m-handle{width:36px;height:4px;background:var(--bg4);border-radius:2px;margin:0 auto 24px;}
.m-close{position:absolute;top:20px;right:20px;width:30px;height:30px;background:var(--bg4);border:none;border-radius:50%;color:var(--t2);font-size:16px;cursor:pointer;display:flex;align-items:center;justify-content:center;}
.vfy-icon{text-align:center;margin-bottom:20px;}
.vfy-h{font-size:22px;font-weight:700;text-align:center;margin-bottom:8px;}
.vfy-p{font-size:14px;color:var(--t2);text-align:center;line-height:1.55;margin-bottom:24px;}
.vstep{display:flex;align-items:center;gap:14px;padding:14px 0;border-bottom:1px solid var(--border);}
.vstep-ico{width:36px;height:36px;background:var(--pdim);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;}
.vstep-title{font-size:14px;font-weight:600;}
.vstep-sub{font-size:12px;color:var(--t3);margin-top:2px;}
.start-vfy{width:100%;margin-top:24px;padding:17px;background:var(--grad);border:none;border-radius:var(--r);font-family:'Inter',sans-serif;font-size:16px;font-weight:600;color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;}
.maybe-later{text-align:center;margin-top:14px;font-size:14px;color:var(--t3);cursor:pointer;}
.cam-wrap{position:relative;width:100%;aspect-ratio:1;border-radius:var(--r);overflow:hidden;background:#000;margin:20px 0;}
.cam-wrap video{width:100%;height:100%;object-fit:cover;transform:scaleX(-1);}
.cam-wrap canvas{display:none;}
.oval-guide{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;}
.oval{width:60%;aspect-ratio:3/4;border:2.5px solid rgba(255,255,255,0.5);border-radius:50%;}
.cam-hint{position:absolute;bottom:16px;left:0;right:0;text-align:center;font-size:12px;color:rgba(255,255,255,0.5);}
.cam-ctrls{display:flex;align-items:center;justify-content:space-between;padding:0 20px;}
.cam-snap{width:68px;height:68px;background:#fff;border-radius:50%;border:none;cursor:pointer;box-shadow:0 0 0 4px rgba(255,255,255,0.2);}
.cam-side{width:44px;height:44px;background:var(--bg3);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:20px;cursor:pointer;border:none;}
.preview-wrap{position:relative;width:100%;aspect-ratio:1;border-radius:var(--r);overflow:hidden;margin:20px 0;}
.preview-wrap img{width:100%;height:100%;object-fit:cover;transform:scaleX(-1);}
.chk-overlay{position:absolute;inset:0;background:rgba(15,15,20,0.75);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;}
.big-spinner{width:48px;height:48px;border:3px solid rgba(255,255,255,0.1);border-top-color:var(--pl);border-radius:50%;animation:spin 0.8s linear infinite;}
.chk-txt{font-size:14px;font-weight:600;color:rgba(255,255,255,0.8);}
.success-wrap{text-align:center;padding:20px 0 8px;}
.success-emoji{font-size:56px;margin-bottom:16px;}
.success-h{font-size:24px;font-weight:700;color:var(--green);margin-bottom:8px;}
.success-p{font-size:14px;color:var(--t2);line-height:1.6;}
.success-btn{width:100%;margin-top:24px;padding:17px;background:linear-gradient(135deg,#16A34A,#22C55E);border:none;border-radius:var(--r);font-family:'Inter',sans-serif;font-size:16px;font-weight:600;color:#fff;cursor:pointer;}
.m-back{display:flex;align-items:center;gap:8px;font-size:14px;color:var(--t2);cursor:pointer;margin-bottom:16px;}
.selfie-h{font-size:20px;font-weight:700;text-align:center;margin-bottom:6px;}
.selfie-p{font-size:13px;color:var(--t2);text-align:center;margin-bottom:20px;}
.act-btn{width:100%;padding:16px;background:var(--grad);border:none;border-radius:var(--r);font-family:'Inter',sans-serif;font-size:15px;font-weight:600;color:#fff;cursor:pointer;margin-bottom:10px;}
.sec-btn{width:100%;padding:14px;background:transparent;border:1px solid var(--border);border-radius:var(--r);font-family:'Inter',sans-serif;font-size:14px;font-weight:500;color:var(--t2);cursor:pointer;}
.perm-err{background:#2D1010;border:1px solid #7F1D1D;border-radius:var(--r2);padding:14px;font-size:13px;color:#FCA5A5;line-height:1.5;margin:16px 0;}
.onfido-row{display:flex;align-items:center;justify-content:center;gap:6px;margin-top:14px;font-size:11px;color:var(--t3);}
/* PROFILE SCREEN */
.profile-screen{position:fixed;inset:0;background:var(--bg);z-index:140;max-width:390px;left:50%;transform:translateX(-50%);overflow-y:auto;}
.profile-header{position:relative;}
.profile-photos{display:flex;gap:3px;height:280px;}
.profile-main-photo{flex:2;background:var(--bg3);display:flex;align-items:center;justify-content:center;font-size:80px;border-radius:var(--r) 0 0 var(--r);}
.profile-side-photos{flex:1;display:flex;flex-direction:column;gap:3px;}
.profile-side-photo{flex:1;background:var(--bg4);display:flex;align-items:center;justify-content:center;font-size:36px;}
.profile-side-photo:first-child{border-radius:0 var(--r) 0 0;}
.profile-side-photo:last-child{border-radius:0 0 var(--r) 0;}
.profile-back{position:absolute;top:16px;left:16px;width:36px;height:36px;background:rgba(15,15,20,0.6);backdrop-filter:blur(8px);border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;border:none;color:#fff;}
.profile-body{padding:20px;}
.profile-name-row{display:flex;align-items:center;gap:10px;margin-bottom:4px;}
.profile-name{font-size:26px;font-weight:700;}
.profile-age{font-size:22px;font-weight:300;color:var(--t2);}
.profile-vbadge{background:var(--purple);border-radius:20px;padding:3px 10px;font-size:11px;font-weight:600;color:#fff;display:flex;align-items:center;gap:4px;}
.profile-meta-row{display:flex;align-items:center;gap:16px;margin-bottom:16px;flex-wrap:wrap;}
.profile-meta-item{display:flex;align-items:center;gap:5px;font-size:13px;color:var(--t2);}
.profile-divider{height:1px;background:var(--border);margin:16px 0;}
.profile-section-title{font-size:13px;font-weight:600;color:var(--t3);letter-spacing:1px;text-transform:uppercase;margin-bottom:12px;}
.profile-bio{font-size:15px;color:var(--t2);line-height:1.65;margin-bottom:16px;}
.interests-wrap{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;}
.interest-tag{padding:7px 14px;background:var(--bg3);border:1px solid var(--border);border-radius:20px;font-size:13px;color:var(--t2);font-weight:500;}
.profile-actions{display:flex;gap:10px;padding:16px 20px 40px;position:sticky;bottom:0;background:var(--bg);}
.profile-msg-btn{flex:1;padding:15px;background:var(--grad);border:none;border-radius:var(--r);font-family:'Inter',sans-serif;font-size:15px;font-weight:600;color:#fff;cursor:pointer;}
.profile-conn-btn{flex:1;padding:15px;background:var(--pdim);border:1px solid var(--purple);border-radius:var(--r);font-family:'Inter',sans-serif;font-size:15px;font-weight:600;color:var(--pl);cursor:pointer;}
.profile-conn-btn.on{background:var(--purple);color:#fff;}
.profile-xp-row{display:flex;align-items:center;gap:8px;padding:12px 14px;background:var(--bg3);border-radius:var(--r2);margin-bottom:6px;}
.profile-xp-label{font-size:13px;color:var(--t2);flex:1;}
.profile-xp-val{font-size:13px;font-weight:600;color:var(--pl);}

/* MY PROFILE / EDIT */
.myprofile-hero{height:200px;background:var(--bg3);display:flex;align-items:center;justify-content:center;position:relative;flex-direction:column;gap:12px;}
.myprofile-avatar{font-size:72px;width:100px;height:100px;background:var(--bg4);border-radius:50%;display:flex;align-items:center;justify-content:center;border:3px solid var(--purple);}
.edit-photo-btn{position:absolute;bottom:16px;right:16px;background:var(--grad);border:none;border-radius:20px;padding:7px 14px;font-family:'Inter',sans-serif;font-size:12px;font-weight:600;color:#fff;cursor:pointer;}
.myprofile-name{font-size:22px;font-weight:700;text-align:center;margin-bottom:2px;}
.myprofile-sub{font-size:14px;color:var(--t2);text-align:center;margin-bottom:20px;}
.edit-field{margin-bottom:16px;}
.edit-label{font-size:12px;font-weight:600;color:var(--t3);letter-spacing:1px;text-transform:uppercase;margin-bottom:8px;}
.edit-input{width:100%;padding:13px 16px;background:var(--bg3);border:1px solid var(--border);border-radius:var(--r2);font-family:'Inter',sans-serif;font-size:15px;color:var(--text);outline:none;transition:border-color 0.2s;resize:none;}
.edit-input:focus{border-color:var(--pl);}
.edit-input::placeholder{color:var(--t3);}
.interests-edit{display:flex;flex-wrap:wrap;gap:8px;}
.interest-toggle{padding:7px 14px;background:var(--bg3);border:1px solid var(--border);border-radius:20px;font-size:13px;color:var(--t2);cursor:pointer;font-family:'Inter',sans-serif;transition:all 0.15s;}
.interest-toggle.on{background:var(--pdim);border-color:var(--purple);color:var(--pl);}
.save-profile-btn{width:100%;padding:16px;background:var(--grad);border:none;border-radius:var(--r);font-family:'Inter',sans-serif;font-size:15px;font-weight:600;color:#fff;cursor:pointer;margin-top:8px;}
.saved-toast{position:fixed;bottom:100px;left:50%;transform:translateX(-50%);background:#1A2A1A;border:1px solid var(--green);border-radius:20px;padding:10px 20px;font-size:14px;color:var(--green);font-weight:500;z-index:300;white-space:nowrap;}

`;

// ─── PROFILE SCREEN ─────────────────────────────────────────────────────────

const ALL_INTERESTS = ['🏋️ Gym','☕ Coffee','🥾 Hiking','🎵 Live Music','🌿 Outdoors','🍺 Craft Beer','🎸 Gigs','🏃 Running','🎯 Pub Quiz','🎮 Gaming','🎨 Art','🛒 Markets','✈️ Travel','📸 Photography','🍜 Street Food','⚽ Football','🚴 Cycling','🏊 Swimming','📚 Books','🧘 Yoga','🍹 Bars','🍽️ Foodie','🎭 Theatre','🐕 Dogs','🎬 Film'];

function ProfileScreen({ person, onBack, onConnect, onMessage }) {
  const sharedInterests = person.interests ? person.interests.slice(0, 2) : [];
  return (
    <div className="profile-screen">
      <div className="profile-header">
        <div className="profile-photos">
          <div className="profile-main-photo">{person.avatar}</div>
          <div className="profile-side-photos">
            {(person.photos || ['📸','🌆']).slice(0,2).map((p,i) => (
              <div key={i} className="profile-side-photo">{p}</div>
            ))}
          </div>
        </div>
        <button className="profile-back" onClick={onBack}><IcoBack /></button>
      </div>

      <div className="profile-body">
        <div className="profile-name-row">
          <span className="profile-name">{person.name}</span>
          <span className="profile-age">{person.age}</span>
          {person.verified && <div className="profile-vbadge">✓ Verified</div>}
        </div>
        <div className="profile-meta-row">
          <div className="profile-meta-item">📍 {person.dist} away</div>
          <div className="profile-meta-item">🏠 From {person.from}</div>
          <div className="profile-meta-item">📅 Moved {person.movedAgo || 'recently'}</div>
          {person.online && <div className="profile-meta-item" style={{color:'var(--green)'}}>● Online now</div>}
        </div>

        <div className="profile-divider" />
        <div className="profile-section-title">About</div>
        <div className="profile-bio">{person.bio || person.vibe}</div>

        <div className="profile-divider" />
        <div className="profile-section-title">Interests</div>
        <div className="interests-wrap">
          {(person.interests || [person.vibe]).map((t,i) => (
            <div key={i} className="interest-tag">{t}</div>
          ))}
        </div>

        <div className="profile-divider" />
        <div className="profile-section-title">Challenges</div>
        <div className="profile-xp-row">
          <span className="profile-xp-label">Week one progress</span>
          <span className="profile-xp-val">Day {Math.floor(Math.random()*4)+1} of 7</span>
        </div>
      </div>

      <div className="profile-actions">
        {person.matched
          ? <button className="profile-msg-btn" onClick={onMessage}>💬 Message</button>
          : <button className={"profile-conn-btn" + (person.matched ? ' on':' ')} onClick={onConnect}>{person.matched ? '✓ Matched':'Connect'}</button>
        }
        {!person.matched && <button className="profile-msg-btn" onClick={onConnect}>Connect</button>}
      </div>
    </div>
  );
}

// ─── MY PROFILE ──────────────────────────────────────────────────────────────

function MyProfile({ city, totalXP, level, completed, showVerify, setShowVerify, userVerified }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('Alex');
  const [bio, setBio] = useState('Just moved here and figuring it all out. Looking for people to explore the city with.');
  const [selectedInterests, setSelectedInterests] = useState(['🏋️ Gym','☕ Coffee','🎵 Live Music']);
  const [saved, setSaved] = useState(false);

  const toggleInterest = t => setSelectedInterests(prev => prev.includes(t) ? prev.filter(x => x !== t) : prev.length < 6 ? [...prev, t] : prev);

  const save = () => {
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      {saved && <div className="saved-toast">✓ Profile saved</div>}
      <div className="myprofile-hero">
        <div className="myprofile-avatar">🧑</div>
        {userVerified && <div style={{position:'absolute',top:16,right:16,background:'var(--purple)',borderRadius:20,padding:'4px 12px',fontSize:12,fontWeight:600,color:'#fff'}}>✓ Verified</div>}
      </div>
      <div className="scroll" style={{paddingTop:20}}>
        {!userVerified && (
          <div className="vfy-banner" style={{marginBottom:20}}>
            <div><div className="vfy-title">Verify your photo</div><div className="vfy-sub">Build trust with your verified badge.</div></div>
            <button className="vfy-btn" onClick={() => setShowVerify(true)}>Verify →</button>
          </div>
        )}

        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:20}}>
          <div>
            <div className="myprofile-name">{name}, 23</div>
            <div className="myprofile-sub">📍 {city} · New here</div>
          </div>
          <button onClick={() => setEditing(!editing)} style={{display:'flex',alignItems:'center',gap:6,padding:'8px 14px',background:'var(--bg3)',border:'1px solid var(--border)',borderRadius:20,color:'var(--t2)',fontSize:13,fontWeight:500,cursor:'pointer',fontFamily:'Inter,sans-serif'}}>
            <IcoPen />{editing ? 'Cancel':'Edit'}
          </button>
        </div>

        <div className="xp-card">
          <div className="xp-row"><span className="xp-lbl">Your XP</span><span className="xp-val">{totalXP} XP · Level {level}</span></div>
          <div className="xp-track"><div className="xp-fill" style={{width:Math.min(totalXP/500*100,100)+'%'}} /></div>
          <div className="xp-lvl">{completed.size} challenges completed</div>
        </div>

        {editing ? (<>
          <div className="edit-field">
            <div className="edit-label">Name</div>
            <input className="edit-input" value={name} onChange={e => setName(e.target.value)} placeholder="Your name" />
          </div>
          <div className="edit-field">
            <div className="edit-label">Bio</div>
            <textarea className="edit-input" value={bio} onChange={e => setBio(e.target.value)} rows={3} placeholder="Tell people about yourself…" />
          </div>
          <div className="edit-field">
            <div className="edit-label">Interests (pick up to 6)</div>
            <div className="interests-edit">
              {ALL_INTERESTS.map(t => (
                <button key={t} className={'interest-toggle' + (selectedInterests.includes(t) ? ' on' : ' ')} onClick={() => toggleInterest(t)}>{t}</button>
              ))}
            </div>
          </div>
          <button className="save-profile-btn" onClick={save}>Save Profile</button>
        </>) : (<>
          <div className="profile-divider" />
          <div className="profile-section-title">About me</div>
          <div className="profile-bio">{bio}</div>
          <div className="profile-divider" />
          <div className="profile-section-title">Interests</div>
          <div className="interests-wrap">
            {selectedInterests.map(t => <div key={t} className="interest-tag">{t}</div>)}
          </div>
        </>)}
      </div>
    </div>
  );
}

// ─── VERIFY MODAL ─────────────────────────────────────────────────────────────

function VerifyModal({ onClose, onVerified }) {
  const [step, setStep] = useState("intro");
  const [photoSrc, setPhotoSrc] = useState(null);
  const [camError, setCamError] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const timerRef = useRef(null);

  const startCamera = useCallback(async () => {
    setCamError(false); setStep("camera");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
    } catch { setCamError(true); }
  }, []);

  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach(t => t.stop());
    streamRef.current = null;
  }, []);

  const snap = useCallback(() => {
    const v = videoRef.current, c = canvasRef.current;
    if (!v || !c) return;
    c.width = v.videoWidth; c.height = v.videoHeight;
    c.getContext("2d").drawImage(v, 0, 0);
    setPhotoSrc(c.toDataURL("image/jpeg", 0.9));
    stopCamera(); setStep("preview");
  }, [stopCamera]);

  useEffect(() => {
    if (step === "checking") {
      timerRef.current = setTimeout(() => setStep("done"), 1800);
    }
    return () => clearTimeout(timerRef.current);
  }, [step]);

  useEffect(() => () => { stopCamera(); clearTimeout(timerRef.current); }, [stopCamera]);

  return (
    <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) { stopCamera(); onClose(); }}}>
      <div className="modal">
        <div className="m-handle" />
        <button className="m-close" onClick={() => { stopCamera(); onClose(); }}>✕</button>
        {step === "intro" && <>
          <div className="vfy-icon"><IcoShield /></div>
          <div className="vfy-h">Verify to connect</div>
          <div className="vfy-p">Quick photo verification helps build a safe and trusted community.</div>
          {[{i:"👁️",t:"More matches",s:"People can see you're real"},{i:"🛡️",t:"Safer community",s:"Helps keep everyone safe"},{i:"⏱️",t:"Quick & easy",s:"Takes less than a minute"}].map((x,i)=>(
            <div key={i} className="vstep">
              <div className="vstep-ico">{x.i}</div>
              <div><div className="vstep-title">{x.t}</div><div className="vstep-sub">{x.s}</div></div>
            </div>
          ))}
          <button className="start-vfy" onClick={startCamera}>📷 Start verification</button>
          <div className="maybe-later" onClick={() => { stopCamera(); onClose(); }}>Maybe later</div>
        </>}
        {step === "camera" && <>
          <div className="m-back" onClick={() => { stopCamera(); setStep("intro"); }}>← Back</div>
          <div className="selfie-h">Take a clear selfie</div>
          <div className="selfie-p">Make sure your face is well-lit and clearly visible.</div>
          {camError ? <div className="perm-err">📷 Camera access denied. Please allow camera in your browser settings.</div> : (
            <div className="cam-wrap">
              <video ref={videoRef} autoPlay playsInline muted />
              <canvas ref={canvasRef} />
              <div className="oval-guide"><div className="oval" /></div>
              <div className="cam-hint">Centre your face in the oval</div>
            </div>
          )}
          <div className="cam-ctrls">
            <button className="cam-side">🖼️</button>
            <button className="cam-snap" onClick={snap} disabled={camError} />
            <button className="cam-side">🔄</button>
          </div>
          <div className="onfido-row">Powered by <strong style={{color:"var(--t2)"}}>Onfido</strong> · Privacy</div>
        </>}
        {step === "preview" && <>
          <div className="selfie-h">Looking good?</div>
          <div className="selfie-p">Make sure your face is clear and well-lit.</div>
          <div className="preview-wrap"><img src={photoSrc} alt="Preview" /></div>
          <button className="act-btn" onClick={() => setStep("checking")}>Submit →</button>
          <button className="sec-btn" onClick={() => { setPhotoSrc(null); startCamera(); }}>Retake</button>
        </>}
        {step === "checking" && <>
          <div className="selfie-h">Verifying…</div>
          <div className="selfie-p">Running liveness detection.</div>
          <div className="preview-wrap">
            <img src={photoSrc} alt="Verifying" />
            <div className="chk-overlay"><div className="big-spinner" /><div className="chk-txt">Checking…</div></div>
          </div>
        </>}
        {step === "done" && <>
          <div className="success-wrap">
            <div className="success-emoji">✅</div>
            <div className="success-h">Verified!</div>
            <div className="success-p">Your profile now shows a verified badge. Other users know you're real.</div>
          </div>
          <button className="success-btn" onClick={() => { stopCamera(); onVerified(); onClose(); }}>Done</button>
        </>}
      </div>
    </div>
  );
}

// ─── CHAT SCREEN ──────────────────────────────────────────────────────────────

function ChatScreen({ person, messages, onBack, onSend }) {
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, typing]);

  const send = async () => {
    const text = draft.trim();
    if (!text) return;
    setDraft("");
    await onSend(text);
  };

  const handleKey = e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } };

  return (
    <div className="chat-screen">
      <div className="chat-topbar">
        <button className="chat-back" onClick={onBack}><IcoBack /></button>
        <div className="chat-av">{person.avatar}</div>
        <div style={{flex:1}}>
          <div className="chat-name">{person.name}</div>
          <div className={`chat-status ${person.online ? "" : "off"}`}>{person.online ? "Online now" : `${person.dist} away`}</div>
        </div>
        <div style={{fontSize:20,color:"var(--t3)",cursor:"pointer"}}>•••</div>
      </div>

      <div className="chat-msgs">
        {messages.map(m => (
          <div key={m.id}>
            <div className={`msg-row ${m.from === "me" ? "me" : ""}`}>
              <div className={`bubble ${m.from === "me" ? "me" : "them"}`}>{m.text}</div>
            </div>
            <div className={`msg-time ${m.from === "me" ? "me" : ""}`}>{m.time}</div>
          </div>
        ))}
        {typing && (
          <div className="msg-row">
            <div className="typing-bubble">
              <div className="typing-dot" />
              <div className="typing-dot" />
              <div className="typing-dot" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="chat-input-bar">
        <input className="chat-input" placeholder="Message…" value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={handleKey} />
        <button className="send-btn" onClick={send} disabled={!draft.trim()}><IcoSend /></button>
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────

export default function App() {
  const [screen, setScreen] = useState("onboard");
  const [cityInput, setCityInput] = useState("");
  const [confirmedCity, setConfirmedCity] = useState(null);
  const [locState, setLocState] = useState("idle");
  const [suggestions, setSuggestions] = useState([]);
  const [inputMatched, setInputMatched] = useState(false);
  const [tab, setTab] = useState("challenges");
  const [activeDay, setActiveDay] = useState(1);
  const [completed, setCompleted] = useState(new Set());
  const [places, setPlaces] = useState(null);
  const [placesStatus, setPlacesStatus] = useState("idle");
  const [placeFilter, setPlaceFilter] = useState("All");
  const [people, setPeople] = useState(INIT_PEOPLE);
  const [groups, setGroups] = useState(INIT_GROUPS);
  const [showVerify, setShowVerify] = useState(false);
  const [userVerified, setUserVerified] = useState(false);
  const [streak] = useState(3);
  const [convos, setConvos] = useState(INIT_CONVOS);
  const [openChat, setOpenChat] = useState(null); // personId
  const [openProfile, setOpenProfile] = useState(null); // personId
  const [msgTyping, setMsgTyping] = useState(false);

  const totalXP = CHALLENGES.filter(c => completed.has(c.id)).reduce((s, c) => s + c.xp, 0);
  const maxXP = 500;
  const level = Math.floor(totalXP / 500) + 1;
  const days = [...new Set(CHALLENGES.map(c => c.day))];
  const dayChallenges = CHALLENGES.filter(c => c.day === activeDay);

  const matchedPeople = people.filter(p => p.matched);
  const unreadCount = Object.entries(convos).reduce((acc, [pid, msgs]) => {
    const last = msgs[msgs.length - 1];
    return acc + (last && last.from === "them" && !last.read ? 1 : 0);
  }, 0);

  // Location
  const detectLocation = () => {
    if (!navigator.geolocation) { setLocState("err"); return; }
    setLocState("seek");
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const r = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${coords.latitude}&lon=${coords.longitude}&format=json`);
          const d = await r.json();
          const city = d.address?.city || d.address?.town || d.address?.village;
          if (city) { setCityInput(city); setConfirmedCity(city); setInputMatched(true); setLocState("ok"); }
          else setLocState("err");
        } catch { setLocState("err"); }
      },
      () => setLocState("err"), { timeout: 8000 }
    );
  };

  const handleCityInput = val => {
    setCityInput(val);
    setSuggestions(getSuggestions(val));
    const exact = UK_CITIES.find(c => c.toLowerCase() === val.trim().toLowerCase());
    if (exact) { setConfirmedCity(exact); setInputMatched(true); setSuggestions([]); }
    else { setConfirmedCity(null); setInputMatched(false); }
  };

  const pickCity = city => { setCityInput(city); setConfirmedCity(city); setInputMatched(true); setSuggestions([]); };

  const loadPlaces = useCallback(async city => {
    setPlacesStatus("loading"); setPlaces(null);
    try { setPlaces(await fetchPlacesForCity(city)); setPlacesStatus("done"); }
    catch { setPlacesStatus("error"); }
  }, []);

  const handleStart = () => { setScreen("app"); loadPlaces(confirmedCity); };

  const toggleDone = id => setCompleted(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });

  const toggleMatch = id => {
    setPeople(prev => prev.map(p => p.id === id ? { ...p, matched: !p.matched } : p));
    // Init convo if newly matched
    if (!convos[id]) {
      setConvos(prev => ({ ...prev, [id]: [] }));
    }
  };

  const toggleJoin = id => setGroups(prev => prev.map(g => g.id === id ? { ...g, joined: !g.joined, members: g.joined ? g.members - 1 : g.members + 1 } : g));

  const sendMessage = async (personId, text) => {
    const now = new Date();
    const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const newMsg = { id: Date.now(), from: "me", text, time };
    setConvos(prev => ({ ...prev, [personId]: [...(prev[personId] || []), newMsg] }));

    // AI reply
    setMsgTyping(true);
    try {
      const person = people.find(p => p.id === personId);
      const history = [...(convos[personId] || []), newMsg];
      const reply = await fetchAIReply(person.name, person.vibe, history);
      const replyMsg = { id: Date.now() + 1, from: "them", text: reply, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), read: true };
      setConvos(prev => ({ ...prev, [personId]: [...(prev[personId] || []), replyMsg] }));
    } catch {
      const errMsg = { id: Date.now() + 1, from: "them", text: "Sorry, I'm having trouble connecting 😅", time: "", read: true };
      setConvos(prev => ({ ...prev, [personId]: [...(prev[personId] || []), errMsg] }));
    } finally { setMsgTyping(false); }
  };

  const filteredPlaces = places?.filter(p => placeFilter === "All" || p.filter === placeFilter);
  const activePerson = openChat ? people.find(p => p.id === openChat) : null;

  // ── ONBOARD ──
  if (screen === "onboard") return (
    <div className="app"><style>{CSS}</style>
      <div className="ob">
        <div className="ob-logo">New Here</div>
        <h1 className="ob-h">Let's find your city 🏙️</h1>
        <p className="ob-sub">We'll show you local challenges, places and people.</p>

        <button className="detect-btn" onClick={detectLocation} disabled={locState === "seek"}>
          <div className="d-icon">📍</div>
          <div style={{flex:1}}>
            <div className="d-title">Detect my location</div>
            <div className="d-sub">Use GPS to find my city</div>
          </div>
          <div className="d-arrow">›</div>
        </button>

        {locState !== "idle" && (
          <div className="loc-fb">
            <div className={`ldot ${locState === "seek" ? "seek" : locState === "ok" ? "ok" : "err"}`} />
            {locState === "seek" && "Finding your location…"}
            {locState === "ok" && `Found: ${confirmedCity}`}
            {locState === "err" && "Couldn't detect — type your city below"}
          </div>
        )}

        <div className="or-row"><div className="or-line"/><span className="or-txt">or</span><div className="or-line"/></div>
        <div className="city-label">Choose a city</div>

        <div className="sb">
          <span className="s-icon">🔍</span>
          <input className={`city-input ${inputMatched ? "ok" : ""}`} type="text" value={cityInput}
            onChange={e => handleCityInput(e.target.value)} placeholder="Search for a city" autoComplete="off" />
        </div>

        {suggestions.length > 0 && (
          <div className="suggs">
            {suggestions.map(s => (
              <div key={s} className="sugg" onClick={() => pickCity(s)}>
                <strong>{s.slice(0, cityInput.length)}</strong>{s.slice(cityInput.length)}
              </div>
            ))}
          </div>
        )}

        {!cityInput && (
          <div className="city-list">
            {FEATURED_CITIES.map(c => (
              <div key={c} className={`city-row ${confirmedCity === c ? "sel" : ""}`} onClick={() => pickCity(c)}>
                <div className="city-av">🏙️</div>
                <div className="city-nm">{c}</div>
                {confirmedCity === c && <div className="city-ck">✓</div>}
              </div>
            ))}
          </div>
        )}

        <button className="cont-btn" disabled={!confirmedCity} onClick={handleStart} style={{marginTop: cityInput ? 16 : 0}}>Continue</button>
        <div className="ob-hint">You can change this later in settings.</div>
      </div>
    </div>
  );

  // ── CHAT OPEN ──
  if (openChat && activePerson) return (
    <div className="app"><style>{CSS}</style>
      <ChatScreen
        person={activePerson}
        messages={convos[openChat] || []}
        onBack={() => setOpenChat(null)}
        onSend={text => sendMessage(openChat, text)}
      />
    </div>
  );

  // ── PROFILE OPEN ──
  const profilePerson = openProfile ? people.find(p => p.id === openProfile) : null;
  if (openProfile && profilePerson) return (
    <div className="app"><style>{CSS}</style>
      <ProfileScreen
        person={profilePerson}
        onBack={() => setOpenProfile(null)}
        onConnect={() => { toggleMatch(openProfile); setOpenProfile(null); }}
        onMessage={() => { setOpenProfile(null); setOpenChat(openProfile); if (!convos[openProfile]) setConvos(prev => ({...prev, [openProfile]: []})); }}
      />
    </div>
  );

  // ── MAIN ──
  return (
    <div className="app"><style>{CSS}</style>
      {showVerify && <VerifyModal onClose={() => setShowVerify(false)} onVerified={() => setUserVerified(true)} />}

      {/* CHALLENGES */}
      {tab === "challenges" && <>
        <div className="topbar">
          <div className="tb-city">{confirmedCity}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 9l6 6 6-6"/></svg>
          </div>
          <div className="tb-right">
            <div className="streak"><IcoFlame />{streak}</div>
          </div>
        </div>
        <div className="scroll">
          <div className="day-hdr">
            <div className="day-title">Day {activeDay}</div>
            <div className="view-all">View all days</div>
          </div>
          <div className="day-tabs">
            {days.map(d => <button key={d} className={`dtab ${activeDay===d?"active":""}`} onClick={() => setActiveDay(d)}>{d}</button>)}
          </div>
          <div className="xp-card">
            <div className="xp-row"><span className="xp-lbl">XP Progress</span><span className="xp-val">{totalXP} / {maxXP} XP</span></div>
            <div className="xp-track"><div className="xp-fill" style={{width:`${Math.min(totalXP/maxXP*100,100)}%`}} /></div>
            <div className="xp-lvl">Level {level} · {Math.max(0, maxXP - totalXP)} XP to Level {level+1}</div>
          </div>
          <div className="sec-title">Today's Challenges</div>
          {dayChallenges.map(c => {
            const done = completed.has(c.id);
            const hasPlace = ["Corner Shop Regular","Pub Scout","Drop-In Day Pass","Park It","Find Your Scene","Table for One","Local Legend"].includes(c.title);
            const place = places?.find(p => p.challenge === c.title);
            return (
              <div key={c.id} className={`ch-card ${done?"done":""}`}>
                <div className="ch-top">
                  <div className="ch-ico">{c.emoji}</div>
                  <div style={{flex:1}}>
                    <div className="ch-tr">
                      <span className="ch-title">{c.title}</span>
                      <span className={`ch-xp ${done?"earned":""}`}>{done?`+${c.xp} XP`:`${c.xp} XP`}</span>
                    </div>
                    <div className="ch-desc">{c.description}</div>
                  </div>
                </div>
                {hasPlace && (placesStatus === "loading"
                  ? <div className="ch-place-load"><div className="mspin"/><span style={{fontSize:12,color:"var(--t3)"}}>Finding best spot…</span></div>
                  : place ? <div className="ch-place"><span style={{fontSize:14}}>{place.emoji}</span><span className="ch-pname">{place.name}</span><span className="ch-pdist">{place.dist}</span></div>
                  : null
                )}
                <button className={`done-btn ${done?"on":""}`} onClick={() => toggleDone(c.id)}>{done?"Done":"Mark done"}</button>
              </div>
            );
          })}
        </div>
      </>}

      {/* PLACES */}
      {tab === "places" && <>
        <div className="topbar">
          <div className="tb-city">{confirmedCity}<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 9l6 6 6-6"/></svg></div>
        </div>
        <div className="scroll">
          <h2 style={{fontSize:24,fontWeight:700,marginBottom:6}}>Local Places</h2>
          <p style={{fontSize:14,color:"var(--t2)",marginBottom:16}}>Spots that bring the city to life.</p>
          <div className="filter-row">
            {PLACE_FILTERS.map(f => <button key={f} className={`ftab ${placeFilter===f?"active":""}`} onClick={() => setPlaceFilter(f)}>{f}</button>)}
          </div>
          {placesStatus === "loading" && <div className="load-wrap"><div className="big-spin"/><div className="load-txt">Finding the best spots…</div><div className="load-sub">Looking up {confirmedCity}</div></div>}
          {placesStatus === "error" && <div style={{padding:20,background:"#2D1010",borderRadius:12,color:"#FCA5A5",fontSize:13}}>Couldn't load recommendations.<br/><button onClick={() => loadPlaces(confirmedCity)} style={{marginTop:10,padding:"8px 16px",background:"var(--purple)",border:"none",borderRadius:8,color:"#fff",fontSize:13,cursor:"pointer",fontFamily:"Inter,sans-serif"}}>Try Again</button></div>}
          {placesStatus === "done" && filteredPlaces?.map((p,i) => (
            <div key={i} className="pl-card">
              <div className="pl-img">{p.emoji}</div>
              <div style={{flex:1,minWidth:0}}>
                <div className="pl-nm">{p.name}</div>
                <div className="pl-cat">{p.category}</div>
                <div className="pl-vibe">{p.vibe}</div>
                <div className="pl-dist"><IcoPin />{p.dist}</div>
              </div>
              <button className="pl-save">🔖</button>
            </div>
          ))}
        </div>
      </>}

      {/* PEOPLE */}
      {tab === "people" && <>
        <div className="topbar">
          <div className="tb-city">{confirmedCity}<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 9l6 6 6-6"/></svg></div>
          <div className="tb-right"><button className="cam-side" style={{background:"var(--bg3)"}}>🔔</button></div>
        </div>
        <div className="scroll">
          {!userVerified && (
            <div className="vfy-banner">
              <div><div className="vfy-title">Verify your photo</div><div className="vfy-sub">Get more matches and help keep the community safe.</div></div>
              <button className="vfy-btn" onClick={() => setShowVerify(true)}>Verify →</button>
            </div>
          )}
          {userVerified && <div style={{background:"#052E16",border:"1px solid #166534",borderRadius:12,padding:"12px 16px",marginBottom:16,display:"flex",alignItems:"center",gap:10}}><span style={{fontSize:18}}>✅</span><span style={{fontSize:13,color:"#4ADE80",fontWeight:500}}>Profile verified</span></div>}

          <h3 style={{fontSize:18,fontWeight:700,marginBottom:4}}>Nearby People</h3>
          <p style={{fontSize:13,color:"var(--t2)",marginBottom:14}}>People in {confirmedCity} right now</p>
          <div className="nearby-scroll">
            {people.map(p => (
              <div key={p.id} className="np" onClick={() => setOpenProfile(p.id)}>
                <div className="np-wrap">
                  <div className={`np-av ${p.matched?"conn":""}`}>{p.avatar}</div>
                  {p.online && <div className="np-online"/>}
                </div>
                <div className="np-nm">{p.name}</div>
                <div className="np-dist">{p.dist}</div>
              </div>
            ))}
          </div>

          <h3 style={{fontSize:18,fontWeight:700,marginBottom:4}}>Local Groups</h3>
          <p style={{fontSize:13,color:"var(--t2)",marginBottom:14}}>Join groups and meet people</p>
          {groups.map(g => (
            <div key={g.id} className="grp-card">
              <div className="grp-ico">{g.emoji}</div>
              <div style={{flex:1,minWidth:0}}>
                <div className="grp-nm">{confirmedCity} {g.title}</div>
                <div className="grp-meta">{g.members} members</div>
                <div className="grp-desc">{g.description}</div>
              </div>
              <button className={`join-btn ${g.joined?"on":""}`} onClick={() => toggleJoin(g.id)}>{g.joined?"✓ Joined":"Join"}</button>
            </div>
          ))}
        </div>
      </>}

      {/* MESSAGES */}
      {tab === "messages" && <>
        <div className="topbar">
          <h1 style={{fontSize:24,fontWeight:700}}>Messages</h1>
        </div>
        <div className="scroll">
          <div className="msg-search">
            <span style={{fontSize:14,color:"var(--t3)"}}>🔍</span>
            <input placeholder="Search messages…" />
          </div>

          {matchedPeople.length === 0 ? (
            <div className="empty-msgs">
              <div className="empty-icon">💬</div>
              <div className="empty-title">No messages yet</div>
              <div className="empty-sub">Match with people on the People tab to start chatting.</div>
            </div>
          ) : (
            matchedPeople.map(p => {
              const msgs = convos[p.id] || [];
              const last = msgs[msgs.length - 1];
              const isUnread = last && last.from === "them" && !last.read;
              return (
                <div key={p.id} className="convo-card" onClick={() => {
                  setOpenChat(p.id);
                  // Mark as read
                  setConvos(prev => ({
                    ...prev,
                    [p.id]: (prev[p.id] || []).map(m => ({ ...m, read: true }))
                  }));
                }}>
                  <div className="convo-av-wrap">
                    <div className="convo-av">{p.avatar}</div>
                    {p.online && <div className="convo-online"/>}
                  </div>
                  <div className="convo-info">
                    <div className="convo-top">
                      <span className="convo-nm">{p.name}</span>
                      <span className="convo-time">{last?.time || ""}</span>
                    </div>
                    <div className={`convo-preview ${isUnread?"unread":""}`}>{last ? (last.from === "me" ? `You: ${last.text}` : last.text) : "Say hi 👋"}</div>
                  </div>
                  {isUnread && <div className="unread-dot"/>}
                </div>
              );
            })
          )}
        </div>
      </>}

      {/* MY PROFILE */}
      {tab === "profile" && <>
        <div className="topbar">
          <h1 style={{fontSize:24,fontWeight:700}}>My Profile</h1>
        </div>
        <MyProfile
          city={confirmedCity}
          totalXP={totalXP}
          level={level}
          completed={completed}
          showVerify={showVerify}
          setShowVerify={setShowVerify}
          userVerified={userVerified}
        />
      </>}

      {/* NAV */}
      <nav className="nav">
        {[
          { key: "challenges", ico: <IcoChallenge />, label: "Challenges" },
          { key: "places", ico: <IcoPlace />, label: "Places" },
          { key: "people", ico: <IcoPeople />, label: "People" },
          { key: "messages", ico: <IcoMsg />, label: "Messages", badge: unreadCount },
          { key: "profile", ico: <IcoUser />, label: "Profile" },
        ].map(n => (
          <button key={n.key} className={`nb ${tab===n.key?"active":""}`} onClick={() => setTab(n.key)} style={{position:"relative"}}>
            {n.ico}
            {n.badge > 0 && <div className="nb-badge">{n.badge}</div>}
            <span className="nb-label">{n.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
