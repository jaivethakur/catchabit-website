import {
  AlertTriangle,
  ArrowRight,
  Award,
  BarChart3,
  Check,
  Clock,
  Compass,
  Download,
  Layers,
  LineChart,
  MessageCircle,
  PackageCheck,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UserCheck,
  createIcons,
} from 'lucide';

const REDUCED_MOTION =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let motionMod = null;
let motionPromise = null;

function loadMotion() {
  if (motionMod) return Promise.resolve(motionMod);
  if (!motionPromise) {
    motionPromise = import('./motionEngine.js').then((mod) => {
      motionMod = mod;
      return mod;
    });
  }
  return motionPromise;
}

function triggerPanelSwitch(el) {
  if (!el) return;
  if (REDUCED_MOTION) {
    el.style.opacity = '1';
    el.style.transform = 'none';
    return;
  }
  if (motionMod) {
    motionMod.animatePanelSwitch(el);
  } else {
    loadMotion().then((m) => m.animatePanelSwitch(el));
  }
}

function triggerMetricPulse(el) {
  if (!el || REDUCED_MOTION) return;
  if (motionMod) {
    motionMod.animateMetricPulse(el);
  }
}

const PLAYBOOK_CONTENT = `CATCHABIT SOLUTIONS — 12-POINT AMAZON CM2, SQP & SAFE-T PLAYBOOK
=====================================================================
Website: https://catchabit.in | Strategy Desk: support@catchabit.in | +91 63602 62318

PART A: UNIT ECONOMICS & MARGIN PROTECTION (POD 04)
---------------------------------------------------------------------
[01] SKU-Level CM2 Baseline
     Formula: Selling Price - (Referral Fee + Closing Fee + FBA Pick/Pack) - COGS - Packaging - Blended Ad Cost (TACoS) = Net CM2.
     Rule: Never scale Paid Ads on an ASIN whose pre-ad CM1 is below 28%.

[02] 48-Hour Safe-T Claim SOP
     Capture timestamped unboxing photo/video evidence on every customer return receipt.
     File Safe-T claims within Amazon's 48-hour window for wrong-item switches, damaged units, and missing accessories.

[03] FBA Cubiscan & Weight-Slab Audit
     Pull Monthly FBA Fee Preview reports and cross-check billed dimensions/weight against actual master-carton specs.
     Open Seller Support cubiscan re-measurement tickets on any SKU bumped into a higher weight slab.

[04] Regional FC Split & IPI Defense
     Distribute top 20% hero SKUs across North, West, South, and East fulfillment centers to preserve 1-day Prime badges and lower regional shipping fees.

PART B: SQP, BRAND ANALYTICS & A+ RETAIL READINESS (POD 02)
---------------------------------------------------------------------
[05] First-80-Character Mobile Title Architecture
     78%+ of Amazon.in shoppers browse on mobile. Place Brand + Core Keyword + Key Differentiator + Pack Size inside the first 80 characters.

[06] Hero Main-Image CTR Hook
     Use clean, high-contrast packaging angles with clear variant/count callouts on compliant packaging sleeves to beat category SERP CTR benchmarks.

[07] SQP (Search Query Performance) Indexing
     Export Brand Analytics SQP weekly. Identify high-impression, low-click-share queries and inject exact-match roots into bullets and backend search terms.

[08] A+ EBC Cross-Sell Comparison Grid
     Add a 4-column A+ comparison module on every hero ASIN linking complementary pack sizes or sister SKUs to keep shoppers inside your brand catalog.

PART C: ALGORITHMIC PPC, SBV & DSP GOVERNANCE (POD 03)
---------------------------------------------------------------------
[09] Single-SKU Exact-Match Isolation
     Separate Top-of-Search exact winners into single-ASIN campaigns so budget never bleeds into low-intent broad variations.

[10] Organic Top-3 Cannibalization Audit
     Pull Brand Analytics rank vs PPC spend. Shade down bids on exact keywords where your ASIN already holds #1-#3 organic rank and >35% share of voice.

[11] 72-Hour Negative Keyword Harvesting
     Negate non-converting search terms with >=12 clicks and 0 orders every 72 hours across Auto, Broad, and Phrase discovery campaigns.

[12] Hourly Dayparting & Sponsored Brands Video
     Shift bid multipliers up during peak evening purchase windows (19:00-23:30 IST) and pair Top-of-Search Sponsored Products with 15s SB Video units.

Need a custom 48-hour CM2 & Safe-T diagnostic for your Seller Central account?
Email: support@catchabit.in | WhatsApp / Call: +91 63602 62318
`;

document.addEventListener('DOMContentLoaded', () => {
  // 1. Hydrate Crisp Lucide Vector Icons (Exact Match to HTML)
  createIcons({
    icons: {
      AlertTriangle,
      ArrowRight,
      Award,
      BarChart3,
      Check,
      Clock,
      Compass,
      Download,
      Layers,
      LineChart,
      MessageCircle,
      PackageCheck,
      Plus,
      Search,
      ShieldCheck,
      Sparkles,
      TrendingUp,
      UserCheck,
    },
  });

  // 2. Defer Motion Physics Choreography until after first paint (TBT optimization)
  if (REDUCED_MOTION) {
    const progressBar = document.getElementById('scrollProgressBar');
    if (progressBar) progressBar.style.transform = 'scaleX(1)';
  } else {
    requestAnimationFrame(() => {
      window.setTimeout(() => {
        loadMotion().then((m) => m.initMotionSystem());
      }, 80);
    });
  }

  // 3. Lightweight Isometric CSS-3D Amazon Studio Stage (Zero WebGL Blocking)
  const heroViewport = document.querySelector('.hero-3d-viewport');
  const heroStudio3d = document.getElementById('heroStudio3d');
  const studioStagePanels = Array.from(document.querySelectorAll('.studio-stage-panel'));
  const heroStagePills = Array.from(document.querySelectorAll('.hero-stage-pill'));
  const heroStageCaption = document.getElementById('heroStageCaption');
  const stageCaptions = {
    setup: '01 Brand & FBA Setup — Seller Central, Brand Registry, FBA & Seller Flex retail readiness',
    creative: '02 A+ Storefront & Rank — SQP & Brand Analytics mapping, 80-char mobile titles & A+ comparison modules',
    growth: '03 PPC & Margin Yield — Placement multipliers, budget pacing, BSR defense & festive scale',
  };

  function setHeroStage(mode) {
    if (heroStudio3d) {
      heroStudio3d.dataset.activeStage = mode;
    }
    studioStagePanels.forEach((panel) => {
      const active = panel.getAttribute('data-stage-panel') === mode;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
    heroStagePills.forEach((p) => {
      const active = (p.getAttribute('data-stage') || 'setup') === mode;
      p.classList.toggle('active', active);
      p.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (heroStageCaption && stageCaptions[mode]) {
      heroStageCaption.textContent = stageCaptions[mode];
    }
  }

  heroStagePills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const mode = pill.getAttribute('data-stage') || 'setup';
      setHeroStage(mode);
    });
  });

  if (heroViewport && heroStudio3d && !REDUCED_MOTION) {
    heroViewport.addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        const rect = heroViewport.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const rawNx = (e.clientX - rect.left) / rect.width - 0.5;
        const rawNy = (e.clientY - rect.top) / rect.height - 0.5;
        const nx = Math.max(-0.5, Math.min(0.5, rawNx));
        const ny = Math.max(-0.5, Math.min(0.5, rawNy));
        heroStudio3d.style.setProperty('--tilt-x', `${(-ny * 6).toFixed(2)}deg`);
        heroStudio3d.style.setProperty('--tilt-y', `${(nx * 7).toFixed(2)}deg`);
      },
      { passive: true }
    );
    heroViewport.addEventListener('pointerleave', () => {
      heroStudio3d.style.setProperty('--tilt-x', '0deg');
      heroStudio3d.style.setProperty('--tilt-y', '0deg');
    });
  }

  // 4. Accessible 2-Tab Amazon.in Diagnostic Studio
  const labTabBtns = Array.from(document.querySelectorAll('.lab-tab-btn'));
  const labPanels = Array.from(document.querySelectorAll('.lab-panel'));

  function activateLabTab(tabBtn, { scrollTabIntoView = true } = {}) {
    const targetId = tabBtn.getAttribute('data-lab-panel');
    labTabBtns.forEach((btn) => {
      const active = btn === tabBtn;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      btn.tabIndex = active ? 0 : -1;
    });

    if (scrollTabIntoView) {
      tabBtn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }

    labPanels.forEach((panel) => {
      const match = panel.id === targetId;
      panel.classList.toggle('active', match);
      panel.hidden = !match;
      if (match) {
        triggerPanelSwitch(panel);
      }
    });
  }

  labTabBtns.forEach((btn, idx) => {
    btn.tabIndex = btn.getAttribute('aria-selected') === 'true' ? 0 : -1;
    btn.addEventListener('click', () => activateLabTab(btn));
    btn.addEventListener('keydown', (e) => {
      let nextIdx = null;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % labTabBtns.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + labTabBtns.length) % labTabBtns.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = labTabBtns.length - 1;

      if (nextIdx !== null) {
        e.preventDefault();
        const nextBtn = labTabBtns[nextIdx];
        nextBtn.focus();
        activateLabTab(nextBtn);
      }
    });
  });

  // 5. Navbar Scroll & Accessible Mobile Drawer (with background inert)
  const navbar = document.getElementById('navbar');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn') || document.getElementById('menuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileDrawerBackdrop = document.getElementById('mobileDrawerBackdrop');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  const pageMain = document.getElementById('pageMain') || document.querySelector('main');
  const siteFooter = document.getElementById('siteFooter') || document.querySelector('footer');
  const floatingWa = document.querySelector('.floating-whatsapp-btn');

  window.addEventListener(
    'scroll',
    () => {
      navbar?.classList.toggle('scrolled', window.scrollY > 18);
    },
    { passive: true }
  );

  function setBackgroundInert(isInert) {
    [pageMain, siteFooter, floatingWa].forEach((el) => {
      if (!el) return;
      el.inert = isInert;
      if (isInert) {
        el.setAttribute('aria-hidden', 'true');
      } else {
        el.removeAttribute('aria-hidden');
      }
    });
  }

  function setMobileMenu(open, { restoreFocus = false } = {}) {
    if (!mobileMenuBtn || !mobileDrawer) return;
    mobileMenuBtn.classList.toggle('mobile-active', open);
    mobileMenuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileMenuBtn.setAttribute('aria-label', open ? 'Close Navigation Menu' : 'Open Navigation Menu');

    mobileDrawer.hidden = !open;
    mobileDrawer.classList.toggle('open', open);
    mobileDrawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    setBackgroundInert(open);

    if (mobileDrawerBackdrop) {
      mobileDrawerBackdrop.hidden = !open;
      mobileDrawerBackdrop.classList.toggle('open', open);
      mobileDrawerBackdrop.setAttribute('aria-hidden', open ? 'false' : 'true');
    }

    if (open) {
      requestAnimationFrame(() => {
        (closeDrawerBtn || mobileDrawer.querySelector('a, button'))?.focus();
      });
    } else if (restoreFocus) {
      mobileMenuBtn.focus();
    }
  }

  mobileMenuBtn?.addEventListener('click', () => {
    const isOpen = mobileDrawer?.classList.contains('open');
    setMobileMenu(!isOpen, { restoreFocus: Boolean(isOpen) });
  });

  closeDrawerBtn?.addEventListener('click', () => {
    setMobileMenu(false, { restoreFocus: true });
  });

  mobileDrawerBackdrop?.addEventListener('click', () => {
    setMobileMenu(false, { restoreFocus: true });
  });

  mobileDrawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer?.classList.contains('open')) {
      setMobileMenu(false, { restoreFocus: true });
    }
  });

  const desktopMq = window.matchMedia('(min-width: 1020px)');
  desktopMq.addEventListener?.('change', (e) => {
    if (e.matches && mobileDrawer?.classList.contains('open')) {
      setMobileMenu(false);
    }
  });

  // 6. Services Category Filter & Bidirectional Audit Scope Sync
  const filterBtns = Array.from(document.querySelectorAll('#serviceFilterBar .filter-pill-btn'));
  const serviceCards = Array.from(document.querySelectorAll('#servicesGrid .service-card'));

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-filter') || 'all';
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      serviceCards.forEach((card) => {
        const cats = (card.getAttribute('data-category') || '').split(' ');
        const show = cat === 'all' || cats.includes(cat);
        card.classList.toggle('is-hidden', !show);
        card.hidden = !show;
      });
    });
  });

  const serviceSelectBtns = Array.from(document.querySelectorAll('.service-select-btn'));
  const scopeCheckboxes = Array.from(document.querySelectorAll('input[name="service_scope"]'));

  function syncServiceScopeUI() {
    const selected = new Set(scopeCheckboxes.filter((c) => c.checked).map((c) => c.value));
    serviceSelectBtns.forEach((btn) => {
      const val = btn.getAttribute('data-service-val') || '';
      const active = selected.has(val);
      const isSecondary = btn.classList.contains('secondary-strip-cta');
      btn.classList.toggle('selected', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      if (isSecondary) {
        btn.textContent = active ? 'Expansion Added to Audit' : '+ Add Expansion Scope';
      } else {
        btn.textContent = active ? 'Added to Audit' : '+ Add to Audit';
      }
    });
  }

  serviceSelectBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-service-val') || '';
      const targetCb = scopeCheckboxes.find((c) => c.value === val);
      if (targetCb) {
        targetCb.checked = !targetCb.checked;
        syncServiceScopeUI();
      }
    });
  });
  scopeCheckboxes.forEach((cb) => cb.addEventListener('change', syncServiceScopeUI));
  syncServiceScopeUI();

  // 7. Workbench Tab 1: Amazon.in SERP & Bid Console
  const adFormatTabs = Array.from(document.querySelectorAll('#amazonConsoleTabs .terminal-tab'));
  const amzAdPreviewPanel = document.getElementById('amzAdPreviewPanel');
  const terminalActionLog = document.getElementById('terminalActionLog');
  const searchInput = document.getElementById('amzSearchInput');
  const searchBtn = document.getElementById('amzSearchBtn');
  const bidSlider = document.getElementById('bidBoostSlider');
  const bidBoostVal = document.getElementById('bidBoostVal');
  const bidZoneBadge = document.getElementById('bidZoneBadge');
  const amzSales = document.getElementById('amzSales');
  const amzAcos = document.getElementById('amzAcos');
  const amzRoas = document.getElementById('amzRoas');
  const amzCpc = document.getElementById('amzCpc');

  const presetChips = Array.from(document.querySelectorAll('.preset-chip'));
  const readinessBtns = Array.from(document.querySelectorAll('.readiness-btn'));
  const placementBtns = Array.from(document.querySelectorAll('.placement-btn'));

  const amzSbBanner = document.getElementById('amzSbBanner');
  const amzSbHeadline = document.getElementById('amzSbHeadline');
  const amzSbvBadge = document.getElementById('amzSbvBadge');
  const amzRowTop = document.getElementById('amzRowTop');
  const amzRowDetail = document.getElementById('amzRowDetail');
  const amzDetailTitle = document.getElementById('amzDetailTitle');
  const amzDetailSub = document.getElementById('amzDetailSub');
  const amzRowRest = document.getElementById('amzRowRest');
  const amzProductTitle = document.getElementById('amzProductTitle');
  const amzSearchDisplay = document.getElementById('amzSearchDisplay');
  const amzAplusTag = document.getElementById('amzAplusTag');
  const amzPrimeBadge = document.getElementById('amzPrimeBadge');
  const amzRatingText = document.getElementById('amzRatingText');
  const amzTopCvrStat = document.getElementById('amzTopCvrStat');
  const amzPriceVal = document.getElementById('amzPriceVal');
  const amzMrpVal = document.getElementById('amzMrpVal');
  const amzSaveVal = document.getElementById('amzSaveVal');

  let readinessMode = 'optimized';

  const adFormatProfiles = {
    sp: { cpcMult: 1.0, cvrMult: 1.0, volMult: 1.0, baseCtr: 2.8 },
    sb: { cpcMult: 1.08, cvrMult: 0.92, volMult: 0.85, baseCtr: 3.4 },
    sbv: { cpcMult: 0.95, cvrMult: 1.14, volMult: 1.08, baseCtr: 4.6 },
    sd: { cpcMult: 0.86, cvrMult: 0.88, volMult: 0.9, baseCtr: 1.9 },
  };

  const presetMap = {
    serum: {
      query: 'Organic Rosemary Hair Growth Serum (200ml)',
      price: '₹499',
      mrp: '₹899',
      save: 'Save 44%',
      aov: 499,
      baseCpc: 11.5,
      baseCvr: 15.2,
      monthlyOrdersBase: 4200,
      sbHeadline: 'Flagship Hair Growth Range — Shop Official Brand Storefront',
      detailTitle: 'CatchAbit Partner — Rosemary Serum Twin Pack (Save ₹180 vs Rival)',
      detailSub: 'Intercepts comparison shoppers directly beneath competing hair serum Add-to-Cart buttons.',
    },
    watch: {
      query: 'AMOLED Bluetooth Calling Smartwatch IP68',
      price: '₹2,499',
      mrp: '₹5,999',
      save: 'Save 58%',
      aov: 2499,
      baseCpc: 24.0,
      baseCvr: 8.4,
      monthlyOrdersBase: 1100,
      sbHeadline: 'AMOLED Calling Smartwatch Series — Explore Brand Storefront',
      detailTitle: 'CatchAbit Partner — AMOLED Pro Watch + Extra Strap Bundle',
      detailSub: 'Captures high-intent smartwatch comparison shoppers directly beneath rival Buy Boxes.',
    },
    lamp: {
      query: 'Nordic Ceramic Warm Bedside Table Lamp',
      price: '₹1,299',
      mrp: '₹2,199',
      save: 'Save 41%',
      aov: 1299,
      baseCpc: 14.5,
      baseCvr: 11.8,
      monthlyOrdersBase: 1800,
      sbHeadline: 'Architectural Home Lighting Collection — Shop Brand Storefront',
      detailTitle: 'CatchAbit Partner — Warm Ceramic Table Lamp Duo Set',
      detailSub: 'Wins home-decor detail page cross-sells directly beneath competing lamp listings.',
    },
    mixer: {
      query: '750W Copper Motor Mixer Grinder 3 Jars',
      price: '₹3,290',
      mrp: '₹4,990',
      save: 'Save 34%',
      aov: 3290,
      baseCpc: 28.5,
      baseCvr: 7.6,
      monthlyOrdersBase: 950,
      sbHeadline: '750W Copper Motor Kitchen Range — Shop Official Brand Storefront',
      detailTitle: 'CatchAbit Partner — 750W 3-Jar Copper Mixer + 5-Yr Warranty',
      detailSub: 'Intercepts appliance shoppers comparing wattage and warranty under rival listings.',
    },
  };

  let activePresetKey = 'serum';

  function highlightPlacementZone(zone) {
    placementBtns.forEach((b) => {
      const active = b.getAttribute('data-placement') === zone;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    amzRowTop?.classList.toggle('target-highlight', zone === 'top');
    amzRowDetail?.classList.toggle('target-highlight', zone === 'detail');
    amzRowRest?.classList.toggle('target-highlight', zone === 'rest');
  }

  const adTemplates = {
    sp: (q, boost, ctr, cvr, cpc) => {
      const priceTxt = amzPriceVal?.textContent || '₹499';
      const skuStatus = readinessMode === 'optimized' ? 'Prime & A+ Optimized SKU' : 'Generic Unoptimized SKU';
      return `
      <div class="ad-card-mock" style="border-left-color: #B45309;">
        <div class="ad-mock-tag" style="color: #92400E;">SPONSORED PRODUCTS &bull; TOP OF SEARCH (#1)</div>
        <div class="ad-mock-title">${escapeHtml(q)} &mdash; ${skuStatus}</div>
        <div class="ad-mock-meta">${priceTxt} &bull; Exact Match (+${boost}% ToS) &bull; CTR ${ctr}% &bull; CVR ${cvr}% &bull; CPC ₹${cpc}</div>
      </div>`;
    },
    sb: (q, boost, ctr, cvr, cpc) => `
      <div class="ad-card-mock" style="border-left-color: #D97706;">
        <div class="ad-mock-tag" style="color: #9A3412;">SPONSORED BRANDS &bull; STOREFRONT HEADLINE</div>
        <div class="ad-mock-title">${escapeHtml(q)} &mdash; Flagship Brand Storefront</div>
        <div class="ad-mock-meta">3 Featured ASINs &bull; +${boost}% Banner Bid &bull; CTR ${ctr}% &bull; CVR ${cvr}% &bull; CPC ₹${cpc}</div>
      </div>`,
    sbv: (q, boost, ctr, cvr, cpc) => `
      <div class="ad-card-mock" style="border-left-color: #047857;">
        <div class="ad-mock-tag" style="color: #065F46;">SPONSORED BRANDS VIDEO &bull; MOBILE AUTOPLAY</div>
        <div class="ad-mock-title">15s Proof Video &mdash; ${escapeHtml(q)}</div>
        <div class="ad-mock-meta">SQP Rank Velocity +2.4x &bull; +${boost}% Bid &bull; CTR ${ctr}% &bull; CVR ${cvr}% &bull; CPC ₹${cpc}</div>
      </div>`,
    sd: (q, boost, ctr, cvr, cpc) => `
      <div class="ad-card-mock" style="border-left-color: #0369A1;">
        <div class="ad-mock-tag" style="color: #075985;">SPONSORED DISPLAY &amp; DSP &bull; BUY BOX CONQUEST</div>
        <div class="ad-mock-title">${escapeHtml(q)} &mdash; Rival Detail Page Conquest</div>
        <div class="ad-mock-meta">30-Day View Remarketing &bull; +${boost}% Bid &bull; CTR ${ctr}% &bull; CVR ${cvr}% &bull; CPC ₹${cpc}</div>
      </div>`,
  };

  const terminalLogs = {
    sp: (b, ctr, cvr) =>
      `[BID ENGINE] ToS +${b}% active • Est. CTR ${ctr}% / CVR ${cvr}% • 42 cannibalizing broad terms negated`,
    sb: (b, ctr) =>
      `[STOREFRONT SYNC] Headline banner + A+ comparison connected • ToS +${b}% • Est. CTR ${ctr}% • NTB +38%`,
    sbv: (b, ctr, cvr) =>
      `[CREATIVE POD] 15s hook retention 64% • ToS +${b}% • CTR ${ctr}% / CVR ${cvr}% • Organic rank +2.4x`,
    sd: (b, ctr, cvr) =>
      `[CONQUEST RADAR] 18 rival ASIN detail slots captured • +${b}% bid • CTR ${ctr}% / CVR ${cvr}%`,
  };

  function getActiveAdType() {
    const activeTab = adFormatTabs.find(
      (t) => t.getAttribute('aria-pressed') === 'true' || t.classList.contains('active')
    );
    return activeTab?.getAttribute('data-adtype') || 'sp';
  }

  function renderTelemetry() {
    const type = getActiveAdType();
    const prof = adFormatProfiles[type] || adFormatProfiles.sp;
    const preset = presetMap[activePresetKey] || presetMap.serum;
    const val = bidSlider ? parseInt(bidSlider.value, 10) : 65;
    const boost = Math.round(val * 3.5);
    const isOpt = readinessMode === 'optimized';

    // Physically grounded PPC model: raising ToS boost raises CPC linearly;
    // optimized A+ listings gain ToS CVR lift up to +245% then saturate (overbid risk).
    const cpcNum = preset.baseCpc * (1 + (boost / 100) * 0.45) * prof.cpcMult * (isOpt ? 1.0 : 1.12);
    const sweetProgress = Math.min(boost, 235) / 235;
    const overbidDrag = boost > 245 ? ((boost - 245) / 105) * 0.16 : 0;
    const cvrLift = isOpt
      ? 0.92 + 0.66 * Math.sin(sweetProgress * (Math.PI / 2)) - overbidDrag
      : 0.38;
    const cvrNum = Math.max(1.8, preset.baseCvr * cvrLift * prof.cvrMult);
    const ctrNum = Math.max(
      0.8,
      (prof.baseCtr + Math.min(boost, 280) * 0.0045) * (isOpt ? 1.0 : 0.56)
    );

    const acosNum = Math.min(99.9, Math.max(6.5, (cpcNum / (preset.aov * (cvrNum / 100))) * 100));
    const roasNum = 100 / acosNum;
    const impressionShare = 0.52 + (val / 100) * 0.72;
    const estMonthlyOrders = preset.monthlyOrdersBase * impressionShare * prof.volMult * (isOpt ? 1.0 : 0.42);
    const salesLakhs = (estMonthlyOrders * preset.aov) / 100000;

    const sales = salesLakhs.toFixed(1);
    const acos = acosNum.toFixed(1);
    const roas = roasNum.toFixed(2);
    const cpc = cpcNum.toFixed(2);
    const ctrVal = ctrNum.toFixed(1);
    const cvrVal = cvrNum.toFixed(1);

    if (bidBoostVal) bidBoostVal.textContent = `+${boost}% Boost`;
    if (bidZoneBadge) {
      let zoneState = 'optimal';
      if (!isOpt) {
        bidZoneBadge.textContent = boost >= 180 ? 'High Waste Alert' : 'Profit Bleed Risk';
        zoneState = 'danger';
      } else if (boost < 120) {
        bidZoneBadge.textContent = 'Conservative';
        zoneState = 'low';
      } else if (boost <= 245) {
        bidZoneBadge.textContent = 'Optimal Sweet Spot';
        zoneState = 'optimal';
      } else if (boost <= 280) {
        bidZoneBadge.textContent = 'Aggressive Scale';
        zoneState = 'aggressive';
      } else {
        bidZoneBadge.textContent = 'Overbid Risk';
        zoneState = 'danger';
      }
      bidZoneBadge.dataset.zone = zoneState;
      bidZoneBadge.classList.toggle('caution', zoneState === 'low' || zoneState === 'aggressive');
      bidZoneBadge.classList.toggle('warn', zoneState === 'danger');
    }
    if (amzSales) amzSales.textContent = `₹${sales}L`;
    if (amzAcos) amzAcos.textContent = `${acos}%`;
    if (amzRoas) amzRoas.textContent = `${roas}x`;
    if (amzCpc) amzCpc.textContent = `₹${cpc}`;

    const q = (searchInput?.value || '').trim() || preset.query;
    if (amzSbBanner) {
      amzSbBanner.hidden = type !== 'sb';
    }
    if (amzSbHeadline) {
      amzSbHeadline.textContent =
        q === preset.query ? preset.sbHeadline : `${q} — Shop Official Brand Storefront`;
    }
    if (amzSbvBadge) amzSbvBadge.hidden = type !== 'sbv';

    if (amzAdPreviewPanel && adTemplates[type]) {
      amzAdPreviewPanel.innerHTML = adTemplates[type](q, boost, ctrVal, cvrVal, cpc);
    }
    if (terminalActionLog && terminalLogs[type]) {
      terminalActionLog.textContent = terminalLogs[type](boost, ctrVal, cvrVal);
    }
    if (amzTopCvrStat) {
      amzTopCvrStat.textContent = isOpt
        ? `Est. CVR: ${cvrVal}% • CTR: ${ctrVal}% • BSR Defense Ready`
        : `Est. CVR: ${cvrVal}% • CTR: ${ctrVal}% • High Ad Bleed Risk`;
    }
  }

  adFormatTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      const nextType = tab.getAttribute('data-adtype') || 'sp';
      adFormatTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      highlightPlacementZone(nextType === 'sd' ? 'detail' : 'top');
      renderTelemetry();
    });
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const nextIdx =
          e.key === 'ArrowRight'
            ? (idx + 1) % adFormatTabs.length
            : (idx - 1 + adFormatTabs.length) % adFormatTabs.length;
        adFormatTabs[nextIdx].focus();
        adFormatTabs[nextIdx].click();
      }
    });
  });

  bidSlider?.addEventListener('input', renderTelemetry);

  function updateSerpListingUI() {
    const preset = presetMap[activePresetKey] || presetMap.serum;
    const query = (searchInput?.value || '').trim() || preset.query;
    const isOpt = readinessMode === 'optimized';
    if (amzSearchDisplay) amzSearchDisplay.textContent = query;
    if (amzProductTitle) {
      amzProductTitle.textContent = isOpt
        ? `${query} | Lab-Tested Formula, A+ Visuals & Fast FBA Delivery`
        : `${query} (Generic Unoptimized Listing — No Backend SEO)`;
    }
    if (amzPriceVal && !amzPriceVal.textContent) amzPriceVal.textContent = preset.price;
    if (amzAplusTag) {
      amzAplusTag.hidden = !isOpt;
      amzAplusTag.style.display = isOpt ? 'inline-block' : 'none';
    }
    if (amzPrimeBadge) {
      amzPrimeBadge.hidden = !isOpt;
      amzPrimeBadge.style.display = isOpt ? 'inline-block' : 'none';
    }
    if (amzRatingText) {
      amzRatingText.textContent = isOpt ? '4.6 ★ (2,140 verified reviews)' : '3.4 ★ (19 reviews)';
    }
  }

  presetChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const key = chip.getAttribute('data-preset') || '';
      const data = presetMap[key];
      if (!data) return;
      activePresetKey = key;
      presetChips.forEach((c) => {
        const active = c === chip;
        c.classList.toggle('active', active);
        c.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      if (searchInput) searchInput.value = data.query;
      if (amzPriceVal) amzPriceVal.textContent = data.price;
      if (amzMrpVal) amzMrpVal.textContent = data.mrp;
      if (amzSaveVal) amzSaveVal.textContent = data.save;
      if (amzSbHeadline) amzSbHeadline.textContent = data.sbHeadline;
      if (amzDetailTitle) amzDetailTitle.textContent = data.detailTitle;
      if (amzDetailSub) amzDetailSub.textContent = data.detailSub;
      updateSerpListingUI();
      renderTelemetry();
    });
  });

  readinessBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      readinessMode = btn.getAttribute('data-readiness') || 'optimized';
      readinessBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      updateSerpListingUI();
      renderTelemetry();
    });
  });

  placementBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const zone = btn.getAttribute('data-placement') || 'top';
      highlightPlacementZone(zone);
    });
  });

  searchInput?.addEventListener('input', () => {
    updateSerpListingUI();
    renderTelemetry();
  });

  searchBtn?.addEventListener('click', () => {
    updateSerpListingUI();
    renderTelemetry();
  });

  updateSerpListingUI();
  renderTelemetry();

  // 8. Studio Tab 1: 60-Second Ad Bleed & CM2 Profit Grader + Waterfall
  const inr = new Intl.NumberFormat('en-IN');
  const calcSellingPriceEl = document.getElementById('calcSellingPrice');
  const calcFeePctEl = document.getElementById('calcFeePct');
  const calcCogsEl = document.getElementById('calcCogs');
  const calcAdSharePctEl = document.getElementById('calcAdSharePct');
  const roiSpendSlider = document.getElementById('roiSpendSlider');
  const roiAcosSlider = document.getElementById('roiAcosSlider');
  const diagLeakCheckboxes = Array.from(document.querySelectorAll('input[name="diag_leak"]'));

  const roiSpendLabel = document.getElementById('roiSpendLabel');
  const roiAcosLabel = document.getElementById('roiAcosLabel');
  const diagScoreVal = document.getElementById('diagScoreVal');
  const diagGradeBadge = document.getElementById('diagGradeBadge');
  const diagScoreSub = document.getElementById('diagScoreSub');
  const diagActionList = document.getElementById('diagActionList');
  const calcCm2PerOrder = document.getElementById('calcCm2PerOrder');
  const calcCm2Sub = document.getElementById('calcCm2Sub');
  const roiCurrentRev = document.getElementById('roiCurrentRev');
  const roiProjectedRev = document.getElementById('roiProjectedRev');
  const calcOrdersSub = document.getElementById('calcOrdersSub');
  const roiWasteSaved = document.getElementById('roiWasteSaved');
  const roiTargetTacos = document.getElementById('roiTargetTacos');
  const roiBreakEven = document.getElementById('roiBreakEven');
  const roiRecommendedPlan = document.getElementById('roiRecommendedPlan');
  const roiLossAlert = document.getElementById('roiLossAlert');
  const roiBlendedSub = document.getElementById('roiBlendedSub');
  const applyRoiFeedback = document.getElementById('applyRoiFeedback');
  const roiPresetChips = Array.from(document.querySelectorAll('.roi-preset-chip'));
  const roiPresets = {
    serum: { price: 499, feePct: 28, cogs: 135 },
    skincare: { price: 1499, feePct: 24, cogs: 380 },
    appliance: { price: 2999, feePct: 22, cogs: 1150 },
  };

  const diagLeakCatalog = {
    broad_bleed: {
      penalty: 14,
      area: 'Search Term waste',
      action:
        'Isolate high-converting Search Terms into exact-match campaigns and negate bleeding Broad/Auto terms weekly.',
    },
    placement_mix: {
      penalty: 10,
      area: 'placement mix',
      action:
        'Separate Top-of-Search placement multipliers (+120% to +220%) from low-intent Rest-of-Search tail bids.',
    },
    listing_cvr: {
      penalty: 12,
      area: 'A+ & main-image CTR (-35% CVR drag)',
      action:
        'Upgrade first-80-char mobile titles, main-image CTR hooks, and 4-column A+ comparison grids.',
    },
    safet_leak: {
      penalty: 8,
      area: 'Safe-T recovery',
      action:
        'Activate daily 48-hour Safe-T return claims and FBA cubiscan weight audits to stop silent margin leakage.',
    },
  };

  const wfValPrice = document.getElementById('wfValPrice');
  const wfBarFees = document.getElementById('wfBarFees');
  const wfBarCogs = document.getElementById('wfBarCogs');
  const wfBarAds = document.getElementById('wfBarAds');
  const wfBarCm2 = document.getElementById('wfBarCm2');
  const wfValFees = document.getElementById('wfValFees');
  const wfValCogs = document.getElementById('wfValCogs');
  const wfValAds = document.getElementById('wfValAds');
  const wfValCm2 = document.getElementById('wfValCm2');

  let latestRoiSnapshot = '';

  function parseNum(val, fallback) {
    if (val === '' || val === null || val === undefined) return fallback;
    const n = Number(val);
    return Number.isFinite(n) ? n : fallback;
  }

  function formatSignedInr(val) {
    const rounded = Math.round(val);
    return rounded >= 0 ? `₹${inr.format(rounded)}` : `-₹${inr.format(Math.abs(rounded))}`;
  }

  function computeROI({ pulse = false } = {}) {
    if (!roiSpendSlider || !roiAcosSlider || !calcSellingPriceEl || !calcFeePctEl || !calcCogsEl) {
      return null;
    }

    const sellingPrice = Math.max(1, Math.round(parseNum(calcSellingPriceEl.value, 499)));
    const feePct = Math.min(80, Math.max(0, parseNum(calcFeePctEl.value, 28)));
    const cogs = Math.max(0, parseNum(calcCogsEl.value, 135));
    const adSharePct = Math.min(90, Math.max(15, parseNum(calcAdSharePctEl?.value, 48)));
    const spend = parseInt(roiSpendSlider.value, 10) || 300000;
    const currentAcos = parseInt(roiAcosSlider.value, 10) || 28;

    const adShare = adSharePct / 100;
    const optAcos = Math.max(
      8,
      Math.round(currentAcos * (currentAcos > 14 ? 0.68 : 0.85) * 10) / 10
    );
    const targetTacos = Math.max(4, Math.round(optAcos * adShare * 10) / 10);

    // Exact rupee-reconciled per-unit waterfall: feeUnit + cogsUnit + adUnit + cm2Unit === sellingPrice
    const feeUnit = Math.round(sellingPrice * (feePct / 100));
    const cogsUnit = Math.round(cogs);
    const adUnit = Math.round(sellingPrice * (targetTacos / 100));
    const cm1Unit = sellingPrice - feeUnit - cogsUnit;
    const cm2Unit = cm1Unit - adUnit;
    const cm2Pct = ((cm2Unit / sellingPrice) * 100).toFixed(1);

    const currentRev = Math.round(spend / (currentAcos / 100));
    const projectedRev = Math.round(spend / (optAcos / 100));
    const totalBlendedRev = Math.round(projectedRev / adShare);
    const estAdOrders = Math.max(1, Math.round(projectedRev / sellingPrice));

    // Diagnostic Grade & Recoverable Capital driven by checked bottlenecks + unit economics
    const checkedLeaks = diagLeakCheckboxes.filter((cb) => cb.checked).map((cb) => cb.value);
    const checkedSet = new Set(checkedLeaks);

    const baseWasteRate =
      currentAcos <= 12
        ? Math.max(0.02, currentAcos * 0.003)
        : Math.min(0.32, 0.04 + (currentAcos - 12) * 0.01);
    const broadBleedSave = checkedSet.has('broad_bleed') ? Math.round(spend * baseWasteRate) : 0;
    const placementSave = checkedSet.has('placement_mix') ? Math.round(spend * 0.08) : 0;
    const safeTRecovery = checkedSet.has('safet_leak') ? Math.round(projectedRev * 0.018) : 0;
    const totalRecovered = broadBleedSave + placementSave + safeTRecovery;

    let rawScore = 100 - Math.max(0, (currentAcos - 15) * 0.45);
    if (cm2Unit <= 0) rawScore -= 22;
    else if (Number(cm2Pct) < 12) rawScore -= 10;
    checkedLeaks.forEach((key) => {
      rawScore -= diagLeakCatalog[key]?.penalty || 8;
    });
    const effScore = Math.round(Math.max(20, Math.min(98, rawScore)));

    let gradeText = 'Grade C+ • Margin Leakage Detected';
    let gradeTone = 'warn';
    if (effScore >= 85) {
      gradeText = 'Grade A • High Efficiency';
      gradeTone = 'good';
    } else if (effScore >= 68) {
      gradeText = 'Grade B • Scale Ready';
      gradeTone = 'fair';
    } else if (effScore < 48) {
      gradeText = 'Grade D • Urgent Leak Audit';
      gradeTone = 'critical';
    }

    if (diagScoreVal) diagScoreVal.textContent = `${effScore} / 100`;
    if (diagGradeBadge) {
      diagGradeBadge.textContent = gradeText;
      diagGradeBadge.dataset.grade = gradeTone;
      diagGradeBadge.className = `diag-grade-badge grade-${gradeTone}`;
    }
    if (diagScoreSub) {
      if (checkedLeaks.length === 0 && cm2Unit > 0) {
        diagScoreSub.textContent =
          'Zero structural leaks flagged. Focus on defensive exact-match rank & festive budget pacing.';
      } else {
        const areas = checkedLeaks
          .map((key) => diagLeakCatalog[key]?.area)
          .filter(Boolean);
        const areaSummary =
          areas.length > 1
            ? `${areas.slice(0, -1).join(', ')}, and ${areas[areas.length - 1]}`
            : areas[0] || 'unit economics';
        diagScoreSub.textContent = `${checkedLeaks.length} active capital leak${checkedLeaks.length === 1 ? '' : 's'} detected across ${areaSummary}${cm2Unit <= 0 ? ' (with negative per-unit CM2)' : ''}.`;
      }
    }

    if (diagActionList) {
      const actions = [];
      if (cm2Unit <= 0) {
        actions.push(
          `Negative per-order CM2 (${formatSignedInr(cm2Unit)}) detected—re-price ASP, reduce FBA weight tier, or cap TACoS before scaling paid media.`
        );
      }
      checkedLeaks.forEach((key) => {
        const act = diagLeakCatalog[key]?.action;
        if (act && actions.length < 3) actions.push(act);
      });
      const fallbackActions = [
        'Configure SP-API & Amazon PI weekly inventory pacing to protect Buy Box velocity during Prime Day & Great Indian Festival.',
        'Pair exact-match Sponsored Products with 15s Sponsored Brands Video to defend Top-of-Search share.',
        'Monitor Search Query Performance (SQP) weekly to expand high-converting exact roots before competitors bid up CPCs.',
      ];
      for (const fb of fallbackActions) {
        if (actions.length >= 3) break;
        actions.push(fb);
      }
      diagActionList.replaceChildren(
        ...actions.slice(0, 3).map((text) => {
          const li = document.createElement('li');
          li.textContent = text;
          return li;
        })
      );
    }

    let plan = 'Full-Funnel Amazon.in Ads & Governance (Custom Scope)';
    let pricingOpt = 'Full-Funnel Amazon.in Ads & Governance (Custom Scope)';
    if (spend >= 750000) {
      plan = 'Enterprise & Multi-Marketplace Scale (Custom Scope)';
      pricingOpt = 'Enterprise & Multi-Marketplace Scale (Custom Scope)';
    } else if (spend < 100000) {
      plan = 'Launch & Retail Readiness Sprint (Custom Scope)';
      pricingOpt = 'Launch & Retail Readiness Sprint (Custom Scope)';
    }

    if (roiSpendLabel) roiSpendLabel.textContent = `₹${inr.format(spend)} / mo`;
    if (roiAcosLabel) roiAcosLabel.textContent = `${currentAcos}% ACoS`;

    if (calcCm2PerOrder) {
      calcCm2PerOrder.textContent = `${formatSignedInr(cm2Unit)} / order`;
      calcCm2PerOrder.style.color =
        cm2Unit >= 0 ? 'var(--p-ink-950, #0B0E14)' : 'var(--p-crimson-600, #B91C1C)';
    }
    if (calcCm2Sub) {
      calcCm2Sub.textContent = `${cm2Pct}% net CM2 after ${feePct}% fees, ₹${inr.format(cogsUnit)} COGS & ads`;
    }
    if (roiCurrentRev) {
      roiCurrentRev.textContent = `₹${inr.format(currentRev)}`;
    }
    if (roiProjectedRev) {
      roiProjectedRev.textContent = `₹${inr.format(projectedRev)}`;
      if (pulse) triggerMetricPulse(roiProjectedRev);
    }
    if (calcOrdersSub) {
      calcOrdersSub.textContent = `~${inr.format(estAdOrders)} projected ad orders / mo`;
    }
    if (roiWasteSaved) roiWasteSaved.textContent = `₹${inr.format(totalRecovered)} / mo`;
    if (roiTargetTacos) roiTargetTacos.textContent = `${targetTacos}% Target TACoS`;
    if (roiBreakEven) {
      if (cm1Unit <= 0) {
        roiBreakEven.textContent = 'Break-Even: 0.0% ACoS (Negative Pre-Ad Margin)';
      } else {
        const beAcos = (cm1Unit / sellingPrice) * 100;
        const beRoas = 100 / beAcos;
        roiBreakEven.textContent = `Break-Even: ${beAcos.toFixed(1)}% ACoS (${beRoas.toFixed(2)}x ROAS)`;
      }
    }
    if (roiRecommendedPlan) {
      roiRecommendedPlan.textContent = `${plan.replace(' (Custom Scope)', '')} • Custom Scope (Target ${optAcos}% ACoS)`;
    }
    if (roiBlendedSub) {
      roiBlendedSub.textContent = `Total Blended Store Rev: ₹${inr.format(totalBlendedRev)}/mo (${Math.round(adSharePct)}% Ad Share → ${targetTacos}% TACoS)`;
    }

    if (roiLossAlert) {
      if (cm2Unit <= 0) {
        roiLossAlert.hidden = false;
        roiLossAlert.textContent = `⚠ Negative contribution margin (${formatSignedInr(cm2Unit)}/order) after ₹${inr.format(feeUnit)} Amazon fees, ₹${inr.format(cogsUnit)} COGS, and ₹${inr.format(adUnit)} blended ad cost. Adjust ASP, COGS, or TACoS before scaling ads.`;
      } else if (Number(cm2Pct) < 10) {
        roiLossAlert.hidden = false;
        roiLossAlert.textContent = `⚠ Thin unit margin (${cm2Pct}% CM2). Prioritize SQP exact isolation and FBA cubiscan audits before increasing ad spend.`;
      } else {
        roiLossAlert.hidden = true;
        roiLossAlert.textContent = '';
      }
    }

    // Update #cm2Waterfall proportional bars & exact rupee-reconciled legend
    const totalOutflow = feeUnit + cogsUnit + adUnit;
    const denom = cm2Unit > 0 ? sellingPrice : Math.max(totalOutflow, 1);
    const feeShare = Math.max(0, (feeUnit / denom) * 100);
    const cogsShare = Math.max(0, (cogsUnit / denom) * 100);
    const adsShare = Math.max(0, (adUnit / denom) * 100);
    const cm2Share = cm2Unit > 0 ? Math.max(0, 100 - feeShare - cogsShare - adsShare) : 0;

    if (wfValPrice) wfValPrice.textContent = `Selling Price: ₹${inr.format(sellingPrice)} (100%)`;
    if (wfBarFees) wfBarFees.style.width = `${feeShare.toFixed(1)}%`;
    if (wfBarCogs) wfBarCogs.style.width = `${cogsShare.toFixed(1)}%`;
    if (wfBarAds) wfBarAds.style.width = `${adsShare.toFixed(1)}%`;
    if (wfBarCm2) wfBarCm2.style.width = `${cm2Share.toFixed(1)}%`;

    if (wfValFees) wfValFees.textContent = `₹${inr.format(feeUnit)}`;
    if (wfValCogs) wfValCogs.textContent = `₹${inr.format(cogsUnit)}`;
    if (wfValAds) wfValAds.textContent = `₹${inr.format(adUnit)}`;
    if (wfValCm2) {
      wfValCm2.textContent = formatSignedInr(cm2Unit);
      wfValCm2.style.color =
        cm2Unit >= 0 ? 'var(--p-emerald-700, #047857)' : 'var(--p-crimson-600, #B91C1C)';
    }

    latestRoiSnapshot = `Amazon.in CM2 Grader | Score: ${effScore}/100 (${gradeText}) | Price: ₹${inr.format(sellingPrice)} | Fees: ${feePct}% (₹${inr.format(feeUnit)}) | COGS: ₹${inr.format(cogsUnit)} | CM2: ${formatSignedInr(cm2Unit)}/order (${cm2Pct}%) | Spend: ₹${inr.format(spend)}/mo | ACoS: ${currentAcos}% -> ${optAcos}% (TACoS ${targetTacos}%) | Recoverable: ₹${inr.format(totalRecovered)}/mo${checkedLeaks.length ? ` | Flagged Leaks: ${checkedLeaks.join(', ')}` : ''}`;
    return {
      spend,
      pricingOpt,
      checkedSet,
      sellingPrice,
      cm2Unit,
      cm2Pct,
      currentAcos,
      optAcos,
      targetTacos,
      totalRecovered,
      effScore,
      gradeText,
      snapshot: latestRoiSnapshot,
    };
  }

  const DIAG_STORAGE_KEY = 'catchabit_diag_snapshot';

  function hydrateAuditFromDiagnostic(diag, { showNotice = false } = {}) {
    const auditFormEl = document.getElementById('auditForm');
    if (!auditFormEl || !diag) return;

    const spendEl = document.getElementById('monthly_spend');
    const pricingEl = document.getElementById('preferred_pricing');
    const msgEl = document.getElementById('message');
    const summaryEl = document.getElementById('diagnosticSummaryText');
    const statusEl = document.getElementById('formStatus');

    const spendNum = Number(diag.spend);
    if (spendEl && Number.isFinite(spendNum)) {
      if (spendNum >= 2000000) spendEl.value = '₹20L+';
      else if (spendNum >= 500000) spendEl.value = '₹5L–20L';
      else if (spendNum >= 100000) spendEl.value = '₹1L–5L';
      else spendEl.value = '< ₹1L';
    }
    if (pricingEl && diag.pricingOpt) {
      const opt = Array.from(pricingEl.options).find((o) => o.value === diag.pricingOpt);
      if (opt) pricingEl.value = opt.value;
    }

    const leaksArr = Array.isArray(diag.leaks) ? diag.leaks : [];
    const leakSet = new Set(leaksArr);
    scopeCheckboxes.forEach((cb) => {
      if (cb.value === 'Catalog SEO & A+ Content' || cb.value === 'Amazon PPC & DSP Ads') {
        cb.checked = true;
      }
      if (cb.value === 'FBA Inventory & Safe-T Claims' && leakSet.has('safet_leak')) {
        cb.checked = true;
      }
      if (cb.value === 'Account Setup & Brand Registry' && leakSet.has('listing_cvr')) {
        cb.checked = true;
      }
    });
    syncServiceScopeUI();

    if (msgEl && diag.snapshot && !msgEl.value.includes('[CM2 Grader Snapshot]')) {
      const existing = msgEl.value.trim();
      msgEl.value = existing
        ? `[CM2 Grader Snapshot] ${diag.snapshot}\n${existing}`
        : `[CM2 Grader Snapshot] ${diag.snapshot}\nPrimary Amazon bottlenecks: `;
    }

    if (summaryEl && diag.snapshot) {
      summaryEl.textContent = diag.snapshot;
      summaryEl.hidden = false;
    }
    if (showNotice && statusEl && diag.snapshot) {
      statusEl.style.display = 'block';
      statusEl.style.color = '#047857';
      statusEl.dataset.status = 'info';
      statusEl.textContent =
        'Loaded your CM2 & Break-Even Calculator diagnostic into the audit form below.';
    }
  }

  function syncRoiPresetState() {
    const p = Number(calcSellingPriceEl?.value);
    const f = Number(calcFeePctEl?.value);
    const c = Number(calcCogsEl?.value);
    roiPresetChips.forEach((chip) => {
      const cfg = roiPresets[chip.getAttribute('data-roi-preset') || ''];
      const match = Boolean(cfg && cfg.price === p && cfg.feePct === f && cfg.cogs === c);
      chip.classList.toggle('active', match);
      chip.setAttribute('aria-pressed', match ? 'true' : 'false');
    });
  }

  roiPresetChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const cfg = roiPresets[chip.getAttribute('data-roi-preset') || ''];
      if (!cfg) return;
      if (calcSellingPriceEl) calcSellingPriceEl.value = String(cfg.price);
      if (calcFeePctEl) calcFeePctEl.value = String(cfg.feePct);
      if (calcCogsEl) calcCogsEl.value = String(cfg.cogs);
      syncRoiPresetState();
      computeROI({ pulse: true });
    });
  });

  [calcSellingPriceEl, calcFeePctEl, calcCogsEl, calcAdSharePctEl, roiSpendSlider, roiAcosSlider].forEach((el) => {
    el?.addEventListener('input', () => {
      syncRoiPresetState();
      computeROI({ pulse: true });
    });
  });
  diagLeakCheckboxes.forEach((cb) => {
    cb.addEventListener('change', () => computeROI({ pulse: true }));
  });
  syncRoiPresetState();
  computeROI({ pulse: false });

  document.getElementById('applyRoiToAuditBtn')?.addEventListener('click', () => {
    const res = computeROI();
    if (!res) return;

    const diagPayload = {
      snapshot: res.snapshot,
      spend: res.spend,
      avgOrder: res.sellingPrice,
      margin: Number(res.cm2Pct),
      currentAcos: res.currentAcos,
      targetTacos: res.targetTacos,
      optAcos: res.optAcos,
      pricingOpt: res.pricingOpt,
      leaks: Array.from(res.checkedSet || []),
      recoverableMonthly: res.totalRecovered,
      recoverableAnnual: res.totalRecovered * 12,
      score: res.effScore,
      grade: res.gradeText,
      timestamp: Date.now(),
    };

    try {
      window.sessionStorage.setItem(DIAG_STORAGE_KEY, JSON.stringify(diagPayload));
    } catch {
      // Ignore storage failures in restricted contexts
    }

    const targetFormWrap = document.getElementById('contact') || document.getElementById('auditForm');
    if (!targetFormWrap) {
      const qs = new URLSearchParams({
        from: 'calculator',
        tier: res.pricingOpt,
      });
      window.location.href = `/free-amazon-audit?${qs.toString()}#audit-intake`;
      return;
    }

    hydrateAuditFromDiagnostic(diagPayload);
    if (applyRoiFeedback) {
      applyRoiFeedback.hidden = false;
    }
    targetFormWrap.scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
  });

  // Hydrate #auditForm if navigating from /tools/amazon-acos-calculator
  (() => {
    const auditFormPresent = document.getElementById('auditForm');
    if (!auditFormPresent) return;
    let storedDiag = null;
    try {
      const raw = window.sessionStorage.getItem(DIAG_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && (!parsed.timestamp || Date.now() - parsed.timestamp < 7200000)) {
          storedDiag = parsed;
        }
      }
    } catch {
      storedDiag = null;
    }

    const urlParams = new URLSearchParams(window.location.search);
    const fromCalc = urlParams.get('from') === 'calculator';
    const tierParam = urlParams.get('tier');

    if (storedDiag) {
      hydrateAuditFromDiagnostic(storedDiag, { showNotice: fromCalc });
    } else if (fromCalc && tierParam) {
      hydrateAuditFromDiagnostic({ pricingOpt: tierParam }, { showNotice: false });
    }
  })();

  // Quick Diagnostic Intent Chips above #auditForm
  const diagIntentChips = Array.from(document.querySelectorAll('.diag-intent-chip'));
  const diagIntentConfig = {
    acos: {
      scopes: ['Amazon PPC & DSP Ads'],
      prompt:
        'Top Bottleneck: High ACoS / Broad-match search term bleed & mid-day budget exhaustion.\nAmazon Storefront / ASIN link: ',
    },
    safety: {
      scopes: ['FBA Inventory & Safe-T Claims'],
      prompt:
        'Top Bottleneck: Unclaimed 48-hr Safe-T returns, FBA cubiscan weight-slab overcharges & FC stockouts.\nAmazon Storefront / ASIN link: ',
    },
    sqp: {
      scopes: ['Catalog SEO & A+ Content', 'Amazon PPC & DSP Ads'],
      prompt:
        'Top Bottleneck: Low session CVR, 80-char mobile title truncation & missing A+ comparison grids.\nAmazon Storefront / ASIN link: ',
    },
    launch: {
      scopes: ['Account Setup & Brand Registry', 'Catalog SEO & A+ Content', 'Amazon PPC & DSP Ads'],
      prompt:
        'Top Bottleneck: New brand launch / Prime Day & Great Indian Festival scale roadmap.\nAmazon Storefront / ASIN link: ',
    },
  };

  diagIntentChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const intentKey = chip.getAttribute('data-intent') || '';
      const cfg = diagIntentConfig[intentKey];
      if (!cfg) return;

      const wasActive = chip.classList.contains('is-active');
      diagIntentChips.forEach((c) => {
        const active = !wasActive && c === chip;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      if (!wasActive) {
        scopeCheckboxes.forEach((cb) => {
          if (cfg.scopes.includes(cb.value)) {
            cb.checked = true;
          }
        });
        syncServiceScopeUI();

        const msgEl = document.getElementById('message');
        if (msgEl) {
          const snapshotLine = msgEl.value
            .split('\n')
            .find((line) => line.startsWith('[CM2 Grader Snapshot]'));
          msgEl.value = snapshotLine ? `${snapshotLine}\n${cfg.prompt}` : cfg.prompt;
        }
      }
    });
  });

  // 9. Accessible FAQ Accordion (aria-expanded + hidden drawer)
  const faqItems = Array.from(document.querySelectorAll('.faq-item'));
  document.querySelectorAll('.faq-toggle-btn, .faq-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const box = btn.closest('.faq-item');
      if (!box) return;
      const wasActive = box.classList.contains('active');

      faqItems.forEach((item) => {
        item.classList.remove('active');
        item.querySelector('.faq-toggle-btn, .faq-trigger')?.setAttribute('aria-expanded', 'false');
        const d = item.querySelector('.faq-drawer, .faq-panel');
        if (d) d.hidden = true;
      });

      if (!wasActive) {
        box.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
        const drawer = box.querySelector('.faq-drawer, .faq-panel');
        if (drawer) {
          drawer.hidden = false;
          triggerPanelSwitch(drawer);
        }
      }
    });
  });

  // 10. Strict Inline Validation, Transport Verification & Playbook Download
  const intakeEndpoint = (() => {
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      return 'http://127.0.0.1:8788/api/leads';
    }
    return ['https://', 'admin', '.catchabit.in', '/api/leads'].join('');
  })();

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldError(inputEl, errorEl, message) {
    if (!inputEl) return;
    inputEl.setAttribute('aria-invalid', 'true');
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.hidden = false;
    }
  }

  function clearFieldError(inputEl, errorEl) {
    if (!inputEl) return;
    inputEl.removeAttribute('aria-invalid');
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.hidden = true;
    }
  }

  function validateEmailValue(val) {
    return EMAIL_RE.test(val.trim());
  }

  function validatePhoneValue(val) {
    const trimmed = val.trim();
    if (!/^[+\d\s().-]{7,24}$/.test(trimmed)) return false;
    const digits = trimmed.replace(/\D/g, '');
    return digits.length >= 7 && digits.length <= 15;
  }

  async function postJsonLead(payload) {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 12000);
    try {
      const res = await fetch(intakeEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      if (!res.ok) return false;
      const data = await res.json().catch(() => null);
      if (data && (data.error || data.success === false || data.success === 'false')) {
        return false;
      }
      return true;
    } catch {
      return false;
    } finally {
      window.clearTimeout(timer);
    }
  }

  async function postFormSubmitBackup(formData) {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 12000);
    try {
      const res = await fetch('https://formsubmit.co/ajax/support@catchabit.in', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
        signal: controller.signal,
      });
      if (!res.ok) return false;
      const data = await res.json().catch(() => null);
      if (data && (data.error || data.success === false || data.success === 'false')) {
        return false;
      }
      return true;
    } catch {
      return false;
    } finally {
      window.clearTimeout(timer);
    }
  }

  // Audit Form Validation & Submission
  const auditForm = document.getElementById('auditForm');
  const formStatus = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');

  const auditFieldSpecs = [
    {
      input: document.getElementById('name'),
      errorEl: document.getElementById('nameError'),
      validate: (v) => (v.trim().length >= 2 ? '' : 'Enter your full name (at least 2 characters).'),
    },
    {
      input: document.getElementById('brand'),
      errorEl: document.getElementById('brandError'),
      validate: (v) => (v.trim().length >= 2 ? '' : 'Enter your brand or Amazon store name.'),
    },
    {
      input: document.getElementById('phone'),
      errorEl: document.getElementById('phoneError'),
      validate: (v) =>
        validatePhoneValue(v)
          ? ''
          : 'Enter a valid phone or WhatsApp number (e.g. +91 98XXXXXXXX).',
    },
    {
      input: document.getElementById('email'),
      errorEl: document.getElementById('emailError'),
      validate: (v) =>
        validateEmailValue(v) ? '' : 'Enter a valid work email address (e.g. team@brand.in).',
    },
  ];

  auditFieldSpecs.forEach(({ input, errorEl, validate }) => {
    input?.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true') {
        const msg = validate(input.value);
        if (!msg) clearFieldError(input, errorEl);
        else setFieldError(input, errorEl, msg);
      }
    });
    input?.addEventListener('blur', () => {
      if (input.value.trim().length > 0 || input.getAttribute('aria-invalid') === 'true') {
        const msg = validate(input.value);
        if (msg) setFieldError(input, errorEl, msg);
        else clearFieldError(input, errorEl);
      }
    });
  });

  auditForm?.addEventListener('submit', async (e) => {
    e.preventDefault();

    let firstInvalid = null;
    for (const spec of auditFieldSpecs) {
      if (!spec.input) continue;
      const errMsg = spec.validate(spec.input.value);
      if (errMsg) {
        setFieldError(spec.input, spec.errorEl, errMsg);
        if (!firstInvalid) firstInvalid = spec.input;
      } else {
        clearFieldError(spec.input, spec.errorEl);
      }
    }

    if (firstInvalid) {
      firstInvalid.focus();
      if (formStatus) {
        formStatus.style.display = 'block';
        formStatus.style.color = '#B91C1C';
        formStatus.dataset.status = 'error';
        formStatus.textContent = 'Please fix the highlighted fields above before submitting.';
      }
      return;
    }

    const scopes = Array.from(auditForm.querySelectorAll('input[name="service_scope"]:checked')).map(
      (el) => el.value
    );
    const fd = new FormData(auditForm);
    const challenge = String(fd.get('Main Challenge') || '').trim();
    let cm2Snapshot = null;
    try {
      const rawDiag = window.sessionStorage.getItem(DIAG_STORAGE_KEY);
      if (rawDiag) {
        const parsed = JSON.parse(rawDiag);
        if (parsed && Number.isFinite(Number(parsed.avgOrder))) {
          cm2Snapshot = {
            selling_price: Number(parsed.avgOrder),
            est_cm2_pct: Number(parsed.margin),
            current_acos: Number.isFinite(Number(parsed.currentAcos)) ? Number(parsed.currentAcos) : null,
            target_acos: Number.isFinite(Number(parsed.optAcos)) ? Number(parsed.optAcos) : (Number.isFinite(Number(parsed.targetTacos)) ? Number(parsed.targetTacos) : null),
            recoverable_monthly: Number(parsed.recoverableMonthly) || 0,
            flagged_leaks: Array.isArray(parsed.leaks) ? parsed.leaks : [],
          };
        }
      }
    } catch {
      cm2Snapshot = null;
    }
    if (!cm2Snapshot && challenge.includes('[CM2 Grader Snapshot]')) {
      const liveCalc = computeROI();
      if (liveCalc) {
        cm2Snapshot = {
          selling_price: liveCalc.sellingPrice,
          est_cm2_pct: Number(liveCalc.cm2Pct),
          current_acos: liveCalc.currentAcos,
          target_acos: liveCalc.optAcos,
          recoverable_monthly: liveCalc.totalRecovered,
          flagged_leaks: Array.from(liveCalc.checkedSet || []),
        };
      }
    }

    const payload = {
      lead_type: 'audit_request',
      source_page: window.location.pathname || '/',
      name: String(fd.get('Full Name') || '').trim(),
      brand: String(fd.get('Brand / Business Name') || '').trim(),
      phone: String(fd.get('Phone / WhatsApp') || '').trim(),
      email: String(fd.get('Work Email') || '').trim(),
      monthly_spend: String(fd.get('Monthly Ad Spend') || '').trim(),
      preferred_pricing: String(fd.get('Preferred Pricing Model') || '').trim(),
      category: scopes[0] || 'Amazon Marketplace Audit Prospect',
      requested_services: scopes,
      cm2_snapshot: cm2Snapshot,
      website_hp: '',
      message: [
        scopes.length ? `Requested Services: ${scopes.join(', ')}` : null,
        challenge || null,
      ]
        .filter(Boolean)
        .join('\n'),
    };

    if (formStatus) {
      formStatus.style.display = 'block';
      formStatus.style.color = '#92400E';
      formStatus.dataset.status = 'loading';
      formStatus.textContent = 'Submitting your Amazon audit request to the CatchAbit Strategy Desk…';
    }
    if (submitBtn) submitBtn.disabled = true;

    try {
      fd.append('Selected Services', scopes.join(', ') || 'General Amazon Audit');
      const [primaryOk, backupOk] = await Promise.all([
        postJsonLead(payload),
        postFormSubmitBackup(fd),
      ]);

      if (primaryOk || backupOk) {
        if (formStatus) {
          formStatus.style.color = '#047857';
          formStatus.dataset.status = 'success';
          formStatus.textContent =
            'Request received. Our Amazon Strategy Team will deliver your 48-hour leak & CM2 blueprint shortly.';
        }
        auditForm.reset();
        auditFieldSpecs.forEach(({ input, errorEl }) => clearFieldError(input, errorEl));
        diagIntentChips.forEach((c) => {
          c.classList.remove('is-active');
          c.setAttribute('aria-pressed', 'false');
        });
        try {
          window.sessionStorage.removeItem(DIAG_STORAGE_KEY);
        } catch {
          // Ignore
        }
        syncServiceScopeUI();
      } else if (formStatus) {
        formStatus.style.color = '#B91C1C';
        formStatus.dataset.status = 'error';
        formStatus.textContent =
          'We could not reach the intake desk right now. Your details are preserved—please email support@catchabit.in or call/WhatsApp +91 63602 62318.';
      }
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });

  // Checklist / Playbook Lead Magnet + 1-Click Download
  const checklistForm = document.getElementById('checklistForm');
  const checklistEmail = document.getElementById('checklistEmail');
  const checklistEmailError = document.getElementById('checklistEmailError');
  const checklistSubmitBtn = document.getElementById('checklistSubmitBtn');
  const checklistStatus = document.getElementById('checklistStatus');
  const playbookUnlockCard = document.getElementById('playbookUnlockCard');
  const downloadPlaybookBtn = document.getElementById('downloadPlaybookBtn');

  checklistEmail?.addEventListener('input', () => {
    if (checklistEmail.getAttribute('aria-invalid') === 'true') {
      if (validateEmailValue(checklistEmail.value)) {
        clearFieldError(checklistEmail, checklistEmailError);
      }
    }
  });

  checklistEmail?.addEventListener('blur', () => {
    if (checklistEmail.value.trim().length > 0 || checklistEmail.getAttribute('aria-invalid') === 'true') {
      if (validateEmailValue(checklistEmail.value)) {
        clearFieldError(checklistEmail, checklistEmailError);
      } else {
        setFieldError(
          checklistEmail,
          checklistEmailError,
          'Enter a valid work email address (e.g. founder@brand.in).'
        );
      }
    }
  });

  downloadPlaybookBtn?.addEventListener('click', () => {
    const blob = new Blob([PLAYBOOK_CONTENT], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'CatchAbit-12-Point-Amazon-CM2-SafeT-Playbook.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  checklistForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!checklistEmail || !checklistStatus) return;

    const emailVal = checklistEmail.value.trim();
    if (!validateEmailValue(emailVal)) {
      setFieldError(
        checklistEmail,
        checklistEmailError,
        'Enter a valid work email address (e.g. founder@brand.in).'
      );
      checklistStatus.style.display = 'none';
      checklistStatus.textContent = '';
      checklistStatus.dataset.status = '';
      checklistEmail.focus();
      return;
    }
    clearFieldError(checklistEmail, checklistEmailError);

    checklistStatus.style.display = 'block';
    checklistStatus.style.color = '#92400E';
    checklistStatus.dataset.status = 'loading';
    checklistStatus.textContent = 'Unlocking your 12-Point Amazon CM2 & Safe-T Playbook…';
    if (checklistSubmitBtn) checklistSubmitBtn.disabled = true;

    try {
      const payload = {
        lead_type: 'playbook_download',
        source_page: window.location.pathname || '/',
        email: emailVal,
        name: 'Playbook Download',
        brand: 'Inbound Magnet',
        phone: '',
        monthly_spend: '',
        category: 'Amazon Playbook Lead',
        website_hp: '',
        message: 'Requested: 12-Point Amazon CM2, Rufus AI & Safe-T Playbook',
      };
      const backupFd = new FormData();
      backupFd.append('Work Email', emailVal);
      backupFd.append('Request Type', '12-Point Amazon CM2, Rufus AI & Safe-T Playbook');

      const [primaryOk, backupOk] = await Promise.all([
        postJsonLead(payload),
        postFormSubmitBackup(backupFd),
      ]);

      if (primaryOk || backupOk) {
        checklistStatus.style.color = '#047857';
        checklistStatus.dataset.status = 'success';
        checklistStatus.textContent =
          'Unlocked! Download your 12-Point Amazon CM2 & Safe-T Playbook below.';
        checklistForm.reset();
        clearFieldError(checklistEmail, checklistEmailError);
        if (playbookUnlockCard) {
          playbookUnlockCard.hidden = false;
          triggerPanelSwitch(playbookUnlockCard);
        }
      } else {
        checklistStatus.style.color = '#B91C1C';
        checklistStatus.dataset.status = 'error';
        checklistStatus.textContent =
          'Could not verify delivery right now. Your email is preserved—please retry or request directly at support@catchabit.in / +91 63602 62318.';
      }
    } finally {
      if (checklistSubmitBtn) checklistSubmitBtn.disabled = false;
    }
  });

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[c]));
  }
});
