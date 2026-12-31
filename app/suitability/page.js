"use client";
import {useState} from "react";
import Link from "next/link";
const groups=[
{title:"Areas we can explore together",items:["Emotional stress and recurring reactions","Past experiences and protective patterns","Relationships and behavioural habits","Personal goals and conflicting motivations","Confidence and self-awareness","Relaxation and stress-related tension"]},
{title:"Areas where other professional care may also be needed",items:["Anxiety or low mood","Trauma-related difficulties","Grief and bereavement","Persistent pain or fatigue","Sleep difficulties","Other health concerns"]}
];
export default function Suitability(){
const [selected,setSelected]=useState([]);
const [other,setOther]=useState("");
const [goal,setGoal]=useState("");
const [copied,setCopied]=useState(false);
const message="Hi Kenneth, I'd like to discuss whether kinesiology is suitable for me during a free initial consultation."+ (selected.length?"\nAreas I'd like to discuss: "+selected.join("; "):"")+(other.trim()?"\nOther: "+other.trim():"")+(goal.trim()?"\nDesired outcome: "+goal.trim():"");
function sms(e){e.preventDefault();const apple=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);window.location.href="sms:+61488823762"+(apple?"&":"?")+"body="+encodeURIComponent(message);}
return <main className="mx-auto max-w-4xl px-6 py-16 text-forest-800">
<h1 className="font-display text-4xl text-forest-900">Is kinesiology right for me?</h1>
<p className="mt-5">Kinesiology is not a universal solution. My engineering background informs a systematic, questioning and outcome-focused approach. Before booking, our free 15-minute conversation helps us establish realistic expectations, understand your desired outcome and decide whether we can work together constructively. If another approach is more appropriate, I will say so.</p>
<p className="mt-4">Select any topics you would like to discuss, or skip this optional step. These are discussion topics, not proven treatment indications or a diagnosis.</p>
{groups.map(g=><fieldset key={g.title} className="mt-8 rounded-2xl border border-forest-100 p-6"><legend className="font-display text-xl text-forest-900">{g.title}</legend>{g.items.map(item=><label key={item} className="flex items-start gap-3 py-2"><input type="checkbox" className="mt-1 h-5 w-5" checked={selected.includes(item)} onChange={e=>setSelected(old=>e.target.checked?[...old,item]:old.filter(x=>x!==item))}/><span>{item}</span></label>)}</fieldset>)}
<section className="mt-8 rounded-2xl bg-sand-100 p-6"><h2 className="font-display text-xl">What kinesiology cannot reliably do</h2><p className="mt-3">It cannot diagnose disease, allergies or nutritional deficiencies through muscle testing, establish the accuracy of recovered memories, repair structural injuries, replace medical or psychological care, or guarantee recovery. Complementary muscle testing has not been reliably validated for inferring emotional or biochemical information. For urgent medical or psychiatric emergencies call 000.</p><p className="mt-3">We establish a baseline, agree on goals, review meaningful changes and reconsider or refer if progress is insufficient.</p></section>
<label className="mt-8 block">Other topic (optional)<input className="mt-2 block w-full rounded border p-3" maxLength={120} value={other} onChange={e=>setOther(e.target.value)}/></label>
<label className="mt-4 block">What would you like to change? (optional)<textarea className="mt-2 block w-full rounded border p-3" maxLength={240} value={goal} onChange={e=>setGoal(e.target.value)}/></label>
<p className="mt-5 text-sm">Please share only what you are comfortable sending by ordinary SMS or email. These are not secure health-record channels. This page does not submit or store your selections in a database. You can edit or cancel the message before sending.</p>
<h2 className="mt-6 font-display text-xl">Your enquiry preview</h2><pre className="mt-3 whitespace-pre-wrap break-words rounded bg-sand-100 p-4 font-body text-sm">{message}</pre>
<div className="mt-5 flex flex-wrap gap-3"><a href={"sms:+61488823762?body="+encodeURIComponent(message)} onClick={sms} className="rounded-full bg-forest-800 px-5 py-3 text-white">Open text message</a><a href="tel:+61488823762" className="rounded-full border px-5 py-3">Call Kenneth</a><a href={"mailto:kenneth.mcdonald@hotmail.com?subject=Initial%20consultation&body="+encodeURIComponent(message)} className="rounded-full border px-5 py-3">Email enquiry</a><button type="button" className="rounded-full border px-5 py-3" onClick={async()=>{try{await navigator.clipboard.writeText(message);setCopied(true)}catch{setCopied(false)}}}>{copied?"Copied":"Copy enquiry"}</button></div>
<p className="mt-6">Fees are open to discussion, including lower-cost alternatives. No obligation to book.</p><Link href="/book-appointment" className="mt-4 inline-block underline">Skip and contact Kenneth directly</Link></main>
}