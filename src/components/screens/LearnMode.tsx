import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronDown, Play } from "lucide-react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "../ui/accordion";
import { AICoachCard } from "../ui/ai-coach-card";
import { MODULES, DOMAINS } from "../../data/seseba";
import type { Screen } from "../../App";

interface Props {
  moduleId: string;
  onNavigate: (screen: Screen) => void;
}

function InlineGrowthPanel({ domainId }: { domainId: string }) {
  const domain = DOMAINS.find(d => d.id === domainId) ?? DOMAINS[1];
  const [currentScore, setCurrentScore] = useState<number | null>(null);
  const [targetScore, setTargetScore] = useState<number | null>(null);
  const [currentNote, setCurrentNote] = useState("");
  const [goalNote, setGoalNote] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const aiCardRef = useRef<HTMLDivElement>(null);

  const scoreColors = (s: number) => s <= 2 ? "#FF7F30" : s === 3 ? "#3DA8B6" : "#57A84C";

  const handleSubmit = () => {
    setSubmitted(true);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 4000);
    setTimeout(() => {
      aiCardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 1800);
  };

  return (
    <div className="relative">
      <AnimatePresence>
        {showToast && (
          <motion.div
            className="fixed top-4 left-1/2 z-50 bg-slate-800 text-white px-4 py-3 rounded-2xl shadow-xl text-sm font-semibold flex items-center gap-2"
            style={{ transform: "translateX(-50%)", maxWidth: 340 }}
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            ✨ Suggestion generated!
          </motion.div>
        )}
      </AnimatePresence>

      <div className="px-4 pt-4 pb-6 flex flex-col gap-5">
        {/* Baseline */}
        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">📍 Your Baseline</h3>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-2xl p-4">
              <div className="text-3xl font-bold" style={{ fontFamily: "'Nunito', sans-serif", color: "#FF7F30" }}>
                {domain.previousScore}<span className="text-base text-amber-400">/5</span>
              </div>
              <div>
                <div className="text-xs font-bold text-amber-700">Where you were</div>
                <div className="text-xs text-amber-600">October 2025</div>
              </div>
            </div>
            <div className="flex justify-center">
              <motion.div animate={{ y: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                <ChevronDown size={20} className="text-[#007890]" />
              </motion.div>
            </div>
            <div className="flex items-center gap-3 bg-[#DBECEF] border border-[#B2D8E0] rounded-2xl p-4">
              <div className="text-3xl font-bold" style={{ fontFamily: "'Nunito', sans-serif", color: "#007890" }}>
                {domain.currentScore}<span className="text-base text-[#007890]/60">/5</span>
              </div>
              <div>
                <div className="text-xs font-bold text-[#007890]">Where you are now</div>
                <div className="text-xs text-[#007890]/70">
                  March 2026 · <span className="text-emerald-600 font-bold">+{domain.currentScore - domain.previousScore} ↑</span>
                </div>
              </div>
            </div>
          </div>
        </div>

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
                className="flex-1 h-10 rounded-xl font-bold text-sm border-2 cursor-pointer font-[inherit] transition-all"
                style={{
                  background: currentScore === n ? scoreColors(n) : "white",
                  borderColor: currentScore === n ? scoreColors(n) : "#E2E8F0",
                  color: currentScore === n ? "white" : "#718096",
                  transformPerspective: 600,
                  transformStyle: "preserve-3d",
                }}
                whileHover={{ scale: 1.05, rotateX: -5, rotateY: 3 }}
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
                className="flex-1 h-10 rounded-xl font-bold text-sm border-2 cursor-pointer font-[inherit] transition-all"
                style={{
                  background: targetScore === n ? scoreColors(n) : "white",
                  borderColor: targetScore === n ? scoreColors(n) : "#E2E8F0",
                  color: targetScore === n ? "white" : "#718096",
                  transformPerspective: 600,
                  transformStyle: "preserve-3d",
                }}
                whileHover={{ scale: 1.05, rotateX: -5, rotateY: 3 }}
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
            className="w-full text-white font-bold text-base py-4 rounded-full border-none cursor-pointer font-[inherit] disabled:opacity-40"
            style={{ background: "#007890", boxShadow: "0 4px 16px rgba(0,120,144,0.35)", transformPerspective: 600 }}
            whileTap={{ scale: 0.96, rotateX: 8 }}
            onClick={handleSubmit}
            disabled={!currentScore || !targetScore}>
            Save Reflection & Get Suggestions →
          </motion.button>
        </div>

        {/* AI Coach */}
        <div ref={aiCardRef}>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">🤖 AI Coach</h3>
          {submitted && currentScore && targetScore ? (
            <AICoachCard domainId={domainId} currentScore={currentScore} targetScore={targetScore} />
          ) : (
            <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-6 text-center">
              <div className="text-2xl mb-2">✨</div>
              <div className="text-sm text-slate-400 font-medium">Complete your reflection to receive personalized suggestions</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const DOMAIN_FOR_MODULE: Record<string, string> = {
  m1: "d1",
  m2: "d2",
  m3: "d3",
  m4: "d4",
  m5: "d5",
  m6: "d6",
};

export default function LearnMode({ moduleId, onNavigate }: Props) {
  const [tab, setTab] = useState<"learn" | "growth">("learn");
  const mod = MODULES.find(m => m.id === moduleId) ?? MODULES[1];
  const domainId = DOMAIN_FOR_MODULE[moduleId] ?? "d2";

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-100 flex-shrink-0">
        <button className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center border-none cursor-pointer"
          onClick={() => onNavigate("courses")}>
          <ChevronLeft size={18} />
        </button>
        <div>
          <div className="text-xs font-bold text-[#007890] uppercase tracking-wide">Module {mod.number}</div>
          <h2 className="text-base font-bold text-slate-700" style={{ fontFamily: "'Nunito', sans-serif" }}>{mod.title}</h2>
        </div>
      </div>

      {/* Unit progress */}
      <div className="px-4 pt-3 flex-shrink-0">
        <div className="flex justify-between text-xs text-slate-500 mb-1.5">
          <span>Unit 1 of 3</span>
          <span className="text-[#007890] font-bold">33%</span>
        </div>
        <div className="flex gap-1.5">
          {[1, 0.5, 0].map((fill, i) => (
            <div key={i} className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
              <motion.div className="h-full bg-[#007890] rounded-full"
                initial={{ width: 0 }} animate={{ width: `${fill*100}%` }}
                transition={{ duration: 0.6, delay: i * 0.1 }} />
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-100 relative mt-3 flex-shrink-0">
        {(["learn", "growth"] as const).map(t => (
          <button key={t}
            className={`flex-1 py-3 text-sm font-semibold border-none bg-white cursor-pointer font-[inherit] transition-colors ${tab === t ? "text-[#007890]" : "text-slate-400"}`}
            onClick={() => setTab(t)}>
            {t === "learn" ? "Learn" : "Growth"}
          </button>
        ))}
        <motion.div className="absolute bottom-0 h-0.5 w-1/2 bg-[#007890] rounded-t"
          layout layoutId="tab-underline"
          style={{ left: tab === "learn" ? 0 : "50%" }} />
      </div>

      {/* Swipe hint */}
      {tab === "learn" && (
        <div className="flex items-center justify-center gap-2 py-2 bg-slate-50 border-b border-slate-100 text-xs text-slate-400 flex-shrink-0">
          <span>→</span> Swipe to practice
        </div>
      )}

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto min-h-0">
        <AnimatePresence mode="wait">
          {tab === "learn" ? (
            <motion.div key="learn" className="pb-20"
              initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
              <img src={mod.image} className="w-full h-48 object-cover" alt={mod.title} />
              <div className="p-5">
                <div className="inline-flex items-center gap-1.5 bg-[#DBECEF] text-[#007890] text-xs font-bold px-3 py-1 rounded-lg mb-3">
                  Unit 1
                </div>
                <h2 className="text-xl font-bold text-slate-800 mb-3" style={{ fontFamily: "'Nunito', sans-serif" }}>
                  Why Family Engagement Matters
                </h2>
                <p className="text-sm text-slate-500 leading-relaxed mb-3">
                  Families are a child's first and most important educators. For emergent bilingual students, the school-family partnership creates an essential bridge between the languages and cultures the child navigates daily.
                </p>
                <p className="text-sm text-slate-500 leading-relaxed mb-4">
                  Research shows that when teachers actively communicate with families — respecting their heritage language and valuing their cultural practices — students develop greater linguistic confidence and better academic performance.
                </p>

                <div className="mb-4">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-2">Module Units</div>
                  <div className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-100">
                    {mod.units.map((unit) => (
                      <div key={unit.id} className="flex items-center gap-3 px-4 py-3">
                        <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 bg-slate-300" />
                        <span className="flex-1 text-[13px] font-medium text-slate-700">{unit.title}</span>
                        {unit.completed ? (
                          <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full flex-shrink-0">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                            Completed
                          </span>
                        ) : (
                          <span className="text-[10px] text-slate-400 flex-shrink-0">{unit.duration} · {unit.type}</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <motion.div className="bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl p-6 flex flex-col items-center gap-3 cursor-pointer"
                  whileTap={{ borderColor: "#007890", backgroundColor: "#DBECEF" }}>
                  <div className="w-14 h-14 rounded-full bg-[#007890] flex items-center justify-center shadow-lg">
                    <Play size={22} fill="white" color="white" className="ml-0.5" />
                  </div>
                  <div className="text-sm font-semibold text-slate-700 text-center">Video: Family Engagement Strategies</div>
                  <div className="text-xs text-slate-400">⏱ 12 minutes</div>
                </motion.div>
              </div>
            </motion.div>
          ) : (
            <motion.div key="growth"
              initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
              <InlineGrowthPanel domainId={domainId} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* CTA pinned at bottom — only on Learn tab */}
      {tab === "learn" && (
        <div className="flex-shrink-0 px-4 pb-3 pt-2 bg-white border-t border-slate-100">
          <motion.button
            className="w-full text-white font-bold text-base py-4 rounded-full border-none cursor-pointer font-[inherit]"
            style={{ background: "#007890", boxShadow: "0 4px 16px rgba(0,120,144,0.35)" }}
            whileTap={{ scale: 0.97 }}>
            Next Unit →
          </motion.button>
        </div>
      )}
    </div>
  );
}
