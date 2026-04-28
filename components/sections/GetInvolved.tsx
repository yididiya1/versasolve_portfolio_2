import {
  ArrowRightIcon,
  BuildingIcon,
  CoinIcon,
  UsersIcon,
} from "@/components/ui/icons";
import type { ReactNode } from "react";

type InvolvementCard = {
  icon: ReactNode;
  title: string;
  description: string;
  cta: string;
  ctaHref: string;
  accent: string;
};

const cards: InvolvementCard[] = [
  {
    icon: <CoinIcon className="w-7 h-7" />,
    title: "Donate",
    description:
      "Your gift ensures that every patient — insured or not — receives the care they need. One-time and recurring giving options available.",
    cta: "Give now",
    ctaHref: "#donate",
    accent: "bg-[#3b6b8a]",
  },
  {
    icon: <UsersIcon className="w-7 h-7" />,
    title: "Volunteer",
    description:
      "Clinical and non-clinical roles available. Whether you're a physician, student, driver, or gardener — there's a place for you here.",
    cta: "Learn about volunteering",
    ctaHref: "#volunteer",
    accent: "bg-[#1a2332]",
  },
  {
    icon: <BuildingIcon className="w-7 h-7" />,
    title: "Partner",
    description:
      "Organizations, foundations, and providers — let's build something together. We welcome referral partnerships and co-location opportunities.",
    cta: "Start a conversation",
    ctaHref: "#partner",
    accent: "bg-[#b5573a]",
  },
];

export function GetInvolved() {
  return (
    <section
      id="get-involved"
      className="py-20 lg:py-28 bg-[#1a2332]"
      aria-labelledby="get-involved-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold text-[#a8c8da] uppercase tracking-widest mb-3">
            Get Involved
          </p>
          <h2
            id="get-involved-heading"
            className="font-serif-display text-3xl sm:text-4xl font-light text-white mb-4"
          >
            Join the mission.
          </h2>
          <p className="text-white/45 max-w-lg mx-auto text-sm leading-relaxed">
            Whether you give, serve, or partner — your involvement keeps care accessible for every
            person in coastal Maine.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-5">
          {cards.map((card) => (
            <div
              key={card.title}
              className="bg-[#243245] rounded-2xl p-8 flex flex-col hover:bg-[#2e3f56] transition-colors duration-200"
            >
              <div
                className={`w-12 h-12 rounded-xl ${card.accent} flex items-center justify-center text-white mb-6`}
              >
                {card.icon}
              </div>
              <h3 className="font-serif-display text-xl font-medium text-white mb-3">
                {card.title}
              </h3>
              <p className="text-white/45 text-sm leading-relaxed flex-1">{card.description}</p>
              <a
                href={card.ctaHref}
                className={`mt-7 inline-flex items-center gap-2 px-5 py-2.5 ${card.accent} text-white text-sm font-medium rounded-full hover:opacity-90 transition-opacity group`}
              >
                {card.cta}
                <ArrowRightIcon className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
