import { ArrowRightIcon } from "@/components/ui/icons";

const stats = [
  { value: "8,400+", label: "Patients served annually" },
  { value: "12", label: "Communities reached" },
  { value: "100%", label: "Care regardless of ability to pay" },
  { value: "18", label: "Years serving coastal Maine" },
];

export function WhoWeServe() {
  return (
    <section
      className="py-20 lg:py-28 bg-[#ede9e0]"
      aria-labelledby="who-we-serve-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div>
            <p className="text-xs font-semibold text-[#3b6b8a] uppercase tracking-widest mb-4">
              Who We Serve
            </p>
            <h2
              id="who-we-serve-heading"
              className="font-serif-display text-3xl sm:text-4xl font-light text-[#1a2332] leading-snug mb-8"
            >
              Every person who walks through our door belongs here.
            </h2>
            <p className="text-[#1a2332]/65 leading-relaxed text-[15px] mb-5">
              We serve fishing families, seasonal workers, retirees on fixed incomes, and anyone
              in our coastal communities who needs care. Last year, 4 in 10 of our patients had
              no insurance when they walked through our doors.
            </p>
            <p className="text-[#1a2332] leading-relaxed text-[15px] font-medium italic border-l-2 border-[#3b6b8a] pl-5 mb-8">
              None were turned away.
            </p>
            <a
              href="#sliding-scale"
              className="inline-flex items-center gap-2 text-sm text-[#3b6b8a] font-medium hover:text-[#1a2332] transition-colors group"
            >
              Learn about our sliding-scale fees
              <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-white rounded-2xl p-7 text-center">
                <p className="font-serif-display text-4xl font-light text-[#1a2332] mb-2">
                  {s.value}
                </p>
                <p className="text-xs text-[#1a2332]/50 font-medium leading-snug">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
