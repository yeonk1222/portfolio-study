// 분야 하나의 모양: 주소에 쓰는 id와 화면에 보이는 이름
export type Category = {
  id: string;
  label: string;
};

// 작업에 딸린 영상, 그림 하나의 모양
export type WorkMedia =
  | { type: "youtube"; videoId: string; title: string; vertical?: boolean }
  // videoId = 유뷰트 영상에 부여된 고유한 이름
  | {
      type: "file";
      src: string; // *src = 경로
      poster: string;
      title: string;
      vertical?: boolean;
    }
  | {
      type: "image";
      src: string;
      alt: string;
      width: number;
      height: number;
    };

// 작업 하나의 모양
export type Work = {
  slug: string; // 주소에 쓰는 이름: /works/<slug>
  title: string;
  category: string; // 분야 id (data/categories.ts), 홈페이지 메뉴로 분류된 카테고리
  kind?: string; // 종류 배지: 쇼츠·브랜드 필름 … (영상이 아니면 비움)
  summary: string; // 한 줄 요약
  poster: { src: string; alt: string }; // 세로 포스터 — 작업 카드
  backdrop: { src: string; alt: string }; // 가로 배경 — 홈 배너·상세 위쪽
  duration?: string; // 영상 길이 "1:00"
  period: string; // 만든 때 "2026.12"
  role: string[]; // 맡은 일
  tools: string[]; // 쓴 도구
  client?: string; // 누구의 일인지  // 필요 없을 때 안 적어도 되는 건 이 파일 안에 '?(옵셔널)'을 붙여 놓으면 된다.
  description: string; // 작업 이야기
  media: WorkMedia[]; // 플레이어·장면에 쓰는 영상·그림
  previewSrc?: string; // 카드 미리보기용 짧은 영상
  featured?: boolean; // 대표 작업
  isNew?: boolean; // NEW 배지
  published: boolean; // false 면 어디에도 안 보임(비공개처리)
};
