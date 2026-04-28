import { BrainIcon, HeartIcon, UsersIcon } from "@/components/ui/icons";
import type { ReactNode } from "react";

type QuickAccessItem = {
  icon: ReactNode;
  label: string;
  sublabel: string;
  description: string;
  href: string;
  accent: string;
};

const items: QuickAccessItem[] = [
  {
    icon: <UsersIcon className="w-5 h-5" />,
    label: "New Patient?",
    sublabel: "Start here",
    description: "Schedule your first visit or learn what to bring",
    href: "#new-patient",
    accent: "bg-[#3b6b8a]",
  },
  {
    icon: <BrainIcon className="w-5 h-5" />,
    label: "Need to talk?",
    sublabel: "Behavioral health intake",
    description: "Confidential support — same-week appointments available",
    href: "#behavioral",
    accent: "bg-[#1a2332]",
  },
  {
    icon: <HeartIcon className="w-5 h-5" />,
    label: "Insurance & Sliding Scale",
    sublabel: "What you'll pay",
    description: "No one is turned away. We'll figure it out together.",
    href: "#sliding-scale",
    accent: "bg-[#b5573a]",
  },
];

export function QuickAccess() {
  return (
    <section
      aria-label="Quick access"
      className="bg-[#1a2332] py-10 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-white/5 rounded-2xl overflow-hidden">
          {items.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="group bg-[#243245] hover:bg-[#2e3f56] transition-colors duration-200 p-6 flex gap-4 items-start"
            >
              <div
                className={`${item.accent} rounded-xl p-2.5 text-white flex-shrink-0 mt-0.5 group-hover:opacity-90 transition-opacity`}
              >
                {item.icon}
              </div>
              <div>
                <div className="flex flex-wrap items-baseline gap-x-1.5 mb-1">
                  <span className="text-white font-semibold text-sm">{item.label}</span>
                  <span className="text-[#a8c8da] text-sm">→ {item.sublabel}</span>
                </div>
                <p className="text-white/45 text-xs leading-relaxed">{item.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
