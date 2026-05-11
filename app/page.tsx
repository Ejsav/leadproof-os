'use client';
import { motion } from 'framer-motion';
import { runDemoAudit } from '@/lib/audit';
import { useMemo, useState } from 'react';

export default function Home() {
  const [url, setUrl] = useState('orlandojunkpros.com');
  const [auditedUrl, setAuditedUrl] = useState('orlandojunkpros.com');
  const [visitors, setVisitors] = useState(1800);
  const [currentRate, setCurrentRate] = useState(2.1);
  const [improvedRate, setImprovedRate] = useState(3.5);
  const [jobValue, setJobValue] = useState(475);
  const audit = useMemo(() => runDemoAudit(auditedUrl), [auditedUrl]);
  const currentRevenue = (visitors * (currentRate / 100)) * jobValue;
  const improvedRevenue = (visitors * (improvedRate / 100)) * jobValue;
  return <main>
    <section className='section'> <h1 className='text-4xl font-semibold'>See exactly why your website is losing leads.</h1>
    <p className='mt-4 text-soft max-w-3xl'>LeadProof OS audits local service websites, scores conversion strength, and shows the exact fixes that turn visitors into calls, quote requests, and booked jobs.</p>
    <div className='mt-8 flex gap-3'><button onClick={()=>setAuditedUrl(url)} className='rounded-xl bg-accent px-5 py-3 font-medium'>Run Demo Audit</button><a href='#sample' className='rounded-xl border border-white/20 px-5 py-3'>View Sample Report</a></div></section>
    <section className='section grid gap-6 lg:grid-cols-2'>
      <div className='glass rounded-2xl p-6'><h2 className='text-2xl font-semibold'>Interactive Website Audit Demo</h2><input value={url} onChange={(e)=>setUrl(e.target.value)} className='mt-4 w-full rounded-lg bg-black/40 p-3 border border-white/20'/>
      <button onClick={()=>setAuditedUrl(url)} className='mt-4 rounded-xl bg-success px-5 py-3 font-medium text-black'>Run Demo Audit</button></div>
      <motion.div layout className='glass rounded-2xl p-6'> <h3 className='text-xl font-semibold'>{audit.website}</h3><p className='mt-2'>LeadProof Score: <span className='text-accent font-bold'>{audit.overall}/100 ({audit.grade})</span></p><p className='text-soft mt-2'>Missed Lead Risk: {audit.missedLeadRisk} · Urgency: {audit.urgency}</p></motion.div>
    </section>
    <section className='section'><h2 className='text-2xl font-semibold'>Conversion Score Breakdown</h2><div className='mt-6 grid gap-4 md:grid-cols-2'>
      {audit.categories.map((c)=><div key={c.key} className='glass rounded-xl p-4'><h3>{c.label} <span className='text-soft'>{c.score}/{c.max}</span></h3><div className='mt-2 h-2 bg-white/10 rounded'><div className='h-2 bg-accent rounded' style={{width:`${(c.score/c.max)*100}%`}}/></div><p className='mt-3 text-sm text-soft'>{c.summary}</p><p className='text-sm mt-1'>{c.fix}</p></div>)}
    </div></section>
    <section className='section'><h2 className='text-2xl font-semibold'>Revenue Leak Calculator</h2><div className='mt-6 grid gap-4 md:grid-cols-4'>
      {[['Monthly visitors',visitors,setVisitors],['Current conversion %',currentRate,setCurrentRate],['Average job value',jobValue,setJobValue],['Improved conversion %',improvedRate,setImprovedRate]].map(([l,v,s],i)=><label key={i} className='text-sm'>{l}<input type='number' value={v as number} onChange={(e)=>(s as (n:number)=>void)(Number(e.target.value))} className='mt-2 w-full rounded-lg bg-black/40 p-3 border border-white/20'/></label>)}
    </div><div className='mt-6 glass rounded-2xl p-6 grid gap-2 sm:grid-cols-2'><p>Current monthly revenue: ${currentRevenue.toLocaleString()}</p><p>Improved monthly revenue: ${improvedRevenue.toLocaleString()}</p><p>Estimated missed revenue: ${(improvedRevenue-currentRevenue).toLocaleString()}</p><p>Annual upside: ${((improvedRevenue-currentRevenue)*12).toLocaleString()}</p></div></section>
    <section id='sample' className='section'><h2 className='text-2xl font-semibold'>Sample Report: Orlando Junk Removal Pros</h2><p className='mt-4 text-soft'>Main problem: high intent traffic lands with no immediate quote CTA. Fastest fix: replace hero CTA with “Get a 2-Minute Quote” and add trust badges + review snippets in hero. Expected impact: +1.2% conversion lift in 45 days.</p></section>
    <section className='section'><h2 className='text-2xl font-semibold'>Portfolio Case Study</h2><p className='mt-3 text-soft'>Built as a portfolio-grade product demo by Eric Jokl, LeadProof OS shows how conversion strategy, UX design, frontend engineering, and local business growth systems can be combined into one practical product.</p></section>
    <section className='section'><h2 className='text-2xl font-semibold'>FAQ</h2><div className='mt-4 space-y-3 text-soft'><p><strong className='text-white'>What is LeadProof OS?</strong> A conversion audit command center demo for local service businesses.</p><p><strong className='text-white'>Who is this for?</strong> Owners and agencies focused on lead generation performance.</p><p><strong className='text-white'>How does the conversion score work?</strong> Weighted scoring across six conversion-critical categories.</p><p><strong className='text-white'>Why does local SEO and AEO matter?</strong> It captures high-intent searches and answer surfaces where customers decide.</p><p><strong className='text-white'>How could this be customized for a real business?</strong> Replace mock logic with crawler data, CRM integration, and tailored scoring.</p></div></section>
    <section className='section text-center'><h2 className='text-3xl font-semibold'>Turn a basic website into a lead machine.</h2><div className='mt-6 flex justify-center gap-3'><button onClick={()=>setAuditedUrl(url)} className='rounded-xl bg-accent px-6 py-3'>Run Demo Audit</button><a href='https://ericjokl.com' className='rounded-xl border border-white/20 px-6 py-3'>View Eric Jokl Portfolio</a></div></section>
  </main>;
}
