"use client";

import Link from "next/link";
import { useState } from "react";

export default function GitHubIssue() {
  const [tab,setTab]=useState<"session.ts"|"middleware.ts">("session.ts");
  const [accepted,setAccepted]=useState(false);
  const [tests,setTests]=useState(12);
  return <main className="dx dx-github"><header className="ide-top"><Link href="/">⌘ Fixline</Link><span>julian / resolve-ai / issue-92</span><b>{accepted?"Patch staged":"Agent online"}</b></header>
    <div className="ide-grid"><aside className="file-tree"><p>EXPLORER</p><b>resolve-ai</b><span>▾ app</span><button onClick={()=>setTab("middleware.ts")}>　middleware.ts</button><span>▾ lib</span><button className={tab==="session.ts"?"active":""} onClick={()=>setTab("session.ts")}>　session.ts</button><span>　security.ts</span><span>▾ tests</span><span>　auth.spec.ts</span></aside>
    <section className="code-editor"><div className="tabs"><button className={tab==="session.ts"?"active":""} onClick={()=>setTab("session.ts")}>session.ts</button><button className={tab==="middleware.ts"?"active":""} onClick={()=>setTab("middleware.ts")}>middleware.ts</button></div>{tab==="session.ts"?<div className="code-lines"><code><i>27</i> export async function rotateSession() {'{'}</code><code><i>28</i>　const current = await readSession();</code><code className="deleted"><i>29</i>- const token = request.cookies.get(name);</code><code className={accepted?"added accepted":"added"}><i>29</i>+ const token = response.cookies.get(name);</code><code className={accepted?"added accepted":"added"}><i>30</i>+ await verifySession(token);</code><code><i>31</i>　return createSession(current.role);</code><code><i>32</i> {'}'}</code></div>:<div className="code-lines"><code><i>11</i> export function middleware(request) {'{'}</code><code><i>12</i>　const response = NextResponse.next();</code><code className="added"><i>13</i>+ response.headers.set(&quot;x-session-rotated&quot;, &quot;1&quot;);</code><code><i>14</i>　return response;</code><code><i>15</i> {'}'}</code></div>}<div className="ide-actions"><button onClick={()=>setAccepted(!accepted)}>{accepted?"Revert patch":"Accept patch"}</button><button onClick={()=>setTests(18)}>Run tests</button><span>{tests}/18 passing</span></div></section>
    <aside className="agent-trace"><header><h1>Issue #92</h1><span>{tests} tests passing</span></header><article><b>01</b><div><h2>Likely root cause</h2><small>lib/session.ts · middleware.ts</small><p>The refresh path rotates the token but the redirect reads the stale request cookie.</p></div></article><article><b>02</b><div><h2>Proposed fix</h2><small>3 files · 18 lines</small><p>Return the rotated cookie on the same response and verify authorization behind the session layer.</p></div></article><article><b>03</b><div><h2>Draft PR checks</h2><small>auth · redirect · expiry</small><p>Add a regression test before opening the draft pull request.</p></div></article><button disabled={tests<18}>{tests<18?"Run all tests first":"Open draft PR"}</button></aside></div>
    <footer className="ide-footer"><span>main*</span><span>TypeScript</span><span>Ln 29, Col 3</span></footer>
  </main>;
}
