import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EvolutionChart } from "../ui/evolution-chart";
import { DomainAccordion } from "../ui/domain-accordion";
import { ModuleCarousel } from "../ui/module-carousel";
import { DOMAINS, PROFESSOR, BADGES, STAGE_COLORS } from "../../data/seseba";
import { BookOpen, BarChart2, Clock, TrendingUp, Award } from "lucide-react";
import type { Screen } from "../../App";

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

interface Props { onNavigate: (screen: Screen, moduleId?: string, domainId?: string) => void }

// ── Segmented donut — with title + hover legend ───────────────────────────
function ScoreDonut({ domains }: { domains: typeof DOMAINS }) {
  const [hovered, setHovered] = useState(false);
  const cx = 65, cy = 65, r = 50, sw = 9;
  const circ = 2 * Math.PI * r;
  const n = domains.length;
  const gapDeg = 4;
  const segDeg = (360 - n * gapDeg) / n;
  const maxLen = (segDeg / 360) * circ;
  const avgScore = domains.reduce((s, d) => s + d.currentScore, 0) / n;
  const prevAvg = domains.reduce((s, d) => s + d.previousScore, 0) / n;
  const delta = +(avgScore - prevAvg).toFixed(1);

  return (
    <div className="relative flex-shrink-0 flex flex-col items-center gap-1" style={{ zIndex: 10 }}>
      {/* Title */}
      <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
        Overall Score
      </div>

      {/* Donut button */}
      <motion.button
        className="relative cursor-pointer border-none bg-transparent p-0"
        style={{ width: 130, height: 130 }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        onClick={() => scrollTo("domains-section")}
      >
        <svg width="130" height="130" viewBox="0 0 130 130">
          {domains.map((d, i) => {
            const startAngle = -90 + i * (segDeg + gapDeg);
            const color = STAGE_COLORS[d.stage];
            const filled = (d.currentScore / 5) * maxLen;
            return (
              <g key={d.id} transform={`rotate(${startAngle}, ${cx}, ${cy})`}>
                <circle
                  cx={cx} cy={cy} r={r} fill="none"
                  stroke="#EEF2F7" strokeWidth={sw}
                  strokeDasharray={`${maxLen} ${circ - maxLen}`}
                  strokeLinecap="butt"
                />
                <motion.circle
                  cx={cx} cy={cy} r={r} fill="none"
                  stroke={color} strokeWidth={sw} strokeLinecap="round"
                  initial={{ strokeDasharray: `0 ${circ}` }}
                  animate={{ strokeDasharray: `${filled} ${circ - filled}` }}
                  transition={{ duration: 0.9, delay: i * 0.1, ease: "easeOut" }}
                />
              </g>
            );
          })}
        </svg>

        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <div className="text-2xl font-black text-slate-800 leading-none" style={{ fontFamily: "'Nunito', sans-serif" }}>
            {avgScore.toFixed(1)}
          </div>
          <div className="text-[9px] text-slate-400 font-semibold mt-0.5">out of 5</div>
          {delta > 0 && (
            <div className="mt-1.5 flex items-center gap-0.5 text-[9px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full">
              <TrendingUp size={8} />+{delta}
            </div>
          )}
        </div>
      </motion.button>

      {/* Hover legend tooltip */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            className="absolute z-50 left-0 rounded-xl overflow-hidden"
            style={{
              top: "calc(100% + 8px)",
              width: 240,
              background: "#003D4F",
              boxShadow: "0 12px 32px rgba(0,61,79,0.28)",
            }}
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.97 }}
            transition={{ duration: 0.15 }}
          >
            {/* Header */}
            <div className="px-3 py-2 border-b border-white/10">
              <div className="text-[10px] font-bold text-white/50 uppercase tracking-widest">How it's calculated</div>
              <div className="text-xs font-semibold text-white/80 mt-0.5">
                Average of {n} domain scores (1–5)
              </div>
            </div>

            {/* Domain rows */}
            <div className="px-3 py-2 flex flex-col gap-1.5">
              {domains.map((d) => {
                const color = STAGE_COLORS[d.stage];
                const pct = (d.currentScore / 5) * 100;
                return (
                  <div key={d.id} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: color }} />
                    <div className="flex-1 min-w-0">
                      <div className="text-[10px] font-semibold text-white/80 truncate leading-none mb-0.5">
                        {d.name}
                      </div>
                      <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${pct}%`, background: color }}
                        />
                      </div>
                    </div>
                    <div className="text-[11px] font-black flex-shrink-0" style={{ color, fontFamily: "'Nunito', sans-serif" }}>
                      {d.currentScore}/5
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer hint */}
            <div className="px-3 py-1.5 border-t border-white/10 text-[9px] text-white/35 font-medium">
              Click to explore each domain ↓
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Single stat cell ─────────────────────────────────────────────────────
function StatCell({ icon, value, label, color = "#007890" }: { icon: React.ReactNode; value: string; label: string; color?: string }) {
  return (
    <div className="flex flex-col items-center gap-0.5 p-2">
      <div style={{ color }}>{icon}</div>
      <div className="text-sm font-black text-slate-800 leading-none" style={{ fontFamily: "'Nunito', sans-serif" }}>{value}</div>
      <div className="text-[9px] text-slate-400 font-semibold text-center leading-tight">{label}</div>
    </div>
  );
}

export default function RatingSheet({ onNavigate }: Props) {
  const [period, setPeriod] = useState<"monthly" | "quarterly">("monthly");

  return (
    <div className="pb-28 min-h-full" style={{ background: "#F5F7FA" }}>

      {/* ── Welcome hero ── */}
      <div className="px-4 pt-5 pb-4">
        <h1 className="text-2xl font-black text-slate-800 leading-tight mb-1" style={{ fontFamily: "'Nunito', sans-serif" }}>
          Welcome, Alex Figueras
        </h1>
        <p className="text-sm text-slate-500 mb-4">What do you want to do today?</p>

        <div className="flex gap-2.5">
          <motion.button
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold border-none cursor-pointer font-[inherit] text-white"
            style={{ background: "#007890", boxShadow: "0 3px 14px rgba(0,120,144,0.28)" }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollTo("carousel-section")}
          >
            <BookOpen size={15} />
            Continue Learning
          </motion.button>
          <motion.button
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold border cursor-pointer font-[inherit]"
            style={{ background: "white", color: "#007890", borderColor: "#007890" }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollTo("domains-section")}
          >
            <BarChart2 size={15} />
            See Your Progress
          </motion.button>
        </div>
      </div>

      {/* ── Learning Path carousel ── */}
      <div id="carousel-section" className="mx-4 mb-4">
        <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Your Learning Path</h3>
        <ModuleCarousel onContinue={(id) => onNavigate("learn", id)} />
      </div>

      {/* ── Main dashboard card: donut LEFT + stats RIGHT ── */}
      <div
        className="mx-4 mb-4 bg-white rounded-xl border border-slate-100"
        style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}
      >
        <div className="flex items-start gap-2 p-4">
          <ScoreDonut domains={DOMAINS} />

          <div className="w-px self-stretch bg-slate-100 mx-1" />

          {/* 2×2 stat grid */}
          <div className="flex-1 grid grid-cols-2 gap-0 divide-x divide-y divide-slate-100">
            <StatCell
              icon={<BookOpen size={13} />}
              value={`${PROFESSOR.modulesCompleted}/${PROFESSOR.totalModules}`}
              label="Modules done"
            />
            <StatCell
              icon={<Award size={13} />}
              value={`${PROFESSOR.totalProgress}%`}
              label="Complete"
              color="#57A84C"
            />
            <StatCell
              icon={<Clock size={13} />}
              value={PROFESSOR.estimatedTimeRemaining}
              label="Time left"
              color="#FF7F30"
            />
            <StatCell
              icon={<TrendingUp size={13} />}
              value={`+${(PROFESSOR.averageScore - PROFESSOR.averageScorePrevious).toFixed(1)}`}
              label="Growth"
              color="#3DA8B6"
            />
          </div>
        </div>
      </div>

      {/* ── SESEBA Domains accordion ── */}
      <div id="domains-section" className="mx-4 mb-4">
        <div className="mb-3">
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">SESEBA Domains</h3>
          <p className="text-xs text-slate-400 mt-1">
            These {DOMAINS.length} areas make up your overall score.
          </p>
        </div>
        <DomainAccordion domains={DOMAINS} onNavigate={(id) => onNavigate("learn", id)} />
      </div>

      {/* ── Score Evolution ── */}
      <div
        className="mx-4 mb-4 bg-white rounded-xl p-4 border border-slate-100"
        style={{ boxShadow: "0 2px 10px rgba(0,0,0,0.04)" }}
      >
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Score Evolution</h3>
          <div className="flex bg-slate-100 rounded-full p-0.5">
            {(["monthly", "quarterly"] as const).map((p) => (
              <button
                key={p}
                className={`text-xs font-semibold px-3 py-1 rounded-full border-none cursor-pointer font-[inherit] transition-all ${
                  period === p ? "text-white shadow" : "bg-transparent text-slate-500"
                }`}
                style={{ background: period === p ? "#007890" : undefined }}
                onClick={() => setPeriod(p)}
              >
                {p === "monthly" ? "Monthly" : "Quarterly"}
              </button>
            ))}
          </div>
        </div>
        <EvolutionChart period={period} />
      </div>

      {/* ── Recent badges ── */}
      <div className="mx-4">
        <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Recent Achievements</h3>
        <div className="flex gap-3">
          {BADGES.filter((b) => b.earned).slice(0, 2).map((b, i) => (
            <motion.div
              key={b.id}
              className="flex-1 bg-white border border-slate-100 rounded-xl p-4 flex flex-col items-center gap-2"
              style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.15 }}
            >
              <span className="text-3xl">{b.icon}</span>
              <span className="text-xs font-bold text-slate-700 text-center">{b.label}</span>
            </motion.div>
          ))}
        </div>
      </div>

    </div>
  );
}
