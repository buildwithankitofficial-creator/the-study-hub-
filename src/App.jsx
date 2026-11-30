import { useState } from "react";
import {
  BookOpen, Atom, FlaskConical, Calculator, Trophy,
  Target, UserRound, Bell, Search, ChevronRight,
  Play, Clock3, Flame, Menu, X, CalendarDays,
  ChartNoAxesCombined, Bookmark, CheckCircle2
} from "lucide-react";

const subjects = [
  { name: "Physics", icon: Atom, chapters: 28, color: "#a78bfa" },
  { name: "Chemistry", icon: FlaskConical, chapters: 24, color: "#fbbf24" },
  { name: "Mathematics", icon: Calculator, chapters: 30, color: "#67e8f9" }
];

const navItems = [
  { id: "home", label: "Home", icon: BookOpen },
  { id: "study", label: "Study", icon: Atom },
  { id: "practice", label: "Practice", icon: Target },
  { id: "tests", label: "Mock Tests", icon: Trophy },
  { id: "profile", label: "Profile", icon: UserRound }
];

function App() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const goTo = (page) => {
    setActive(page);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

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
        body { margin: 0; background: #090817; color: #f8f7ff; font-family: Inter, sans-serif; }
        button, input { font: inherit; }
        button { cursor: pointer; }
        .app-shell { min-height: 100vh; padding-bottom: 95px; background: radial-gradient(ellipse at 50% 0%, #24164b 0%, #090817 48%); }
        .topbar { height: 76px; padding: 0 6%; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #ffffff12; background: #0b0919d9; position: sticky; top: 0; z-index: 10; backdrop-filter: blur(15px); }
        .brand { display: flex; gap: 11px; align-items: center; font-weight: 900; letter-spacing: .5px; }
        .crown { color: #f4c96b; font-size: 29px; }
        .brand small { display: block; font-size: 9px; color: #a9a3bc; letter-spacing: 2px; margin-top: 3px; }
        .top-actions { display: flex; align-items: center; gap: 12px; }
        .icon-btn { background: #ffffff0b; border: 1px solid #ffffff18; color: white; width: 40px; height: 40px; border-radius: 13px; display: grid; place-items: center; }
        .page { width: min(1120px, 90%); margin: 34px auto; }
        .eyebrow { color: #d6b76b; font-size: 11px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; }
        h1 { font-size: clamp(27px, 5vw, 42px); margin: 9px 0; letter-spacing: -1.5px; }
        .muted { color: #aaa5bd; line-height: 1.7; font-size: 13px; }
        .hero { padding: 30px; border: 1px solid #a78bfa35; border-radius: 25px; background: linear-gradient(120deg, #27164d, #17112e 70%, #17102a); position: relative; overflow: hidden; }
        .hero:after { content: "♛"; position: absolute; right: 35px; top: 10px; font-size: 130px; color: #ffffff09; }
        .gold { color: #f4c96b; }
        .primary-btn { background: linear-gradient(110deg, #a78bfa, #7045d5); border: 0; border-radius: 12px; color: white; font-weight: 800; padding: 13px 18px; margin-top: 16px; box-shadow: 0 7px 25px #8659e733; }
        .section-head { display: flex; justify-content: space-between; align-items: center; margin: 29px 0 15px; gap: 10px; }
        .section-head h2 { font-size: 18px; margin: 0; }
        .text-btn { background: none; border: 0; color: #c4a8ff; font-size: 12px; font-weight: 700; }
        .stats { display: grid; grid-template-columns: repeat(4,1fr); gap: 13px; margin-top: 18px; }
        .stat, .panel, .subject-card, .action-card { background: #151226; border: 1px solid #ffffff12; border-radius: 18px; padding: 18px; }
        .stat strong { display: block; font-size: 24px; margin: 10px 0 4px; }
        .stat span { color: #aaa5bd; font-size: 11px; }
        .stat-icon { color: #c4a8ff; }
        .subject-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 14px; }
        .subject-card { cursor: pointer; transition: .2s; }
        .subject-card:hover, .action-card:hover { transform: translateY(-3px); border-color: #a78bfa70; }
        .subject-icon { width: 43px; height: 43px; display: grid; place-items: center; border-radius: 14px; background: #a78bfa18; margin-bottom: 16px; }
        .subject-card h3 { margin: 0 0 7px; font-size: 16px; }
        .subject-card p { color: #aaa5bd; font-size: 11px; margin: 0; }
        .action-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 13px; }
        .action-card { cursor: pointer; text-align: left; color: white; transition: .2s; }
        .action-card h3 { font-size: 14px; margin: 13px 0 6px; }
        .action-card p { font-size: 11px; color: #aaa5bd; line-height: 1.6; margin: 0; }
        .progress { height: 7px; background: #ffffff14; border-radius: 20px; overflow: hidden; margin-top: 12px; }
        .progress div { height: 100%; background: linear-gradient(90deg,#a78bfa,#f4c96b); border-radius: 20px; }
        .searchbox { width: 100%; background: #151226; border: 1px solid #ffffff20; border-radius: 13px; padding: 13px; color: white; outline: none; margin: 15px 0; }
        .test-row { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 17px 0; border-bottom: 1px solid #ffffff12; }
        .test-row:last-child { border: 0; }
        .test-row h3 { font-size: 14px; margin: 0 0 6px; }
        .test-row p { color: #aaa5bd; font-size: 11px; margin: 0; }
        .small-btn { background: #8b5cf6; color: white; border: 0; padding: 10px 14px; border-radius: 10px; font-size: 11px; font-weight: 800; white-space: nowrap; }
        .profile-avatar { width: 76px; height: 76px; border-radius: 25px; background: linear-gradient(135deg,#a78bfa,#50319b); display: grid; place-items: center; font-size: 30px; margin-bottom: 15px; }
        .bottom-nav { position: fixed; z-index: 20; bottom: 0; left: 0; width: 100%; display: flex; justify-content: center; background: #100d20ee; border-top: 1px solid #ffffff18; backdrop-filter: blur(18px); padding: 10px 3% max(10px, env(safe-area-inset-bottom)); }
        .nav-inner { width: min(650px,100%); display: flex; justify-content: space-around; }
        .nav-item { background: none; border: 0; color: #89839f; display: flex; flex-direction: column; align-items: center; gap: 5px; font-size: 10px; padding: 5px 10px; }
        .nav-item.active { color: #e5c77b; }
        .nav-item.active svg { filter: drop-shadow(0 0 7px #e5c77b80); }
        .menu-panel { position: absolute; right: 5%; top: 68px; background: #1a1530; border: 1px solid #ffffff22; padding: 10px; border-radius: 15px; width: 190px; box-shadow: 0 15px 40px #0009; }
        .menu-panel button { display: block; width: 100%; background: none; border: 0; color: white; text-align: left; padding: 12px; border-radius: 9px; }
        .menu-panel button:hover { background: #ffffff12; }
        @media(max-width:700px) {
          .topbar { padding: 0 5%; height: 66px; }
          .page { width: 91%; margin: 24px auto; }
          .hero { padding: 23px; }
          .stats { grid-template-columns: repeat(2,1fr); gap: 9px; }
          .stat { padding: 14px; }
          .stat strong { font-size: 21px; }
          .subject-grid { grid-template-columns: 1fr; }
          .subject-card { display: flex; align-items: center; gap: 15px; }
          .subject-icon { margin: 0; flex-shrink: 0; }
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
          <button className="icon-btn" aria-label="Notifications"><Bell size={18} /></button>
          <button className="icon-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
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
            <h1>Prepare Smart.<br /><span className="gold">Achieve Excellence.</span></h1>
            <p className="muted">One focused step every day brings you closer to your goal.</p>
            <button className="primary-btn" onClick={() => goTo("study")}>Explore Study Hub <ChevronRight size={16} /></button>
          </section>

          <div className="stats">
            <div className="stat"><Clock3 className="stat-icon"/><strong>0 hrs</strong><span>Study time today</span></div>
            <div className="stat"><Flame className="stat-icon"/><strong>0 days</strong><span>Current streak</span></div>
            <div className="stat"><CheckCircle2 className="stat-icon"/><strong>0%</strong><span>Syllabus progress</span></div>
            <div className="stat"><Trophy className="stat-icon"/><strong>0</strong><span>Tests completed</span></div>
          </div>

          <div className="section-head"><h2>Study Subjects</h2><button className="text-btn" onClick={() => goTo("study")}>View all →</button></div>
          <div className="subject-grid">
            {subjects.map(s => {
              const Icon = s.icon;
              return <div className="subject-card" key={s.name} onClick={() => goTo("study")}>
                <div className="subject-icon" style={{color:s.color}}><Icon size={23}/></div>
                <div><h3>{s.name}</h3><p>{s.chapters} chapters · Class 11 & 12</p></div>
                <ChevronRight style={{marginLeft:"auto"}} size={18}/>
              </div>;
            })}
          </div>

          <div className="section-head"><h2>Quick Access</h2></div>
          <div className="action-grid">
            <button className="action-card" onClick={() => goTo("practice")}><Target color="#c4a8ff"/><h3>Practice Arena</h3><p>Sharpen your problem-solving skills.</p></button>
            <button className="action-card" onClick={() => goTo("tests")}><Trophy color="#f4c96b"/><h3>Mock Tests</h3><p>Experience exam-style practice.</p></button>
            <button className="action-card" onClick={() => goTo("study")}><Bookmark color="#67e8f9"/><h3>Study Materials</h3><p>Explore notes and formulas.</p></button>
          </div>
        </>}

        {active === "study" && <>
          <p className="muted">Choose a subject to explore its chapters, notes and learning resources.</p>
          <input className="searchbox" placeholder="Search subjects..." value={search} onChange={e => setSearch(e.target.value)}/>
          <div className="subject-grid">
            {subjects.filter(s => s.name.toLowerCase().includes(search.toLowerCase())).map(s => {
              const Icon = s.icon;
              return <div className="subject-card" key={s.name}>
                <div className="subject-icon" style={{color:s.color}}><Icon size={23}/></div>
                <div><h3>{s.name}</h3><p>{s.chapters} chapters · Class 11 & 12</p></div>
                <ChevronRight style={{marginLeft:"auto"}}/>
              </div>;
            })}
          </div>
          <div className="panel" style={{marginTop:20}}>
            <h3>Learning resources</h3>
            <p className="muted">Chapter-wise notes, formula sheets, NCERT resources and video links will be added here.</p>
          </div>
        </>}

        {active === "practice" && <>
          <p className="muted">Build confidence with regular question practice.</p>
          <div className="action-grid">
            <div className="action-card"><Target/><h3>JEE Main PYQs</h3><p>Previous year question practice.</p></div>
            <div className="action-card"><Trophy/><h3>JEE Advanced</h3><p>Challenge yourself with advanced problems.</p></div>
            <div className="action-card"><CalendarDays/><h3>Daily Practice</h3><p>Daily practice sets and DPP.</p></div>
          </div>
          <div className="panel" style={{marginTop:20}}>
            <h3>Practice history</h3>
            <p className="muted">Your attempted questions and performance will appear here.</p>
          </div>
        </>}

        {active === "tests" && <>
          <p className="muted">Prepare for the real exam with timed mock tests.</p>
          <div className="panel">
            <div className="test-row"><div><h3>JEE Main – Full Mock Test</h3><p>180 minutes · Physics, Chemistry, Mathematics</p></div><button className="small-btn">Coming soon</button></div>
            <div className="test-row"><div><h3>JEE Advanced – Mock Test</h3><p>Exam-style practice · Multiple sections</p></div><button className="small-btn">Coming soon</button></div>
            <div className="test-row"><div><h3>Chapter-wise Test</h3><p>Focus on a single chapter or subject</p></div><button className="small-btn">Coming soon</button></div>
          </div>
          <div className="panel" style={{marginTop:18}}>
            <ChartNoAxesCombined color="#c4a8ff"/>
            <h3>Test Analytics</h3>
            <p className="muted">Scores, accuracy, time analysis and improvement insights will appear after tests are implemented.</p>
          </div>
        </>}

        {active === "profile" && <>
          <div className="panel">
            <div className="profile-avatar"><UserRound size={35}/></div>
            <h2>Student Profile</h2>
            <p className="muted">Your account details and preparation preferences.</p>
            <div className="test-row"><span>Exam target</span><strong>JEE Main + Advanced</strong></div>
            <div className="test-row"><span>Class</span><strong>11 / 12</strong></div>
            <div className="test-row"><span>Membership</span><strong className="gold">Free</strong></div>
          </div>
          <p className="muted">Profile editing and secure account settings will be connected with Firebase in a later step.</p>
        </>}
        <p className="muted" style={{textAlign:"center",marginTop:35}}>THE STUDY HUB · Version 1.0 · Sample dashboard</p>
      </main>

      <nav className="bottom-nav">
        <div className="nav-inner">
          {navItems.map(item => {
            const Icon = item.icon;
            return <button key={item.id} className={`nav-item ${active === item.id ? "active" : ""}`} onClick={() => goTo(item.id)}>
              <Icon size={21}/>{item.label}
            </button>;
          })}
        </div>
      </nav>
    </div>
  );
}

export default App;
