import { StarIcon } from "@/components/ui/icons";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { stories } from "@/lib/data";

export function Stories() {
  return (
    <section
      id="stories"
      className="py-20 lg:py-28 bg-[#ede9e0]"
      aria-labelledby="stories-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 items-end mb-12">
          <div>
            <p className="text-xs font-semibold text-[#3b6b8a] uppercase tracking-widest mb-3">
              Testimonials
            </p>
            <h2
              id="stories-heading"
              className="font-serif-display text-3xl sm:text-4xl font-light text-[#1a2332]"
            >
              Real Stories, Real Healing —
              <br className="hidden sm:block" /> From Our Community
            </h2>
          </div>
          <p className="text-[#1a2332]/55 text-sm leading-relaxed lg:text-right">
            Providing patient-centered care through expert guidance, innovative solutions, and
            compassionate support every step of the way.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-5">
          {stories.map((story, i) => (
            <div
              key={story.name}
              className={`bg-white rounded-2xl overflow-hidden border border-[#1a2332]/5 flex flex-col ${
                i === 1 ? "sm:-mt-4 sm:shadow-lg" : "shadow-sm"
              }`}
            >
              <ImagePlaceholder
                alt={`Portrait of ${story.name}, ${story.role}`}
                className="w-full"
                aspectRatio="aspect-[4/3]"
                src={story.image}
                sizes="(max-width: 640px) 100vw, 33vw"
              />

              <div className="p-6 flex flex-col flex-1">
                <blockquote className="text-[#1a2332]/70 text-sm leading-relaxed flex-1 mb-5">
                  &ldquo;{story.quote}&rdquo;
                </blockquote>

                <div className="flex items-center justify-between pt-4 border-t border-[#1a2332]/8">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#dce8ef] flex items-center justify-center text-[#3b6b8a] text-xs font-semibold flex-shrink-0">
                      {story.name[0]}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#1a2332]">{story.name}</p>
                      <p className="text-xs text-[#8a8278]">{story.role}</p>
                    </div>
                  </div>
                  <div className="flex gap-0.5" aria-label="5 out of 5 stars">
                    {[...Array(5)].map((_, j) => (
                      <StarIcon key={j} className="w-3 h-3 text-[#b5573a]" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
