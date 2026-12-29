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

/* ===================================
   Career Data & Renderer
   =================================== */
const careerData = {
  timeline: [
    {
      date: "2026.11 - 2027.01 (수료 예정)",
      title: "K-뉴딜아카데미 HINT 2기 · 모빌리티 AI",
      company: "현대자동차그룹",
      details: ["프레스 설비 보전 트래커와 학습 기록 자동화 웹앱을 직접 제작", "임베디드 실습: C 언어, TC275 보드의 타이머 · 인터럽트 · PWM 제어", "자동차공학, 차량 소프트웨어 테스팅, AUTOSAR 학습", "HINT 공식 앰배서더: 교육 과정 후기 콘텐츠 제작"]
    },
    {
      date: "2026.06 - 2026.08",
      title: "청년일경험 프로젝트",
      company: "커넥팅더닷츠 주식회사",
      details: ["고객 인터뷰 총괄: 보호자 5명 심층 인터뷰", "째깍섬 상세페이지 개선 화면 5종 설계 (4인 팀, 8주)", "기존 화면과 비교한 투표에서 5종 중 4종 채택", "회사 디자인시스템 가이드에 맞춰 화면 재구성"]
    },
    {
      date: "2025.03 - 2026.01",
      title: "클라우드 활용 풀스택 개발 과정",
      company: "한국정보교육원",
      details: ["Java Spring & React 기반 웹 애플리케이션 개발", "클라우드 인프라 구축 및 배포 실습", "팀 프로젝트 리딩 및 애자일 협업 경험"]
    },
    {
      date: "2022.03 - 2026.02",
      title: "컴퓨터공학과 학사",
      company: "대진대학교",
      details: ["전공 심화 학습: 자료구조, 알고리즘, 소프트웨어공학", "INOSIF 영상동아리 회장 (2025): 동아리 운영 및 콘텐츠 기획 총괄", "컴퓨터공학 과학생회 임원 (2022): 학과 행사 기획 및 학생 복지 증진 활동"]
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
// Project Section Renderer (내용은 js/projects-data.js)
// ===================================
function renderProjects() {
  const mainList = document.getElementById('project-list');
  const subList = document.getElementById('project-sublist');
  if (!mainList || !subList) return;

  mainList.innerHTML = projectData.filter(p => !p.sub).map(p => {
    const [name, kind] = p.title.split(' — ');
    return `
    <article class="pj-card fade-in" data-id="${p.id}">
      <img class="pj-card-img" src="${p.image}" alt="" loading="lazy">
      <div class="pj-card-body">
        <h3 class="pj-card-title"><a href="project.html?id=${p.id}">${name}</a></h3>
        ${kind ? `<p class="pj-card-kind">${kind}</p>` : ''}
        <p class="pj-card-desc">${p.oneLiner}</p>
        <dl class="pj-facts">
          <div><dt>역할</dt><dd>${p.role}</dd></div>
          <div><dt>기간</dt><dd>${p.period}</dd></div>
          <div><dt>기술</dt><dd>${p.techStack.slice(0, 4).join(', ')}</dd></div>
        </dl>
        <p class="pj-card-solved">${p.headline}</p>
      </div>
    </article>`;
  }).join('');

  subList.innerHTML = projectData.filter(p => p.sub).map(p => `
    <article class="pj-sub fade-in" data-id="${p.id}">
      <img class="pj-sub-img" src="${p.image}" alt="" loading="lazy">
      <h4 class="pj-sub-headline"><a href="project.html?id=${p.id}">${p.title.split(' — ')[0]}</a></h4>
      <p class="pj-card-meta">${p.headline}</p>
    </article>`).join('');

  document.querySelectorAll('.pj-card, .pj-sub').forEach(el => observer.observe(el));
  returnToLastProject();
}

// 프로젝트 페이지에서 돌아오면 방금 본 프로젝트 카드 위치에서 다시 시작한다
function returnToLastProject() {
  const id = sessionStorage.getItem('lastProject');
  sessionStorage.removeItem('lastProject');
  const nav = performance.getEntriesByType('navigation')[0];
  const isBack = nav && nav.type === 'back_forward';
  const card = id && document.querySelector(`[data-id="${id}"]`);
  if (!card || (!isBack && location.hash !== '#projects')) return;

  history.scrollRestoration = 'manual';
  const jump = () => card.scrollIntoView({ behavior: 'instant', block: 'center' });
  jump();
  // 이미지와 글꼴이 모두 들어온 뒤 한 번 더 맞춘다
  window.addEventListener('load', () => {
    jump();
    setTimeout(() => { history.scrollRestoration = 'auto'; }, 0);
  }, { once: true });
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
  renderProjects();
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
