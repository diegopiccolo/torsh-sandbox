import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronDown, Send, Sparkles, Bot, Paperclip, X, FileText, Image, Film } from "lucide-react";
import { SplineScene } from "../ui/spline-scene";
import { Spotlight } from "../ui/spotlight";
import { DOMAINS } from "../../data/seseba";
import type { Screen } from "../../App";

interface ChatMsg {
  id: string;
  role: "ai" | "user";
  text: string;
  generating?: boolean;
}

// ── Live Radar (sonar sweep + pulsing rings) ──────────────────────────────
function LiveRadar() {
  return (
    <div className="relative flex items-center justify-center" style={{ width: 38, height: 38 }}>
      {/* Rotating conic sweep */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{ background: "conic-gradient(from 0deg, transparent 60%, rgba(61,168,182,0.55) 100%)" }}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
      />
      {/* Static grid rings */}
      {[0.45, 0.75].map((scale, i) => (
        <div key={i} className="absolute rounded-full border border-[#3DA8B6]/20"
          style={{ width: `${scale * 100}%`, height: `${scale * 100}%` }} />
      ))}
      {/* Pulsing emission rings */}
      {[0, 1].map(i => (
        <motion.div key={i} className="absolute rounded-full"
          style={{ width: 8, height: 8, border: "1.5px solid #3DA8B6" }}
          animate={{ scale: [1, 4.5], opacity: [0.8, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, delay: i * 1.25, ease: "easeOut" }}
        />
      ))}
      {/* Center hot dot */}
      <div className="w-2.5 h-2.5 rounded-full z-10"
        style={{ background: "#3DA8B6", boxShadow: "0 0 10px 4px rgba(61,168,182,0.7)" }} />
    </div>
  );
}

// ── "Generating..." animated dots ────────────────────────────────────────
function GeneratingDots() {
  return (
    <div className="flex items-center gap-1.5 py-0.5">
      <span className="text-xs text-slate-400 font-medium">Generating</span>
      {[0, 1, 2].map(i => (
        <motion.div key={i} className="w-1.5 h-1.5 rounded-full bg-[#3DA8B6]"
          animate={{ y: [0, -5, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ repeat: Infinity, duration: 0.9, delay: i * 0.18 }}
        />
      ))}
    </div>
  );
}

// ── Streaming text with character-by-character reveal ────────────────────
function StreamText({ text }: { text: string }) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    setShown(0);
    let i = 0;
    const id = setInterval(() => {
      i++;
      setShown(i);
      if (i >= text.length) clearInterval(id);
    }, 11);
    return () => clearInterval(id);
  }, [text]);

  const partial = text.slice(0, shown);
  // Render **bold** markdown
  const parts = partial.split(/(\*\*[^*]*?\*\*)/g);
  return (
    <span className="leading-relaxed">
      {parts.map((p, idx) =>
        p.startsWith("**") && p.endsWith("**")
          ? <strong key={idx}>{p.slice(2, -2)}</strong>
          : <span key={idx}>{p}</span>
      )}
      {shown < text.length && (
        <span className="inline-block w-px h-3.5 ml-0.5 align-middle animate-pulse" style={{ background: "currentColor" }} />
      )}
    </span>
  );
}

// ── Render stored text with bold markdown ─────────────────────────────────
function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <span className="leading-relaxed">
      {parts.map((p, i) =>
        p.startsWith("**") && p.endsWith("**")
          ? <strong key={i}>{p.slice(2, -2)}</strong>
          : <span key={i}>{p}</span>
      )}
    </span>
  );
}

// ── Chat bubble ───────────────────────────────────────────────────────────
function Bubble({ msg, isLatest }: { msg: ChatMsg; isLatest: boolean }) {
  const isAI = msg.role === "ai";
  return (
    <motion.div
      className={`flex gap-2 items-end ${isAI ? "" : "flex-row-reverse"}`}
      initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
    >
      {isAI && (
        <div className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center mb-0.5"
          style={{ background: "linear-gradient(135deg, #007890, #3DA8B6)" }}>
          <Sparkles size={11} color="white" />
        </div>
      )}
      <div
        className={`max-w-[85%] px-3.5 py-2.5 text-sm rounded-2xl ${
          isAI
            ? "bg-white border border-slate-100 shadow-sm text-slate-700 rounded-tl-sm"
            : "text-white rounded-br-sm"
        }`}
        style={isAI ? {} : { background: "#007890" }}
      >
        {msg.generating
          ? <GeneratingDots />
          : isLatest && isAI
          ? <StreamText text={msg.text} />
          : <RichText text={msg.text} />
        }
      </div>
    </motion.div>
  );
}

// ── Evidence upload ───────────────────────────────────────────────────────
interface EvidenceFile { id: string; name: string; size: string; type: "image" | "pdf" | "video" | "other" }

function fileIcon(type: EvidenceFile["type"]) {
  if (type === "image") return <Image size={16} className="text-[#3DA8B6]" />;
  if (type === "video") return <Film size={16} className="text-[#007890]" />;
  return <FileText size={16} className="text-slate-400" />;
}

function EvidenceUpload({ onUpload }: { onUpload?: (name: string) => void }) {
  const [files, setFiles] = useState<EvidenceFile[]>([]);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const classify = (name: string): EvidenceFile["type"] => {
    const ext = name.split(".").pop()?.toLowerCase() ?? "";
    if (["jpg","jpeg","png","gif","webp","heic"].includes(ext)) return "image";
    if (["mp4","mov","avi","webm","mkv"].includes(ext)) return "video";
    if (ext === "pdf") return "pdf";
    return "other";
  };

  const addFiles = (raw: FileList | null) => {
    if (!raw) return;
    const added = Array.from(raw).map(f => ({
      id: Math.random().toString(36).slice(2),
      name: f.name,
      size: f.size > 1_000_000 ? `${(f.size / 1_000_000).toFixed(1)} MB` : `${Math.round(f.size / 1000)} KB`,
      type: classify(f.name),
    }));
    setFiles(prev => [...prev, ...added]);
    added.forEach(f => onUpload?.(f.name));
  };

  return (
    <div>
      <div className="text-xs font-bold text-slate-500 mb-2 flex items-center gap-1.5">
        <Paperclip size={13} /> Evidence
      </div>

      {/* Drop zone */}
      <motion.div
        className="relative border-2 border-dashed rounded-2xl p-5 text-center cursor-pointer transition-colors"
        style={{ borderColor: dragging ? "#007890" : "#E2E8F0", background: dragging ? "#DBECEF" : "#FAFAFA" }}
        onDragOver={e => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={e => { e.preventDefault(); setDragging(false); addFiles(e.dataTransfer.files); }}
        onClick={() => inputRef.current?.click()}
        whileHover={{ scale: 1.005 }}
      >
        <input ref={inputRef} type="file" multiple accept="image/*,video/*,.pdf" className="hidden"
          onChange={e => addFiles(e.target.files)} />
        <div className="flex flex-col items-center gap-2">
          <div className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: "#DBECEF" }}>
            <Paperclip size={18} className="text-[#007890]" />
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-600">Drop files here or <span style={{ color: "#007890" }}>browse</span></div>
            <div className="text-xs text-slate-400 mt-0.5">Images, videos, or PDFs</div>
          </div>
        </div>
      </motion.div>

      {/* File list */}
      <AnimatePresence>
        {files.length > 0 && (
          <motion.div className="flex flex-col gap-2 mt-3"
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}>
            {files.map(f => (
              <motion.div key={f.id}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl border border-slate-200 bg-white"
                initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
              >
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: "#F1F5F9" }}>
                  {fileIcon(f.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-slate-700 truncate">{f.name}</div>
                  <div className="text-[10px] text-slate-400">{f.size}</div>
                </div>
                <button className="border-none bg-transparent cursor-pointer p-1 text-slate-300 hover:text-slate-500"
                  onClick={e => { e.stopPropagation(); setFiles(prev => prev.filter(x => x.id !== f.id)); }}>
                  <X size={14} />
                </button>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Horizontal level journey (replaces two-card baseline) ────────────────
const LEVEL_LABELS = ["Foundational", "Emerging", "Developing", "Proficient", "Mastery"];

function BaselineJourney({ prev, current }: { prev: number; current: number }) {
  const gained = current - prev;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
      style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>

      {/* Top bar: context */}
      <div className="px-5 pt-5 pb-4 border-b border-slate-100">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Progress Journey</div>
            <div className="text-sm font-bold text-slate-700">
              Oct 2025 → Mar 2026
            </div>
          </div>
          {gained > 0 && (
            <motion.div
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-emerald-700"
              style={{ background: "#D1FAE5", border: "1px solid #A7F3D0" }}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.6, type: "spring", stiffness: 300 }}
            >
              +{gained} level{gained > 1 ? "s" : ""} ↑
            </motion.div>
          )}
        </div>
      </div>

      {/* Level stepper */}
      <div className="px-5 py-5">
        <div className="flex items-start">
          {[1, 2, 3, 4, 5].map((level, i) => {
            const isPast    = level < prev;
            const isFrom    = level === prev;
            const isCurrent = level === current;
            const isLocked  = level > current;

            // Visual state
            let nodeBg = "#F1F5F9";
            let nodeBorder = "#E2E8F0";
            let nodeText = "#94A3B8";
            let labelColor = "#94A3B8";

            if (isPast)    { nodeBg = "#DBECEF"; nodeBorder = "#3DA8B6"; nodeText = "#3DA8B6"; labelColor = "#64748B"; }
            if (isFrom)    { nodeBg = "#FEF3C7"; nodeBorder = "#FCD34D"; nodeText = "#D97706"; labelColor = "#92400E"; }
            if (isCurrent) { nodeBg = "#007890"; nodeBorder = "#007890"; nodeText = "#fff";    labelColor = "#007890"; }

            return (
              <div key={level} className="flex items-start flex-1 min-w-0">
                {/* Level node */}
                <div className="flex flex-col items-center gap-2 flex-1">
                  <motion.div
                    className="relative flex items-center justify-center rounded-full border-2 font-bold flex-shrink-0"
                    style={{
                      width: 40, height: 40,
                      background: nodeBg,
                      borderColor: nodeBorder,
                      color: nodeText,
                      fontSize: 14,
                    }}
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: i * 0.08, type: "spring", stiffness: 300, damping: 20 }}
                  >
                    {isCurrent ? (
                      /* Active glow ring */
                      <>
                        <motion.div
                          className="absolute inset-0 rounded-full"
                          style={{ border: "2px solid #3DA8B6" }}
                          animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
                          transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
                        />
                        {level}
                      </>
                    ) : isPast || isFrom ? (
                      /* Checkmark for completed/start */
                      isFrom ? level : "✓"
                    ) : (
                      /* Lock for upcoming */
                      <svg width="13" height="14" viewBox="0 0 13 14" fill="none">
                        <rect x="2" y="6" width="9" height="7" rx="1.5" fill={nodeText} />
                        <path d="M4 6V4.5a2.5 2.5 0 015 0V6" stroke={nodeText} strokeWidth="1.5" fill="none" />
                      </svg>
                    )}
                  </motion.div>

                  {/* Label */}
                  <div className="text-center" style={{ maxWidth: 64 }}>
                    <div className="text-[10px] font-bold leading-tight" style={{ color: labelColor }}>
                      {LEVEL_LABELS[i]}
                    </div>
                    {isFrom && (
                      <div className="text-[9px] text-amber-600 font-semibold mt-0.5 whitespace-nowrap">Oct '25</div>
                    )}
                    {isCurrent && (
                      <div className="text-[9px] text-[#007890] font-bold mt-0.5 whitespace-nowrap">Now ✦</div>
                    )}
                  </div>
                </div>

                {/* Chevron connector — not after the last item */}
                {i < 4 && (
                  <div className="flex items-center justify-center flex-shrink-0 mt-3" style={{ width: 18 }}>
                    <svg width="10" height="14" viewBox="0 0 10 14" fill="none">
                      <path d="M2 2l6 5-6 5" stroke={level < current ? "#3DA8B6" : "#CBD5E0"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Progress track */}
        <div className="mt-4 h-1 bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: "linear-gradient(90deg, #FCD34D, #3DA8B6, #007890)" }}
            initial={{ width: 0 }}
            animate={{ width: `${(current / 5) * 100}%` }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-[9px] text-slate-400 font-medium">Level 1</span>
          <span className="text-[9px] text-slate-400 font-medium">Level 5</span>
        </div>
      </div>
    </div>
  );
}

// ── AI message queue helper ───────────────────────────────────────────────
let _msgId = 0;
const uid = () => `m${++_msgId}`;
const GENERATING_DELAY = 1600; // ms before text streams in

// ─────────────────────────────────────────────────────────────────────────
export default function GrowthMode({ domainId, onNavigate }: { domainId: string; onNavigate: (s: Screen) => void }) {
  const domain = DOMAINS.find(d => d.id === domainId) ?? DOMAINS[1];

  // Form state
  const [currentScore, setCurrentScore] = useState<number | null>(null);
  const [targetScore, setTargetScore]   = useState<number | null>(null);
  const [currentNote, setCurrentNote]   = useState("");
  const [goalNote, setGoalNote]         = useState("");
  const [submitted, setSubmitted]       = useState(false);

  // Chat state
  const [messages, setMessages]     = useState<ChatMsg[]>([]);
  const [inputText, setInputText]   = useState("");
  const [aiTyping, setAiTyping]     = useState(false);
  const [lastAiMsg, setLastAiMsg]   = useState<string | null>(null); // track which score triggered last msg
  const chatEndRef   = useRef<HTMLDivElement>(null);
  const inputRef     = useRef<HTMLTextAreaElement>(null);

  const scoreColor = (s: number) => s <= 2 ? "#FF7F30" : s === 3 ? "#3DA8B6" : "#57A84C";

  // ── Queue an AI message (generating state → streamed text) ───────────
  const queueAI = useCallback((text: string) => {
    const genId = uid();
    setMessages(prev => [...prev, { id: genId, role: "ai", text: "", generating: true }]);
    setAiTyping(true);
    setTimeout(() => {
      const finalId = uid();
      setMessages(prev => prev.filter(m => m.id !== genId).concat({ id: finalId, role: "ai", text }));
      setAiTyping(false);
    }, GENERATING_DELAY);
  }, []);

  // ── Scroll chat to bottom ────────────────────────────────────────────
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ── Initial message sequence on mount ────────────────────────────────
  useEffect(() => {
    const t1 = setTimeout(() => queueAI(
      `Hello, Alex! I'm your **AI Growth Assistant** for today's session. I'm now live and connected to your SESEBA profile. 🎯`
    ), 600);
    const t2 = setTimeout(() => queueAI(
      `I can see you're working on **${domain.name}**. You've moved from **${domain.previousScore}/5 → ${domain.currentScore}/5** since October — that's a meaningful shift in your classroom practice.`
    ), 3800);
    const t3 = setTimeout(() => queueAI(
      `Start your reflection on the left. I'll be here, watching your inputs and giving you real-time guidance as you go. Think of me as a co-planner, not just a feedback tool. ✨`
    ), 7500);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [domain]);

  // ── React when currentScore changes ──────────────────────────────────
  useEffect(() => {
    if (!currentScore || lastAiMsg === `cs${currentScore}`) return;
    setLastAiMsg(`cs${currentScore}`);
    const msgs: Record<number, string> = {
      1: `Selecting **1/5** takes honesty — that's the first step to real growth. We'll build from here. Let's set a realistic but ambitious target.`,
      2: `At **2/5**, you have momentum. You've started, and the jump to 3 is usually the fastest one. What specific moment this week showed you're at a 2?`,
      3: `**3/5** is the pivot point — you're no longer getting started, you're *on the way*. The strategies to go from 3 → 4 require more intentional documentation. I'll tailor suggestions accordingly.`,
      4: `A self-score of **4/5** puts you in the top tier. The gap between 4 and 5 is usually about *consistency across contexts*, not just classroom performance.`,
      5: `**5/5** — that's outstanding. At this stage, my role shifts to helping you *sustain and share* your practice with colleagues. Let's set a goal that reflects mastery.`,
    };
    setTimeout(() => queueAI(msgs[currentScore] ?? `Got it — **${currentScore}/5**. I'm updating your profile now.`), 500);
  }, [currentScore]);

  // ── React when targetScore changes ───────────────────────────────────
  useEffect(() => {
    if (!targetScore || !currentScore || lastAiMsg === `ts${targetScore}`) return;
    setLastAiMsg(`ts${targetScore}`);
    const gap = targetScore - currentScore;
    const msg = gap <= 0
      ? `You're aiming to **maintain** your current level — that's a valid and often underrated goal. Sustainability matters.`
      : gap === 1
      ? `A **+1 target** is focused and achievable within one cycle. I'll generate a tight, actionable plan that doesn't overwhelm.`
      : `You're targeting a **+${gap} jump** — ambitious, but doable if we break it into monthly micro-steps. Write your action plan and I'll refine it.`;
    setTimeout(() => queueAI(msg), 500);
  }, [targetScore]);

  // ── React on submit ───────────────────────────────────────────────────
  useEffect(() => {
    if (!submitted || !currentScore || !targetScore) return;
    setTimeout(() => queueAI(
      `✅ Reflection saved! I'm generating your **personalized growth plan** for ${domain.name}...`
    ), 400);
    setTimeout(() => queueAI(
      `Here are your **3 highest-leverage strategies** for the next 4 weeks:\n\n**1.** Document one specific example per week using voice memos — takes 60 seconds, builds your evidence log.\n\n**2.** Schedule a 10-min check-in with a bilingual family this month. Even informal counts toward your score.\n\n**3.** Before Friday, label one area of your classroom in the student's home language. Small environment signals matter.`
    ), 4000);
  }, [submitted]);

  // ── Send user message ─────────────────────────────────────────────────
  const sendMessage = useCallback(() => {
    const text = inputText.trim();
    if (!text || aiTyping) return;
    setMessages(prev => [...prev, { id: uid(), role: "user", text }]);
    setInputText("");

    // Generic AI reply after a delay
    setTimeout(() => queueAI(
      `That's a great point about **"${text.slice(0, 30)}${text.length > 30 ? "..." : ""}"**. Based on your current stage in ${domain.name}, I'd suggest connecting this to your documentation practice. Want me to generate a specific example?`
    ), 600);
  }, [inputText, aiTyping, domain.name, queueAI]);

  const handleSubmit = () => {
    if (!currentScore || !targetScore) return;
    setSubmitted(true);
  };

  // ─────────────────────────────────────────────────────────────────────
  return (
    <div className="flex h-full overflow-hidden">

      {/* ══════════ LEFT: Growth Form ══════════ */}
      <div className="flex-1 overflow-y-auto">
        {/* Header */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-100 sticky top-0 bg-white z-10">
          <button
            className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center border-none cursor-pointer"
            onClick={() => onNavigate("rating")}>
            <ChevronLeft size={18} />
          </button>
          <div>
            <div className="text-xs font-bold text-[#007890] uppercase tracking-wide">Growth</div>
            <h2 className="text-base font-bold text-slate-700" style={{ fontFamily: "'Nunito', sans-serif" }}>
              {domain.name}
            </h2>
          </div>
        </div>

        <div className="px-4 pt-4 pb-10 flex flex-col gap-5">

          {/* Baseline — horizontal level journey */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">📍 Your Baseline</h3>
            <BaselineJourney prev={domain.previousScore} current={domain.currentScore} />
          </div>

          {/* Evidence upload — before self-assessment */}
          <EvidenceUpload onUpload={(name) => {
            queueAI(`I can see you just uploaded **"${name}"** as evidence. I'll factor this into your growth recommendations — this kind of concrete documentation is exactly what moves teachers from one level to the next. 📎`);
          }} />

          {/* Self-Assessment */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">✏️ Self-Assessment</h3>
            <textarea
              className="w-full text-sm text-slate-700 border border-slate-200 rounded-2xl p-3 bg-slate-50 resize-none outline-none mb-3 font-[inherit]"
              rows={3}
              placeholder="Describe what you're currently doing in this domain..."
              value={currentNote}
              onChange={e => setCurrentNote(e.target.value)}
              style={{ fontFamily: "'Nunito', sans-serif" }}
            />
            <div className="text-xs font-bold text-slate-500 mb-2">Rate your current level</div>
            <div className="flex gap-2">
              {[1,2,3,4,5].map(n => (
                <motion.button key={n}
                  className="flex-1 h-10 rounded-xl font-bold text-sm border-2 cursor-pointer font-[inherit]"
                  style={{
                    background: currentScore === n ? scoreColor(n) : "white",
                    borderColor: currentScore === n ? scoreColor(n) : "#E2E8F0",
                    color: currentScore === n ? "white" : "#718096",
                    transformPerspective: 600,
                  }}
                  whileHover={{ scale: 1.06, rotateX: -5 }}
                  whileTap={{ scale: 0.93, rotateX: 12 }}
                  onClick={() => setCurrentScore(n)}>
                  {n}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Goal */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">🎯 Your Goal</h3>
            <div className="text-xs font-bold text-slate-500 mb-2">Where do you want to be?</div>
            <div className="flex gap-2 mb-3">
              {[1,2,3,4,5].map(n => (
                <motion.button key={n}
                  className="flex-1 h-10 rounded-xl font-bold text-sm border-2 cursor-pointer font-[inherit]"
                  style={{
                    background: targetScore === n ? scoreColor(n) : "white",
                    borderColor: targetScore === n ? scoreColor(n) : "#E2E8F0",
                    color: targetScore === n ? "white" : "#718096",
                    transformPerspective: 600,
                  }}
                  whileHover={{ scale: 1.06, rotateX: -5 }}
                  whileTap={{ scale: 0.93, rotateX: 12 }}
                  onClick={() => setTargetScore(n)}>
                  {n}
                </motion.button>
              ))}
            </div>
            <textarea
              className="w-full text-sm text-slate-700 border border-slate-200 rounded-2xl p-3 bg-slate-50 resize-none outline-none mb-4 font-[inherit]"
              rows={3}
              placeholder="What will you do to get there? E.g., 'I will hold monthly meetings...'"
              value={goalNote}
              onChange={e => setGoalNote(e.target.value)}
              style={{ fontFamily: "'Nunito', sans-serif" }}
            />
            <motion.button
              className="w-full text-white font-bold text-base py-4 rounded-full border-none cursor-pointer font-[inherit] mt-1"
              style={{
                background: currentScore && targetScore ? "#007890" : "#CBD5E0",
                boxShadow: currentScore && targetScore ? "0 4px 16px rgba(0,120,144,0.35)" : "none",
              }}
              whileTap={currentScore && targetScore ? { scale: 0.97 } : {}}
              onClick={handleSubmit}
              disabled={!currentScore || !targetScore}>
              Save Reflection →
            </motion.button>
          </div>

        </div>
      </div>

      {/* ══════════ RIGHT: AI Chat Panel ══════════ */}
      <div
        className="hidden md:flex flex-col flex-shrink-0 border-l border-slate-200"
        style={{ width: 380, background: "#F8FAFC" }}
      >
        {/* Panel header */}
        <div
          className="flex items-center gap-3 px-4 py-3 flex-shrink-0"
          style={{ background: "linear-gradient(135deg, #003D4F, #005E71)", borderBottom: "none" }}
        >
          <LiveRadar />
          <div className="flex-1 min-w-0">
            <div className="text-white font-bold text-sm leading-tight">AI Growth Assistant</div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <motion.div
                className="w-1.5 h-1.5 rounded-full bg-emerald-400"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ repeat: Infinity, duration: 1.8 }}
              />
              <span className="text-[10px] font-semibold text-white/60 uppercase tracking-wider">Live · Analyzing your session</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-white/20 flex-shrink-0"
            style={{ background: "rgba(61,168,182,0.15)" }}>
            <Bot size={12} color="#3DA8B6" />
            <span className="text-[10px] font-bold text-[#3DA8B6]">SESEBA AI</span>
          </div>
        </div>

        {/* 3D Robot hero */}
        <div
          className="relative flex-shrink-0 overflow-hidden cursor-crosshair"
          style={{ height: 200, background: "linear-gradient(150deg, #003D4F 0%, #005E71 55%, #007890 100%)" }}
        >
          <Spotlight size={320} />

          {/* Left: copy */}
          <div className="absolute inset-0 flex flex-col justify-center pl-5 z-10 pointer-events-none" style={{ maxWidth: "48%" }}>
            <div
              className="text-[10px] font-bold uppercase tracking-widest mb-2"
              style={{ color: "#3DA8B6" }}
            >
              AI · Live
            </div>
            <div
              className="text-lg font-black leading-tight text-white"
              style={{ fontFamily: "'Nunito', sans-serif" }}
            >
              Your Growth<br />Assistant
            </div>
            <p className="text-[11px] mt-2 leading-snug" style={{ color: "rgba(255,255,255,0.45)" }}>
              Analyzing your reflection in real-time
            </p>
          </div>

          {/* Right: 3D robot */}
          <div className="absolute right-0 top-0 bottom-0" style={{ width: "62%" }}>
            <SplineScene
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full"
            />
          </div>

          {/* Bottom fade */}
          <div
            className="absolute inset-x-0 bottom-0 h-10 pointer-events-none"
            style={{ background: "linear-gradient(to top, #007890, transparent)" }}
          />
        </div>

        {/* Messages area */}
        <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
          <AnimatePresence initial={false}>
            {messages.map((msg, i) => (
              <Bubble key={msg.id} msg={msg} isLatest={i === messages.length - 1} />
            ))}
          </AnimatePresence>
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full gap-3 opacity-40">
              <Sparkles size={28} className="text-slate-400" />
              <p className="text-sm text-slate-400 text-center">Your AI assistant is waking up...</p>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input area */}
        <div className="flex-shrink-0 px-4 py-3 border-t border-slate-200 bg-white">
          <div className="flex items-end gap-2">
            <textarea
              ref={inputRef}
              className="flex-1 text-sm text-slate-700 border border-slate-200 rounded-2xl px-3 py-2.5 bg-slate-50 resize-none outline-none font-[inherit] max-h-24"
              rows={1}
              placeholder="Ask your AI assistant..."
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              onKeyDown={e => {
                if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
              }}
              style={{ fontFamily: "'Nunito', sans-serif" }}
            />
            <motion.button
              className="w-10 h-10 rounded-xl flex items-center justify-center border-none cursor-pointer flex-shrink-0"
              style={{
                background: inputText.trim() && !aiTyping ? "#007890" : "#E2E8F0",
              }}
              whileTap={inputText.trim() ? { scale: 0.93 } : {}}
              onClick={sendMessage}
              disabled={!inputText.trim() || aiTyping}
            >
              <Send size={16} color={inputText.trim() && !aiTyping ? "white" : "#A0AEC0"} />
            </motion.button>
          </div>
          <p className="text-[10px] text-slate-400 mt-2 text-center">
            AI responds in real-time as you fill your reflection
          </p>
        </div>
      </div>

    </div>
  );
}
