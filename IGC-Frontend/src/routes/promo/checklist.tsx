import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, CircleDashed, HelpCircle } from "lucide-react";
import { Seo, breadcrumbLd } from "@/components/seo";
import { ConsultButton, ConsultCTA, PageHeader } from "@/components/layout";
import { SectionHead } from "@/components/ui";
import { REAL_CASES, SERVICE_FACTS } from "@/data/programs";

export const Route = createFileRoute("/promo/checklist")({
  component: Checklist,
});

// 학부모가 IGC 컨설팅 업체를 고를 때 확인하는 6가지 — 각 항목에 "업체에 물어볼 질문"과 T IGC 의 답을 함께 둔다.
// 사실이 아닌 것은 쓰지 않는다: 합격 실적·담당자 경력은 공개 동의·결정 전까지 "준비 중"으로 정직하게 둔다.
type Status = "yes" | "partial";

interface Item {
  id: string;
  title: string;
  why: string;
  ask: string[];
  status: Status;
  answer: string[];
  links?: { to: string; label: string; params?: Record<string, string> }[];
}

const hasRealCases = REAL_CASES.length > 0;

const ITEMS: Item[] = [
  {
    id: "track-record",
    title: "최근 3개년 IGC 대학 실제 합격 실적",
    why: "누적 합격 인원 하나만 들어서는 비교가 어렵습니다. '어느 해, 어느 대학, 몇 명'으로 나눠 들어야 우리 아이와 맞는지 판단할 수 있습니다.",
    ask: ["연도별·대학별 합격 인원을 나눠서 보여 줄 수 있나요?", "그중 직접 원서를 쓴(대행한) 학생은 몇 명인가요?", "합격 통지서 등 확인 가능한 자료가 있나요? (개인정보 가림)"],
    status: hasRealCases ? "yes" : "partial",
    answer: hasRealCases
      ? ["학생·학부모 동의를 받은 실제 합격 사례를 연도·대학별로 공개합니다. 아래 사례 페이지에서 확인하세요."]
      : [
          "실제 합격 사례는 학생·학부모 동의를 받은 경우에만 공개합니다. 지금은 공개 동의를 받는 중이라 사이트에는 전략 유형 예시만 올라가 있습니다.",
          "숫자를 부풀리지 않기 위해, 동의받은 사례가 생기면 연도·대학·내신·어학을 함께 적어 순차 공개합니다.",
        ],
    links: [{ to: "/promo/cases", label: "합격 전략 예시 보기" }],
  },
  {
    id: "mid-grades",
    title: "일반고 내신 3~6등급 학생의 합격 사례",
    why: "IGC 지원자 다수가 내신 중위권입니다. 최상위권 사례만 있는 곳은 우리 아이에게 맞는 전략이 없을 수 있습니다.",
    ask: ["내신 4~5등급 학생은 어느 대학·전형으로 보내 봤나요?", "내신이 낮을 때 무엇으로 보완했나요? (시험·에세이·어학)"],
    status: "partial",
    answer: [
      "IGC 5개 대학은 내신을 합산해 줄 세우지 않아, 대학마다 내신을 보완하는 길이 다릅니다. 이 구조에 맞춰 대학을 고릅니다.",
      "겐트대는 내신 대신 자체 수학·화학 시험(20점 만점 14점 이상)이 당락을 가르고, 스토니브룩은 에세이·추천서, 유타대는 성적 추이와 과목 난이도, 조지메이슨은 어학과 정성평가, FIT 패션디자인은 포트폴리오가 핵심입니다.",
      "내신·어학 유형별 전략 예시는 공개해 두었고, 실제 사례는 위 실적과 같은 원칙으로 동의받아 공개합니다.",
    ],
    links: [
      { to: "/promo/cases", label: "내신 유형별 전략 예시" },
      { to: "/promo/diagnosis", label: "1분 합격 가능성 진단" },
    ],
  },
  {
    id: "english",
    title: "영어 성적이 부족한 학생의 지원 전략",
    why: "'TOEFL부터 따 오라'는 곳과, 이미 가진 점수로 갈 수 있는 대학을 찾아 주는 곳은 준비 기간이 몇 달 차이 납니다.",
    ask: ["공인영어 점수가 없으면 어느 대학에 어떤 방법으로 지원하나요?", "조건부입학이 되는 대학과 안 되는 대학을 구분해 주나요?"],
    status: "yes",
    answer: [
      "점수가 없어도 길이 6가지입니다. 수능 영어 등급, Versant(조지메이슨), Duolingo, TOEIC(유타대 695), SAT·ACT 영어, 그리고 조건부입학(스토니브룩 공인영어 면제, 조지메이슨 Patriot Plus, 유타 영어집중과정).",
      "FIT는 조건부입학이 없어 TOEFL 80·IELTS 6.5·Duolingo 105·PTE 53 중 하나가 꼭 필요하다는 것까지 대학별로 나눠 안내하고, 가장 쉬운 하나를 골라 접수까지 대행합니다.",
    ],
    links: [{ to: "/promo/english", label: "영어 점수 없이 지원하는 6가지 길" }],
  },
  {
    id: "essay",
    title: "에세이 첨삭 횟수와 담당자의 전문성",
    why: "'첨삭 포함'이라도 횟수가 정해져 있으면 마감 직전에 고칠 기회가 없을 수 있습니다. 또 대필은 적발 시 합격이 취소될 수 있어 반드시 확인해야 합니다.",
    ask: ["대학당 에세이 첨삭은 몇 번까지 해 주나요?", "누가 첨삭하나요? 영문 교정과 내용 코칭을 같은 사람이 하나요?", "에세이를 대신 써 주나요? (그렇다면 위험 신호입니다)"],
    status: "partial",
    answer: [
      `에세이·자기소개서 첨삭은 ${SERVICE_FACTS.essayRevisions}. 첨삭 횟수 때문에 추가 비용이 붙지 않습니다.`,
      "대필은 하지 않습니다. 주제 찾기·구성 설계·첨삭을 함께하고 글은 학생이 직접 씁니다. 영어가 서툴면 한국어로 이야기를 먼저 정리한 뒤 영어로 옮기는 과정을 단계별로 돕습니다.",
      "담당자 소개는 사이트에 따로 싣지 않았습니다. 상담에서 누가 첨삭을 맡는지 직접 확인하세요.",
    ],
    links: [{ to: "/promo/pricing", label: "포함 항목·대필 원칙" }],
  },
  {
    id: "scholarship",
    title: "장학금 신청 지도 여부",
    why: "IGC 장학금은 대부분 원서와 함께 심사합니다. 원서를 낸 뒤에는 신청할 수 없는 곳도 있어, 원서 단계에서 챙겨야 합니다.",
    ask: ["장학금 신청도 원서와 함께 준비해 주나요?", "대학별로 장학 심사 방식(에세이·시험·면접)을 알고 있나요?"],
    status: "yes",
    answer: [
      "장학금 신청 지도는 기본 비용에 포함됩니다. 원서 단계에서 대학별 장학 조건에 맞춰 함께 준비합니다.",
      "스토니브룩·FIT는 원서를 낼 때 에세이와 함께 신청해야 하고 제출 뒤에는 신청할 수 없습니다. 겐트대 Sciences Excellence는 별도 장학시험, 조지메이슨 성적우수 장학은 GPA·에세이·면접, 유타대 New Horizon은 에세이 2편으로 선발합니다.",
      "우선지원 마감이 장학금·기숙사에 유리한 대학이 많아, 마감 역산 일정도 함께 잡습니다.",
    ],
    links: [{ to: "/promo/blog/$slug", params: { slug: "igc-scholarships" }, label: "IGC 장학금 총정리" }],
  },
  {
    id: "cost-online",
    title: "전체 컨설팅 비용과 온라인 진행 가능 여부",
    why: "학교당 수속비만 공개하고 에세이·번역·합격 후 절차를 별도로 받는 곳이 있습니다. 총액과 진행 방식을 미리 확인해야 합니다.",
    ask: ["지원 대학 수에 따른 총액이 얼마인가요?", "에세이 첨삭·합격 후 절차가 포함인가요, 별도인가요?", "지방에 살아도 온라인으로 전 과정을 진행할 수 있나요?"],
    status: "yes",
    answer: [
      `비용은 ${SERVICE_FACTS.price}. 전략 컨설팅·에세이 첨삭·원서 작성과 접수·합격 후 절차까지 포함이고, 대학 전형료만 실비입니다.`,
      `${SERVICE_FACTS.online}.`,
    ],
    links: [{ to: "/promo/pricing", label: "비용·총액 계산" }],
  },
];

function Checklist() {
  return (
    <>
      <Seo
        title="IGC 컨설팅 업체 고를 때 꼭 확인할 6가지 — 합격 실적·첨삭 횟수·장학금·비용"
        description="인천글로벌캠퍼스 컨설팅 업체를 고를 때 확인할 6가지(합격 실적, 내신 3~6등급 사례, 영어 부족 전략, 에세이 첨삭 횟수, 장학금 지도, 총비용·온라인)와 업체에 물어볼 질문, T IGC의 답을 정리했습니다."
        path="/promo/checklist"
        jsonLd={[
          breadcrumbLd([{ name: "컨설팅 업체 선택 체크리스트", path: "/promo/checklist" }]),
          {
            "@type": "FAQPage",
            mainEntity: ITEMS.map((it) => ({
              "@type": "Question",
              name: `${it.title} — T IGC는 어떤가요?`,
              acceptedAnswer: { "@type": "Answer", text: it.answer.join(" ") },
            })),
          },
        ]}
      />
      <PageHeader
        badge="학부모 체크리스트"
        title="IGC 컨설팅 업체, 이 6가지는 꼭 확인하세요"
        desc="업체에 그대로 물어볼 질문과, 같은 질문에 대한 T IGC의 답을 함께 적었습니다. 아직 준비 중인 것은 준비 중이라고 썼습니다."
      />

      {/* 한눈에 */}
      <section className="container">
        <div className="overflow-x-auto rounded-2xl border">
          <table className="w-full min-w-[560px] text-sm">
            <thead className="bg-slate-50 text-left text-muted-foreground">
              <tr><th className="p-3">확인할 것</th><th className="p-3">T IGC</th></tr>
            </thead>
            <tbody>
              {ITEMS.map((it) => (
                <tr key={it.id} className="border-t align-top">
                  <td className="p-3 font-medium text-igc-navy">
                    <a href={`#${it.id}`} className="hover:text-igc-blue">{it.title}</a>
                  </td>
                  <td className="p-3">
                    <span className={"inline-flex items-center gap-1.5 font-semibold " + (it.status === "yes" ? "text-igc-blue" : "text-amber-700")}>
                      {it.status === "yes" ? <CheckCircle2 className="h-4 w-4" /> : <CircleDashed className="h-4 w-4" />}
                      {it.status === "yes" ? "공개" : "일부 공개 · 준비 중"}
                    </span>
                    <span className="mt-1 block text-foreground/75">{it.answer[0]}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 항목별 */}
      <section className="container mt-14 space-y-8">
        {ITEMS.map((it, i) => (
          <article key={it.id} id={it.id} className="scroll-mt-32 rounded-2xl border p-6 md:p-8">
            <p className="text-sm font-semibold text-igc-blue">확인 {i + 1}</p>
            <h2 className="mt-1 text-xl font-bold text-igc-navy md:text-2xl">{it.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{it.why}</p>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-5">
                <p className="flex items-center gap-1.5 text-sm font-semibold text-igc-navy"><HelpCircle className="h-4 w-4" /> 업체에 이렇게 물어보세요</p>
                <ul className="mt-2 space-y-1.5 text-sm text-foreground/80">
                  {it.ask.map((q) => <li key={q}>· {q}</li>)}
                </ul>
              </div>
              <div className={"rounded-xl p-5 " + (it.status === "yes" ? "border-2 border-igc-blue/30 bg-igc-blue/5" : "border-2 border-amber-200 bg-amber-50")}>
                <p className="text-sm font-semibold text-igc-navy">T IGC의 답</p>
                <div className="mt-2 space-y-2 text-sm text-foreground/85">
                  {it.answer.map((a) => <p key={a}>{a}</p>)}
                </div>
                {it.links && (
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
                    {it.links.map((l) => (
                      <Link key={l.label} to={l.to} params={l.params} className="inline-flex items-center gap-1 text-sm font-semibold text-igc-blue hover:gap-2">
                        {l.label} <ArrowRight className="h-4 w-4" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="container mt-12">
        <div className="flex flex-col items-center gap-3 rounded-2xl bg-slate-50 p-8 text-center">
          <p className="font-bold text-igc-navy">이 6가지를 상담에서 직접 물어보세요</p>
          <p className="text-sm text-muted-foreground">무료 상담은 전화·카톡으로 전국 어디서나 받을 수 있습니다.</p>
          <ConsultButton summary="컨설팅 업체 체크리스트를 보고 상담 신청" className="rounded-lg bg-igc-blue px-6 py-3 font-semibold text-white hover:bg-igc-navy">
            무료 상담 신청
          </ConsultButton>
        </div>
      </section>

      <ConsultCTA context="6가지, 상담에서 직접 확인하세요" />
    </>
  );
}
