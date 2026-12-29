// project.html?id=... 에 맞는 프로젝트를 js/projects-data.js에서 찾아 그린다.
(function () {
  const root = document.getElementById('project');
  const id = new URLSearchParams(location.search).get('id');
  const index = projectData.findIndex(p => p.id === id);

  if (index === -1) {
    root.innerHTML = '<p>프로젝트를 찾을 수 없습니다. <a class="pj-text-link" href="index.html#projects">전체 프로젝트 보기</a></p>';
    return;
  }

  // 첫 화면으로 돌아갈 때 이 프로젝트 위치를 찾는 데 쓴다
  sessionStorage.setItem('lastProject', id);

  const p = projectData[index];
  const next = projectData[(index + 1) % projectData.length];
  document.title = `${p.title} | 박소희`;

  const media = (src, alt) => src.endsWith('.mp4')
    ? `<video src="${src}#t=0.1" controls muted playsinline preload="metadata"></video>`
    : `<img src="${src}" alt="${alt}" loading="lazy">`;

  // 문제 설명에 이미 나온 이미지는 아래 화면 모음에서 뺀다
  const shown = new Set(p.cases.map(c => c.image));
  const screens = p.images.filter(src => !shown.has(src));

  root.innerHTML = `
    <header class="pj-head">
      <h1>${p.title.split(' — ')[0]}</h1>
      <p class="pj-desc">${p.oneLiner}</p>
      <p class="pj-meta">${p.period}<br>${p.team}</p>
      <div class="pj-links">
        ${p.links.map(l => `<a href="${l.url}" target="_blank" rel="noopener">${l.label} ↗</a>`).join('')}
      </div>
    </header>

    ${p.metrics ? `
    <ul class="pj-metrics">
      ${p.metrics.map(m => `<li><strong>${m.value}</strong>${m.label}</li>`).join('')}
    </ul>` : ''}

    ${p.cases.map(c => `
    <section class="pj-case">
      <h2>${c.title}</h2>
      ${c.note ? `<p class="pj-note">${c.note}</p>` : ''}
      <dl class="pj-change">
        <div>
          ${c.shots ? media(c.shots.before, '고치기 전 화면') : ''}
          <dt>전</dt><dd>${c.problem}</dd>
        </div>
        <div class="pj-change-after">
          ${c.shots ? media(c.shots.after, '고친 뒤 화면') : ''}
          <dt>후</dt><dd>${c.result}</dd>
        </div>
      </dl>
      <div class="pj-how">
        <h3>이렇게 해결했습니다</h3>
        <p>${c.action}</p>
      </div>
      ${c.image ? `
      <figure class="pj-figure${c.tall ? ' pj-figure-tall' : ''}">
        ${media(c.image, c.title)}
        ${c.caption ? `<figcaption>${c.caption}</figcaption>` : ''}
      </figure>` : ''}
    </section>`).join('')}

    <section class="pj-info">
      <div>
        <h2>맡은 역할</h2>
        <ul>${p.myRole.map(r => `<li>${r}</li>`).join('')}</ul>
      </div>
      <div>
        <h2>주요 기능과 기술</h2>
        <ul>${p.features.map(f => `<li>${f}</li>`).join('')}</ul>
        <p class="pj-tech">${p.techStack.join(' · ')}</p>
        ${p.notice ? `<p class="pj-notice">${p.notice}</p>` : ''}
      </div>
    </section>

    ${screens.length ? `
    <section class="pj-screens">
      <h2>화면</h2>
      <div class="pj-screen-grid">
        ${screens.map((src, i) => media(src, `${p.title} 화면 ${i + 1}`)).join('')}
      </div>
    </section>` : ''}

    <nav class="pj-next">
      <a href="index.html#projects">← 전체 프로젝트</a>
      <a href="project.html?id=${next.id}">다음: ${next.title} →</a>
    </nav>`;
})();
