import { useEffect, useState } from 'react';

type Milestone = {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  year: string;
  x: number;
  y: number;
  scale: number;
};

const fallbackMilestones: Milestone[] = [
  { id: 'beginning', number: '01', title: 'The Beginning', category: 'First steps', description: 'The first experiments, the first lines of code, and the curiosity that started the journey.', year: '2023', x: 24, y: 17, scale: 1 },
  { id: 'lastmile', number: '02', title: 'LastMile', category: 'Software project', description: 'A milestone in building practical software and thinking through real user journeys.', year: '2024', x: 72, y: 34, scale: 1.2 },
  { id: 'hospital', number: '03', title: 'AI Hospital System', category: 'Multi-agent AI', description: 'A multi-agent healthcare workflow built around intake, diagnosis, emergency support and coordination.', year: '2025', x: 29, y: 54, scale: 1.45 },
  { id: 'optimization', number: '04', title: 'LLM Optimization Pipeline', category: 'AI engineering', description: 'A pipeline for quantization, pruning, speculative decoding and repeatable model benchmarking.', year: '2026', x: 74, y: 73, scale: 1.8 },
  { id: 'unknown', number: '05', title: 'Uncharted Territory', category: 'Still exploring', description: 'The next landmark has not been drawn yet. New work will extend the map as the journey continues.', year: 'Future', x: 43, y: 91, scale: 2.1 },
];

function MapArtwork({ milestones, activeId, onSelect }: { milestones: Milestone[]; activeId: string; onSelect: (id: string) => void }) {
  return <div className="map-world" aria-label="Illustrated explorer map">
    <svg className="terrain" viewBox="0 0 1000 1900" preserveAspectRatio="xMidYMin slice" role="img" aria-label="Antique map with mountains, rivers, forests and an exploration route">
      <defs>
        <pattern id="paper-grain" width="38" height="38" patternUnits="userSpaceOnUse"><circle cx="5" cy="7" r="1" fill="#92764c" opacity=".15"/><circle cx="28" cy="25" r=".8" fill="#92764c" opacity=".12"/></pattern>
        <g id="pine" stroke="#43533c" strokeWidth="3" fill="#687650"><path d="M0 30 18 -8 36 30Z"/><path d="M5 17 18 -20 31 17Z"/><path d="M18 28V42" fill="none"/></g>
        <g id="peak" stroke="#77684e" strokeWidth="2" fill="#b5a17b"><path d="M0 80 52 0 112 80Z"/><path d="m31 33 21-33 24 34-18-8-10 14-9-13Z" fill="#e9dfc8"/><path d="m52 0 8 35 52 45H0Z" fill="#9d8968" opacity=".4"/></g>
      </defs>
      <rect width="1000" height="1900" fill="#e7d8b5"/><rect width="1000" height="1900" fill="url(#paper-grain)"/>
      <path d="M-30 120 C180 40 250 180 390 125 S700 35 1030 145 L1030 430 C820 520 700 410 540 480 S160 540 -30 430Z" fill="#c7c39a" opacity=".48"/>
      <path d="M-40 650 C150 520 310 610 430 690 S760 820 1040 650 L1040 1050 C820 1170 660 1020 480 1090 S140 1120 -40 1030Z" fill="#c0bd91" opacity=".43"/>
      <path d="M-20 1330 C180 1210 350 1330 500 1390 S790 1460 1030 1320 L1030 1900H-20Z" fill="#c3bd8e" opacity=".4"/>
      <g opacity=".95">
        <use href="#peak" x="80" y="215"/><use href="#peak" x="170" y="180"/><use href="#peak" x="270" y="240"/><use href="#peak" x="690" y="470"/><use href="#peak" x="790" y="420"/><use href="#peak" x="860" y="490"/>
        <use href="#peak" x="100" y="1020"/><use href="#peak" x="200" y="980"/><use href="#peak" x="300" y="1050"/><use href="#peak" x="680" y="1290"/><use href="#peak" x="790" y="1240"/><use href="#peak" x="875" y="1320"/>
        <use href="#peak" x="360" y="1600"/><use href="#peak" x="460" y="1540"/><use href="#peak" x="560" y="1630"/>
      </g>
      <g opacity=".85">
        {Array.from({length:38},(_,i)=><use key={i} href="#pine" x={(i*83)%970} y={330+((i*137)%220)} transform={`translate(0 0) scale(.8)`}/>)}
        {Array.from({length:44},(_,i)=><use key={i} href="#pine" x={(i*71)%980} y={760+((i*113)%250)} transform="scale(.78)"/>)}
        {Array.from({length:38},(_,i)=><use key={i} href="#pine" x={(i*97)%970} y={1430+((i*89)%300)} transform="scale(.82)"/>)}
      </g>
      <path d="M-20 500 C160 470 180 610 330 600 S500 460 620 560 770 700 1020 620" fill="none" stroke="#789b9a" strokeWidth="24" opacity=".7"/>
      <path d="M-20 500 C160 470 180 610 330 600 S500 460 620 560 770 700 1020 620" fill="none" stroke="#d4e0ce" strokeWidth="5" opacity=".9"/>
      <path d="M1020 1120 C850 1080 790 1180 690 1150 S500 1030 390 1120 200 1290 -20 1200" fill="none" stroke="#789b9a" strokeWidth="26" opacity=".72"/>
      <path d="M1020 1120 C850 1080 790 1180 690 1150 S500 1030 390 1120 200 1290 -20 1200" fill="none" stroke="#d4e0ce" strokeWidth="5"/>
      <path d="M150 0 C220 230 460 270 520 470 S700 760 570 940 360 1170 500 1370 730 1570 650 1900" fill="none" stroke="#a47742" strokeWidth="5" strokeDasharray="13 15" opacity=".8"/>
      <g fill="#79694d" fontFamily="Georgia,serif" fontSize="25" letterSpacing="5" opacity=".7"><text x="500" y="95" textAnchor="middle">THE NORTHERN REACH</text><text x="500" y="910" textAnchor="middle">THE OLD WOODLANDS</text><text x="500" y="1510" textAnchor="middle">THE UNKNOWN FRONTIER</text></g>
      <g fill="none" stroke="#8b7654" strokeWidth="2" opacity=".6"><path d="M35 35h80M35 35v80M965 35h-80M965 35v80M35 1865h80M35 1865v-80M965 1865h-80M965 1865v-80"/></g>
    </svg>
    <div className="map-markers">
      {milestones.map((m) => <button key={m.id} className={`map-marker ${activeId === m.id ? 'is-active' : ''} ${m.id === 'unknown' ? 'is-future' : ''}`} style={{ left: `${m.x}%`, top: `${m.y}%`, transform: `translate(-50%, -50%) scale(${m.scale})` }} onClick={() => onSelect(m.id)} aria-label={`Explore ${m.title}`}><span>{m.number}</span></button>)}
    </div>
  </div>;
}

export default function App() {
  const [milestones, setMilestones] = useState<Milestone[]>(fallbackMilestones);
  const [activeId, setActiveId] = useState('beginning');
  const [apiStatus, setApiStatus] = useState('Connecting to atlas API');

  useEffect(() => {
    fetch('/api/milestones').then((r) => { if (!r.ok) throw new Error('API unavailable'); return r.json(); })
      .then((data: Milestone[]) => { setMilestones(data); setApiStatus('Atlas API connected'); })
      .catch(() => setApiStatus('Preview data mode'));
  }, []);

  const selectMilestone = (id: string) => {
    setActiveId(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return <main>
    <header className="topbar"><a className="wordmark" href="#top">AS <span>PORTFOLIO ATLAS</span></a><nav><a href="#journey">Journey</a><a href="#contact">Contact</a></nav><small>{apiStatus}</small></header>
    <MapArtwork milestones={milestones} activeId={activeId} onSelect={selectMilestone}/>
    <section className="intro" id="top"><p className="eyebrow">A PERSONAL EXPLORATION</p><h1>Akhil Sreeram<br/><em>Sunkishala</em></h1><p className="intro-copy">Developer. Builder. Curious by nature.<br/>A map of the things I have made, learned and discovered.</p><a className="explore-link" href="#journey">Begin the journey <span>↓</span></a></section>
    <section className="journey" id="journey"><div className="section-heading"><p className="eyebrow">THE JOURNEY SO FAR</p><h2>Landmarks along the way</h2></div>
      {milestones.map((m) => <article className={`milestone ${activeId === m.id ? 'selected' : ''}`} id={m.id} key={m.id} onMouseEnter={() => setActiveId(m.id)} onFocus={() => setActiveId(m.id)}><button className="milestone-number" onClick={() => selectMilestone(m.id)}>{m.number}</button><div><p className="eyebrow">{m.category} · {m.year}</p><h3>{m.title}</h3><p>{m.description}</p></div><button className="milestone-open" onClick={() => selectMilestone(m.id)} aria-label={`Locate ${m.title} on map`}>↗</button></article>)}
    </section>
    <footer id="contact"><p className="eyebrow">THE MAP IS STILL UNFOLDING</p><h2>There is more to discover.</h2><p>New work will add new places to this map.</p><a href="mailto:hello@example.com">Get in touch</a><small>© {new Date().getFullYear()} Akhil Sreeram Sunkishala</small></footer>
  </main>;
}
