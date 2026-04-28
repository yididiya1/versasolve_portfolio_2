import { ChevronRightIcon } from "@/components/ui/icons";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { blogPosts } from "@/lib/data";

export function Blog() {
  return (
    <section
      id="blog"
      className="py-20 lg:py-28 bg-[#f7f4ef]"
      aria-labelledby="blog-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 items-end mb-12">
          <div>
            <p className="text-xs font-semibold text-[#3b6b8a] uppercase tracking-widest mb-3">
              Blog
            </p>
            <h2
              id="blog-heading"
              className="font-serif-display text-3xl sm:text-4xl font-light text-[#1a2332]"
            >
              Explore Expert Insights for a
              <br className="hidden sm:block" /> Healthier, Happier Life
            </h2>
          </div>
          <div className="lg:text-right">
            <p className="text-[#1a2332]/55 text-sm leading-relaxed mb-4">
              Discover expert health insights, wellness advice, and medical updates to help you
              make informed decisions and live a healthier life every day.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <article
              key={post.title}
              className="group bg-white rounded-2xl overflow-hidden border border-[#1a2332]/5 hover:shadow-md transition-shadow flex flex-col"
            >
              <ImagePlaceholder
                alt={`Illustration for: ${post.title}`}
                className="w-full"
                aspectRatio="aspect-[16/9]"
                src={post.image}
                sizes="(max-width: 640px) 100vw, 33vw"
              />
              <div className="p-6 flex flex-col flex-1">
                <span className="text-xs font-medium text-[#3b6b8a] bg-[#dce8ef] px-2.5 py-1 rounded-full self-start mb-3">
                  {post.category}
                </span>
                <h3 className="font-serif-display text-base font-medium text-[#1a2332] leading-snug mb-2 group-hover:text-[#3b6b8a] transition-colors flex-1">
                  {post.title}
                </h3>
                <p className="text-xs text-[#1a2332]/50 leading-relaxed mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between pt-4 border-t border-[#1a2332]/8">
                  <a
                    href="#blog-post"
                    className="text-xs text-[#3b6b8a] font-medium hover:text-[#1a2332] transition-colors flex items-center gap-1 group/link"
                  >
                    Read More{" "}
                    <ChevronRightIcon className="w-3 h-3 group-hover/link:translate-x-0.5 transition-transform" />
                  </a>
                  <span className="text-xs text-[#8a8278]">{post.date}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
