import { getPublishedWorks } from "@/data/works";

export default function WorksPage() {
  const works = getPublishedWorks();

  return (
    <div className="flex flex-col gap-6 px-4 pt-31.5 lg:px-12">
      <h1 className="text-3xl leading-tight font-extrabold lg:text-5xl">
        전체 작업 페이지입니다.
      </h1>

      <div
        className="grid grid-cols-2 gap-x-2.5 gap-y-6
      sm:grid-cols-3
      md:grid-cols-4
      lg:grid-cols-6"
      >
        {works.map((work) => (
          <p key={work.slug}>{work.title}</p>
        ))}
      </div>
    </div>
  );
}

// gap-x- : 가로 간격, gap-y- : 세로 간격
