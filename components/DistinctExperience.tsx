"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import type { Project } from "@/lib/projects";
import { resultSets } from "./LabDemo";

type Props = { project: Project; next: Project };

export default function DistinctExperience({ project, next }: Props) {
  const [query, setQuery] = useState(project.prompt);
  const [loading, setLoading] = useState(false);
  const [hasRun, setHasRun] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const results = resultSets[project.slug];

  function run(event: FormEvent) {
    event.preventDefault();
    if (query.trim().length < 3 || loading) return;
    setLoading(true);
    window.setTimeout(() => { setLoading(false); setHasRun(true); }, 650);
  }

  function toggle(title: string) {
    setSaved((current) => current.includes(title) ? current.filter((item) => item !== title) : [...current, title]);
  }

  const input = (className: string, label: string, button: string) => <form className={className} onSubmit={run}>
    <label htmlFor={`${project.slug}-query`}>{label}</label>
    <input id={`${project.slug}-query`} value={query} maxLength={180} onChange={(event) => setQuery(event.target.value)} />
    <button disabled={query.trim().length < 3 || loading}>{loading ? "Working..." : button}</button>
  </form>;

  const endLink = <Link className="dx-next" href={`/projects/${next.slug}`}>Next: {next.name} <span>+</span></Link>;

  switch (project.slug) {
    case "world-cup-recap": return <main className="dx dx-cup">
      <aside className="cup-rail"><Link href="/">SW</Link><span>FIFA 2022</span><i /><Link href="/#work">Index</Link></aside>
      <section className="cup-stage">
        <header><p>TOURNAMENT INTELLIGENCE</p><div><b>ARG</b><span>FINAL</span><b>FRA</b></div><h1>THE ROAD<br />TO GLORY.</h1>{input("cup-search", "TEAM OR PLAYER", "Build recap")}</header>
        <div className="cup-score"><div><strong>3</strong><span>ARGENTINA</span></div><em>3</em><div><strong>3</strong><span>FRANCE</span></div><small>ARGENTINA WIN 4-2 ON PENALTIES</small></div>
        <section className="cup-timeline"><div className="cup-line" />{results.map((result, index) => <article key={result.title}><time>{["18 DEC", "13 DEC", "09 DEC"][index]}</time><span>{index + 1}</span><div><h2>{result.title}</h2><p>{result.note}</p></div><b>{result.score}</b></article>)}</section>
        <footer><span>{hasRun ? `Recap rebuilt for ${query}` : "Curated tournament demo"}</span>{endLink}</footer>
      </section>
    </main>;

    case "apartment-hunter": return <main className="dx dx-apartment">
      <nav className="apt-nav"><Link href="/">Keyspace</Link><div><span>Charlotte, NC</span><button>Saved {saved.length}</button></div></nav>
      {input("apt-search", "WHERE DO YOU WANT TO LIVE?", "Search homes")}
      <section className="apt-workspace"><div className="apt-map"><div className="apt-streets" /><span className="apt-pin a">$2,040</span><span className="apt-pin b">$1,985</span><span className="apt-pin c">$2,115</span><div className="apt-map-key"><b>24</b><span>homes match</span></div></div>
      <aside className="apt-list"><header><p>AI ranked for you</p><h1>Homes that fit<br />your real life.</h1></header>{results.map((result, index) => <article key={result.title}><div className={`apt-photo apt-photo-${index}`}><span>{result.score}% MATCH</span></div><div><h2>{result.title}</h2><b>{result.meta}</b><p>{result.note}</p><button onClick={() => toggle(result.title)}>{saved.includes(result.title) ? "Saved" : "Save home"}</button></div></article>)}{endLink}</aside></section>
    </main>;

    case "spending-analyzer": return <main className="dx dx-spending">
      <aside className="money-nav"><Link href="/">NORTHSTAR</Link><nav><b>Overview</b><span>Transactions</span><span>Subscriptions</span><span>Goals</span></nav><small>Demo account<br />•• 4821</small></aside>
      <section className="money-main"><header><div><p>AUGUST OVERVIEW</p><h1>Good morning, Julian.</h1></div>{input("money-upload", "TRANSACTION SOURCE", "Analyze")}</header>
      <section className="money-kpis"><article><span>Available</span><strong>$4,218.60</strong><small>+8.4% this month</small></article><article><span>Recurring</span><strong>$486.20</strong><small>11 subscriptions</small></article><article><span>Save next month</span><strong>$92.00</strong><small>3 opportunities</small></article></section>
      <div className="money-grid"><section className="money-chart"><div><h2>Spending rhythm</h2><span>Last 8 weeks</span></div><div className="money-bars">{[38,62,45,79,53,70,88,59].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div></section><section className="money-insights"><h2>Smart findings</h2>{results.map((result) => <article key={result.title}><span>{result.score}</span><div><b>{result.title}</b><p>{result.note}</p></div></article>)}</section></div>
      <footer><span>Private demo analysis. No bank connection.</span>{endLink}</footer></section>
    </main>;

    case "outfit-planner": return <main className="dx dx-outfit">
      <header className="fashion-mast"><Link href="/">FORM / 04</Link><p>DIGITAL WARDROBE</p><span>68° / LIGHT RAIN</span></header>
      <section className="fashion-hero"><div className="fashion-title"><small>OUTFIT OF THE DAY</small><h1>RAIN,<br /><i>refined.</i></h1><p>{project.description}</p>{input("fashion-prompt", "DRESS CODE + WEATHER", "Style me")}</div><div className="fashion-model"><i /><span>LOOK 01</span></div><aside><b>03 PIECES</b><p>Oxford shirt<br />Navy trouser<br />Field jacket</p><em>93% MATCH</em></aside></section>
      <section className="fashion-looks"><header><h2>Three ways to wear it.</h2><span>Curated from 42 items</span></header><div>{results.map((result, index) => <article key={result.title}><div className={`garment garment-${index}`} /><span>0{index + 1}</span><h3>{result.title}</h3><p>{result.note}</p><button onClick={() => toggle(result.title)}>{saved.includes(result.title) ? "In lookbook" : "Add to lookbook"}</button></article>)}</div></section>
      <footer>{endLink}<span>FORM wardrobe study</span></footer>
    </main>;

    case "job-search-agent": return <main className="dx dx-jobs">
      <aside className="jobs-sidebar"><Link href="/">ORBIT</Link><button>+ New search</button><nav><b>Pipeline <i>8</i></b><span>Discovered <i>31</i></span><span>Shortlist <i>8</i></span><span>Applied <i>3</i></span><span>Interviews <i>2</i></span></nav><div>JB<strong>Julian Bartlett</strong><small>Candidate profile</small></div></aside>
      <section className="jobs-main"><header><div><p>JOB SEARCH AGENT</p><h1>Your next move,<br />organized.</h1></div>{input("jobs-command", "SEARCH BRIEF", "Run agent")}</header>
      <div className="jobs-status"><span><i />Agent scanned 31 roles</span><span>{hasRun ? `Updated for: ${query}` : "Resume signals loaded"}</span></div>
      <section className="jobs-board"><div><h2>Strong matches <b>3</b></h2>{results.map((result) => <article key={result.title}><span>{result.score}% FIT</span><h3>{result.title}</h3><small>{result.meta}</small><p>{result.note}</p><button onClick={() => toggle(result.title)}>{saved.includes(result.title) ? "Shortlisted" : "Shortlist"}</button></article>)}</div><aside><h2>This week</h2><div className="jobs-calendar"><b>MON</b><span>Resume review</span><b>WED</b><span>Red Ventures due</span><b>FRI</b><span>Follow-up block</span></div><h2>Agent trace</h2><code>resume.read<br />roles.search<br />fit.rank<br />deadline.track</code></aside></section>{endLink}</section>
    </main>;

    case "github-issue-agent": return <main className="dx dx-github">
      <header className="ide-top"><Link href="/">⌘ Fixline</Link><span>julian / resolve-ai / issue-92</span><b>Agent online</b></header>
      <div className="ide-grid"><aside className="file-tree"><p>EXPLORER</p><b>resolve-ai</b><span>▾ app</span><span>　middleware.ts</span><span>▾ lib</span><strong>　session.ts</strong><span>　security.ts</span><span>▾ tests</span><span>　auth.spec.ts</span></aside>
      <section className="code-editor"><div className="tabs"><b>session.ts</b><span>middleware.ts</span></div><div className="code-lines"><code><i>27</i> export async function rotateSession() {'{'}</code><code><i>28</i>　const current = await readSession();</code><code className="deleted"><i>29</i>- const token = request.cookies.get(name);</code><code className="added"><i>29</i>+ const token = response.cookies.get(name);</code><code className="added"><i>30</i>+ await verifySession(token);</code><code><i>31</i>　return createSession(current.role);</code><code><i>32</i> {'}'}</code></div>{input("ide-command", "AGENT COMMAND", "Investigate")}</section>
      <aside className="agent-trace"><header><h1>Issue Agent</h1><span>12 tests passing</span></header>{results.map((result, index) => <article key={result.title}><b>0{index + 1}</b><div><h2>{result.title}</h2><small>{result.meta}</small><p>{result.note}</p></div></article>)}<button onClick={() => setHasRun(true)}>{hasRun ? "Draft prepared" : "Prepare draft PR"}</button></aside></div>
      <footer className="ide-footer"><span>main*</span><span>TypeScript</span>{endLink}</footer>
    </main>;

    case "personal-mcp-assistant": return <main className="dx dx-mcp">
      <nav className="mcp-nav"><Link href="/">Threadline</Link><button>New conversation</button><span>3 tools connected</span></nav>
      <section className="mcp-layout"><aside><p>TODAY</p><b>Project review prep</b><span>Weekly priorities</span><span>Calendar questions</span><p>CONNECTED</p><div><i /> Calendar</div><div><i /> Notes</div><div><i /> Tasks</div></aside>
      <section className="mcp-chat"><header><span>Assistant / cross-context</span><button>•••</button></header><div className="messages"><article className="user-message">{query}</article><article className="assistant-message"><span>Threadline</span><p>You have a project review Friday at 2:00 PM. Prepare the performance chart, deployment link, and decision log from Monday&apos;s notes.</p><div className="source-chips"><b>Calendar · 1 event</b><b>Notes · 4 blocks</b></div></article>{hasRun && <article className="assistant-message fresh"><span>Threadline</span><p>I refreshed the answer using the latest connected demo context.</p></article>}</div>{input("mcp-compose", "MESSAGE", "Ask")}</section>
      <aside className="mcp-context"><h2>Context map</h2><div className="tool-orbit"><b>AI</b><span>CAL</span><span>NOTE</span><span>TASK</span></div><h2>Sources used</h2>{results.map((result) => <article key={result.title}><b>{result.score}%</b><span>{result.title}</span></article>)}</aside></section>
      <footer>{endLink}<span>No personal accounts connected</span></footer>
    </main>;

    case "interview-coach": return <main className="dx dx-interview">
      <nav className="coach-nav"><Link href="/">ECHO</Link><span>Behavioral practice</span><button>End session</button></nav>
      <section className="coach-stage"><div className="coach-question"><small>QUESTION 03 OF 06</small><h1>Tell me about a difficult<br />technical problem you solved.</h1></div><div className="coach-orb"><i /><i /><b>{loading ? "..." : "04:32"}</b><span>LISTENING</span></div><div className="coach-wave">{[24,48,78,39,91,57,72,32,84,51,67,29,76,44,63,36,87,54].map((height, index) => <i key={index} style={{ height }} />)}</div>{input("coach-answer", "YOUR ANSWER", "Analyze answer")}</section>
      <section className="coach-feedback"><header><h2>Live coaching notes</h2><span>{hasRun ? "Analysis refreshed" : "Session in progress"}</span></header>{results.map((result) => <article key={result.title}><div><strong>{result.score}</strong><span>/100</span></div><h3>{result.title}</h3><p>{result.note}</p></article>)}</section>
      <footer><span>Voice simulation · no microphone required</span>{endLink}</footer>
    </main>;

    case "secondhand-search": return <main className="dx dx-resale">
      <nav className="resale-nav"><Link href="/">FOUND / AGAIN</Link><div>Women　Men　Designers　Saved ({saved.length})</div></nav>
      <header className="resale-head"><div><p>VISUAL RESALE SEARCH</p><h1>Find the one<br />you missed.</h1></div>{input("resale-search", "DESCRIBE OR PASTE A PRODUCT", "Find similar")}</header>
      <section className="resale-body"><aside className="reference-card"><span>YOUR REFERENCE</span><div className="jacket reference-jacket" /><h2>Vintage brown racing jacket</h2><small>Image concept · medium</small></aside><section className="resale-market"><header><span>128 visual matches</span><button>Sort: similarity</button></header><div>{results.map((result, index) => <article key={result.title}><div className={`jacket jacket-${index}`}><b>{result.score}%</b></div><h2>{result.title}</h2><span>{result.meta}</span><button onClick={() => toggle(result.title)}>{saved.includes(result.title) ? "♥ Saved" : "♡ Save"}</button></article>)}</div></section></section>
      <footer>{endLink}<span>Curated marketplace demonstration</span></footer>
    </main>;

    case "travel-planner": return <main className="dx dx-travel">
      <header className="travel-cover"><nav><Link href="/">WAYFARE</Link><span>Saved trips　About</span></nav><div><p>04 DAYS / PORTUGAL</p><h1>LIS<br />BOA</h1><span>38.7223° N, 9.1393° W</span></div><aside><b>$1,400</b><span>TRIP BUDGET</span><b>12</b><span>PLANNED STOPS</span></aside></header>
      <section className="travel-plan"><div className="travel-intro"><p>YOUR TRIP, COMPOSED</p><h2>Four days between<br />light and tile.</h2>{input("travel-search", "DESTINATION · DAYS · BUDGET", "Rebuild trip")}</div><div className="travel-days">{results.map((result, index) => <article key={result.title}><time>DAY 0{index + 1}</time><div className={`travel-photo travel-photo-${index}`} /><h3>{result.title}</h3><small>{result.meta}</small><p>{result.note}</p></article>)}<article className="travel-budget"><time>BUDGET</time><strong>$1,214</strong><span>allocated</span><i /><p>$186 held as a flexible trip buffer.</p></article></div></section>
      <footer><span>WAYFARE trip journal</span>{endLink}</footer>
    </main>;

    case "study-spot-finder": return <main className="dx dx-study">
      <div className="campus-map"><div className="campus-roads" /><span className="campus-building lib">LIBRARY</span><span className="campus-building gcb">GCB</span><span className="campus-building sc">STUDENT<br />CENTER</span><i className="you-are-here">YOU</i></div>
      <nav className="study-nav"><Link href="/">SPOT / NCAT</Link><span>Campus is 34% busy</span></nav>
      {input("study-search", "WHAT KIND OF SPACE?", "Find my spot")}
      <section className="study-drawer"><header><p>BEST RIGHT NOW</p><h1>Room to focus.</h1><span>Ranked by Wi-Fi, noise, outlets, and live crowd estimates.</span></header><div>{results.map((result, index) => <article key={result.title}><span className={`occupancy occupancy-${index}`}><i /></span><div><h2>{result.title}</h2><b>{result.meta}</b><p>{result.note}</p></div><strong>{result.score}</strong></article>)}</div>{endLink}</section>
    </main>;

    case "habit-garden": return <main className="dx dx-garden">
      <header className="garden-top"><Link href="/">little plot</Link><div><span>Day 12 streak</span><b>1,480 XP</b><button>Settings</button></div></header>
      <section className="garden-world"><div className="garden-sky"><i className="garden-sun" /><span className="cloud one" /><span className="cloud two" /></div><div className="garden-ground"><div className="plant-bed">{["seed","sprout","flower","cactus","herb","tree"].map((plant, index) => <i className={`plant ${plant}`} key={plant}><b>{index < 4 ? "✓" : "+"}</b></i>)}</div></div><div className="garden-level"><span>GARDEN LEVEL 07</span><i><b style={{ width: hasRun ? "84%" : "72%" }} /></i></div></section>
      <aside className="garden-quests"><p>TODAY&apos;S QUESTS</p><h1>Small things<br />grow here.</h1>{input("garden-input", "NEW HABIT", "Complete habit")}<div>{results.map((result, index) => <article key={result.title}><button onClick={() => toggle(result.title)}>{saved.includes(result.title) ? "✓" : "○"}</button><div><h2>{result.title}</h2><p>{result.note}</p></div><span>+{18 - index * 3} XP</span></article>)}</div>{endLink}</aside>
    </main>;

    case "concert-finder": return <main className="dx dx-concert">
      <nav className="concert-nav"><Link href="/">LOUDER</Link><span>Raleigh · 50 miles</span><button>My nights {saved.length}</button></nav>
      <header className="concert-hero"><p>FRI / AUG 22 / 8PM</p><h1>DREAMVILLE<br /><i>SUMMER</i> STAGE</h1><div><span>RALEIGH, NC</span><span>FROM $54</span><b>13 ARTISTS</b></div></header>
      <section className="concert-discover"><header><div><p>UP NEXT</p><h2>Make some noise.</h2></div>{input("concert-search", "ARTIST, GENRE, OR CITY", "Find shows")}</header><div className="concert-cards">{results.map((result, index) => <article className={`concert-card concert-card-${index}`} key={result.title}><span>0{index + 1}</span><div><small>{result.meta}</small><h3>{result.title}</h3><p>{result.note}</p></div><button onClick={() => toggle(result.title)}>{saved.includes(result.title) ? "In calendar" : "Save date"}</button></article>)}</div></section>
      <footer>{endLink}<span>LOUDER live discovery</span></footer>
    </main>;

    case "coffee-finder": return <main className="dx dx-coffee">
      <header className="coffee-head"><Link href="/">THE WORK CUP</Link><span>CHARLOTTE FIELD GUIDE / 2026</span><button>Issue No. 08</button></header>
      <section className="coffee-feature"><div className="coffee-art"><div className="coffee-cup"><i /></div><span>BEST WORK MATCH</span></div><div className="coffee-copy"><p>09 MINUTES AWAY</p><h1>Night Swim<br /><i>Coffee.</i></h1><blockquote>“Long tables, quiet afternoons, and enough outlets to stay awhile.”</blockquote>{input("coffee-search", "YOUR IDEAL WORK CAFE", "Search guide")}<div className="coffee-facts"><span>WI-FI <b>4.9</b></span><span>OUTLETS <b>18</b></span><span>NOISE <b>LOW</b></span></div></div></section>
      <section className="coffee-ledger"><h2>Also worth a table</h2>{results.map((result, index) => <article key={result.title}><b>{String(index + 1).padStart(2, "0")}</b><h3>{result.title}</h3><span>{result.meta}</span><p>{result.note}</p><strong>{result.score}</strong></article>)}</section>
      <footer><span>Independent café field notes</span>{endLink}</footer>
    </main>;

    case "trail-explorer": return <main className="dx dx-trail">
      <header className="trail-landscape"><nav><Link href="/">RIDGELINE</Link><span>NC TRAIL CONDITIONS</span><button>Saved hikes</button></nav><div className="mountain mountain-back" /><div className="mountain mountain-front" /><div className="trail-weather"><span>72°F</span><b>CLEAR UNTIL 4PM</b></div><div className="trail-title"><p>TRAIL 014 / CROWDERS</p><h1>Find your<br />way up.</h1>{input("trail-search", "DISTANCE · DIFFICULTY · WEATHER", "Explore")}</div></header>
      <section className="trail-profile"><div><span>0 MI</span><svg viewBox="0 0 700 130" preserveAspectRatio="none"><polyline points="0,115 75,102 150,78 220,93 300,42 370,70 450,25 540,48 620,18 700,8" /></svg><span>5.4 MI</span></div><aside><b>2,100 FT</b><span>ELEVATION GAIN</span><b>2H 48M</b><span>EST. TIME</span></aside></section>
      <section className="trail-list"><header><p>MATCHED TO YOUR PACE</p><h2>Three ways outside.</h2></header><div>{results.map((result, index) => <article key={result.title}><div className={`trail-thumb trail-thumb-${index}`}><span>{result.score}</span></div><h3>{result.title}</h3><b>{result.meta}</b><p>{result.note}</p></article>)}</div>{endLink}</section>
      <footer><span>RIDGELINE trail explorer</span><span>Weather is demonstration data</span></footer>
    </main>;

    default: return <main />;
  }
}
