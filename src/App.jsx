

import { useState } from "react";


function Part1() {
  const [studentName, setStudentName] = useState("");
  const [courseName, setCourseName] = useState("");
  const [year, setYear] = useState("");
  const [output, setOutput] = useState(null);

  function handleRun() {
    if (!studentName || !courseName || !year) return;
    const message = `Welcome ${studentName} to the ${courseName} course.`;
    console.log(message); // actual console.log
    setOutput(message);
  }

  return (
    <div className="part-body">
      <div className="grid-2">
        <div className="field">
          <label>Student Name</label>
          <input
            type="text"
            placeholder="e.g. Alice"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
          />
        </div>
        <div className="field">
          <label>Course Name</label>
          <input
            type="text"
            placeholder="e.g. Frontend Development"
            value={courseName}
            onChange={(e) => setCourseName(e.target.value)}
          />
        </div>
      </div>
      <div className="field">
        <label>Year</label>
        <input
          type="text"
          placeholder="e.g. 2024"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />
      </div>
      <button className="btn" onClick={handleRun}>
        Run → console.log()
      </button>
      <div className="console-out">
        {output ? (
          <span>
            <span className="prompt">&gt; </span>
            {output}
          </span>
        ) : (
          <span className="empty">// output will appear here...</span>
        )}
      </div>
    </div>
  );
}


function Part2() {
  const [changed, setChanged] = useState(false);


  const headingText = changed
    ? "JavaScript is controlling this page!"
    : "Welcome to my website";

  return (
    <div className="part-body">
      <h2
        id="heading"
        className={`dom-heading ${changed ? "changed" : ""}`}
      >
        {headingText}
      </h2>
      <div className="btn-row">
        <button className="btn" onClick={() => setChanged(true)}>
          Click me
        </button>
        <button className="btn outline" onClick={() => setChanged(false)}>
          Reset
        </button>
      </div>
      <div className="note-box">
        <strong>React note:</strong> useState replaces document.getElementById().
        Updating state causes React to re-render the heading automatically.
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   PART 3 — Event Handling
   Concept: addEventListener → onClick in React
───────────────────────────────────────── */
function Part3() {
  const [clicked, setClicked] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  // In vanilla JS this would be:
  // button.addEventListener("click", () => { para.textContent = "You clicked the button!" })
  // In React we use the onClick synthetic event

  function handleClick() {
    setClicked(true);
    setClickCount((prev) => prev + 1);
  }

  return (
    <div className="part-body">
      <button className="btn" onClick={handleClick}>
        Click the button
      </button>
      <p className={`event-para ${clicked ? "visible" : ""}`}>
        {clicked
          ? `You clicked the button! (×${clickCount})`
          : "// waiting for event..."}
      </p>
      <div className="note-box">
        <strong>React note:</strong> onClick=&#123;handleClick&#125; is React's
        equivalent of addEventListener("click", handleClick).
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   PART 4 — Simple Calculator
   Concept: arithmetic operations on user input
───────────────────────────────────────── */
function Part4() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [results, setResults] = useState(null);

  function calculate() {
    const a = parseFloat(num1);
    const b = parseFloat(num2);
    if (isNaN(a) || isNaN(b)) return;

    setResults({
      addition: a + b,
      subtraction: a - b,
      multiplication: a * b,
      division: b !== 0 ? parseFloat((a / b).toFixed(4)) : "Cannot divide by 0",
    });
  }

  return (
    <div className="part-body">
      <div className="grid-2">
        <div className="field">
          <label>Number 1</label>
          <input
            type="number"
            placeholder="e.g. 10"
            value={num1}
            onChange={(e) => setNum1(e.target.value)}
          />
        </div>
        <div className="field">
          <label>Number 2</label>
          <input
            type="number"
            placeholder="e.g. 5"
            value={num2}
            onChange={(e) => setNum2(e.target.value)}
          />
        </div>
      </div>
      <button className="btn" onClick={calculate}>
        Calculate
      </button>

      {results && (
        <div className="calc-results">
          {[
            { label: "Addition", value: results.addition, color: "#2980b9" },
            { label: "Subtraction", value: results.subtraction, color: "#8e44ad" },
            { label: "Multiplication", value: results.multiplication, color: "#1e8449" },
            { label: "Division", value: results.division, color: "#e67e22" },
          ].map((op) => (
            <div className="calc-tile" key={op.label}>
              <div className="calc-op">{op.label}</div>
              <div className="calc-val" style={{ color: op.color }}>
                {String(op.value)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   PART 5 — To-Do List (Mini Project)
   Concept: Add, display, remove, complete tasks
───────────────────────────────────────── */
function Part5() {
  const [inputValue, setInputValue] = useState("");
  const [tasks, setTasks] = useState([
    { id: 1, text: "Study JavaScript", completed: false },
    { id: 2, text: "Finish assignment", completed: false },
    { id: 3, text: "Practice coding", completed: false },
  ]);
  const [nextId, setNextId] = useState(4);

  // Add task
  function addTask() {
    const text = inputValue.trim();
    if (!text) return;
    setTasks((prev) => [...prev, { id: nextId, text, completed: false }]);
    setNextId((n) => n + 1);
    setInputValue("");
  }

  // Remove task
  function removeTask(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  // Toggle completed (bonus)
  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="part-body">
      <div className="todo-input-row">
        <input
          type="text"
          placeholder="Add a new task..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
        />
        <button className="btn" onClick={addTask}>
          Add
        </button>
      </div>

      {tasks.length > 0 ? (
        <div className="todo-list">
          {tasks.map((task) => (
            <div
              key={task.id}
              className={`todo-item ${task.completed ? "completed" : ""}`}
            >
              {/* Bonus: mark as completed */}
              <div
                className={`todo-cb ${task.completed ? "checked" : ""}`}
                onClick={() => toggleTask(task.id)}
              >
                {task.completed && (
                  <svg viewBox="0 0 10 10" width="10" height="10" fill="none"
                    stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="1,5 4,8 9,2" />
                  </svg>
                )}
              </div>
              <span className="todo-text">{task.text}</span>
              <button
                className="todo-del"
                onClick={() => removeTask(task.id)}
                title="Remove task"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="empty-msg">// no tasks yet — add one above</p>
      )}

      {tasks.length > 0 && (
        <p className="todo-count">
          {completedCount} of {tasks.length} completed
        </p>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   Section Wrapper (collapsible)
───────────────────────────────────────── */
function Section({ num, title, sub, badgeClass, children }) {
  const [open, setOpen] = useState(num === 1);

  return (
    <div className="section">
      <div className="section-head" onClick={() => setOpen((o) => !o)}>
        <div className={`part-badge ${badgeClass}`}>P{num}</div>
        <div style={{ flex: 1 }}>
          <div className="section-title">{title}</div>
          <div className="section-sub">{sub}</div>
        </div>
        <span className={`chevron ${open ? "open" : ""}`}>▾</span>
      </div>
      {open && <div className="section-body">{children}</div>}
    </div>
  );
}

/* ─────────────────────────────────────────
   Root App Component
───────────────────────────────────────── */
const PARTS = [
  { num: 1, title: "JavaScript Basics", sub: "Variables & console.log", badge: "badge-1", Component: Part1 },
  { num: 2, title: "DOM Manipulation", sub: "getElementById pattern", badge: "badge-2", Component: Part2 },
  { num: 3, title: "Event Handling", sub: "addEventListener pattern", badge: "badge-3", Component: Part3 },
  { num: 4, title: "Simple Calculator", sub: "Arithmetic operations", badge: "badge-4", Component: Part4 },
  { num: 5, title: "To-Do List", sub: "Mini project — CRUD", badge: "badge-5", Component: Part5 },
];

export default function App() {
  const [filter, setFilter] = useState(0);

  const visible = filter === 0 ? PARTS : PARTS.filter((p) => p.num === filter);

  return (
    <div className="app">
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #f5f2eb; font-family: 'JetBrains Mono', monospace; }

        .app { max-width: 780px; margin: 0 auto; padding: 2.5rem 1.25rem 5rem; }

        .topbar { margin-bottom: 2.5rem; }
        .course-tag { display: inline-block; font-size: 10px; letter-spacing: 0.15em;
          text-transform: uppercase; color: #7a7a9a; background: #fff;
          border: 0.5px solid rgba(26,26,46,0.18); border-radius: 99px; padding: 5px 14px; margin-bottom: 1rem; }
        .page-title { font-family: 'Unbounded', sans-serif; font-size: clamp(22px,5vw,36px);
          font-weight: 900; line-height: 1.1; letter-spacing: -0.03em; }
        .page-title em { font-style: normal; color: #2980b9; }
        .page-sub { font-size: 12px; color: #7a7a9a; margin-top: 0.5rem; }

        .nav { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 2rem; }
        .nav-btn { font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 500;
          border: 0.5px solid rgba(26,26,46,0.18); background: #fff; color: #3d3d5c;
          border-radius: 99px; padding: 6px 16px; cursor: pointer; transition: all 0.18s; }
        .nav-btn:hover, .nav-btn.active { background: #1a1a2e; color: #fff; border-color: #1a1a2e; }

        .section { background: #fff; border: 0.5px solid rgba(26,26,46,0.18);
          border-radius: 16px; margin-bottom: 1.25rem; overflow: hidden; }
        .section-head { display: flex; align-items: center; gap: 14px; padding: 1.1rem 1.4rem;
          border-bottom: 0.5px solid rgba(26,26,46,0.10); cursor: pointer; user-select: none; }
        .part-badge { width: 34px; height: 34px; border-radius: 10px; display: flex;
          align-items: center; justify-content: center; font-family: 'Unbounded', sans-serif;
          font-size: 12px; font-weight: 900; flex-shrink: 0; }
        .section-title { font-family: 'Unbounded', sans-serif; font-size: 13px; font-weight: 700; }
        .section-sub { font-size: 10px; color: #7a7a9a; margin-top: 2px; }
        .chevron { font-size: 12px; color: #7a7a9a; transition: transform 0.2s; }
        .chevron.open { transform: rotate(180deg); }
        .section-body { padding: 1.4rem; }
        .part-body {}

        .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        .field { margin-bottom: 1rem; }
        label { font-size: 11px; font-weight: 500; color: #7a7a9a; display: block;
          margin-bottom: 5px; letter-spacing: 0.05em; text-transform: uppercase; }
        input[type="text"], input[type="number"] { font-family: 'JetBrains Mono', monospace;
          font-size: 13px; background: #f5f2eb; border: 0.5px solid rgba(26,26,46,0.18);
          border-radius: 10px; padding: 10px 14px; color: #1a1a2e; outline: none; width: 100%;
          transition: border-color 0.2s; }
        input:focus { border-color: #1a1a2e; }
        input::placeholder { color: #7a7a9a; }

        .btn { font-family: 'JetBrains Mono', monospace; font-size: 12px; font-weight: 700;
          padding: 10px 20px; border-radius: 10px; border: 0.5px solid #1a1a2e;
          background: #1a1a2e; color: #fff; cursor: pointer; transition: all 0.15s; }
        .btn:hover { opacity: 0.85; }
        .btn.outline { background: transparent; color: #1a1a2e; }
        .btn.outline:hover { background: #1a1a2e; color: #fff; }
        .btn-row { display: flex; gap: 8px; margin-top: 1rem; }

        .console-out { background: #1a1a2e; color: #a8ff78; border-radius: 10px;
          padding: 1rem 1.2rem; font-size: 12px; line-height: 1.7; margin-top: 1rem;
          min-height: 54px; white-space: pre-wrap; }
        .console-out .prompt { color: #5eead4; }
        .console-out .empty { color: rgba(168,255,120,0.35); font-style: italic; }

        .note-box { background: #f5f2eb; border: 0.5px solid rgba(26,26,46,0.18);
          border-radius: 10px; padding: 0.85rem 1rem; font-size: 12px; margin-top: 1rem;
          color: #7a7a9a; line-height: 1.6; }
        .note-box strong { color: #1a1a2e; font-weight: 700; }

        .dom-heading { font-family: 'Unbounded', sans-serif; font-size: 20px; font-weight: 900;
          padding: 1rem 0 0.75rem; transition: all 0.3s; color: #2980b9; }
        .dom-heading.changed { color: #1e8449; }

        .event-para { font-size: 13px; color: #7a7a9a; margin-top: 1rem; min-height: 22px; }
        .event-para.visible { color: #8e44ad; font-weight: 500; }

        .calc-results { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 1rem; }
        .calc-tile { background: #f5f2eb; border: 0.5px solid rgba(26,26,46,0.18);
          border-radius: 10px; padding: 0.85rem 1rem; }
        .calc-op { font-size: 10px; text-transform: uppercase; letter-spacing: 0.1em;
          color: #7a7a9a; margin-bottom: 4px; }
        .calc-val { font-family: 'Unbounded', sans-serif; font-size: 22px; font-weight: 900;
          letter-spacing: -0.03em; }

        .todo-input-row { display: flex; gap: 8px; }
        .todo-input-row input { flex: 1; }
        .todo-list { margin-top: 1.25rem; display: flex; flex-direction: column; gap: 8px; }
        .todo-item { display: flex; align-items: center; gap: 10px; background: #f5f2eb;
          border: 0.5px solid rgba(26,26,46,0.10); border-radius: 10px; padding: 10px 12px; }
        .todo-item.completed { opacity: 0.55; }
        .todo-text { flex: 1; font-size: 13px; }
        .todo-item.completed .todo-text { text-decoration: line-through; color: #7a7a9a; }
        .todo-cb { width: 18px; height: 18px; border-radius: 5px; border: 1.5px solid rgba(26,26,46,0.18);
          cursor: pointer; display: flex; align-items: center; justify-content: center;
          flex-shrink: 0; background: white; }
        .todo-cb.checked { background: #1e8449; border-color: #1e8449; }
        .todo-del { background: none; border: none; cursor: pointer; color: #7a7a9a;
          font-size: 18px; padding: 2px 4px; line-height: 1; }
        .todo-del:hover { color: #e74c3c; }
        .todo-count { font-size: 11px; color: #7a7a9a; margin-top: 0.75rem; }
        .empty-msg { font-size: 12px; color: #7a7a9a; margin-top: 1rem; }

        .badge-1 { background: #e8f4fd; color: #2980b9; }
        .badge-2 { background: #fef9e7; color: #d4ac0d; }
        .badge-3 { background: #eafaf1; color: #1e8449; }
        .badge-4 { background: #fdf2f8; color: #8e44ad; }
        .badge-5 { background: #fff3e0; color: #e67e22; }

        @media (max-width: 480px) {
          .grid-2 { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="topbar">
        <div className="course-tag">// Frontend Development · React</div>
        <h1 className="page-title">
          JavaScript <em>Assignment</em>
          <br />
          All Parts
        </h1>
        <p className="page-sub">
          Click each section to expand · All 5 parts in one React app
        </p>
      </div>

      <div className="nav">
        <button
          className={`nav-btn ${filter === 0 ? "active" : ""}`}
          onClick={() => setFilter(0)}
        >
          All parts
        </button>
        {PARTS.map((p) => (
          <button
            key={p.num}
            className={`nav-btn ${filter === p.num ? "active" : ""}`}
            onClick={() => setFilter(p.num)}
          >
            Part {p.num}
          </button>
        ))}
      </div>

      {visible.map((p) => (
        <Section
          key={p.num}
          num={p.num}
          title={p.title}
          sub={p.sub}
          badgeClass={p.badge}
        >
          <p.Component />
        </Section>
      ))}
    </div>
  );
}
