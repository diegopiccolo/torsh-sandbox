import { Home, BookOpen, Sprout, User } from "lucide-react";
import type { Screen } from "../../App";

interface Props {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

const items = [
  { id: "rating" as Screen, icon: Home, label: "Home" },
  { id: "courses" as Screen, icon: BookOpen, label: "Learning" },
  { id: "growth" as Screen, icon: Sprout, label: "Growth" },
  { id: "profile" as Screen, icon: User, label: "Profile" },
];

export default function BottomNav({ currentScreen, onNavigate }: Props) {
  return (
    <nav className="flex h-16 bg-white border-t border-slate-100 items-center justify-around flex-shrink-0"
      style={{ boxShadow: "0 -1px 8px rgba(0,0,0,0.06)" }}>
      {items.map(({ id, icon: Icon, label }) => (
        <button
          key={id}
          onClick={() => id !== "profile" && onNavigate(id)}
          className={`flex flex-col items-center gap-1 px-4 py-1.5 border-none bg-none cursor-pointer transition-colors font-[inherit] text-[10px] font-medium ${
            currentScreen === id ? "text-[#007890]" : "text-slate-400"
          }`}
        >
          <Icon size={22} />
          {label}
        </button>
      ))}
    </nav>
  );
}
