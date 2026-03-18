import { motion } from "framer-motion";
import type { Domain } from "../../data/seseba";
import { STAGE_LABELS, STAGE_COLORS } from "../../data/seseba";
import { TrendingUp } from "lucide-react";

interface Props { domain: Domain }

/** Circular score indicator with SVG arc */
function ScoreRing({ score, color }: { score: number; color: string }) {
  const r = 22;
  const circ = 2 * Math.PI * r;
  const pct = score / 5;
  return (
    <div className="relative flex-shrink-0" style={{ width: 58, height: 58 }}>
      <svg width="58" height="58" viewBox="0 0 58 58" style={{ transform: "rotate(-90deg)" }}>
        {/* Track */}
        <circle cx="29" cy="29" r={r} stroke="#E2E8F0" strokeWidth="5" fill="none" />
        {/* Filled arc */}
        <motion.circle
          cx="29" cy="29" r={r}
          stroke={color}
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: circ * (1 - pct) }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        />
      </svg>
      {/* Score chip in center */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-bold text-slate-800 leading-none" style={{ fontSize: 16, fontFamily: "'Nunito', sans-serif" }}>
          {score}
        </span>
        <span className="text-slate-400 font-medium" style={{ fontSize: 9 }}>/5</span>
      </div>
    </div>
  );
}

export function DomainScoreCard({ domain }: Props) {
  const delta = domain.currentScore - domain.previousScore;
  const color = STAGE_COLORS[domain.stage];

  return (
    <motion.div
      className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
      style={{ transformPerspective: 600, transformStyle: "preserve-3d", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}
      whileHover={{ rotateY: 4, rotateX: -2, scale: 1.02 }}
    >
      {/* Card header */}
      <div className="flex items-center gap-3 p-4">
        {/* Score ring */}
        <ScoreRing score={domain.currentScore} color={color} />

        {/* Info */}
        <div className="flex-1 min-w-0">
          {/* Stage chip */}
          <span
            className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-full text-white mb-1"
            style={{ background: color }}
          >
            {STAGE_LABELS[domain.stage]}
          </span>
          <div className="text-sm font-semibold text-slate-700 leading-tight truncate">{domain.name}</div>

          {/* Progress bar */}
          <div className="mt-2 h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: color }}
              initial={{ width: 0 }}
              animate={{ width: `${domain.progress}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Delta */}
        <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
          {delta > 0 && (
            <div className="flex items-center gap-0.5 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full">
              <TrendingUp size={10} />
              +{delta}
            </div>
          )}
          {delta === 0 && <div className="text-[10px] text-slate-300 font-medium px-1.5">–</div>}
        </div>
      </div>

      {/* Sparkline — always visible */}
      <div className="px-4 pb-4 border-t border-slate-100 pt-3">
        <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wide mb-2">Last 6 months</div>
        <div className="flex items-end gap-1.5 h-10">
          {domain.history.map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div
                className="w-full rounded-sm"
                style={{
                  height: `${(h.score / 5) * 36}px`,
                  background: color,
                  opacity: i === domain.history.length - 1 ? 1 : 0.3 + i * 0.12,
                }}
              />
              <span className="text-[9px] text-slate-400">{h.month}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
