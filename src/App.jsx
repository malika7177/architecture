import { useState } from "react";

/* ---------- LESSON DATA (from "Architectura", Lessons 11–15) ---------- */
const TFNG = ["True", "False", "Not Given"];
const gl = (pairs) => pairs.map(([w, m]) => ({ q: w, a: m }));

const LESSONS = [
  {
    id: 11, title: "Welcome to the World of Architecture", grammar: "Verb TO BE",
    vocab: gl([
      ["architect", "a person who designs buildings"], ["client", "a person or organization that asks for a building"],
      ["construction", "the process of building something"], ["structure", "the way parts of a building are connected"],
      ["space", "an area inside or around a building"], ["profession", "a job that requires special training"],
      ["creative", "able to produce new and original ideas"], ["technical", "related to practical or scientific knowledge"],
      ["plan", "a detailed idea or drawing of something"], ["design", "a plan showing how something will look or work"],
    ]),
    reading: ["Architecture is an important profession that combines creativity, technical knowledge, and an understanding of people. Architects design houses, schools, hospitals, offices, museums, and public buildings.",
      "An architect does much more than draw pictures. Architects think about how people will use a space. They consider safety, materials, light, shape, structure, and the environment. They also work with engineers, designers, builders, and clients.",
      "Communication is an important part of an architect's work. An architect needs to explain ideas clearly and listen carefully to clients. A good design should be attractive, comfortable, safe, and useful."],
    mcq: [
      { q: "What does architecture combine?", o: ["Only creativity", "Creativity, technical knowledge, and understanding of people", "Only construction", "Only drawing"], a: 1 },
      { q: "What can architects design?", o: ["Only houses", "Only offices", "Different types of buildings and spaces", "Only public buildings"], a: 2 },
      { q: "What do architects think about when designing?", o: ["Safety and materials", "Light and structure", "How people will use the space", "All of the above"], a: 3 },
      { q: "Why is communication important for architects?", o: ["They need to explain ideas and listen to clients", "They need to sell buildings", "They need to teach English", "They need to work alone"], a: 0 },
    ],
    tf: [["Architecture is only a creative profession.", 1], ["Architects can design schools and hospitals.", 0], ["Architects always work alone.", 1], ["A good design should be safe and useful.", 0]],
    gapTitle: "Grammar: choose am, is or are", gapBank: ["am", "is", "are"],
    gaps: [["I ___ an architecture student.", "am"], ["She ___ an architect.", "is"], ["They ___ designers.", "are"], ["We ___ university students.", "are"], ["He ___ a civil engineer.", "is"], ["You ___ interested in architecture.", "are"], ["The building ___ modern.", "is"]],
    task: { title: "Write a short professional introduction (80–120 words)", hint: "Say your name, where you are from, what you study, why you chose architecture and your future plans. Use am / is / are.", words: ["architect", "architecture", "design", "building", "structure", "construction", "client", "space", "creative", "profession"], min: 80 },
    review: "Architecture combines creativity, technical knowledge and understanding of people. Remember: I am · He/She/It is · You/We/They are.",
  },
  {
    id: 12, title: "Types and Functions of Buildings", grammar: "Function & users",
    vocab: gl([
      ["residential", "designed for living"], ["commercial", "used for business"], ["educational", "connected with education"],
      ["healthcare", "connected with medical treatment"], ["industrial", "used for manufacturing"], ["function", "the purpose of something"],
      ["circulation", "movement of people through a building"], ["flexible", "able to change for different uses"],
      ["accessible", "easy to enter or use"], ["multi-purpose", "having several functions"],
    ]),
    reading: ["Architects do not design buildings only according to appearance. They must first think about the function of a building and the people who will use it.",
      "Residential buildings are for living: houses, apartment blocks, student accommodation. They should give comfort, privacy, natural light and fresh air. Educational buildings have classrooms, laboratories, libraries; modern ones often have flexible spaces.",
      "Hospitals need safety, hygiene and good circulation — people, equipment and ambulances must move efficiently. Factories and warehouses (industrial) need large open spaces and strong floors. Shops and offices (commercial) need easy entrances and accessibility.",
      "Multi-purpose buildings have several functions, e.g. a community centre with a library, classrooms, sports hall and café. Different activities may create noise or need separate entrances. Good architecture is about how well a building works for the people who use it."],
    mcq: [
      { q: "What should architects think about first?", o: ["The colour", "The function and users", "The price of furniture", "The height"], a: 1 },
      { q: "Why are flexible spaces useful in universities?", o: ["They can be used for different activities", "They are always larger", "They are cheaper", "They need fewer windows"], a: 0 },
      { q: "Why is circulation important in hospitals?", o: ["Beautiful entrances", "People and equipment need to move efficiently", "Large bedrooms", "Hospitals are tall"], a: 1 },
      { q: "What is a multi-purpose building?", o: ["No specific function", "Used only for business", "A building with several functions", "A building with several floors"], a: 2 },
    ],
    tf: [["Residential buildings should provide privacy.", 0], ["Universities only contain classrooms.", 1], ["Hospitals require careful planning of circulation.", 0], ["All factories have high ceilings.", 2], ["Multi-purpose buildings can have different entrances.", 0], ["Attractive buildings are always successful buildings.", 1]],
    gapTitle: "Complete with the correct building type", gapBank: ["residential", "educational", "healthcare", "industrial", "commercial", "multi-purpose"],
    gaps: [["Houses and student accommodation are ___ buildings.", "residential"], ["Schools and universities are ___ buildings.", "educational"], ["Hospitals and clinics are ___ buildings.", "healthcare"], ["A factory is an ___ building.", "industrial"], ["Shops and offices are ___ buildings.", "commercial"], ["A community centre with a library and sports hall is a ___ building.", "multi-purpose"]],
    task: { title: "Architect's Challenge: design ONE building for your city", hint: "Name it, choose three functions, say who uses it, and explain one problem and its solution. Final idea: FORM FOLLOWS FUNCTION — what does it mean?", words: ["function", "users", "circulation", "flexible", "accessible", "space", "entrance", "privacy", "safety", "multi-purpose"], min: 50 },
    review: "Form follows function: a successful building is functional, safe, accessible and comfortable — not only attractive.",
  },
  {
    id: 13, title: "Parts and Elements of a Building", grammar: "Describing parts",
    vocab: gl([
      ["foundation", "a structure that supports a building from below"], ["roof", "the top covering of a building"], ["façade", "the outside face of a building"],
      ["wall", "a vertical structure separating or enclosing spaces"], ["entrance", "an opening that allows people to enter"], ["window", "an opening that lets in light and air"],
      ["floor", "the horizontal surface people walk on"], ["ceiling", "the upper inside surface of a room"], ["column", "a vertical structural support"], ["staircase", "a set of steps connecting different levels"],
    ]),
    reading: ["A building is made of many parts, and each has a specific purpose. Some give structural support; others make it comfortable, safe and attractive.",
      "The foundation transfers the weight of the building to the ground and keeps it stable. Walls divide spaces, protect from weather and give privacy; some are structural. Columns are vertical supports for beams, floors or roofs — hidden in some buildings, visible in others.",
      "Floors must suit the building (hospitals need durable, easy-to-clean floors). The ceiling can hide pipes and electrical systems. The roof protects from rain, snow, wind and sun and depends on the climate. Doors give access; windows give light, air and views. Staircases, lifts and ramps connect levels and improve accessibility.",
      "Every element must work together as a system: good architecture combines structure, function, comfort and appearance."],
    mcq: [
      { q: "It transfers the weight of the building to the ground.", o: ["roof", "foundation", "ceiling", "façade"], a: 1 },
      { q: "It protects the building from weather.", o: ["roof", "floor", "staircase", "column"], a: 0 },
      { q: "It allows natural light and fresh air to enter.", o: ["wall", "window", "ceiling", "foundation"], a: 1 },
      { q: "It supports beams, floors or roofs.", o: ["column", "window", "entrance", "floor"], a: 0 },
      { q: "It connects different floors.", o: ["ceiling", "façade", "staircase", "roof"], a: 2 },
    ],
    tf: [["The foundation is usually visible from outside.", 1], ["Some walls can carry the weight of a building.", 0], ["Columns are always hidden inside walls.", 1], ["Hospital flooring should be easy to clean.", 0], ["Roof design can depend on climate.", 0], ["Windows are only used for decoration.", 1], ["Lifts and ramps can improve accessibility.", 0]],
    gapTitle: "Complete the word-bank sentences", gapBank: ["foundation", "façade", "roof", "column", "beam", "entrance", "ceiling", "staircase"],
    gaps: [["The ___ must be strong.", "foundation"], ["The glass ___ looks modern.", "façade"], ["The ___ protects the building from rain.", "roof"], ["The ___ supports the roof.", "column"], ["The ___ carries the load (horizontal support).", "beam"], ["The main ___ is clearly visible.", "entrance"], ["The ___ is very high.", "ceiling"], ["The ___ connects the two floors.", "staircase"]],
    task: { title: "Design a small community library", hint: "Describe the foundation, walls, roof, windows, entrance, floors and stairs/ramp. It must be safe, comfortable, accessible and attractive. Finish: “The most important part of a building is … because …”", words: ["foundation", "façade", "roof", "wall", "window", "entrance", "column", "floor", "ceiling", "staircase", "accessible"], min: 50 },
    review: "Every element of a building has a function, and successful architecture brings these elements together into one coherent design.",
  },
  {
    id: 14, title: "Rooms, Spaces and Interior Design", grammar: "Public vs private",
    vocab: gl([
      ["living room", "a space for relaxing and receiving guests"], ["bedroom", "a room for sleeping"], ["kitchen", "a space used for preparing food"],
      ["bathroom", "a room for washing and personal hygiene"], ["workspace", "a space for working or studying"], ["corridor", "an area connecting different rooms"],
      ["open-plan", "a space without many dividing walls"], ["furniture", "movable objects such as chairs and tables"],
      ["lighting", "the arrangement or use of light"], ["layout", "the arrangement of rooms, furniture and spaces"],
    ]),
    reading: ["Architects also consider what happens inside a building. A home has a living room (a social space), a bedroom (private, for sleeping), a kitchen (practical) and a bathroom (needs ventilation, water-resistant materials, good lighting).",
      "Public and private spaces differ: a living room is relatively public; a bedroom is more private. Large buildings have zones, e.g. reception areas, shared workspaces and private meeting rooms.",
      "Furniture must suit the size and function of a room. A good layout lets people move easily; a large sofa in front of a doorway creates a circulation problem. Natural light makes a room feel larger; light colours make a small room look bigger; materials like wood, glass, concrete, stone and metal create different feelings.",
      "Open-plan design creates one larger space for several activities. It can encourage communication, but may cause problems with noise, privacy and concentration. Good interior design balances function, comfort, movement and appearance."],
    mcq: [
      { q: "A place where people usually sleep and rest.", o: ["kitchen", "bedroom", "corridor", "workspace"], a: 1 },
      { q: "A social area where people relax and receive visitors.", o: ["living room", "bathroom", "bedroom", "corridor"], a: 0 },
      { q: "A place where food is prepared.", o: ["kitchen", "living room", "bathroom", "corridor"], a: 0 },
      { q: "A space that connects different rooms.", o: ["workspace", "corridor", "bedroom", "kitchen"], a: 1 },
      { q: "A space that supports several activities without many walls.", o: ["open-plan", "bedroom", "bathroom", "corridor"], a: 0 },
    ],
    tf: [["Every room in a building has exactly the same function.", 1], ["Too much furniture can make a room uncomfortable.", 0], ["Bathrooms need suitable ventilation.", 0], ["Bedrooms are usually more private than living rooms.", 0], ["Dark colours always make rooms smaller.", 2], ["Open-plan spaces can create noise problems.", 0], ["Architects never use glass in interior design.", 1]],
    gapTitle: "Complete with the best word", gapBank: ["interior", "layout", "furniture", "circulation", "open-plan", "private", "public", "lighting", "materials", "functional"],
    gaps: [["The ___ of the building is modern.", "interior"], ["The ___ is practical.", "layout"], ["The ___ is simple.", "furniture"], ["The layout improves ___.", "circulation"], ["The apartment has an ___ kitchen.", "open-plan"], ["The bedroom is a ___ space.", "private"], ["The reception area is ___.", "public"], ["Natural ___ is important.", "lighting"], ["Wood is a popular interior ___.", "materials"], ["The kitchen is small but ___.", "functional"]],
    task: { title: "Designer's pitch: a small apartment", hint: "Open-plan or separate rooms? Where is the workspace? Which lighting and materials? How do you save space? Or write AGREE/DISAGREE: “A small room can be better than a large room if it is well designed.”", words: ["layout", "interior", "furniture", "lighting", "materials", "open-plan", "private", "public", "circulation", "comfortable"], min: 50 },
    review: "A well-designed space should make people's activities easier, not more difficult.",
  },
  {
    id: 15, title: "Shapes, Forms and Geometric Elements", grammar: "Shape & function",
    vocab: gl([
      ["shape", "the visible outline or appearance of something"], ["form", "a three-dimensional architectural shape"], ["circle", "a round, flat shape"],
      ["square", "a flat shape with four equal sides"], ["triangle", "a flat surface with three sides"], ["rectangle", "a flat shape with four sides and four right angles"],
      ["cube", "a solid shape with six square faces"], ["cylinder", "a solid shape with circular ends"], ["curved", "having a rounded line"], ["symmetrical", "having balanced or matching parts"],
    ]),
    reading: ["Squares, rectangles, circles and triangles are basic elements of design. Architects use them not only because they look attractive but because they influence function and experience.",
      "Rectangles are very common and practical: furniture is easy to arrange. Squares create balance and stability. Circles and curves look softer and more dynamic, guide the eye, but curved walls can be difficult to furnish.",
      "Triangles are linked to strength and are useful in structures. Pyramids create dramatic buildings. 3D forms: a cube looks simple and stable, a cylinder gives a strong central space, a sphere looks futuristic.",
      "A circular concert hall may create a strong central space; a rectangular office makes desks easy to organise. A building should not use unusual forms just to attract attention — the form should have a reason."],
    mcq: [
      { q: "It is practical for arranging furniture.", o: ["rectangle", "sphere", "pyramid", "curve"], a: 0 },
      { q: "It can make a building feel softer and more dynamic.", o: ["cube", "curved forms", "square", "rectangle"], a: 1 },
      { q: "It can create strong structural frameworks.", o: ["triangle", "circle", "cylinder", "sphere"], a: 0 },
      { q: "It can create a simple and stable appearance.", o: ["sphere", "curve", "cube", "pyramid"], a: 2 },
      { q: "It can create a strong central space.", o: ["rectangle", "cylinder", "triangle", "square"], a: 1 },
    ],
    tf: [["Rectangles are common in architecture.", 0], ["Curved walls are always easier to furnish.", 1], ["Triangular structures can be strong.", 0], ["Architects only use two-dimensional shapes.", 1], ["A cube can create a stable appearance.", 0], ["Shape can influence people's experience of a building.", 0], ["Every unusual architectural form has a practical function.", 2]],
    gapTitle: "Complete with the best word", gapBank: ["shape", "form", "geometric", "rectangular", "curved", "symmetrical", "dynamic", "stable", "structure", "façade"],
    gaps: [["The window has a circular ___.", "shape"], ["The building has a simple geometric ___.", "form"], ["The façade has a ___ design.", "geometric"], ["The rooms are ___.", "rectangular"], ["The building has ___ walls.", "curved"], ["The façade is ___ — both sides match.", "symmetrical"], ["Curves create a ___ appearance.", "dynamic"], ["The cube has a ___ form.", "stable"], ["The ___ uses triangular elements.", "structure"], ["The ___ combines glass and concrete.", "façade"]],
    task: { title: "Create a cultural centre using three geometric forms", hint: "Name it, choose 3 forms, say where you use curves and straight lines. Every shape needs a reason (appearance, structure, function, user experience). Or: AGREE/DISAGREE — “A strange shape does not necessarily make a good building.”", words: ["shape", "form", "geometric", "rectangular", "curved", "symmetrical", "structure", "façade", "function", "dynamic"], min: 50 },
    review: "Architects use geometric forms to balance aesthetics, structure, function and human experience.",
  },
];

/* ---------- SMALL COMPONENTS ---------- */
const ink = "#1b3a6b";
const Btn = ({ children, primary, className, style, ...p }) => (
  <button {...p} className={"px-4 py-2 rounded-sm border-2 font-mono text-sm tracking-wide transition " + (className || "")}
    style={{ borderColor: ink, background: primary ? ink : "transparent", color: primary ? "#f6f1e4" : ink, ...style }}>{children}</button>
);

/* ---------- TELEGRAM BOT ---------- */
const TELEGRAM_BOT_TOKEN = "PASTE_BOT_TOKEN_HERE";
const TELEGRAM_CHAT_ID = "PASTE_CHAT_ID_HERE";

const SECTIONS = { vocab: "Vocabulary", mcq: "Multiple choice", tf: "True/False/Not Given", gap: "Practice" };

async function sendToTeacher(student, L, scores, essay) {
  const got = Object.values(scores).reduce((a, [s]) => a + s, 0);
  const max = Object.values(scores).reduce((a, [, t]) => a + t, 0);
  const lines = Object.entries(SECTIONS).map(([k, n]) => "• " + n + ": " + (scores[k] ? scores[k][0] + "/" + scores[k][1] : "not done"));
  const text = [
    "📐 Architectura – Lesson " + L.id + ": " + L.title,
    "👤 " + student.name + " " + student.surname,
    "👥 Group: " + student.group,
    "",
    ...lines,
    "",
    "TOTAL: " + got + "/" + max + (max ? " (" + Math.round((got / max) * 100) + "%)" : ""),
    "",
    "✍️ Writing:",
    essay.trim().slice(0, 1500) || "—",
  ].join("\n");
  const r = await fetch("https://api.telegram.org/bot" + TELEGRAM_BOT_TOKEN + "/sendMessage", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text }),
  });
  if (!r.ok) throw new Error("Telegram error " + r.status);
}

// Generic quiz: items = [{q, o:[options], a:index}]; reports score upward
function Quiz({ title, items, onScore, bank }) {
  const [ans, setAns] = useState({});
  const [done, setDone] = useState(false);
  const score = items.filter((it, i) => ans[i] === it.a).length;
  const check = () => { setDone(true); onScore(score, items.length); };
  const reset = () => { setAns({}); setDone(false); onScore(0, items.length); };
  return (
    <section className="mb-8">
      <h3 className="font-mono text-xs uppercase tracking-widest mb-3" style={{ color: ink }}>{title}</h3>
      {bank && <p className="mb-3 text-sm italic">Word bank: {bank.join(" • ")}</p>}
      <ol className="space-y-3">
        {items.map((it, i) => {
          const ok = done && ans[i] === it.a, bad = done && ans[i] !== it.a;
          return (
            <li key={i} className="p-3 border-l-4 bg-white/60" style={{ borderColor: ok ? "#2f7d4f" : bad ? "#b3402f" : "#c9bfa5" }}>
              <p className="mb-2"><b className="font-mono mr-2">{i + 1}.</b>{it.q}</p>
              <div className="flex flex-wrap gap-2">
                {it.o.map((op, j) => (
                  <button key={j} disabled={done} onClick={() => setAns({ ...ans, [i]: j })}
                    className="px-3 py-1 text-sm border rounded-sm"
                    style={{ borderColor: ink, background: ans[i] === j ? ink : "transparent", color: ans[i] === j ? "#f6f1e4" : ink }}>{op}</button>
                ))}
              </div>
              {bad && <p className="mt-2 text-sm" style={{ color: "#b3402f" }}>Correct answer: <b>{it.o[it.a]}</b></p>}
            </li>
          );
        })}
      </ol>
      <div className="mt-4 flex items-center gap-3">
        {!done ? <Btn primary onClick={check} disabled={Object.keys(ans).length < items.length} style={{ opacity: Object.keys(ans).length < items.length ? 0.4 : 1 }}>Check answers</Btn>
          : <><span className="font-mono">Score: {score}/{items.length}</span><Btn onClick={reset}>Try again</Btn></>}
      </div>
    </section>
  );
}

function Writing({ task, text, setText }) {
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const used = task.words.filter((w) => text.toLowerCase().includes(w.toLowerCase()));
  return (
    <section className="mb-8">
      <h3 className="font-mono text-xs uppercase tracking-widest mb-2" style={{ color: ink }}>Speak & Write</h3>
      <p className="font-semibold">{task.title}</p>
      <p className="text-sm mb-3">{task.hint}</p>
      <div className="flex flex-wrap gap-2 mb-3">
        {task.words.map((w) => (
          <span key={w} className="px-2 py-0.5 text-xs font-mono border rounded-full"
            style={{ borderColor: ink, background: used.includes(w) ? ink : "transparent", color: used.includes(w) ? "#f6f1e4" : ink }}>{w}</span>
        ))}
      </div>
      <textarea value={text} onChange={(e) => setText(e.target.value)} rows={7} placeholder="Write here, or say it aloud first..."
        className="w-full p-3 border-2 rounded-sm bg-white/70 outline-none" style={{ borderColor: ink }} />
      <p className="text-sm font-mono mt-1">
        {words} words (aim for {task.min}+) · vocabulary used: {used.length}/{task.words.length}
        {words >= task.min && used.length >= 5 && <b style={{ color: "#2f7d4f" }}> ✔ Challenge complete</b>}
      </p>
    </section>
  );
}

/* ---------- LESSON VIEW ---------- */
function Lesson({ L, student, onProgress }) {
  const [tab, setTab] = useState(0);
  const [essay, setEssay] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const send = async () => {
    setStatus("sending");
    try { await sendToTeacher(student, L, scores, essay); setStatus("sent"); } catch { setStatus("error"); }
  };
  const [scores, setScores] = useState({});
  const tabs = ["Vocabulary", "Reading", "Practice", "Speak & Write", "Review"];
  const set = (k) => (s, t) => { const n = { ...scores, [k]: [s, t] }; setScores(n); onProgress(L.id, n); };
  const total = Object.values(scores).reduce((a, [s]) => a + s, 0);
  const max = Object.values(scores).reduce((a, [, t]) => a + t, 0);

  const vocabItems = L.vocab.map((v) => ({ q: v.q, o: [...L.vocab.map((x) => x.a)].sort(), a: 0 })).map((it, i) => ({ ...it, a: it.o.indexOf(L.vocab[i].a) }));
  const tfItems = L.tf.map(([q, a]) => ({ q, o: TFNG, a }));
  const gapItems = L.gaps.map(([q, a]) => ({ q, o: L.gapBank, a: L.gapBank.indexOf(a) }));

  return (
    <div>
      <div className="flex flex-wrap gap-1 mb-6 border-b-2" style={{ borderColor: ink }}>
        {tabs.map((t, i) => (
          <button key={t} onClick={() => setTab(i)} className="px-3 py-2 font-mono text-xs uppercase tracking-wider"
            style={{ background: tab === i ? ink : "transparent", color: tab === i ? "#f6f1e4" : ink }}>{i + 1}. {t}</button>
        ))}
      </div>
      {tab === 0 && <Quiz key="v" title="Match each word with its meaning" items={vocabItems} onScore={set("vocab")} />}
      {tab === 1 && (<>
        <section className="mb-8 p-5 bg-white/70 border-2" style={{ borderColor: ink }}>
          <h3 className="font-serif text-xl mb-3">{L.title}</h3>
          {L.reading.map((p, i) => <p key={i} className="mb-3 leading-relaxed">{p}</p>)}
        </section>
        <Quiz key="m" title="Choose the correct answer" items={L.mcq} onScore={set("mcq")} />
        <Quiz key="t" title="True, False or Not Given?" items={tfItems} onScore={set("tf")} />
      </>)}
      {tab === 2 && <Quiz key="g" title={L.gapTitle} items={gapItems} bank={L.gapBank} onScore={set("gap")} />}
      {tab === 3 && <Writing task={L.task} text={essay} setText={setEssay} />}
      {tab === 4 && (
        <section className="p-5 border-2 border-dashed" style={{ borderColor: ink }}>
          <h3 className="font-mono text-xs uppercase tracking-widest mb-2">Key sentence</h3>
          <p className="font-serif text-xl mb-4">“{L.review}”</p>
          <p className="font-mono mb-4">Total score so far: {total}/{max || "—"}</p>
          <Btn primary onClick={send} disabled={status === "sending" || status === "sent"}>
            {status === "sending" ? "Sending..." : status === "sent" ? "✔ Sent to teacher" : "Send results to teacher"}
          </Btn>
          {status === "error" && <p className="mt-2 text-sm" style={{ color: "#b3402f" }}>Could not send. Check your internet and try again.</p>}
        </section>
      )}
      <div className="flex justify-between mt-6">
        {tab > 0 ? <Btn onClick={() => setTab(tab - 1)}>← Back</Btn> : <span />}
        {tab < 4 ? <Btn primary onClick={() => setTab(tab + 1)}>Next →</Btn> : <span />}
      </div>
    </div>
  );
}

/* ---------- LOGIN ---------- */
function Login({ onStart }) {
  const [f, setF] = useState({ name: "", surname: "", group: "" });
  const ok = f.name.trim() && f.surname.trim() && f.group.trim();
  const field = (k, label) => (
    <label className="block mb-4">
      <span className="font-mono text-xs uppercase tracking-widest">{label}</span>
      <input value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })}
        className="w-full mt-1 p-2 border-2 rounded-sm bg-white outline-none" style={{ borderColor: ink }} />
    </label>
  );
  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: "#f6f1e4", fontFamily: "Georgia, serif", color: "#1c2433" }}>
      <div className="w-full max-w-md p-8 border-2 bg-[#fffdf5]" style={{ borderColor: ink }}>
        <p className="font-mono text-xs tracking-widest uppercase" style={{ color: ink }}>English for Architecture</p>
        <h1 className="text-4xl font-bold mb-6" style={{ color: ink }}>Architectura</h1>
        {field("name", "Name")}
        {field("surname", "Surname")}
        {field("group", "Group")}
        <Btn primary disabled={!ok} style={{ opacity: ok ? 1 : 0.4 }}
          onClick={() => onStart({ name: f.name.trim(), surname: f.surname.trim(), group: f.group.trim() })}>Start lessons →</Btn>
      </div>
    </div>
  );
}

/* ---------- APP ---------- */
export default function ArchitecturaLessons() {
  const [student, setStudent] = useState(null);
  const [cur, setCur] = useState(0);
  const [prog, setProg] = useState({});
  if (!student) return <Login onStart={setStudent} />;
  const L = LESSONS[cur];
  const pct = (id) => {
    const p = prog[id]; if (!p) return 0;
    const v = Object.values(p); const t = v.reduce((a, [, x]) => a + x, 0);
    return t ? Math.round((v.reduce((a, [s]) => a + s, 0) / t) * 100) : 0;
  };
  return (
    <div className="min-h-screen p-4 md:p-8" style={{
      background: "#f6f1e4", color: "#1c2433", fontFamily: "Georgia, 'Times New Roman', serif",
      backgroundImage: "linear-gradient(#e4dcc6 1px, transparent 1px), linear-gradient(90deg, #e4dcc6 1px, transparent 1px)", backgroundSize: "24px 24px",
    }}>
      <div className="max-w-4xl mx-auto">
        <header className="mb-6">
          <p className="font-mono text-xs tracking-widest uppercase" style={{ color: ink }}>English for Architecture · Interactive</p>
          <h1 className="text-4xl md:text-5xl font-bold" style={{ color: ink }}>Architectura</h1>
          <p className="font-mono text-sm mt-1">{student.name} {student.surname} · {student.group}</p>
        </header>
        <nav className="grid grid-cols-5 gap-2 mb-6">
          {LESSONS.map((l, i) => (
            <button key={l.id} onClick={() => setCur(i)} className="p-2 text-left border-2"
              style={{ borderColor: ink, background: cur === i ? ink : "#fffdf5", color: cur === i ? "#f6f1e4" : ink }}>
              <span className="block font-mono text-xs">LESSON {l.id}</span>
              <span className="block h-1 mt-2" style={{ background: "rgba(128,128,128,.3)" }}>
                <span className="block h-1" style={{ width: pct(l.id) + "%", background: cur === i ? "#f6f1e4" : "#2f7d4f" }} />
              </span>
            </button>
          ))}
        </nav>
        <main className="p-5 md:p-8 border-2 bg-[#fffdf5]/90" style={{ borderColor: ink }}>
          <p className="font-mono text-xs uppercase tracking-widest">Lesson {L.id} · {L.grammar}</p>
          <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: ink }}>{L.title}</h2>
          <Lesson key={L.id} L={L} student={student} onProgress={(id, s) => setProg((p) => ({ ...p, [id]: s }))} />
        </main>
      </div>
    </div>
  );
}
