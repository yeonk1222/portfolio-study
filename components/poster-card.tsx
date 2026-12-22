import { Work } from "@/types/work";
import Image from "next/image";
import Link from "next/link";

type PosterCarsProps = {
  work: Work;
};

export default function PosterCard({ work }: PosterCarsProps) {
  return (
    <div className="relative aspect-238/343 overflow rounded-sm bg-primary">
      <Link href={`/works/${work.slug}`} className="block">
        <Image
          src={work.poster.src}
          alt={work.poster.alt}
          fill
          sizes="(width >= 1024px) 17vw, (width >= 768px) 25vw, (width >=640px) 33vw, 50vw"
          className="object-coner"
        />
        <p>{work.title}</p>
      </Link>
    </div>
  );
}
