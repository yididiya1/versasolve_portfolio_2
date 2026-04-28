import { partners } from "@/lib/data";

export function Partners() {
  return (
    <section
      className="py-14 bg-[#f7f4ef] border-y border-[#1a2332]/8"
      aria-label="Partners and funders"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold text-[#8a8278] uppercase tracking-widest mb-8">
          Trusted by partners across Maine
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-5">
          {partners.map((name) => (
            <div
              key={name}
              className="px-5 py-2 rounded-md bg-[#1a2332]/7 text-[#1a2332]/35 text-xs font-semibold tracking-wide uppercase whitespace-nowrap hover:bg-[#1a2332]/12 hover:text-[#1a2332]/55 transition-colors cursor-default"
              aria-label={name}
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
