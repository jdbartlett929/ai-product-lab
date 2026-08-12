"use client";

import Link from "next/link";
import { useState } from "react";

const questions=["Tell me about a difficult technical problem you solved.","How did you decide what to prioritize first?","What would you change if you solved it again?"];

export default function Interview(){
  const [running,setRunning]=useState(false);const [question,setQuestion]=useState(0);const [feedback,setFeedback]=useState(false);
  return <main className="dx dx-interview"><nav className="coach-nav"><Link href="/">ECHO</Link><span>Behavioral practice / Software Engineering</span><button onClick={()=>{setRunning(false);setFeedback(true)}}>{running?"End session":"Review session"}</button></nav>
    <section className="coach-stage"><div className="coach-question"><small>QUESTION 0{question+1} OF 03</small><h1>{questions[question]}</h1></div><button className={`coach-orb ${running?"recording":""}`} onClick={()=>setRunning(!running)}><i /><i /><b>{running?"REC":"04:32"}</b><span>{running?"LISTENING":"START ANSWER"}</span></button><div className="coach-wave">{[24,48,78,39,91,57,72,32,84,51,67,29,76,44,63,36,87,54].map((height,index)=><i key={index} style={{height:running?height:8}} />)}</div><div className="coach-controls"><button disabled={question===0} onClick={()=>setQuestion(q=>q-1)}>Previous</button><button onClick={()=>{setQuestion(q=>Math.min(2,q+1));setRunning(false)}}>{question===2?"Finish round":"Next question"}</button></div></section>
    <section className={`coach-feedback ${feedback?"revealed":""}`}><header><h2>{feedback?"Session scorecard":"Live coaching notes"}</h2><span>{feedback?"READY TO REVIEW":"HIDDEN UNTIL SESSION ENDS"}</span></header>{[[82,"Clarity","Your answer establishes the system constraint quickly."],[76,"Structure","Name the action before expanding on implementation."],[89,"Evidence","The deployment result makes the outcome believable."]].map(item=><article key={item[1]}><div><strong>{feedback?item[0]:"—"}</strong><span>/100</span></div><h3>{item[1]}</h3><p>{feedback?item[2]:"Complete the practice round to unlock detailed feedback."}</p></article>)}</section>
    <footer><span>Voice interface simulation · microphone not required</span></footer></main>;
}
