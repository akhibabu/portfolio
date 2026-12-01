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
  { id: 'beginning', number: '01', title: 'The Beginning', category: 'First steps', description: 'The first experiments, the first lines of code, and the curiosity that started the journey.', year: '2023', x: 78, y: 17, scale: 1 },
  { id: 'lastmile', number: '02', title: 'LastMile', category: 'Software project', description: 'A milestone in building practical software and thinking through real user journeys.', year: '2024', x: 14, y: 34, scale: 1.1 },
  { id: 'hospital', number: '03', title: 'AI Hospital System', category: 'Multi-agent AI', description: 'A multi-agent healthcare workflow built around intake, diagnosis, emergency support and coordination.', year: '2025', x: 87, y: 54, scale: 1.2 },
  { id: 'optimization', number: '04', title: 'LLM Optimization Pipeline', category: 'AI engineering', description: 'A pipeline for quantization, pruning, speculative decoding and repeatable model benchmarking.', year: '2026', x: 14, y: 73, scale: 1.3 },
  { id: 'unknown', number: '05', title: 'Uncharted Territory', category: 'Still exploring', description: 'The next landmark has not been drawn yet. New work will extend the map as the journey continues.', year: 'Future', x: 86, y: 88, scale: 1.35 },
];

function MapArtwork({
  milestones,
  activeId,
  onSelect,
}: {
  milestones: Milestone[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="map-world" aria-label="Illustrated explorer map">
      <svg
        className="terrain"
        viewBox="0 0 1000 1900"
        preserveAspectRatio="none"
        role="img"
        aria-label="Antique map with mountain ranges, rivers, forests and an exploration route"
      >
        <defs>
          <pattern id="paper-grain" width="38" height="38" patternUnits="userSpaceOnUse">
            <circle cx="5" cy="7" r="1" fill="#92764c" opacity=".15" />
            <circle cx="28" cy="25" r=".8" fill="#92764c" opacity=".12" />
          </pattern>
          <g id="pine" stroke="#43533c" strokeWidth="3" fill="#687650">
            <path d="M0 30 18 -8 36 30Z" />
            <path d="M5 17 18 -20 31 17Z" />
            <path d="M18 28V42" fill="none" />
          </g>
          <g id="peak" stroke="#77684e" strokeWidth="2" fill="#b5a17b">
            <path d="M0 80 52 0 112 80Z" />
            <path d="m31 33 21-33 24 34-18-8-10 14-9-13Z" fill="#e9dfc8" />
            <path d="m52 0 8 35 52 45H0Z" fill="#9d8968" opacity=".4" />
          </g>
        </defs>

        <rect width="1000" height="1900" fill="#e7d8b5" />
        <rect width="1000" height="1900" fill="url(#paper-grain)" />
        <path d="M-30 120 C180 40 250 180 390 125 S700 35 1030 145 L1030 430 C820 520 700 410 540 480 S160 540 -30 430Z" fill="#c7c39a" opacity=".48" />
        <path d="M-40 650 C150 520 310 610 430 690 S760 820 1040 650 L1040 1050 C820 1170 660 1020 480 1090 S140 1120 -40 1030Z" fill="#c0bd91" opacity=".43" />
        <path d="M-20 1330 C180 1210 350 1330 500 1390 S790 1460 1030 1320 L1030 1900H-20Z" fill="#c3bd8e" opacity=".4" />

        <g opacity=".95">
          <use href="#peak" x="80" y="215" />
          <use href="#peak" x="170" y="180" />
          <use href="#peak" x="270" y="240" />
          <use href="#peak" x="690" y="470" />
          <use href="#peak" x="790" y="420" />
          <use href="#peak" x="860" y="490" />
          <use href="#peak" x="100" y="1020" />
          <use href="#peak" x="200" y="980" />
          <use href="#peak" x="300" y="1050" />
          <use href="#peak" x="680" y="1290" />
          <use href="#peak" x="790" y="1240" />
          <use href="#peak" x="875" y="1320" />
          <use href="#peak" x="360" y="1600" />
          <use href="#peak" x="460" y="1540" />
          <use href="#peak" x="560" y="1630" />
        </g>

        <g opacity=".82">
          {Array.from({ length: 38 }, (_, i) => (
            <use key={i} href="#pine" x={(i * 83) % 970} y={330 + ((i * 137) % 220)} transform="scale(.8)" />
          ))}
          {Array.from({ length: 44 }, (_, i) => (
            <use key={i} href="#pine" x={(i * 71) % 980} y={760 + ((i * 113) % 250)} transform="scale(.78)" />
          ))}
          {Array.from({ length: 38 }, (_, i) => (
            <use key={i} href="#pine" x={(i * 97) % 970} y={1430 + ((i * 89) % 300)} transform="scale(.82)" />
          ))}
        </g>

        <path d="M-20 500 C160 470 180 610 330 600 S500 460 620 560 770 700 1020 620" fill="none" stroke="#789b9a" strokeWidth="24" opacity=".7" />
        <path d="M-20 500 C160 470 180 610 330 600 S500 460 620 560 770 700 1020 620" fill="none" stroke="#d4e0ce" strokeWidth="5" opacity=".9" />
        <path d="M1020 1120 C850 1080 790 1180 690 1150 S500 1030 390 1120 200 1290 -20 1200" fill="none" stroke="#789b9a" strokeWidth="26" opacity=".72" />
        <path d="M1020 1120 C850 1080 790 1180 690 1150 S500 1030 390 1120 200 1290 -20 1200" fill="none" stroke="#d4e0ce" strokeWidth="5" />
        <path d="M780 323 C630 380 330 570 140 646 S570 880 870 1026 S440 1240 140 1387 S600 1550 860 1672" fill="none" stroke="#a47742" strokeWidth="5" strokeDasharray="13 15" opacity=".8" />

        <g fill="#79694d" fontFamily="Georgia,serif" fontSize="25" letterSpacing="5" opacity=".7">
          <text x="500" y="95" textAnchor="middle">THE NORTHERN REACH</text>
          <text x="500" y="910" textAnchor="middle">THE OLD WOODLANDS</text>
          <text x="500" y="1510" textAnchor="middle">THE UNKNOWN FRONTIER</text>
        </g>
        <g fill="none" stroke="#8b7654" strokeWidth="2" opacity=".6">
          <path d="M35 35h80M35 35v80M965 35h-80M965 35v80M35 1865h80M35 1865v-80M965 1865h-80M965 1865v-80" />
        </g>
      </svg>

      <div className="map-markers">
        {milestones.map((milestone) => (
          <button
            key={milestone.id}
            className={`map-marker ${activeId === milestone.id ? 'is-active' : ''} ${milestone.id === 'unknown' ? 'is-future' : ''}`}
            style={{
              left: `${milestone.x}%`,
              top: `${milestone.y}%`,
              transform: `translate(-50%, -50%) scale(${Math.min(milestone.scale, 1.35)})`,
            }}
            onClick={() => onSelect(milestone.id)}
            aria-label={`Explore ${milestone.title}`}
            title={milestone.title}
          >
            <span>{milestone.number}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [milestones, setMilestones] = useState<Milestone[]>(fallbackMilestones);
  const [activeId, setActiveId] = useState('beginning');

  useEffect(() => {
    fetch('/api/milestones')
      .then((response) => {
        if (!response.ok) throw new Error('Unable to load milestones');
        return response.json() as Promise<Milestone[]>;
      })
      .then(setMilestones)
      .catch(() => {
        // Keep the local fallback content available when the API is not running.
      });
  }, []);

  useEffect(() => {
    const sections = milestones
      .map((milestone) => document.getElementById(milestone.id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleSections[0]) setActiveId(visibleSections[0].target.id);
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [milestones]);

  const selectMilestone = (id: string) => {
    setActiveId(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <main>
      <div className="map-vignette" aria-hidden="true" />
      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="Back to introduction">
          <span className="wordmark-mark">AS</span>
          <span className="wordmark-label">PORTFOLIO ATLAS</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#journey">Journey</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <MapArtwork milestones={milestones} activeId={activeId} onSelect={selectMilestone} />

      <section className="intro" id="top">
        <div className="intro-content">
          <p className="eyebrow"><span /> A PERSONAL EXPLORATION</p>
          <h1>Akhil Sreeram<br /><em>Sunkishala</em></h1>
          <p className="intro-copy">
            Developer. Builder. Curious by nature.
            <br />
            A map of the things I have made, learned and discovered.
          </p>
          <a className="explore-link" href="#journey">
            Begin the journey <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="map-note" aria-hidden="true">
          <span className="map-note-line" />
          <span>FIELD NOTES</span>
          <strong>01 / ∞</strong>
        </div>
      </section>

      <section className="journey" id="journey">
        <div className="section-heading">
          <p className="eyebrow"><span /> THE JOURNEY SO FAR</p>
          <h2>Landmarks along the way</h2>
          <p>Each marker opens a chapter in the work behind it.</p>
        </div>

        <div className="milestone-list">
          {milestones.map((milestone) => (
            <article
              className={`milestone ${activeId === milestone.id ? 'selected' : ''}`}
              id={milestone.id}
              key={milestone.id}
              onMouseEnter={() => setActiveId(milestone.id)}
              onFocus={() => setActiveId(milestone.id)}
            >
              <button
                className="milestone-number"
                onClick={() => selectMilestone(milestone.id)}
                aria-label={`Go to map location ${milestone.number}`}
              >
                {milestone.number}
              </button>
              <div className="milestone-copy">
                <p className="eyebrow">{milestone.category} <span>·</span> {milestone.year}</p>
                <h3>{milestone.title}</h3>
                <p className="milestone-description">{milestone.description}</p>
              </div>
              <button
                className="milestone-open"
                onClick={() => selectMilestone(milestone.id)}
                aria-label={`Locate ${milestone.title} on map`}
              >
                ↗
              </button>
            </article>
          ))}
        </div>
      </section>

      <footer id="contact">
        <p className="eyebrow"><span /> THE MAP IS STILL UNFOLDING</p>
        <h2>There is more to discover.</h2>
        <p>New work will add new places to this map.</p>
        <a className="footer-link" href="#top">Return to the beginning <span aria-hidden="true">↑</span></a>
        <small>© {new Date().getFullYear()} Akhil Sreeram Sunkishala</small>
      </footer>
    </main>
  );
}
