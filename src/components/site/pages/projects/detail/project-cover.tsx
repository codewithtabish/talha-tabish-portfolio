import Image from "next/image";

export function ProjectCover({ src, title }: { src: string; title: string }) {
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-burgundy-100 bg-burgundy-50 shadow-sm">
      <Image
        src={src}
        alt={`${title} project cover`}
        fill
        priority
        quality={85}
        sizes="(min-width: 1280px) 1200px, 100vw"
        className="object-cover object-top"
      />
    </div>
  );
}