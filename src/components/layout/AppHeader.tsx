import { motion } from "framer-motion";
import { PROFESSOR } from "../../data/seseba";

export default function AppHeader() {
  return (
    <header className="flex items-center justify-between px-5 bg-white border-b border-slate-100 z-10 flex-shrink-0" style={{ height: 60 }}>
      {/* Torsh logo */}
      <img
        src="/images/torsh-r-logo.png"
        alt="Torsh"
        style={{ height: 32, objectFit: "contain" }}
      />

      <div className="flex items-center gap-2">
        <motion.div
          className="flex items-center gap-1 text-white text-xs font-bold px-3 py-1.5 rounded-full"
          style={{ background: "linear-gradient(135deg, #FF6B35, #FF8C42)", boxShadow: "0 2px 8px rgba(255,107,53,0.35)" }}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          🔥 {PROFESSOR.streak} weeks
        </motion.div>
        <img src={PROFESSOR.avatar} alt="Alex" className="w-9 h-9 rounded-full border-2 object-cover" style={{ borderColor: "#B8DFF5" }} />
      </div>
    </header>
  );
}
