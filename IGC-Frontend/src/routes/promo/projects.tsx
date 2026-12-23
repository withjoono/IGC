import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight, BarChart3, FileCheck2, FileText, Hammer, HandHeart, Lightbulb,
  MessageSquareText, NotebookPen, Ruler, Smartphone, UserCheck,
} from "lucide-react";
import { breadcrumbLd, Seo } from "@/components/seo";
import { ConsultButton, ConsultCTA, PageHeader } from "@/components/layout";
import { Badge, IconCard, SectionHead, StatBand } from "@/components/ui";
import { DEADLINES, getUniversity } from "@/data/igc";
import {
  PROJECT_COURSE, PROJECT_FAQ, PROJECT_FIELDS, PROJECT_STEPS, PROJECT_USES,
} from "@/data/projects";
import { daysUntil, useNow } from "@/lib/now";

export const Route = createFileRoute("/promo/projects")({
  component: Projects,
});

// 지원서 프로젝트 지도 — 학생이 직접 만들도록 가르치는 수업 안내. 문구·예시·운영 조건은 src/data/projects.ts 에 있다.

const WHY = [
  { icon: <BarChart3 className="h-5 w-5" />, title: "등급에 안 보이는 능력", desc: "문제를 찾고, 만들고, 고쳐 본 과정은 성적표에 나오지 않습니다. 프로젝트는 그 부분을 보여줍니다." },
  { icon: <MessageSquareText className="h-5 w-5" />, title: "자기소개서에 쓸 이야기", desc: "\"관심이 많습니다\"보다 \"이걸 만들어서 이렇게 달라졌습니다\"가 구체적입니다. 면접이 있어도 자기 말로 설명할 수 있습니다." },
  { icon: <UserCheck className="h-5 w-5" />, title: "졸업한 뒤에 시작해도 됩니다", desc: "졸업생이 졸업 뒤에 한 활동도 자기소개서에 쓸 수 있습니다. 재수나 삼수 기간을 보여주는 소재가 됩니다." },
];

// 이해를 돕는 가상 예시. 실제 학생 사례가 아니며, 숫자를 지어내지 않는다.
const WALKTHROUGH = [
  { icon: <Lightbulb className="h-5 w-5" />, label: "문제", text: "부모님 식당이 재료를 감으로 주문해서, 어떤 날은 모자라고 어떤 날은 버립니다." },
  { icon: <Smartphone className="h-5 w-5" />, label: "만든 것", text: "남은 재료를 휴대폰으로 적으면 내일 주문할 양이 나오는 시트 앱을 만듭니다." },
  { icon: <Ruler className="h-5 w-5" />, label: "잰 것", text: "앱을 쓰기 전 일주일과 쓴 뒤 일주일 동안 버린 재료 금액을 비교합니다." },
  { icon: <NotebookPen className="h-5 w-5" />, label: "지원서에 쓸 이야기", text: "감으로 하던 결정을 기록으로 바꿔 본 경험과, 그래서 기술경영에서 더 배우고 싶은 것을 씁니다." },
];

const OUTPUTS = [
  "실제로 작동하는 앱, 시트 또는 작품",
  "만들기 전과 후를 비교한 기록",
  "프로젝트 한 장 요약",
  "자기소개서에 쓸 소재 정리",
];

const PRINCIPLES = [
  { icon: <Hammer className="h-5 w-5" />, title: "학생이 직접 만듭니다", desc: "선생님은 방법을 가르치고 막힌 곳을 함께 풉니다. 대신 만들어 드리지 않습니다." },
  { icon: <FileCheck2 className="h-5 w-5" />, title: "실제로 한 것만 씁니다", desc: "지원서에는 학생이 한 일과 실제로 나온 숫자만 넣습니다. 결과가 기대보다 작으면 작은 대로 쓰고 배운 점을 적습니다." },
  { icon: <HandHeart className="h-5 w-5" />, title: "합격을 보장하지 않습니다", desc: "프로젝트가 내신과 영어 점수를 대신하지는 못합니다. 성적과 영어는 따로 챙깁니다." },
];

/** 남은 기간에 맞는 현실적인 분량. 8회 수업(4주)에 원서 준비 2주를 더한 6주가 기준이다. */
function planFor(days: number) {
  if (days < 21) return "이미 해 본 활동을 정리해 자기소개서에 넣기";
  if (days < 42) return "작은 프로젝트 1개, 바로 시작";
  if (days < 84) return "프로젝트 1개를 끝까지";
  return "프로젝트 1개를 끝내고 1개 더하기";
}

const BTN_PRIMARY = "inline-flex items-center gap-2 rounded-lg bg-igc-blue px-6 py-3 font-semibold text-white hover:bg-igc-navy";
const CONSULT_SUMMARY = "[T IGC] 지원서 프로젝트 지도 상담 신청";

function Projects() {
  const now = useNow();
  const [field, setField] = useState("all");
  const shown = field === "all" ? PROJECT_FIELDS : PROJECT_FIELDS.filter((f) => f.id === field);

  // 프로젝트가 의미 있는 4개 대학의 가장 가까운 마감 (겐트는 시험이 당락이라 제외)
  const rows = (["sbu", "gmu", "utah", "fit"] as const)
    .flatMap((id) => {
      const next = DEADLINES.filter((d) => d.uni === id && daysUntil(d.date, now) >= 0)
        .sort((a, b) => +new Date(a.date) - +new Date(b.date))[0];
      return next ? [next] : [];
    })
    .sort((a, b) => +new Date(a.date) - +new Date(b.date));

  return (
    <div className="break-keep">
      <Seo
        title="지원서 프로젝트 지도 — 내신이 아쉬운 학생의 IGC 활동 만들기"
        description="스토니브룩·조지메이슨·유타·FIT 지원서에 쓸 프로젝트를 학생이 직접 만들도록 지도합니다. 전공별 예시, 8회 수업 과정, 대학별로 쓰이는 서류, 2027 마감까지 남은 기간에 맞는 분량을 정리했습니다."
        path="/promo/projects"
        jsonLd={[
          breadcrumbLd([{ name: "지원서 프로젝트 지도", path: "/promo/projects" }]),
          {
            "@type": "FAQPage",
            mainEntity: PROJECT_FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        ]}
      />
      <PageHeader
        badge="지원서 프로젝트 지도"
        title="내신이 아쉽다면, 직접 만든 결과물로 보여주세요"
        desc="전공과 이어지는 앱, 조사, 작품을 학생이 직접 만들도록 선생님이 가르칩니다. 실제로 써 보고 무엇이 달라졌는지 재서, 자기소개서에 쓸 이야기로 정리합니다."
      />

      <div className="container flex flex-wrap gap-3">
        <ConsultButton summary={CONSULT_SUMMARY} className={BTN_PRIMARY}>
          프로젝트 상담 신청 <ArrowRight className="h-4 w-4" />
        </ConsultButton>
        <a href="#ideas" className="inline-flex items-center gap-2 rounded-lg border px-6 py-3 font-semibold text-igc-navy hover:bg-slate-50">
          전공별 예시 보기
        </a>
      </div>

      <section className="container mt-10">
        <StatBand
          items={[
            { value: `${PROJECT_COURSE.sessions}회`, label: `프로젝트 1개 기본 · ${PROJECT_COURSE.pace}` },
            { value: "수업 + 숙제", label: "배우고, 직접 만들어 오기" },
            { value: "코딩 몰라도", label: "시트·노코드로 시작 가능" },
            { value: "졸업생도", label: "졸업 뒤 활동도 지원서에" },
          ]}
        />
      </section>

      <section className="container mt-14">
        <SectionHead title="프로젝트가 지원서에서 하는 일" desc="미국계 IGC 대학은 성적 하나로 줄 세우지 않고 지원 서류를 함께 봅니다. 그래서 무엇을 해 봤는지가 자료가 됩니다." />
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {WHY.map((w) => <IconCard key={w.title} {...w} />)}
        </div>
      </section>

      {/* 전공별 예시 */}
      <section id="ideas" className="container mt-14 scroll-mt-24">
        <SectionHead title="전공별 프로젝트 예시" desc="그대로 따라 하는 목록이 아니라 출발점입니다. 학생의 관심과 주변에서 찾은 문제로 주제를 바꿔 정합니다." />
        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="전공 고르기">
          {[{ id: "all", name: "전체" }, ...PROJECT_FIELDS].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setField(f.id)}
              aria-pressed={field === f.id}
              className={`rounded-lg border px-4 py-2 text-sm font-semibold transition ${field === f.id ? "border-igc-blue bg-igc-blue text-white" : "text-igc-navy hover:border-igc-blue"}`}
            >
              {f.name}
            </button>
          ))}
        </div>
        <div className="mt-8 space-y-10">
          {shown.map((f) => (
            <div key={f.id}>
              <h3 className="text-lg font-bold text-igc-navy">{f.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.majors}</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {f.ideas.map((p) => (
                  <div key={p.title} className="flex flex-col rounded-2xl border p-6">
                    <h4 className="font-bold text-igc-navy">{p.title}</h4>
                    <p className="mt-2 flex-1 text-sm text-foreground/80">{p.make}</p>
                    <p className="mt-4 border-t pt-3 text-sm text-muted-foreground"><b className="font-semibold text-igc-blue">재 볼 것</b> {p.measure}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 과정 */}
      <section className="container mt-14">
        <SectionHead title={`${PROJECT_COURSE.sessions}회 수업, 이렇게 진행합니다`} desc={`프로젝트 1개 기준 ${PROJECT_COURSE.pace}, 약 ${PROJECT_COURSE.weeks}주입니다. 학생의 속도와 주제에 따라 조정합니다.`} />
        <ol className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PROJECT_STEPS.map((s) => (
            <li key={s.title} className="rounded-2xl border p-6">
              <Badge>{s.when}</Badge>
              <h3 className="mt-3 font-bold text-igc-navy">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 한 프로젝트 따라가 보기 */}
      <section className="container mt-14">
        <div className="rounded-3xl border bg-slate-50 p-6 md:p-8">
          <h2 className="text-xl font-bold text-igc-navy md:text-2xl">예시로 따라가 보기: 재고·발주 관리 앱</h2>
          <p className="mt-2 text-sm text-muted-foreground">이해를 돕기 위해 만든 가상 예시입니다. 실제 학생 사례가 아닙니다.</p>
          <dl className="mt-6 grid gap-4 md:grid-cols-2">
            {WALKTHROUGH.map((w) => (
              <div key={w.label} className="rounded-xl border bg-white p-5">
                <dt className="flex items-center gap-2 font-bold text-igc-navy"><span className="text-igc-blue">{w.icon}</span>{w.label}</dt>
                <dd className="mt-2 text-sm text-foreground/80">{w.text}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-8 font-bold text-igc-navy">수업이 끝나면 학생에게 남는 것</h3>
          <ul className="mt-3 grid gap-2 text-sm text-foreground/80 sm:grid-cols-2">
            {OUTPUTS.map((o) => (
              <li key={o} className="flex gap-2"><FileText className="mt-0.5 h-4 w-4 shrink-0 text-igc-mint" /> {o}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 대학별 쓰임 */}
      <section className="container mt-14">
        <SectionHead title="대학마다 들어가는 자리가 다릅니다" desc="같은 프로젝트라도 어느 서류에 넣는지, 얼마나 도움이 되는지는 대학에 따라 다릅니다." />
        <ul className="mt-6 divide-y overflow-hidden rounded-2xl border">
          {PROJECT_USES.map((r) => (
            <li key={r.uni} className="grid gap-1 p-5 text-sm md:grid-cols-[11rem_1fr_1.3fr] md:gap-6">
              <Link to="/promo/universities/$uniId" params={{ uniId: r.uni }} className="font-bold text-igc-navy hover:text-igc-blue hover:underline">
                {getUniversity(r.uni)?.shortName}
              </Link>
              <p className="font-medium text-foreground/80">{r.where}</p>
              <p className="text-muted-foreground">
                {r.note}
                {r.uni === "ghent" && <> <Link to="/promo/ghent-exam" className="font-semibold text-igc-blue hover:underline">시험 대비반 보기</Link></>}
                {r.uni === "fit" && <> <Link to="/promo/fit-consulting" className="font-semibold text-igc-blue hover:underline">FIT 컨설팅 보기</Link></>}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">※ 제출 서류는 바뀔 수 있습니다. 지원 전 각 대학의 공식 모집요강을 확인하세요.</p>
      </section>

      {/* 남은 기간별 분량 */}
      {rows.length > 0 && (
        <section className="container mt-14">
          <SectionHead title="지금 시작하면 어디까지 할 수 있을까요" desc="수업 4주에 원서를 준비할 2주를 더해, 마감까지 6주 이상 남았을 때 프로젝트 하나를 여유 있게 끝낼 수 있습니다." />
          <ul className="mt-6 divide-y overflow-hidden rounded-2xl border">
            {rows.map((d) => {
              const left = daysUntil(d.date, now);
              return (
                <li key={d.uni} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 p-5 text-sm md:grid-cols-[11rem_1fr_1.2fr_4rem] md:items-center md:gap-6">
                  <span className="font-bold text-igc-navy">{d.uniName}</span>
                  <span className="text-right font-semibold text-igc-blue md:order-last">D-{left}</span>
                  <span className="col-span-2 text-muted-foreground md:col-span-1">{d.term} {d.stage} · {d.date}</span>
                  <span className="col-span-2 font-medium text-foreground/80 md:col-span-1">{planFor(left)}</span>
                </li>
              );
            })}
          </ul>
          <Link to="/promo/deadlines" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-igc-blue hover:gap-2">
            2027 원서 마감일 전체 보기 <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      )}

      {/* 원칙 */}
      <section className="container mt-14">
        <SectionHead title="지도할 때 지키는 원칙" />
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {PRINCIPLES.map((p) => <IconCard key={p.title} {...p} />)}
        </div>
      </section>

      {/* 비용 */}
      <section className="container mt-14">
        <div className="flex flex-col gap-5 rounded-2xl border-2 border-igc-blue/20 bg-igc-blue/5 p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div>
            <h2 className="text-xl font-bold text-igc-navy">수업 구성과 비용</h2>
            <p className="mt-2 text-sm text-foreground/80">프로젝트 1개에 {PROJECT_COURSE.sessions}회, {PROJECT_COURSE.pace}가 기본입니다. {PROJECT_COURSE.priceNote}</p>
            <Link to="/promo/pricing" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-igc-blue hover:gap-2">
              컨설팅 비용 보기 <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ConsultButton summary={CONSULT_SUMMARY} className={`${BTN_PRIMARY} shrink-0 justify-center`}>
            프로젝트 상담 신청 <ArrowRight className="h-4 w-4" />
          </ConsultButton>
        </div>
      </section>

      {/* FAQ */}
      <section className="container mt-14">
        <SectionHead title="자주 묻는 질문" />
        <div className="mt-6 space-y-3">
          {PROJECT_FAQ.map((f) => (
            <details key={f.q} className="group rounded-2xl border p-5">
              <summary className="cursor-pointer list-none font-semibold text-igc-navy">
                <span className="mr-2 text-igc-blue">Q.</span>{f.q}
              </summary>
              <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <ConsultCTA context="우리 아이는 어떤 프로젝트가 맞을까요?" />
    </div>
  );
}
