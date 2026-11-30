import { useState } from "react";
import {
  BookOpen, Atom, FlaskConical, Calculator, Trophy,
  Target, UserRound, Bell, ChevronRight, Clock3,
  Flame, Menu, X, Bookmark, Search, FileText,
  Sigma, CheckCircle2, ArrowLeft, GraduationCap
} from "lucide-react";

const subjects = [
  { name: "Physics", icon: Atom, color: "#a78bfa" },
  { name: "Chemistry", icon: FlaskConical, color: "#fbbf24" },
  { name: "Mathematics", icon: Calculator, color: "#67e8f9" }
];

const chapters = {
  Physics: {
    11: ["Units and Measurements", "Motion in a Straight Line", "Motion in a Plane", "Laws of Motion", "Work, Energy and Power", "System of Particles", "Rotational Motion", "Gravitation", "Mechanical Properties of Solids", "Mechanical Properties of Fluids", "Thermal Properties of Matter", "Thermodynamics", "Kinetic Theory", "Oscillations", "Waves"],
    12: ["Electric Charges and Fields", "Electrostatic Potential", "Current Electricity", "Moving Charges and Magnetism", "Magnetism and Matter", "Electromagnetic Induction", "Alternating Current", "Electromagnetic Waves", "Ray Optics", "Wave Optics", "Dual Nature of Radiation", "Atoms", "Nuclei", "Semiconductor Electronics"]
  },
  Chemistry: {
    11: ["Some Basic Concepts of Chemistry", "Structure of Atom", "Classification of Elements", "Chemical Bonding", "Chemical Thermodynamics", "Equilibrium", "Redox Reactions", "Organic Chemistry Basics", "Hydrocarbons"],
    12: ["Solutions", "Electrochemistry", "Chemical Kinetics", "d and f Block Elements", "Coordination Compounds", "Haloalkanes and Haloarenes", "Alcohols, Phenols and Ethers", "Aldehydes and Ketones", "Amines", "Biomolecules"]
  },
  Mathematics: {
    11: ["Sets", "Relations and Functions", "Trigonometric Functions", "Complex Numbers", "Linear Inequalities", "Permutations and Combinations", "Binomial Theorem", "Sequences and Series", "Straight Lines", "Conic Sections", "Limits and Derivatives", "Statistics", "Probability"],
    12: ["Relations and Functions", "Inverse Trigonometric Functions", "Matrices", "Determinants", "Continuity and Differentiability", "Applications of Derivatives", "Integrals", "Applications of Integrals", "Differential Equations", "Vector Algebra", "Three Dimensional Geometry", "Linear Programming", "Probability"]
  }
};

const navItems = [
  { id: "home", label: "Home", icon: BookOpen },
  { id: "study", label: "Study", icon: Atom },
  { id: "practice", label: "Practice", icon: Target },
  { id: "tests", label: "Tests", icon: Trophy },
  { id: "profile", label: "Profile", icon: UserRound }
];

function App() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState(11);
  const [selectedSubject, setSelectedSubject] = useState("Physics");
  const [selectedChapter, setSelectedChapter] = useState("");
  const [studyTab, setStudyTab] = useState("notes");
  const [search, setSearch] = useState("");
  const [completed, setCompleted] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);

  const goTo = (page) => {
    setActive(page);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openSubject = (subject) => {
    setSelectedSubject(subject);
    setSelectedChapter("");
  };

  const toggleCompleted = (chapter) => {
    setCompleted(old =>
      old.includes(chapter)
        ? old.filter(item => item !== chapter)
        : [...old, chapter]
    );
  };

  const toggleBookmark = (chapter) => {
    setBookmarks(old =>
      old.includes(chapter)
        ? old.filter(item => item !== chapter)
        : [...old, chapter]
    );
  };

  const filteredChapters = chapters[selectedSubject][selectedClass]
    .filter(ch => ch.toLowerCase().includes(search.toLowerCase()));

  const heading = {
    home: "Your Command Center",
    study: "Explore Study Hub",
    practice: "Practice Arena",
    tests: "Mock Test Center",
    profile: "Your Profile"
  };

  return (
    <div className="app-shell">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; background: #090817; color: #f8f7ff; font-family: Inter,sans-serif; }
        button,input { font: inherit; }
        button { cursor: pointer; }
        .app-shell { min-height: 100vh; padding-bottom: 95px; background: radial-gradient(ellipse at 50% 0%,#24164b 0%,#090817 48%); }
        .topbar { height: 72px; padding: 0 5%; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #ffffff12; background: #0b0919eF; position: sticky; top: 0; z-index: 10; backdrop-filter: blur(15px); }
        .brand { display: flex; gap: 10px; align-items: center; font-weight: 900; letter-spacing: .5px; }
        .crown { color: #f4c96b; font-size: 29px; }
        .brand small { display: block; font-size: 9px; color: #aaa5bd; letter-spacing: 2px; margin-top: 3px; }
        .icon-btn { background: #ffffff0b; border: 1px solid #ffffff18; color: white; width: 40px; height: 40px; border-radius: 13px; display: grid; place-items: center; }
        .top-actions { display: flex; gap: 10px; }
        .page { width: min(1100px,91%); margin: 30px auto; }
        .eyebrow { color: #d6b76b; font-size: 11px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; }
        h1 { font-size: clamp(27px,5vw,40px); margin: 10px 0; letter-spacing: -1.3px; }
        .muted { color: #aaa5bd; line-height: 1.7; font-size: 13px; }
        .gold { color: #f4c96b; }
        .hero { padding: 28px; border: 1px solid #a78bfa35; border-radius: 24px; background: linear-gradient(120deg,#27164d,#17112e 70%,#17102a); }
        .hero h1 { line-height: 1.2; }
        .primary-btn,.small-btn { background: linear-gradient(110deg,#a78bfa,#7045d5); border: 0; border-radius: 11px; color: white; font-weight: 800; padding: 12px 16px; }
        .section-head { display: flex; justify-content: space-between; align-items: center; margin: 27px 0 14px; }
        .section-head h2 { font-size: 18px; margin: 0; }
        .text-btn { background: none; border: 0; color: #c4a8ff; font-size: 12px; font-weight: 700; }
        .stats { display: grid; grid-template-columns: repeat(4,1fr); gap: 12px; margin-top: 17px; }
        .stat,.panel,.subject-card,.action-card { background: #151226; border: 1px solid #ffffff12; border-radius: 17px; padding: 17px; }
        .stat strong { display: block; font-size: 23px; margin: 9px 0 4px; }
        .stat span { color: #aaa5bd; font-size: 11px; }
        .subject-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 13px; }
        .subject-card { display: flex; align-items: center; gap: 13px; cursor: pointer; transition: .2s; color: white; text-align: left; width: 100%; }
        .subject-card:hover,.chapter-card:hover { border-color: #a78bfa80; }
        .subject-icon { width: 43px; height: 43px; display: grid; place-items: center; border-radius: 13px; background: #a78bfa18; flex-shrink: 0; }
        .subject-card h3 { margin: 0 0 6px; font-size: 14px; }
        .subject-card p { margin: 0; color: #aaa5bd; font-size: 11px; }
        .action-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 12px; }
        .action-card { color: white; text-align: left; cursor: pointer; }
        .action-card h3 { font-size: 14px; margin: 12px 0 5px; }
        .action-card p { color: #aaa5bd; font-size: 11px; line-height: 1.6; margin: 0; }
        .class-switch { display: flex; gap: 10px; margin: 20px 0; }
        .class-btn,.tab-btn { border: 1px solid #ffffff20; background: #151226; color: #aaa5bd; border-radius: 11px; padding: 11px 18px; font-weight: 700; }
        .class-btn.active,.tab-btn.active { color: white; background: #7045d5; border-color: #a78bfa; }
        .searchbox { width: 100%; background: #151226; border: 1px solid #ffffff20; border-radius: 12px; padding: 14px; color: white; outline: none; margin: 8px 0 17px; }
        .chapter-list { display: grid; gap: 9px; }
        .chapter-card { display: flex; align-items: center; gap: 12px; background: #151226; border: 1px solid #ffffff12; border-radius: 13px; padding: 14px; color: white; width: 100%; text-align: left; }
        .chapter-number { width: 31px; height: 31px; display: grid; place-items: center; background: #a78bfa1c; border-radius: 9px; color: #c4a8ff; font-size: 12px; font-weight: 800; flex-shrink: 0; }
        .chapter-card strong { font-size: 12px; }
        .chapter-card small { display: block; color: #aaa5bd; margin-top: 4px; font-size: 10px; }
        .progress { height: 7px; background: #ffffff14; border-radius: 20px; overflow: hidden; margin-top: 12px; }
        .progress div { height: 100%; background: linear-gradient(90deg,#a78bfa,#f4c96b); }
        .tabs { display: flex; gap: 8px; flex-wrap: wrap; margin: 20px 0; }
        .resource { background: #151226; border: 1px solid #ffffff12; border-radius: 15px; padding: 18px; margin-top: 12px; }
        .resource h3 { font-size: 15px; margin: 8px 0; }
        .resource p { font-size: 12px; color: #aaa5bd; line-height: 1.7; }
        .test-row { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 16px 0; border-bottom: 1px solid #ffffff12; }
        .test-row:last-child { border: 0; }
        .test-row h3 { font-size: 13px; margin: 0 0 5px; }
        .test-row p { color: #aaa5bd; font-size: 11px; margin: 0; }
        .profile-avatar { width: 72px; height: 72px; border-radius: 23px; background: linear-gradient(135deg,#a78bfa,#50319b); display: grid; place-items: center; margin-bottom: 14px; }
        .bottom-nav { position: fixed; z-index: 20; bottom: 0; left: 0; width: 100%; display: flex; justify-content: center; background: #100d20ee; border-top: 1px solid #ffffff18; backdrop-filter: blur(18px); padding: 10px 3% max(10px,env(safe-area-inset-bottom)); }
        .nav-inner { width: min(650px,100%); display: flex; justify-content: space-around; }
        .nav-item { background: none; border: 0; color: #89839f; display: flex; flex-direction: column; align-items: center; gap: 5px; font-size: 10px; padding: 5px 10px; }
        .nav-item.active { color: #e5c77b; }
        .menu-panel { position: absolute; right: 5%; top: 65px; background: #1a1530; border: 1px solid #ffffff22; padding: 10px; border-radius: 14px; width: 180px; }
        .menu-panel button { display: block; width: 100%; background: none; border: 0; color: white; text-align: left; padding: 11px; }
        @media(max-width:700px) {
          .topbar { height: 65px; }
          .page { margin: 23px auto; }
          .stats { grid-template-columns: repeat(2,1fr); gap: 9px; }
          .stat { padding: 13px; }
          .subject-grid { grid-template-columns: 1fr; }
          .action-grid { grid-template-columns: 1fr 1fr; }
          .nav-item { padding: 5px 3px; font-size: 9px; }
          .nav-item svg { width: 19px; }
        }
      `}</style>

      <header className="topbar">
        <div className="brand">
          <span className="crown">♛</span>
          <div>THE STUDY HUB<small>PREPARE. PRACTICE. EXCEL.</small></div>
        </div>
        <div className="top-actions">
          <button className="icon-btn" aria-label="Notifications"><Bell size={18}/></button>
          <button className="icon-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            {menuOpen ? <X size={18}/> : <Menu size={18}/>}
          </button>
        </div>
        {menuOpen && <div className="menu-panel">
          {navItems.map(item => <button key={item.id} onClick={() => goTo(item.id)}>{item.label}</button>)}
        </div>}
      </header>

      <main className="page">
        <div className="eyebrow">♛ THE STUDY HUB / {active.toUpperCase()}</div>
        <h1>{heading[active]}</h1>

        {active === "home" && <>
          <section className="hero">
            <div className="eyebrow">YOUR JEE JOURNEY STARTS HERE</div>
            <h1>Prepare Smart.<br/><span className="gold">Achieve Excellence.</span></h1>
            <p className="muted">One focused step every day brings you closer to your goal.</p>
            <button className="primary-btn" onClick={() => goTo("study")}>Explore Study Hub <ChevronRight size={15}/></button>
          </section>
          <div className="stats">
            <div className="stat"><Clock3 color="#c4a8ff"/><strong>0 hrs</strong><span>Study time today</span></div>
            <div className="stat"><Flame color="#f4c96b"/><strong>0 days</strong><span>Current streak</span></div>
            <div className="stat"><CheckCircle2 color="#67e8f9"/><strong>{completed.length}</strong><span>Chapters completed</span></div>
            <div className="stat"><Trophy color="#f4c96b"/><strong>0</strong><span>Tests completed</span></div>
          </div>
          <div className="section-head"><h2>Study Subjects</h2><button className="text-btn" onClick={() => goTo("study")}>View all →</button></div>
          <div className="subject-grid">
            {subjects.map(s => {
              const Icon = s.icon;
              return <button className="subject-card" key={s.name} onClick={() => {openSubject(s.name);goTo("study");}}>
                <div className="subject-icon" style={{color:s.color}}><Icon size={22}/></div>
                <div><h3>{s.name}</h3><p>Class 11 & 12</p></div><ChevronRight style={{marginLeft:"auto"}} size={18}/>
              </button>;
            })}
          </div>
          <div className="section-head"><h2>Quick Access</h2></div>
          <div className="action-grid">
            <button className="action-card" onClick={() => goTo("practice")}><Target color="#c4a8ff"/><h3>Practice Arena</h3><p>Sharpen your problem-solving skills.</p></button>
            <button className="action-card" onClick={() => goTo("tests")}><Trophy color="#f4c96b"/><h3>Mock Tests</h3><p>Exam-style practice.</p></button>
            <button className="action-card" onClick={() => goTo("study")}><Bookmark color="#67e8f9"/><h3>Study Materials</h3><p>Explore chapters and resources.</p></button>
          </div>
        </>}

        {active === "study" && <>
          {selectedChapter ? <>
            <button className="text-btn" onClick={() => setSelectedChapter("")}><ArrowLeft size={15}/> Back to chapters</button>
            <div className="panel" style={{marginTop:15}}>
              <div className="eyebrow">{selectedSubject} · CLASS {selectedClass}</div>
              <h2>{selectedChapter}</h2>
              <p className="muted">Chapter learning area</p>
              <div className="tabs">
                <button className={`tab-btn ${studyTab === "notes" ? "active" : ""}`} onClick={() => setStudyTab("notes")}><FileText size={14}/> Notes</button>
                <button className={`tab-btn ${studyTab === "formulas" ? "active" : ""}`} onClick={() => setStudyTab("formulas")}><Sigma size={14}/> Formulas</button>
              </div>
              {studyTab === "notes" ? <div className="resource">
                <FileText color="#c4a8ff"/>
                <h3>Chapter Notes</h3>
                <p>Notes for this chapter will be published here by the Study Hub admin.</p>
                <p className="gold">Resource not uploaded yet.</p>
              </div> : <div className="resource">
                <Sigma color="#f4c96b"/>
                <h3>Formula Sheet</h3>
                <p>Important formulas and quick revision material will be available here.</p>
                <p className="gold">Formula sheet not uploaded yet.</p>
              </div>}
              <button className="primary-btn" onClick={() => toggleCompleted(selectedChapter)}>
                {completed.includes(selectedChapter) ? "Mark as incomplete" : "Mark chapter complete"}
              </button>
              <button className="text-btn" onClick={() => toggleBookmark(selectedChapter)}>
                <Bookmark size={15} fill={bookmarks.includes(selectedChapter) ? "currentColor" : "none"}/>
                {bookmarks.includes(selectedChapter) ? " Bookmarked" : " Add bookmark"}
              </button>
            </div>
          </> : <>
            <p className="muted">Choose your class, subject and chapter to begin learning.</p>
            <div className="class-switch">
              <button className={`class-btn ${selectedClass === 11 ? "active" : ""}`} onClick={() => setSelectedClass(11)}>Class 11</button>
              <button className={`class-btn ${selectedClass === 12 ? "active" : ""}`} onClick={() => setSelectedClass(12)}>Class 12</button>
            </div>
            <div className="subject-grid">
              {subjects.map(s => {
                const Icon = s.icon;
                return <button key={s.name} className="subject-card" style={{borderColor:selectedSubject === s.name ? "#a78bfa" : undefined}} onClick={() => openSubject(s.name)}>
                  <div className="subject-icon" style={{color:s.color}}><Icon size={21}/></div>
                  <div><h3>{s.name}</h3><p>{chapters[s.name][selectedClass].length} chapters</p></div>
                </button>;
              })}
            </div>
            <div className="section-head"><h2>{selectedSubject} · Class {selectedClass}</h2><span className="muted">{chapters[selectedSubject][selectedClass].length} chapters</span></div>
            <input className="searchbox" placeholder="Search chapter..." value={search} onChange={e => setSearch(e.target.value)}/>
            <div className="chapter-list">
              {filteredChapters.map((chapter,index) => <button className="chapter-card" key={chapter} onClick={() => {setSelectedChapter(chapter);setStudyTab("notes");}}>
                <span className="chapter-number">{index+1}</span>
                <span style={{flex:1}}><strong>{chapter}</strong><small>{completed.includes(chapter) ? "Completed" : "Open chapter resources"}</small></span>
                {completed.includes(chapter) ? <CheckCircle2 color="#6ee7b7"/> : <ChevronRight size={18}/>}
              </button>)}
              {filteredChapters.length === 0 && <p className="muted">No chapters found.</p>}
            </div>
            <div className="panel" style={{marginTop:18}}>
              <strong>Chapter progress</strong>
              <p className="muted">{completed.length} chapters marked complete on this device.</p>
              <div className="progress"><div style={{width:`${Math.min(100,completed.length/chapters[selectedSubject][selectedClass].length*100)}%`}}/></div>
            </div>
          </>}
        </>}

        {active === "practice" && <>
          <p className="muted">Practice modules are being prepared. Choose a subject to explore.</p>
          <div className="subject-grid">
            {subjects.map(s => {
              const Icon=s.icon;
              return <button className="subject-card" key={s.name} onClick={() => {openSubject(s.name);goTo("study");}}>
                <div className="subject-icon" style={{color:s.color}}><Icon size={22}/></div>
                <div><h3>{s.name}</h3><p>Chapter-wise learning</p></div><ChevronRight style={{marginLeft:"auto"}}/>
              </button>;
            })}
          </div>
          <div className="panel" style={{marginTop:18}}><h3>Practice Arena</h3><p className="muted">PYQs, DPPs, timed quizzes and detailed solutions will be added in the next development phase.</p></div>
        </>}

        {active === "tests" && <>
          <p className="muted">Mock test system is under development.</p>
          <div className="panel">
            {["JEE Main Full Mock Test","JEE Advanced Mock Test","Chapter-wise Test"].map(name => <div className="test-row" key={name}><div><h3>{name}</h3><p>Test series · Coming soon</p></div><span className="gold">Soon</span></div>)}
          </div>
        </>}

        {active === "profile" && <>
          <div className="panel">
            <div className="profile-avatar"><UserRound
