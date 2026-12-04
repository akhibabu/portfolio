import { useEffect, useMemo, useState } from 'react';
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

function playWaterDrop() {
  try {
    const audio = new window.AudioContext();
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    const now = audio.currentTime;

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(760, now);
    oscillator.frequency.exponentialRampToValueAtTime(420, now + 0.18);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.23);

    oscillator.connect(gain);
    gain.connect(audio.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.24);
    window.setTimeout(() => {
      void audio.close();
    }, 360);
  } catch {
    // Some browsers or device settings may block Web Audio. The link still works.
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
        <h1>{location.title}</h1>
        <p className="detail-summary">{location.summary}</p>
      </header>

      <div className="detail-facts">
        <section className="fact-card">
          <p className="eyebrow">MY ROLE</p>
          <p>{location.role}</p>
        </section>
        <section className="fact-card">
          <p className="eyebrow">TOOLS & TECHNOLOGIES</p>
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
      })
      .catch(() => {
        // Bundled JSON remains available when the Python API is not running.
      });
  }, []);

  useEffect(() => {
    const syncRoute = () => {
      setActiveLocationId(readLocationFromHash(locations));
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
    setActiveLocationId(null);
    window.setTimeout(() => {
      document.getElementById('top')?.scrollIntoView({ behavior: 'smooth' });
    }, 0);
  };

  if (activeLocation) {
    return (
      <main className="site-shell detail-shell">
        <MapArtwork locations={locations} activeId={activeLocation.id} onSelect={openLocation} />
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
    <main className="site-shell">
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
        <a className="footer-link" href="#top">Return to the beginning <span aria-hidden="true">↑</span></a>
        <small>© {new Date().getFullYear()} Akhil Sreeram Sunkishala</small>
      </footer>
    </main>
  );
}
