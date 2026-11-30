import React, { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth, db } from "./firebase";
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where
} from "firebase/firestore";
import Auth from "./Auth";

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
    11: ["Sets", "Relations and Functions", "Trigonometric Functions", "Complex Numbers", "Linear Inequalities", "Permutations and Combinations", "Binomial Theorem", "Sequences and Series", "Straight Lines", "Conic Sections", "Introduction to 3D Geometry", "Limits and Derivatives", "Statistics", "Probability"],
    12: ["Relations and Functions", "Inverse Trigonometric Functions", "Matrices", "Determinants", "Continuity and Differentiability", "Applications of Derivatives", "Integrals", "Applications of Integrals", "Differential Equations", "Vector Algebra", "Three Dimensional Geometry", "Linear Programming", "Probability"]
  }
};

const subjects = [
  { name: "Physics", icon: "⚡" },
  { name: "Chemistry", icon: "🧪" },
  { name: "Mathematics", icon: "📐" }
];

function App() {
  const [user, setUser] = useState(undefined);
  const isAdmin = user?.uid === "ydBpmfi7h7Oe6rSTdb1wZYPUqEq1";
  const [active, setActive] = useState("home");
  const [selectedClass, setSelectedClass] = useState(11);
  const [subject, setSubject] = useState("Physics");
  const [chapter, setChapter] = useState("");
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("Notes");
  const [completed, setCompleted] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoutLoading, setLogoutLoading] = useState(false);
  const [materialTitle, setMaterialTitle] = useState("");
const [materialSubject, setMaterialSubject] = useState("Physics");
const [materialClass, setMaterialClass] = useState("11");
const [materialChapter, setMaterialChapter] = useState("");
  const [materials, setMaterials] = useState([]);
  const [editingMaterial, setEditingMaterial] = useState(null);
const [editTitle, setEditTitle] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, setUser);
    return unsubscribe;
  }, []);
  useEffect(() => {
  if (!isAdmin) return;

  const loadMaterials = async () => {
    try {
      const snapshot = await getDocs(
        collection(db, "study_materials")
      );

      const materialList = snapshot.docs.map((item) => ({
        id: item.id,
        ...item.data()
      }));

      setMaterials(materialList);
    } catch (error) {
      console.error("Error loading materials:", error);
    }
  };

  loadMaterials();
}, [isAdmin]);

  const goTo = (page) => {
    setActive(page);
    setChapter("");
    setMenuOpen(false);
  };

  const toggleComplete = (name) => {
    setCompleted((old) =>
      old.includes(name)
        ? old.filter((item) => item !== name)
        : [...old, name]
    );
  };

  const toggleBookmark = (name) => {
    setBookmarks((old) =>
      old.includes(name)
        ? old.filter((item) => item !== name)
        : [...old, name]
    );
  };

  const handleLogout = async () => {
  try {
    setLogoutLoading(true);
    await signOut(auth);
  } catch (error) {
    alert("Logout failed. Please try again.");
    setLogoutLoading(false);
  }
};

const handleAddMaterial = async () => {
  if (!materialTitle.trim() || !materialChapter.trim()) {
    alert("Please enter material title and chapter.");
    return;
  }

  try {
    await addDoc(collection(db, "study_materials"), {
      title: materialTitle.trim(),
      subject: materialSubject,
      class: materialClass,
      chapter: materialChapter.trim(),
      isPublished: false,
      createdAt: new Date()
    });

    alert("Material saved successfully!");

    setMaterialTitle("");
    setMaterialChapter("");
  } catch (error) {
    console.error(error);
    alert("Could not save material. Please try again.");
  }
};
  const handleTogglePublish = async (item) => {
  try {
    await updateDoc(
      doc(db, "study_materials", item.id),
      {
        isPublished: !item.isPublished
      }
    );

    setMaterials((previous) =>
      previous.map((material) =>
        material.id === item.id
          ? { ...material, isPublished: !material.isPublished }
          : material
      )
    );

    alert(
      item.isPublished
        ? "Material unpublished!"
        : "Material published successfully!"
    );
  } catch (error) {
    console.error(error);
    alert("Could not update material.");
  }
};
  const handleEditMaterial = async () => {
    const handleDeleteMaterial = async (item) => {
  const confirmDelete = window.confirm(
    alert("Delete function is running!");
    `Are you sure you want to delete "${item.title}"?`
  );

  if (!confirmDelete) return;

  try {
    await deleteDoc(
      doc(db, "study_materials", item.id)
    );

    setMaterials((previous) =>
      previous.filter((material) => material.id !== item.id)
    );

    alert("Material deleted successfully!");
  } catch (error) {
    console.error(error);
    alert("Could not delete material.");
  }
};
  if (!editTitle.trim() || !editingMaterial) {
    alert("Please enter a title.");
    return;
  }

  try {
    await updateDoc(
      doc(db, "study_materials", editingMaterial.id),
      {
        title: editTitle.trim()
      }
    );

    setMaterials((previous) =>
      previous.map((item) =>
        item.id === editingMaterial.id
          ? { ...item, title: editTitle.trim() }
          : item
      )
    );

    setEditingMaterial(null);
    setEditTitle("");

    alert("Material updated successfully!");
  } catch (error) {
    console.error(error);
    alert("Could not update material.");
  }
};
  const totalChapters = Object.values(chapters).reduce(
    (sum, item) => sum + item[11].length + item[12].length,
    0
  );

  const progress = Math.round(
    (completed.length / totalChapters) * 100
  );

  const allChapters = chapters[subject][selectedClass];

  const filtered = allChapters.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  if (user === undefined) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#080817",
        color: "#f2c96d",
        fontFamily: "Arial"
      }}>
        Loading THE STUDY HUB...
      </div>
    );
  }

  if (!user) return <Auth />;

  return (
    <div className="app">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Outfit:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; background: #080817; color: #f5f3ff; font-family: 'DM Sans', sans-serif; }
        button,input { font: inherit; }
        button { cursor: pointer; }
        .app { min-height: 100vh; padding-bottom: 90px; background: radial-gradient(ellipse at 50% 0%, #251447 0%, #0b0a1c 45%, #080817 100%); }
        .topbar { height: 72px; display: flex; align-items: center; justify-content: space-between; padding: 0 6%; border-bottom: 1px solid #ffffff12; background: #0b0a1cdd; position: sticky; top: 0; z-index: 5; backdrop-filter: blur(16px); }
        .brand { font: 800 21px Outfit; color: #f2c96d; }
        .brand small { display: block; color: #a7a2b9; font: 10px 'DM Sans'; letter-spacing: 2px; margin-top: 2px; }
        .top-actions { display: flex; gap: 10px; }
        .icon-btn { background: #ffffff0c; border: 1px solid #ffffff18; color: white; padding: 10px 13px; border-radius: 12px; }
        .container { width: min(1120px, 92%); margin: auto; padding-top: 28px; }
        .welcome { padding: 28px; border-radius: 24px; background: linear-gradient(120deg,#32185d,#17152f 65%,#292044); border: 1px solid #a77bff40; position: relative; overflow: hidden; }
        .welcome:after { content: "♛"; position: absolute; right: 35px; top: 5px; font-size: 115px; color: #ffffff0b; }
        .eyebrow { color: #e5bd69; font-size: 11px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; }
        h1,h2,h3 { font-family: Outfit,sans-serif; }
        .welcome h1 { font-size: clamp(26px,5vw,38px); margin: 12px 0 8px; }
        .muted { color: #aaa6bd; line-height: 1.6; }
        .gold { color: #f2c96d; }
        .section-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin: 28px 0 15px; }
        .section-head h2 { margin: 0; font-size: 21px; }
        .grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 15px; }
        .card,.panel { background: #151428; border: 1px solid #ffffff12; border-radius: 18px; padding: 20px; }
        .subject-card { text-align: left; color: white; width: 100%; transition: .2s; }
        .subject-card:hover,.chapter-row:hover,.test-row:hover { border-color: #a77bff88; transform: translateY(-2px); }
        .subject-icon { font-size: 29px; }
        .subject-card h3 { margin: 12px 0 5px; }
        .small { font-size: 12px; color: #aaa6bd; }
        .stat-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 12px; margin-top: 16px; }
        .stat { background: #ffffff0a; border: 1px solid #ffffff12; border-radius: 14px; padding: 15px; }
        .stat strong { display: block; font: 700 25px Outfit; color: #f2c96d; margin-bottom: 5px; }
        .nav-tabs { display: flex; gap: 8px; flex-wrap: wrap; margin: 20px 0; }
        .pill { background: #ffffff0a; color: #bdb8cf; border: 1px solid #ffffff16; border-radius: 30px; padding: 10px 17px; }
        .pill.active { background: #7041ba; color: white; border-color: #a77bff; }
        .search { width: 100%; padding: 14px 16px; background: #121124; border: 1px solid #ffffff20; color: white; border-radius: 13px; outline: none; margin: 14px 0; }
        .chapter-list { display: grid; gap: 9px; }
        .chapter-row,.test-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 15px; background: #151428; border: 1px solid #ffffff12; border-radius: 13px; color: white; text-align: left; width: 100%; }
        .chapter-row strong { font-size: 14px; }
        .chapter-row small { display: block; color: #aaa6bd; margin-top: 5px; }
        .action { border: 0; border-radius: 12px; padding: 12px 17px; background: linear-gradient(110deg,#8050d4,#55339d); color: white; font-weight: 700; }
        .action.secondary { background: #ffffff0d; border: 1px solid #ffffff20; }
        .chapter-detail { margin-top: 16px; }
        .detail-tabs { display: flex; gap: 9px; margin: 17px 0; flex-wrap: wrap; }
        .placeholder { border: 1px dashed #ffffff30; border-radius: 15px; padding: 24px; color: #aaa6bd; line-height: 1.7; }
        .bottom-nav { position: fixed; bottom: 0; left: 0; right: 0; display: flex; justify-content: center; background: #100f22f5; border-top: 1px solid #ffffff18; z-index: 10; backdrop-filter: blur(18px); }
        .nav-item { flex: 1; max-width: 180px; border: 0; background: transparent; color: #89849e; padding: 12px 4px 10px; font-size: 11px; }
        .nav-item span { display: block; font-size: 20px; margin-bottom: 4px; }
        .nav-item.active { color: #f2c96d; }
        .test-row h3 { margin: 0 0 5px; font-size: 15px; }
        .test-row p { margin: 0; color: #aaa6bd; font-size: 12px; }
        .profile-avatar { width: 70px; height: 70px; display: grid; place-items: center; border-radius: 50%; background: linear-gradient(135deg,#8050d4,#f2c96d); font-size: 30px; margin-bottom: 15px; }
        .back { margin-bottom: 15px; }
        @media(max-width:650px) {
          .topbar { padding: 0 4%; height: 64px; }
          .brand { font-size: 17px; }
          .container { width: 92%; padding-top: 18px; }
          .welcome { padding: 22px; }
          .welcome:after { right: 12px; font-size: 80px; }
          .grid { grid-template-columns: 1fr; }
          .stat-grid { grid-template-columns: repeat(3,1fr); gap: 7px; }
          .stat { padding: 11px 8px; }
          .stat strong { font-size: 20px; }
          .nav-item { font-size: 10px; }
        }
      `}</style>

      <header className="topbar">
        <div className="brand">
          ♛ THE STUDY HUB
          <small>PREPARE SMART. ACHIEVE EXCELLENCE.</small>
        </div>
<div className="top-actions">
  {isAdmin && (
    <button
      className="icon-btn"
      onClick={() => goTo("admin")}
    >
      👑 Admin
    </button>
  )}

  <button
    className="icon-btn"
    onClick={() => goTo("profile")}
  >
    👤
  </button>

  <button
    className="icon-btn"
    onClick={() => setMenuOpen(!menuOpen)}
  >
    ☰
  </button>
</div>
      </header>

      {menuOpen && (
        <div className="container">
          <div className="panel nav-tabs">
            {["home","study","practice","tests","profile"].map((page) => (
              <button className="pill" key={page} onClick={() => goTo(page)}>
                {page.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      )}

      <main className="container">
        {active === "home" && (
          <>
            <section className="welcome">
              <div className="eyebrow">YOUR LEARNING COMMAND CENTER</div>
              <h1>Welcome, <span className="gold">{user.displayName || "Student"}</span></h1>
              <p className="muted">Your journey towards JEE excellence starts here.</p>
              <button className="action" onClick={() => goTo("study")}>Explore Study Hub →</button>
            </section>

            <div className="stat-grid">
              <div className="stat"><strong>{completed.length}</strong><span className="small">Chapters done</span></div>
              <div className="stat"><strong>{progress}%</strong><span className="small">Syllabus progress</span></div>
              <div className="stat"><strong>{bookmarks.length}</strong><span className="small">Bookmarks</span></div>
            </div>

            <div className="section-head"><h2>Study Subjects</h2></div>
            <div className="grid">
              {subjects.map((item) => (
                <button className="card subject-card" key={item.name} onClick={() => { setSubject(item.name); goTo("study"); }}>
                  <div className="subject-icon">{item.icon}</div>
                  <h3>{item.name}</h3>
                  <div className="small">Class 11 & 12 · Chapter-wise learning</div>
                  <p className="gold">Explore chapters →</p>
                </button>
              ))}
            </div>

            <div className="section-head"><h2>Quick Access</h2></div>
            <div className="grid">
              <button className="card subject-card" onClick={() => goTo("practice")}><div className="subject-icon">🎯</div><h3>Practice Arena</h3><p className="small">Prepare with focused practice</p></button>
              <button className="card subject-card" onClick={() => goTo("tests")}><div className="subject-icon">📝</div><h3>Mock Tests</h3><p className="small">Explore test series</p></button>
              <button className="card subject-card" onClick={() => goTo("profile")}><div className="subject-icon">👤</div><h3>My Profile</h3><p className="small">View your learning progress</p></button>
            </div>
          </>
        )}

        {active === "study" && (
       <>
      <div className="panel">
  <div className="eyebrow">PUBLISHED RESOURCES</div>
  <h2>Study Materials</h2>

  {materials.filter((item) => item.isPublished).length === 0 ? (
    <p className="muted">Abhi koi material published nahi hai.</p>
  ) : (
    materials
      .filter((item) => item.isPublished)
      .map((item) => (
        <div className="chapter-row" key={item.id}>
          <div>
            <strong>{item.title}</strong>
            <small>
              {item.subject} · Class {item.class} · {item.chapter}
            </small>
          </div>
        </div>
      ))
  )}
</div>
            <div className="eyebrow">LEARN · REVISE · MASTER</div>
            <h1>Study Hub</h1>
            <p className="muted">Choose your class, subject and chapter.</p>

            {!chapter ? (
              <>
                <div className="nav-tabs">
                  {[11,12].map((value) => (
                    <button key={value} className={`pill ${selectedClass === value ? "active" : ""}`} onClick={() => { setSelectedClass(value); setSearch(""); }}>
                      Class {value}
                    </button>
                  ))}
                </div>

                <div className="grid">
                  {subjects.map((item) => (
                    <button key={item.name} className={`card subject-card ${subject === item.name ? "active" : ""}`} onClick={() => setSubject(item.name)}>
                      <div className="subject-icon">{item.icon}</div>
                      <h3>{item.name}</h3>
                      <div className="small">{chapters[item.name][selectedClass].length} chapters</div>
                    </button>
                  ))}
                </div>

                <div className="section-head"><h2>{subject} · Class {selectedClass}</h2></div>
                <input className="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search chapters..." />

                <div className="chapter-list">
                  {filtered.map((name,index) => (
                    <button className="chapter-row" key={name} onClick={() => setChapter(name)}>
                      <div>
                        <strong>{index + 1}. {name}</strong>
                        <small>{completed.includes(name) ? "✓ Completed" : "Open chapter resources"}</small>
                      </div>
                      <span className="gold">→</span>
                    </button>
                  ))}
                  {filtered.length === 0 && <div className="placeholder">No chapters found. Try another search.</div>}
                </div>
              </>
            ) : (
              <div className="panel chapter-detail">
                <button className="pill back" onClick={() => setChapter("")}>← Back to chapters</button>
                <div className="eyebrow">{subject} · CLASS {selectedClass}</div>
                <h2>{chapter}</h2>
                <div className="detail-tabs">
                  {["Notes","Formulas","Practice"].map((value) => (
                    <button className={`pill ${tab === value ? "active" : ""}`} key={value} onClick={() => setTab(value)}>{value}</button>
                  ))}
                </div>
                <div className="placeholder">
                  {tab === "Notes" && "Chapter notes will appear here when study material is uploaded by the admin."}
                  {tab === "Formulas" && "Important formulas and revision sheets will appear here when added."}
                  {tab === "Practice" && "Chapter-wise practice questions will appear here when the question bank is ready."}
                  <p className="gold">Study material coming soon.</p>
                </div>
                <div className="nav-tabs">
                  <button className="action" onClick={() => toggleComplete(chapter)}>
                    {completed.includes(chapter) ? "✓ Completed" : "Mark as Complete"}
                  </button>
                  <button className="action secondary" onClick={() => toggleBookmark(chapter)}>
                    {bookmarks.includes(chapter) ? "★ Bookmarked" : "☆ Bookmark"}
                  </button>
                </div>
              </div>
            )}
          </>
        )}
        {active === "admin" && isAdmin && (
  <>
    <div className="eyebrow">OWNER CONTROL</div>
    <h1>Admin Panel 👑</h1>
    <p className="muted">Manage your Study Hub content.</p>

    <div className="panel">
      <h2>Add Study Material</h2>

      <input
        className="search"
        placeholder="Material title"
        value={materialTitle}
        onChange={(e) => setMaterialTitle(e.target.value)}
      />

      <select
        className="search"
        value={materialSubject}
        onChange={(e) => setMaterialSubject(e.target.value)}
      >
        <option>Physics</option>
        <option>Chemistry</option>
        <option>Mathematics</option>
      </select>

      <select
        className="search"
        value={materialClass}
        onChange={(e) => setMaterialClass(e.target.value)}
      >
        <option value="11">Class 11</option>
        <option value="12">Class 12</option>
      </select>

      <input
        className="search"
        placeholder="Chapter name"
        value={materialChapter}
        onChange={(e) => setMaterialChapter(e.target.value)}
      />

      <button
        className="action"
        onClick={handleAddMaterial}
      >
        Save Material
      </button>

      <p className="small">
        New materials are saved as unpublished by default.
      </p>
    </div>
    <div className="section-head">
  <h2>Saved Materials ({materials.length})</h2>
</div>
{editingMaterial && (
  <div className="panel">
    <h3>Edit Material ✏️</h3>

    <input
      className="search"
      value={editTitle}
      onChange={(e) => setEditTitle(e.target.value)}
      placeholder="Material title"
    />

    <button className="action" onClick={handleEditMaterial}>
      Save Changes
    </button>

    <button
      className="action"
      onClick={() => {
        setEditingMaterial(null);
        setEditTitle("");
      }}
    >
      Cancel
    </button>
  </div>
)}
<div className="chapter-list">
  {materials.length === 0 ? (
    <p className="muted">No materials found.</p>
  ) : (
materials.map((item) => (
  <div className="chapter-row" key={item.id}>
    <div>
      <strong>{item.title}</strong>

      <small>
        {item.subject} · Class {item.class} · {item.chapter}
      </small>

      <small>
        Status: {item.isPublished ? "Published" : "Unpublished"}
      </small>

      <button
        className="action"
        onClick={() => {
          setEditingMaterial(item);
          setEditTitle(item.title);
        }}
      >
        ✏️ Edit
      </button>

      <button
        className="action"
        onClick={() => handleDeleteMaterial(item)}
      >
        🗑️ Delete
      </button>

      <button
        className="action"
        onClick={() => handleTogglePublish(item)}
      >
        {item.isPublished ? "Unpublish" : "Publish"}
      </button>
    </div>
  </div>
))
  )}
</div>
  </>
)}
        {active === "practice" && (
          <>
            <div className="eyebrow">PRACTICE ARENA</div>
            <h1>Practice & Improve</h1>
            <p className="muted">
              Sharpen your concepts with regular practice.
            </p>

            <div className="stat-grid">
              <div className="stat">
                <strong>{completed.length}</strong>
                <span className="small">Completed</span>
              </div>
              <div className="stat">
                <strong>{bookmarks.length}</strong>
                <span className="small">Bookmarks</span>
              </div>
              <div className="stat">
                <strong>{progress}%</strong>
                <span className="small">Progress</span>
              </div>
            </div>

            <div className="section-head">
              <h2>Choose Class</h2>
            </div>

            <div className="nav-tabs">
              {[11, 12].map((value) => (
                <button
                  key={value}
                  className={`pill ${selectedClass === value ? "active" : ""}`}
                  onClick={() => setSelectedClass(value)}
                >
                  Class {value}
                </button>
              ))}
            </div>

            <div className="section-head">
              <h2>Choose Subject</h2>
            </div>

            <div className="grid">
              {subjects.map((item) => (
                <button
                  key={item.name}
                  className={`card subject-card ${subject === item.name ? "active" : ""}`}
                  onClick={() => {
                    setSubject(item.name);
                    setChapter("");
                  }}
                >
                  <span className="subject-icon">{item.icon}</span>
                  <h3>{item.name}</h3>
                  <p className="small">
                    {chapters[item.name][selectedClass].length} Chapters
                  </p>
                </button>
              ))}
            </div>

            <div className="section-head">
              <h2>{subject} · Class {selectedClass}</h2>
            </div>

            <input
              className="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search practice chapters..."
            />

            <div className="chapter-list">
              {chapters[subject][selectedClass]
                .filter((item) =>
                  item.toLowerCase().includes(search.toLowerCase())
                )
                .map((item, index) => (
                  <div className="chapter-row" key={item}>
                    <div>
                      <strong>{index + 1}. {item}</strong>
                      <small>JEE Main + Advanced Practice</small>
                    </div>
                    <button
                      className="action"
                      onClick={() => {
                        setChapter(item);
                        setTab("practice");
                      }}
                    >
                      Select
                    </button>
                  </div>
                ))}
            </div>

            {chapter && (
              <div className="panel chapter-detail">
                <div className="eyebrow">SELECTED CHAPTER</div>
                <h2>{chapter}</h2>
                <p className="muted">
                  Chapter-wise questions will appear here after question-bank integration.
                </p>
                <p className="small">
                  Sample interface — actual questions are not added yet.
                </p>
                <button
                  className="action secondary"
                  onClick={() => setChapter("")}
                >
                  ← Back to chapters
                </button>
              </div>
            )}
          </>
        )}
        {active === "tests" && (
          <section className="page">
            <div className="page-heading">
              <span className="eyebrow">MOCK TEST CENTER</span>
              <h1>Test Yourself</h1>
              <p>Prepare for the real exam with a smart test routine.</p>
            </div>

            <div className="hero-card">
              <span className="eyebrow">JEE MAIN</span>
              <h2>Full Length Mock Test</h2>
              <p>Practice a complete exam-style test.</p>
              <div className="test-details">
                <span>Duration: 3 Hours</span>
                <span>Questions: 75</span>
                <span>Maximum Marks: 300</span>
              </div>
              <button
                className="primary-btn"
                onClick={() => alert("Mock tests will be available after test engine integration.")}
              >
                Start Mock Test
              </button>
            </div>

            <div className="test-card">
              <span className="eyebrow">JEE ADVANCED</span>
              <h2>Advanced Practice Test</h2>
              <p>Challenge yourself with advanced-level questions.</p>
              <p className="small">Sample test card — actual questions are not added yet.</p>
              <button
                className="secondary-btn"
                onClick={() => alert("JEE Advanced test engine is coming soon.")}
              >
                Explore Test
              </button>
            </div>

            <div className="section-title">
              <h2>Test History</h2>
            </div>
            <div className="empty-state">
              <span>📊</span>
              <h3>No tests attempted yet</h3>
              <p>Your test results and performance analysis will appear here.</p>
            </div>
          </section>
        )}

        {active === "profile" && (
          <section className="page">
            <div className="page-heading">
              <span className="eyebrow">YOUR ACCOUNT</span>
              <h1>My Profile</h1>
              <p>Manage your study account and progress.</p>
            </div>

            <div className="profile-card">
              <div className="avatar">
                {(user?.displayName || user?.email || "S").charAt(0).toUpperCase()}
              </div>
              <h2>{user?.displayName || "Student"}</h2>
              <p>{user?.email}</p>
              <span className="status-pill">Logged In</span>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <span>Completed</span>
                <h2>{completed.length}</h2>
              </div>
              <div className="stat-card">
                <span>Bookmarks</span>
                <h2>{bookmarks.length}</h2>
              </div>
            </div>

            <div className="section-title">
              <h2>Account Settings</h2>
            </div>

            <div className="settings-list">
              <div className="setting-item">
                <span>📧 Email</span>
                <strong>{user?.email}</strong>
              </div>
              <div className="setting-item">
                <span>🎯 Target Exam</span>
                <strong>JEE Main + Advanced</strong>
              </div>
              <div className="setting-item">
                <span>📚 Preparation</span>
                <strong>Class 11 & 12</strong>
              </div>
            </div>

            <button
              className="danger-btn"
              onClick={handleLogout}
              disabled={logoutLoading}
            >
              {logoutLoading ? "Logging out..." : "Log Out"}
            </button>
          </section>
        )}

        <p
          className="small"
          style={{ textAlign: "center", marginTop: 35 }}
        >
          ♛ THE STUDY HUB · Prepare Smart. Practice Hard. Achieve Excellence.
        </p>
      </main>

      <nav className="bottom-nav">
        {[
          ["home", "⌂", "Home"],
          ["study", "📚", "Study"],
          ["practice", "✍️", "Practice"],
          ["tests", "📝", "Tests"],
          ["profile", "♙", "Profile"],
        ].map(([page, icon, label]) => (
          <button
            key={page}
            className={`nav-item ${active === page ? "active" : ""}`}
            onClick={() => goTo(page)}
          >
            <span>{icon}</span>
            <small>{label}</small>
          </button>
        ))}
      </nav>
    </div>
  );
}

export default App;
