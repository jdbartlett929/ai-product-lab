"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

type Message={role:"user"|"assistant";text:string};

export default function MCPAssistant(){
  const [messages,setMessages]=useState<Message[]>([{role:"user",text:"What should I prepare before Friday's project review?"},{role:"assistant",text:"You have a project review Friday at 2:00 PM. Bring the performance chart, deployment link, and Monday's decision log."}]);
  const [draft,setDraft]=useState("");
  const [tools,setTools]=useState({Calendar:true,Notes:true,Tasks:true});
  function send(event:FormEvent){event.preventDefault();if(!draft.trim())return;const text=draft;setDraft("");setMessages(items=>[...items,{role:"user",text},{role:"assistant",text:`I checked ${Object.entries(tools).filter(([,on])=>on).map(([name])=>name).join(", ")}. Your next open preparation block is Thursday at 4:30 PM.`}]);}
  return <main className="dx dx-mcp"><nav className="mcp-nav"><Link href="/">Threadline</Link><button onClick={()=>setMessages([])}>New conversation</button><span>{Object.values(tools).filter(Boolean).length} tools connected</span></nav>
    <section className="mcp-layout"><aside><p>CONVERSATIONS</p><b>Project review prep</b><span>Weekly priorities</span><span>Calendar questions</span><p>CONNECTED</p>{Object.entries(tools).map(([name,on])=><button onClick={()=>setTools(current=>({...current,[name]:!on}))} className={on?"connected":""} key={name}><i />{name}<b>{on?"ON":"OFF"}</b></button>)}</aside>
      <section className="mcp-chat"><header><span>Assistant / cross-context</span><button>•••</button></header><div className="messages">{messages.length===0?<div className="empty-thread"><b>Start with your context.</b><span>Ask about your calendar, notes, or tasks.</span></div>:messages.map((message,index)=><article className={message.role==="user"?"user-message":"assistant-message"} key={index}>{message.role==="assistant"&&<span>Threadline</span>}<p>{message.text}</p>{message.role==="assistant"&&<div className="source-chips"><b>Calendar · 1 event</b><b>Notes · 4 blocks</b></div>}</article>)}</div><form className="mcp-compose" onSubmit={send}><label htmlFor="mcp-message">Message</label><input id="mcp-message" value={draft} onChange={event=>setDraft(event.target.value)} placeholder="Ask across your tools…"/><button>Ask</button></form></section>
      <aside className="mcp-context"><h2>Context map</h2><div className="tool-orbit"><b>AI</b><span>CAL</span><span>NOTE</span><span>TASK</span></div><h2>Permission ledger</h2><article><span>Calendar</span><b>read only</b></article><article><span>Notes</span><b>read only</b></article><article><span>Tasks</span><b>read/write</b></article></aside>
    </section><footer><span>Local demonstration context · no personal accounts connected</span></footer>
  </main>;
}
