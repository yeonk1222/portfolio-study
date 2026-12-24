import { categories } from "@/data/categories";
import { getPublishedWorks } from "@/data/works";
import Link from "next/link";

// 미리 만들어 둘 주소 목록: 공개한 작업마다 하나씩
export function generateStaticParams() {
  return getPublishedWorks().map((work) => ({ slug: work.slug }));
}

export default async function WorkDetailPage({
  params,
}: PageProps<"/works/[slug]">) {
  const { slug } = await params;
  const work = getPublishedWorks().find((item) => item.slug === slug);
  if (!work) return null;

  const category = categories.find((item) => item.id === work.category);

  return (
    <article className="px-4 pt-25.5 pb-13 lg:px-12 lg:pt-31.5 lg:pb-20">
      <div>
        <p>
          <Link href={`/works?category=${work?.category}`}>
            {category?.label}
          </Link>
        </p>

        <h1>{work.title}</h1>
      </div>
    </article>
  );
}
