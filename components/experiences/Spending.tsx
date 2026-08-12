"use client";

import Link from "next/link";
import { useState } from "react";

const categories = { Overview: [38,62,45,79,53,70,88,59], Dining: [22,35,58,41,72,48,63,39], Shopping: [61,43,30,68,42,81,54,70] };

export default function Spending() {
  const [view, setView] = useState<keyof typeof categories>("Overview");
  const [analyzed, setAnalyzed] = useState(false);
  return <main className="dx dx-spending">
    <aside className="money-nav"><Link href="/">NORTHSTAR</Link><nav>{Object.keys(categories).map(name => <button className={view === name ? "active" : ""} onClick={() => setView(name as keyof typeof categories)} key={name}>{name}</button>)}<span>Subscriptions</span><span>Goals</span></nav><small>Demo account<br />•• 4821</small></aside>
    <section className="money-main"><header><div><p>AUGUST OVERVIEW</p><h1>Good morning, Julian.</h1></div><button className="statement-upload" onClick={() => setAnalyzed(true)}>{analyzed ? "Statement analyzed ✓" : "Import demo statement"}</button></header>
      <section className="money-kpis"><article><span>Available</span><strong>$4,218.60</strong><small>+8.4% this month</small></article><article><span>Recurring</span><strong>$486.20</strong><small>11 subscriptions</small></article><article><span>Save next month</span><strong>$92.00</strong><small>3 opportunities</small></article></section>
      <div className="money-grid"><section className="money-chart"><div><h2>{view} rhythm</h2><span>Last 8 weeks</span></div><div className="money-bars">{categories[view].map((height, index) => <i key={index} style={{height:`${height}%`}} />)}</div></section>
      <section className="money-insights"><h2>{analyzed ? "New findings" : "Smart findings"}</h2><article><span>01</span><div><b>Streaming overlap</b><p>Three services renewed inside the same eight-day window.</p></div></article><article><span>02</span><div><b>Tuesday delivery spike</b><p>Food delivery is 38% higher on late class nights.</p></div></article><article><span>03</span><div><b>$92 monthly opportunity</b><p>Pause two subscriptions and move one bill to annual billing.</p></div></article></section></div>
      <section className="money-transactions"><header><h2>Recent activity</h2><button>Export CSV</button></header>{[["Harris Teeter","Groceries","-$64.18"],["Spotify","Subscription","-$11.99"],["Payroll","Income","+$1,240.00"]].map(row => <div key={row[0]}><b>{row[0]}</b><span>{row[1]}</span><strong>{row[2]}</strong></div>)}</section>
    </section>
  </main>;
}
