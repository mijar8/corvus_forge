/**
 * CORVUS FORGE — Main Application Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  // 0. Smooth scroll for navigation links (native, zero libraries)
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId && targetId !== '#') {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const navOffset = 70;
          const targetPos = target.getBoundingClientRect().top + window.scrollY - navOffset;
          window.scrollTo({ top: targetPos, behavior: 'smooth' });
        }
      }
    });
  });

  // 1. Navbar glass background on scroll
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav?.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  // 2. Scroll reveal animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  // 3. Interactive portfolio split showcase
  const WEB_PROJECTS = [
    {
      tab: 'DKLVE Fit',
      title: 'DKLVE Fit — Personal Coaching Website',
      tags: 'Landing Page · UI/UX · Multilingual',
      desc: 'Commercial coaching platform for a personal trainer and rehab specialist — bold typography, clear booking funnel, and 3 languages.',
      url: 'https://dklve-fit.com/?lang=en',
      domain: 'dklve-fit.com',
      img: './assets/dklve.webp',
    },
    {
      tab: "Molly's Nails",
      title: "Molly's Nails — Beauty Studio Concept",
      tags: 'Editorial Design · Online Booking · Concept',
      desc: 'Concept website for a beauty studio in Germany with integrated online booking, work gallery, and clean editorial typography.',
      url: 'https://nailsmollys.netlify.app/',
      domain: 'nailsmollys.netlify.app',
      img: './assets/nailsmollys.webp',
    },
    {
      tab: '3D iPhone 16 Pro',
      title: 'iPhone 16 Pro — 3D Interactive Concept',
      tags: '3D Scrollytelling · Interactive · Concept',
      desc: 'Experimental concept site featuring scroll-driven 3D iPhone animation, retro-pixel typography, and fluid motion physics.',
      url: 'https://stupendous-bavarois-b1b8f1.netlify.app/',
      domain: 'stupendous-bavarois-b1b8f1.netlify.app',
      img: './assets/iphone3d.webp',
    },
    {
      tab: 'Calyx Web',
      title: 'Calyx — Product Landing Page',
      tags: 'App Showcase · Dark UI · Fitness Ecosystem',
      desc: 'Official product website for the Calyx mobile fitness app — feature showcase, interactive screens, and Google Play launch funnel.',
      url: 'https://calyx-app.com/',
      domain: 'calyx-app.com',
      img: './assets/calyxweb.webp',
    },
  ];

  let activeWebIndex = 0;
  const listWrap = document.getElementById('webList');
  const slidesWrap = document.getElementById('webStageSlides');
  const urlText = document.getElementById('webUrlText');
  const stageLink = document.getElementById('webStageLink');
  const projTitle = document.getElementById('webProjTitle');
  const bottomCta = document.getElementById('webBottomCta');

  const selectWebProject = (index) => {
    activeWebIndex = (index + WEB_PROJECTS.length) % WEB_PROJECTS.length;
    const p = WEB_PROJECTS[activeWebIndex];

    listWrap?.querySelectorAll('.web-row').forEach((row, i) => {
      const active = i === activeWebIndex;
      row.classList.toggle('active', active);
      row.querySelector('.web-row-btn')?.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    slidesWrap?.querySelectorAll('img').forEach((img, i) => {
      img.classList.toggle('is-active', i === activeWebIndex);
    });

    if (urlText) urlText.textContent = p.domain;
    if (stageLink) stageLink.href = p.url;
    if (bottomCta) bottomCta.href = p.url;
    if (projTitle) projTitle.textContent = p.title;
  };

  if (listWrap && slidesWrap) {
    slidesWrap.innerHTML = '';
    WEB_PROJECTS.forEach((p, i) => {
      const img = document.createElement('img');
      img.src = p.img;
      img.alt = p.title;
      img.decoding = 'async';
      if (i === 0) img.classList.add('is-active');
      slidesWrap.append(img);
    });

    listWrap.innerHTML = '';
    WEB_PROJECTS.forEach((p, i) => {
      const row = document.createElement('div');
      row.className = 'web-row' + (i === 0 ? ' active' : '');
      const num = String(i + 1).padStart(2, '0');

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'web-row-btn';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      btn.innerHTML = `
        <div class="web-row-head">
          <div class="web-row-left">
            <span class="web-row-num">${num}</span>
            <span class="web-row-title">${p.tab}</span>
          </div>
          <span class="web-row-arrow" aria-hidden="true">↗</span>
        </div>
      `;

      const details = document.createElement('div');
      details.className = 'web-row-tags-wrap';
      details.innerHTML = `
        <div class="web-row-tags-inner">
          <p class="web-row-tags">${p.desc}</p>
          <div class="web-mobile-preview">
            <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="web-mobile-img-link" aria-label="${p.title}">
              <img src="${p.img}" alt="${p.title}" loading="lazy" decoding="async" />
            </a>
            <div class="web-mobile-meta">
              <span>${p.tags}</span>
              <a href="${p.url}" target="_blank" rel="noopener noreferrer">${p.domain} ↗</a>
            </div>
          </div>
        </div>
      `;

      btn.addEventListener('click', () => selectWebProject(i));
      btn.addEventListener('mouseenter', () => {
        if (window.matchMedia('(hover: hover)').matches) selectWebProject(i);
      });

      row.append(btn, details);
      listWrap.append(row);
    });

    selectWebProject(0);
  }

  // 4. Smooth cursor glow
  const glow = document.getElementById('cursor-glow');
  if (glow) {
    let cx = window.innerWidth / 2, cy = window.innerHeight / 2, tx = cx, ty = cy;
    window.addEventListener('touchstart', () => glow.style.display = 'none', { once: true });
    window.addEventListener('mousemove', (e) => { tx = e.clientX; ty = e.clientY; }, { passive: true });
    const animCursor = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      glow.style.left = `${cx}px`;
      glow.style.top = `${cy}px`;
      requestAnimationFrame(animCursor);
    };
    animCursor();
  }

  // 5. Cookie consent banner
  const cookieBanner = document.getElementById('cookie-banner');
  if (cookieBanner && !localStorage.getItem('corvus-cookie-consent')) {
    setTimeout(() => cookieBanner.classList.add('cookie-visible'), 1500);
    document.getElementById('cookie-accept')?.addEventListener('click', () => {
      localStorage.setItem('corvus-cookie-consent', 'accepted');
      cookieBanner.classList.remove('cookie-visible');
    });
    document.getElementById('cookie-decline')?.addEventListener('click', () => {
      localStorage.setItem('corvus-cookie-consent', 'declined');
      cookieBanner.classList.remove('cookie-visible');
    });
  }

  // 6. Dynamic available spots
  const spots = document.getElementById('dynamic-spots');
  if (spots) {
    const d = new Date();
    const month = new Date(d.getFullYear(), d.getMonth() + (d.getDate() >= 20 ? 1 : 0), 1)
      .toLocaleString('en-US', { month: 'long' });
    spots.textContent = `4/5 spots for ${month}`;
  }
});
