import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { AI_SUGGESTIONS, DOMAIN_IMAGES } from "../../data/seseba";

interface Props {
  domainId: string;
  currentScore: number;
  targetScore: number;
}

export function AICoachCard({ domainId, currentScore, targetScore }: Props) {
  const suggestions = AI_SUGGESTIONS[domainId] ?? AI_SUGGESTIONS.default;
  const [idx, setIdx] = useState(0);
  const image = DOMAIN_IMAGES[domainId] ?? DOMAIN_IMAGES.d1;

  return (
    <motion.div
      className="rounded-3xl overflow-hidden border border-slate-200"
      style={{ transformPerspective: 1000, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, rotateX: -20, y: 40 }}
      animate={{ opacity: 1, rotateX: 0, y: 0 }}
      transition={{ type: "spring", stiffness: 180, damping: 18, delay: 0.2 }}
      whileHover={{ rotateY: 4, scale: 1.02 }}
    >
      {/* Image header */}
      <div className="relative h-32 overflow-hidden">
        <motion.img
          src={image}
          alt="Domain"
          className="w-full h-full object-cover"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8 }}
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,120,144,0.8), rgba(0,120,144,0.2))" }} />

        {/* Shimmer badge */}
        <div className="absolute top-3 left-3 overflow-hidden rounded-full">
          <div className="bg-white/20 backdrop-blur text-white text-xs font-bold px-3 py-1 relative">
            ✨ AI Suggestion
            <motion.div
              className="absolute inset-0"
              style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)" }}
              animate={{ x: ["-100%", "200%"] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: "linear", repeatDelay: 1.5 }}
            />
          </div>
        </div>

        {/* Score path */}
        <div className="absolute bottom-3 left-3 right-3">
          <div className="flex items-center gap-2">
            <span className="text-white text-sm font-bold">{currentScore}</span>
            <div className="flex-1 h-1.5 bg-white/30 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-white"
                initial={{ width: `${(currentScore/5)*100}%` }}
                animate={{ width: `${(targetScore/5)*100}%` }}
                transition={{ duration: 1.2, delay: 0.5 }}
              />
            </div>
            <span className="text-white text-sm font-bold">{targetScore}</span>
          </div>
          <div className="text-white/60 text-[10px] mt-1">Current → Target score</div>
        </div>
      </div>

      {/* Suggestion body */}
      <div className="bg-white p-4">
        <AnimatePresence mode="wait">
          <motion.p
            key={idx}
            className="text-sm text-slate-600 leading-relaxed mb-4"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {suggestions[idx]}
          </motion.p>
        </AnimatePresence>

        <div className="flex items-center justify-between">
          <div className="flex gap-1.5">
            {suggestions.map((_, i) => (
              <div key={i} className="w-1.5 h-1.5 rounded-full transition-colors"
                style={{ background: i === idx ? "#007890" : "#E2E8F0" }} />
            ))}
          </div>
          <button
            className="flex items-center gap-1 text-[#007890] text-sm font-semibold border-none bg-none cursor-pointer font-[inherit]"
            onClick={() => setIdx((prev) => (prev + 1) % suggestions.length)}
          >
            Next suggestion <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
