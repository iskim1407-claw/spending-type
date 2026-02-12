export interface SpendingType {
  code: string;
  name: string;
  emoji: string;
  title: string;
  description: string;
  strengths: string[];
  weaknesses: string[];
  tip: string;
  color: string;
  bgGradient: string;
  celebrity: string;
}

// 4 dimensions: F/S, E/R, I/P, O/Self → 16 types
export const spendingTypes: Record<string, SpendingType> = {
  FEIO: {
    code: "FEIO",
    name: "플렉스 요정",
    emoji: "🧚",
    title: "감성 플렉서",
    description: "기분 좋으면 지갑이 열리고, 주변 사람에게 아낌없이 쓰는 타입. 인생은 한 번뿐이라는 마인드!",
    strengths: ["풍부한 경험", "넓은 인맥", "높은 삶의 만족도"],
    weaknesses: ["저축 부족", "충동 소비", "카드값 폭탄"],
    tip: "월급의 20%만 자동이체 걸어두면, 나머지로 맘껏 쓸 수 있어요!",
    color: "#FF6B9D",
    bgGradient: "from-pink-400 to-rose-500",
    celebrity: "전현무",
  },
  FEIS: {
    code: "FEIS",
    name: "자기애 쇼퍼",
    emoji: "👑",
    title: "나를 위한 플렉서",
    description: "나에게 투자하는 건 아깝지 않다! 좋은 것을 좋은 가격에 경험하는 타입.",
    strengths: ["자기관리 철저", "트렌드 민감", "높은 자존감"],
    weaknesses: ["이기적으로 보일 수 있음", "과소비 경향"],
    tip: "가끔은 소중한 사람에게도 써보세요. 관계도 투자입니다! 💕",
    color: "#8B5CF6",
    bgGradient: "from-violet-400 to-purple-500",
    celebrity: "제니",
  },
  FEPO: {
    code: "FEPO",
    name: "인싸 큐레이터",
    emoji: "🎪",
    title: "계획적 인싸 소비러",
    description: "사람들과의 경험에 돈을 쓰되, 나름의 기준이 있는 현명한 타입.",
    strengths: ["계획적 소비", "좋은 인간관계", "경험 중시"],
    weaknesses: ["사교비 과다", "거절 어려움"],
    tip: "월 사교비 예산을 정해두면 죄책감 없이 즐길 수 있어요!",
    color: "#F59E0B",
    bgGradient: "from-amber-400 to-orange-500",
    celebrity: "유재석",
  },
  FEPS: {
    code: "FEPS",
    name: "럭셔리 전략가",
    emoji: "💎",
    title: "계획적 자기 투자러",
    description: "비싼 거 사되 계획적으로! 원하는 건 반드시 손에 넣는 전략가 타입.",
    strengths: ["목표 지향적", "높은 안목", "전략적 소비"],
    weaknesses: ["물욕이 강함", "기다리다 지침"],
    tip: "위시리스트를 만들고 우선순위를 매겨보세요. 진짜 원하는 것만 남아요!",
    color: "#EC4899",
    bgGradient: "from-pink-500 to-fuchsia-500",
    celebrity: "GD",
  },
  FRIO: {
    code: "FRIO",
    name: "합리적 큰손",
    emoji: "🎯",
    title: "데이터 기반 플렉서",
    description: "쓸 때 확 쓰지만 비교분석은 철저! 가성비와 가심비를 동시에 잡는 타입.",
    strengths: ["정보력 뛰어남", "만족도 높은 소비", "후회 적음"],
    weaknesses: ["비교하느라 시간 소비", "결정 장애"],
    tip: "때로는 직감을 믿어보세요. 분석 마비(Analysis Paralysis)를 조심!",
    color: "#3B82F6",
    bgGradient: "from-blue-400 to-indigo-500",
    celebrity: "홍진경",
  },
  FRIS: {
    code: "FRIS",
    name: "스마트 소비러",
    emoji: "🧠",
    title: "똑똑한 자기 투자러",
    description: "나를 위해 쓰되, 가격 대비 가치를 따지는 합리적 소비 고수.",
    strengths: ["리서치 능력", "높은 소비 효율", "후회 없는 소비"],
    weaknesses: ["결정이 느림", "남들에겐 짠돌이로 보임"],
    tip: "가끔은 비교 없이 감성 소비도 해보세요. 인생이 더 즐거워져요! ✨",
    color: "#6366F1",
    bgGradient: "from-indigo-400 to-blue-500",
    celebrity: "김연경",
  },
  FRPO: {
    code: "FRPO",
    name: "예산 마스터",
    emoji: "📊",
    title: "계획적 나눔 소비러",
    description: "예산 안에서 최선을 다하는 타입. 주변 사람들까지 챙기는 따뜻한 합리주의자.",
    strengths: ["재정 건전", "신뢰받는 성격", "균형 잡힌 소비"],
    weaknesses: ["융통성 부족", "갑자기 생긴 이벤트에 약함"],
    tip: "예비비 항목을 추가하세요. 예상 못한 즐거움을 위한 여유!",
    color: "#10B981",
    bgGradient: "from-emerald-400 to-teal-500",
    celebrity: "안정환",
  },
  FRPS: {
    code: "FRPS",
    name: "효율 극대화러",
    emoji: "⚡",
    title: "가성비 끝판왕",
    description: "1원도 허투루 쓰지 않는 최적화 마스터. 쿠폰, 적립, 캐시백의 달인!",
    strengths: ["저축왕", "재테크 고수", "절약 노하우"],
    weaknesses: ["지나친 절약", "삶의 질 저하 위험"],
    tip: "가끔은 자신에게 보상을 주세요. 아끼는 것도 좋지만 즐기는 것도 중요해요!",
    color: "#14B8A6",
    bgGradient: "from-teal-400 to-cyan-500",
    celebrity: "김생민",
  },
  SEIO: {
    code: "SEIO",
    name: "마음 부자",
    emoji: "💗",
    title: "감성 나눔 절약러",
    description: "자신에겐 아끼지만 주변 사람에겐 아낌없이! 마음이 따뜻한 절약가.",
    strengths: ["좋은 인간관계", "감사하는 마음", "소소한 행복 추구"],
    weaknesses: ["자기 자신에겐 너무 인색", "사람에게 이용당할 수 있음"],
    tip: "나에게도 가끔 선물을 주세요. 나도 소중한 사람이에요! 🎁",
    color: "#F472B6",
    bgGradient: "from-pink-300 to-rose-400",
    celebrity: "이영자",
  },
  SEIS: {
    code: "SEIS",
    name: "미니멀리스트",
    emoji: "🌿",
    title: "감성 미니멀 절약러",
    description: "적게 소유하되 좋은 것만! 질적 삶을 추구하는 미니멀 라이프 실천가.",
    strengths: ["깔끔한 삶", "정신적 여유", "본질에 집중"],
    weaknesses: ["새로운 경험 부족", "주변에 무관심해 보임"],
    tip: "미니멀은 좋지만, 새로운 경험은 미니멀할 수 없어요! 도전해보세요!",
    color: "#84CC16",
    bgGradient: "from-lime-400 to-green-500",
    celebrity: "혜리",
  },
  SEPO: {
    code: "SEPO",
    name: "알뜰 살림꾼",
    emoji: "🏠",
    title: "계획적 나눔 절약러",
    description: "예산 내에서 주변까지 챙기는 살림의 달인. 가정의 재정 수호자!",
    strengths: ["안정적 재정", "가족/친구 신뢰", "장기적 사고"],
    weaknesses: ["지나친 걱정", "즐거움 유보"],
    tip: "내일의 안정도 중요하지만, 오늘의 행복도 놓치지 마세요!",
    color: "#22C55E",
    bgGradient: "from-green-400 to-emerald-500",
    celebrity: "송혜교",
  },
  SEPS: {
    code: "SEPS",
    name: "저축 마신",
    emoji: "🐷",
    title: "계획적 자기 절약러",
    description: "통장 잔고가 곧 행복! 꾸준한 저축으로 미래를 준비하는 견실한 타입.",
    strengths: ["높은 저축률", "미래 대비", "자기 통제력"],
    weaknesses: ["현재 즐거움 부족", "인색해 보일 수 있음"],
    tip: "저축은 훌륭하지만, 경험에 투자하는 것도 자산이에요!",
    color: "#059669",
    bgGradient: "from-emerald-500 to-green-600",
    celebrity: "이효리",
  },
  SRIO: {
    code: "SRIO",
    name: "현명한 조력자",
    emoji: "🦉",
    title: "합리적 나눔 절약러",
    description: "아끼되 주변은 챙기는 현명한 소비자. 가격 비교 후 사람들에게 정보를 나누는 타입.",
    strengths: ["정보 공유", "합리적 판단", "신뢰받는 조언자"],
    weaknesses: ["남 챙기느라 본인 후순위", "잔소리꾼 이미지"],
    tip: "정보 나눔은 좋지만, 가끔은 본인도 호사를 누려보세요!",
    color: "#0EA5E9",
    bgGradient: "from-sky-400 to-blue-500",
    celebrity: "백종원",
  },
  SRIS: {
    code: "SRIS",
    name: "극한 절약러",
    emoji: "🔒",
    title: "합리적 자기 절약 마스터",
    description: "1원 단위까지 계산하는 절약의 끝판왕. 통장 잔고 = 자존감인 타입.",
    strengths: ["재정 안정", "높은 자기 통제", "목표 달성력"],
    weaknesses: ["삶의 질 저하", "인간관계 소홀"],
    tip: "돈은 쓰라고 있는 거예요! 한 달에 한 번, 자신에게 데이트를 선물하세요 💕",
    color: "#64748B",
    bgGradient: "from-slate-400 to-gray-500",
    celebrity: "김종국",
  },
  SRPO: {
    code: "SRPO",
    name: "재정 컨설턴트",
    emoji: "📋",
    title: "계획적 합리 나눔러",
    description: "본인도 철저하고 주변도 이끄는 재정 리더. 가계부의 신, 엑셀의 달인!",
    strengths: ["체계적 관리", "리더십", "장기 비전"],
    weaknesses: ["지나친 통제", "유연성 부족"],
    tip: "계획대로 안 되는 것도 인생의 재미! 가끔은 즉흥 소비를 즐겨보세요!",
    color: "#2563EB",
    bgGradient: "from-blue-500 to-indigo-600",
    celebrity: "유퀴즈 조세호",
  },
  SRPS: {
    code: "SRPS",
    name: "부자의 씨앗",
    emoji: "🌱",
    title: "완벽한 재테크러",
    description: "모든 소비가 계획적이고 합리적. 복리의 마법을 믿는 미래의 부자!",
    strengths: ["자산 증식", "재테크 고수", "강한 자기 통제"],
    weaknesses: ["현재를 즐기지 못함", "주변에 무심"],
    tip: "부자가 되는 것도 좋지만, 부자가 되기까지의 여정도 즐기세요! 🎉",
    color: "#16A34A",
    bgGradient: "from-green-500 to-emerald-600",
    celebrity: "워렌 버핏",
  },
};

export function calculateType(scores: Record<string, number>): SpendingType {
  const F = scores.F || 0;
  const S = scores.S || 0;
  const E = scores.E || 0;
  const R = scores.R || 0;
  const I = scores.I || 0;
  const P = scores.P || 0;
  const O = scores.O || 0;
  const SE = scores.SE || 0; // self

  const d1 = F >= S ? "F" : "S";
  const d2 = E >= R ? "E" : "R";
  const d3 = I >= P ? "I" : "P";
  const d4 = O >= SE ? "O" : "S";

  const code = d1 + d2 + d3 + d4;
  return spendingTypes[code] || spendingTypes.FRPS; // fallback
}
