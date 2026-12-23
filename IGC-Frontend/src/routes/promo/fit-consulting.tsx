import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight, Briefcase, CalendarClock, ClipboardCheck, ExternalLink, FileText,
  GraduationCap, Hammer, Languages, Palette, PenLine, Scissors, ShieldCheck, Trophy,
} from "lucide-react";
import { Seo } from "@/components/seo";
import { ConsultButton, ConsultCTA, PageHeader } from "@/components/layout";
import { Badge, IconCard, SectionHead, StatBand } from "@/components/ui";
import { SunyJungsiPerk } from "@/components/suny-jungsi-perk";
import { DEADLINES, getUniversity } from "@/data/igc";
import { daysUntil, useNow } from "@/lib/now";

export const Route = createFileRoute("/promo/fit-consulting")({
  component: FitConsulting,
});

// 송도 FIT(한국뉴욕주립대 FIT) 전용 안내 — 겐트 입학시험 대비반(/promo/ghent-exam)과 같은 위치의 대학별 특화 페이지.
// 숫자는 src/data/igc.ts · uni-guides.ts 와 같은 공식 출처(SUNY Korea FIT 입학 안내·2027 원서접수 일정, 2026-12-15 확인).
// 포트폴리오 '실기 지도'는 아직 상품이 아니다 — 제휴가 정해지면 PORTFOLIO_NOTE 만 고치면 된다.
const PORTFOLIO_NOTE =
  "디자인·봉제 실기 자체를 가르치는 수업은 이 컨설팅에 들어 있지 않습니다. 실기 지도가 필요하면 상담에서 준비 방법을 함께 정합니다.";
const STUDYPLANNER_URL = "https://studyplanner.kr/promo";
const SUNY_FIT_TIMELINE = "https://www.sunykorea.ac.kr/adm/html/sub02/02030102.html";
const SUNY_FIT_APPLY = "https://www.sunykorea.ac.kr/adm/html/sub02/020102.html";

const TRACKS = [
  {
    icon: <Palette className="h-5 w-5" />,
    name: "패션디자인",
    en: "Fashion Design · AAS",
    quota: "30명",
    tone: "blue" as const,
    tag: "포트폴리오 필수",
    points: [
      "FIT 뉴욕 본교가 정한 과제 4개(에세이 1, 디자인 프로젝트 2, 봉제 프로젝트 1)를 원서 제출 뒤 받은 링크로 온라인 제출",
      "포트폴리오가 사실상 합격을 좌우 — 고2~고3 초부터 학기 중에 나눠 준비",
      "포트폴리오 심사 때문에 2차 우선지원(2027-03-18)까지 지원해야 함",
      "드레이핑·패턴·봉제·CAD를 배우고, 졸업 뒤 뉴욕·밀라노 BFA 과정에 지원",
    ],
  },
  {
    icon: <Briefcase className="h-5 w-5" />,
    name: "패션경영",
    en: "Fashion Business Management · AAS",
    quota: "75명",
    tone: "mint" as const,
    tag: "포트폴리오 없음",
    points: [
      "성적·영문 자기소개서·영어 점수로 심사 — 미술 실기 경력이 없어도 지원 가능",
      "한국 국적 지원자는 최종 마감(2027-06-24)까지 지원 가능",
      "바잉·세일즈·리테일·마케팅을 배우고, 졸업 뒤 뉴욕 BS 과정에 지원",
      "정원이 패션디자인의 두 배가 넘어 패션 진로를 노리는 일반 학생에게 현실적인 선택지",
    ],
  },
];

const SERVICES = [
  { icon: <GraduationCap className="h-5 w-5" />, title: "전공 선택", desc: "패션디자인과 패션경영 중 학생에게 맞는 쪽을 정합니다. 국내 패션 관련 학과 수시·정시와도 함께 비교합니다." },
  { icon: <Languages className="h-5 w-5" />, title: "영어 최단 경로", desc: "조건부입학이 없어 점수가 필수입니다. Duolingo·TOEFL·IELTS·PTE 중 마감 안에 가능한 시험을 고르고, 공식 성적 송부까지 확인합니다." },
  { icon: <PenLine className="h-5 w-5" />, title: "영문 자기소개서", desc: "750단어 이내. '왜 패션인가'를 학생 경험으로 풀도록 주제 찾기·구성·첨삭을 함께합니다. 대필은 하지 않습니다." },
  { icon: <Scissors className="h-5 w-5" />, title: "포트폴리오 일정 관리", desc: "과제 4개를 마감에서 거꾸로 나눈 일정표를 만들고, 스터디플래너로 매주 진행을 점검합니다." },
  { icon: <Trophy className="h-5 w-5" />, title: "장학금 신청", desc: "장학 신청은 원서와 함께 내야 하고 원서 제출 뒤에는 할 수 없습니다. 1차 우선지원 일정에 맞춰 함께 준비합니다." },
  { icon: <ClipboardCheck className="h-5 w-5" />, title: "원서 작성·접수", desc: "SUNY Korea 온라인 원서 작성, 서류 업로드, 전형료($50) 납부 안내, 성적표 원본 제출까지 챙깁니다." },
  { icon: <ShieldCheck className="h-5 w-5" />, title: "합격 후 절차", desc: "예치금($1,000) 납부, 기숙사 신청, 입학 전 안내까지 이어서 돕습니다." },
];

const FAQ = [
  { q: "미술이나 패션을 배운 적이 없어도 지원할 수 있나요?", a: "패션경영은 포트폴리오가 없어 미술 실기 경력 없이 지원할 수 있습니다. 패션디자인은 디자인·봉제 과제를 직접 만들어 내야 하므로 준비 기간을 넉넉히 잡아야 합니다." },
  { q: "봄학기에도 입학할 수 있나요?", a: "아니요. FIT는 매년 가을학기(9월)에만 신입생을 뽑습니다." },
  { q: "영어 점수가 모자라면 조건부입학이 되나요?", a: "FIT는 조건부입학이 없습니다. TOEFL iBT 80, IELTS 6.5, Duolingo 105, PTE 53 중 하나를 마감 전에 확보하고 시험 기관에서 공식 성적을 보내야 합니다. 영어로 수업하는 고교를 4년 다녔다면 면제될 수 있습니다." },
  { q: "두 전공에 동시에 지원할 수 있나요?", a: "지원할 때 전공은 하나만 고릅니다. 다른 전공으로 바꾸려면 원서를 철회하고 다시 지원해야 합니다." },
  { q: "송도 2년 뒤 뉴욕으로 바로 가나요?", a: "송도에서 전문학사(AAS)를 마친 뒤 뉴욕(패션디자인은 밀라노도 가능) 학사과정에 따로 지원합니다. 진학이 자동으로 보장되지는 않습니다." },
  { q: "국내 수시·정시와 같이 준비할 수 있나요?", a: "IGC 대학은 수시 6회·정시 3회 제한에 들어가지 않습니다. 국내 패션 관련 학과 원서와 FIT를 한 팀이 함께 설계합니다." },
  { q: "컨설팅 비용은 얼마인가요?", a: `다른 IGC 대학과 같이 대학당 50만원이며 원서 접수와 합격 후 절차까지 들어 있습니다. 대학 전형료($50)는 따로 냅니다. ${PORTFOLIO_NOTE}` },
];

function FitConsulting() {
  const now = useNow();
  const fit = getUniversity("fit");
  const rows = DEADLINES.filter((d) => d.uni === "fit").sort((a, b) => +new Date(a.date) - +new Date(b.date));
  const next = rows.find((d) => daysUntil(d.date, now) >= 0);

  return (
    <>
      <Seo
        title="송도 FIT 입시 컨설팅 — 패션디자인 포트폴리오·패션경영 원서, 2027 가을학기"
        description="한국뉴욕주립대 FIT(송도) 2027 가을학기 지원. 조건부입학 없는 영어 기준, 패션디자인 포트폴리오 과제 4개, 패션경영 원서, 1차 우선 12/16·2차 3/18·최종 6/24 마감까지 한 팀이 챙깁니다."
        path="/promo/fit-consulting"
      />
      <PageHeader
        badge="송도 FIT 입시 컨설팅 · 패션디자인 · 패션경영"
        title="뉴욕 FIT 학위, 송도에서 시작하세요"
        desc="한국뉴욕주립대 FIT는 가을학기에만 뽑고, 조건부입학이 없으며, 패션디자인은 포트폴리오가 합격을 좌우합니다. 전공 선택부터 영어 점수·자기소개서·포트폴리오 일정·원서 접수까지 한 팀이 챙깁니다."
      />

      <div className="container flex flex-wrap gap-3">
        <ConsultButton summary="[T IGC] 송도 FIT 입시 컨설팅 상담 신청" className="inline-flex items-center gap-2 rounded-lg bg-igc-blue px-6 py-3 font-semibold text-white hover:bg-igc-navy">
          FIT 무료 상담 신청 <ArrowRight className="h-4 w-4" />
        </ConsultButton>
        <a href="#schedule" className="inline-flex items-center gap-2 rounded-lg border px-6 py-3 font-semibold text-igc-navy hover:bg-slate-50">
          2027 가을학기 마감일 보기
        </a>
      </div>

      {next && (
        <div className="container mt-6">
          <div className="flex flex-col gap-1 rounded-2xl border-2 border-amber-200 bg-amber-50 p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-semibold text-amber-900">
              다음 마감: {next.stage} · {next.date}
              {next.note && <span className="block text-sm font-normal text-amber-800">{next.note}</span>}
            </p>
            <span className="text-2xl font-extrabold text-amber-700">D-{daysUntil(next.date, now)}</span>
          </div>
        </div>
      )}

      <section className="container mt-10">
        <StatBand
          items={[
            { value: "가을학기만", label: "9월 입학 · 1년에 한 번 모집" },
            { value: "105명", label: "패션디자인 30 · 패션경영 75" },
            { value: "조건부 없음", label: "TOEFL 80 · IELTS 6.5 · DET 105 · PTE 53" },
            { value: "2 + 2", label: "송도 2년 AAS → 뉴욕·밀라노 학사 지원" },
          ]}
        />
        <p className="mt-3 text-xs text-muted-foreground">※ SUNY Korea FIT 공식 입학 안내 기준(2026-12-15 확인). 지원 전 공식 모집요강을 반드시 확인하세요.</p>
      </section>

      {/* 두 전공 */}
      <section className="container mt-14">
        <SectionHead eyebrow="TWO TRACKS" title="전공에 따라 준비가 완전히 다릅니다" desc="지원할 때 전공은 하나만 고릅니다. 무엇을, 언제까지 준비해야 하는지가 전공마다 다르니 전공부터 정합니다." />
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {TRACKS.map((t) => (
            <div key={t.name} className="rounded-2xl border-2 border-igc-blue/15 p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-igc-blue/10 text-igc-blue">{t.icon}</div>
                  <div>
                    <h3 className="text-lg font-bold text-igc-navy">{t.name} <span className="text-sm font-normal text-muted-foreground">· {t.quota}</span></h3>
                    <p className="text-xs text-muted-foreground">{t.en}</p>
                  </div>
                </div>
                <Badge tone={t.tone}>{t.tag}</Badge>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-foreground/85">
                {t.points.map((p) => (
                  <li key={p} className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-igc-blue" />{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 막히는 지점 */}
      <section className="container mt-14">
        <SectionHead eyebrow="WHY" title="FIT 지원에서 놓치기 쉬운 세 가지" />
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <IconCard icon={<Languages className="h-5 w-5" />} title="영어 점수가 먼저" desc="조건부입학이 없고 수능 영어·SAT로 대신할 수 없습니다. 마감 전에 공식 성적이 학교에 도착해야 합니다." />
          <IconCard icon={<Palette className="h-5 w-5" />} title="포트폴리오는 몇 주로 안 됩니다" desc="디자인 과정이 드러나야 하고 봉제는 직접 만든 결과물이 필요합니다. 패션디자인은 3/18까지 지원해야 합니다." />
          <IconCard icon={<Trophy className="h-5 w-5" />} title="장학금은 원서와 동시에" desc="원서를 낸 뒤에는 장학 신청을 할 수 없고, 1차 우선지원자가 장학 심사에서 우선입니다." />
        </div>
      </section>

      {/* 해 드리는 것 */}
      <section className="container mt-14">
        <SectionHead eyebrow="WHAT WE DO" title="전공 선택부터 합격 후 절차까지" desc="다른 IGC 대학과 같이 대학당 50만원에 원서 접수와 합격 후 절차까지 들어 있습니다(대학 전형료 별도)." />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => <IconCard key={s.title} {...s} />)}
        </div>
        <p className="mt-4 rounded-xl bg-slate-50 p-4 text-sm text-muted-foreground">※ {PORTFOLIO_NOTE}</p>
        <Link to="/promo/pricing" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-igc-blue hover:gap-2">
          컨설팅 비용 자세히 보기 <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      {/* 마감 */}
      <section id="schedule" className="container mt-14 scroll-mt-24">
        <SectionHead eyebrow="SCHEDULE" title="2027 가을학기 원서 마감" desc="1차 우선지원자가 장학 심사에서 우선입니다. 패션디자인은 2차 우선지원까지, 패션경영(한국 국적)은 최종 마감까지 지원할 수 있습니다." />
        <div className="mt-6 overflow-hidden rounded-2xl border">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-muted-foreground">
              <tr><th className="p-3">단계</th><th className="p-3">마감일</th><th className="p-3">누가</th><th className="p-3 text-right">D-day</th></tr>
            </thead>
            <tbody>
              {rows.map((d) => {
                const dl = daysUntil(d.date, now);
                return (
                  <tr key={d.stage} className="border-t align-top">
                    <td className="p-3 font-medium text-igc-navy">{d.stage}</td>
                    <td className="p-3">{d.date}</td>
                    <td className="p-3 text-foreground/80">{d.note ?? ""}</td>
                    <td className="p-3 text-right font-semibold">{dl >= 0 ? <span className="text-igc-blue">D-{dl}</span> : <span className="text-muted-foreground">마감</span>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          ※ 원서 접수 시작 2026-10-19. 포트폴리오 제출 기한은 원서 제출 뒤 안내되는 FIT 가이드라인을 따릅니다.{" "}
          <a href={SUNY_FIT_TIMELINE} target="_blank" rel="noreferrer" className="text-igc-blue hover:underline">SUNY Korea 공식 일정</a>
        </p>
      </section>

      {/* 뉴욕주립대 컨설팅 혜택 — T정시 이용권 무료 + 정시 가이드 */}
      <section className="container mt-14">
        <SunyJungsiPerk id="jungsi" level={2} />
      </section>

      {/* 연계 */}
      <section className="container mt-14">
        <div className="rounded-3xl border bg-slate-50 p-8">
          <h2 className="text-xl font-bold text-igc-navy">한 팀이 함께 챙깁니다</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <a href={STUDYPLANNER_URL} target="_blank" rel="noreferrer" className="flex items-start gap-3 rounded-xl border bg-white p-4 hover:border-igc-blue">
              <CalendarClock className="mt-0.5 h-5 w-5 text-igc-blue" />
              <span className="text-sm"><b className="text-igc-navy">스터디플래너</b> — 영어 시험·포트폴리오 과제·원서 마감을 역산한 주간 계획 <ExternalLink className="ml-1 inline h-3.5 w-3.5" /></span>
            </a>
            <Link to="/promo/parallel" className="flex items-start gap-3 rounded-xl border bg-white p-4 hover:border-igc-blue">
              <ShieldCheck className="mt-0.5 h-5 w-5 text-igc-blue" />
              <span className="text-sm"><b className="text-igc-navy">국내 수시·정시 병행</b> — FIT는 수시 6장·정시 3장 밖, 국내 패션 학과 원서와 함께 설계</span>
            </Link>
            <Link to="/promo/projects" className="flex items-start gap-3 rounded-xl border bg-white p-4 hover:border-igc-blue">
              <Hammer className="mt-0.5 h-5 w-5 shrink-0 text-igc-blue" />
              <span className="text-sm"><b className="text-igc-navy">지원서 프로젝트 지도</b> — 패션경영 자기소개서에 쓸 의류 판매, 매장 비교, 옷장 앱을 직접 만드는 별도 수업</span>
            </Link>
          </div>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/promo/universities/$uniId" params={{ uniId: "fit" }} className="inline-flex items-center gap-1 text-sm font-semibold text-igc-blue hover:gap-2">
              FIT 학비·장학금·전형 전체 보기 <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={SUNY_FIT_APPLY} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-igc-blue">
              <FileText className="h-4 w-4" /> SUNY Korea FIT 지원 안내(공식)
            </a>
          </div>
          {fit && <p className="mt-3 text-xs text-muted-foreground">송도 FIT 등록금: {fit.tuition} · 전형료 {fit.fee}</p>}
        </div>
      </section>

      {/* FAQ */}
      <section className="container mt-14">
        <SectionHead eyebrow="FAQ" title="자주 묻는 질문" />
        <div className="mt-6 space-y-3">
          {FAQ.map((f) => (
            <details key={f.q} className="group rounded-2xl border p-5">
              <summary className="cursor-pointer list-none font-semibold text-igc-navy">
                <span className="mr-2 text-igc-blue">Q.</span>{f.q}
              </summary>
              <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <ConsultCTA context="패션디자인과 패션경영, 우리 아이는 어디가 맞을까요?" />
    </>
  );
}
