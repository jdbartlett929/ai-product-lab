"use client";

import { FormEvent, useMemo, useState } from "react";
import type { Project } from "@/lib/projects";

export type Result = { title: string; meta: string; score: number; note: string };

export const resultSets: Record<string, Result[]> = {
  "world-cup-recap": [
    { title:"Final · Argentina 3–3 France", meta:"120' · Lusail Stadium", score:98, note:"A two-goal lead, a late equalizer, and a composed penalty finish defined an all-time final." },
    { title:"Semifinal · Argentina 3–0 Croatia", meta:"Álvarez 39', 69' · Messi 34'", score:91, note:"The press broke Croatia's midfield rhythm before two direct counterattacks settled the tie." },
    { title:"Quarterfinal · Argentina 2–2 Netherlands", meta:"Won 4–3 on penalties", score:88, note:"A tense recovery after conceding twice, followed by control from the spot." },
  ],
  "apartment-hunter": [
    { title:"The Foundry · NoDa", meta:"$2,040/mo · 2 bed · 11 min commute", score:89, note:"Best overall fit. Strong walkability and natural light; watch the $65 monthly parking fee." },
    { title:"Parkline · Plaza Midwood", meta:"$2,115/mo · 2 bed · 16 min commute", score:84, note:"Great neighborhood match and updated kitchen, but slightly above the target budget." },
    { title:"Rail House · South End", meta:"$1,985/mo · 1 bed + den · 9 min", score:79, note:"Excellent commute and price. The den lacks a window and advertised square footage is unclear." },
  ],
  "spending-analyzer": [
    { title:"Recurring subscriptions", meta:"11 merchants · $486 monthly", score:92, note:"Three overlapping entertainment plans and one unused design tool account for $54 monthly." },
    { title:"Dining pattern", meta:"18 purchases · $312 total", score:78, note:"Weekday lunch spending increased 31%. A two-day meal plan could save about $38 monthly." },
    { title:"Potential savings", meta:"Conservative estimate", score:86, note:"Cancel two inactive subscriptions and move one annual plan to save approximately $92 per month." },
  ],
  "outfit-planner": [
    { title:"Rain-ready work casual", meta:"Oxford shirt · navy trousers · field jacket", score:93, note:"Balanced for 68°F with a light waterproof layer. The field jacket has not been worn in 41 days." },
    { title:"Relaxed monochrome", meta:"Charcoal tee · black denim · overshirt", score:86, note:"Comfortable indoor option with enough layering for the evening temperature drop." },
    { title:"Smart neutral", meta:"Knit polo · stone chinos · loafers", score:81, note:"Best for a meeting-heavy day; swap loafers for weatherproof sneakers if rain increases." },
  ],
  "job-search-agent": [
    { title:"Software Engineering Intern · Red Ventures", meta:"Charlotte · Apply by Aug 21", score:94, note:"Strong match on React, TypeScript, and project delivery. Highlight WebSocket and AWS work." },
    { title:"Technology Analyst Intern · Bank of America", meta:"Charlotte · Apply by Aug 18", score:89, note:"Your Excel add-in and secure session project align well with internal tooling and controls." },
    { title:"Cloud Engineering Co-op · SAS", meta:"Cary · Rolling", score:84, note:"Good AWS and Linux fit. Add one README section explaining monitoring and incident response." },
  ],
  "github-issue-agent": [
    { title:"Likely root cause", meta:"lib/session.ts · middleware.ts", score:92, note:"The refresh path rotates the token but the redirect reads the stale cookie from the incoming request." },
    { title:"Proposed fix", meta:"3 files · 18 line patch", score:88, note:"Return the rotated cookie on the same response and move authorization behind the session data layer." },
    { title:"Draft PR checks", meta:"Auth tests · redirect regression · expiry", score:85, note:"Add a test for refresh followed by a protected navigation before opening the draft pull request." },
  ],
  "personal-mcp-assistant": [
    { title:"Friday project review", meta:"Calendar · Aug 14, 2:00 PM", score:95, note:"Prepare the performance chart, deployment link, and the decision log requested in Monday's notes." },
    { title:"Open preparation items", meta:"Notes · 4 matched blocks", score:88, note:"Rehearse the three-minute demo, verify mobile layout, and bring the latest risk summary." },
    { title:"Suggested focus block", meta:"Calendar · Thursday, 4:30 PM", score:82, note:"You have a 60-minute opening after class that is suitable for the final walkthrough." },
  ],
  "interview-coach": [
    { title:"Answer structure", meta:"STAR coverage · 76/100", score:76, note:"The situation and action were clear. Add one measurable result and explain your personal contribution sooner." },
    { title:"Communication", meta:"Pace · 142 words/min", score:82, note:"Strong pacing and low filler-word use. Pause briefly before the technical tradeoff." },
    { title:"Follow-up question", meta:"Behavioral depth", score:90, note:"What alternative approach did you consider, and why did you decide against it?" },
  ],
  "secondhand-search": [
    { title:"Wilson leather racing jacket", meta:"Depop · $68 · Very good", score:94, note:"Closest silhouette and paneling. Seller measurements match a standard medium." },
    { title:"Vintage café moto jacket", meta:"eBay · $84 · Used", score:88, note:"Similar collar and color, with more visible wear around the cuffs." },
    { title:"Brown varsity leather coat", meta:"Poshmark · $59 · Good", score:81, note:"Best value, although the ribbed hem changes the overall shape." },
  ],
  "travel-planner": [
    { title:"Day 1 · Baixa to Alfama", meta:"4 stops · $84 planned", score:95, note:"Start at Praça do Comércio, walk the riverfront, then take the late-afternoon tram toward Miradouro da Graça." },
    { title:"Day 2 · Belém + LX Factory", meta:"5 stops · $112 planned", score:91, note:"Reserve the monastery first, group the waterfront stops, and finish with dinner near Alcântara." },
    { title:"Budget health", meta:"$1,214 of $1,400 allocated", score:87, note:"Leaves a $186 buffer for transit changes, a nicer dinner, or weather-driven substitutions." },
  ],
  "study-spot-finder": [
    { title:"F.D. Bluford Library · Level 3", meta:"Quiet · Wi-Fi 4.8 · 34% busy", score:96, note:"Best focus match with reliable outlets along the north wall and open seating until 10 PM." },
    { title:"General Classroom Building · Atrium", meta:"Moderate · Wi-Fi 4.6 · 51% busy", score:84, note:"Good for group work; ambient conversation makes it less suitable for deep reading." },
    { title:"Student Center · East Lounge", meta:"Social · Wi-Fi 4.4 · 62% busy", score:73, note:"Plenty of outlets and food nearby, but expect a noticeable crowd after 6 PM." },
  ],
  "habit-garden": [
    { title:"Monstera gained a new leaf", meta:"Reading streak · Day 12", score:96, note:"Today’s completion added 18 growth points and kept your strongest streak alive." },
    { title:"Lavender unlocked", meta:"7-day consistency reward", score:88, note:"Plant it in an open plot or save it for the next garden layout." },
    { title:"Tomorrow's focus", meta:"2 habits due", score:82, note:"Reading and a ten-minute walk will maintain every active streak." },
  ],
  "concert-finder": [
    { title:"Dreamville Summer Stage", meta:"Raleigh · Aug 22 · from $54", score:93, note:"Matches three followed artists and has the shortest drive among this week's recommendations." },
    { title:"R&B Nights Live", meta:"Charlotte · Aug 29 · from $42", score:87, note:"Strong genre fit with reserved seating and a calendar-friendly Friday start." },
    { title:"Carolina Sound Festival", meta:"Durham · Sep 6 · from $79", score:82, note:"Broadest lineup; the later end time may require an overnight plan." },
  ],
  "coffee-finder": [
    { title:"Night Swim Coffee", meta:"9 min · quiet · 18 outlets", score:94, note:"Best work setup with long tables, strong Wi-Fi, and low afternoon crowd levels." },
    { title:"The Hobbyist", meta:"12 min · moderate · 12 outlets", score:86, note:"Comfortable seating and excellent coffee; music is louder after 4 PM." },
    { title:"Not Just Coffee", meta:"14 min · social · 9 outlets", score:78, note:"Bright space and reliable Wi-Fi, but seating fills quickly during lunch." },
  ],
  "trail-explorer": [
    { title:"Crowders Mountain Loop", meta:"5.4 mi · Moderate · 1,106 ft", score:94, note:"Clear conditions until 4 PM. Start before noon to avoid the busiest overlook window." },
    { title:"Lake Norman Lakeshore", meta:"5.1 mi · Easy · 423 ft", score:87, note:"Best low-elevation option with shaded sections and a low chance of rain." },
    { title:"Hanging Rock Trail", meta:"4.2 mi · Moderate · 974 ft", score:83, note:"Excellent views; recent reviews mention muddy steps near the upper switchback." },
  ],
};

function ExperienceVisual({ slug }: { slug: string }) {
  switch (slug) {
    case "world-cup-recap": return <div className="experience-visual broadcast-board"><div className="score"><span>ARG</span><strong>3 — 3</strong><span>FRA</span></div><div className="match-clock">FINAL · 120:00</div><div className="pitch"><i/><i/><b/><em>23&apos;</em><em>80&apos;</em><em>108&apos;</em></div></div>;
    case "apartment-hunter": return <div className="experience-visual apartment-map"><div className="map-grid"/><span className="pin p1">$2,040</span><span className="pin p2">$1,985</span><span className="pin p3">$2,115</span><div className="map-route">WORK · 11 MIN</div></div>;
    case "spending-analyzer": return <div className="experience-visual finance-chart"><div className="money-head"><span>MONTHLY CASH FLOW</span><strong>$4,218.60</strong><em>+8.4%</em></div><div className="bars">{[42,67,48,82,58,74,91,63].map((height,index)=><i key={index} style={{height:`${height}%`}}/>)}</div><div className="chart-legend"><span>Income</span><span>Essential</span><span>Flexible</span></div></div>;
    case "outfit-planner": return <div className="experience-visual lookbook"><div className="look-card look-one"><span>01</span><i/><strong>FIELD JACKET</strong></div><div className="look-card look-two"><span>02</span><i/><strong>NAVY TROUSER</strong></div><div className="look-card look-three"><span>03</span><i/><strong>OXFORD SHIRT</strong></div><b>68° / RAIN</b></div>;
    case "job-search-agent": return <div className="experience-visual job-board"><div><span>DISCOVERED</span><article>Software Engineer<b>94%</b></article><article>Cloud Co-op<b>84%</b></article></div><div><span>SHORTLISTED</span><article>Tech Analyst<b>89%</b></article></div><div><span>APPLY NEXT</span><article>Red Ventures<em>AUG 21</em></article></div></div>;
    case "github-issue-agent": return <div className="experience-visual code-window"><div className="terminal-top"><i/><i/><i/><span>session.ts — proposed fix</span></div><code><span>@@ rotateSession()</span>{"\n"}<del>- const token = request.cookies.get(...)</del>{"\n"}<ins>+ const token = response.cookies.get(...)</ins>{"\n"}<ins>+ await verifySession(token)</ins>{"\n"}<small>✓ 12 tests passing</small></code></div>;
    case "personal-mcp-assistant": return <div className="experience-visual mcp-graph"><div className="mcp-center">Assistant</div><div className="mcp-node calendar">Calendar<small>3 events</small></div><div className="mcp-node notes">Notes<small>6 matches</small></div><div className="mcp-node tasks">Tasks<small>4 open</small></div><i/><i/><i/></div>;
    case "interview-coach": return <div className="experience-visual voice-stage"><div className="mic">●</div><div className="waveform">{[20,45,68,32,78,54,90,44,66,28,74,48,84,36,58].map((height,index)=><i key={index} style={{height}}/>)}</div><strong>04:32</strong><span>LISTENING · LIVE COACH</span></div>;
    case "secondhand-search": return <div className="experience-visual resale-grid"><div className="search-image"><span>REFERENCE</span><i/></div><div className="similar-items"><article><i/><b>94%</b><span>$68</span></article><article><i/><b>88%</b><span>$84</span></article><article><i/><b>81%</b><span>$59</span></article></div></div>;
    case "travel-planner": return <div className="experience-visual travel-route"><div className="postcard"><span>LISBOA</span><strong>38.7223° N</strong><i/></div><div className="route-line"><b>01</b><i/><b>02</b><i/><b>03</b><i/><b>04</b></div><p>BAIXA → ALFAMA → BELÉM → SINTRA</p></div>;
    case "study-spot-finder": return <div className="experience-visual study-plan"><div className="floor-grid">{Array.from({length:20},(_,index)=><i className={index===6||index===13?"busy":""} key={index}/>)}</div><div className="study-key"><span><i/>AVAILABLE</span><span><i/>BUSY</span><b>34% occupied</b></div></div>;
    case "habit-garden": return <div className="experience-visual garden"><div className="sun"/><div className="plot">{["🌱","🌿","🌻","🌵","🌷","🪴"].map((plant,index)=><span key={index}>{plant}</span>)}</div><div className="garden-streak">DAY <strong>12</strong><span>STREAK GROWING</span></div></div>;
    case "concert-finder": return <div className="experience-visual concert-poster"><span>LIVE / 08.22</span><h3>DREAMVILLE<br/>SUMMER<br/><em>STAGE</em></h3><div><b>RALEIGH, NC</b><b>8PM — LATE</b></div></div>;
    case "coffee-finder": return <div className="experience-visual cafe-guide"><div className="cup"><i/></div><div className="cafe-info"><span>BEST WORK MATCH</span><h3>Night Swim<br/>Coffee</h3><div><b>Wi-Fi 4.9</b><b>18 outlets</b><b>Quiet</b></div></div></div>;
    case "trail-explorer": return <div className="experience-visual elevation"><div className="weather"><span>72°F</span><b>CLEAR</b></div><svg viewBox="0 0 600 180" preserveAspectRatio="none" aria-label="Trail elevation profile"><path d="M0 165 C80 150 95 100 155 128 S240 120 290 70 S380 115 430 55 S530 45 600 18 L600 180 L0 180Z"/><polyline points="0,165 72,150 155,128 232,120 290,70 375,112 430,55 520,42 600,18"/></svg><div><span>0 MI</span><strong>2,100 FT GAIN</strong><span>5.4 MI</span></div></div>;
    default: return null;
  }
}

export default function LabDemo({ project }: { project: Project }) {
  const [query, setQuery] = useState(project.prompt);
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const activeResults = useMemo(() => results.length ? results : resultSets[project.slug], [project.slug, results]);

  function run(event: FormEvent) {
    event.preventDefault();
    if (query.trim().length < 3 || loading) return;
    setLoading(true);
    window.setTimeout(() => {
      setResults(resultSets[project.slug]);
      setHistory((current) => [query.trim(), ...current.filter((item) => item !== query.trim())].slice(0, 3));
      setLoading(false);
    }, 720);
  }

  function toggleSaved(title: string) {
    setSaved((current) => current.includes(title) ? current.filter((item) => item !== title) : [...current, title]);
  }

  return (
    <div className={`experience-shell experience-${project.slug}`}>
      <ExperienceVisual slug={project.slug} />
      <div className="demo-grid">
      <section className="control-panel panel">
        <div className="panel-label"><span className="live-dot" /> INTERACTIVE DEMO</div>
        <h2>Set your signal</h2>
        <p>Enter a preference or scenario. This portfolio build runs against curated demo records so it works without paid keys.</p>
        <form onSubmit={run}>
          <label htmlFor="query">Your request</label>
          <textarea id="query" value={query} maxLength={180} onChange={(event) => setQuery(event.target.value)} />
          <div className="form-meta"><span>{query.length}/180</span><span>Demo data · private</span></div>
          <button disabled={query.trim().length < 3 || loading}>{loading ? "Analyzing…" : project.action}<span>↗</span></button>
        </form>
        <div className="adapter-note"><span>⌁</span><div><strong>Integration-ready adapter</strong><p>Swap the curated adapter for the listed APIs through one server boundary.</p></div></div>
        {history.length > 0 && <div className="history"><small>RECENT RUNS</small>{history.map((item) => <button key={item} onClick={() => setQuery(item)}>{item}</button>)}</div>}
      </section>

      <section className="results-panel panel" aria-live="polite">
        <div className="result-head"><div><span>RANKED OUTPUT</span><h2>{loading ? "Building your result…" : "Recommendations"}</h2></div><strong>{activeResults.length} MATCHES</strong></div>
        <div className={loading ? "result-list loading" : "result-list"}>
          {activeResults.map((result, index) => <article key={result.title}>
            <div className="rank">0{index + 1}</div>
            <div className="result-copy"><div><h3>{result.title}</h3><button onClick={() => toggleSaved(result.title)} aria-label={`${saved.includes(result.title) ? "Remove" : "Save"} ${result.title}`}>{saved.includes(result.title) ? "★" : "☆"}</button></div><span>{result.meta}</span><p>{result.note}</p><div className="score-line"><i style={{ width: `${result.score}%`, background: project.accent }} /><b>{result.score} fit</b></div></div>
          </article>)}
        </div>
      </section>
      </div>
    </div>
  );
}
