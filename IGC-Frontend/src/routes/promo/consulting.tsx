import { createFileRoute, Link } from "@tanstack/react-router";
import { Compass, Map, FileEdit, Handshake, ArrowRight, GraduationCap } from "lucide-react";
import { Seo } from "@/components/seo";
import { ConsultCTA, PageHeader } from "@/components/layout";
import { SectionHead, StatBand } from "@/components/ui";
import { CONSULTING_STEPS } from "@/data/programs";

export const Route = createFileRoute("/promo/consulting")({
  component: Consulting,
});

const ICONS = [Compass, Map, FileEdit, Handshake];

function Consulting() {
  return (
    <>
      <Seo title="IGC 입시 컨설팅 소개" description="내신·어학 진단부터 로드맵 설계, 에세이·서류 첨삭, 원서 제출 동행까지. T스쿨 데이터 기반 1:1 IGC 입시 컨설팅." path="/promo/consulting" />
      <PageHeader badge="컨설팅" title="데이터로 설계하는 IGC 입시 컨설팅" desc="감이 아니라 T스쿨 앱 데이터를 근거로, 진단부터 원서 제출까지 1:1로 동행합니다." />

      <section className="container">
        <StatBand items={[
          { value: "5개 대학", label: "전형 전담 분석" },
          { value: "1:1", label: "맞춤 컨설팅" },
          { value: "전 과정 온라인", label: "전국 어디서나" },
          { value: "첨삭 무제한", label: "대학마다 마감까지" },
        ]} />
      </section>

      <section className="container mt-14">
        <SectionHead eyebrow="PROCESS" title="이렇게 준비합니다" desc="네 단계로 나눠, 지금 무엇을 해야 하는지 분명하게 안내합니다." />
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {CONSULTING_STEPS.map((s, i) => {
            const Icon = ICONS[i];
            return (
              <div key={s.step} className="rounded-2xl border p-6">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-igc-blue/10 text-igc-blue"><Icon className="h-5 w-5" /></span>
                  <span className="text-2xl font-bold text-slate-200">{s.step}</span>
                </div>
                <h3 className="mt-4 font-bold text-igc-navy">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="container mt-14 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border-2 border-igc-blue/20 bg-igc-blue/5 p-8">
          <SectionHead eyebrow="COST" title="컨설팅 비용은?" desc="대학 1곳당 50만원. 전형 설계·에세이 첨삭·원서 작성과 접수·합격 후 절차까지 모두 포함한 금액." />
          <p className="mt-3">
            <mark className="rounded bg-amber-300 px-2 py-0.5 text-sm font-bold text-igc-navy">기간 무제한 — 대학에 들어갈 때까지</mark>
          </p>
          <Link to="/promo/pricing" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-igc-blue hover:gap-2">
            비용·대행 범위 자세히 보기 <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="rounded-2xl border bg-slate-50 p-8">
          <SectionHead eyebrow="WHY IGC 멘토링" title="꾸준한 관리가 필요하다면, IGC 멘토링" desc="일회성 상담을 넘어 멘토가 플래너·생기북으로 매주 관리받고 싶다면 IGC 멘토링으로 연결됩니다." />
          <Link to="/promo/igcclass" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-igc-blue hover:gap-2">
            IGC 멘토링 요금·구성 보기 <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="container mt-14">
        <div className="rounded-2xl border p-8">
          <div className="flex items-center gap-2 text-igc-blue"><GraduationCap className="h-5 w-5" /><span className="text-sm font-semibold">합격 이후까지</span></div>
          <h2 className="mt-3 text-xl font-bold text-igc-navy md:text-2xl">합격 통보에서 끝내지 않습니다</h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            장학금 신청, 합격 수락·보증금 납부, 기숙사 신청, 입학 전 안내까지 함께합니다. 지원 단계부터 본교 학기·학위 구조와 졸업 후 진로(대학원·취업)를
            같이 보고 대학을 고릅니다.
          </p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/promo/blog/$slug" params={{ slug: "igc-degree-home-campus" }} className="inline-flex items-center gap-1 text-sm font-semibold text-igc-blue hover:gap-2">본교 학위·본교 학기 <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/promo/blog/$slug" params={{ slug: "igc-careers-after-graduation" }} className="inline-flex items-center gap-1 text-sm font-semibold text-igc-blue hover:gap-2">졸업 후 진로 <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/promo/blog/$slug" params={{ slug: "igc-scholarships" }} className="inline-flex items-center gap-1 text-sm font-semibold text-igc-blue hover:gap-2">장학금 <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <section className="container mt-14">
        <Link to="/promo/projects" className="group flex flex-col gap-2 rounded-2xl border-2 border-igc-blue/20 p-6 transition hover:border-igc-blue md:flex-row md:items-center md:justify-between md:p-8">
          <div>
            <p className="text-sm font-semibold text-igc-blue">지원서 프로젝트 지도 · 별도 수업</p>
            <h2 className="mt-1 text-lg font-bold text-igc-navy md:text-xl">자기소개서에 쓸 활동이 없다면, 프로젝트부터 만듭니다</h2>
            <p className="mt-1 text-sm text-muted-foreground">전공과 이어지는 앱, 조사, 작품을 학생이 직접 만들도록 가르칩니다.</p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-igc-blue group-hover:gap-2">전공별 예시 보기 <ArrowRight className="h-4 w-4" /></span>
        </Link>
      </section>

      <section className="container mt-4">
        <Link to="/promo/checklist" className="group flex flex-col gap-2 rounded-2xl border-2 border-igc-blue/20 p-6 transition hover:border-igc-blue md:flex-row md:items-center md:justify-between md:p-8">
          <div>
            <p className="text-sm font-semibold text-igc-blue">학부모 체크리스트</p>
            <h2 className="mt-1 text-lg font-bold text-igc-navy md:text-xl">컨설팅 업체 고를 때 꼭 확인할 6가지 — 합격 실적·첨삭 횟수·장학금·비용·온라인</h2>
            <p className="mt-1 text-sm text-muted-foreground">업체에 물어볼 질문과 T IGC의 답을 나란히 정리했습니다.</p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-igc-blue group-hover:gap-2">체크리스트 보기 <ArrowRight className="h-4 w-4" /></span>
        </Link>
      </section>

      <ConsultCTA context="무료 진단부터 시작하세요" />
    </>
  );
}
