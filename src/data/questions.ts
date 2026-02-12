export interface Question {
  id: number;
  text: string;
  options: { text: string; scores: Record<string, number> }[];
}

// Dimensions: F(flex) vs S(save), E(emotional) vs R(rational), P(plan) vs I(impulse), S(self) vs O(others)
export const questions: Question[] = [
  {
    id: 1,
    text: "월급이 들어왔다! 첫 번째로 하는 일은?",
    options: [
      { text: "위시리스트 쇼핑 🛍️", scores: { F: 2, I: 1 } },
      { text: "저축 계좌로 자동이체 확인 💰", scores: { S: 2, P: 1 } },
      { text: "이번 달 예산 짜기 📊", scores: { R: 1, P: 2 } },
      { text: "친구한테 밥 사주기 🍽️", scores: { F: 1, O: 2 } },
    ],
  },
  {
    id: 2,
    text: "카페에서 음료를 고를 때?",
    options: [
      { text: "늘 먹던 아아 (가성비) ☕", scores: { S: 2, R: 1 } },
      { text: "신메뉴는 무조건 도전! 🧋", scores: { F: 1, I: 2 } },
      { text: "가격 대비 양 비교 후 결정 🤔", scores: { R: 2, P: 1 } },
      { text: "친구가 맛있다는 거 따라감 👥", scores: { E: 1, O: 2 } },
    ],
  },
  {
    id: 3,
    text: "세일 기간에 50% 할인 상품 발견!",
    options: [
      { text: "지금 안 사면 손해! 바로 구매 🏃", scores: { F: 2, I: 2 } },
      { text: "필요한 건지 3일 고민 후 결정 ⏳", scores: { S: 1, R: 2 } },
      { text: "원래 가격이 뻥튀기된 건 아닌지 확인 🔍", scores: { R: 2, S: 1 } },
      { text: "친구한테 카톡으로 세일 정보 공유 📱", scores: { O: 2, E: 1 } },
    ],
  },
  {
    id: 4,
    text: "여행 계획을 세울 때 나는?",
    options: [
      { text: "비행기표부터 일단 끊고 본다 ✈️", scores: { F: 1, I: 2 } },
      { text: "엑셀로 예산표 먼저 만든다 📋", scores: { P: 2, R: 2 } },
      { text: "가성비 숙소 비교 최소 2시간 🏨", scores: { S: 1, R: 2 } },
      { text: "친구들이랑 같이 가면 더 좋지! 👫", scores: { O: 2, F: 1 } },
    ],
  },
  {
    id: 5,
    text: "스트레스받을 때 나의 해소법은?",
    options: [
      { text: "플렉스! 좋은 거 하나 지른다 💎", scores: { F: 2, E: 2 } },
      { text: "집에서 넷플릭스 (무료가 최고) 🎬", scores: { S: 2, R: 1 } },
      { text: "맛집 탐방 (인스타 핫플) 🍜", scores: { F: 1, E: 1, I: 1 } },
      { text: "친구 만나서 수다 떨기 💬", scores: { O: 2, E: 1 } },
    ],
  },
  {
    id: 6,
    text: "친구 생일 선물 예산은?",
    options: [
      { text: "5만원 이상 (좋은 걸 줘야지) 🎁", scores: { F: 2, O: 2 } },
      { text: "3만원 내외 (마음이 중요하니까) 💝", scores: { R: 1, O: 1 } },
      { text: "1만원대 (센스 있는 소품) 🎀", scores: { S: 2, R: 1 } },
      { text: "직접 만든 선물 (돈보다 정성) ✋", scores: { S: 1, E: 2 } },
    ],
  },
  {
    id: 7,
    text: "새 핸드폰이 나왔다!",
    options: [
      { text: "출시일에 바로 사전예약 📱", scores: { F: 2, I: 2 } },
      { text: "리뷰 다 보고 3개월 뒤에 구매 🔎", scores: { R: 2, P: 1 } },
      { text: "지금 폰 멀쩡한데 왜 바꿔? 🤷", scores: { S: 2, R: 1 } },
      { text: "가족 거까지 같이 바꿀까? 👨‍👩‍👧", scores: { F: 1, O: 2 } },
    ],
  },
  {
    id: 8,
    text: "편의점에서 1+1 행사 중!",
    options: [
      { text: "필요 없어도 일단 득템 🎯", scores: { F: 1, I: 2 } },
      { text: "원래 살 거면 이때 사둔다 📦", scores: { R: 2, P: 1 } },
      { text: "계산기 두드려서 단가 비교 🧮", scores: { S: 1, R: 2 } },
      { text: "하나는 내 거, 하나는 친구 줌 🤝", scores: { O: 2, F: 1 } },
    ],
  },
  {
    id: 9,
    text: "투자에 대한 내 생각은?",
    options: [
      { text: "코인/주식, 수익률이 곧 정의 📈", scores: { F: 2, I: 1 } },
      { text: "적금이 최고, 안전 제일 🏦", scores: { S: 2, P: 1 } },
      { text: "ETF/펀드로 분산투자 ⚖️", scores: { R: 2, P: 2 } },
      { text: "돈보다 자기계발에 투자 📚", scores: { E: 2, SE: 1 } },
    ],
  },
  {
    id: 10,
    text: "배달 앱을 열었을 때?",
    options: [
      { text: "먹고 싶은 거 바로 주문 🍕", scores: { F: 1, I: 2, E: 1 } },
      { text: "쿠폰/할인 먼저 확인 🎫", scores: { S: 2, R: 1 } },
      { text: "배달비 아까워서 직접 픽업 🚶", scores: { S: 2, R: 1 } },
      { text: "같이 시켜서 배달비 나누기 👥", scores: { O: 2, R: 1 } },
    ],
  },
  {
    id: 11,
    text: "갑자기 10만원이 생겼다면?",
    options: [
      { text: "바로 쇼핑! 이런 날이 어디있어 🛒", scores: { F: 2, I: 2 } },
      { text: "저축 계좌에 넣기 🐷", scores: { S: 2, P: 1 } },
      { text: "필요한 거 리스트 만들고 우선순위 📝", scores: { R: 2, P: 2 } },
      { text: "가족/친구한테 맛있는 거 사주기 🍰", scores: { O: 2, F: 1 } },
    ],
  },
  {
    id: 12,
    text: "나의 통장 잔고 확인 빈도는?",
    options: [
      { text: "거의 안 봄 (보면 우울해짐) 🙈", scores: { F: 2, I: 1, E: 1 } },
      { text: "매일 확인 (습관) 📊", scores: { S: 1, P: 2, R: 1 } },
      { text: "월말에 한 번 정산 📅", scores: { R: 1, P: 1 } },
      { text: "카드값 나가기 전에만 확인 😅", scores: { I: 1, E: 1 } },
    ],
  },
];
