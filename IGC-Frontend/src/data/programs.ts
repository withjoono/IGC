// IGC반(유료 프로그램) · 컨설팅 · 합격사례 데이터
// ⚠️ 요금은 예시(placeholder)입니다. 확정 후 실제 금액으로 교체하세요.

export interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  note: string;
  features: string[];
  featured?: boolean;
}

// IGC반 = 유료. 학습관리(플래너) / 성적관리(생기북·모고) / 종합
export const IGC_PLANS: Plan[] = [
  {
    id: "study",
    name: "학습관리반",
    price: "월 99,000원",
    period: "/ 예시",
    note: "스터디플래너 기반 학습 코칭",
    features: [
      "스터디플래너 프리미엄 이용",
      "어학·자체시험·원서 마감 역산 플랜",
      "주간 학습 점검 코칭",
      "IGC 지원 로드맵 관리",
    ],
  },
  {
    id: "grade",
    name: "성적관리반",
    price: "월 129,000원",
    period: "/ 예시",
    note: "생기북 + 모고모고 기반 성적·기록 관리",
    features: [
      "생기북으로 생기부·전공적합성 관리",
      "모고모고로 모의고사 성적 추이 추적",
      "겐트 수학·화학 자체시험 대비 점검",
      "월간 성적 리포트 + 피드백",
    ],
  },
  {
    id: "all",
    name: "IGC 종합반",
    price: "월 249,000원",
    period: "/ 예시",
    note: "학습·성적관리 + 1:1 컨설팅 통합",
    features: [
      "학습관리반 + 성적관리반 전체",
      "1:1 입시 컨설팅(에세이·서류 첨삭)",
      "어학 우회·조건부입학 전략 설계",
      "원서 제출까지 전담 동행",
    ],
    featured: true,
  },
];

export interface ConsultingStep {
  step: string;
  title: string;
  desc: string;
}

export const CONSULTING_STEPS: ConsultingStep[] = [
  { step: "01", title: "무료 진단", desc: "내신·어학·전공을 바탕으로 지원 가능 대학과 전형을 진단합니다." },
  { step: "02", title: "로드맵 설계", desc: "목표 대학 기준으로 어학·서류·자체시험 준비 일정을 역산해 설계합니다." },
  { step: "03", title: "서류·에세이 첨삭", desc: "자기소개서·추천서·포트폴리오를 대학별 기준에 맞춰 다듬습니다." },
  { step: "04", title: "원서 제출 동행", desc: "우선지원 타이밍부터 제출까지 마감 관리와 함께 동행합니다." },
];

export interface Case {
  gpa: string;
  english: string;
  result: string;
  track: string;
}

// 전략 유형 예시 — 실제 학생 결과가 아니다. "합격"이라고 쓰지 말 것(실제 실적으로 오해됨).
export const CASES: Case[] = [
  { gpa: "내신 5.2등급", english: "TOEIC 720", result: "유타대 게임학과 지원 전략", track: "교과 추이 + 전공 연계 강조" },
  { gpa: "내신 4.4등급", english: "수능영어 2등급", result: "조지메이슨 데이터과학과 지원 전략", track: "Patriot Plus 조건부입학" },
  { gpa: "내신 4.9등급", english: "미제출", result: "겐트대 분자생명공학 지원 전략", track: "자체 수학·화학 시험 집중" },
  { gpa: "내신 3.1등급", english: "TOEFL 88", result: "스토니브룩 컴퓨터과학 지원 전략", track: "에세이·추천서 보강" },
];

/**
 * 실제 합격 사례 — 학생·학부모의 공개 동의를 받은 것만 넣는다(이름·학교명 금지).
 * 비어 있으면 사이트 어디에도 "합격 실적"을 표시하지 않는다. 채우면 /promo/cases 상단과 /promo/checklist 에 자동으로 나온다.
 */
export interface RealCase {
  year: number; // 입학 연도 (예: 2026)
  uni: "ghent" | "sbu" | "utah" | "gmu" | "fit";
  major?: string;
  gpa: string; // 예: "일반고 내신 4.6등급"
  english: string; // 예: "수능영어 2등급", "Duolingo 110", "조건부입학"
  note?: string; // 한 줄 — 무엇으로 보완했는지
}
export const REAL_CASES: RealCase[] = [];

/** 서비스 조건 — 여러 페이지가 같은 문장을 쓰도록 한 곳에 둔다 (2026-12-15 사용자 결정) */
export const SERVICE_FACTS = {
  price: "지원하는 대학 1곳당 50만원",
  essayRevisions: "대학마다 마감까지 횟수 제한 없이 봐 드립니다",
  online: "상담부터 에세이 첨삭, 원서 접수까지 전 과정을 온라인(전화·카톡·화상)으로 진행해 전국 어디서나 받을 수 있습니다",
};

/**
 * 뉴욕주립대(한국뉴욕주립대 = 스토니브룩·FIT) 컨설팅 혜택 — 2026-12-16 사용자 결정.
 * 뉴욕주립대 원서 기간이 국내 정시 원서 기간과 겹치므로, 뉴욕주립대 컨설팅을 받는 학생에게
 * T정시 정시 이용권을 무료로 주고 정시 지원(가·나·다군 조합)도 같은 팀이 함께 가이드한다. 추가 비용 없음.
 *
 * - 화면: components/suny-jungsi-perk.tsx (대학 상세 sbu·fit, /promo/fit-consulting, /promo/parallel, /promo/deadlines)
 * - 이용권 가격·사용 기간은 T정시(tjungsi.kr/promo) 공개 기준(2026-12-16 확인). 바뀌면 여기만 고친다.
 * - `until` 이 지나면(정시 원서접수 마감) 카드가 저절로 숨는다. 다음 정시 시즌에 날짜만 바꾸면 다시 나온다.
 */
export const SUNY_JUNGSI_PERK = {
  season: "2027학년도 정시",
  passName: "T정시 정시 이용권",
  passPrice: "정가 99,000원",
  /** 이용권 사용 기한 = 정시 원서접수 마감일 (KST, 이날 끝까지 표시) */
  until: "2027-01-07",
  /** 국내 정시 일정 — 대교협 2027학년도 대입 일정 (parallel.tsx TIMELINE 과 같은 출처) */
  applyWindow: "1월 4~7일",
  resultBy: "2월 5일",
  url: "https://tjungsi.kr/promo",
};
