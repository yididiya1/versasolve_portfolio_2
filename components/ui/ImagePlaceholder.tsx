import Image from "next/image";

type ImagePlaceholderProps = {
  alt: string;
  className?: string;
  aspectRatio?: string;
  overlay?: boolean;
  src?: string;
  sizes?: string;
  priority?: boolean;
};

export function ImagePlaceholder({
  alt,
  className,
  aspectRatio = "aspect-video",
  overlay = false,
  src,
  sizes = "(max-width: 1024px) 100vw, 50vw",
  priority = false,
}: ImagePlaceholderProps) {
  return (
    <div
      className={`relative bg-[#c8d8e2] overflow-hidden ${aspectRatio} ${className ?? ""}`}
      role="img"
      aria-label={alt}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-center"
        />
      ) : (
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-[#3b6b8a]/20 via-transparent to-[#1a2332]/30" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-[#3b6b8a]/60 px-4">
              <svg className="w-10 h-10 mx-auto mb-2 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                />
              </svg>
              <p className="text-xs font-medium opacity-70 max-w-[160px]">{alt}</p>
            </div>
          </div>
        </>
      )}
      {overlay && (
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a2332]/60 via-[#1a2332]/20 to-transparent pointer-events-none" />
      )}
    </div>
  );
}
