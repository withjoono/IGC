import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MessageCircle, Phone, PhoneCall } from "lucide-react";
import { Seo } from "@/components/seo";
import { PageHeader, CONSULT_PHONE, CONSULT_TEL, KAKAO_CHANNEL_URL } from "@/components/layout";
import { UNIVERSITIES } from "@/data/igc";
import { openConsultExpert } from "@/lib/consult";

export const Route = createFileRoute("/promo/consult")({
  component: Consult,
});

// 상담 신청 — 번호는 이 앱에서 받지 않는다. T스쿨 공용 "거북이 안내 데스크"(허브 consult-widget.js, index.html 에서 불러옴)의
// "전문가에게 전화 받기" 칸을 열고, 아래에서 고른 학년·내신·관심 대학을 요약(summary)으로 같이 넘긴다.
// 접수는 허브 POST /consult/requests → hub_consult_request 저장 + 원장님 휴대폰 문자. (2026-12-02, 예전 자체 폼·문자 우회 접수 대체)
// 이 페이지는 헤더 "무료 상담 신청"·검색 유입의 도착점이라 주소는 그대로 둔다.

function Consult() {
  const [widgetMissing, setWidgetMissing] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => String(fd.get(k) || "").trim();
    const summary = [
      "[T IGC 무료 상담 신청]",
      v("grade") && `학년 ${v("grade")}`,
      v("gpa") && `내신 ${v("gpa")}`,
      `관심 ${v("interest") || "미정/추천받기"}`,
      `국내 수시·정시 병행 ${v("parallel") || "미정"}`,
    ]
      .filter(Boolean)
      .join(" · ");
    setWidgetMissing(!openConsultExpert(summary));
  }

  return (
    <>
      <Seo title="무료 입시 진단 상담 신청" description="IGC 지원, 내 성적으로 어디가 유리한지 무료로 진단받으세요. 1:1 비밀 상담." path="/promo/consult" />
      <PageHeader
        title="무료 입시 진단 상담"
        desc="학년·내신·관심 대학을 고르고 버튼을 누르면 번호 남기는 창이 열립니다. 입시 전문가가 직접 전화드립니다."
      />
      <form onSubmit={onSubmit} className="container max-w-xl space-y-5 pb-6">
        <L label="학년">
          <select name="grade" className="inp" defaultValue="">
            <option value="">선택</option>
            <option>고1</option><option>고2</option><option>고3</option><option>졸업/재수</option><option>기타</option>
          </select>
        </L>
        <L label="대략 내신 등급">
          <select name="gpa" className="inp" defaultValue="">
            <option value="">선택</option>
            {[1, 2, 3, 4, 5, 6, 7].map((g) => <option key={g}>{g}등급대</option>)}
          </select>
        </L>
        <L label="관심 대학 / 계열">
          <select name="interest" className="inp" defaultValue="">
            <option value="">미정 / 추천받기</option>
            {UNIVERSITIES.map((u) => <option key={u.id}>{u.shortName}</option>)}
          </select>
        </L>
        <L label="국내 수시·정시도 함께 상담받을까요?">
          <select name="parallel" className="inp" defaultValue="">
            <option value="">미정</option>
            <option>IGC만</option>
            <option>IGC + 국내 수시</option>
            <option>IGC + 국내 정시</option>
            <option>IGC + 수시 + 정시 모두</option>
          </select>
        </L>
        <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-igc-blue py-3 font-semibold text-white hover:bg-igc-navy">
          <PhoneCall className="h-5 w-5" /> 전문가에게 전화 받기
        </button>
        <p className="text-center text-xs text-muted-foreground">1:1 비밀 상담 · 강요 없는 무료 진단 · 고른 항목은 상담 준비에만 씁니다</p>
      </form>

      <div className="container max-w-xl pb-10">
        {widgetMissing && (
          <p role="alert" className="mb-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
            상담 창을 불러오지 못했어요(광고 차단 프로그램 등). 아래 전화나 카카오톡으로 바로 연락 주세요.
          </p>
        )}
        <div className="rounded-xl border bg-slate-50 p-4">
          <p className="text-sm font-medium text-igc-navy">지금 바로 이야기하고 싶다면</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <a href={CONSULT_TEL} className="inline-flex items-center justify-center gap-2 rounded-lg border bg-white py-2.5 font-semibold text-igc-navy hover:bg-slate-100">
              <Phone className="h-4 w-4" /> {CONSULT_PHONE}
            </a>
            {KAKAO_CHANNEL_URL && (
              <a href={KAKAO_CHANNEL_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#FEE500] py-2.5 font-semibold text-[#191919] hover:brightness-95">
                <MessageCircle className="h-4 w-4" /> 카톡 상담
              </a>
            )}
          </div>
        </div>
      </div>
      <style>{`.inp{width:100%;border:1px solid hsl(var(--border));border-radius:.5rem;padding:.625rem .75rem;font-size:.95rem}.inp:focus{outline:2px solid hsl(var(--ring));outline-offset:1px}`}</style>
    </>
  );
}

function L({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-igc-navy">{label}</label>
      {children}
    </div>
  );
}
