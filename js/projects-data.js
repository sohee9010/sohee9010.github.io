// 프로젝트 내용. 첫 화면 카드(script.js)와 프로젝트 페이지(js/project-page.js)가 함께 쓴다.
// headline: 무엇을 고쳤는지 한 줄 / before·after·how: 카드의 전후 비교와 쓴 기술 / cases: 프로젝트 페이지의 문제 해결 과정
// sub: true면 첫 화면에서 작은 카드로 보인다. 배열 순서가 곧 보이는 순서다.
const projectData = [
  {
    id: "etage",
    title: "ÉTAGE — 백화점 온라인 쇼핑몰",
    role: "혼자 고도화",
    headline: "팀 쇼핑몰을 혼자 다시 열어 화면부터 결제까지 고쳤습니다",
    before: "로그인하면 상품 옵션을 골라도 바로 풀림",
    after: "옵션 선택이 유지되고, 옵션 조회도 21회에서 2회로 감소",
    how: "렌더마다 새로 만들어지던 함수를 useCallback으로 고정해 무한 재조회를 끊었습니다.",
    oneLiner: "여러 브랜드가 입점한 쇼핑몰과 본사·입점사 관리자 시스템",
    period: "팀 2025.08 (2주) · 개인 2026.11 ~",
    team: "4인 팀 팀장 → 혼자 고도화",
    image: "images/project_2-thumb.png",
    metrics: [
      {
        value: "20건",
        label: "해결한 주문·결제·권한 등의 문제"
      },
      {
        value: "21회 → 2회",
        label: "상품 상세 진입 시 옵션 조회"
      },
      {
        value: "0.314 → 0",
        label: "카테고리 화면 밀림 (CLS)"
      },
      {
        value: "10건 → 1건",
        label: "재고 1개에 성공하는 동시 주문"
      }
    ],
    myRole: [
      "<strong>개인 고도화 (2026.11 ~, 혼자):</strong> DB 복원, 결함 수정, 결제·재고·권한 재설계, 배포 자동화, AI 추천",
      "<strong>팀 프로젝트 (2025.08, 4인 팀장):</strong> 일정·역할 분담, UI 컴포넌트와 사용자 화면. 당시 결제·관리자·DB는 팀원이 담당"
    ],
    cases: [
      {
        title: "로그인하면 고른 옵션이 바로 풀리던 문제",
        problem: "로그인하고 상품 상세에 들어가면 옵션을 눌러도 바로 풀렸습니다. 진입 1.5초 동안 옵션을 21회나 다시 조회하고 있었습니다.",
        action: "'최근 본 상품' 기록 함수가 렌더마다 새로 만들어져, 기록과 재조회가 끝없이 반복되는 것이 원인이었습니다. useCallback으로 로그인 사용자가 바뀔 때만 새로 만들게 했습니다.",
        result: "옵션 조회가 2회로 줄고, 고른 옵션이 그대로 유지됩니다."
      },
      {
        title: "카테고리에 들어가면 화면이 밀리던 문제",
        problem: "로딩 화면이 상품 목록으로 바뀔 때 내용이 크게 움직였습니다. 화면 밀림 지표(CLS)가 0.314였습니다.",
        action: "처음에는 스크롤바 때문이라고 봤지만, 고쳐도 수치가 그대로여서 되돌렸습니다. 요소의 이동 좌표를 추적해 로딩 화면과 목록의 틀이 다른 것이 원인임을 찾고, 목록과 같은 비율의 뼈대 화면으로 바꿨습니다.",
        result: "CLS가 0.314에서 0이 됐습니다. (로컬, Lighthouse 모바일 3회 측정)"
      },
      {
        title: "489,000원 상품을 100원에 주문할 수 있던 문제",
        problem: "주문 금액을 브라우저가 보낸 값 그대로 저장하고 있어, 금액을 바꿔 보내면 그대로 주문이 됐습니다.",
        action: "브라우저가 보낸 금액을 믿지 않고, 서버가 DB의 상품 가격으로 다시 계산하게 바꿨습니다.",
        result: "금액을 조작해도 실제 가격으로만 주문됩니다.",
        image: "images/etage-product.jpg"
      },
      {
        title: "재고 1개에 주문 10건이 모두 성공하던 문제",
        problem: "동시에 들어온 주문이 같은 재고를 보고 각자 차감해, 재고보다 많이 팔렸습니다.",
        action: "재고가 주문 수량 이상일 때만 차감되는 조건부 UPDATE를 쓰고, 주문 생성·재고 차감·쿠폰 사용을 DB 함수 하나로 묶었습니다. 하나라도 실패하면 전부 되돌립니다.",
        result: "동시 주문 10건 중 1건만 성공하고, 9건은 재고 부족으로 거절됩니다."
      },
      {
        title: "가짜 결제 키로 '결제완료' 주문이 생기던 문제",
        problem: "결제가 실제로 됐는지 확인하지 않고 주문을 결제완료로 바꾸고 있었습니다.",
        action: "서버가 주문자와 금액을 대조한 뒤 토스 승인 API를 호출하도록 바꿨습니다. 승인 후 기록에 실패하면 결제를 자동으로 취소합니다.",
        result: "토스가 승인한 결제만 결제완료가 됩니다."
      },
      {
        title: "고객이 스스로 관리자가 될 수 있던 문제",
        problem: "역할 정보가 고객이 고칠 수 있는 곳에 있어, 자기 정보를 수정하면 본사 관리자 권한을 얻을 수 있었습니다.",
        action: "역할을 별도 테이블로 옮기고, 고객·입점사·본사가 볼 수 있는 데이터를 행 단위 보안(RLS)으로 나눴습니다.",
        result: "고객은 자기 정보만, 입점사는 자기 브랜드만 볼 수 있습니다.",
        image: "images/etage-merchant-orders.jpg",
        caption: "입점사 화면. 자기 브랜드가 들어간 주문만 보입니다."
      },
      {
        title: "AI 추천: '울 슬랙스'를 찾는데 스커트가 나오던 문제",
        note: "로컬 검증 완료 · 배포 전",
        problem: "문장에서 가격·핏·상황은 읽으면서 옷 종류는 읽지 않아, 다른 종류의 옷이 섞였습니다.",
        action: "옷 종류를 필수 조건으로 추가하고, 수정 전에 정해 둔 새 테스트 12개로 전후를 비교했습니다.",
        result: "조건 일치율이 81%에서 100%로 올랐습니다. (가상 상품 데이터 기준)"
      }
    ],
    features: [
      "고객: 상품 검색, 색상·사이즈 옵션, 쿠폰, 토스페이먼츠 결제(테스트 모드), 취소·반품 신청",
      "입점사: 상품 등록, 자기 브랜드 주문의 발송·배송 처리, 문의 답변",
      "본사: 상품 검수, 입점 승인, 환불 처리, 매출 대시보드"
    ],
    notice: "테스트 계정: 일반 고객 customer@etage.test · GOLD 고객 vip@etage.test / 비밀번호 etage1234! (결제는 실제로 청구되지 않습니다)",
    techStack: [
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Tailwind CSS",
      "Toss Payments",
      "GitHub Actions"
    ],
    links: [
      {
        label: "라이브 데모",
        url: "https://sohee9010.github.io/shopping-mall-website/"
      },
      {
        label: "GitHub",
        url: "https://github.com/sohee9010/shopping-mall-website"
      }
    ],
    images: [
      "images/etage-home.jpg",
      "images/etage-category.jpg",
      "images/etage-product.jpg",
      "images/etage-mypage.jpg",
      "images/etage-merchant.jpg",
      "images/etage-merchant-orders.jpg",
      "images/etage-hq.jpg"
    ]
  },
  {
    id: "soroksorok",
    title: "소록소록 — 우리말 감정 일기",
    role: "기획, Claude와 함께 개발",
    headline: "일기 속 감정 표현을 더 꼭 맞는 우리말로 바꿔 줍니다",
    before: "'짜증 났다', '짜증 나서'처럼 형태가 바뀌면 찾지 못함",
    after: "형태가 바뀌어도 찾아 문장에 맞게 교체",
    how: "형태소 분석기 없이 한글 음절을 분해·조합해 어미 16종과 불규칙 활용을 규칙으로 구현했습니다.",
    oneLiner: "뭉뚱그린 감정 표현을 더 꼭 맞는 우리말로 바꿔 적는 일기",
    period: "2026.12",
    team: "개인 · 기획은 직접, 개발은 Claude와 함께",
    image: "images/soroksorok-cover.jpg",
    metrics: [
      {
        value: "2곳",
        label: "토스 미니앱 · 웹 출시"
      },
      {
        value: "152개",
        label: "뜻과 예문을 담은 낱말"
      }
    ],
    myRole: [
      "문제 정의와 서비스 기획은 직접 했습니다.",
      "개발은 Claude와 함께했습니다."
    ],
    cases: [
      {
        title: "낱말을 바꾸면 문장이 어색해지는 문제",
        problem: "'짜증 나다'만 찾으면 '짜증 났다', '짜증 나서'를 놓치고, 낱말만 갈아 끼우면 어미가 맞지 않습니다.",
        action: "형태소 분석기 없이 한글 음절을 초성·중성·종성으로 분해해, 어미 16종과 ㅂ·ㅎ 불규칙 같은 활용을 규칙으로 만들었습니다. 찾은 어미를 기억했다가 새 낱말에도 같은 어미를 붙입니다.",
        result: "'약속을 또 미뤄서 짜증 났다'가 '약속을 또 미뤄서 야속했다'로 자연스럽게 바뀝니다.",
        image: "images/soroksorok-mind.jpg",
        tall: true
      },
      {
        title: "토스와 웹의 저장 방식이 다른 문제",
        problem: "토스 미니앱과 일반 브라우저는 기록을 저장하는 방법이 다릅니다.",
        action: "저장하는 부분만 따로 나눠, 토스 안에서는 토스 저장소에, 밖에서는 브라우저에 저장하게 했습니다.",
        result: "한 코드로 두 곳에 출시했고, 쓴 글은 서버로 보내지 않고 내 기기에만 남습니다."
      },
      {
        title: "앱을 써 보기 전에 매력을 전하는 문제",
        problem: "낱말을 고르고 바꾸는 재미는 화면 그림만으로 전하기 어렵습니다.",
        action: "랜딩페이지의 휴대폰 안에 그림 대신 실제 앱을 넣고, 고른 낱말에 따라 바깥 풍경이 바뀌게 했습니다.",
        result: "설치하지 않아도 랜딩페이지에서 바로 써 볼 수 있습니다.",
        image: "images/soroksorok-cover.jpg"
      }
    ],
    features: [
      "오늘의 단어: 윤슬, 숫눈 같은 우리말을 매일 하나씩 소개",
      "마음사전: 뭉뚱그린 표현을 더 꼭 맞는 낱말로 교체",
      "꾸미기: 글씨체 3가지와 종이 색 5가지",
      "낱말 사전과 10문제 어휘력 테스트"
    ],
    techStack: [
      "React",
      "TypeScript",
      "Vite",
      "앱인토스 SDK",
      "Three.js",
      "Vitest"
    ],
    links: [
      {
        label: "랜딩페이지 체험",
        url: "https://soroksorok-landing.vercel.app/"
      },
      {
        label: "웹으로 써 보기",
        url: "https://sohee9010.github.io/soroksorok/"
      },
      {
        label: "GitHub",
        url: "https://github.com/sohee9010/soroksorok"
      }
    ],
    images: [
      "images/soroksorok-cover.jpg",
      "images/soroksorok-word.jpg",
      "images/soroksorok-mind.jpg",
      "images/soroksorok-paper.jpg",
      "images/soroksorok-dictionary.jpg"
    ]
  },
  {
    id: "tictoc",
    title: "째깍섬 상세페이지 UX 개선",
    role: "4인 팀, 디자인 설계 담당",
    headline: "재예약을 막던 정보 부족을 화면 5종으로 풀었습니다",
    before: "회차가 바뀌어도 화면이 같아 '또 같은 거네'로 인식",
    after: "지난 회차와 달라진 점을 예약 전에 먼저 안내",
    how: "기존 화면과 비교한 투표에서 24표 중 21표를 받았습니다. 전체로는 개선안 5종 중 4종이 채택됐습니다.",
    oneLiner: "아이 체험 프로그램을 다시 예약하지 않는 이유를 찾아 화면으로 고친 기업 협업",
    period: "2026.06 - 2026.08 (8주)",
    team: "4인 팀 · 디자인 설계 담당",
    image: "images/째깍섬표지.png",
    metrics: [
      {
        value: "5종",
        label: "직접 설계한 개선 화면"
      },
      {
        value: "4 / 5",
        label: "투표로 채택된 개선안"
      },
      {
        value: "129표",
        label: "익명 투표 (항목별 중복 참여 가능)"
      }
    ],
    myRole: [
      "<strong>내가 맡은 일:</strong> 디자인 설계. 기존 화면과 개선 화면(AS-IS / TO-BE) 5종 제작",
      "<strong>팀원이 맡은 일:</strong> 총괄, 데이터 분석, 디자인 시스템"
    ],
    cases: [
      {
        title: "예약 전에 무엇을 하는지 알 수 없던 문제",
        problem: "활동 구성이 문장으로만 적혀 있어, 흐름을 모르는 부모가 예약을 포기했습니다.",
        action: "50분 수업을 도입, 활동 1, 활동 2, 마무리 4단계 시간표로 보여 줬습니다.",
        result: "개선안 지지율 87% (30표 중 26표)",
        image: "images/tictoc-uc1.jpg",
        tall: true,
        caption: "왼쪽이 기존 화면, 오른쪽이 직접 설계한 개선 화면입니다."
      },
      {
        title: "다시 와도 '또 같은 거네'로 보이던 문제",
        problem: "회차가 바뀌어도 화면에 차이가 드러나지 않았습니다.",
        action: "재방문한 부모에게 '지난 회차와 달라진 점'을 상세페이지 위쪽에 보여 줬습니다.",
        result: "개선안 지지율 87% (24표 중 21표)",
        image: "images/tictoc-uc3.jpg",
        tall: true,
        caption: "왼쪽이 기존 화면, 오른쪽이 직접 설계한 개선 화면입니다."
      },
      {
        title: "아이를 맡길 선생님을 알 수 없던 문제",
        problem: "선생님 정보가 없어, 아이와 떨어져 있는 시간을 믿고 맡기기 어려웠습니다.",
        action: "자격증과 응급처치·안전교육 이수 여부를 담은 프로필 카드를 추가했습니다.",
        result: "개선안 지지율 100% (24표 중 24표)",
        image: "images/tictoc-uc4.jpg",
        tall: true,
        caption: "왼쪽이 기존 화면, 오른쪽이 직접 설계한 개선 화면입니다."
      },
      {
        title: "부모가 쉴 곳이 있는지 알 수 없던 문제",
        problem: "인터뷰한 보호자 5명 중 4명이 편의시설을 중요하게 봤지만, 화면에는 정보가 없었습니다.",
        action: "가족화장실, 수유실, 부모라운지 같은 편의시설을 아이콘으로 상세페이지 위쪽에 보여 줬습니다.",
        result: "개선안 지지율 96% (25표 중 24표)",
        image: "images/tictoc-uc5.jpg",
        tall: true,
        caption: "왼쪽이 기존 화면, 오른쪽이 직접 설계한 개선 화면입니다."
      },
      {
        title: "가설이 틀린 경우: 행동 동사로 바꾼 문구",
        problem: "감상 위주의 문구라 회차마다 차이가 느껴지지 않는다고 보고, '자르다', '붓다' 같은 행동 동사로 바꿨습니다.",
        action: "다른 개선안과 똑같이 기존 문구와 나란히 놓고 투표로 확인했습니다.",
        result: "기존 문구가 58%로 더 많은 선택을 받아 채택하지 않았습니다.",
        image: "images/tictoc-uc2.jpg",
        tall: true,
        caption: "왼쪽이 기존 화면, 오른쪽이 직접 설계한 개선 화면입니다."
      }
    ],
    features: [
      "팀 전체 조사: 방문 리뷰 191건, 보호자 심층 인터뷰 5명, 6개월치 센터 데이터",
      "미래내일 일경험 프로그램으로 커넥팅더닷츠(째깍섬)와 협업"
    ],
    techStack: [
      "Figma",
      "사용자 인터뷰",
      "A/B 투표",
      "데이터 분석"
    ],
    links: [
      {
        label: "UX 개선 디자인 보기",
        url: "https://sohee9010.github.io/tictoccroc-ab-progress/%EC%A7%B8%EA%B9%8D%EC%84%AC_%EA%B2%B0%EA%B3%BC%EB%B3%B4%EA%B3%A0%EC%84%9C.html"
      }
    ],
    images: [
      "images/째깍섬ppt/slide-5.png",
      "images/째깍섬ppt/slide-6.png",
      "images/째깍섬ppt/slide-12.png"
    ]
  },
  {
    id: "press",
    title: "프레스 설비 보전 트래커",
    role: "HINT 실습, 웹앱 혼자 제작",
    headline: "고장 기록으로 다음 점검일을 계산합니다",
    before: "기록이 종이와 개인 PC에 흩어져 고장 난 뒤에야 대응",
    after: "설비·유형별 점검 권장일을 미리 안내",
    how: "평균 고장 간격(MTBF)을 계산해 그 80% 시점을 점검일로 잡았습니다.",
    oneLiner: "프레스 고장과 점검을 기록하고, 다음 점검일을 알려 주는 웹앱",
    period: "2026.11",
    team: "현대자동차그룹 HINT 실습 · 웹앱 혼자 제작",
    image: "images/press-3d.jpg",
    metrics: [
      {
        value: "4대 · 9종",
        label: "프레스와 표준화한 고장 유형"
      },
      {
        value: "QR 1번",
        label: "해당 설비 화면 열기"
      }
    ],
    myRole: [
      "<strong>웹앱은 혼자 만들었습니다.</strong> 기획, 화면, 기능 구현 (Claude 활용)",
      "업무 분석과 개선 방향은 설비보전 과제를 맡은 5조가 함께 정리했습니다."
    ],
    cases: [
      {
        title: "고장이 나면 자료부터 찾아야 하던 문제",
        problem: "고장 이력, 매뉴얼, 부품 정보가 종이와 개인 PC에 흩어져 있어 수리가 늦어졌습니다.",
        action: "수리와 점검 기록을 한곳에 모으고, 설비마다 QR 코드를 만들었습니다.",
        result: "현장에서 QR을 찍으면 그 설비의 화면이 바로 열립니다.",
        image: "images/press-qr.jpg"
      },
      {
        title: "언제 점검해야 하는지 알 수 없던 문제",
        problem: "수리 시간과 고장 간격을 계산하지 않아, 고장이 난 뒤에야 움직였습니다.",
        action: "고장 기록에서 평균 고장 간격(MTBF)을 구해 다음 고장일을 예상하고, 간격의 80%가 지난 시점을 점검 권장일로 잡았습니다.",
        result: "점검 권장일이 지났거나 7일 안에 다가온 설비가 먼저 보입니다.",
        image: "images/press-board.jpg"
      },
      {
        title: "고장 부위를 말로 설명하기 어렵던 문제",
        problem: "'어디가 고장 났는지'를 사람마다 다르게 적으면 기록을 모아도 비교할 수 없습니다.",
        action: "고장 유형을 F01~F09로 표준화하고, 도면과 3D 모델에서 부위를 눌러 고르게 했습니다.",
        result: "같은 기준으로 기록이 쌓여 설비별, 유형별로 비교할 수 있습니다.",
        image: "images/press-3d.jpg"
      }
    ],
    features: [
      "고장 수리와 예방 점검 기록",
      "설비·고장 유형별 평균 수리 시간(MTTR)과 고장 간격(MTBF)",
      "설비 QR 라벨 인쇄"
    ],
    notice: "화면 속 설비와 기록은 모두 가상 데이터입니다.",
    techStack: [
      "HTML",
      "CSS",
      "JavaScript",
      "Three.js",
      "QR 코드"
    ],
    links: [
      {
        label: "트래커 열기",
        url: "https://sohee9010.github.io/Portfolio_HINT/press-tracker/"
      },
      {
        label: "GitHub",
        url: "https://github.com/sohee9010/Portfolio_HINT"
      }
    ],
    images: [
      "images/press-demo.mp4",
      "images/press-input.jpg"
    ]
  },
  {
    id: "plander",
    title: "플랜더 — 만다라트 목표 관리 앱",
    role: "2인 팀, 기획과 UI/UX 구현",
    headline: "큰 목표를 매일의 실천으로 나누는 구조를 설계했습니다",
    before: "할 일 목록만으로는 어떤 목표로 이어지는지 알 수 없음",
    after: "목표 1개를 세부 목표 8개와 실천 빈도로 관리",
    how: "만다라트 구조로 화면을 설계하고 Room DB로 기기에 저장했습니다.",
    oneLiner: "큰 목표를 작은 실천으로 나누고, 쌓이는 과정을 보여 주는 안드로이드 앱",
    period: "2025.10 - 2025.11 (약 1개월)",
    team: "2인 팀 · 앱 기획, UI/UX 구현 담당",
    image: "images/플랜더표지.png",
    myRole: [
      "<strong>내가 맡은 일:</strong> 앱 기획, UI/UX 구현",
      "캡스톤디자인 2인 팀 (둘이둘희)"
    ],
    cases: [
      {
        title: "큰 목표와 오늘 할 일이 이어지지 않는 문제",
        problem: "기존 할 일 앱은 매일의 일정은 챙겨도 한 해의 큰 목표를 설계하기는 어려웠습니다.",
        action: "최종 목표 하나를 세부 목표 8개로 나누는 만다라트 차트를 넣고, 목표마다 유형과 실천 빈도를 정하게 했습니다.",
        result: "연도별 최종 목표에서 매일의 실천까지 한 앱에서 이어집니다.",
        image: "images/project_4-6.png",
        tall: true
      },
      {
        title: "기록은 쌓이는데 성장이 보이지 않는 문제",
        problem: "기록을 모아 두는 앱은 저장만 될 뿐 얼마나 나아갔는지 느끼기 어려웠습니다.",
        action: "진행 중인 목표를 움직일 수 있는 구슬로 보여 주고, 캘린더에 달성한 날을 점으로 표시했습니다.",
        result: "목록뷰와 구슬뷰를 버튼 하나로 바꿔 가며 볼 수 있습니다.",
        image: "images/project_4-3.png",
        tall: true
      }
    ],
    features: [
      "만다라트 차트로 목표 세분화",
      "캘린더에 달성 여부 · D-Day · 하루 메모 표시",
      "목표 달성 축하 효과와 완료 · 중단 목표 보관함"
    ],
    techStack: [
      "Android Studio",
      "Kotlin",
      "Room",
      "Material CalendarView"
    ],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/sohee9010/Plander"
      }
    ],
    images: [
      "images/project_4-1.png",
      "images/project_4-2.png",
      "images/project_4-3.png",
      "images/project_4-4.png",
      "images/project_4-5.png",
      "images/project_4-6.png"
    ]
  },
  {
    id: "stepup",
    sub: true,
    title: "STEP UP — 크로스 디바이스 리듬 게임",
    headline: "세 기기의 화면을 하나의 게임처럼 통일했습니다",
    oneLiner: "PC 게임, 웹, 스마트폰 컨트롤러가 연동되는 리듬 게임 (KDT 프로젝트 평가 장려상)",
    period: "2026.01 (약 1개월)",
    team: "4인 팀 · UI/UX 담당 (2명이 함께)",
    myRole: [
      "<strong>내가 맡은 일:</strong> UI/UX 디자인 시스템 구축, 사용자 인터페이스 설계 (팀장 최서희 님과 함께)",
      "<strong>팀원이 맡은 일:</strong> Unity 게임, DB, 게임 로직, 웹·서버 개발"
    ],
    cases: [
      {
        title: "세 화면이 서로 다른 서비스처럼 보이는 문제",
        problem: "PC 게임, 웹, 스마트폰 컨트롤러를 오가며 쓰기 때문에 화면마다 느낌이 다르면 흐름이 끊깁니다.",
        action: "로비·상점·곡 선택 화면에 공통 디자인 시스템을 만들어 화면 흐름과 모양을 맞췄습니다.",
        result: "완성한 게임으로 KDT 프로젝트 평가 장려상을 받았습니다. (팀 수상)"
      }
    ],
    features: [
      "QR 코드로 연결하는 스마트폰 컨트롤러 (Socket.io)",
      "Perfect/Great/Good/Miss 판정과 곡별 실시간 랭킹",
      "상점·인벤토리와 토스페이먼츠 인게임 결제"
    ],
    techStack: [
      "Unity",
      "React",
      "TypeScript",
      "Socket.io",
      "Supabase",
      "Toss Payments"
    ],
    links: [
      {
        label: "라이브 데모",
        url: "https://rhythm-game-frontend-ph63.onrender.com/"
      },
      {
        label: "GitHub",
        url: "https://github.com/sohee9010/rhythm-game-website"
      }
    ],
    images: [
      "images/project_3.png",
      "images/project_3-1.png",
      "images/project_3-2.mp4"
    ],
    image: "images/project_3.png"
  },
  {
    id: "raccoon",
    sub: true,
    title: "너구리 요괴의 대탈출 — 웹캠 3D 게임",
    headline: "손동작이 캐릭터 움직임으로 이어지게 했습니다",
    oneLiner: "키보드 없이 웹캠 손동작으로 조작하는 3D 러닝 게임",
    period: "2025.07 (10일)",
    team: "4인 팀 · 화면 UI, 애니메이션 담당",
    myRole: [
      "<strong>내가 맡은 일:</strong> 화면 UI 구성, CSS 애니메이션, 3D 캐릭터 애니메이션 연동 (연동은 최서희 님과 함께)",
      "<strong>팀원이 맡은 일:</strong> 손동작 인식, 카메라, 게임 로직"
    ],
    cases: [
      {
        title: "손동작 인식과 캐릭터 움직임을 자연스럽게 잇는 문제",
        problem: "웹캠 인식과 3D 화면이 동시에 돌아가, 인식 결과가 캐릭터 동작으로 매끄럽게 이어져야 했습니다.",
        action: "Three.js AnimationMixer로 캐릭터의 걷기와 엔딩 동작을 연결하고, 화면 UI와 연출을 맞췄습니다.",
        result: "10일 만에 별도 장비 없이 웹캠만으로 즐기는 게임을 완성했습니다."
      }
    ],
    features: [
      "TensorFlow.js와 MediaPipe 기반 실시간 손동작 인식",
      "Three.js로 구성한 3D 맵과 동물 캐릭터"
    ],
    techStack: [
      "JavaScript",
      "Three.js",
      "TensorFlow.js",
      "MediaPipe"
    ],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/sohee9010/3DInteractive_WebGame"
      }
    ],
    images: [
      "images/project_1.PNG",
      "images/project_1-1.png",
      "images/project_1-2.png",
      "images/project1-3.mp4"
    ],
    image: "images/project_1.PNG"
  },
  {
    id: "hintlog",
    sub: true,
    title: "HINT 학습 기록 자동화 웹앱",
    headline: "두 번 옮겨 적던 기록을 버튼 한 번으로 줄였습니다",
    oneLiner: "학습 기록을 확정하면 사이트에 자동으로 올라가는 웹앱",
    period: "2026.11",
    team: "현대자동차그룹 HINT 실습 · 개인",
    image: "images/hintlog-cover.jpg",
    myRole: [
      "기획부터 구현까지 혼자 만들었습니다. (Claude 활용)"
    ],
    cases: [
      {
        title: "같은 내용을 두 번 옮겨 적던 문제",
        problem: "노션에 정리한 내용을 사이트에 다시 옮기고, HTML을 직접 고쳐 배포했습니다.",
        action: "Google Sheets와 Apps Script로 기록 웹앱을 만들고, GitHub API로 사이트에 자동 반영되게 했습니다.",
        result: "확정 버튼 한 번이면 1~2분 안에 사이트에 올라갑니다."
      }
    ],
    features: [
      "날짜별 기록 작성과 확정 · 삭제",
      "올리기와 삭제는 비밀번호로 보호"
    ],
    techStack: [
      "Google Apps Script",
      "Google Sheets",
      "GitHub API",
      "Notion API"
    ],
    links: [
      {
        label: "HINT 사이트",
        url: "https://sohee9010.github.io/Portfolio_HINT/"
      }
    ],
    images: [
      "images/hintlog-demo.mp4"
    ]
  },
  {
    id: "dambook",
    sub: true,
    title: "담북 — 독서 기록 앱",
    headline: "고친 내용이 목록에 바로 반영되게 했습니다",
    oneLiner: "읽고 싶은 책, 읽는 중, 완독을 나눠 기록하는 안드로이드 앱",
    period: "2025.11",
    team: "수업 과제 · 1인 개발",
    myRole: [
      "기획부터 화면, 기능 구현까지 혼자 만들었습니다."
    ],
    cases: [
      {
        title: "수정한 책이 목록에 바로 반영되어야 하는 문제",
        problem: "상세 화면에서 책을 고치거나 지웠을 때 목록 화면도 함께 바뀌어야 했습니다.",
        action: "Fragment Result API로 화면 사이에 변경 사실을 전달했습니다.",
        result: "수정·삭제한 내용이 목록에 바로 나타납니다. 앱을 끄면 기록이 사라지는 한계가 있어, 기기 저장(Room)은 다음 과제로 남겼습니다."
      }
    ],
    features: [
      "상태별 책 목록과 추가 · 수정 · 삭제",
      "메모와 평점 기록",
      "상태별 권수와 평균 평점 통계"
    ],
    techStack: [
      "Android Studio",
      "Kotlin",
      "ViewPager2",
      "RecyclerView",
      "Coil"
    ],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/sohee9010/BookLogApp"
      },
      {
        label: "보고서",
        url: "https://drive.google.com/drive/folders/1KA9uRc760luR43GfH5RR2--LBt6rtMuO?usp=sharing"
      }
    ],
    images: [
      "images/project_5-3.png",
      "images/project_5-4.png",
      "images/project_5-5.png",
      "images/project_5-6.png"
    ],
    image: "images/project_5.png"
  }
];
