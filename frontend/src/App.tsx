import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import portfolio from './data/portfolio.json';

type ProofItem = {
  label: string;
  url: string | null;
  kind: string;
  note: string;
};

type StorySection = {
  heading: string;
  paragraphs: string[];
  bullets: string[];
};

type PortfolioLocation = {
  id: string;
  number: string;
  title: string;
  category: string;
  year: string;
  x: number;
  y: number;
  scale: number;
  summary: string;
  role: string;
  stack: string[];
  sections: StorySection[];
  challenges: string[];
  lessons: string[];
  proof: ProofItem[];
  proofNote: string;
};

type SocialLink = {
  label: string;
  url: string | null;
  note: string;
};

type PortfolioData = {
  socialLinks: {
    github: SocialLink;
    linkedin: SocialLink;
    leetcode: SocialLink;
  };
  locations: PortfolioLocation[];
};

const fallbackData = portfolio as PortfolioData;

type Atmosphere = { night: number; warmth: number };

function getAtmosphere(date: Date): Atmosphere {
  const minutes = date.getHours() * 60 + date.getMinutes();
  const smoothstep = (value: number) => {
    const t = Math.max(0, Math.min(1, value));
    return t * t * (3 - 2 * t);
  };

  // Dawn fades in between 05:00–07:00; dusk fades out between 17:00–19:00.
  const daylight = smoothstep((minutes - 300) / 120) * (1 - smoothstep((minutes - 1020) / 120));
  const distance = (a: number, b: number) => {
    const difference = Math.abs(a - b);
    return Math.min(difference, 1440 - difference);
  };
  const sunriseGlow = Math.exp(-0.5 * Math.pow(distance(minutes, 390) / 105, 2));
  const sunsetGlow = Math.exp(-0.5 * Math.pow(distance(minutes, 1110) / 105, 2));

  return {
    night: Math.round((1 - daylight) * 100),
    warmth: Math.round(Math.max(sunriseGlow, sunsetGlow) * 72),
  };
}

function playWaterDrop() {
  try {
    const audio = new window.AudioContext();
    const now = audio.currentTime;
    const master = audio.createGain();
    master.gain.value = 0.72;
    master.connect(audio.destination);

    // Layered resonances create a rounded water drop with a light splash tail.
    [920, 1380, 620].forEach((frequency, index) => {
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      const startAt = now + index * 0.025;
      oscillator.type = index === 1 ? 'triangle' : 'sine';
      oscillator.frequency.setValueAtTime(frequency, startAt);
      oscillator.frequency.exponentialRampToValueAtTime(frequency * 0.48, startAt + 0.22);
      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.exponentialRampToValueAtTime(index === 1 ? 0.012 : 0.035, startAt + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.28);
      oscillator.connect(gain);
      gain.connect(master);
      oscillator.start(startAt);
      oscillator.stop(startAt + 0.29);
    });
    window.setTimeout(() => { void audio.close(); }, 480);
  } catch {
    // The profile link remains usable if browser audio is unavailable.
  }
}

function WaterLinks({ links }: { links: PortfolioData['socialLinks'] }) {
  const lakes = [
    { id: 'github', ...links.github },
    { id: 'linkedin', ...links.linkedin },
    { id: 'leetcode', ...links.leetcode },
  ];

  return (
    <div className="water-links" aria-label="Social profiles">
      <p className="water-caption">FIND ME ACROSS THE MAP</p>
      <div className="lake-cluster">
        {lakes.map((lake) => (
          lake.url ? (
            <a
              key={lake.id}
              className={`water-lake lake-${lake.id}`}
              href={lake.url}
              target="_blank"
              rel="noreferrer"
              onClick={playWaterDrop}
              aria-label={`Open ${lake.label}: ${lake.note}`}
            >
              <span className="lake-ripple" aria-hidden="true" />
              <span className="lake-name">{lake.label}</span>
              <span className="lake-note">{lake.note}</span>
            </a>
          ) : (
            <div
              key={lake.id}
              className={`water-lake lake-${lake.id} lake-disabled`}
              title="Personal profile URL still needed"
              aria-label="LeetCode profile link is not connected yet"
            >
              <span className="lake-ripple" aria-hidden="true" />
              <span className="lake-name">{lake.label}</span>
              <span className="lake-note">Profile link needed</span>
            </div>
          )
        ))}
      </div>
    </div>
  );
}

function MapArtwork({
  locations,
  activeId,
  onSelect,
}: {
  locations: PortfolioLocation[];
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
        aria-label="Antique map with mountains, rivers, forests and an exploration route"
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
        <path d="M820 300 C640 360 350 560 150 640 S560 870 850 1020 S440 1230 150 1380 S600 1550 850 1670" fill="none" stroke="#a47742" strokeWidth="5" strokeDasharray="13 15" opacity=".8" />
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
        {locations.map((location) => (
          <button
            key={location.id}
            className={`map-marker ${activeId === location.id ? 'is-active' : ''}`}
            style={{
              left: `${location.x}%`,
              top: `${location.y}%`,
              transform: `translate(-50%, -50%) scale(${Math.min(location.scale, 1.4)})`,
            }}
            onClick={() => onSelect(location.id)}
            aria-label={`Open location ${location.number}: ${location.title}`}
            title={location.title}
          >
            <span>{location.number}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function SecretLairBackground({ depth }: { depth: number }) {
  return (
    <div className="lair-backdrop" aria-hidden="true">
      <svg
        className="lair-map-art"
        viewBox="0 0 1440 1900"
        preserveAspectRatio="xMidYMin slice"
      >
        <defs>
          <g id="lair-tree" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M0 35 20 0 40 35ZM7 24 20 -6 33 24ZM20 34V49" />
          </g>
          <g id="lair-mountain" stroke="currentColor" strokeWidth="5" strokeLinejoin="round">
            <path d="M0 190 135 0 275 190Z" fill="rgba(91,58,30,.12)" />
            <path d="m83 73 52-73 63 82-46-25-23 34-22-32Z" fill="rgba(245,225,184,.34)" />
            <path d="m135 0 25 85 115 105H0Z" fill="rgba(95,59,28,.08)" />
          </g>
        </defs>

        <g className="lair-topography" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M-100 260C90 80 260 90 430 220S760 320 910 150 1260 20 1530 210" />
          <path d="M-110 300C90 120 260 130 430 260S760 360 910 190 1260 60 1540 250" />
          <path d="M-120 340C90 160 260 170 430 300S760 400 910 230 1260 100 1550 290" />
          <path d="M-80 760C110 560 320 590 500 730S860 850 1030 650 1320 590 1510 710" />
          <path d="M-90 800C110 600 320 630 500 770S860 890 1030 690 1320 630 1520 750" />
          <path d="M-100 840C110 640 320 670 500 810S860 930 1030 730 1320 670 1530 790" />
          <path d="M-80 1330C150 1120 340 1180 520 1330S830 1450 1030 1260 1320 1200 1520 1350" />
          <path d="M-90 1370C150 1160 340 1220 520 1370S830 1490 1030 1300 1320 1240 1530 1390" />
          <path d="M-100 1410C150 1200 340 1260 520 1410S830 1530 1030 1340 1320 1280 1540 1430" />
        </g>

        <g className="lair-landmarks">
          <use href="#lair-mountain" x="880" y="120" />
          <use href="#lair-mountain" x="1080" y="230" transform="scale(.72) translate(430 90)" />
          <use href="#lair-mountain" x="160" y="940" transform="scale(.68) translate(130 440)" />
          <use href="#lair-mountain" x="820" y="1450" transform="scale(.58) translate(610 1030)" />

          <g className="lair-forest">
            {Array.from({ length: 22 }, (_, i) => (
              <use key={i} href="#lair-tree" x={120 + ((i * 97) % 1180)} y={390 + ((i * 61) % 150)} />
            ))}
            {Array.from({ length: 26 }, (_, i) => (
              <use key={i} href="#lair-tree" x={80 + ((i * 83) % 1240)} y={1060 + ((i * 73) % 210)} />
            ))}
          </g>

          <path
            className="lair-river"
            d="M-40 500C180 420 210 660 430 640S740 450 850 620 1050 810 1240 740 1430 800 1490 900"
            fill="none"
            stroke="currentColor"
            strokeWidth="18"
            opacity=".2"
          />
          <path
            className="lair-river-inner"
            d="M-40 500C180 420 210 660 430 640S740 450 850 620 1050 810 1240 740 1430 800 1490 900"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            opacity=".35"
          />
        </g>

        <g className="lair-route" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeDasharray="13 20">
          <path d="M220 1680C360 1570 310 1400 470 1290S650 1120 590 980 520 790 720 700 1010 590 930 430 1010 240 1190 190" />
        </g>
        <g className="lair-route-pins" fill="currentColor">
          <circle cx="220" cy="1680" r="12" />
          <circle cx="470" cy="1290" r="10" />
          <circle cx="590" cy="980" r="10" />
          <circle cx="720" cy="700" r="10" />
          <circle cx="930" cy="430" r="10" />
          <circle cx="1190" cy="190" r="12" />
        </g>

        <g className="lair-compass" transform="translate(180 260)" fill="none" stroke="currentColor" strokeWidth="4">
          <circle r="76" />
          <circle r="58" strokeWidth="2" />
          <path d="M0-95 18-12 0 0-18-12ZM0 95-18 12 0 0 18 12ZM-95 0-12-18 0 0-12 18ZM95 0 12 18 0 0 12-18Z" fill="currentColor" opacity=".26" />
          <path d="M0-96V96M-96 0H96" strokeWidth="2" />
        </g>
        <g className="lair-treasure" transform="translate(1190 1060)" stroke="currentColor" fill="none" strokeWidth="12" strokeLinecap="round">
          <path d="M-52-52 52 52M52-52-52 52" />
        </g>
        <g className="lair-map-labels" fill="currentColor" fontFamily="Georgia,serif" letterSpacing="8">
          <text x="180" y="155" fontSize="28">THE HIDDEN REACH</text>
          <text x="1130" y="1010" fontSize="20" textAnchor="middle">MARKED</text>
          <text x="1130" y="1040" fontSize="20" textAnchor="middle">BY THE JOURNEY</text>
          <text x="220" y="1750" fontSize="19">ENTRY</text>
        </g>

        <g className="lair-border" fill="none" stroke="currentColor" strokeWidth="3">
          <path d="M45 34Q80 10 115 34H1325Q1360 10 1395 34V1865Q1360 1890 1325 1865H115Q80 1890 45 1865Z" />
          <path d="M61 51Q85 34 112 51H1328Q1355 34 1379 51V1848Q1355 1865 1328 1848H112Q85 1865 61 1848Z" strokeWidth="1.5" />
        </g>
      </svg>
      <div className="lair-paper-grain" />
      <div className="lair-vignette" />
      <div className="lair-depth-mark">DEPTH {String(depth).padStart(2, '0')} / 08</div>
    </div>
  );
}

function DetailPage({
  location,
  onBack,
}: {
  location: PortfolioLocation;
  onBack: () => void;
}) {
  return (
    <div className="detail-page">
      <div className="detail-topline">
        <button className="back-link" onClick={onBack}>
          <span aria-hidden="true">←</span> Back to the atlas
        </button>
        <span className="detail-coordinate">FIELD JOURNAL / {location.number}</span>
      </div>

      <header className="detail-hero">
        <p className="eyebrow"><span /> {location.category}</p>
        <p className="detail-year">{location.year}</p>
        <div className="detail-title-line">
          <span className="detail-title-number" aria-label={`Landmark ${location.number}`}>{location.number}</span>
          <h1>{location.title}</h1>
        </div>
        <p className="detail-summary">{location.summary}</p>
      </header>

      <div className="detail-facts">
        <section className="fact-card">
          <p className="eyebrow">MY ROLE</p>
          <p>{location.role}</p>
        </section>
        <section className="fact-card">
          <p className="eyebrow">{location.id === 'engineering-begins' ? "WHERE I’M LEARNING" : "TOOLS & TECHNOLOGIES"}</p>
          <div className="technology-list">
            {location.stack.map((item) => <span key={item}>{item}</span>)}
          </div>
        </section>
      </div>

      <div className="journal-layout">
        <div className="journal-main">
          {location.sections.map((section, index) => (
            <section className="journal-section" key={section.heading}>
              <p className="journal-index">CHAPTER {String(index + 1).padStart(2, '0')}</p>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.bullets.length > 0 && (
                <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
              )}
            </section>
          ))}
          <section className="journal-section challenge-section">
            <p className="journal-index">FIELD NOTES</p>
            <h2>Challenges I worked through</h2>
            <ul>{location.challenges.map((challenge) => <li key={challenge}>{challenge}</li>)}</ul>
          </section>
          <section className="journal-section">
            <p className="journal-index">WHAT REMAINED</p>
            <h2>What I learned</h2>
            <ul>{location.lessons.map((lesson) => <li key={lesson}>{lesson}</li>)}</ul>
          </section>
        </div>

        <aside className="proof-panel">
          <p className="eyebrow"><span /> PROOF OF WORK</p>
          <h2>Artifacts & source</h2>
          <div className="proof-links">
            {location.proof.map((proof) => (
              proof.url ? (
                <a key={proof.label} href={proof.url} target="_blank" rel="noreferrer">
                  <span className="proof-kind">{proof.kind}</span>
                  <strong>{proof.label}</strong>
                  <small>{proof.note}</small>
                  <span className="proof-arrow" aria-hidden="true">↗</span>
                </a>
              ) : (
                <div className="proof-unavailable" key={proof.label}>
                  <span className="proof-kind">{proof.kind}</span>
                  <strong>{proof.label}</strong>
                  <small>{proof.note}</small>
                </div>
              )
            ))}
          </div>
          <p className="proof-note">{location.proofNote}</p>
        </aside>
      </div>

      <div className="detail-end">
        <p className="eyebrow">END OF FIELD JOURNAL / {location.number}</p>
        <h2>Keep exploring.</h2>
        <button className="back-link" onClick={onBack}>
          <span aria-hidden="true">←</span> Return to all landmarks
        </button>
      </div>
    </div>
  );
}

const mediumStories = [
  { title: 'THE YOUNG KING', label: 'PROLOGUE', description: 'The origins of the Seven Dynasties, the fall of Kael and the rise of Otto.', url: 'https://medium.com/@sunkishalaakhil/the-young-king-a3b93b24095b', reading: '9 min read' },
  { title: 'THE YOUNG KID CHAPTER 2— QUEEN', label: 'CHAPTER 02', description: 'The next chapter in the ongoing fantasy serial.', url: 'https://medium.com/@sunkishalaakhil/the-young-kid-c1e3e2e4b7cd', reading: 'Read on Medium' },
  { title: 'THE YOUNG KING CHAPTER 1 — DEATH', label: 'CHAPTER 01', description: 'A war at sea, an immortal emperor and the fate of the Mann dynasty.', url: 'https://medium.com/@sunkishalaakhil/the-young-king-6ab7c7545d10', reading: 'Read on Medium' },
];

function playCastleSound() {
  try {
    const audio = new window.AudioContext();
    const now = audio.currentTime;
    [110, 164.81, 246.94].forEach((frequency, index) => {
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      const start = now + index * 0.07;
      oscillator.type = index === 0 ? 'triangle' : 'sine';
      oscillator.frequency.setValueAtTime(frequency, start);
      oscillator.frequency.exponentialRampToValueAtTime(frequency * 0.72, start + 0.7);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(index === 0 ? 0.12 : 0.045, start + 0.035);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.95);
      oscillator.connect(gain);
      gain.connect(audio.destination);
      oscillator.start(start);
      oscillator.stop(start + 0.98);
    });
    window.setTimeout(() => { void audio.close(); }, 1250);
  } catch {
    // The castle remains navigable if browser audio is unavailable.
  }
}

function MediumCastle({ onBack, atmosphereStyle }: { onBack: () => void; atmosphereStyle: CSSProperties }) {
  return (
    <main className="medium-castle-page" style={atmosphereStyle}>
      <div className="castle-hall-art" aria-hidden="true">
        <div className="hall-arch hall-arch-left" />
        <div className="hall-arch hall-arch-right" />
        <div className="hall-window" />
        <div className="hall-floor" />
        <div className="hall-candle candle-one" />
        <div className="hall-candle candle-two" />
      </div>
      <header className="castle-topbar">
        <button className="castle-back" onClick={onBack}>← Return to the atlas</button>
        <a href="https://medium.com/@sunkishalaakhil" target="_blank" rel="noreferrer">MEDIUM / SUNKISHALAAKHIL ↗</a>
      </header>
      <section className="castle-library">
        <p className="castle-kicker">THE WRITER'S KEEP · PRIVATE COLLECTION</p>
        <h1>The Hall of Stories</h1>
        <p className="castle-intro">Beyond the map lies a quieter room. These are the stories and chapters I have published on Medium, gathered here like manuscripts in an old castle library.</p>
        <div className="manuscript-shelf">
          {mediumStories.map((story, index) => (
            <a className="manuscript" href={story.url} target="_blank" rel="noreferrer" key={story.url}>
              <span className="manuscript-index">{String(index + 1).padStart(2, '0')} / {story.label}</span>
              <h2>{story.title}</h2>
              <p>{story.description}</p>
              <span className="manuscript-open">{story.reading} <b>↗</b></span>
            </a>
          ))}
        </div>
        <a className="castle-profile-link" href="https://medium.com/@sunkishalaakhil" target="_blank" rel="noreferrer">Explore all writing on Medium ↗</a>
      </section>
    </main>
  );
}

function readLocationFromHash(locations: PortfolioLocation[]) {
  const match = window.location.hash.match(/^#\/location\/([^/]+)$/);
  if (!match) return null;
  const id = decodeURIComponent(match[1]);
  return locations.some((location) => location.id === id) ? id : null;
}

export default function App() {
  const [locations, setLocations] = useState<PortfolioLocation[]>(fallbackData.locations);
  const [activeId, setActiveId] = useState(fallbackData.locations[0]?.id ?? '');
  const [activeLocationId, setActiveLocationId] = useState<string | null>(() => readLocationFromHash(fallbackData.locations));
  const [showMediumCastle, setShowMediumCastle] = useState(() => window.location.hash === '#/medium');
  const [atmosphere, setAtmosphere] = useState<Atmosphere>(() => getAtmosphere(new Date()));

  useEffect(() => {
    const updateAtmosphere = () => setAtmosphere(getAtmosphere(new Date()));
    const interval = window.setInterval(updateAtmosphere, 60_000);
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') updateAtmosphere();
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const atmosphereStyle = {
    '--night-strength': `${atmosphere.night}%`,
    '--warmth-strength': `${atmosphere.warmth}%`,
  } as CSSProperties;

  const activeLocation = useMemo(
    () => locations.find((location) => location.id === activeLocationId) ?? null,
    [locations, activeLocationId],
  );

  useEffect(() => {
    fetch('/api/portfolio')
      .then((response) => {
        if (!response.ok) throw new Error('Portfolio API unavailable');
        return response.json() as Promise<PortfolioData>;
      })
      .then((data) => {
        setLocations(data.locations);
        setActiveId((current) => data.locations.some((location) => location.id === current) ? current : data.locations[0]?.id ?? '');
        setActiveLocationId(readLocationFromHash(data.locations));
      setShowMediumCastle(window.location.hash === '#/medium');
      })
      .catch(() => {
        // Bundled JSON remains available when the Python API is not running.
      });
  }, []);

  useEffect(() => {
    const syncRoute = () => {
      setActiveLocationId(readLocationFromHash(locations));
      setShowMediumCastle(window.location.hash === '#/medium');
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, [locations]);

  useEffect(() => {
    if (activeLocationId) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    const sections = locations
      .map((location) => document.getElementById(location.id))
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
  }, [locations, activeLocationId]);

  const openLocation = (id: string) => {
    setActiveId(id);
    window.history.pushState({}, '', `#/location/${encodeURIComponent(id)}`);
    setActiveLocationId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHome = () => {
    window.history.pushState({}, '', '#top');
    setShowMediumCastle(false);
    setActiveLocationId(null);
    window.setTimeout(() => {
      document.getElementById('top')?.scrollIntoView({ behavior: 'smooth' });
    }, 0);
  };

  const openMediumCastle = () => {
    playCastleSound();
    window.history.pushState({}, '', '#/medium');
    setActiveLocationId(null);
    setShowMediumCastle(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (showMediumCastle) return <MediumCastle onBack={goHome} atmosphereStyle={atmosphereStyle} />;

  if (activeLocation) {
    return (
      <main className="site-shell detail-shell" data-depth={Number(activeLocation.number) || 1} style={atmosphereStyle}>
        <SecretLairBackground depth={Number(activeLocation.number) || 1} />
        <header className="topbar">
          <a className="wordmark" href="#top" onClick={(event) => { event.preventDefault(); goHome(); }}>
            <span className="wordmark-mark">AS</span>
            <span className="wordmark-label">PORTFOLIO ATLAS</span>
          </a>
          <button className="nav-return" onClick={goHome}>Return to map <span aria-hidden="true">↗</span></button>
        </header>
        <DetailPage location={activeLocation} onBack={goHome} />
      </main>
    );
  }

  return (
    <main className="site-shell" style={atmosphereStyle}>
      <MapArtwork locations={locations} activeId={activeId} onSelect={openLocation} />
      <header className="topbar">
        <a className="wordmark" href="#top">
          <span className="wordmark-mark">AS</span>
          <span className="wordmark-label">PORTFOLIO ATLAS</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#journey">Journey</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="intro" id="top">
        <div className="intro-content">
          <p className="eyebrow"><span /> A PERSONAL EXPLORATION</p>
          <h1>Akhil Sreeram<br /><em>Sunkishala</em></h1>
          <p className="intro-copy">
            Developer. Builder. Curious by nature.
            <br />
            Eight landmarks tracing the journey from my first year of engineering to the systems I build today.
          </p>
          <a className="explore-link" href="#journey">
            Begin the journey <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="map-note" aria-hidden="true">
          <span className="map-note-line" />
          <span>FIELD NOTES</span>
          <strong>01 / 08</strong>
        </div>
        <WaterLinks links={fallbackData.socialLinks} />
      </section>

      <section className="journey" id="journey">
        <div className="section-heading">
          <p className="eyebrow"><span /> THE JOURNEY SO FAR</p>
          <h2>Landmarks along the way</h2>
          <p>Choose a marker or a field note to open the full story behind it.</p>
        </div>

        <div className="milestone-list">
          {locations.map((location) => (
            <article
              className={`milestone ${activeId === location.id ? 'selected' : ''}`}
              id={location.id}
              key={location.id}
              role="link"
              tabIndex={0}
              aria-label={`Open ${location.title} detail page`}
              onClick={() => openLocation(location.id)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  openLocation(location.id);
                }
              }}
              onMouseEnter={() => setActiveId(location.id)}
              onFocus={() => setActiveId(location.id)}
            >
              <span className="milestone-number">{location.number}</span>
              <div className="milestone-copy">
                <p className="eyebrow">{location.category} <span>·</span> {location.year}</p>
                <h3>{location.title}</h3>
                <p className="milestone-description">{location.summary}</p>
                <span className="milestone-cta">Open field journal <span aria-hidden="true">↗</span></span>
              </div>
              <span className="milestone-open" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <footer id="contact">
        <p className="eyebrow"><span /> THE MAP IS STILL UNFOLDING</p>
        <h2>There is more to discover.</h2>
        <p>New work will add new places to this map.</p>
        <button className="castle-gate" onClick={openMediumCastle}>
          <span className="castle-gate-icon" aria-hidden="true">♜</span>
          <span><small>THE WRITER’S KEEP</small><strong>Enter the castle of stories</strong><em>Medium articles & chapters ↗</em></span>
        </button>
        <a className="footer-link" href="#top">Return to the beginning <span aria-hidden="true">↑</span></a>
        <small>© {new Date().getFullYear()} Akhil Sreeram Sunkishala</small>
      </footer>
    </main>
  );
}
