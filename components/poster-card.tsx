import { Work } from "@/types/work";
import Image from "next/image";
import Link from "next/link";

type PosterCarsProps = {
  work: Work;
};

export default function PosterCard({ work }: PosterCarsProps) {
  return (
    <Link href={`/works/${work.slug}`} className="group block">
      <div className="relative aspect-238/343 overflow rounded-sm bg-primary">
        <Image
          src={work.poster.src}
          alt={work.poster.alt}
          fill
          sizes="(width >= 1024px) 17vw, (width >= 768px) 25vw, (width >=640px) 33vw, 50vw"
          className="object-coner"
        />

        {/* 포스터 카드 윗쪽 배지, NEW, 대표 */}
        <div className="absolute top-2 left-2 flex gap-1">
          {work.isNew && (
            <span className="rounded-sm bg-primary px-1.5 py-0.5 text-sm leading-none font-bold text-primary-foreground">
              NEW
            </span>
          )}
          {work.featured && (
            <span className="rounded-sm bg-foreground px-1.5 py-0.5 text-sm leading-none font-bold text-background">
              대표
            </span>
          )}
        </div>

        {/*포스터 카드 아랫쪽 배지 작업종류, 영상길이 */}
      </div>
      <p className="mt-2 truncate font-semibold text-muted-foreground group-hover:text-foreground">
        {work.title}
        {/* truncate = 글이 여러줄이어도 한 줄에 쓰고 넘치는 글자는 '...'로 처리하라는 뜻 */}
      </p>
    </Link>
  );
}
