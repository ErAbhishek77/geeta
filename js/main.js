/* ==========================================================================
   Geeta Communication & Mobile Repairing Center — Main Application Script
   Pure Vanilla JS (Zero Dependencies)
   ========================================================================== */

(function () {
  'use strict';

  const ICONS = {
    phone: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    mapPin: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    whatsapp: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
    menu: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    arrowUp: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="18 15 12 9 6 15"/></svg>'
  };

  function getLogoSVG() {
    return `
      <svg width="46" height="36" viewBox="0 0 60 44" aria-hidden="true">
        <line x1="0" y1="10" x2="10" y2="10" stroke="#66a400" stroke-width="3"/>
        <line x1="2" y1="22" x2="9" y2="22" stroke="#323232" stroke-width="3"/>
        <line x1="0" y1="34" x2="10" y2="34" stroke="#66a400" stroke-width="3"/>
        <rect x="13" y="4" width="44" height="36" rx="4" fill="#282828"/>
        <text x="35" y="29" text-anchor="middle" font-family="Montserrat, sans-serif" font-size="20" font-weight="800" fill="#ffffff">G<tspan fill="#8ce000">C</tspan></text>
      </svg>
    `;
  }

  function waUrl(message) {
    return `https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  function currentPage() {
    const path = window.location.pathname.split('/').pop();
    return path === '' ? 'index.html' : path.toLowerCase();
  }

  /* ---------- Toast Notification ---------- */
  function showToast(msg) {
    let toast = document.getElementById('gc-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'gc-toast';
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 2600);
  }
  window.GC_SHOW_TOAST = showToast;
  window.GC_WA_URL = waUrl;

  /* ---------- Shared Header ---------- */
  function renderHeader() {
    const holder = document.getElementById('site-header-holder');
    if (!holder) return;
    const page = currentPage();
    const navItems = [
      { href: 'index.html', label: 'HOME' },
      { href: 'repairs.html', label: 'REPAIRS & PRICES' },
      { href: 'accessories.html', label: 'ACCESSORIES' },
      { href: 'watches.html', label: 'WATCHES' },
      { href: 'buy-sell-phones.html', label: 'BUY/SELL PHONES' },
      { href: 'blog.html', label: 'BLOG' },
      { href: 'about.html', label: 'ABOUT & FAQ' },
      { href: 'contact.html', label: 'CONTACT' }
    ];

    holder.innerHTML = `
      <header class="site-header" id="site-header">
        <div class="header-top">
          <div class="container header-top-inner">
            <div class="header-top-left">
              <span class="header-meta-item">${ICONS.mapPin} ${SHOP_CONFIG.city}</span>
              <span class="header-meta-item">${ICONS.phone} <a href="tel:${SHOP_CONFIG.phonePrimaryRaw}">${SHOP_CONFIG.phonePrimary}</a> / <a href="tel:${SHOP_CONFIG.phoneSecondaryRaw}">${SHOP_CONFIG.phoneSecondaryRaw}</a></span>
            </div>
            <div class="header-top-right">
              <a href="tel:${SHOP_CONFIG.phonePrimaryRaw}" class="btn btn-outline btn-sm">CALL NOW</a>
              <a href="${waUrl('Hello Geeta Communication, I have an enquiry about mobile repair / accessories.')}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">WHATSAPP</a>
            </div>
          </div>
        </div>
        <div class="header-main">
          <div class="container header-main-inner">
            <a href="index.html" class="brand-logo" aria-label="Geeta Communication Home">
              ${getLogoSVG()}
              <span class="brand-wordmark">
                <span class="brand-name">Geeta Communication</span>
                <span class="brand-sub">${SHOP_CONFIG.tagline} • Bakshi Ka Talab</span>
              </span>
            </a>
            <button class="mobile-menu-toggle" id="mobile-menu-toggle" aria-label="Toggle Menu" aria-expanded="false">
              ${ICONS.menu}
            </button>
            <nav class="main-nav" id="main-nav" aria-label="Main Navigation">
              ${navItems.map(item => `<a href="${item.href}" class="${page === item.href ? 'active' : ''}">${item.label}</a>`).join('')}
            </nav>
          </div>
        </div>
      </header>
    `;

    const toggle = document.getElementById('mobile-menu-toggle');
    const nav = document.getElementById('main-nav');
    if (toggle && nav) {
      toggle.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(open));
      });
    }

    const header = document.getElementById('site-header');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 30) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    }, { passive: true });
  }

  /* ---------- Shared 5-Column Footer ---------- */
  function renderFooter() {
    const holder = document.getElementById('site-footer-holder');
    if (!holder) return;

    holder.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-col">
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;">
                ${getLogoSVG()}
              </div>
              <p style="font-size:13px;color:var(--text-muted);margin-bottom:8px;">
                Trusted local mobile repairing center, accessories, smartwatches, and old phone buy/sell/exchange shop in Bakshi Ka Talab, Lucknow.
              </p>
              <p style="font-size:12.5px;font-weight:700;color:var(--primary);">"${SHOP_CONFIG.tagline}"</p>
              <div class="social-links">
                <a href="${waUrl('Hello Geeta Communication!')}" target="_blank" rel="noopener" aria-label="WhatsApp">${ICONS.whatsapp}</a>
                <a href="tel:${SHOP_CONFIG.phonePrimaryRaw}" aria-label="Call Primary">${ICONS.phone}</a>
                <a href="${SHOP_CONFIG.mapsUrl}" target="_blank" rel="noopener" aria-label="Google Maps">${ICONS.mapPin}</a>
              </div>
            </div>
            <div class="footer-col">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="index.html">Home</a></li>
                <li><a href="repairs.html">Repairs &amp; Prices</a></li>
                <li><a href="accessories.html">Accessories</a></li>
                <li><a href="watches.html">Watches</a></li>
                <li><a href="buy-sell-phones.html">Buy / Sell Old Phones</a></li>
                <li><a href="blog.html">Blog</a></li>
                <li><a href="about.html">About &amp; FAQ</a></li>
                <li><a href="contact.html">Contact</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>Popular Services</h4>
              <ul>
                <li><a href="repairs.html">Screen Folder Replacement</a></li>
                <li><a href="repairs.html">Battery Replacement</a></li>
                <li><a href="repairs.html">Water Damage Repair</a></li>
                <li><a href="repairs.html">Software Update</a></li>
                <li><a href="buy-sell-phones.html">Old Phone Exchange</a></li>
                <li><a href="accessories.html">SIM &amp; Recharge</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>Accessories &amp; More</h4>
              <ul>
                <li><a href="accessories.html">Tempered Glass</a></li>
                <li><a href="accessories.html">Mobile Covers &amp; Skins</a></li>
                <li><a href="accessories.html">Fast Chargers</a></li>
                <li><a href="accessories.html">Headphones &amp; Speakers</a></li>
                <li><a href="watches.html">Smartwatches</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>Connect With Us</h4>
              <p style="font-size:13px;margin-bottom:8px;">${SHOP_CONFIG.address}</p>
              <p style="font-size:13px;font-weight:600;"><a href="tel:${SHOP_CONFIG.phonePrimaryRaw}">${SHOP_CONFIG.phonePrimary}</a></p>
              <p style="font-size:13px;font-weight:600;margin-bottom:8px;"><a href="tel:${SHOP_CONFIG.phoneSecondaryRaw}">${SHOP_CONFIG.phoneSecondary}</a></p>
              <p style="font-size:12px;color:var(--text-muted);">${SHOP_CONFIG.timings}</p>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <div class="container footer-bottom-inner">
            <span>copyright &copy; 2026 Geeta Communication, Bakshi Ka Talab. All Rights Reserved.</span>
            <span>${SHOP_CONFIG.serviceMode}</span>
          </div>
        </div>
      </footer>
      <a href="${waUrl('Hello Geeta Communication, I want to enquire about your services.')}" target="_blank" rel="noopener" class="floating-wa" aria-label="Chat on WhatsApp">
        ${ICONS.whatsapp}
      </a>
      <button class="back-to-top" id="back-to-top" aria-label="Back to Top">
        <svg class="progress-ring" width="44" height="44" viewBox="0 0 44 44">
          <circle cx="22" cy="22" r="20" stroke="rgba(255,255,255,0.2)" stroke-width="2.5" fill="none"/>
          <circle id="progress-ring-circle" cx="22" cy="22" r="20" stroke="#66a400" stroke-width="2.5" fill="none" stroke-dasharray="125.6" stroke-dashoffset="125.6"/>
        </svg>
        ${ICONS.arrowUp}
      </button>
    `;

    const backBtn = document.getElementById('back-to-top');
    const ring = document.getElementById('progress-ring-circle');
    const circumference = 2 * Math.PI * 20;

    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
      if (ring) ring.style.strokeDashoffset = String(circumference * (1 - progress));
      if (backBtn) backBtn.classList.toggle('show', scrollTop > 280);
    }, { passive: true });

    if (backBtn) {
      backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }
  }

  /* ---------- Scroll Reveal & Underlines ---------- */
  function initScrollReveals() {
    const items = document.querySelectorAll('.reveal, .heading-underline');
    if (!('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('in-view'));
      return;
    }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    items.forEach(el => obs.observe(el));
  }

  /* ---------- Animated Counters ---------- */
  function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length || !('IntersectionObserver' in window)) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.counter, 10);
        const suffix = el.dataset.suffix || '';
        const duration = 1200;
        const start = performance.now();
        function step(now) {
          const p = Math.min((now - start) / duration, 1);
          const val = Math.floor(p * target);
          el.textContent = val.toLocaleString('en-IN') + suffix;
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        obs.unobserve(el);
      });
    }, { threshold: 0.3 });
    counters.forEach(c => obs.observe(c));
  }

  /* ---------- Hero Carousel ---------- */
  function initHeroSlider() {
    const slider = document.querySelector('.hero-slider');
    if (!slider) return;
    const slides = slider.querySelectorAll('.hero-slide');
    const dots = slider.querySelectorAll('.hero-dot');
    const prev = slider.querySelector('.hero-prev');
    const next = slider.querySelector('.hero-next');
    const progress = slider.querySelector('.hero-progress');
    let index = 0;
    let timer;

    function resetProgress() {
      if (!progress) return;
      progress.classList.remove('animating');
      void progress.offsetWidth;
      progress.classList.add('animating');
    }

    function showSlide(i) {
      index = (i + slides.length) % slides.length;
      slides.forEach((s, idx) => s.classList.toggle('active', idx === index));
      dots.forEach((d, idx) => d.classList.toggle('active', idx === index));
      resetProgress();
      clearTimeout(timer);
      timer = setTimeout(() => showSlide(index + 1), 5500);
    }

    if (prev) prev.addEventListener('click', () => showSlide(index - 1));
    if (next) next.addEventListener('click', () => showSlide(index + 1));
    dots.forEach((d, idx) => d.addEventListener('click', () => showSlide(idx)));
    showSlide(0);
  }

  /* ---------- Interactive Before/After Comparison Slider ---------- */
  function initCompareSlider() {
    const container = document.getElementById('compare-container');
    if (!container) return;
    const before = container.querySelector('.compare-before');
    const handle = container.querySelector('.compare-handle');
    let dragging = false;

    function setPos(clientX) {
      const rect = container.getBoundingClientRect();
      let pct = ((clientX - rect.left) / rect.width) * 100;
      pct = Math.max(8, Math.min(92, pct));
      before.style.width = pct + '%';
      handle.style.left = pct + '%';
    }

    container.addEventListener('mousedown', (e) => { dragging = true; setPos(e.clientX); });
    window.addEventListener('mousemove', (e) => { if (dragging) setPos(e.clientX); });
    window.addEventListener('mouseup', () => { dragging = false; });

    container.addEventListener('touchstart', (e) => { dragging = true; setPos(e.touches[0].clientX); }, { passive: true });
    window.addEventListener('touchmove', (e) => { if (dragging) setPos(e.touches[0].clientX); }, { passive: true });
    window.addEventListener('touchend', () => { dragging = false; });
  }

  /* ---------- FAQ Accordion ---------- */
  function initAccordions() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.faq-question');
      if (!btn) return;
      const item = btn.closest('.faq-item');
      item.classList.toggle('open');
    });
  }

  /* ---------- Generic Enquiry Form -> WhatsApp ---------- */
  function initEnquiryForms() {
    document.querySelectorAll('[data-wa-form]').forEach(form => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = new FormData(form);
        const lines = ['Hello Geeta Communication (BKT), I have an enquiry:'];
        for (const [k, v] of data.entries()) {
          if (v && v.toString().trim()) lines.push(`${k}: ${v.toString().trim()}`);
        }
        window.open(waUrl(lines.join('\n')), '_blank', 'noopener');
        showToast('Opening WhatsApp with your enquiry ✓');
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderHeader();
    renderFooter();
    initHeroSlider();
    initCompareSlider();
    initScrollReveals();
    initCounters();
    initAccordions();
    initEnquiryForms();
  });
})();
