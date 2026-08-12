"use client";

import Link from "next/link";
import { useState } from "react";

const moments = [
  { date: "18 DEC", title: "Final · Argentina 3–3 France", note: "Two leads, a late equalizer, and a composed penalty finish.", score: 98 },
  { date: "13 DEC", title: "Semifinal · Argentina 3–0 Croatia", note: "The press broke Croatia before two direct counterattacks settled it.", score: 91 },
  { date: "09 DEC", title: "Quarterfinal · Argentina 2–2 Netherlands", note: "A tense recovery followed by complete control from the spot.", score: 88 },
];

export default function WorldCup() {
  const [team, setTeam] = useState("Argentina");
  const [active, setActive] = useState(0);
  const [rendered, setRendered] = useState(false);
  return <main className="dx dx-cup">
    <aside className="cup-rail"><Link href="/">SW</Link><span>FIFA 2022</span><i /><Link href="/#work">Index</Link></aside>
    <section className="cup-stage">
      <header><p>TOURNAMENT FILM ROOM</p><div><b>ARG</b><span>FINAL</span><b>FRA</b></div><h1>THE ROAD<br />TO GLORY.</h1>
        <div className="cup-team-picker" aria-label="Choose a team">{["Argentina", "Morocco", "Japan", "Croatia"].map(name => <button className={team === name ? "active" : ""} onClick={() => { setTeam(name); setRendered(false); }} key={name}>{name}</button>)}</div>
      </header>
      <div className="cup-score"><div><strong>3</strong><span>ARGENTINA</span></div><em>3</em><div><strong>3</strong><span>FRANCE</span></div><small>ARGENTINA WIN 4-2 ON PENALTIES</small></div>
      <section className="cup-edit-suite">
        <div className="cup-reel"><div className="cup-frame"><span>120:00</span><b>{moments[active].title}</b></div><div className="cup-scrub">{moments.map((moment, index) => <button className={active === index ? "active" : ""} onClick={() => setActive(index)} key={moment.date}><i />{moment.date}</button>)}</div></div>
        <aside><span>RECAP CUT</span><h2>{team}: tournament story</h2><p>{moments[active].note}</p><dl><div><dt>Story beats</dt><dd>07</dd></div><div><dt>Runtime</dt><dd>00:42</dd></div><div><dt>Match score</dt><dd>{moments[active].score}</dd></div></dl><button onClick={() => setRendered(true)}>{rendered ? "Highlight ready ✓" : "Render highlight"}</button></aside>
      </section>
      <footer><span>{rendered ? `${team} recap exported to the demo library.` : "Select moments on the edit timeline."}</span></footer>
    </section>
  </main>;
}
