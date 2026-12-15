import { createFileRoute } from "@tanstack/react-router";
import { Quote } from "lucide-react";
import { Seo } from "@/components/seo";
import { ConsultCTA, PageHeader } from "@/components/layout";
import { Badge } from "@/components/ui";
import { CASES, REAL_CASES } from "@/data/programs";
import { getUniversity } from "@/data/igc";

export const Route = createFileRoute("/promo/cases")({
  component: Cases,
});

function Cases() {
  return (
    <>
      <Seo title="IGC 합격 전략 예시" description="내신 4·5등급, 어학 점수가 부족한 학생이 쓸 수 있는 IGC 지원 전략을 유형별 예시로 정리했습니다." path="/promo/cases" />
      <PageHeader badge="합격 전략 예시" title="성적이 아니라 전략이 결과를 만듭니다" desc="내신 중하위권·어학 부담 학생이 쓸 수 있는 대표 전략을 유형별 예시로 정리했습니다. 실제 합격 사례는 학생·학부모 동의를 받아 순차적으로 공개합니다." />

      {REAL_CASES.length > 0 && (
        <section className="container mb-12">
          <h2 className="text-xl font-bold text-igc-navy">실제 합격 사례 (공개 동의)</h2>
          <div className="mt-4 overflow-x-auto rounded-2xl border">
            <table className="w-full min-w-[560px] text-sm">
              <thead className="bg-slate-50 text-left text-muted-foreground">
                <tr><th className="p-3">입학</th><th className="p-3">대학·학과</th><th className="p-3">내신</th><th className="p-3">어학</th><th className="p-3">보완 포인트</th></tr>
              </thead>
              <tbody>
                {[...REAL_CASES].sort((a, b) => b.year - a.year).map((c, i) => (
                  <tr key={i} className="border-t">
                    <td className="p-3">{c.year}</td>
                    <td className="p-3 font-medium text-igc-navy">{getUniversity(c.uni)?.shortName}{c.major ? ` ${c.major}` : ""}</td>
                    <td className="p-3">{c.gpa}</td>
                    <td className="p-3">{c.english}</td>
                    <td className="p-3 text-muted-foreground">{c.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <h2 className="container mb-4 text-xl font-bold text-igc-navy">내신·어학 유형별 전략 예시</h2>
      <section className="container grid gap-4 md:grid-cols-2">
        {CASES.map((c, i) => (
          <div key={i} className="rounded-2xl border p-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="navy">{c.gpa}</Badge>
              <Badge tone="blue">{c.english}</Badge>
            </div>
            <p className="mt-4 text-lg font-bold text-igc-navy">{c.result}</p>
            <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
              <Quote className="mt-0.5 h-4 w-4 shrink-0 text-igc-blue" /> {c.track}
            </p>
          </div>
        ))}
      </section>

      <p className="container mt-6 text-xs text-muted-foreground">※ 위 카드는 전략 유형을 보여 주는 예시이며 특정 학생의 실제 결과가 아닙니다. 합격을 보장하지 않습니다.</p>

      <p className="container mt-4 text-sm">
        <a href="/promo/checklist" className="font-semibold text-igc-blue hover:underline">컨설팅 업체 고를 때 확인할 6가지 →</a>
      </p>

      <ConsultCTA context="내 사례로 만들 차례입니다" />
    </>
  );
}
