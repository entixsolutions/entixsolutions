/* ==========================================================================
   ENTIX SOLUTIONS — Core Bilingual & Interactive Application Engine
   Pure Vanilla JS · Zero Build Step · Driven by /data/site-data.json
   ========================================================================== */

(function () {
  'use strict';

  const STATE = {
    lang: 'en',
    data: null,
    activeProductCategory: 'all',
    productSearchQuery: '',
    activeProjectCategory: 'all',
    filteredProjects: [],
    lightboxIndex: -1,
    reviewSlideIndex: 0
  };

  // Page-specific localized SEO metadata
  const PAGE_META = {
    home: {
      en: {
        title: 'Entix Solutions | Engineered Access Control, Perimeter Security & Warehouse Systems — Al Khobar, KSA',
        desc: 'Entix Solutions Company (LLC) in Al Khobar, Saudi Arabia delivers vehicle & pedestrian access control, crash-rated road blockers, bollards, industrial doors, loading docks, warehouse racking, and forklift safety systems across KSA & GCC.'
      },
      ar: {
        title: 'شركة إنتيكس سوليشنز | أنظمة التحكم بالدخول وحماية المحيط والأبواب الصناعية والمستودعات — الخبر، السعودية',
        desc: 'شركة إنتيكس سوليشنز بالخبر، المملكة العربية السعودية — حلول هندسية متكاملة لأنظمة دخول المركبات والأفراد، مصدات الطرق والأعمدة الهيدروليكية، الأبواب الصناعية، أرصفة التحميل، أرفف المستودعات وسلامة بيئة العمل.'
      }
    },
    products: {
      en: {
        title: 'Product Catalog & Technical Brochures | Entix Solutions — Saudi Arabia',
        desc: 'Explore 22 engineered industrial access, perimeter security, loading dock, warehouse racking, and workplace safety systems with downloadable PDF technical datasheets from Entix Solutions, Al Khobar KSA.'
      },
      ar: {
        title: 'كتالوج المنتجات والنشرات الفنية | شركة إنتيكس سوليشنز — المملكة العربية السعودية',
        desc: 'تصفّح 22 منظومة متخصصة في أنظمة الدخول وحماية المحيط والأبواب الصناعية وأرصفة التحميل وأرفف المستودعات وسلامة الرافعات مع نشرات فنية PDF قابلة للتحميل.'
      }
    },
    projects: {
      en: {
        title: 'Completed Projects & Verified Client Reviews | Entix Solutions KSA',
        desc: 'View completed perimeter protection, optical speed gate, loading bay, cold-storage rapid door, warehouse racking, and polymer safety installations across Al Khobar, Dammam, Jubail, Riyadh, and Jeddah.'
      },
      ar: {
        title: 'معرض المشاريع المنفذة وتقييمات العملاء | شركة إنتيكس سوليشنز',
        desc: 'اطلع على مشاريعنا المنفذة في حماية المحيط وبوابات الدخول وأرصفة التحميل وأرفف المستودعات وحواجز السلامة في الخبر والدمام والجبيل والرياض وجدة.'
      }
    },
    'arm-barrier': {
      en: {
        title: 'Entix Manufactured Automatic Arm Barrier (Straight & Folding) | Entix Solutions KSA',
        desc: 'Own-brand heavy-duty automatic Arm Barrier manufactured by Entix Solutions in Saudi Arabia. Brushless 24V drive, 1.5s rapid cycle, 3m-6m straight or 90-degree folding boom, IP55 +65°C rated.'
      },
      ar: {
        title: 'حاجز الذراع الأوتوماتيكي من تصنيع Entix | شركة إنتيكس سوليشنز السعودية',
        desc: 'حاجز الذراع الأوتوماتيكي المصنّع بعلامة Entix التجارية في السعودية — محرك Brushless بدون فحمات، فتح سريع 1.5 ثانية، ذراع مستقيم أو مفصلي قابل للطي، حماية IP55 حتى +65°C.'
      }
    },
    contact: {
      en: {
        title: 'Contact, Request a Quote & Official Saudi Corporate Credentials | Entix Solutions',
        desc: 'Request a commercial quotation, on-site survey, or AMC proposal from Entix Solutions in Al Khobar, KSA. Verified Saudi CR 7053255969, VAT 314542042500003, National Address EKJB7890.'
      },
      ar: {
        title: 'تواصل معنا، اطلب عرض سعر والبيانات النظامية الرسمية | شركة إنتيكس سوليشنز',
        desc: 'اطلب عرض سعر تجاري أو معاينة ميدانية أو عقد صيانة سنوي من مقرنا الرئيسي في الخبر. السجل التجاري 7053255969 والرقم الضريبي 314542042500003.'
      }
    }
  };

  /* --------------------------------------------------------------------------
     Utilities
     -------------------------------------------------------------------------- */
  function t(key) {
    const dict = (window.ENTIX_I18N && window.ENTIX_I18N[STATE.lang]) || {};
    return dict[key] !== undefined ? dict[key] : key;
  }

  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getInitialLanguage() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    if (urlLang === 'ar' || urlLang === 'en') return urlLang;
    try {
      const saved = localStorage.getItem('entix_lang');
      if (saved === 'ar' || saved === 'en') return saved;
    } catch (_) {}
    return 'en';
  }

  function getPageId() {
    return document.body.getAttribute('data-page') || 'home';
  }

  function renderStars(count) {
    const n = Math.max(1, Math.min(5, Number(count) || 5));
    let html = '<div class="inline-flex items-center gap-0.5 text-[#E9BD20]" aria-label="' + n + ' out of 5 stars">';
    for (let i = 0; i < 5; i++) {
      html += `<svg class="w-4 h-4 ${i < n ? 'fill-current' : 'fill-[#333333]'}" viewBox="0 0 20 20" aria-hidden="true"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>`;
    }
    html += '</div>';
    return html;
  }

  function showToast(msg) {
    let toast = document.getElementById('entix-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'entix-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      toast.className = 'copy-toast fixed bottom-6 inset-inline-end-6 z-[90] px-4 py-3 bg-[#E9BD20] text-[#111111] font-bold text-sm shadow-2xl border border-[#FACC15] flex items-center gap-2 opacity-0 translate-y-2 pointer-events-none';
      toast.style.right = STATE.lang === 'ar' ? 'auto' : '1.5rem';
      toast.style.left = STATE.lang === 'ar' ? '1.5rem' : 'auto';
      document.body.appendChild(toast);
    }
    toast.style.right = STATE.lang === 'ar' ? 'auto' : '1.5rem';
    toast.style.left = STATE.lang === 'ar' ? '1.5rem' : 'auto';
    toast.innerHTML = `<svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg><span>${escHtml(msg)}</span>`;
    requestAnimationFrame(() => {
      toast.classList.remove('opacity-0', 'translate-y-2');
      toast.classList.add('opacity-100', 'translate-y-0');
    });
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-2');
      toast.classList.remove('opacity-100', 'translate-y-0');
    }, 2400);
  }

  /* --------------------------------------------------------------------------
     Language Switching (Live, Zero-Reload, Full RTL/LTR)
     -------------------------------------------------------------------------- */
  function applyLanguage(lang, persist = true) {
    STATE.lang = lang === 'ar' ? 'ar' : 'en';
    const isAr = STATE.lang === 'ar';

    document.documentElement.lang = STATE.lang;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';

    if (persist) {
      try {
        localStorage.setItem('entix_lang', STATE.lang);
      } catch (_) {}
      // Update query param gently without reload if lang param was present
      const url = new URL(window.location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.set('lang', STATE.lang);
        window.history.replaceState({}, '', url.toString());
      }
    }

    // Update page SEO title & meta description dynamically
    const pageId = getPageId();
    if (PAGE_META[pageId] && PAGE_META[pageId][STATE.lang]) {
      document.title = PAGE_META[pageId][STATE.lang].title;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', PAGE_META[pageId][STATE.lang].desc);
    }

    // Static text bindings
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (val !== key) el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      el.setAttribute('placeholder', t(key));
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      el.setAttribute('aria-label', t(key));
    });

    // Update EN | العربية toggle buttons across desktop & mobile
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const target = btn.getAttribute('data-lang-btn');
      const active = target === STATE.lang;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      if (active) {
        btn.classList.add('bg-[#E9BD20]', 'text-[#111111]', 'font-bold');
        btn.classList.remove('text-[#A3A3A3]', 'hover:text-white');
      } else {
        btn.classList.remove('bg-[#E9BD20]', 'text-[#111111]', 'font-bold');
        btn.classList.add('text-[#A3A3A3]', 'hover:text-white');
      }
    });

    // Re-render all dynamic JSON-driven sections
    if (STATE.data) {
      hydrateCompanyCredentials();
      renderPageDynamicContent();
    }
  }

  /* --------------------------------------------------------------------------
     Hydrate Company Credentials & Global Links from site-data.json
     -------------------------------------------------------------------------- */
  function hydrateCompanyCredentials() {
    const c = STATE.data.company;
    if (!c) return;
    const lang = STATE.lang;

    document.querySelectorAll('[data-company-name]').forEach((el) => {
      el.textContent = c.name[lang];
    });
    document.querySelectorAll('[data-company-cr]').forEach((el) => {
      el.textContent = c.crNumber;
    });
    document.querySelectorAll('[data-company-vat]').forEach((el) => {
      el.textContent = c.vatNumber;
    });
    document.querySelectorAll('[data-company-short-address]').forEach((el) => {
      el.textContent = c.nationalAddress.shortAddress;
    });
    document.querySelectorAll('[data-company-address]').forEach((el) => {
      el.textContent = c.nationalAddress[lang].formatted;
    });
    document.querySelectorAll('[data-company-phone]').forEach((el) => {
      el.textContent = c.phoneDisplay;
      if (el.tagName === 'A') el.setAttribute('href', 'tel:' + c.phoneHref);
    });
    document.querySelectorAll('[data-company-email]').forEach((el) => {
      el.textContent = c.email;
      if (el.tagName === 'A') el.setAttribute('href', 'mailto:' + c.email);
    });
    document.querySelectorAll('[data-master-pdf]').forEach((el) => {
      el.setAttribute('href', c.masterCataloguePdf);
    });
    document.querySelectorAll('[data-maps-link]').forEach((el) => {
      el.setAttribute('href', c.googleMapsUrl);
    });
    document.querySelectorAll('[data-whatsapp-link]').forEach((el) => {
      el.setAttribute('href', 'https://wa.me/+966511421221');
    });

    // Update footer divisions list dynamically
    const footerDivs = document.getElementById('footer-divisions-list');
    if (footerDivs) {
      footerDivs.innerHTML = STATE.data.categories.map((cat) => `
        <li>
          <a href="./products.html?category=${encodeURIComponent(cat.id)}" class="text-sm text-[#A3A3A3] hover:text-[#E9BD20] transition-colors inline-flex items-center gap-2">
            <span class="text-[11px] font-bold text-[#E9BD20]/80 tech-mono">${escHtml(cat.code)}</span>
            <span>${escHtml(cat[lang].shortName)}</span>
          </a>
        </li>
      `).join('');
    }
  }

  /* --------------------------------------------------------------------------
     HOME PAGE RENDERERS
     -------------------------------------------------------------------------- */
  function renderHomeDivisions() {
    const container = document.getElementById('home-divisions-grid');
    if (!container) return;
    const lang = STATE.lang;

    container.innerHTML = STATE.data.categories.map((cat) => {
      const count = STATE.data.products.filter((p) => p.category === cat.id).length;
      return `
        <a href="./products.html?category=${encodeURIComponent(cat.id)}" class="entix-card rounded-2xl group flex flex-col justify-between overflow-hidden">
          <div class="card-media relative aspect-[4/3] overflow-hidden bg-[#111111] border-b border-[#2E2E2E]">
            <img src="${escHtml(cat.image)}" alt="${escHtml(cat[lang].name)}" loading="lazy" width="1200" height="896" class="w-full h-full object-cover object-center">
            <div class="absolute top-3.5 px-3.5 w-full flex items-center justify-between">
              <span class="px-3 py-1 rounded-full bg-[#111111]/85 backdrop-blur-md border border-white/15 text-[#E9BD20] text-xs font-bold tech-mono">${escHtml(cat.code)}</span>
              <span class="px-3 py-1 rounded-full bg-[#111111]/85 backdrop-blur-md border border-white/15 text-white text-xs font-semibold tech-mono">${count} ${escHtml(t('divisionSystemsCount'))}</span>
            </div>
          </div>
          <div class="p-6 flex-1 flex flex-col justify-between">
            <div>
              <h3 class="text-xl font-bold text-white group-hover:text-[#E9BD20] transition-colors mb-2.5">${escHtml(cat[lang].name)}</h3>
              <p class="text-sm text-[#A3A3A3] leading-relaxed">${escHtml(cat[lang].summary)}</p>
            </div>
            <div class="mt-6 pt-4 border-t border-[#2E2E2E] flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#E9BD20]">
              <span>${escHtml(t('divisionExplore'))}</span>
              <svg class="w-4 h-4 rtl-flip transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
            </div>
          </div>
        </a>
      `;
    }).join('');
  }

  function renderHomeFeaturedProjects() {
    const container = document.getElementById('home-featured-projects');
    if (!container) return;
    const lang = STATE.lang;
    const featured = STATE.data.projects.slice(0, 3);

    container.innerHTML = featured.map((proj) => {
      const cat = STATE.data.categories.find((c) => c.id === proj.category);
      const catLabel = cat ? cat[lang].shortName : '';
      return `
        <article class="entix-card group overflow-hidden flex flex-col">
          <a href="./projects.html?project=${encodeURIComponent(proj.id)}" class="block flex-1 flex flex-col">
            <div class="card-media relative aspect-[4/3] overflow-hidden bg-[#111111] border-b border-[#2E2E2E]">
              <img src="${escHtml(proj.image)}" alt="${escHtml(proj[lang].title)}" loading="lazy" width="960" height="716" class="w-full h-full object-cover">
              <div class="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-transparent"></div>
              <div class="absolute bottom-3 px-4 w-full flex items-center justify-between text-xs">
                <span class="px-2.5 py-1 bg-[#111111]/90 border border-[#2E2E2E] text-[#E9BD20] font-semibold">${escHtml(catLabel)}</span>
                <span class="px-2 py-1 bg-[#111111]/85 text-[#D4D4D4] tech-mono">${escHtml(proj.year)}</span>
              </div>
            </div>
            <div class="p-6 flex-1 flex flex-col justify-between">
              <div>
                <p class="text-xs font-semibold text-[#A3A3A3] mb-2 flex items-center gap-1.5">
                  <svg class="w-3.5 h-3.5 text-[#E9BD20] shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                  <span>${escHtml(proj[lang].location)}</span>
                </p>
                <h3 class="text-lg font-bold text-white group-hover:text-[#E9BD20] transition-colors mb-2 leading-snug">${escHtml(proj[lang].title)}</h3>
                <p class="text-sm text-[#A3A3A3] leading-relaxed">${escHtml(proj[lang].scope)}</p>
              </div>
            </div>
          </a>
        </article>
      `;
    }).join('');
  }

  function renderHomeReviewsSlider() {
    const track = document.getElementById('reviews-slider-track');
    const dotsWrap = document.getElementById('reviews-slider-dots');
    if (!track || !dotsWrap) return;

    const reviews = STATE.data.reviews || [];
    if (!reviews.length) return;
    const lang = STATE.lang;

    // Determine visible cards per view (1 mobile, 2 md, 3 lg)
    const perView = window.innerWidth >= 1024 ? 3 : (window.innerWidth >= 768 ? 2 : 1);
    const totalPages = Math.max(1, Math.ceil(reviews.length / perView));
    if (STATE.reviewSlideIndex >= totalPages) STATE.reviewSlideIndex = 0;

    const start = STATE.reviewSlideIndex * perView;
    const visible = reviews.slice(start, start + perView);

    track.innerHTML = visible.map((rev) => `
      <article class="entix-card p-6 sm:p-7 flex flex-col justify-between h-full">
        <div>
          <div class="flex items-center justify-between gap-2 mb-5">
            ${renderStars(rev.rating)}
            <span class="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 bg-[#111111] border border-[#2E2E2E] text-[#A3A3A3]">${escHtml(rev[lang].sector)}</span>
          </div>
          <blockquote class="text-sm sm:text-[15px] text-[#E5E5E5] leading-relaxed mb-6">
            &ldquo;${escHtml(rev[lang].quote)}&rdquo;
          </blockquote>
        </div>
        <div class="pt-4 border-t border-[#2E2E2E] flex items-end justify-between gap-3">
          <div>
            <p class="font-bold text-white text-sm">${escHtml(rev[lang].author)}</p>
            <p class="text-xs text-[#A3A3A3] mt-0.5">${escHtml(rev[lang].role)} · ${escHtml(rev[lang].company)}</p>
          </div>
          <span class="text-xs font-semibold text-[#E9BD20] shrink-0">${escHtml(rev[lang].location)}</span>
        </div>
      </article>
    `).join('');

    dotsWrap.innerHTML = Array.from({ length: totalPages }).map((_, i) => `
      <button type="button" data-review-dot="${i}" aria-label="Slide ${i + 1}" class="h-2 transition-all ${i === STATE.reviewSlideIndex ? 'w-8 bg-[#E9BD20]' : 'w-2.5 bg-[#3A3A3A] hover:bg-[#5A5A5A]'}"></button>
    `).join('');

    dotsWrap.querySelectorAll('[data-review-dot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        STATE.reviewSlideIndex = Number(btn.getAttribute('data-review-dot'));
        renderHomeReviewsSlider();
      });
    });
  }

  function initHomeReviewControls() {
    const prevBtn = document.getElementById('reviews-prev');
    const nextBtn = document.getElementById('reviews-next');
    if (!prevBtn || !nextBtn) return;

    const step = (delta) => {
      const reviews = (STATE.data && STATE.data.reviews) || [];
      const perView = window.innerWidth >= 1024 ? 3 : (window.innerWidth >= 768 ? 2 : 1);
      const totalPages = Math.max(1, Math.ceil(reviews.length / perView));
      STATE.reviewSlideIndex = (STATE.reviewSlideIndex + delta + totalPages) % totalPages;
      renderHomeReviewsSlider();
    };

    prevBtn.addEventListener('click', () => step(-1));
    nextBtn.addEventListener('click', () => step(1));

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (STATE.data && getPageId() === 'home') renderHomeReviewsSlider();
      }, 150);
    });
  }

  /* --------------------------------------------------------------------------
     PRODUCTS PAGE RENDERERS (Filter Tabs + Bilingual Live Search + Schema)
     -------------------------------------------------------------------------- */
  function renderProductFilterTabs() {
    const wrap = document.getElementById('product-filter-tabs');
    if (!wrap) return;
    const lang = STATE.lang;
    const total = STATE.data.products.length;

    const tabs = [
      { id: 'all', label: t('filterAll'), count: total },
      ...STATE.data.categories.map((cat) => ({
        id: cat.id,
        label: `${cat.code} · ${cat[lang].shortName}`,
        count: STATE.data.products.filter((p) => p.category === cat.id).length
      }))
    ];

    wrap.innerHTML = tabs.map((tab) => {
      const active = STATE.activeProductCategory === tab.id;
      return `
        <button type="button" data-prod-cat="${escHtml(tab.id)}" aria-pressed="${active ? 'true' : 'false'}" class="filter-tab px-4 py-2.5 text-xs sm:text-sm whitespace-nowrap inline-flex items-center gap-2 ${active ? 'is-active' : ''}">
          <span>${escHtml(tab.label)}</span>
          <span class="text-[11px] px-1.5 py-0.5 tech-mono ${active ? 'bg-[#111111]/20 text-[#111111]' : 'bg-[#111111] text-[#A3A3A3]'}">${tab.count}</span>
        </button>
      `;
    }).join('');

    wrap.querySelectorAll('[data-prod-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        STATE.activeProductCategory = btn.getAttribute('data-prod-cat');
        renderProductFilterTabs();
        renderProductGrid();
      });
    });
  }

  function renderProductGrid() {
    const grid = document.getElementById('products-grid');
    const counter = document.getElementById('products-count-display');
    const emptyState = document.getElementById('products-empty-state');
    if (!grid) return;

    const lang = STATE.lang;
    const q = STATE.productSearchQuery.trim().toLowerCase();

    const filtered = STATE.data.products.filter((prod) => {
      const catMatch = STATE.activeProductCategory === 'all' || prod.category === STATE.activeProductCategory;
      if (!catMatch) return false;
      if (!q) return true;

      // Bilingual search: matches EN, AR, SKU, applications, and specs simultaneously
      const haystack = [
        prod.sku,
        prod.en.title,
        prod.en.shortDesc,
        ...(prod.en.applications || []),
        ...(prod.en.specs || []),
        prod.ar.title,
        prod.ar.shortDesc,
        ...(prod.ar.applications || []),
        ...(prod.ar.specs || [])
      ].join(' ').toLowerCase();

      return haystack.includes(q);
    });

    if (counter) {
      counter.textContent = `${t('productsShowing')} ${filtered.length} ${t('productsOf')} ${STATE.data.products.length} ${t('productsUnit')}`;
    }

    if (!filtered.length) {
      grid.innerHTML = '';
      if (emptyState) emptyState.classList.remove('hidden');
      return;
    }

    if (emptyState) emptyState.classList.add('hidden');

    grid.innerHTML = filtered.map((prod) => {
      const cat = STATE.data.categories.find((c) => c.id === prod.category);
      const catLabel = cat ? `${cat.code} · ${cat[lang].shortName}` : '';
      const info = prod[lang];
      const inquireUrl = `./contact.html?category=${encodeURIComponent(prod.category)}&product=${encodeURIComponent(prod.en.title)}`;
      const isArmFlagship = prod.id === 'arm-barriers';

      return `
        <article class="entix-card flex flex-col justify-between overflow-hidden ${isArmFlagship ? 'border-[#E9BD20]/60' : ''}" data-product-id="${escHtml(prod.id)}">
          <div>
            <div class="card-media relative aspect-[4/3] overflow-hidden bg-[#111111] border-b border-[#2E2E2E]">
              <img src="${escHtml(prod.image)}" alt="${escHtml(info.title)} — ${escHtml(t('navProducts'))} Entix Solutions KSA" loading="lazy" width="960" height="716" class="w-full h-full ${isArmFlagship ? 'object-contain bg-[#2D3038]' : 'object-cover'}">
              <div class="absolute inset-0 bg-gradient-to-t from-[#111111]/75 via-transparent to-transparent"></div>
              <div class="absolute top-3 px-3 w-full flex items-center justify-between gap-2">
                <span class="px-2.5 py-1 bg-[#111111]/90 border border-[#2E2E2E] text-[#E9BD20] text-[11px] font-bold">${escHtml(catLabel)}</span>
                ${isArmFlagship
                  ? `<span class="px-2.5 py-1 bg-[#E9BD20] text-[#111111] text-[10px] font-extrabold uppercase tracking-wider">${escHtml(t('armFlagshipTag'))}</span>`
                  : `<span class="px-2 py-1 bg-[#111111]/90 border border-[#2E2E2E] text-[#D4D4D4] text-[11px] font-semibold tech-mono">${escHtml(prod.sku)}</span>`
                }
              </div>
            </div>

            <div class="p-6">
              <h2 class="text-lg sm:text-xl font-bold text-white leading-snug mb-2.5">${escHtml(info.title)}</h2>
              <p class="text-sm text-[#A3A3A3] leading-relaxed mb-5">${escHtml(info.shortDesc)}</p>

              <!-- Spec Tags -->
              <div class="flex flex-wrap gap-1.5 mb-5">
                ${(info.specs || []).map((spec) => `
                  <span class="px-2.5 py-1 text-[11px] font-semibold bg-[#111111] border border-[#2E2E2E] text-[#E5E5E5]">${escHtml(spec)}</span>
                `).join('')}
              </div>

              <!-- Key Engineering Applications -->
              <div class="pt-4 border-t border-[#2E2E2E]">
                <p class="text-[11px] font-bold uppercase tracking-wider text-[#E9BD20] mb-2.5">${escHtml(t('productAppsLabel'))}</p>
                <ul class="space-y-1.5">
                  ${(info.applications || []).map((app) => `
                    <li class="text-xs sm:text-[13px] text-[#D4D4D4] flex items-start gap-2">
                      <span class="w-1.5 h-1.5 bg-[#E9BD20] mt-1.5 shrink-0"></span>
                      <span>${escHtml(app)}</span>
                    </li>
                  `).join('')}
                </ul>
              </div>
            </div>
          </div>

          <!-- Card Actions -->
          <div class="px-6 pb-6 pt-3 flex flex-col gap-2.5">
            ${isArmFlagship ? `
              <a href="./arm-barrier.html" class="btn-gold w-full py-3 px-4 text-xs sm:text-sm inline-flex items-center justify-center gap-2">
                <span>${escHtml(t('armSpotlightCtaPage'))}</span>
                <svg class="w-4 h-4 rtl-flip" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
              </a>
            ` : `
              <a href="tel:+966511421221" class="btn-gold w-full py-3 px-4 text-xs sm:text-sm inline-flex items-center justify-center gap-2">
                <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                <span dir="ltr" class="tech-mono">${escHtml(t('productCallBtn'))}</span>
              </a>
            `}
            <a href="${escHtml(inquireUrl)}" class="btn-outline w-full py-2.5 px-4 text-xs font-semibold inline-flex items-center justify-center gap-2">
              <span>${escHtml(t('productInquireBtn'))}</span>
              <svg class="w-3.5 h-3.5 rtl-flip" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
            </a>
          </div>
        </article>
      `;
    }).join('');
  }

  function injectProductsSchema() {
    if (!STATE.data || document.getElementById('dynamic-products-schema')) return;
    const c = STATE.data.company;
    const itemList = {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      'name': 'Entix Solutions Industrial Access & Warehouse Equipment Catalog',
      'numberOfItems': STATE.data.products.length,
      'itemListElement': STATE.data.products.map((p, idx) => ({
        '@type': 'ListItem',
        'position': idx + 1,
        'item': {
          '@type': 'Product',
          'name': p.en.title,
          'sku': p.sku,
          'description': p.en.shortDesc,
          'image': c.website + '/' + p.image.replace(/^\.\//, ''),
          'brand': {
            '@type': 'Brand',
            'name': 'Entix Solutions'
          },
          'offers': {
            '@type': 'Offer',
            'availability': 'https://schema.org/InStock',
            'priceCurrency': 'SAR',
            'areaServed': 'SA',
            'seller': {
              '@type': 'Organization',
              'name': c.name.en
            }
          }
        }
      }))
    };

    const script = document.createElement('script');
    script.id = 'dynamic-products-schema';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(itemList);
    document.head.appendChild(script);
  }

  function initProductsPageControls() {
    const params = new URLSearchParams(window.location.search);
    const initialCat = params.get('category');
    if (initialCat) STATE.activeProductCategory = initialCat;

    const searchInput = document.getElementById('product-search-input');
    const clearBtn = document.getElementById('product-search-clear');
    const resetBtn = document.getElementById('products-reset-btn');

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        STATE.productSearchQuery = e.target.value;
        if (clearBtn) clearBtn.classList.toggle('hidden', !STATE.productSearchQuery);
        renderProductGrid();
      });
    }

    if (clearBtn && searchInput) {
      clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        STATE.productSearchQuery = '';
        clearBtn.classList.add('hidden');
        searchInput.focus();
        renderProductGrid();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        STATE.activeProductCategory = 'all';
        STATE.productSearchQuery = '';
        if (searchInput) searchInput.value = '';
        if (clearBtn) clearBtn.classList.add('hidden');
        renderProductFilterTabs();
        renderProductGrid();
      });
    }
  }

  /* --------------------------------------------------------------------------
     PROJECTS PAGE RENDERERS (Filterable Gallery + Lightbox + Verified Reviews)
     -------------------------------------------------------------------------- */
  function renderProjectFilterTabs() {
    const wrap = document.getElementById('project-filter-tabs');
    if (!wrap) return;
    const lang = STATE.lang;

    const tabs = [
      { id: 'all', label: t('filterAll'), count: STATE.data.projects.length },
      ...STATE.data.categories.map((cat) => ({
        id: cat.id,
        label: cat[lang].shortName,
        count: STATE.data.projects.filter((p) => p.category === cat.id).length
      }))
    ];

    wrap.innerHTML = tabs.map((tab) => {
      const active = STATE.activeProjectCategory === tab.id;
      return `
        <button type="button" data-proj-cat="${escHtml(tab.id)}" aria-pressed="${active ? 'true' : 'false'}" class="filter-tab px-4 py-2.5 text-xs sm:text-sm whitespace-nowrap inline-flex items-center gap-2 ${active ? 'is-active' : ''}">
          <span>${escHtml(tab.label)}</span>
          <span class="text-[11px] px-1.5 py-0.5 tech-mono ${active ? 'bg-[#111111]/20 text-[#111111]' : 'bg-[#111111] text-[#A3A3A3]'}">${tab.count}</span>
        </button>
      `;
    }).join('');

    wrap.querySelectorAll('[data-proj-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        STATE.activeProjectCategory = btn.getAttribute('data-proj-cat');
        renderProjectFilterTabs();
        renderProjectsGrid();
      });
    });
  }

  function renderProjectsGrid() {
    const grid = document.getElementById('projects-gallery-grid');
    if (!grid) return;
    const lang = STATE.lang;

    STATE.filteredProjects = STATE.data.projects.filter((p) =>
      STATE.activeProjectCategory === 'all' || p.category === STATE.activeProjectCategory
    );

    grid.innerHTML = STATE.filteredProjects.map((proj, idx) => {
      const cat = STATE.data.categories.find((c) => c.id === proj.category);
      const catLabel = cat ? cat[lang].shortName : '';
      const info = proj[lang];
      return `
        <article class="entix-card group overflow-hidden flex flex-col cursor-pointer" data-lightbox-open="${idx}" tabindex="0" role="button" aria-label="${escHtml(info.title)}">
          <div class="card-media relative aspect-[4/3] overflow-hidden bg-[#111111] border-b border-[#2E2E2E]">
            <img src="${escHtml(proj.image)}" alt="${escHtml(info.title)} — ${escHtml(info.location)}" loading="lazy" width="960" height="716" class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-[#111111]/15 to-transparent"></div>
            <div class="absolute top-3 px-3 w-full flex items-center justify-between">
              <span class="px-2.5 py-1 bg-[#111111]/90 border border-[#2E2E2E] text-[#E9BD20] text-[11px] font-bold">${escHtml(catLabel)}</span>
              <span class="w-8 h-8 bg-[#111111]/85 border border-[#2E2E2E] text-white group-hover:bg-[#E9BD20] group-hover:text-[#111111] transition-colors flex items-center justify-center" aria-hidden="true">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"/></svg>
              </span>
            </div>
            <div class="absolute bottom-3 px-4 w-full flex items-center justify-between text-xs text-[#E5E5E5]">
              <span>${escHtml(info.location)}</span>
              <span class="tech-mono text-[#E9BD20] font-bold">${escHtml(proj.year)}</span>
            </div>
          </div>
          <div class="p-6 flex-1 flex flex-col justify-between">
            <div>
              <p class="text-[11px] font-bold uppercase tracking-wider text-[#A3A3A3] mb-1.5">${escHtml(info.clientSector)}</p>
              <h2 class="text-lg font-bold text-white group-hover:text-[#E9BD20] transition-colors leading-snug mb-2.5">${escHtml(info.title)}</h2>
              <p class="text-sm text-[#A3A3A3] leading-relaxed">${escHtml(info.summary)}</p>
            </div>
            <div class="mt-5 pt-4 border-t border-[#2E2E2E] flex items-center justify-between text-xs font-bold text-[#E9BD20]">
              <span>${escHtml(t('projectsClickInspect'))}</span>
              <svg class="w-4 h-4 rtl-flip" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
            </div>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-lightbox-open]').forEach((card) => {
      const open = () => openLightbox(Number(card.getAttribute('data-lightbox-open')));
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function openLightbox(index) {
    const modal = document.getElementById('project-lightbox');
    if (!modal || !STATE.filteredProjects.length) return;
    STATE.lightboxIndex = (index + STATE.filteredProjects.length) % STATE.filteredProjects.length;
    updateLightboxContent();
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    const modal = document.getElementById('project-lightbox');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
    STATE.lightboxIndex = -1;
  }

  function updateLightboxContent() {
    if (STATE.lightboxIndex < 0 || !STATE.filteredProjects[STATE.lightboxIndex]) return;
    const proj = STATE.filteredProjects[STATE.lightboxIndex];
    const lang = STATE.lang;
    const info = proj[lang];
    const cat = STATE.data.categories.find((c) => c.id === proj.category);

    const img = document.getElementById('lightbox-img');
    const badge = document.getElementById('lightbox-category');
    const title = document.getElementById('lightbox-title');
    const summary = document.getElementById('lightbox-summary');
    const scope = document.getElementById('lightbox-scope-val');
    const location = document.getElementById('lightbox-location-val');
    const sector = document.getElementById('lightbox-sector-val');
    const counter = document.getElementById('lightbox-counter');
    const similarBtn = document.getElementById('lightbox-similar-btn');

    if (img) {
      img.src = proj.image;
      img.alt = info.title;
    }
    if (badge) badge.textContent = `${cat ? cat[lang].shortName : ''} · ${proj.year}`;
    if (title) title.textContent = info.title;
    if (summary) summary.textContent = info.summary;
    if (scope) scope.textContent = info.scope;
    if (location) location.textContent = info.location;
    if (sector) sector.textContent = info.clientSector;
    if (counter) counter.textContent = `${STATE.lightboxIndex + 1} / ${STATE.filteredProjects.length}`;
    if (similarBtn) {
      similarBtn.href = `./contact.html?category=${encodeURIComponent(proj.category)}&product=${encodeURIComponent(proj.en.title)}`;
    }
  }

  function initLightboxEvents() {
    const modal = document.getElementById('project-lightbox');
    if (!modal) return;
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', () => openLightbox(STATE.lightboxIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => openLightbox(STATE.lightboxIndex + 1));

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (STATE.lightboxIndex < 0) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') openLightbox(STATE.lightboxIndex + (STATE.lang === 'ar' ? -1 : 1));
      if (e.key === 'ArrowLeft') openLightbox(STATE.lightboxIndex + (STATE.lang === 'ar' ? 1 : -1));
    });
  }

  function renderProjectsReviewsGrid() {
    const grid = document.getElementById('projects-reviews-grid');
    if (!grid) return;
    const lang = STATE.lang;

    grid.innerHTML = (STATE.data.reviews || []).map((rev) => `
      <article class="entix-card p-6 sm:p-7 flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between gap-2 mb-4">
            ${renderStars(rev.rating)}
            <span class="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#E9BD20]">
              <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>
              <span>${escHtml(t('verifiedBadge'))}</span>
            </span>
          </div>
          <blockquote class="text-sm sm:text-[15px] text-[#E5E5E5] leading-relaxed mb-6">
            &ldquo;${escHtml(rev[lang].quote)}&rdquo;
          </blockquote>
        </div>
        <div class="pt-4 border-t border-[#2E2E2E]">
          <p class="font-bold text-white text-sm">${escHtml(rev[lang].author)}</p>
          <p class="text-xs text-[#A3A3A3] mt-0.5">${escHtml(rev[lang].role)}</p>
          <div class="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span class="text-[#D4D4D4] font-medium">${escHtml(rev[lang].company)}</span>
            <span class="px-2 py-0.5 bg-[#111111] border border-[#2E2E2E] text-[#E9BD20] font-semibold">${escHtml(rev[lang].sector)} · ${escHtml(rev[lang].location)}</span>
          </div>
        </div>
      </article>
    `).join('');
  }

  /* --------------------------------------------------------------------------
     CONTACT PAGE RENDERERS (Multi-Select Form + WhatsApp Builder + Copy Creds)
     -------------------------------------------------------------------------- */
  function renderContactCategoryChips() {
    const wrap = document.getElementById('quote-categories-wrap');
    if (!wrap) return;
    const lang = STATE.lang;

    // Preserve currently checked boxes across language toggle
    const checkedIds = new Set(
      Array.from(wrap.querySelectorAll('input[type="checkbox"]:checked')).map((el) => el.value)
    );

    if (!checkedIds.size) {
      const params = new URLSearchParams(window.location.search);
      const preCat = params.get('category');
      if (preCat) checkedIds.add(preCat);
    }

    wrap.innerHTML = STATE.data.categories.map((cat) => `
      <label class="category-chip cursor-pointer select-none">
        <input type="checkbox" name="product_divisions[]" value="${escHtml(cat.id)}" data-label-en="${escHtml(cat.en.name)}" data-label-ar="${escHtml(cat.ar.name)}" class="sr-only" ${checkedIds.has(cat.id) ? 'checked' : ''}>
        <span class="flex items-center gap-2 px-3.5 py-2.5 text-xs sm:text-sm bg-[#111111] border border-[#2E2E2E] text-[#D4D4D4] hover:border-[#525252] transition-colors">
          <span class="text-[11px] font-bold text-[#E9BD20] tech-mono">${escHtml(cat.code)}</span>
          <span>${escHtml(cat[lang].shortName)}</span>
        </span>
      </label>
    `).join('');
  }

  function initContactPageControls() {
    const form = document.getElementById('quote-form');
    if (!form) return;

    // Pre-fill message if navigated from a specific product/project card
    const params = new URLSearchParams(window.location.search);
    const prodParam = params.get('product');
    const msgField = document.getElementById('field-message');
    if (prodParam && msgField && !msgField.value) {
      msgField.value = STATE.lang === 'ar'
        ? `نرغب في الحصول على عرض سعر فني وتجاري لمنظومة: ${prodParam}\nالموقع والكميات التقديرية:`
        : `Requesting technical submittal & commercial quotation for: ${prodParam}\nSite location & approximate scope:`;
    }

    const buildSummaryText = () => {
      const fd = new FormData(form);
      const selectedCats = Array.from(form.querySelectorAll('input[name="product_divisions[]"]:checked'))
        .map((el) => el.getAttribute(STATE.lang === 'ar' ? 'data-label-ar' : 'data-label-en'))
        .join(', ');
      return [
        STATE.lang === 'ar' ? 'طلب عرض سعر / معاينة — إنتيكس سوليشنز' : 'Entix Solutions — Quote / Site Survey Request',
        `Name: ${fd.get('name') || '-'}`,
        `Company: ${fd.get('company') || '-'}`,
        `Phone: ${fd.get('phone') || '-'}`,
        `Email: ${fd.get('email') || '-'}`,
        `City: ${fd.get('city') || '-'}`,
        `Inquiry Type: ${fd.get('inquiry_type') || '-'}`,
        `Divisions: ${selectedCats || '-'}`,
        `Scope: ${fd.get('message') || '-'}`
      ].join('\n');
    };

    // Direct WhatsApp button inside form
    const waFormBtn = document.getElementById('form-whatsapp-btn');
    if (waFormBtn) {
      waFormBtn.addEventListener('click', () => {
        window.open('https://wa.me/+966511421221', '_blank', 'noopener');
      });
    }

    // Form submit handler (routes directly to info@entixsolutions.com + clean email/WhatsApp fallback)
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = document.getElementById('form-submit-btn');
      const statusBox = document.getElementById('form-status-box');

      const origText = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = t('formSending');
      }

      const summary = buildSummaryText();
      const waNum = STATE.data ? STATE.data.company.whatsappNumber : '966511421221';
      const emailAddr = STATE.data ? STATE.data.company.email : 'info@entixsolutions.com';

      const showResult = (isOfflineFallback) => {
        if (!statusBox) return;
        statusBox.classList.remove('hidden');
        statusBox.innerHTML = `
          <div class="p-5 bg-[#111111] border border-[#E9BD20]">
            <div class="flex items-start gap-3">
              <svg class="w-6 h-6 text-[#E9BD20] shrink-0 mt-0.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              <div class="flex-1">
                <h3 class="font-bold text-white text-base mb-1">${escHtml(t('formSuccessTitle'))}</h3>
                <p class="text-sm text-[#D4D4D4] mb-3">${escHtml(isOfflineFallback ? t('formFallbackNotice') : t('formSuccessDesc'))}</p>
                <div class="flex flex-wrap gap-2.5">
                  <a href="mailto:${emailAddr}?subject=${encodeURIComponent('RFQ / Site Survey — Entix Solutions')}&body=${encodeURIComponent(summary)}" class="btn-gold px-4 py-2 text-xs inline-flex items-center gap-2">${escHtml(t('formSendViaEmail'))}</a>
                  <a href="https://wa.me/${waNum}?text=${encodeURIComponent(summary)}" target="_blank" rel="noopener" class="btn-outline px-4 py-2 text-xs inline-flex items-center gap-2">${escHtml(t('formSendViaWhatsapp'))}</a>
                </div>
              </div>
            </div>
          </div>
        `;
        statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      };

      try {
        const fd = new FormData(form);
        const res = await fetch(form.action, {
          method: 'POST',
          body: fd,
          headers: { Accept: 'application/json' }
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && (data.success === 'true' || data.success === true || res.status === 200)) {
          form.reset();
          renderContactCategoryChips();
          showResult(false);
        } else {
          showResult(true);
        }
      } catch (_) {
        showResult(true);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = origText || t('formSubmitBtn');
        }
      }
    });

    // Copy buttons for Corporate Credentials
    document.querySelectorAll('[data-copy-target]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const targetSelector = btn.getAttribute('data-copy-target');
        const targetEl = document.querySelector(targetSelector);
        const text = targetEl ? targetEl.textContent.trim() : '';
        if (!text) return;
        try {
          await navigator.clipboard.writeText(text);
          showToast(t('credCopied'));
        } catch (_) {
          // Fallback copy
          const ta = document.createElement('textarea');
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          showToast(t('credCopied'));
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     Router & Shared Header / Mobile Menu Interactions
     -------------------------------------------------------------------------- */
  /* --------------------------------------------------------------------------
     Scroll Animations, Progress Bar & Hero Parallax Engine
     -------------------------------------------------------------------------- */
  let revealObserver = null;

  function initScrollAnimations() {
    // 1. Inject scroll progress bar once
    let bar = document.getElementById('scroll-progress-bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'scroll-progress-bar';
      bar.className = 'scroll-progress-bar';
      document.body.prepend(bar);

      const heroImg = document.querySelector('main section:first-child img');
      if (heroImg) heroImg.classList.add('hero-parallax-img');

      let ticking = false;
      window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const doc = document.documentElement;
          const max = Math.max(1, doc.scrollHeight - window.innerHeight);
          const pct = Math.min(1, Math.max(0, window.scrollY / max));
          bar.style.transform = `scaleX(${pct})`;

          if (heroImg && window.scrollY < window.innerHeight * 1.2) {
            heroImg.style.transform = `scale(1.08) translate3d(0, ${window.scrollY * 0.16}px, 0)`;
          }
          ticking = false;
        });
      }, { passive: true });
    }

    // 2. Auto-tag sections & cards with choreographed data-reveal attributes
    document.querySelectorAll('main section').forEach((sec, sIdx) => {
      if (sIdx === 0) return;
      sec.querySelectorAll('h2, h3, .industrial-frame').forEach((el) => {
        if (!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', 'up');
      });
      sec.querySelectorAll('.entix-card').forEach((card, cIdx) => {
        if (!card.hasAttribute('data-reveal')) {
          card.setAttribute('data-reveal', 'up');
          card.style.transitionDelay = `${(cIdx % 3) * 90}ms`;
        }
      });
    });

    // 3. Observe elements and reveal smoothly as user scrolls down
    if (!revealObserver && 'IntersectionObserver' in window) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    }

    document.querySelectorAll('[data-reveal]:not(.is-revealed)').forEach((el) => {
      if (revealObserver) revealObserver.observe(el);
      else el.classList.add('is-revealed');
    });
  }

  function renderPageDynamicContent() {
    const page = getPageId();
    if (page === 'home') {
      renderHomeDivisions();
      renderHomeFeaturedProjects();
      renderHomeReviewsSlider();
    } else if (page === 'products') {
      renderProductFilterTabs();
      renderProductGrid();
      injectProductsSchema();
    } else if (page === 'projects') {
      renderProjectFilterTabs();
      renderProjectsGrid();
      renderProjectsReviewsGrid();
      if (STATE.lightboxIndex >= 0) updateLightboxContent();
    } else if (page === 'contact') {
      renderContactCategoryChips();
    }
    initScrollAnimations();
  }

  function initHeaderInteractions() {
    const header = document.getElementById('site-header');
    if (header) {
      const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 18);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    const menuBtn = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    if (menuBtn && mobileMenu) {
      menuBtn.addEventListener('click', () => {
        const isHidden = mobileMenu.classList.contains('hidden');
        mobileMenu.classList.toggle('hidden', !isHidden);
        menuBtn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
      });
    }

    // Bind EN | العربية buttons
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLang = btn.getAttribute('data-lang-btn');
        if (nextLang !== STATE.lang) {
          applyLanguage(nextLang, true);
        }
      });
    });

    // Dynamic copyright year
    document.querySelectorAll('[data-current-year]').forEach((el) => {
      el.textContent = new Date().getFullYear();
    });
  }

  function initArmBarrierPageControls() {
    const mainImg = document.getElementById('arm-hero-preview-img');
    const mainCapTitle = document.getElementById('arm-preview-title');
    const mainCapDesc = document.getElementById('arm-preview-desc');
    const thumbs = document.querySelectorAll('[data-arm-thumb]');

    thumbs.forEach((btn) => {
      btn.addEventListener('click', () => {
        const src = btn.getAttribute('data-img-src');
        const titleKey = btn.getAttribute('data-title-key');
        const descKey = btn.getAttribute('data-desc-key');
        if (mainImg && src) mainImg.setAttribute('src', src);
        if (mainCapTitle && titleKey) {
          mainCapTitle.setAttribute('data-i18n', titleKey);
          mainCapTitle.textContent = t(titleKey);
        }
        if (mainCapDesc && descKey) {
          mainCapDesc.setAttribute('data-i18n', descKey);
          mainCapDesc.textContent = t(descKey);
        }
        thumbs.forEach((b) => {
          b.classList.remove('border-[#E9BD20]', 'ring-2', 'ring-[#E9BD20]/40');
          b.classList.add('border-[#2E2E2E]');
        });
        btn.classList.add('border-[#E9BD20]', 'ring-2', 'ring-[#E9BD20]/40');
        btn.classList.remove('border-[#2E2E2E]');
      });
    });

    document.querySelectorAll('[data-faq-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const panelId = btn.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        if (!panel) return;
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        panel.classList.toggle('hidden', expanded);
        const icon = btn.querySelector('[data-faq-icon]');
        if (icon) icon.style.transform = expanded ? 'rotate(0deg)' : 'rotate(45deg)';
      });
    });
  }

  async function bootstrap() {
    STATE.lang = getInitialLanguage();
    initHeaderInteractions();
    applyLanguage(STATE.lang, false);

    const page = getPageId();
    if (page === 'home') initHomeReviewControls();
    if (page === 'arm-barrier') initArmBarrierPageControls();
    if (page === 'products') initProductsPageControls();
    if (page === 'projects') initLightboxEvents();
    if (page === 'contact') initContactPageControls();

    try {
      const res = await fetch('./data/site-data.json', { cache: 'no-cache' });
      if (!res.ok) throw new Error('Failed to load site-data.json');
      STATE.data = await res.json();
      hydrateCompanyCredentials();
      renderPageDynamicContent();

      // Deep-link open project lightbox if ?project=<id> is present on projects.html
      if (page === 'projects') {
        const projParam = new URLSearchParams(window.location.search).get('project');
        if (projParam) {
          const idx = STATE.filteredProjects.findIndex((p) => p.id === projParam);
          if (idx >= 0) openLightbox(idx);
        }
      }
    } catch (err) {
      console.error('[Entix Solutions] Data load error:', err);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
