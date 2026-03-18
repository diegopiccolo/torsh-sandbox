import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";
import {
  ChevronDown,
  TrendingUp,
  MinusIcon,
  PlusIcon,
  Search,
  Users,
  LayoutGrid,
  ClipboardList,
  Heart,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import type { Domain, Strategy } from "../../data/seseba";
import { STAGE_LABELS, STAGE_COLORS, MODULES } from "../../data/seseba";
import type { LucideIcon } from "lucide-react";

// domain index → module (1-to-1 by position)
const DOMAIN_MODULE_IDS = ["m1", "m2", "m3", "m4", "m5", "m6"];

const DOMAIN_ICONS: Record<string, LucideIcon> = {
  d1: Search,
  d2: Users,
  d3: LayoutGrid,
  d4: ClipboardList,
  d5: Heart,
  d6: BookOpen,
};

const DOMAIN_ICON_STYLES: Record<string, { text: string; bg: string }> = {
  d1: { text: "text-slate-500", bg: "bg-slate-100" },
  d2: { text: "text-slate-500", bg: "bg-slate-100" },
  d3: { text: "text-slate-500", bg: "bg-slate-100" },
  d4: { text: "text-slate-500", bg: "bg-slate-100" },
  d5: { text: "text-slate-500", bg: "bg-slate-100" },
  d6: { text: "text-slate-500", bg: "bg-slate-100" },
};

function ScoreRing({ score, color }: { score: number; color: string }) {
  const r = 18;
  const circ = 2 * Math.PI * r;
  const pct = score / 5;
  return (
    <div className="relative flex-shrink-0" style={{ width: 44, height: 44 }}>
      <svg width="44" height="44" viewBox="0 0 44 44" style={{ transform: "rotate(-90deg)" }}>
        <circle cx="22" cy="22" r={r} stroke="#E2E8F0" strokeWidth="4" fill="none" />
        <motion.circle
          cx="22" cy="22" r={r}
          stroke={color}
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: circ * (1 - pct) }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-bold text-slate-800 leading-none text-xs">{score}</span>
        <span className="text-slate-400 font-medium" style={{ fontSize: 7 }}>/5</span>
      </div>
    </div>
  );
}

function StageDot({ stage }: { stage: string }) {
  const color = STAGE_COLORS[stage as keyof typeof STAGE_COLORS] ?? "#CBD5E0";
  return (
    <span
      className="inline-block w-2 h-2 rounded-full flex-shrink-0"
      style={{ background: color }}
    />
  );
}

function StrategyRow({ strategy }: { strategy: Strategy }) {
  const color = STAGE_COLORS[strategy.currentStage];
  const label = STAGE_LABELS[strategy.currentStage];

  return (
    <Collapsible className="border-t border-slate-100 bg-slate-50/70">
      <CollapsibleTrigger className="flex items-center gap-2.5 w-full px-4 py-3 text-left cursor-pointer hover:bg-slate-100/60 transition-colors group">
        <ChevronDown
          size={14}
          className="shrink-0 text-slate-400 transition-transform duration-200 group-aria-expanded:rotate-180"
        />
        <div className="flex-1 min-w-0">
          <div className="text-[13px] font-semibold text-slate-700 leading-tight">
            {strategy.name}
          </div>
          <div className="flex items-center gap-1.5 mt-1">
            <StageDot stage={strategy.currentStage} />
            <span
              className="text-[10px] font-bold uppercase tracking-wide"
              style={{ color }}
            >
              {label}
            </span>
          </div>
        </div>
      </CollapsibleTrigger>
      <CollapsibleContent className="overflow-hidden data-open:animate-accordion-down data-closed:animate-accordion-up">
        <div className="px-4 pb-3 pl-9 flex flex-col gap-2">
          {strategy.levels.map((level) => {
            const isActive = level.stage === strategy.currentStage;
            const levelColor = STAGE_COLORS[level.stage];
            return (
              <div
                key={level.stage}
                className={cn(
                  "rounded-lg px-3 py-2.5 border transition-all",
                  isActive
                    ? "border-current bg-white shadow-sm"
                    : "border-transparent bg-slate-50 opacity-60"
                )}
                style={isActive ? { borderColor: levelColor + "40" } : undefined}
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <StageDot stage={level.stage} />
                  <span
                    className={cn(
                      "text-[10px] font-bold uppercase tracking-wide",
                      isActive ? "" : "text-slate-400"
                    )}
                    style={isActive ? { color: levelColor } : undefined}
                  >
                    {STAGE_LABELS[level.stage]}
                    {isActive && " ← current"}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  {level.description}
                </p>
              </div>
            );
          })}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

interface Props {
  domains: Domain[];
  defaultExpanded?: string[];
  onNavigate?: (moduleId: string) => void;
}

export function DomainAccordion({ domains, defaultExpanded, onNavigate }: Props) {
  return (
    <Accordion
      className="w-full -space-y-px"
      defaultValue={defaultExpanded}
    >
      {domains.map((domain, i) => {
        const delta = domain.currentScore - domain.previousScore;
        const color = STAGE_COLORS[domain.stage];
        const IconComp = DOMAIN_ICONS[domain.id] ?? Search;
        const iconStyle = DOMAIN_ICON_STYLES[domain.id] ?? { text: "text-slate-500", bg: "bg-slate-100" };

        const showBadge = i < 2;
        const linkedModuleId = DOMAIN_MODULE_IDS[i];
        const linkedModule = MODULES.find(m => m.id === linkedModuleId);

        return (
          <motion.div
            key={domain.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <AccordionItem
              className="overflow-hidden border border-slate-200 bg-white"
              value={domain.id}
            >
              <AccordionTrigger className="group px-4 py-3 hover:no-underline last-[&>svg]:hidden [&>*[data-slot=accordion-trigger-icon]]:hidden">
                <div className="flex w-full items-center gap-3">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className={cn("p-2 rounded-xl flex-shrink-0", iconStyle.bg, iconStyle.text)}>
                      <IconComp size={18} />
                    </div>

                    <div className="flex-1 min-w-0">
                      {showBadge && (
                        <span
                          className="inline-block text-[9px] font-bold px-1.5 py-0.5 rounded-full text-white mb-0.5"
                          style={{ background: color }}
                        >
                          {STAGE_LABELS[domain.stage]}
                        </span>
                      )}
                      <div className="text-sm font-semibold text-slate-700 leading-tight truncate">
                        {domain.name}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      <ScoreRing score={domain.currentScore} color={color} />
                      <div className="flex flex-col items-end gap-1">
                        {showBadge && delta > 0 && (
                          <div className="flex items-center gap-0.5 text-[9px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full">
                            <TrendingUp size={9} />
                            +{delta}
                          </div>
                        )}
                        <div className="relative size-4 shrink-0">
                          <PlusIcon className="absolute inset-0 size-4 text-slate-400 transition-opacity duration-200 group-aria-expanded:opacity-0" />
                          <MinusIcon className="absolute inset-0 size-4 text-slate-400 opacity-0 transition-opacity duration-200 group-aria-expanded:opacity-100" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="p-0!">
                <div className="px-4 pb-3 pt-1">
                  <div className="flex items-end gap-1.5 h-7 mb-1">
                    {domain.history.map((h, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-0.5">
                        <div
                          className="w-full rounded-sm"
                          style={{
                            height: `${(h.score / 5) * 24}px`,
                            background: color,
                            opacity: idx === domain.history.length - 1 ? 1 : 0.25 + idx * 0.12,
                          }}
                        />
                        <span className="text-[8px] text-slate-400">{h.month}</span>
                      </div>
                    ))}
                  </div>
                  <div className="text-[9px] text-slate-400 font-medium uppercase tracking-wide mb-2">
                    Last 6 months · {domain.strategies.length} strategies
                  </div>
                </div>
                {domain.strategies.map((strategy) => (
                  <StrategyRow key={strategy.id} strategy={strategy} />
                ))}

                {/* Link to learning path module */}
                {linkedModule && onNavigate && (
                  <div className="px-4 py-3 border-t border-slate-100 bg-slate-50/60">
                    <button
                      onClick={() => onNavigate(linkedModuleId)}
                      className="w-full flex items-center gap-3 group cursor-pointer border-none bg-transparent p-0 text-left"
                    >
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors"
                        style={{ background: "#EAF5F7", color: "#007890" }}
                      >
                        <BookOpen size={15} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-0.5">
                          Practice in Learning Path
                        </div>
                        <div className="text-[12px] font-semibold text-slate-700 truncate group-hover:text-[#007890] transition-colors">
                          Module {linkedModule.number} · {linkedModule.title}
                        </div>
                      </div>
                      <ArrowRight
                        size={14}
                        className="flex-shrink-0 text-slate-300 group-hover:text-[#007890] group-hover:translate-x-0.5 transition-all"
                      />
                    </button>
                  </div>
                )}
              </AccordionContent>
            </AccordionItem>
          </motion.div>
        );
      })}
    </Accordion>
  );
}
