// T스쿨 공용 "거북이 안내 데스크"를 여는 도우미.
// 창 자체(디자인·대화·번호 받기·문자 알림)는 허브가 관리한다 — Hub-Frontend/public/consult-widget.js.
// 이 앱은 index.html 에서 https://www.tskool.kr/consult-widget.js (data-app="tigc") 를 불러오기만 한다.
// 전화 요청 번호는 허브 한 곳(hub_consult_request)에 모인다. 이 앱에서 따로 번호를 받는 폼을 만들지 말 것.

type TskoolConsultApi = {
  open: () => unknown;
  openTour: () => unknown;
  openExpert: (opts?: { summary?: string }) => unknown;
  close: () => void;
  app: string;
};

declare global {
  interface Window {
    TskoolConsult?: TskoolConsultApi;
  }
}

/**
 * "전문가에게 전화 받기" 칸을 연다. summary 는 허브 접수 내역·원장님 문자에 같이 실린다(진단 결과·관심 대학 등).
 * 창이 아직 없으면(광고 차단·불러오기 전) 아무것도 하지 않고 false — 호출한 쪽이 전화·카톡 등으로 대신 안내한다.
 */
export function openConsultExpert(summary?: string): boolean {
  if (typeof window === "undefined" || !window.TskoolConsult) return false;
  window.TskoolConsult.openExpert(summary ? { summary } : undefined);
  return true;
}
