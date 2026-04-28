import { ClockIcon, MapPinIcon, PhoneIcon } from "@/components/ui/icons";
import { locations } from "@/lib/data";
import Image from "next/image";

export function Locations() {
  return (
    <section
      id="locations"
      className="py-20 lg:py-28 bg-[#f7f4ef]"
      aria-labelledby="locations-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <p className="text-xs font-semibold text-[#3b6b8a] uppercase tracking-widest mb-4">
              Locations
            </p>
            <h2
              id="locations-heading"
              className="font-serif-display text-3xl sm:text-4xl font-light text-[#1a2332] leading-snug mb-4"
            >
              Find a clinic near you.
            </h2>
            <p className="text-[#1a2332]/55 mb-8 leading-relaxed text-sm">
              We operate clinics and outreach sites across coastal Maine. No appointment needed
              for urgent visits — walk-ins are welcome.
            </p>

            <div className="space-y-3">
              {locations.map((loc) => (
                <div
                  key={loc.name}
                  className="bg-white rounded-xl p-5 hover:shadow-sm transition-shadow border border-[#1a2332]/5 group"
                >
                  <h3 className="font-semibold text-[#1a2332] text-sm mb-3 group-hover:text-[#3b6b8a] transition-colors">
                    {loc.name}
                  </h3>
                  <div className="space-y-1.5 text-xs text-[#1a2332]/55">
                    <div className="flex items-start gap-2">
                      <MapPinIcon className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-[#3b6b8a]" />
                      <span>{loc.address}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <ClockIcon className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-[#3b6b8a]" />
                      <span>{loc.hours}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <PhoneIcon className="w-3.5 h-3.5 flex-shrink-0 text-[#3b6b8a]" />
                      <a
                        href={`tel:${loc.phone.replace(/\D/g, "")}`}
                        className="hover:text-[#3b6b8a] transition-colors"
                      >
                        {loc.phone}
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Map placeholder */}
          <div className="sticky top-24">
            <div className="relative rounded-2xl overflow-hidden bg-[#c8d8e2] h-[460px] shadow-sm border border-[#3b6b8a]/10">
              <div className="absolute inset-0 bg-gradient-to-br from-[#3b6b8a]/10 to-[#dce8ef]/30" />
              <Image
                        src={'/images/map.png'}
                        alt="A clinician speaking warmly with a patient in a coastal Maine community clinic"
                        fill
                        priority
                        sizes="100vw"
                        className="object-cover object-center"
              />
                
              
            </div>
            <p className="text-center text-xs text-[#1a2332]/35 mt-3">
              All sites are ADA accessible · Translation services available
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
