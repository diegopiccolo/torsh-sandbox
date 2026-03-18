import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, ChevronDown, BookOpen, Users, LayoutDashboard, Target, PlayCircle, MessageSquare, FileText, BarChart2, Lightbulb, Globe, Handshake, Clock } from "lucide-react";
import { MODULES, PROFESSOR } from "../../data/seseba";
import type { Screen } from "../../App";

interface Props {
  onNavigate: (screen: Screen) => void;
  onSelectModule: (id: string) => void;
}

const MODULE_ICONS: Record<string, React.ElementType> = {
  m1: BookOpen, m2: Users, m3: LayoutDashboard, m4: Target,
  m5: MessageSquare, m6: FileText, m7: BarChart2, m8: Lightbulb, m9: Globe, m10: Handshake,
};

/** Inline module detail that expands on click */
function ModuleCard({
  mod,
  index,
  onOpen,
}: {
  mod: (typeof MODULES)[number];
  index: number;
  onOpen: () => void;
}) {
  const [open, setOpen] = useState(false);
  const isLocked = mod.status === "locked";
  const isProgress = mod.status === "in-progress";
  const isComplete = mod.status === "completed";
  const Icon = MODULE_ICONS[mod.id] ?? BookOpen;

  return (
    <motion.div
      className="border border-slate-200 bg-white overflow-hidden"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: isLocked ? 0.55 : 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      {/* ── Header row ── */}
      <div
        className="flex items-center gap-3 px-4 py-3 cursor-pointer select-none"
        onClick={() => !isLocked && setOpen((v) => !v)}
      >
        {/* Module icon */}
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ background: "#F0F9FB", color: "#007890" }}
        >
          {isLocked ? <Lock size={14} className="text-slate-400" /> : <Icon size={14} />}
        </div>

        {/* Meta */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-400 mb-0.5">
            <span>Module {mod.number}</span>
            <span>·</span>
            <Clock size={10} />
            <span>{mod.estimatedTime}</span>
          </div>
          <div className="text-sm font-bold text-slate-800 truncate">{mod.title}</div>
        </div>

        {/* Status chip + chevron */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {isComplete && (
            <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
              Completed
            </span>
          )}
          {isProgress && (
            <span className="flex items-center gap-1 text-[10px] font-semibold text-[#007890] bg-[#EAF5F7] border border-[#C0DDE3] px-2 py-0.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#007890] inline-block" />
              In Progress
            </span>
          )}
          {!isLocked && (
            <ChevronDown
              size={15}
              className="text-slate-400 transition-transform duration-200"
              style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
            />
          )}
        </div>
      </div>

      {/* ── Expanded content ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            {/* Module image */}
            <div className="relative" style={{ height: 160 }}>
              <img
                src={mod.image}
                className="w-full h-full object-cover"
                alt={mod.title}
              />
              {/* Progress bar overlay */}
              {isProgress && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/30">
                  <div
                    className="h-full"
                    style={{ width: `${mod.progress}%`, background: "#3DA8B6" }}
                  />
                </div>
              )}
            </div>

            {/* Units list */}
            {mod.units.length > 0 && (
              <div className="border-t border-slate-100">
                {mod.units.map((u, ui) => (
                  <div
                    key={u.id}
                    className={`flex items-center gap-3 px-4 py-3 text-sm ${
                      ui < mod.units.length - 1 ? "border-b border-slate-100" : ""
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 bg-slate-300" />
                    <span className="flex-1 font-medium text-slate-700 text-[13px]">{u.title}</span>
                    {u.completed ? (
                      <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full flex-shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                        Completed
                      </span>
                    ) : (
                      <span className="text-[10px] text-slate-400 flex-shrink-0">{u.duration}</span>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* CTA */}
            <div className="px-4 py-3 border-t border-slate-100">
              <motion.button
                className="w-full py-2.5 rounded-xl text-white font-bold text-sm border-none cursor-pointer font-[inherit] flex items-center justify-center gap-2"
                style={{ background: "#007890" }}
                whileTap={{ scale: 0.97 }}
                onClick={onOpen}
              >
                <PlayCircle size={15} />
                {isComplete ? "Review Module" : "Continue Module"}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function CourseList({ onNavigate, onSelectModule }: Props) {
  const [mode, setMode] = useState<"map" | "list">("map");

  return (
    <div className="pb-24 min-h-full">
      {/* Mode toggle */}
      <div className="px-4 pt-4 pb-3">
        <div className="flex bg-slate-100 rounded-full p-1 border border-slate-200">
          <button
            onClick={() => setMode("map")}
            className={`flex-1 py-2 rounded-full text-sm font-semibold border-none cursor-pointer font-[inherit] transition-all ${
              mode === "map" ? "text-white shadow" : "bg-transparent text-slate-500"
            }`}
            style={{ background: mode === "map" ? "#007890" : undefined }}
          >
            📋 Contents
          </button>
          <button
            onClick={() => setMode("list")}
            className={`flex-1 py-2 rounded-full text-sm font-semibold border-none cursor-pointer font-[inherit] transition-all ${
              mode === "list" ? "text-white shadow" : "bg-transparent text-slate-500"
            }`}
            style={{ background: mode === "list" ? "#007890" : undefined }}
          >
            📋 List
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* ═══ LIST MODE ═══ */}
        {mode === "list" && (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="px-4 flex flex-col gap-3"
          >
            {/* Global progress */}
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
              <div className="flex gap-3 text-xs text-slate-500 font-semibold mb-2 flex-wrap">
                <span>{PROFESSOR.modulesCompleted} / {PROFESSOR.totalModules} modules</span>
                <span>·</span>
                <span>{PROFESSOR.totalProgress}% complete</span>
                <span>·</span>
                <span>{PROFESSOR.estimatedTimeRemaining} left</span>
              </div>
              <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: "#007890" }}
                  initial={{ width: 0 }}
                  animate={{ width: `${PROFESSOR.totalProgress}%` }}
                  transition={{ duration: 0.8 }}
                />
              </div>
            </div>

            {/* Continue card (quick access) */}
            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                Continue where you stopped
              </div>
              <motion.div
                className="flex items-center gap-3 p-4 rounded-2xl cursor-pointer"
                style={{ background: "linear-gradient(135deg, #DBECEF, #bbd8de)", border: "1.5px solid #80C1CB" }}
                whileTap={{ scale: 0.98 }}
                onClick={() => { onSelectModule("m2"); onNavigate("learn"); }}
              >
                <img src={MODULES[1].image} className="w-14 h-14 rounded-xl object-cover flex-shrink-0" alt="Family Engagement" />
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] font-bold text-[#007890] uppercase mb-1">Module 2 · In Progress</div>
                  <div className="text-sm font-bold text-slate-700 truncate">Family Engagement</div>
                  <div className="mt-1.5 h-1 bg-[#80C1CB] rounded-full overflow-hidden">
                    <div className="h-full bg-[#007890] rounded-full" style={{ width: "40%" }} />
                  </div>
                </div>
                <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "#007890" }}>
                  <PlayCircle size={18} color="white" />
                </div>
              </motion.div>
            </div>

            {/* Module list — expand/collapse pattern */}
            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">All Modules</div>
              <div className="flex flex-col border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-100">
                {MODULES.map((mod, i) => (
                  <ModuleCard
                    key={mod.id}
                    mod={mod}
                    index={i}
                    onOpen={() => { onSelectModule(mod.id); onNavigate("learn"); }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* ═══ MAP MODE ═══ */}
        {mode === "map" && (
          <motion.div
            key="map"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative px-4 pb-8 overflow-hidden"
            style={{ minHeight: 500 }}
          >
            {/* Floating particles */}
            {Array.from({ length: 8 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full pointer-events-none"
                style={{
                  width: 8 + (i % 3) * 6,
                  height: 8 + (i % 3) * 6,
                  left: `${10 + (i * 12) % 80}%`,
                  top: `${5 + (i * 17) % 60}%`,
                  background: i % 2 === 0 ? "#007890" : "#3DA8B6",
                  opacity: 0.25,
                }}
                animate={{ y: [0, -20, 0], x: [0, 10, 0], opacity: [0.25, 0.55, 0.25] }}
                transition={{ repeat: Infinity, duration: 3 + i * 0.4, ease: "easeInOut" }}
              />
            ))}

            {/* Session label */}
            <div
              className="mt-2 mb-4 px-4 py-3 rounded-2xl text-white text-xs font-bold uppercase tracking-wide flex items-center gap-2"
              style={{ background: "linear-gradient(90deg, #005E71, #007890)" }}
            >
              📚 Session 1 · Module 2 · Family Engagement
            </div>

            {/* Path map */}
            <div className="flex flex-col items-center">
              {[
                { label: "Research\n& Practices", done: true, emoji: "📖" },
                { label: "SESEBA\nIntro", done: true, emoji: "🎬" },
                { label: "Family\nEngagement", active: true, emoji: "📖" },
                { label: "Practice", next: true, emoji: "🎮" },
                { label: "Classroom\nEnv.", locked: true, emoji: "🔒" },
                { label: "Final\nAssessment", locked: true, emoji: "🏆" },
              ].map((node, i) => (
                <div key={i} className="flex flex-col items-center">
                  {i > 0 && (
                    <div
                      className="w-0.5 h-10"
                      style={{ background: (node as any).done ? "#007890" : "#E2E8F0" }}
                    />
                  )}
                  <motion.div
                    className="w-16 h-16 rounded-full flex items-center justify-center text-2xl border-4 relative cursor-pointer"
                    style={{
                      background: (node as any).done ? "#007890" : (node as any).active ? "white" : "#F7FAFC",
                      borderColor: (node as any).done ? "rgba(0,120,144,0.3)" : ((node as any).active || (node as any).next) ? "#007890" : "#E2E8F0",
                      opacity: (node as any).locked ? 0.5 : 1,
                    }}
                    animate={((node as any).active || (node as any).next) ? {
                      boxShadow: ["0 0 0 4px rgba(0,120,144,0.15)", "0 0 0 10px rgba(0,120,144,0.05)", "0 0 0 4px rgba(0,120,144,0.15)"],
                    } : {}}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    onClick={() => !(node as any).locked && onNavigate("learn")}
                  >
                    {node.emoji}
                    {(node as any).done && (
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center border-2 border-white text-white text-[10px]">✓</div>
                    )}
                    {(node as any).active && (
                      <div className="absolute -top-3 -right-3 w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold border-2 border-white" style={{ background: "#007890" }}>AF</div>
                    )}
                  </motion.div>
                  <div
                    className="text-center text-xs text-slate-500 font-medium mt-1.5 whitespace-pre-line leading-tight"
                    style={{ maxWidth: 70, color: (node as any).active ? "#007890" : undefined, fontWeight: (node as any).active ? 700 : undefined }}
                  >
                    {node.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
