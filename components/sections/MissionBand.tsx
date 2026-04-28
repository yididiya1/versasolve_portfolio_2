import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { sectionImages } from "@/lib/data";

export function MissionBand() {
  return (
    <section className="relative overflow-hidden" aria-label="Our approach">
      <div className="relative h-[420px] sm:h-[500px]">
        <ImagePlaceholder
          alt="Community health workers and medical staff gathered at a coastal Maine clinic — our integrated care team in action"
          className="w-full h-full"
          aspectRatio=""
          overlay
          src={sectionImages.missionBand}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#1a2332]/62" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="max-w-3xl mx-auto px-6 text-center text-white">
            <p className="text-xs font-semibold text-[#a8c8da] uppercase tracking-widest mb-5">
              Our Approach
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-light leading-snug mb-6">
              The Coastal Family Total Care&trade; Model
            </h2>
            <p className="text-white/65 text-[15px] leading-relaxed max-w-xl mx-auto">
              Our model unites doctors, specialists, and community health workers in one place.
              From diagnostics to recovery, we ensure holistic healing and long-term wellness —
              right here in coastal Maine, close to home.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
