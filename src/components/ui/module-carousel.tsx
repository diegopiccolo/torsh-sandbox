import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, BookOpen, Users, LayoutDashboard, Target, MessageSquare, FileText, BarChart2, Lightbulb, Globe, Handshake, CheckCircle2 } from "lucide-react";
import { MODULES } from "../../data/seseba";

const MODULE_ICONS: Record<string, React.ElementType> = {
  m1: BookOpen, m2: Users, m3: LayoutDashboard, m4: Target,
  m5: MessageSquare, m6: FileText, m7: BarChart2, m8: Lightbulb, m9: Globe, m10: Handshake,
};

const CHIP_H = 44; // height + gap per chip step
const VISIBLE = 4; // chips visible at once

interface Props {
  onContinue: (moduleId: string) => void;
}

export function ModuleCarousel({ onContinue }: Props) {
  const [activeIdx, setActiveIdx] = useState(1);

  return (
    <div
      className="relative overflow-hidden rounded-xl border border-slate-200 flex"
      style={{ height: 320, background: "#fff" }}
    >
      {/* Left: chip list */}
      <div
        className="relative py-3 px-2.5 border-r border-slate-100 flex-shrink-0"
        style={{ width: "42%", height: "100%", overflow: "hidden", background: "#F8FAFB" }}
      >
        {/* Fade masks */}
        <div
          className="absolute inset-x-0 top-0 h-8 pointer-events-none z-10"
          style={{ background: "linear-gradient(to bottom, #F8FAFB, transparent)" }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-8 pointer-events-none z-10"
          style={{ background: "linear-gradient(to top, #F8FAFB, transparent)" }}
        />

        {/* Sliding list */}
        <motion.div
          className="flex flex-col gap-1.5 w-full"
          animate={{
            y: Math.min(0, Math.max(
              -((MODULES.length - VISIBLE) * CHIP_H),
              Math.floor(VISIBLE / 2) * CHIP_H - activeIdx * CHIP_H
            ))
          }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          {MODULES.map((mod, i) => {
            const Icon = MODULE_ICONS[mod.id];
            const isActive = i === activeIdx;
            const isLocked = mod.status === "locked";
            const isCompleted = mod.status === "completed";
            return (
              <motion.button
                key={mod.id}
                className={`flex items-center gap-2 px-2.5 py-2 rounded-xl text-left border relative overflow-hidden transition-all ${
                  isActive
                    ? "border-[#007890] shadow-sm"
                    : isLocked
                      ? "bg-white border-slate-100 cursor-not-allowed"
                      : "bg-white border-slate-200 hover:border-[#007890]/40 cursor-pointer"
                }`}
                style={{
                  minHeight: 38,
                  background: isActive ? "#007890" : undefined,
                  color: isActive ? "#fff" : isLocked ? "#A0AEC0" : "#374151",
                }}
                animate={{ opacity: isLocked ? 0.5 : 1 }}
                onClick={() => !isLocked && setActiveIdx(i)}
              >
                {/* Shimmer on active */}
                {isActive && !isLocked && (
                  <motion.div
                    className="absolute inset-0 pointer-events-none"
                    style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent)" }}
                    animate={{ x: ["-100%", "200%"] }}
                    transition={{ repeat: Infinity, duration: 2.5, ease: "linear", repeatDelay: 2 }}
                  />
                )}

                <div className="relative flex-shrink-0">
                  {isLocked ? <Lock size={12} /> : <Icon size={12} />}
                </div>

                {/* Full title, CSS-truncated */}
                <span className="text-[11px] font-semibold leading-tight flex-1 min-w-0 truncate">
                  {mod.title}
                </span>

                {isCompleted && (
                  <CheckCircle2
                    size={12}
                    className="flex-shrink-0"
                    style={{ color: isActive ? "rgba(255,255,255,0.75)" : "#10B981" }}
                  />
                )}
              </motion.button>
            );
          })}
        </motion.div>
      </div>

      {/* Right: active module card — fills full height */}
      <div className="flex-1 relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIdx}
            className="absolute inset-0 flex flex-col"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
          >
            {/* Image — fills all available space */}
            <div className="relative flex-1 overflow-hidden">
              <img
                src={MODULES[activeIdx]?.image}
                className="w-full h-full object-cover"
                style={{
                  filter: MODULES[activeIdx]?.status === "locked"
                    ? "grayscale(0.6) brightness(0.7)"
                    : "none",
                }}
                alt={MODULES[activeIdx]?.title}
              />
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.1) 55%, transparent 100%)" }}
              />

              {MODULES[activeIdx]?.status === "locked" && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-black/40 rounded-full p-3">
                    <Lock size={22} color="white" />
                  </div>
                </div>
              )}

              {/* Progress bar */}
              {MODULES[activeIdx]?.status === "in-progress" && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                  <div
                    className="h-full"
                    style={{ width: `${MODULES[activeIdx]?.progress}%`, background: "#3DA8B6" }}
                  />
                </div>
              )}

              {/* Status chip */}
              {MODULES[activeIdx]?.status === "completed" && (
                <div className="absolute top-3 right-3 bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  ✓ Complete
                </div>
              )}
              {MODULES[activeIdx]?.status === "in-progress" && (
                <div className="absolute top-3 right-3 text-white text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: "#007890" }}>
                  {MODULES[activeIdx]?.progress}% done
                </div>
              )}

              {/* Title + time */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="text-white font-bold text-base leading-tight drop-shadow-sm">
                  {MODULES[activeIdx]?.title}
                </div>
                <div className="text-white/60 text-[11px] mt-1">
                  ⏱ {MODULES[activeIdx]?.estimatedTime}
                </div>
              </div>
            </div>

            {/* CTA */}
            {MODULES[activeIdx]?.status !== "locked" && (
              <motion.button
                className="flex-shrink-0 w-full py-3 text-white font-bold text-sm border-none cursor-pointer font-[inherit]"
                style={{ background: "#007890" }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onContinue(MODULES[activeIdx].id)}
              >
                {MODULES[activeIdx]?.status === "completed" ? "Review Module →" : "Continue →"}
              </motion.button>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
