"use client";

import Link from "next/link";
import { useState } from "react";

const homes = [
  { name: "The Foundry · NoDa", price: "$2,040", match: 89, meta: "2 bed · 11 min commute", note: "Strong walkability and natural light; watch the $65 parking fee." },
  { name: "Parkline · Plaza Midwood", price: "$2,115", match: 84, meta: "2 bed · 16 min commute", note: "Updated kitchen and excellent neighborhood match, slightly above budget." },
  { name: "The Ellis · Uptown", price: "$1,985", match: 81, meta: "1 bed + den · 7 min commute", note: "Best commute and price; compact second room." },
];

export default function Apartment() {
  const [selected, setSelected] = useState(0);
  const [saved, setSaved] = useState<number[]>([]);
  const [budget, setBudget] = useState(2100);
  const toggle = (index: number) => setSaved(items => items.includes(index) ? items.filter(item => item !== index) : [...items, index]);
  return <main className="dx dx-apartment">
    <nav className="apt-nav"><Link href="/">Keyspace</Link><div><span>Charlotte, NC</span><button>Saved {saved.length}</button></div></nav>
    <section className="apt-filterbar"><label>MAX RENT <strong>${budget.toLocaleString()}</strong><input aria-label="Maximum rent" type="range" min="1600" max="2800" step="50" value={budget} onChange={event => setBudget(Number(event.target.value))} /></label><label>BEDROOMS<select><option>2 bedrooms</option><option>1 bedroom</option></select></label><label>COMMUTE<select><option>Under 20 min</option><option>Under 30 min</option></select></label><button>24 homes match</button></section>
    <section className="apt-workspace"><div className="apt-map"><div className="apt-streets" />{homes.map((home, index) => <button onClick={() => setSelected(index)} className={`apt-pin ${["a", "b", "c"][index]} ${selected === index ? "selected" : ""}`} key={home.name}>{home.price}</button>)}<div className="apt-map-key"><b>{homes[selected].match}%</b><span>selected match</span></div></div>
      <aside className="apt-list"><header><p>AI RANKED FOR YOUR ROUTINE</p><h1>Homes that fit<br />your real life.</h1></header>{homes.map((home, index) => <article className={selected === index ? "selected" : ""} onClick={() => setSelected(index)} key={home.name}><div className={`apt-photo apt-photo-${index}`}><span>{home.match}% MATCH</span></div><div><h2>{home.name}</h2><b>{home.price}/mo · {home.meta}</b><p>{home.note}</p><button onClick={(event) => { event.stopPropagation(); toggle(index); }}>{saved.includes(index) ? "Saved ✓" : "Save home"}</button></div></article>)}</aside>
    </section>
  </main>;
}
