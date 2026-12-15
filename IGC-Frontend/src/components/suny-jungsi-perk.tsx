import { ArrowRight, ArrowUpRight, BadgeCheck, Compass, Ticket } from "lucide-react";
import { ConsultButton } from "@/components/layout";
import { DEADLINES } from "@/data/igc";
import { SERVICE_FACTS, SUNY_JUNGSI_PERK as P } from "@/data/programs";
import { useNow } from "@/lib/now";

// 뉴욕주립대(스토니브룩·FIT) 컨설팅 고객에게 T정시 이용권 무료 + 정시 가이드 — 근거·수정 위치는 programs.ts SUNY_JUNGSI_PERK 주석.
// 정시 원서접수 마감(P.until) 이 지나면 숨는다. useNow 는 첫 렌더에 프리렌더 시각을 쓰므로 hydration 불일치가 없다.

const PERK_END = Date.parse(`${P.until}T23:59:59+09:00`);

function monthDay(iso: string) {
  const [, m, d] = iso.split("-").map(Number);
  return `${m}월 ${d}일`;
}

export function SunyJungsiPerk({ id, level = 3, className = "" }: { id?: string; level?: 2 | 3; className?: string }) {
  const now = useNow();
  if (now > PERK_END) return null;

  const sbuFinal = DEADLINES.find((d) => d.uni === "sbu" && d.stage.startsWith("최종"));
  const Heading = level === 2 ? "h2" : "h3";

  const items = [
    {
      icon: <Ticket className="h-5 w-5" />,
      title: "T정시 이용권 무료",
      desc: `${P.passName}(${P.passPrice})을 무료로 드립니다. 대학별 환산점수, 예상 컷, 가·나·다군 조합을 직접 확인할 수 있습니다.`,
    },
    {
      icon: <Compass className="h-5 w-5" />,
      title: "정시 원서까지 가이드",
      desc: "수능 성적과 뉴욕주립대 합격 가능성을 함께 놓고, 정시 3장을 어디에 쓸지 같은 팀이 짜 드립니다.",
    },
    {
      icon: <BadgeCheck className="h-5 w-5" />,
      title: "추가 비용 없음",
      desc: `뉴욕주립대 컨설팅 비용(${SERVICE_FACTS.price})만 내면 됩니다. 이용권과 정시 가이드는 따로 받지 않습니다.`,
    },
  ];

  return (
    <div id={id} className={`scroll-mt-28 rounded-2xl border-2 border-igc-blue bg-igc-blue/5 p-6 md:p-8 ${className}`}>
      <p className="text-xs font-semibold text-igc-blue">뉴욕주립대 컨설팅 혜택 · 스토니브룩 · FIT</p>
      <Heading className="mt-1 text-xl font-bold text-igc-navy md:text-2xl">뉴욕주립대 컨설팅을 받으면 T정시 이용권을 무료로 드립니다</Heading>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-foreground/80">
        한국뉴욕주립대 원서 기간은 국내 정시와 겹칩니다.{" "}
        {sbuFinal && (
          <>
            스토니브룩 봄학기 최종 마감({monthDay(sbuFinal.date)})은 정시 원서접수({P.applyWindow}) 바로 뒤이고, 정시 합격 발표(~{P.resultBy})보다 빠릅니다.{" "}
          </>
        )}
        FIT 가을학기 원서도 정시와 같은 겨울에 준비합니다. 그래서 뉴욕주립대 컨설팅을 받는 학생에게는 <b className="text-igc-navy">T정시 이용권을 무료로 드리고, 정시 원서까지 같은 팀이 함께</b> 봐 드립니다.
      </p>

      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {items.map((it) => (
          <div key={it.title} className="rounded-xl border bg-white p-4">
            <div className="flex items-center gap-2 text-igc-blue">
              {it.icon}
              <p className="font-bold text-igc-navy">{it.title}</p>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{it.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <ConsultButton
          summary="[T IGC] 뉴욕주립대(스토니브룩·FIT) 컨설팅 + T정시 이용권 무료·정시 가이드 상담"
          className="inline-flex items-center gap-1 rounded-lg bg-igc-blue px-5 py-2.5 text-sm font-semibold text-white hover:bg-igc-navy"
        >
          뉴욕주립대 + 정시 함께 상담 <ArrowRight className="h-4 w-4" />
        </ConsultButton>
        <a
          href={P.url}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-1 rounded-lg border bg-white px-5 py-2.5 text-sm font-semibold text-igc-navy hover:border-igc-blue"
        >
          T정시 살펴보기 (tjungsi.kr) <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        ※ {P.season} 기준입니다. T정시 이용권은 정시 원서접수 마감({P.until})까지 쓸 수 있습니다. 정시 일정은 대교협 2027학년도 대입 일정 기준입니다.
      </p>
    </div>
  );
}
