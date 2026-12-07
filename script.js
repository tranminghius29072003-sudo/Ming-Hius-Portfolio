(() => {
  'use strict';
  const RM = localStorage.getItem('portfolio_motion') === 'reduced';
  if (RM) document.documentElement.classList.add('reduced-motion');
  const motionBtn = document.getElementById('motion-toggle');
  if (motionBtn) {
    motionBtn.setAttribute('aria-pressed', String(!RM));
    motionBtn.title = RM ? 'Enable animations' : 'Reduce motion';
    motionBtn.addEventListener('click', () => {
      localStorage.setItem('portfolio_motion', RM ? 'full' : 'reduced');
      location.reload();
    });
  }
  const FINE = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const root = document.documentElement;
  const preloader = $('#preloader');

  /* ---------- i18n (Vietnamese dictionary; English is read from the DOM) ---------- */
  const VI = {
    nav_about: 'Giới thiệu', nav_exp: 'Kinh nghiệm', nav_edu: 'Học vấn', nav_contact: 'Liên hệ',
    btn_cv: 'Tải CV', btn_copy: 'Sao chép Email', btn_zalo: 'Liên hệ Zalo', copied: 'Đã chép ✓',
    scroll: 'Cuộn xuống',
    hero_eyebrow: 'Hành chính · Hỗ trợ giáo dục · Vận hành tiếng Anh',
    hero_role: 'Cử nhân Ngôn ngữ Anh · Chứng chỉ nghiệp vụ sư phạm THCS · Quy trình số & ứng dụng AI',
    hero_sub: 'Gần năm năm giảng dạy tiếng Anh trực tuyến và trực tiếp, đã hoàn thành chứng chỉ nghiệp vụ sư phạm THCS và có kinh nghiệm hỗ trợ phát triển sản phẩm — mang kỹ năng giao tiếp, tổ chức công việc và quy trình ứng dụng AI đến các vị trí hành chính, hỗ trợ giáo dục và sử dụng tiếng Anh.',
    pill1: '~5 năm giảng dạy', pill2: 'Quy trình ứng dụng AI', pill3: 'Vận hành & Hành chính',
    man_kicker: '01 — Giới thiệu',
    glance_kicker: '02 — Tổng quan', glance_title: 'Chuyên sâu giảng dạy. Kỷ luật vận hành.',
    glance_p: 'Cử nhân Ngôn ngữ Anh biết lên kế hoạch bài giảng, theo dõi tiến độ học viên, xây dựng học liệu và giữ công việc ngăn nắp — hiện đang chờ kết quả xét tuyển chương trình Thạc sĩ Lý luận và Phương pháp dạy học Tiếng Anh.',
    s1_t: 'Năm giảng dạy tiếng Anh', s1_s: 'Trực tuyến & trực tiếp',
    s2_t: 'Học viên đã giảng dạy', s2_s: '95%+ chuyên cần · 4.8/5.0 đánh giá',
    s3_t: 'Chứng chỉ Edupia × ULIS', s4_t: 'Tổ chức đã cộng tác',
    exp_kicker: '03 — Kinh nghiệm', exp_title: 'Kinh nghiệm làm việc, lọc theo đúng nhu cầu của bạn.',
    lens_hint: 'Chọn góc nhìn nhà tuyển dụng — vai trò và từ khóa ATS liên quan sẽ sáng lên.',
    lens_all: 'Toàn bộ kinh nghiệm', lens_edu: 'Giáo dục & Hỗ trợ học viên', lens_admin: 'Hành chính & Vận hành',
    remote: 'Từ xa',
    e1_role: 'Gia sư tiếng Anh trực tuyến', e1_date: '03/2022 — Nay',
    e1_a: 'Giảng dạy tiếng Anh trực tuyến cho hơn 200 học sinh tiểu học và THCS, điều chỉnh bài học theo trình độ và mục tiêu từng em.',
    e1_b: 'Duy trì tỷ lệ chuyên cần trên 95% và mức hài lòng 4.8/5.0; đạt danh hiệu Gia sư xuất sắc (Top-Performing Tutor 2024–2025).',
    e1_c: 'Xây dựng và tùy chỉnh học liệu số dùng chung được hơn 10 giáo viên áp dụng.',
    e1_d: 'Theo dõi tiến độ qua các bài đánh giá định kỳ và phản hồi có cấu trúc cho học viên cùng phụ huynh.',
    e4_role: 'Headhunter (Tuyển dụng từ xa)', e4_date: '10/2025 — Nay',
    e4_a: 'Tìm nguồn, sàng lọc hồ sơ và phỏng vấn ứng viên giáo viên từ xa theo bộ tiêu chí năng lực.',
    e4_b: 'Điều phối lịch phỏng vấn, cập nhật bảng theo dõi ứng viên và gửi đánh giá đề xuất cho quản lý.',
    e2_role: 'Giáo viên tiếng Anh trực tuyến', e2_date: '08/2025 — 06/2026',
    e2_a: 'Giảng dạy tiếng Anh trực tuyến và hỗ trợ người học qua các hoạt động học tập có cấu trúc.',
    e2_b: 'Chuẩn bị học liệu số cho bài giảng và theo dõi tiến độ học tập.',
    e3_role: 'Trợ lý phát triển sản phẩm', e3_date: '05/2026 — 11/2026',
    e3_a: 'Hỗ trợ các hoạt động phát triển mẫu sản phẩm trong môi trường làm việc trực tiếp.',
    e3_b: 'Đảm nhận các công việc giao tiếp, phối hợp và theo dõi tiến độ nhiệm vụ liên quan đến phát triển mẫu.',
    e5_role: 'Giáo viên tình nguyện',
    e5_a: 'Giảng dạy tiếng Anh, Toán và Tiếng Việt cho học sinh lớp 6–9 vùng khó khăn, linh hoạt điều chỉnh giáo án theo điều kiện thực tế.',
    edu_kicker: '04 — Học vấn', edu_title: 'Học vấn & phát triển liên tục.',
    d1_t: 'Ứng viên Thạc sĩ — Lý luận và Phương pháp dạy học Tiếng Anh', d1_date: 'Ứng viên',
    d1_p: 'Tình trạng xét tuyển: đang chờ kết quả hồ sơ / đề cương nghiên cứu; chưa nhập học.',
    d2_t: 'Cử nhân Ngôn ngữ Anh', d2_date: '10/2021 — 07/2025',
    d3_t: 'Chứng chỉ nghiệp vụ sư phạm THCS (Đã hoàn thành)', d3_date: 'Đã hoàn thành',
    cert_title: 'Chứng chỉ & Phát triển chuyên môn',
    c1_p: 'Sự khác biệt giữa người học, quản lý lớp học, ngôn ngữ lớp học và đánh giá liên tục.',
    c2_p: 'Thành thạo ngôn ngữ, dạy học phân hóa, lập kế hoạch bài giảng, học tập tương tác và truyền đạt cuốn hút.',
    l1: 'Tiếng Việt', l1v: 'Bản ngữ', l2: 'Tiếng Anh', l2v: 'Thành thạo trong công việc',
    l3: 'Tiếng Trung', l3v: 'Đang học · giao tiếp cơ bản',
    ct_kicker: '05 — Liên hệ', ct_title: 'Cùng làm việc nhé.',
    ct_p: 'Sẵn sàng cho các vị trí hành chính, hỗ trợ văn phòng, hỗ trợ giáo dục, trợ lý hoặc các công việc sử dụng tiếng Anh.'
  };

  const MANIFESTO = {
    en: {
      text: 'I teach English online, build learning materials and track learner progress — and I bring that same organization to administrative and operations work, supported by AI workflows.',
      hl: ['learning', 'materials', 'progress', 'organization', 'AI', 'workflows.']
    },
    vi: {
      text: 'Tôi giảng dạy tiếng Anh trực tuyến, xây dựng học liệu và theo dõi tiến độ học viên — đồng thời mang sự ngăn nắp đó vào công việc hành chính và vận hành, hỗ trợ bởi quy trình AI.',
      hl: ['học', 'liệu', 'tiến', 'độ', 'ngăn', 'nắp', 'quy', 'trình', 'AI.']
    }
  };

  const els = $$('[data-i18n]');
  els.forEach(el => { el.dataset.en = el.textContent; });
  let lang = 'en';
  const t = key => {
    if (key === 'copied' && lang === 'en') return 'Copied ✓';
    const el = $(`[data-i18n="${key}"]`);
    return lang === 'vi' && VI[key] ? VI[key] : (el ? el.dataset.en : '');
  };

  /* ---------- Manifesto word-by-word builder ---------- */
  let manifestoST = null;
  function buildManifesto(l, animate = true) {
    const el = $('#manifesto-text');
    if (!el) return;
    const cfg = MANIFESTO[l] || MANIFESTO.en;
    const hlSet = new Set(cfg.hl);
    el.setAttribute('aria-label', cfg.text);
    el.innerHTML = cfg.text.split(' ').map(w => {
      const cls = hlSet.has(w) ? 'mw hl' : 'mw';
      return `<span class="${cls}">${w}</span>`;
    }).join(' ');

    if (manifestoST) { manifestoST.kill(); manifestoST = null; }
    const words = $$('.mw', el);
    if (!animate || RM || !window.gsap || !window.ScrollTrigger) {
      words.forEach(w => { w.style.opacity = '1'; });
      return;
    }
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.manifesto-track',
        start: 'top 75%',
        end: 'bottom 80%',
        scrub: 0.45
      }
    });
    tl.to(words, { opacity: 1, stagger: 0.08, ease: 'none' });
    manifestoST = tl.scrollTrigger;
  }

  function swapText(l) {
    lang = l;
    root.lang = l;
    els.forEach(el => {
      const k = el.dataset.i18n;
      el.textContent = l === 'vi' && VI[k] ? VI[k] : el.dataset.en;
    });
    buildManifesto(l, !RM);
    $$('.lang-btn').forEach(b => {
      const on = b.dataset.lang === l;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on);
    });
    if (typeof moveIndicator === 'function') requestAnimationFrame(() => moveIndicator($('.lens-btn.is-active'), false));
    if (window.ScrollTrigger) requestAnimationFrame(() => ScrollTrigger.refresh());
  }

  function setLang(l) {
    if (l === lang) return;
    if (RM) return swapText(l);
    root.classList.add('lang-switching');
    requestAnimationFrame(() => root.classList.add('lang-fading'));
    setTimeout(() => {
      swapText(l);
      root.classList.remove('lang-fading');
      setTimeout(() => root.classList.remove('lang-switching'), 260);
    }, 220);
  }
  $$('.lang-btn').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

  /* ---------- Role Lens ---------- */
  const ind = $('.lens-ind');
  function moveIndicator(btn, animate = true) {
    if (!btn || !ind) return;
    const vars = { x: btn.offsetLeft, width: btn.offsetWidth };
    if (window.gsap && animate && !RM) gsap.to(ind, { ...vars, duration: .5, ease: 'power3.out' });
    else if (window.gsap) gsap.set(ind, vars);
    else { ind.style.transform = `translateX(${vars.x}px)`; ind.style.width = vars.width + 'px'; }
  }
  function applyLens(lens) {
    $$('.lens-target').forEach(el => {
      const match = lens === 'all' ? false : el.dataset.lens.split(' ').includes(lens);
      el.classList.toggle('is-match', match);
      const to = lens === 'all' ? { scale: 1, opacity: 1 } : match ? { scale: 1.02, opacity: 1 } : { scale: 1, opacity: .45 };
      if (window.gsap && !RM) gsap.to(el, { ...to, duration: .45, ease: 'power2.out', overwrite: 'auto' });
      else if (window.gsap) gsap.set(el, to);
      else { el.style.opacity = to.opacity; el.style.transform = `scale(${to.scale})`; }
    });
  }
  $$('.lens-btn').forEach(btn => btn.addEventListener('click', () => {
    $$('.lens-btn').forEach(b => { const on = b === btn; b.classList.toggle('is-active', on); b.setAttribute('aria-selected', on); });
    moveIndicator(btn);
    applyLens(btn.dataset.lensBtn);
    btn.scrollIntoView({ block: 'nearest', inline: 'center', behavior: RM ? 'auto' : 'smooth' });
  }));
  window.addEventListener('resize', () => moveIndicator($('.lens-btn.is-active'), false));
  window.addEventListener('load', () => moveIndicator($('.lens-btn.is-active'), false));
  setTimeout(() => moveIndicator($('.lens-btn.is-active'), false), 0);

  /* ---------- Copy email + ripple ---------- */
  $$('.btn').forEach(btn => btn.addEventListener('pointerdown', e => {
    if (RM) return;
    const r = btn.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2;
    const sp = document.createElement('span');
    sp.className = 'ripple';
    sp.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
    btn.appendChild(sp);
    setTimeout(() => sp.remove(), 650);
  }));
  async function copyText(txt) {
    try { await navigator.clipboard.writeText(txt); return true; }
    catch (_) {
      const ta = document.createElement('textarea');
      ta.value = txt; ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (__) {}
      ta.remove(); return ok;
    }
  }
  $$('[data-copy]').forEach(btn => btn.addEventListener('click', async () => {
    const ok = await copyText(btn.dataset.copy);
    if (!ok) return;
    const label = $('.copy-label', btn);
    label.removeAttribute('data-i18n');
    label.textContent = t('copied');
    btn.classList.add('is-done');
    clearTimeout(btn._to);
    btn._to = setTimeout(() => {
      btn.classList.remove('is-done');
      label.dataset.i18n = 'btn_copy';
      label.textContent = t('btn_copy');
    }, 1900);
  }));

  /* ---------- Spotlight ---------- */
  $$('.spot').forEach(card => card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }));

  /* ---------- Motion ---------- */
  function finishStatic() {
    preloader && preloader.remove();
    buildManifesto(lang, false);
    $$('.tl-dot').forEach(d => d.classList.add('is-lit'));
    $$('.tl-progress').forEach(p => { p.style.transform = 'scaleY(1)'; });
  }
  if (!window.gsap || !window.ScrollTrigger || RM) { finishStatic(); return; }

  gsap.registerPlugin(ScrollTrigger);

  // Split hero display characters
  $$('[data-split]').forEach(el => {
    const txt = el.textContent;
    el.innerHTML = Array.from(txt).map(c =>
      c === ' ' ? '<span class="ch">&nbsp;</span>' : `<span class="ch">${c}</span>`
    ).join('');
  });

  // Lenis smooth scroll + scroll velocity tracker
  let lenis = null, scrollVel = 0;
  if (window.Lenis) {
    lenis = new Lenis({ duration: 1.15, easing: x => Math.min(1, 1.001 - Math.pow(2, -10 * x)), smoothWheel: true });
    lenis.on('scroll', e => {
      ScrollTrigger.update();
      scrollVel = Math.max(-40, Math.min(40, e.velocity || 0));
    });
    gsap.ticker.add(time => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
  }
  $$('[data-scroll]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    const target = id === '#top' ? 0 : $(id);
    if (target == null) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(target, { offset: -70 });
    else window.scrollTo({ top: target === 0 ? 0 : target.offsetTop - 70, behavior: 'smooth' });
  }));

  // Top scroll progress bar
  gsap.to('#progress', {
    scaleX: 1, ease: 'none',
    scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.15 }
  });

  // Magnetic buttons + 3D tilt (fine pointer only)
  if (FINE) {
    $$('.magnetic').forEach(el => {
      const xTo = gsap.quickTo(el, 'x', { duration: .45, ease: 'power3.out' });
      const yTo = gsap.quickTo(el, 'y', { duration: .45, ease: 'power3.out' });
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * .3);
        yTo((e.clientY - (r.top + r.height / 2)) * .38);
      });
      el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
    });

    const addTilt = (el, max) => {
      const rx = gsap.quickTo(el, 'rotationX', { duration: .5, ease: 'power3.out' });
      const ry = gsap.quickTo(el, 'rotationY', { duration: .5, ease: 'power3.out' });
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        rx(-py * max);
        ry(px * max);
      });
      el.addEventListener('pointerleave', () => { rx(0); ry(0); });
    };
    $$('.tilt').forEach(el => addTilt(el, 9));
    $$('.tilt-card').forEach(el => addTilt(el, 6));
  }

  // Hero kinetic timeline + Signature preloader (0.8s)
  const heroTl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
  heroTl
    .from('.hero .eyebrow', { y: 24, opacity: 0, duration: .65 })
    .from('.hero-name .ch', { yPercent: 115, rotateZ: 3, duration: .85, stagger: .028, ease: 'power4.out' }, '-=.45')
    .from('.hero-role, .hero-sub', { y: 26, opacity: 0, duration: .7, stagger: .1 }, '-=.55')
    .from('.hero .hero-fade:not(.eyebrow)', { y: 24, opacity: 0, duration: .65, stagger: .08 }, '-=.45')
    .from('.hero-photo', { y: 36, opacity: 0, scale: .94, duration: .95, ease: 'power3.out' }, 0.15)
    .from('.pill', { opacity: 0, scale: .78, y: 14, duration: .6, stagger: .12, ease: 'back.out(1.7)' }, '-=.5')
    .from('#nav', { y: -28, opacity: 0, duration: .65 }, 0.18);

  $$('.pill').forEach((p, i) =>
    gsap.to(p, { y: i % 2 ? 6 : -6, duration: 2.3 + i * .35, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: i * .4 })
  );

  const pre = gsap.timeline();
  pre.to('#preloader .draw', { strokeDashoffset: 0, duration: .38, stagger: .06, ease: 'power2.inOut' })
     .to('#preloader', { yPercent: -100, duration: .4, ease: 'power4.inOut' }, '+=.04')
     .add(() => { heroTl.play(); lenis && lenis.start(); }, '-=.25')
     .set('#preloader', { display: 'none' });

  // Hero scroll parallax depth
  gsap.to('.hero-copy', {
    y: -48, opacity: 0.35, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
  });
  gsap.to('.hero-photo-wrap', {
    y: -80, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
  });
  gsap.to('.hero .aurora-inner', {
    y: 90, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
  });

  // Manifesto word-by-word scroll reveal
  buildManifesto(lang, true);

  // Velocity-reactive dual-row marquee
  const tracks = $$('.track').map(track => {
    track.classList.add('js-marquee');
    const dir = track.dataset.dir === 'right' ? 1 : -1;
    let paused = false;
    track.parentElement.addEventListener('pointerenter', () => { paused = true; });
    track.parentElement.addEventListener('pointerleave', () => { paused = false; });
    return { el: track, dir, x: dir > 0 ? -25 : 0, base: dir > 0 ? 0.011 : 0.013, get paused() { return paused; } };
  });
  gsap.ticker.add(() => {
    scrollVel *= 0.92;
    const boost = Math.abs(scrollVel) * 0.0022;
    tracks.forEach(tr => {
      if (tr.paused) return;
      tr.x += tr.dir * (tr.base + boost);
      if (tr.x <= -25) tr.x += 25;
      if (tr.x >= 0) tr.x -= 25;
      tr.el.style.transform = `translate3d(${tr.x}%,0,0)`;
    });
  });

  // Sticky stacking experience cards (subtle depth scale)
  const stackItems = $$('.stack-item');
  stackItems.forEach((item, i) => {
    const next = stackItems[i + 1];
    if (!next) return;
    gsap.to(item, {
      scale: 0.955,
      ease: 'none',
      scrollTrigger: {
        trigger: next,
        start: 'top 80%',
        end: 'top 25%',
        scrub: true
      }
    });
  });

  // Scroll reveals
  $$('.reveal').forEach(el => {
    gsap.from(el, {
      y: 28, opacity: 0, duration: .8, ease: 'power3.out', clearProps: 'transform,opacity',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true }
    });
  });

  // Count-up
  $$('[data-count]').forEach(el => {
    const end = +el.dataset.count, prefix = el.dataset.prefix || '', o = { v: 0 };
    el.textContent = prefix + '0';
    ScrollTrigger.create({
      trigger: el, start: 'top 90%', once: true,
      onEnter: () => gsap.to(o, { v: end, duration: 1.5, ease: 'power2.out', onUpdate: () => { el.textContent = prefix + Math.round(o.v); } })
    });
  });

  // Scroll-linked timelines (Education)
  $$('[data-tl]').forEach(tl => {
    gsap.to($('.tl-progress', tl), {
      scaleY: 1, ease: 'none',
      scrollTrigger: { trigger: tl, start: 'top 65%', end: 'bottom 65%', scrub: .55 }
    });
    $$('.tl-item', tl).forEach(item => {
      const dot = $('.tl-dot', item);
      ScrollTrigger.create({
        trigger: item, start: 'top 65%',
        onEnter: () => dot.classList.add('is-lit'),
        onLeaveBack: () => dot.classList.remove('is-lit')
      });
    });
  });

  // Nav glass shadow on scroll
  ScrollTrigger.create({ start: 80, onToggle: s => $('#nav').classList.toggle('scrolled', s.isActive) });

  window.addEventListener('load', () => ScrollTrigger.refresh());
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
})();
