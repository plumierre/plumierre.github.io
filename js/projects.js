// 프로젝트 공통 정보
// 이미지나 발표 자료 링크를 수정할 때는 해당 프로젝트 항목을 찾아 수정하세요.
// 프로젝트 목록 및 상세 페이지는 이 파일의 이미지 경로와 산출물 링크를 불러옵니다.
const PROJECTS = [
  {
    id: "amazon",
    icon: "assets/icons/amazon.svg",
    title: "Amazon 매출 증진",
    shortTitle: "Amazon",
    description: "데이터 기반 비즈니스 전략 수립",
    image: "assets/images/amazon/cover.png",
    imageAlt: "Amazon 매출 대시보드 두 종류",
    detailPage: "projects/amazon.html",
    period: "2024.09 · 2주 · 4인",
    result: "대시보드 2종 · 전략 3개",
    award: "스파르타 최우수 프로젝트 선정",
    dashboardUrl: "https://public.tableau.com/views/AmazonDashboard_17270976969460/PerformanceTracker_?:language=ko-KR&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link",
    presentationUrl: "https://drive.google.com/file/d/137l_ztoVB9s-Ttxwg1QN9otBGTRvu6ZO/view?usp=drive_link"
  },
  {
    id: "fireworks",
    icon: "assets/icons/fireworks.svg",
    title: "서울세계불꽃축제 명당 정보",
    shortTitle: "불꽃축제",
    description: "사용자 맞춤형 관람 장소 탐색 서비스",
    image: "assets/images/fireworks/불꽃축제 앱 시연 메인.png",
    imageAlt: "서울세계불꽃축제 명당 정보 서비스",
    detailPage: "projects/fireworks.html",
    period: "2024.10–11 · 5주 · 4인",
    result: "명당 후보 938개 · 66개 행정동",
    award: "2024 빅콘테스트 데이터분석분야 대상",
    presentationUrl: "https://drive.google.com/file/d/13eM6k1akxs6mk-U375jCH2lYQB9gsmaw/view?usp=drive_link"
  },
  {
    id: "certificate",
    icon: "assets/icons/certificate.svg",
    title: "민들레마음 마음증서",
    shortTitle: "마음증서",
    description: "구매를 후원 경험으로 연결하는 기능 기획",
    image: "assets/images/certificate/마음증서 중간보고.png",
    imageAlt: "민들레마음 마음증서 3단계 디자인",
    detailPage: "projects/certificate.html",
    period: "2024.11–12 · 2주 · 4인",
    result: "3단계 등급 · 증서 발송 프로세스",
    presentationUrl: "https://drive.google.com/file/d/1NeKokoOp2A0jRJ9pM-UBV-EHc6sTAqNX/view?usp=drive_link"
  },
  {
    id: "chatbot",
    icon: "assets/icons/chatbot.svg",
    title: "민들레마음 채널 일원화",
    shortTitle: "채널 일원화",
    description: "고객 문의 접점 및 운영 프로세스 개선",
    image: "assets/images/chatbot/채널일원화.png",
    imageAlt: "민들레마음 카카오 챗봇 화면",
    detailPage: "projects/chatbot.html",
    period: "2024.11–12 · 4주 · 4인",
    result: "세부 문의 메뉴 10개 · 탐색 1단계 감소",
    // 채널 일원화 발표 자료 링크: 아래 URL을 새 Google Drive 링크로 교체
    presentationUrl: "https://canva.link/sfz2qswskqanczk"
  }
];
