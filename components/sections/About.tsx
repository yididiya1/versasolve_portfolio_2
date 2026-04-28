import { ConnectedIcon, LockIcon, ShieldIcon } from "@/components/ui/icons";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { sectionImages } from "@/lib/data";

const trustPoints = [
  { icon: <ConnectedIcon className="w-5 h-5" />, label: "Connected care" },
  { icon: <LockIcon className="w-5 h-5" />, label: "Data privacy" },
  { icon: <ShieldIcon className="w-5 h-5" />, label: "Sliding-scale fees" },
];

export function About() {
  return (
    <section
      id="about"
      className="py-20 lg:py-28 bg-[#f7f4ef]"
      aria-labelledby="about-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative">
            <ImagePlaceholder
              alt="Community health worker meeting with a family at a coastal Maine clinic"
              className="rounded-2xl w-full shadow-md"
              aspectRatio="aspect-[4/5]"
              src={sectionImages.about}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute -bottom-5 right-6 bg-white rounded-xl shadow-lg px-5 py-4">
              <p className="text-xs text-[#8a8278] uppercase tracking-wide font-medium mb-1">
                Founded
              </p>
              <p className="font-serif-display text-2xl font-light text-[#1a2332]">2006</p>
              <p className="text-xs text-[#3b6b8a] font-medium mt-0.5">
                Nonprofit, community-owned
              </p>
            </div>
          </div>

          {/* Text */}
          <div>
            <p className="text-xs font-semibold text-[#3b6b8a] uppercase tracking-widest mb-4">
              About Us
            </p>
            <h2
              id="about-heading"
              className="font-serif-display text-3xl sm:text-4xl font-light text-[#1a2332] leading-snug mb-6"
            >
              Community health, built from the ground up.
            </h2>
            <p className="text-[#1a2332]/65 leading-relaxed mb-5 text-[15px]">
              Coastal Family Health Network connects doctors, nurses, counselors, and community
              health workers with the patients who need them most — often the same patients who
              have had nowhere else to turn.
            </p>
            <p className="text-[#1a2332]/65 leading-relaxed mb-8 text-[15px]">
              We&apos;re not a hospital system. We&apos;re your neighbors, working in small clinics
              across rural and coastal Maine to make sure that geography, income, and insurance
              status never stand between a person and quality care.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#1a2332]/10">
              {trustPoints.map((v) => (
                <div key={v.label} className="text-center">
                  <div className="w-10 h-10 rounded-full bg-[#dce8ef] flex items-center justify-center text-[#3b6b8a] mx-auto mb-2">
                    {v.icon}
                  </div>
                  <p className="text-xs text-[#1a2332]/55 font-medium leading-tight">
                    {v.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
