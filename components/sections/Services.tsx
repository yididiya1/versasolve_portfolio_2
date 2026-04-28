import {
  ArrowRightIcon,
  BrainIcon,
  ChevronRightIcon,
  HeartIcon,
  UsersIcon,
} from "@/components/ui/icons";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { sectionImages, values } from "@/lib/data";
import type { ReactNode } from "react";

type Service = {
  icon: ReactNode;
  title: string;
  description: string;
  href: string;
};

const services: Service[] = [
  {
    icon: <HeartIcon className="w-6 h-6" />,
    title: "Primary Care",
    description:
      "Annual checkups, chronic condition management, pediatrics, and preventive screenings — the care that keeps families healthy year-round.",
    href: "#primary-care",
  },
  {
    icon: <BrainIcon className="w-6 h-6" />,
    title: "Behavioral Health",
    description:
      "Counseling, substance use support, and family therapy provided by licensed clinicians who understand the stresses of rural coastal life.",
    href: "#behavioral-health",
  },
  {
    icon: <UsersIcon className="w-6 h-6" />,
    title: "Family & Community Services",
    description:
      "Care coordination, food security navigation, housing assistance, and social support — because health is about more than a clinical visit.",
    href: "#community-services",
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="py-20 lg:py-28 bg-[#f7f4ef]"
      aria-labelledby="services-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start mb-14">
          <div>
            <p className="text-xs font-semibold text-[#3b6b8a] uppercase tracking-widest mb-3">
              Why Choose Us
            </p>
            <h2
              id="services-heading"
              className="font-serif-display text-3xl sm:text-4xl font-light text-[#1a2332] leading-snug"
            >
              A Simplified Path to
              <br />
              Comprehensive Medical Care
            </h2>
          </div>
          <div className="lg:pt-10">
            <p className="text-[#1a2332]/60 leading-relaxed text-[15px]">
              Providing patient-centered care through expert guidance, innovative solutions, and
              compassionate support every step of the way.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Left — values list */}
          <div className="lg:col-span-1">
            <ul className="space-y-3 mb-8">
              {values.map((val, i) => (
                <li
                  key={val}
                  className={`text-base py-2 border-b ${
                    i === 1
                      ? "text-[#3b6b8a] font-semibold border-[#3b6b8a]/30 font-serif-display"
                      : "text-[#1a2332]/45 font-normal border-[#1a2332]/8"
                  }`}
                >
                  {val}
                </li>
              ))}
            </ul>
            <a
              href="#find-care"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#3b6b8a] text-white text-sm font-medium rounded-full hover:bg-[#1a2332] transition-colors group"
            >
              Book Appointment
              <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

          {/* Center — image */}
          <div className="lg:col-span-1">
            <ImagePlaceholder
              alt="Clinician consulting with a patient and family member"
              className="rounded-2xl w-full shadow-md"
              aspectRatio="aspect-[3/4]"
              src={sectionImages.services}
              sizes="(max-width: 1024px) 100vw, 33vw"
            />
          </div>

          {/* Right — commitment card + service cards */}
          <div className="lg:col-span-1 flex flex-col gap-4">
            <div className="bg-[#3b6b8a] rounded-2xl p-6 text-white">
              <p className="text-sm leading-relaxed font-light">
                We&apos;re committed to delivering the highest standard of medical care with
                sensitivity, dignity, and respect for every person who walks through our doors.
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {values.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 bg-white/15 rounded-full text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {services.map((s) => (
              <div
                key={s.title}
                className="group bg-white rounded-xl p-5 hover:shadow-sm transition-shadow border border-[#1a2332]/5 flex gap-4 items-start"
              >
                <div className="w-10 h-10 rounded-lg bg-[#dce8ef] flex items-center justify-center text-[#3b6b8a] flex-shrink-0 group-hover:bg-[#3b6b8a] group-hover:text-white transition-colors duration-200">
                  {s.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-serif-display text-sm font-semibold text-[#1a2332] mb-1">
                    {s.title}
                  </h3>
                  <p className="text-xs text-[#1a2332]/55 leading-relaxed">{s.description}</p>
                  <a
                    href={s.href}
                    className="inline-flex items-center gap-1 mt-2 text-xs text-[#3b6b8a] font-medium hover:text-[#1a2332] transition-colors group/link"
                  >
                    Learn more{" "}
                    <ChevronRightIcon className="w-3 h-3 group-hover/link:translate-x-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
