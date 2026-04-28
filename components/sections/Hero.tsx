import Image from "next/image";
import { ArrowRightIcon } from "@/components/ui/icons";
import { heroStats, sectionImages } from "@/lib/data";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col pt-16"
      aria-labelledby="hero-headline"
    >
      {/* Background image */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0a0a0a] to-[#2a2a2a]">
        <Image
          src={sectionImages.hero}
          alt="A clinician speaking warmly with a patient in a coastal Maine community clinic"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a2332]/85 via-[#1a2332]/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a2332]/40 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 lg:py-32">
          <div className="max-w-2xl">
            <p className="text-[#dce8ef]/80 text-xs font-semibold tracking-widest uppercase mb-6">
              Coastal Maine&apos;s Community Health Nonprofit
            </p>

            <h1
              id="hero-headline"
              className="font-serif-display text-4xl sm:text-5xl lg:text-[3.5rem] font-light text-white leading-[1.08] mb-6"
            >
              Healthcare that meets you{" "}
              <em className="not-italic font-normal text-[#a8c8da]">where you are.</em>
            </h1>

            <p className="text-lg text-white/75 leading-relaxed mb-10 max-w-xl font-light">
              Coastal Family Health Network provides primary care, behavioral health, and family
              support services to communities across coastal Maine — regardless of insurance,
              income, or circumstance.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#locations"
                id="find-care"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#3b6b8a] text-white font-medium rounded-full hover:bg-[#5a8fa8] transition-colors duration-200 text-sm group"
              >
                Find Care Near You
                <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a
                href="#get-involved"
                className="inline-flex items-center justify-center px-7 py-3.5 border border-white/35 text-white font-medium rounded-full hover:bg-white/10 hover:border-white/55 transition-colors duration-200 text-sm backdrop-blur-sm"
              >
                Support Our Mission
              </a>
            </div>

            {/* Floating trust card */}
            <div className="mt-14 inline-block bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-6 py-4">
              <div className="flex items-center gap-4">
                {heroStats.map((stat, i) => (
                  <div key={stat.label} className="contents">
                    {i > 0 && (
                      <div
                        className={`w-px h-10 bg-white/20 ${i === 2 ? "hidden sm:block" : ""}`}
                      />
                    )}
                    <div className={`text-center ${i === 2 ? "hidden sm:block" : ""}`}>
                      <p className="font-serif-display text-2xl font-light text-white">
                        {stat.value}
                      </p>
                      <p className="text-xs text-white/60">{stat.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
