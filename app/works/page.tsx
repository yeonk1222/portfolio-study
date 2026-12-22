import CategoryTabs from "@/components/category-tab";
import PosterCard from "@/components/poster-card";
import { categories } from "@/data/categories";
import { getPublishedWorks } from "@/data/works";
import Link from "next/link";

export default async function WorksPage({ searchParams }: PageProps<"/works">) {
  const { category } = await searchParams;
  const current = categories.find((item) => item.id === category);
  const works = getPublishedWorks();
  const visible = current
    ? works.filter((work) => work.category === current.id)
    : works;

  return (
    <div className="flex flex-col gap-6 px-4 pt-31.5 lg:px-12">
      <h1 className="text-3xl leading-tight font-extrabold lg:text-5xl">
        {current ? current.label : "전체작업"}
      </h1>

      <CategoryTabs current={current} />

      <p className="text-base leading-tight text-meta-foreground lg:text-lg">
        <span className="font-bold text-primary text-2xl">
          {visible.length}
        </span>
        개 작업
      </p>

      {visible.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-md border border-border bg-card px-6 py-20">
          <p className="text-xl leading-normal font-bold lg:text-2xl">
            이 분야 작업은 준비 중입니다.
          </p>
          <Link
            href="/works"
            className="rounded-full bg-primary px-6 py-3 font-bold text-background"
          >
            전체 작업 보기
          </Link>
        </div>
      ) : (
        <div
          className="grid grid-cols-2 gap-x-2.5 gap-y-6
        sm:grid-cols-3
        md:grid-cols-4
        lg:grid-cols-6"
        >
          {visible.map((work) => (
            <PosterCard key={work.slug} work={work} />
          ))}
        </div>
      )}
    </div>
  );
}

// gap-x- : 가로 간격, gap-y- : 세로 간격
