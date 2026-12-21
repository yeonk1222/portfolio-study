import Link from "next/link";
import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer
      className="
    mt-10 border-t border-accent px-4 py-10 lg:mt-12.5 lg:px-12"
    >
      <ul
        className="
    flex flex-wrap gap-x-6 gap-y-2 text-base leading-tight
    text-muted-foreground lg:text-lg"
      >
        <li>
          <Link href="/works" className="hover:text-foreground">
            전체 작업
          </Link>
        </li>
        <li>
          <Link href="/about" className="hover:text-foreground">
            소개
          </Link>
        </li>
        <li>
          <a
            href={profile.resume}
            target="_blank"
            className="font-bold hover:text-foreground"
          >
            이력서
          </a>
        </li>
        <li>
          <a href={`mailto:${profile.email}`} className="hover:text-foreground">
            이메일
          </a>
        </li>

        {profile.social.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              target="_blank"
              className="hover:text-foreground"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>

      <p className="mt-6 text-sm leading-tight text-muted-foreground">
        © 2026 {profile.name} · 미리보기용 예시 사이트 · 영상 Pexels · 사진
        Unsplash · 음악·효과음 Pixabay
      </p>
    </footer>
  );
}
