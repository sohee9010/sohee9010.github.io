// ===================================
// Enhanced Interactive Features
// ===================================

// Click-to-copy Email
function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }
  return new Promise((resolve, reject) => {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
      document.execCommand('copy');
      resolve();
    } catch (err) {
      reject(err);
    } finally {
      document.body.removeChild(ta);
    }
  });
}

document.querySelectorAll('.copy-email').forEach(el => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    const email = el.getAttribute('data-copy-email');
    const icon = el.querySelector('i');
    const textEl = el.querySelector('.copy-email-text');
    const originalIconClass = icon ? icon.className : null;
    const originalText = textEl ? textEl.textContent : null;

    copyText(email).then(() => {
      if (icon) icon.className = 'fas fa-check';
      if (textEl) textEl.textContent = '이메일이 복사되었습니다';

      setTimeout(() => {
        if (icon && originalIconClass) icon.className = originalIconClass;
        if (textEl && originalText) textEl.textContent = originalText;
      }, 1600);
    });
  });
});

// Scroll Progress Indicator
const scrollProgress = document.createElement('div');
scrollProgress.className = 'scroll-progress';
scrollProgress.style.cssText = `
  position: fixed;
  top: 0;
  left: 0;
  height: 3px;
  background: linear-gradient(90deg, #7F52FF, #3B82F6);
  z-index: 9999;
  transition: width 0.1s ease;
`;
document.body.appendChild(scrollProgress);

window.addEventListener('scroll', () => {
  const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (window.scrollY / windowHeight) * 100;
  scrollProgress.style.width = scrolled + '%';
});

// ===================================
// Navigation & Scroll
// ===================================
const navbar = document.querySelector('.navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const sideTocLinks = document.querySelectorAll('.side-toc-link');

// Mobile Menu
if (navToggle) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
  });
}

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (navMenu) navMenu.classList.remove('active');
    if (navToggle) navToggle.classList.remove('active');
  });
});

// Navbar Scroll Effect (Optimized with RequestAnimationFrame)
let isScrolling = false;

window.addEventListener('scroll', () => {
  if (!isScrolling) {
    window.requestAnimationFrame(() => {
      handleScroll();
      isScrolling = false;
    });
    isScrolling = true;
  }
});

let lastScrollY = window.scrollY;

function handleScroll() {
  if (navbar) {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    if (window.scrollY > lastScrollY && window.scrollY > 120) {
      navbar.classList.add('nav-hidden');
    } else {
      navbar.classList.remove('nav-hidden');
    }
    lastScrollY = window.scrollY;
  }
  updateActiveLink();
}

// Active Link Update
const cachedSections = document.querySelectorAll('section'); // Cache once

function updateActiveLink() {
  const sections = cachedSections.length ? cachedSections : document.querySelectorAll('section'); // Fallback
  const scrollPosition = window.scrollY + 100;

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');

    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
      sideTocLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

// ===================================
// Scroll Animations (Intersection Observer)
// ===================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  // Stagger items that cross the threshold together in the same scroll tick,
  // instead of letting them all snap in at once.
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const target = entry.target;
      setTimeout(() => {
        target.style.opacity = '1';
        target.style.transform = 'translateY(0)';
      }, i * 90);
      observer.unobserve(target); // Only animate once
    }
  });
}, observerOptions);

const fadeElements = document.querySelectorAll('.fade-in, .section-header, .project-card, .skill-tier, .award-row, .contact-row, .reveal-text');
fadeElements.forEach((el) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s cubic-bezier(0.215, 0.61, 0.355, 1), transform 0.6s cubic-bezier(0.215, 0.61, 0.355, 1)';
  observer.observe(el);
});

// Console Easter Egg
console.log('%c Developed by Park Sohee ', 'background: #3B82F6; color: #fff; border-radius: 3px; padding: 5px; font-weight: bold;');

// ===================================
// Project Data
// ===================================
const projectData = {
  1: {
    category: "game",
    sub: true,
    title: "너구리 요괴의 대탈출 — 3D Interactive Web Game",
    modalTitleColor: "#FB8C00",
    subtitle: "웹캠 제스처 인식 기반 인터랙티브 게임",
    image: "images/project_1.PNG",
    flatMedia: true,
    period: "2025.07 (10일)",
    team: "팀 프로젝트 (4명)",
    role: "화면 UI 구성·CSS 애니메이션, 3D 캐릭터 애니메이션 연동",
    status: "완료",
    description: "별도의 컨트롤러 없이 사용자의 웹캠 손동작(Hand Gesture)을 실시간으로 인식해 캐릭터를 조작하는 3D 동물 러닝 게임입니다. Three.js로 3D 공간과 캐릭터(glTF 모델)를 렌더링하고, TensorFlow.js와 MediaPipe Hands로 손동작을 인식해 키보드·마우스 없이 플레이할 수 있게 만들었습니다.",
    features: [
      "TensorFlow.js + MediaPipe Hands 기반 실시간 손동작 인식",
      "Three.js로 구성한 3D 맵과 glTF 동물 캐릭터",
      "AnimationMixer를 활용한 캐릭터 걷기·엔딩 애니메이션",
      "게임 화면 UI와 CSS 애니메이션 연출",
      "별도 장비 없이 웹캠만으로 즐기는 플레이"
    ],
    techStack: ["JavaScript", "Three.js", "TensorFlow.js", "MediaPipe"],
    challenges: "웹캠 영상 인식과 3D 렌더링이 한 화면에서 동시에 돌아가야 해서, 인식 결과가 캐릭터 동작으로 자연스럽게 이어지도록 3D 애니메이션과 화면 UI를 맞추는 작업이 까다로웠습니다.",
    results: "10일 동안 4인 팀으로 기획부터 완성까지 진행했고, 저는 화면 UI와 CSS 애니메이션, 3D 캐릭터 애니메이션 연동을 맡아 웹 기술만으로 새로운 조작 방식을 구현했습니다.",
    github: "https://github.com/sohee9010/3DInteractive_WebGame",
    imagePosition: "center top",
    images: [
      "images/project_1.PNG",
      "images/project_1-1.png",
      "images/project_1-2.png",
      "images/project1-3.mp4"
    ]
  },
  2: {
    category: "web",
    featured: true,
    title: "ÉTAGE — 백화점 통합 관리 플랫폼",
    modalTitleColor: "#333333",
    subtitle: "쇼핑·결제부터 입점사·본사 관리까지 아우르는 이커머스 웹 플랫폼",
    image: "images/project_2-thumb.png",
    flatMedia: true,
    period: "팀 2025.08 (2주) · 개인 2026.11 ~",
    team: "팀 프로젝트 (4명) → 개인 고도화 (1명)",
    role: "팀장, UI 컴포넌트·사용자 페이지 → 고도화 전체",
    status: "운영 · 고도화 진행 중",
    description: "여러 브랜드가 입점한 백화점 쇼핑몰과, 본사·입점사가 함께 쓰는 관리자 시스템입니다. 4인 팀으로 2주 동안 만든 뒤, 2026년 11월부터 혼자 사라진 DB를 복원하고 주문·결제·재고·권한 문제 20건을 재현해 고쳤습니다.",
    features: [
      "고객: 상품 검색, 색상·사이즈 옵션 선택, 쿠폰, 토스페이먼츠 결제(테스트 모드), 취소·반품 신청",
      "입점사: 상품 등록, 자기 브랜드 주문의 발송·배송 처리, 문의 답변",
      "본사: 상품 검수, 입점 승인, 환불 처리, 매출 대시보드"
    ],
    techStack: ["React", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "Toss Payments", "GitHub Actions"],
    sections: [
      {
        title: "팀 프로젝트 (2025.08, 2주)",
        text: "팀장으로 일정과 역할을 나누고, UI 컴포넌트와 사용자 화면을 맡았습니다. 팀원 4명이 만든 화면이 하나의 서비스처럼 보이도록 공통 UI 컴포넌트를 먼저 정리하고 TypeScript 타입으로 데이터 형태를 맞췄습니다."
      },
      {
        title: "개인 고도화 (2026.11 ~)",
        text: "프로젝트가 끝난 뒤 DB가 사라져 사이트가 동작하지 않았습니다. 코드를 거꾸로 읽어 DB 구조를 복원하고, 문제를 재현하는 스크립트를 만들어 수정 전후를 비교했습니다. 재현한 20건은 모두 해결했습니다.",
        items: [
          "<strong>주문 금액:</strong> 489,000원 상품을 100원에 주문할 수 있던 문제 → 서버가 DB 가격으로 다시 계산",
          "<strong>재고:</strong> 재고 1개에 동시 주문 10건이 모두 성공하던 문제 → 1건만 성공, 9건은 재고 부족으로 거절",
          "<strong>결제:</strong> 가짜 결제 키로 '결제완료' 주문이 생기던 문제 → 토스 승인 API로 확인한 뒤에만 결제완료 처리",
          "<strong>권한:</strong> 고객이 자기 정보를 고쳐 관리자가 될 수 있던 문제 → 역할을 별도 테이블로 옮기고 행 단위 보안(RLS) 적용",
          "<strong>배포:</strong> PR마다 린트·타입 검사·빌드를 통과해야 GitHub Pages에 배포. 도입하면서 타입 오류 133개를 0개로 정리"
        ]
      },
      {
        title: "AI 대안 추천 (2026.12, 로컬 검증 완료 · 배포 전)",
        text: "옷 사진과 문장을 넣으면 조건에 맞는 상품을 최대 5개까지 이유와 함께 추천합니다. AI는 DB에서 거른 후보 안에서만 고르고, 서버가 가격과 재고를 다시 확인합니다.",
        items: [
          "\"울 슬랙스\"라고 써도 스커트가 섞이는 약점을 찾아, 옷 종류를 필수 조건으로 추가",
          "수정 전에 정해 둔 새 문장 테스트 12개에서 조건 일치율 81% → 100% (가상 상품 데이터 기준)"
        ]
      },
      {
        title: "테스트 계정",
        text: "일반 고객 customer@etage.test · GOLD 고객 vip@etage.test / 비밀번호 etage1234!<br>결제는 테스트 모드라 실제로 청구되지 않습니다."
      }
    ],
    github: "https://github.com/sohee9010/shopping-mall-website",
    demo: "https://sohee9010.github.io/shopping-mall-website/",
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
  3: {
    category: "game",
    sub: true,
    title: "STEP UP — Cross-Device Rhythm Game",
    modalTitleColor: "#0288D1",
    subtitle: "스마트폰 센서 연동 크로스 디바이스 게임",
    image: "images/project_3.png",
    flatMedia: true,
    period: "2026.01 (약 1개월)",
    team: "팀 프로젝트 (4명)",
    role: "UI/UX 디자인 시스템 구축, 사용자 인터페이스 설계",
    status: "완료",
    description: "Unity(PC) 게임과 React 웹, 스마트폰 컨트롤러가 실시간으로 연동되는 크로스플랫폼 3D 리듬 게임입니다. QR 코드로 스마트폰을 연결해 컨트롤러로 쓰고, Supabase 실시간 랭킹과 토스페이먼츠 인게임 결제까지 갖췄습니다. KDT 프로젝트 평가에서 장려상을 받았습니다.",
    features: [
      "Unity 게임과 React 웹을 잇는 크로스플랫폼 구조",
      "QR 코드로 연결하는 스마트폰 컨트롤러 (Socket.io)",
      "Perfect/Great/Good/Miss 판정과 곡별 실시간 랭킹 (Supabase)",
      "상점·인벤토리와 토스페이먼츠 인게임 결제",
      "로비·상점·곡 선택 화면 UI/UX 디자인 시스템"
    ],
    techStack: ["Unity", "React", "TypeScript", "Socket.io", "Supabase", "Toss Payments"],
    challenges: "PC 게임, 웹, 모바일 컨트롤러 세 화면이 하나의 게임처럼 느껴지도록 화면 흐름과 시각 언어를 통일하는 것이 어려웠습니다. 로비·상점·곡 선택 화면에 공통 디자인 시스템을 만들어 일관된 경험을 맞췄습니다.",
    results: "4인 팀에서 UI/UX 디자인 시스템과 사용자 인터페이스 설계를 맡아 Unity·웹·모바일을 잇는 게임을 완성했고, KDT 프로젝트 평가에서 장려상을 받았습니다.",
    github: "https://github.com/sohee9010/rhythm-game-website",
    demo: "https://rhythm-game-frontend-ph63.onrender.com/",
    imagePosition: "center 20%",
    images: [
      "images/project_3.png",
      "images/project_3-1.png",
      "images/project_3-2.mp4"
    ]
  },
  4: {
    category: "mobile",
    title: "플랜더(Plander) — Future Planning Calendar",
    modalTitleColor: "#D97757",
    subtitle: "만다라트 기법 기반 목표 달성 앱",
    image: "images/플랜더표지.png",
    mediaFit: "contain",
    flatMedia: true,
    period: "2025.10 - 2025.11 (약 1개월)",
    team: "캡스톤디자인 · 2인 팀 (둘이둘희)",
    role: "앱 기획, UI/UX 구현",
    status: "완료",
    description: "만다라트로 목표를 세우고, 구슬과 캘린더로 실천 과정을 관리하는 안드로이드 자기계발 앱입니다. 핵심 목표 1개를 세부 목표 8개로 나누고, 목표마다 습관형·달성형과 실천 빈도를 정해 관리합니다.",
    features: [
      "만다라트 차트로 목표 세분화",
      "진행 중인 목표를 구슬로 보여 주는 구슬뷰",
      "캘린더에 달성 여부 · D-Day · 하루 메모 표시",
      "목표 달성 축하 효과와 완료 · 중단 목표 보관함"
    ],
    techStack: ["Android Studio", "Kotlin", "Room", "Material CalendarView"],
    challenges: "할 일 목록만으로는 그 일이 어떤 큰 목표로 이어지는지 보이지 않는다는 점에서 출발했습니다. 유사 앱 2개를 비교해, 목표 설계는 만다라트로, 진행 상황은 구슬로 보여 주는 방향을 정했습니다.",
    results: "만다라트 목표 설계부터 구슬뷰, 캘린더, 보관함까지 이어지는 목표 관리 흐름을 2인 팀으로 완성했습니다.",
    github: "https://github.com/sohee9010/Plander",
    imagePosition: "left center",
    images: [
      "images/project_4-1.png",
      "images/project_4-2.png",
      "images/project_4-3.png",
      "images/project_4-4.png",
      "images/project_4-5.png",
      "images/project_4-6.png"
    ]
  },
  5: {
    category: "mobile",
    title: "담북(Dambook) — 독서 관리 앱",
    modalTitleColor: "#E53935",
    subtitle: "상태별로 책을 기록하는 독서 관리 앱",
    image: "images/project_5.png",
    mediaFit: "contain",
    flatMedia: true,
    logoMedia: true,
    period: "2025.11",
    team: "대학 수업 과제 · 1인 개발",
    role: "안드로이드 앱 개발",
    status: "완료",
    description: "읽고 싶은 책, 읽는 중인 책, 다 읽은 책을 한곳에 모아 기록하는 안드로이드 독서 관리 앱입니다. 책마다 표지, 메모, 평점을 남기고, 상태별 권수와 평균 평점을 통계 화면에서 확인할 수 있습니다.",
    features: [
      "읽고 싶은 책 · 읽는 중 · 완독 상태별 목록",
      "책 추가 · 수정 · 삭제와 메모 · 평점 기록",
      "Coil로 표지 이미지 로딩",
      "상태별 권수와 평균 평점 통계"
    ],
    techStack: ["Android Studio", "Kotlin", "ViewPager2", "RecyclerView", "Coil"],
    challenges: "상세 화면에서 책을 수정하거나 삭제한 내용이 목록 화면에도 바로 반영되도록, Fragment Result API로 화면 사이에 변경 사실을 전달했습니다.",
    results: "상태별 목록, 책 추가 · 수정 · 삭제, 통계 화면까지 갖춘 독서 기록 앱을 1인으로 완성했습니다. 기기 저장(Room)과 도서 검색 API 연동은 다음 개선 과제로 남겨 두었습니다.",
    github: "https://github.com/sohee9010/BookLogApp",
    report: "https://drive.google.com/drive/folders/1KA9uRc760luR43GfH5RR2--LBt6rtMuO?usp=sharing",
    images: [
      "images/project_5-3.png",
      "images/project_5-4.png",
      "images/project_5-5.png",
      "images/project_5-6.png"
    ]
  },
  6: {
    category: "ux",
    title: "째깍섬(TicTocIsland) 상세페이지 UX 개선 — Retention 프로젝트",
    modalTitleColor: "#F5A623",
    subtitle: "상세페이지 UX 수정을 통한 재이용률(Retention) 개선",
    image: "images/째깍섬표지.png",
    mediaFit: "contain",
    flatMedia: true,
    period: "2026.06 - 2026.08",
    team: "팀 프로젝트 (4명) · 커넥팅더닷츠(째깍섬) 협업",
    role: "UX 디자인 설계",
    status: "완료",
    description: "미래내일 일경험 프로그램으로 째깍섬과 협업해 진행한 8주 UX 개선 프로젝트입니다. 조회수는 느는데 매출이 정체된 원인을 심층 인터뷰(5명)와 6개월치 데이터 분석으로 추적한 결과, 문제는 콘텐츠가 아니라 상세페이지의 '정보 전달 부족'이었습니다. 5개의 개선안을 AS-IS/TO-BE로 제작해 익명 투표(총 129표)로 실제 사용자 검증까지 거쳤습니다.",
    features: [
      "타임라인: 50분 수업을 4단계로 세분화 표시 (TO-BE 87% 지지)",
      "UX Writing: 감상 동사 대신 아이의 구체적 행동 동사로 전환",
      "재방문 Alert: 지난 회차와의 차이점 배너 노출 (TO-BE 87% 지지)",
      "선생님 프로필: 자격증·안전교육 이수 여부 명시 (TO-BE 100% 지지)",
      "편의시설 안내: 가족화장실·수유실 등 아이콘 배너 추가 (TO-BE 96% 지지)"
    ],
    techStack: ["Figma", "사용자 인터뷰", "A/B 테스트", "데이터 분석"],
    challenges: "매출 정체의 원인이 콘텐츠 품질이 아니라 정보 전달 방식에 있다는 가설을 데이터만으로 입증해야 했습니다. 5개 개선안을 AS-IS/TO-BE 화면으로 만들어 129표 규모의 익명 투표를 설계해 실제 사용자 반응으로 검증했습니다.",
    results: "5개 개선안 중 4개(타임라인, 재방문 Alert, 선생님 프로필, 편의시설)가 TO-BE 87~100% 지지로 채택되어 실제 상세페이지에 반영이 확정됐습니다.",
    report: "https://sohee9010.github.io/tictoccroc-ab-progress/%EC%A7%B8%EA%B9%8D%EC%84%AC_%EA%B2%B0%EA%B3%BC%EB%B3%B4%EA%B3%A0%EC%84%9C.html",
    reportLabel: "UX 개선 디자인 보러가기 →",
    images: [
      "images/째깍섬ppt/slide-1.png",
      "images/째깍섬ppt/slide-2.png",
      "images/째깍섬ppt/slide-3.png",
      "images/째깍섬ppt/slide-4.png",
      "images/째깍섬ppt/slide-5.png",
      "images/째깍섬ppt/slide-6.png",
      "images/째깍섬ppt/slide-7.png",
      "images/째깍섬ppt/slide-8.png",
      "images/째깍섬ppt/slide-9.png",
      "images/째깍섬ppt/slide-10.png",
      "images/째깍섬ppt/slide-11.png",
      "images/째깍섬ppt/slide-12.png",
      "images/째깍섬ppt/slide-13.png",
      "images/째깍섬ppt/slide-14.png"
    ]
  },
  7: {
    category: "web",
    order: 1,
    title: "소록소록 — 우리말 감정 일기",
    modalTitleColor: "#2F5D7C",
    subtitle: "뭉뚱그린 감정 표현을 더 꼭 맞는 우리말로 바꿔 적는 일기",
    image: "images/soroksorok-cover.jpg",
    flatMedia: true,
    period: "2026.12",
    team: "개인 프로젝트",
    role: "기획, Claude와 함께 개발",
    status: "토스 미니앱 · 웹 출시",
    description: "일기를 쓰면 늘 '짜증 났다', '힘들었다'로 끝나는 게 아쉬워 만든 감정 일기입니다. 하루에 하나씩 우리말을 만나고, 뭉뚱그린 감정 표현을 더 꼭 맞는 낱말로 바꿔 적습니다. 토스 미니앱과 웹으로 출시했습니다.",
    features: [
      "오늘의 단어: 윤슬, 숫눈 같은 우리말을 매일 하나씩 소개",
      "마음사전: '짜증 났다' 같은 표현을 찾아 더 꼭 맞는 낱말로 교체",
      "꾸미기: 글씨체 3가지와 종이 색 5가지",
      "낱말 152개의 뜻과 예문을 담은 사전, 10문제 어휘력 테스트",
      "쓴 글은 서버로 보내지 않고 내 기기에만 저장"
    ],
    techStack: ["React", "TypeScript", "Vite", "앱인토스 SDK", "Three.js", "Vitest"],
    sections: [
      {
        title: "구현에서 신경 쓴 부분",
        text: "한국어 문장이 어색해지지 않게 바꾸고, 한 코드로 토스와 웹에서 모두 동작하게 하는 데 신경 썼습니다.",
        items: [
          "<strong>활용형 처리:</strong> '짜증 났', '짜증 나서' 같은 활용형까지 찾고, 원래 어미에 맞춰 새 낱말을 넣음 (친구가 약속을 또 미뤄서 짜증 났다 → 야속했다)",
          "<strong>저장 방식 분리:</strong> 토스 안에서는 앱인토스 저장소에, 밖에서는 브라우저에 저장",
          "<strong>체험형 랜딩페이지:</strong> 휴대폰 그림 대신 실제 앱을 넣어, 고른 낱말에 따라 바깥 풍경도 바뀌도록 구현"
        ]
      }
    ],
    github: "https://github.com/sohee9010/soroksorok",
    demo: "https://sohee9010.github.io/soroksorok/",
    report: "https://soroksorok-landing.vercel.app/",
    reportLabel: "랜딩페이지 체험하기 →",
    images: [
      "images/soroksorok-cover.jpg",
      "images/soroksorok-word.jpg",
      "images/soroksorok-mind.jpg",
      "images/soroksorok-paper.jpg",
      "images/soroksorok-dictionary.jpg"
    ]
  }
};

/* ===================================
   Career Data & Renderer
   =================================== */
const careerData = {
  timeline: [
    {
      date: "2026.06 - 2026.08",
      title: "청년일경험 프로젝트",
      company: "커넥팅더닷츠 주식회사",
      details: ["째깍섬 플랫폼 상세페이지 UI/UX 개선 8주 프로젝트 참여", "회사 디자인시스템 가이드에 맞춰 화면 재구성", "기획·디자인·개발 전반을 고려한 팀 프로젝트 진행", "실사용자 데이터 기반 개선점 도출 및 화면 설계안 수립"]
    },
    {
      date: "2025.03 - 2026.01",
      title: "클라우드 활용 풀스택 개발 과정",
      company: "한국정보교육원",
      details: ["Java Spring & React 기반 웹 애플리케이션 개발", "클라우드 인프라 구축 및 배포 실습", "팀 프로젝트 리딩 및 애자일 협업 경험", "실무 중심의 풀스택 커리큘럼 이수"]
    },
    {
      date: "2022.03 - 2026.02",
      title: "컴퓨터공학과 학사",
      company: "Daejin University",
      details: ["전공 심화 학습: 자료구조, 알고리즘, 소프트웨어공학", "INOSIF 영상동아리 회장 (2025): 동아리 운영 및 콘텐츠 기획 총괄", "컴퓨터공학 과학생회 임원 (2022): 학과 행사 기획 및 학생 복지 증진 활동", "다양한 팀 프로젝트 참여"]
    }
  ],
  certifications: [
    {
      name: "GTQ 1급 (GTQ Grade 1)",
      date: "2023.05",
      icon: 'svg:<svg viewBox="0 0 64 64" style="width:100%; height:100%;" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" rx="12" fill="#001E36"/><path d="M15 17h11.5c5.5 0 9 3 9 7.5s-3.5 7.5-9 7.5H20v13h-5V17zm5 11h6.5c2.5 0 4-1.5 4-3.5s-1.5-3.5-4-3.5H20v7zm22 10.5v2.5c0 1.5 1 2 2.5 2s2.5-.5 2.5-2c0-1.5-1.5-2-3.5-3-3-1.5-6-3.5-6-7s2.5-6 6.5-6c3.5 0 6 2 6.5 5.5h-4.5c-.5-1.5-1-2-2-2s-2 .5-2 1.5c0 1 1.5 1.5 3 2.5 3.5 2 6.5 4 6.5 8s-3 6.5-7 6.5c-4 0-7-2.5-7.5-6h4.5z" fill="#31A8FF"/></svg>',
      desc: "Adobe 툴 활용 및 디자이너와의 원활한 협업"
    },
    {
      name: "Google AI Essentials",
      date: "2024.01",
      icon: 'svg:<svg viewBox="0 0 48 48" style="width:100%; height:100%;" xmlns="http://www.w3.org/2000/svg"><path fill="#4285F4" d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z"/><path fill="#34A853" d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z"/><path fill="#FBBC05" d="M11.69 28.18C11.25 26.86 11 25.45 11 24s.25-2.86.69-4.18v-5.7H4.34C2.85 17.09 2 20.45 2 24c0 3.55.85 6.91 2.34 9.88l7.35-5.7z"/><path fill="#EA4335" d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07z"/></svg>',
      desc: "AI 도구를 활용한 개발 생산성 및 트렌드 학습"
    }
  ]
};

function renderCareer() {
  // Timeline
  const timelineContainer = document.getElementById('timeline-container');
  if (timelineContainer) {
    timelineContainer.innerHTML = careerData.timeline.map(item => `
      <div class="timeline-item fade-in">
        <div class="timeline-dot"></div>
        <div class="timeline-content">
          <div class="timeline-date"><i class="far fa-calendar-alt"></i> ${item.date}</div>
          <h4>${item.title}</h4>
          <div class="timeline-company">${item.company}</div>
          <ul class="timeline-details">
            ${item.details.map(detail => `<li>${detail}</li>`).join('')}
          </ul>
        </div>
      </div>
    `).join('');
  }

  // Certifications
  const certContainer = document.getElementById('cert-container');
  if (certContainer) {
    certContainer.innerHTML = careerData.certifications.map(cert => {
      const iconHtml = cert.icon.startsWith('svg:')
        ? cert.icon.substring(4)
        : `<i class="${cert.icon}"></i>`;

      return `
      <div class="cert-card fade-in">
        <div class="cert-icon">${iconHtml}</div>
        <div class="cert-info">
          <h4>${cert.name}</h4>
          <p class="cert-desc">${cert.desc}</p>
        </div>
        <div class="cert-date">${cert.date}</div>
      </div>
    `}).join('');
  }
}


// ===================================
// Project Grid Renderer
// ===================================

let filteredProjectIds = [];

// Filter projects based on category
function filterProjects(category) {
  if (category === 'all') {
    filteredProjectIds = Object.keys(projectData);
  } else {
    filteredProjectIds = Object.keys(projectData).filter(id => projectData[id].category === category);
  }

  renderProjectGrid();
}

// Initial Render
function initProjectSection() {
  filterProjects('all');
}

// Render media (image or video) for a project thumbnail
function renderProjectMedia(p) {
  const fit = p.mediaFit || 'cover';
  return p.image.endsWith('.mp4')
    ? `<video src="${p.image}" class="lazy-video" loop muted playsinline preload="metadata" style="width: 100%; height: 100%; object-fit: ${fit}; object-position: ${p.imagePosition || 'center center'};"></video>`
    : `<img src="${p.image}" alt="${p.title}" style="object-fit: ${fit}; object-position: ${p.imagePosition || 'center center'};" loading="lazy">`;
}

// Render Projects: big row cards for main projects, a compact list for sub projects
function renderProjectGrid() {
  const listContainer = document.getElementById('project-viewport-grid');
  const subContainer = document.getElementById('project-sublist');
  if (!listContainer) return;

  listContainer.innerHTML = '';
  if (subContainer) subContainer.innerHTML = '';

  if (filteredProjectIds.length === 0) {
    listContainer.innerHTML = '<div style="text-align:center; color:#8A8A96;">No projects found.</div>';
    return;
  }

  const mainIds = filteredProjectIds
    .filter(id => !projectData[id].sub)
    .sort((a, b) => (projectData[a].order ?? Number(a)) - (projectData[b].order ?? Number(b)));
  const subIds = filteredProjectIds.filter(id => projectData[id].sub);

  const featuredId = mainIds.find(id => projectData[id].featured);
  const orderedMainIds = featuredId
    ? [featuredId, ...mainIds.filter(id => id !== featuredId)]
    : mainIds;

  orderedMainIds.forEach(id => {
    const p = projectData[id];
    const isFeatured = id === featuredId;
    const row = document.createElement('div');
    row.className = `project-row fade-in${isFeatured ? ' project-row-featured' : ''}`;
    row.innerHTML = `
      <div class="project-row-media${p.flatMedia ? ' project-row-media--flat' : ''}${(p.mediaFit === 'contain' && !p.logoMedia) ? ' project-row-media--fit' : ''}${p.logoMedia ? ' project-row-media--logo' : ''}">${renderProjectMedia(p)}</div>
      <div class="project-row-content">
        <span class="grid-category cat-${p.category}">${p.category}</span>
        <h3 class="project-row-title">${p.title}</h3>
        <p class="project-row-desc">${p.description}</p>
        <p class="grid-tech">${p.techStack.join(' · ')}</p>
        ${isFeatured ? `
        <div class="featured-links">
          ${p.demo ? `<a href="${p.demo}" target="_blank" class="btn btn-primary" onclick="event.stopPropagation()">라이브 데모 →</a>` : ''}
          <button type="button" class="hero-link featured-link-detail">자세히 보기 →</button>
        </div>` : ''}
      </div>
    `;

    row.addEventListener('click', () => showProjectModal(id));
    listContainer.appendChild(row);
  });

  if (subContainer) {
    subIds.forEach(id => {
      const p = projectData[id];
      const row = document.createElement('div');
      row.className = 'project-sub-row fade-in';
      row.innerHTML = `
        <div class="project-sub-row-head">
          <span class="grid-category cat-${p.category}">${p.category}</span>
          <h4 class="project-sub-row-title">${p.title}</h4>
        </div>
        <p class="project-sub-row-desc">${p.description}</p>
        <p class="grid-tech">${p.techStack.join(' · ')}</p>
      `;
      row.addEventListener('click', () => showProjectModal(id));
      subContainer.appendChild(row);
    });
  }

  const subSection = document.querySelector('.sub-projects');
  if (subSection) subSection.style.display = subIds.length ? '' : 'none';

  // Trigger animations for new elements
  const newItems = document.querySelectorAll('#project-viewport-grid .fade-in, #project-sublist .fade-in');
  newItems.forEach(el => observer.observe(el));

  // Init lazy video observer
  initVideoObserver();
}


// ===================================
// Skills Tabs (Language / Frontend / Backend / Database / ETC)
// ===================================
function initSkillsTabs() {
  const tabs = document.querySelectorAll('#skillsTabs .skills-tab');
  const groups = document.querySelectorAll('#skillsContent .skills-group');
  if (!tabs.length || !groups.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const cat = tab.dataset.cat;

      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      groups.forEach(g => {
        g.classList.toggle('active', g.dataset.cat === cat);
      });
    });
  });
}

// Initialize Sections
document.addEventListener('DOMContentLoaded', () => {
  initProjectSection();
  renderCareer();
  initSkillsTabs();

  // ... rest of init
  const newFadeElements = document.querySelectorAll('.timeline-item.fade-in, .cert-card.fade-in');
  // Check if observer is defined (usually global)
  if (typeof observer !== 'undefined') {
    newFadeElements.forEach((el, index) => {
      observer.observe(el);
    });
  }
});


// ===================================
// Project Modal System
// ===================================
function showProjectModal(projectId) {
  const project = projectData[projectId];
  if (!project) return;

  const modal = document.getElementById('projectModal');
  const modalContent = document.getElementById('modalContent');

  // Calculate gallery pages
  const totalPages = project.images ? project.images.length : 0;

  // 모달 콘텐츠 생성 (Split View)
  modalContent.innerHTML = `
    <!-- macOS Window Header -->
    <div class="mac-modal-header">
      <div class="mac-traffic-lights">
        <div class="mac-dot mac-red" onclick="closeModal()"></div>
        <div class="mac-dot mac-yellow"></div>
        <div class="mac-dot mac-green"></div>
      </div>
      <div class="mac-window-title">portfolio_detail_${projectId}.pdf</div>
    </div>

    <!-- Explicit Close Button (Top Right) -->
    <button class="modal-close" onclick="closeModal()">
        <i class="fas fa-times"></i>
    </button>
    
    <div class="modal-content-inner" style="padding: 40px 50px;">
      <div class="modal-header">
        <h2 class="modal-title" style="color: ${project.modalTitleColor || '#17171D'};">${project.title}</h2>
        <p class="modal-subtitle">${project.subtitle}</p>
        <div class="modal-meta">
          <span class="modal-meta-item">📅 ${project.period}</span>
          <span class="modal-meta-item">👥 ${project.team}</span>
          <span class="modal-meta-item">👤 ${project.role}</span>
          <span class="modal-meta-item">✅ ${project.status}</span>
        </div>
      </div>

      ${project.images && project.images.length > 0 ? `
        <div class="modal-gallery-wrapper" style="position: relative; margin-bottom: 30px;">
          <!-- Navigation Button: Previous -->
          <button onclick="scrollGallery(-1)" style="position: absolute; left: 10px; top: 50%; transform: translateY(-50%); z-index: 10; background: rgba(30,30,42,0.85); border: 1px solid rgba(255,255,255,0.12); border-radius: 50%; width: 40px; height: 40px; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,0.4); display: flex; align-items: center; justify-content: center; font-size: 1.2rem; color: #F2F2F5; backdrop-filter: blur(4px);">❮</button>
          
          <div class="modal-gallery-container" id="modalGallery" style="display: flex; gap: 16px; overflow-x: auto; padding: 10px 0; scroll-snap-type: x mandatory; scroll-behavior: smooth; scrollbar-width: none; -ms-overflow-style: none;">
            ${project.images.map(imgSrc => {
    // Fixed height, natural width (capped to the wrapper) — no letterbox bars,
    // whatever the image's own aspect ratio is (portrait phone shots, 16:9 slides, etc.)
    const isVideo = imgSrc.toLowerCase().endsWith('.mp4');
    const commonStyle = `flex: 0 0 auto; height: 500px; width: auto; max-width: 100%; object-fit: contain; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.3); scroll-snap-align: start;`;

    if (isVideo) {
      return `<video src="${imgSrc}" autoplay loop muted playsinline style="${commonStyle}"></video>`;
    } else {
      return `<img src="${imgSrc}" alt="${project.title} screenshot" style="${commonStyle}">`;
    }
  }).join('')}
          </div>
  
          <!-- Navigation Button: Next -->
          <button onclick="scrollGallery(1)" style="position: absolute; right: 10px; top: 50%; transform: translateY(-50%); z-index: 10; background: rgba(30,30,42,0.85); border: 1px solid rgba(255,255,255,0.12); border-radius: 50%; width: 40px; height: 40px; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,0.4); display: flex; align-items: center; justify-content: center; font-size: 1.2rem; color: #F2F2F5; backdrop-filter: blur(4px);">❯</button>
        </div>
        <div id="galleryCounter" style="text-align: center; margin-top: -15px; margin-bottom: 25px; font-size: 0.95rem; color: #8A8A96; letter-spacing: 1px;">
          1 / ${totalPages}
        </div>
      ` : project.image ? `
        <div class="modal-project-image">
          <img src="${project.image}" alt="${project.title}" style="object-position: ${project.imagePosition || 'top'};">
        </div>
      ` : ''}
      
      <div class="modal-section">
        <h3>프로젝트 개요</h3>
        <p>${project.description}</p>
      </div>

      <div class="modal-section">
        <h3>주요 기능</h3>
        <ul>
          ${project.features.map(feature => `<li>${feature}</li>`).join('')}
        </ul>
      </div>

      <div class="modal-section">
        <h3>기술 스택</h3>
        <div class="modal-tech-stack">
          ${project.techStack.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
        </div>
      </div>

      ${(project.sections || [
        { title: '도전 과제', text: project.challenges },
        { title: '성과', text: project.results }
      ]).map(section => `
      <div class="modal-section">
        <h3>${section.title}</h3>
        <p>${section.text}</p>
        ${section.items ? `<ul>${section.items.map(item => `<li>${item}</li>`).join('')}</ul>` : ''}
      </div>
      `).join('')}

      <div class="modal-links">
        ${project.github ? `
        <a href="${project.github}" target="_blank" class="modal-link-btn modal-link-primary">
          <i class="fab fa-github"></i> ${project.githubLabel || 'GitHub 보기 →'}
        </a>
        ` : ''}
        ${project.demo ? `
          <a href="${project.demo}" target="_blank" class="modal-link-btn modal-link-secondary">
            라이브 데모 →
          </a>
        ` : ''}
        ${project.ppt ? `
          <a href="${project.ppt}" target="_blank" class="modal-link-btn modal-link-secondary">
            <i class="fas fa-file-powerpoint"></i> PPT 보기 →
          </a>
        ` : ''}
        ${project.video ? `
          <a href="${project.video}" target="_blank" class="modal-link-btn modal-link-secondary">
            <i class="fas fa-play-circle"></i> 시연 영상 보기 →
          </a>
        ` : ''}
        ${project.report ? `
          <a href="${project.report}" target="_blank" class="modal-link-btn modal-link-secondary">
            <i class="fas fa-file-alt"></i> ${project.reportLabel || '보고서 보기 →'}
          </a>
        ` : ''}
      </div>
    </div>
  `;

  // Gallery Scroll Listener
  const gallery = document.getElementById('modalGallery');
  const counter = document.getElementById('galleryCounter');
  if (gallery && counter) {
    // Hide scrollbar but keep functionality
    gallery.style.scrollbarWidth = 'none'; // Firefox

    gallery.addEventListener('scroll', () => {
      const page = Math.round(gallery.scrollLeft / gallery.clientWidth) + 1;
      counter.textContent = `${page} / ${totalPages}`;
    });
  }

  // 모달 표시
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

// 모달 닫기 함수
function closeModal() {
  const modal = document.getElementById('projectModal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// 닫기 버튼 이벤트 (Old button removal check)
// const modalCloseBtn = document.querySelector('.modal-close'); // Remvoed form HTML

// 모달 외부 클릭 시 닫기
const projectModal = document.getElementById('projectModal');
if (projectModal) {
  projectModal.addEventListener('click', function (e) {
    if (e.target === this) {
      closeModal();
    }
  });
}

// ESC 키로 모달 닫기
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    closeModal();
  }
});

// Gallery Navigation Handler
window.scrollGallery = function (direction) {
  const container = document.getElementById('modalGallery');
  if (container) {
    const scrollAmount = container.clientWidth;
    container.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
  }
};

// Video Intersection Observer
let videoObserver;

function initVideoObserver() {
  if (videoObserver) {
    videoObserver.disconnect();
  }

  const options = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1 // Optimization: Reduced threshold to 0.1 for better responsiveness
  };

  videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const video = entry.target;
      const isIntersecting = entry.isIntersecting;

      // Store state for other functions to use
      video.dataset.intersecting = isIntersecting;

      if (isIntersecting) {
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(error => {
            console.log('Autoplay prevented:', error);
            video.muted = true;
            video.play().catch(e => console.log('Retry play failed', e));
          });
        }
      } else {
        video.pause();
        video.currentTime = 0; // Reset
      }
    });
  }, options);

  const videos = document.querySelectorAll('.lazy-video');
  videos.forEach(v => videoObserver.observe(v));
}

// Ensure init is called on load for the default view
document.addEventListener('DOMContentLoaded', () => {
  // Other init functions are called in initProjectSection
  // But we need to make sure observer picks up initial videos
  setTimeout(initVideoObserver, 1000);
});


