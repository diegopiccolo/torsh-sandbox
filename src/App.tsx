import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import BottomNav from "./components/layout/BottomNav";
import AppHeader from "./components/layout/AppHeader";
import RatingSheet from "./components/screens/RatingSheet";
import CourseList from "./components/screens/CourseList";
import LearnMode from "./components/screens/LearnMode";
import GrowthMode from "./components/screens/GrowthMode";

export type Screen = "rating" | "courses" | "learn" | "growth" | "profile";

const screenVariants = {
  initial: { opacity: 0, x: 40 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.25, ease: "easeOut" as const } },
  exit: { opacity: 0, x: -40, transition: { duration: 0.2, ease: "easeIn" as const } },
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("rating");
  const [activeModuleId, setActiveModuleId] = useState<string>("m2");
  const [activeDomainId, setActiveDomainId] = useState<string>("d2");

  const navigate = (screen: Screen, moduleId?: string, domainId?: string) => {
    if (moduleId) setActiveModuleId(moduleId);
    if (domainId) setActiveDomainId(domainId);
    setCurrentScreen(screen);
  };

  return (
    <div className="relative bg-white overflow-hidden flex flex-col mx-auto shadow-xl" style={{ maxWidth: 1055, width: "100%", height: "100dvh" }}>

      <AppHeader />

      <div className="flex-1 overflow-hidden relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            variants={screenVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="absolute inset-0 overflow-y-auto"
            style={{ WebkitOverflowScrolling: "touch" } as React.CSSProperties}
          >
            {currentScreen === "rating" && (
              <RatingSheet onNavigate={navigate} />
            )}
            {currentScreen === "courses" && (
              <CourseList onNavigate={navigate} onSelectModule={(id) => navigate("learn", id)} />
            )}
            {currentScreen === "learn" && (
              <LearnMode moduleId={activeModuleId} onNavigate={navigate} />
            )}
            {currentScreen === "growth" && (
              <GrowthMode domainId={activeDomainId} onNavigate={navigate} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <BottomNav currentScreen={currentScreen} onNavigate={navigate} />
    </div>
  );
}
