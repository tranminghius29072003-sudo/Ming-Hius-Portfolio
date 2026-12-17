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
  let lenis = null, scrollVel = 0;

  /* ---------- i18n (Vietnamese dictionary; English is read from the DOM) ---------- */
  const VI = {
    nav_about: 'Giới thiệu', nav_work: 'Quy trình', nav_proj: 'Dự án', nav_exp: 'Kinh nghiệm', nav_edu: 'Học vấn', nav_contact: 'Liên hệ',
    btn_cv: 'Tải CV', btn_copy: 'Sao chép Email', btn_zalo: 'Liên hệ Zalo', copied: 'Đã chép ✓',
    scroll: 'Cuộn xuống',
    status_avail: 'Sẵn sàng cho vị trí ban ngày & làm từ xa',
    wf_kicker: '03 — Quy trình tương tác', wf_title: 'Cách tôi giữ mọi đầu việc chạy mượt.',
    wf_sub: 'Bấm chuyển qua 4 quy trình làm việc thực tế hằng ngày — và tải đúng bản CV ATS 1 trang phù hợp với vị trí bạn đang tuyển.',
    wf_t1: '01 · Theo dõi học viên', wf_t2: '02 · Tuyển dụng từ xa', wf_t3: '03 · Mẫu & Hành chính', wf_t4: '04 · Hệ thống đơn Slide',
    imp_kicker: 'Kết quả đã kiểm chứng', imp_title: 'Vận hành đều đặn, có số liệu rõ ràng.',
    imp_att: 'Chuyên cần', imp_sat: 'Hài lòng', imp_mat: 'Học liệu dùng chung', imp_award: 'Ghi nhận tại Educa', imp_ppt: 'Slide đã thiết kế',
    hub_kicker: 'Bộ 4 CV ATS chuẩn 1 trang', hub_title: 'Chọn đúng bản CV phù hợp với vị trí của bạn',
    hub_meta: '1 trang A4 · PDF chọn chữ 100% · Cập nhật 12/2026',
    cv1_t: 'Giáo dục & Giảng dạy', cv1_s: 'Gia sư Tiếng Anh, Điều phối, Hỗ trợ học viên',
    cv2_t: 'Tuyển dụng & HCNS', cv2_s: 'Headhunting, Sàng lọc CV, Hỗ trợ văn phòng',
    cv2b_t: 'Vận hành & Trợ lý', cv2b_s: 'Remote Ops, Sắp lịch, Điều phối đa bên',
    cvvn_t: 'Hành chính & Tổng vụ', cvvn_s: 'Bản Tiếng Việt cho doanh nghiệp Việt Nam',
    pr_kicker: '04 — Dự án & Sản phẩm', pr_title: 'Ứng dụng thực tế, thiết kế slide & hệ thống học tập.',
    pr_sub: 'Các web app đang chạy thật, bản đọc mẫu tương tác học liệu lớp 9, bộ thiết kế PowerPoint và cộng đồng tôi xây dựng.',
    p4_t: 'Góc Giáo viên Tiếng Anh THCS — Nền tảng Ôn thi Viên chức Full-Stack', p4_d: 'Hệ thống ôn thi viên chức giáo viên Tiếng Anh THCS chạy thực tế trên Next.js 15 App Router, TypeScript, Tailwind CSS, Zod 4 và Supabase (Auth, Postgres RLS & Storage). Nổi bật với quy trình xuất bản học liệu không tốn phí API AI (sinh prompt tối ưu cho NotebookLM → kiểm tra JSON theo schema Zod 4 có phiên bản → duyệt mâu thuẫn 1 chạm → nhúng PDF Google Drive 0 MB Storage & Ẩn/Khôi phục an toàn); không gian học chia đôi 60/40 kéo đổi tỷ lệ, highlight 5 màu có ghim & đồng bộ Cloud, hiển thị rich text + LaTeX và xuất PDF bài học A4. Bảo mật chấm điểm phía máy chủ bằng Postgres RPC (tách khóa đáp án riêng, chống nộp trùng) và đồng bộ tiến độ đa thiết bị — kèm Thi thử 60 phút, Sổ câu sai, Flashcard 3D, Diễn đàn, Phòng học Pomodoro + Google Meet và đồng bộ báo cáo Google Sheets/Docs qua Apps Script.',
    p3_t: 'MING HIUS 2D/3D Smart LMS — Hệ sinh thái Tự học Tiếng Trung (HSK 1→5) & Tiếng Anh 1.095 Ngày', p3_d: 'Nền tảng học ngoại ngữ 2D/3D tự động hóa 100% từ NotebookLM JSON — tích hợp Vườn Trúc & Gấu Trúc 3D (Three.js), Phòng Tự Học Focus Flight Địa Cầu 3D (nhúng YouTube/Web & Mixer âm thanh), Võ Đường Cử Chỉ Webcam (MediaPipe), Đấu Boss 2D, Tone Hero, Chấm Nét Chữ Hán, Khám Phá Thế Giới Google Earth 3D và đồng bộ Google Sheets + Zalo Bot.',
    p1_t: 'Hệ thống Lớp Kèm Online 1-1 & Ôn thi Lớp 10', p1_d: 'Web app giảng dạy đồng bộ 100% Google Sheets & Calendar — tích hợp đồng hồ Pomodoro, lịch Google Meet, luyện Tiếng Anh theo Unit và đẩy điểm tự động.',
    p2_t: 'Vũ Trụ Trả Lời — Web App Tương Tác & Tĩnh Tâm', p2_d: 'Ứng dụng web tương tác triển khai trên Cloudflare Workers & GitHub với bàn xòe quạt 22 lá 3D, âm cảnh thư giãn và nhật ký soi chiếu cá nhân.',
    p_live: 'Mở ứng dụng ↗', p_code: 'Mã nguồn GitHub ↗', p_zoom: 'Xem giao diện',
    g9_t: 'Ôn thi Lớp 9 — Trọn bộ Đề cương Tương tác & Tải về', g9_d: 'Hai bộ đề cương tự biên soạn theo quy trình 5 bước (Tiếng Anh 9 · 55 trang & Toán 9 Kết nối tri thức · 75 trang). Lật xem từng trang thật ngay trên trình duyệt, làm thử Mini-Quiz hoặc tải trực tiếp file gốc.',
    g9_btn1: 'Đọc Tiếng Anh 9 (55tr) ✦', g9_btn2: 'Đọc Toán 9 (75tr) ✦',
    g9_dl1: '↓ Tải Tiếng Anh .DOCX', g9_dl2: '↓ Tải Toán .PDF',
    sl_kicker: 'PowerPoint & Thiết kế Bài giảng', sl_title: '46+ Bộ Slide · 49+ Video Trình chiếu · 139+ Đơn hàng',
    sl_sub: 'Bấm vào bất kỳ bộ nào để mở trình chiếu tương tác (163 slide HD thật từ 4 bộ hoàn chỉnh) — lật bằng phím ← →, tự động chạy, hoặc tải file .PPTX gốc.',
    sys1_d: 'Hệ thống tự động hóa nội dung và chương trình giảng dạy Tiếng Anh lớp 6–9 trên Google Apps Script, Gemini Notebook & NotebookLM.',
    sys2_d: 'Nền tảng học Tiếng Anh tích hợp AI đang phát triển trên hệ sinh thái Google Workspace (Apps Script, Sheets, Forms, Docs, Slides), NotebookLM & Antigravity.',
    sys3_t: 'Công cụ Đánh giá & Game Học tập Tương tác', sys3_d: 'Ứng dụng HTML ôn tập, trò chơi PowerPoint và bài tập đánh giá ngữ pháp THCS phục vụ giảng dạy và nghiên cứu Thạc sĩ TESOL.',
    cm_who: 'Ngoài giờ làm việc', cm_quote: 'Chia sẻ công cụ thực tế & thói quen học tập bình tĩnh.', cm_sub: 'Sáng tạo nội dung · Dẫn dắt cộng đồng · Học tập suốt đời',
    cm_th: 'Chia sẻ sách, kinh nghiệm dạy Tiếng Anh & các bộ slide tự biên soạn.',
    cm_tt: 'Chuỗi 100 ngày ngữ pháp & phát triển bản thân.',
    cm_zl_t: 'Góc nhỏ GV Tiếng Anh THCS ↗', cm_zl: 'Cộng đồng giáo viên Tiếng Anh THCS chia sẻ học liệu và kinh nghiệm giảng dạy.',
    qc1: 'Múi giờ: GMT+7 (Việt Nam)', qc2: 'Lịch làm: Ban ngày & Remote linh hoạt', qc3: 'Ngôn ngữ: Việt · Anh · Trung (Cơ bản)',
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
    exp_kicker: '05 — Kinh nghiệm', exp_title: 'Kinh nghiệm làm việc, lọc theo đúng nhu cầu của bạn.',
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
    edu_kicker: '06 — Học vấn', edu_title: 'Học vấn & phát triển liên tục.',
    d1_t: 'Ứng viên Thạc sĩ — Lý luận và Phương pháp dạy học bộ môn Tiếng Anh (TESOL)',
    d1_org: 'Trường Đại học Tôn Đức Thắng · Mã ngành 8140111 · Định hướng Ứng dụng',
    d1_date: '10/2026 · Ứng viên',
    d1_p: 'Tình trạng xét tuyển: đã nộp Bài luận Dự định Nghiên cứu, đang chờ kết quả xét tuyển; chưa nhập học.',
    rp_badge: 'BÀI LUẬN DỰ ĐỊNH NGHIÊN CỨU · 13 TRANG',
    rp_title: '“Phát triển và Đánh giá Tính khả dụng của Bộ công cụ Đánh giá Quá trình số (Digital Formative Assessment Toolkit) trong Dạy học Ngữ pháp Tiếng Anh cấp THCS”',
    rp_desc: 'Đề cương nghiên cứu ứng dụng 4 giai đoạn (Phân tích nhu cầu → Thiết kế nguyên mẫu → Đánh giá tính khả dụng & ứng dụng bởi giáo viên → Hoàn thiện), đề xuất chu trình đánh giá quá trình ngữ pháp số gồm 5 hợp phần: Phiếu đầu/cuối giờ số, Mini-Quiz chẩn đoán, Nhật ký lỗi ngữ pháp, Rubric phản hồi nhanh và Cẩm nang triển khai cho giáo viên.',
    rp_read: '📄 Đọc Bài luận Nghiên cứu (PDF)',
    rp_dl: '↓ Tải xuống PDF',
    d2_t: 'Cử nhân Ngôn ngữ Anh',
    d2_org: 'Trường Đại học Đồng Nai · Xếp loại: Khá (Good) · Số vào sổ: 1022/K11-D3-CQ25',
    d2_date: '10/2021 — 07/2025',
    d2_btn: '🎓 Xem ảnh Bằng Cử nhân',
    d3_t: 'Chứng chỉ Bồi dưỡng Nghiệp vụ Sư phạm THCS (Đã hoàn thành)',
    d3_org: 'Trường ĐH Sư phạm Hà Nội 2 · ĐTB: 8.10/10 (34 tín chỉ) · Số hiệu: SP2.CCNVTHCS.26.03780',
    d3_date: '07/2025 — 08/2026',
    d3_p: 'Hoàn thành 16 học phần sư phạm (34 tín chỉ, ĐTB 8.10/10), đạt điểm tuyệt đối 10/10 ở Thực hành kỹ năng giáo dục, Thực tập sư phạm 1 và Thực tập sư phạm 2 tại trường THCS.',
    d3_btn_cert: '📜 Xem ảnh Chứng chỉ NVSP',
    d3_btn_trans: '📊 Xem Bảng điểm (34 tín chỉ)',
    c_view_pdf: '📄 Xem Chứng chỉ gốc (PDF)',
    btn_pdf_short: 'Tải PDF Hồ sơ',
    btn_portfolio_pdf: 'Tải PDF Portfolio',
    living_note: 'Hồ sơ sống (Living Portfolio) — được cập nhật thường xuyên các dự án, chứng chỉ xác thực & tiến độ nghiên cứu mới nhất (Cập nhật 12/2026).',
    footer_updated: 'Hồ sơ được cập nhật thường xuyên (12/2026)',
    cert_title: 'Chứng chỉ & Phát triển chuyên môn',
    ef_badge: 'CHỨNG CHỈ EF SET · 4 KỸ NĂNG',
    ef_title: 'Chứng chỉ Tiếng Anh EF SET — 56/100 (B2 Trung Cao Cấp)',
    ef_org: 'EF Standard English Test (Chuẩn CEFR) · Chứng chỉ xác thực trực tuyến',
    ef_read: 'Đọc (Reading)',
    ef_speak: 'Nói (Speaking)',
    ef_write: 'Viết (Writing)',
    ef_listen: 'Nghe (Listening)',
    ef_desc: 'Kỹ năng Đọc đạt chuẩn C2 Proficient (72/100) đọc hiểu tốt tài liệu kỹ thuật, học thuật & vận hành phức tạp; Nói (53/100) và Viết (51/100) đạt chuẩn B2 giao tiếp họp hành, thuyết trình & soạn báo cáo/email thuyết phục; Nghe đạt B1 (49/100). Quy đổi tương đương IELTS 5.5–6.0 / TOEFL iBT 72–94.',
    ef_verify: '↗ Xác thực chứng chỉ gốc',
    ef_preview: '🔍 Xem ảnh chứng chỉ',
    c1_p: 'Sự khác biệt giữa người học, quản lý lớp học, ngôn ngữ lớp học và đánh giá liên tục.',
    c2_p: 'Thành thạo ngôn ngữ, dạy học phân hóa, lập kế hoạch bài giảng, học tập tương tác và truyền đạt cuốn hút.',
    l1: 'Tiếng Việt', l1v: 'Bản ngữ', l2: 'Tiếng Anh', l2v: 'B2 Trung Cao Cấp (EF SET 56/100 · Đọc C2)',
    l3: 'Tiếng Trung', l3v: 'Đang học · giao tiếp cơ bản',
    ct_kicker: '07 — Liên hệ', ct_title: 'Cùng làm việc nhé.',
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
    if (typeof renderWorkflow === 'function') renderWorkflow(currentWf, false);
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

  /* ---------- Live Vietnam Clock (GMT+7) ---------- */
  const clockEl = $('#vn-clock');
  function updateClock() {
    if (!clockEl) return;
    try {
      const now = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
      clockEl.textContent = `${now} GMT+7`;
    } catch (_) { clockEl.textContent = 'GMT+7'; }
  }
  updateClock();
  setInterval(updateClock, 30000);

  /* ---------- Interactive 4-Tab Workflows ---------- */
  const WF_DATA = {
    edu: {
      en: {
        title: 'Online Learner & Material System (200+ Learners)',
        tools: 'Google Sheets · LMS · Zoom · AI Drafting',
        rows: [
          ['Multi-Day Class Scheduling', 'Recurring weekly slots across primary & secondary learners', '95%+ Attendance', 'teal'],
          ['Digital Material Customization', 'Reusable slides & worksheets shared across 10+ instructors', 'Standardized', 'blue'],
          ['Monthly Progress & Parent Notes', 'Structured assessments, error tracking & clear parent updates', '4.8 / 5.0 Rating', 'indigo']
        ]
      },
      vi: {
        title: 'Hệ thống Theo dõi Học viên & Học liệu (200+ Học viên)',
        tools: 'Google Sheets · LMS · Zoom · AI',
        rows: [
          ['Điều phối lịch dạy định kỳ', 'Quản lý lịch nhiều ngày cho học sinh tiểu học & THCS', '95%+ Chuyên cần', 'teal'],
          ['Chuẩn hóa học liệu số', 'Slide & phiếu bài tập dùng chung cho hơn 10 giáo viên', 'Chuẩn hóa', 'blue'],
          ['Báo cáo tháng & phản hồi phụ huynh', 'Đánh giá định kỳ, ghi chú tiến độ rõ ràng từng em', '4.8 / 5.0 Hài lòng', 'indigo']
        ]
      }
    },
    hr: {
      en: {
        title: 'Remote Teacher Headhunting & Screening Pipeline',
        tools: 'Google Sheets · Competency Rubric · Meet',
        rows: [
          ['High-Volume CV Screening', 'Filter teacher applications against language & teaching criteria', 'Structured Rubric', 'blue'],
          ['Interview Coordination', 'Schedule demo lessons, send reminders & follow up with candidates', 'Zero Missed Slots', 'teal'],
          ['Evaluation & Recommendations', 'Deliver clear candidate scorecards & hiring notes to management', 'Decision-Ready', 'indigo']
        ]
      },
      vi: {
        title: 'Quy trình Sàng lọc & Phỏng vấn Giáo viên Từ xa',
        tools: 'Google Sheets · Bộ tiêu chí · Google Meet',
        rows: [
          ['Sàng lọc hồ sơ số lượng lớn', 'Đối chiếu CV ứng viên giáo viên theo tiêu chí ngôn ngữ & sư phạm', 'Tiêu chí rõ ràng', 'blue'],
          ['Điều phối lịch phỏng vấn', 'Sắp lịch dạy thử, gửi nhắc hẹn và bám sát phản hồi ứng viên', 'Đúng tiến độ', 'teal'],
          ['Tổng hợp đánh giá & đề xuất', 'Gửi nhận xét có cấu trúc và đề xuất tuyển chọn cho quản lý', 'Sẵn sàng duyệt', 'indigo']
        ]
      }
    },
    ops: {
      en: {
        title: 'Offline Product Sample & Admin Coordination (Lac Ty)',
        tools: 'MS Excel · Cross-Team Follow-Up · Docs',
        rows: [
          ['Sample Timeline Tracking', 'Monitor footwear sample stages & flag upcoming deadlines early', 'On-Time Tracking', 'blue'],
          ['Cross-Department Communication', 'Bridge updates & documentation between internal production teams', 'Clear Handoffs', 'teal'],
          ['Admin Records & Reporting', 'Maintain clean files, checklists & daily operational summaries', 'Audit-Ready', 'indigo']
        ]
      },
      vi: {
        title: 'Điều phối Mẫu Sản phẩm & Hành chính Nhà máy (Lạc Tỷ)',
        tools: 'MS Excel · Phối hợp đa bộ phận · Hồ sơ',
        rows: [
          ['Theo dõi tiến độ mẫu sản phẩm', 'Cập nhật từng công đoạn mẫu giày dép và nhắc mốc deadline', 'Bám sát tiến độ', 'blue'],
          ['Phối hợp thông tin nội bộ', 'Kết nối tài liệu và trao đổi giữa các bộ phận sản xuất liên quan', 'Thông suốt', 'teal'],
          ['Lưu trữ hồ sơ & báo cáo ngày', 'Sắp xếp chứng từ, checklist và tổng hợp tiến độ hằng ngày', 'Ngăn nắp', 'indigo']
        ]
      }
    },
    ppt: {
      en: {
        title: 'Automated Slide Design Order Pipeline (139+ Requests)',
        tools: 'Google Forms → Sheets · PowerPoint · Canva',
        rows: [
          ['Auto-Intake & Priority Triage', 'Forms automatically classify Express / Urgent / Standard orders', '139+ Requests', 'blue'],
          ['Visual Deck & Video Production', 'Clean layouts, typography & animated MP4 slide previews', '46+ Decks · 49+ MP4', 'teal'],
          ['Revision & Delivery Tracker', 'Status columns track pending feedback, completion & handoff', 'End-to-End', 'indigo']
        ]
      },
      vi: {
        title: 'Hệ thống Tự động hóa Đơn Thiết kế Slide (139+ Yêu cầu)',
        tools: 'Google Forms → Sheets · PowerPoint · Canva',
        rows: [
          ['Tiếp nhận & phân loại tự động', 'Google Form tự gắn nhãn Đơn siêu tốc / Gấp / Bình thường về Sheet', '139+ Đơn hàng', 'blue'],
          ['Thiết kế Slide & Video trình chiếu', 'Dàn trang trực quan, xuất trọn bộ PPTX và video MP4 mượt mà', '46+ Bộ · 49+ Video', 'teal'],
          ['Theo dõi chỉnh sửa & bàn giao', 'Cập nhật trạng thái từng đơn đến khi hoàn tất bàn giao', 'Khép kín', 'indigo']
        ]
      }
    }
  };
  let currentWf = 'edu';
  function renderWorkflow(key, animate = true) {
    currentWf = key;
    const stage = $('#wf-stage');
    if (!stage) return;
    const d = (WF_DATA[key] || WF_DATA.edu)[lang] || WF_DATA.edu.en;
    stage.innerHTML = `
      <div class="wf-meta">
        <div class="wf-title">${d.title}</div>
        <span class="wf-tools">${d.tools}</span>
      </div>
      <div class="wf-rows">
        ${d.rows.map(([t, s, b, c]) => `<div class="wf-row"><div><b>${t}</b><span>${s}</span></div><span class="wf-badge ${c}">${b}</span></div>`).join('')}
      </div>`;
    if (animate && window.gsap && !RM) {
      gsap.from('.wf-meta, .wf-row', { y: 14, opacity: 0, duration: .42, stagger: .06, ease: 'power3.out' });
    }
  }
  $$('.wf-tab').forEach(btn => btn.addEventListener('click', () => {
    $$('.wf-tab').forEach(b => { const on = b === btn; b.classList.toggle('is-active', on); b.setAttribute('aria-selected', on); });
    renderWorkflow(btn.dataset.wf, true);
  }));
  renderWorkflow('edu', false);

  /* ---------- Modal Scroll Lock Helper ---------- */
  function syncScrollLock() {
    const anyOpen = ($('#lightbox') && !$('#lightbox').hidden) ||
                    ($('#reader-modal') && !$('#reader-modal').hidden) ||
                    ($('#deck-modal') && !$('#deck-modal').hidden) ||
                    ($('#cmd-backdrop') && !$('#cmd-backdrop').hidden);
    if (anyOpen) {
      document.body.style.overflow = 'hidden';
      lenis && lenis.stop();
    } else {
      document.body.style.overflow = '';
      lenis && lenis.start();
    }
  }

  /* ---------- Lightbox Viewer ---------- */
  const lb = $('#lightbox'), lbImg = $('#lb-img'), lbCap = $('#lb-cap');
  function openLightbox(src, cap) {
    if (!lb) return;
    lbImg.src = src; lbImg.alt = cap || ''; lbCap.textContent = cap || '';
    lb.hidden = false; lb.setAttribute('aria-hidden', 'false');
    syncScrollLock();
    if (window.gsap && !RM) gsap.fromTo('.lb-box', { scale: .92, opacity: 0 }, { scale: 1, opacity: 1, duration: .32, ease: 'power3.out' });
  }
  function closeLightbox() { if (!lb || lb.hidden) return; lb.hidden = true; lb.setAttribute('aria-hidden', 'true'); syncScrollLock(); }
  $$('[data-lightbox]').forEach(el => el.addEventListener('click', () => openLightbox(el.dataset.lightbox, el.dataset.caption)));
  lb && lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('.lb-close')) closeLightbox(); });

  /* ---------- Full Portfolio A4 PDF Export ---------- */
  function exportPortfolioPdf() {
    $$('.reveal').forEach(el => el.classList.add('is-in'));
    const prevTitle = document.title;
    document.title = 'Portfolio-Tran-Minh-Hieu-2026';
    window.print();
    setTimeout(() => { document.title = prevTitle; }, 600);
  }
  $$('[data-export-portfolio-pdf]').forEach(btn => btn.addEventListener('click', exportPortfolioPdf));

  /* ---------- Full Interactive Grade 9 Document Reader (PDF.js + Quiz + Download) ---------- */
  if (window.pdfjsLib) {
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
  }
  const PDF_BOOKS = {
    en9: { pdf: 'docs/Tieng-Anh-9-On-Tap-KTCK1.pdf', primary: 'docs/Tieng-Anh-9-On-Tap-KTCK1.docx', primaryLabel: '↓ .DOCX', pages: 55 },
    math9: { pdf: 'docs/Toan-9-De-Cuong-On-Tap-HK1.pdf', primary: '', primaryLabel: '', pages: 75 }
  };
  const QUIZ_HTML = `
    <span class="rd-sub">MINI-QUIZ TƯƠNG TÁC · TIẾNG ANH 9 &amp; TOÁN 9</span>
    <h4>Kiểm tra nhanh 4 câu trọng tâm (Bấm chọn đáp án)</h4>
    <div class="rd-box"><b>Câu 1 (Tiếng Anh 9 — Ngữ âm -ED):</b> Chọn từ có phần gạch chân <u>ed</u> phát âm khác:<div class="rd-quiz" data-explain="Chính xác! 'wanted' kết thúc bằng âm /t/ nên -ed đọc /ɪd/; các từ còn lại đọc /t/.">
      <button type="button" class="rd-opt" data-ans="0">A. missed</button>
      <button type="button" class="rd-opt" data-ans="1">B. wanted</button>
      <button type="button" class="rd-opt" data-ans="0">C. stopped</button>
      <button type="button" class="rd-opt" data-ans="0">D. washed</button>
    </div></div>
    <div class="rd-box"><b>Câu 2 (Tiếng Anh 9 — Câu điều ước Wish):</b> "She is short." → Viết lại đúng:<div class="rd-quiz" data-explain="Chính xác! Câu ước ở hiện tại dùng S + wish(es) + S + V2/were (mọi ngôi dùng were).">
      <button type="button" class="rd-opt" data-ans="0">A. She wishes she is taller.</button>
      <button type="button" class="rd-opt" data-ans="1">B. She wishes she were taller.</button>
      <button type="button" class="rd-opt" data-ans="0">C. She wish she were taller.</button>
    </div></div>
    <div class="rd-box"><b>Câu 3 (Toán 9 — Căn bậc hai):</b> Điều kiện xác định của biểu thức <code>√(x − 3)</code> là:<div class="rd-quiz" data-explain="Chính xác! Biểu thức dưới dấu căn bậc hai phải không âm: x − 3 ≥ 0 ⇔ x ≥ 3.">
      <button type="button" class="rd-opt" data-ans="0">A. x &gt; 3</button>
      <button type="button" class="rd-opt" data-ans="1">B. x ≥ 3</button>
      <button type="button" class="rd-opt" data-ans="0">C. x ≤ 3</button>
    </div></div>
    <div class="rd-box"><b>Câu 4 (Toán 9 — Bất phương trình):</b> Nghiệm của bất phương trình <code>−3x + 6 &gt; 0</code> là:<div class="rd-quiz" data-explain="Chính xác! −3x &gt; −6 ⇔ x &lt; 2 (chia hai vế cho số âm −3 phải đổi chiều bất đẳng thức).">
      <button type="button" class="rd-opt" data-ans="0">A. x &gt; 2</button>
      <button type="button" class="rd-opt" data-ans="1">B. x &lt; 2</button>
      <button type="button" class="rd-opt" data-ans="0">C. x &gt; −2</button>
    </div></div>`;

  const rdModal = $('#reader-modal'), rdPdfWrap = $('#rd-pdf-wrap'), rdCanvas = $('#rd-canvas');
  const rdLoading = $('#rd-loading'), rdContent = $('#rd-content'), rdPageIn = $('#rd-page-in');
  const rdTotal = $('#rd-total'), rdZval = $('#rd-zval'), rdDlPrimary = $('#rd-dl-primary'), rdDlPdf = $('#rd-dl-pdf');
  const pdfCache = {};
  let rdBook = 'en9', rdPage = 1, rdScale = 1.0, rdNumPages = 55, rdRenderTask = null, rdSeq = 0;

  async function renderPdfPage(animate = true) {
    const seq = ++rdSeq;
    const cfg = PDF_BOOKS[rdBook];
    if (!cfg || !window.pdfjsLib) return;
    rdPdfWrap.hidden = false;
    rdContent.hidden = true;
    $('#rd-jump-wrap').hidden = false;
    $('#rd-zoom-wrap').hidden = false;
    $('#rd-prev').hidden = false;
    $('#rd-next').hidden = false;

    rdLoading.hidden = false;
    rdLoading.textContent = 'Loading page...';
    try {
      if (!pdfCache[rdBook]) {
        pdfCache[rdBook] = await pdfjsLib.getDocument(cfg.pdf).promise;
      }
      if (seq !== rdSeq) return;
      const pdf = pdfCache[rdBook];
      rdNumPages = pdf.numPages;
      rdPage = Math.max(1, Math.min(rdPage, rdNumPages));
      rdPageIn.max = rdNumPages;
      rdPageIn.value = rdPage;
      rdTotal.textContent = `/ ${rdNumPages}`;
      rdZval.textContent = `${Math.round(rdScale * 100)}%`;
      $('#rd-prev').disabled = rdPage <= 1;
      $('#rd-next').disabled = rdPage >= rdNumPages;

      const page = await pdf.getPage(rdPage);
      if (seq !== rdSeq) return;
      const stageW = Math.max(300, Math.min(820, ($('#rd-stage').clientWidth || 760) - 40));
      const baseVp = page.getViewport({ scale: 1 });
      const fitScale = (stageW / baseVp.width) * rdScale;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const vp = page.getViewport({ scale: fitScale * dpr });

      if (rdRenderTask) { try { rdRenderTask.cancel(); } catch (_) {} }
      rdCanvas.width = vp.width;
      rdCanvas.height = vp.height;
      rdCanvas.style.width = Math.round(vp.width / dpr) + 'px';
      const ctx = rdCanvas.getContext('2d');
      rdRenderTask = page.render({ canvasContext: ctx, viewport: vp });
      await rdRenderTask.promise;
      if (seq !== rdSeq) return;
      rdLoading.hidden = true;
      $('#rd-stage').scrollTop = 0;
      if (animate && window.gsap && !RM) {
        gsap.fromTo(rdCanvas, { opacity: .35, y: 10 }, { opacity: 1, y: 0, duration: .26, ease: 'power2.out' });
      }
    } catch (err) {
      if (err && err.name === 'RenderingCancelledException') return;
      rdLoading.textContent = 'Unable to preview PDF — use Download button above.';
    }
  }

  function renderReader(animate = true) {
    $$('.rd-tab').forEach(b => b.classList.toggle('is-active', b.dataset.rdBook === rdBook));
    if (rdBook === 'quiz') {
      rdPdfWrap.hidden = true;
      rdContent.hidden = false;
      $('#rd-jump-wrap').hidden = true;
      $('#rd-zoom-wrap').hidden = true;
      $('#rd-prev').hidden = true;
      $('#rd-next').hidden = true;
      rdDlPrimary.hidden = true;
      rdDlPdf.hidden = true;
      rdContent.innerHTML = QUIZ_HTML;
      $$('.rd-opt', rdContent).forEach(opt => opt.addEventListener('click', () => {
        const quiz = opt.closest('.rd-quiz');
        const ok = opt.dataset.ans === '1';
        $$('.rd-opt', quiz).forEach(o => o.classList.remove('is-wrong', 'is-right'));
        opt.classList.add(ok ? 'is-right' : 'is-wrong');
        let fb = $('.rd-fb', quiz.parentElement);
        if (!fb) { fb = document.createElement('div'); quiz.parentElement.appendChild(fb); }
        fb.className = 'rd-fb ' + (ok ? 'ok' : 'err');
        fb.textContent = ok ? ('✓ ' + (quiz.dataset.explain || 'Chính xác!')) : '✕ Chưa đúng — thử chọn lại đáp án khác nhé!';
      }));
      if (animate && window.gsap && !RM) gsap.fromTo(rdContent, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: .3, ease: 'power3.out' });
      return;
    }
    const cfg = PDF_BOOKS[rdBook] || PDF_BOOKS.en9;
    rdDlPdf.hidden = false;
    rdDlPdf.href = cfg.pdf;
    if (cfg.primary) {
      rdDlPrimary.hidden = false;
      rdDlPrimary.href = cfg.primary;
      rdDlPrimary.textContent = cfg.primaryLabel;
    } else {
      rdDlPrimary.hidden = true;
    }
    renderPdfPage(animate);
  }

  function openReader(book = 'en9') {
    if (!rdModal) return;
    rdBook = book; rdPage = 1; rdScale = 1.0;
    rdModal.hidden = false; rdModal.setAttribute('aria-hidden', 'false');
    syncScrollLock();
    renderReader(false);
    if (window.gsap && !RM) gsap.fromTo('.rd-modal', { scale: .94, y: 18, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: .36, ease: 'power3.out' });
  }
  function closeReader() { if (!rdModal || rdModal.hidden) return; rdModal.hidden = true; rdModal.setAttribute('aria-hidden', 'true'); syncScrollLock(); }
  $$('[data-open-reader]').forEach(b => b.addEventListener('click', () => openReader(b.dataset.openReader)));
  $$('.rd-tab').forEach(b => b.addEventListener('click', () => { rdBook = b.dataset.rdBook; rdPage = 1; rdScale = 1.0; renderReader(true); }));
  $('#rd-prev') && $('#rd-prev').addEventListener('click', () => { if (rdPage > 1) { rdPage--; renderPdfPage(true); } });
  $('#rd-next') && $('#rd-next').addEventListener('click', () => { if (rdPage < rdNumPages) { rdPage++; renderPdfPage(true); } });
  rdPageIn && rdPageIn.addEventListener('change', () => {
    const v = parseInt(rdPageIn.value, 10);
    if (!isNaN(v)) { rdPage = Math.max(1, Math.min(v, rdNumPages)); renderPdfPage(true); }
  });
  $('#rd-zout') && $('#rd-zout').addEventListener('click', () => { rdScale = Math.max(0.6, +(rdScale - 0.15).toFixed(2)); renderPdfPage(false); });
  $('#rd-zin') && $('#rd-zin').addEventListener('click', () => { rdScale = Math.min(2.0, +(rdScale + 0.15).toFixed(2)); renderPdfPage(false); });
  $('#rd-close') && $('#rd-close').addEventListener('click', closeReader);
  rdModal && rdModal.addEventListener('click', e => { if (e.target === rdModal) closeReader(); });

  /* ---------- Interactive PowerPoint Slide Deck Player ---------- */
  const DECKS = {
    day25: { title: 'Day 25 · Error Analysis & Corrective Feedback', dir: 'assets/decks/day25', count: 16, pptx: 'docs/ppt/Day-25-Error-Analysis.pptx' },
    day26: { title: 'Day 26 · CCQs & ICQs — ELT Classroom Series', dir: 'assets/decks/day26', count: 12, pptx: 'docs/ppt/Day-26-ELT-Visual-Deck.pptx' },
    day27: { title: 'Day 27 · Communicative Competence & Discourse', dir: 'assets/decks/day27', count: 13, pptx: 'docs/ppt/Day-27-Classroom-Craft.pptx' },
    eng9ppt: { title: 'Grade 9 English · HK1 Full Review Slide Deck', dir: 'assets/decks/eng9ppt', count: 122, pptx: 'docs/ppt/De-Cuong-HK1-Tieng-Anh.pptx' }
  };
  const dkModal = $('#deck-modal'), dkTitle = $('#dk-title'), dkCounter = $('#dk-counter');
  const dkImg = $('#dk-img'), dkThumbs = $('#dk-thumbs'), dkDl = $('#dk-dl'), dkPlay = $('#dk-play');
  let dkKey = 'day25', dkIdx = 1, dkTimer = null;
  const slideUrl = (deck, n) => `${deck.dir}/s${String(n).padStart(2, '0')}.jpg`;

  function stopAutoPlay() {
    if (dkTimer) { clearInterval(dkTimer); dkTimer = null; }
    if (dkPlay) dkPlay.textContent = '▶ Auto';
  }
  function showSlide(n, animate = true) {
    const deck = DECKS[dkKey];
    if (!deck) return;
    dkIdx = ((n - 1 + deck.count) % deck.count) + 1;
    dkCounter.textContent = `Slide ${dkIdx} / ${deck.count}`;
    dkImg.src = slideUrl(deck, dkIdx);
    dkImg.alt = `${deck.title} — Slide ${dkIdx}`;
    // Preload next slide
    const nextImg = new Image();
    nextImg.src = slideUrl(deck, (dkIdx % deck.count) + 1);
    $$('.dk-thumb', dkThumbs).forEach((t, i) => {
      const on = i + 1 === dkIdx;
      t.classList.toggle('is-active', on);
      if (on) t.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
    });
    if (animate && window.gsap && !RM) {
      gsap.fromTo(dkImg, { opacity: .35, scale: .985 }, { opacity: 1, scale: 1, duration: .25, ease: 'power2.out' });
    }
  }
  function openDeck(key) {
    const deck = DECKS[key];
    if (!deck || !dkModal) return;
    stopAutoPlay();
    dkKey = key;
    dkTitle.textContent = deck.title;
    dkDl.href = deck.pptx;
    dkThumbs.innerHTML = Array.from({ length: deck.count }, (_, i) => {
      const n = i + 1;
      return `<button type="button" class="dk-thumb" data-sn="${n}" aria-label="Slide ${n}"><img src="${slideUrl(deck, n)}" loading="lazy" alt=""><span>${n}</span></button>`;
    }).join('');
    $$('.dk-thumb', dkThumbs).forEach(b => b.addEventListener('click', () => { stopAutoPlay(); showSlide(+b.dataset.sn, true); }));
    dkModal.hidden = false; dkModal.setAttribute('aria-hidden', 'false');
    syncScrollLock();
    showSlide(1, false);
    if (window.gsap && !RM) gsap.fromTo('.dk-modal', { scale: .94, y: 18, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: .34, ease: 'power3.out' });
  }
  function closeDeck() {
    if (!dkModal || dkModal.hidden) return;
    stopAutoPlay();
    dkModal.hidden = true; dkModal.setAttribute('aria-hidden', 'true');
    syncScrollLock();
  }
  $$('[data-open-deck]').forEach(el => el.addEventListener('click', () => openDeck(el.dataset.openDeck)));
  $('#dk-prev') && $('#dk-prev').addEventListener('click', () => { stopAutoPlay(); showSlide(dkIdx - 1, true); });
  $('#dk-next') && $('#dk-next').addEventListener('click', () => { stopAutoPlay(); showSlide(dkIdx + 1, true); });
  $('#dk-play') && $('#dk-play').addEventListener('click', () => {
    if (dkTimer) { stopAutoPlay(); }
    else {
      dkPlay.textContent = '⏸ Pause';
      dkTimer = setInterval(() => showSlide(dkIdx + 1, true), 3000);
    }
  });
  $('#dk-close') && $('#dk-close').addEventListener('click', closeDeck);
  dkModal && dkModal.addEventListener('click', e => { if (e.target === dkModal) closeDeck(); });

  /* ---------- Linear-style Command Palette (Ctrl+K / ⌘K) ---------- */
  const cmdBg = $('#cmd-backdrop'), cmdInput = $('#cmd-input'), cmdList = $('#cmd-list');
  const CMD_ITEMS = [
    { label: 'Jump → Interactive Workflows & CV Hub', hint: 'Section', run: () => jumpTo('#workflows') },
    { label: 'Jump → Projects, Slides & Community', hint: 'Section', run: () => jumpTo('#projects') },
    { label: 'Jump → Experience & Role Lens', hint: 'Section', run: () => jumpTo('#experience') },
    { label: 'Jump → Education & Certificates', hint: 'Section', run: () => jumpTo('#education') },
    { label: 'Open → Grade 9 English Full Reader (55p)', hint: 'PDF + DOCX', run: () => openReader('en9') },
    { label: 'Open → Grade 9 Math Full Reader (75p)', hint: 'PDF', run: () => openReader('math9') },
    { label: 'Play → Day 25 PowerPoint Deck (16 Slides)', hint: 'PPTX', run: () => openDeck('day25') },
    { label: 'Play → Grade 9 English PowerPoint (122 Slides)', hint: 'PPTX', run: () => openDeck('eng9ppt') },
    { label: 'Switch Language → English / Tiếng Việt', hint: 'EN / VI', run: () => setLang(lang === 'en' ? 'vi' : 'en') },
    { label: 'Copy Email → tranhieuhtv.hieu@gmail.com', hint: 'Clipboard', run: () => $('[data-copy]') && $('[data-copy]').click() },
    { label: 'Download → CV 1 (Education & Teaching)', hint: 'PDF', run: () => triggerDl('cv/CV1-Tran-Minh-Hieu-Education-Teaching.pdf') },
    { label: 'Download → CV 2 (Recruitment & HR Admin)', hint: 'PDF', run: () => triggerDl('cv/CV2-Tran-Minh-Hieu-Recruitment-HR-Admin.pdf') },
    { label: 'Download → CV 2B (Operations & Assistant)', hint: 'PDF', run: () => triggerDl('cv/CV2B-Tran-Minh-Hieu-PA-Remote-Operations.pdf') },
    { label: 'Download → CV VN (Hành chính Tổng vụ)', hint: 'PDF', run: () => triggerDl('cv/CV-VN-Tran-Minh-Hieu-Hanh-Chinh-Tong-Vu-HCNS.pdf') }
  ];
  function jumpTo(sel) {
    const el = $(sel);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -70 });
    else window.scrollTo({ top: el.offsetTop - 70, behavior: RM ? 'auto' : 'smooth' });
  }
  function triggerDl(href) { const a = document.createElement('a'); a.href = href; a.download = ''; a.click(); }
  function renderCmd(q = '') {
    if (!cmdList) return;
    const f = q.trim().toLowerCase();
    const list = CMD_ITEMS.filter(x => !f || x.label.toLowerCase().includes(f) || x.hint.toLowerCase().includes(f));
    cmdList.innerHTML = list.map((x, i) => `<button type="button" class="cmd-item" data-ci="${i}"><span>${x.label}</span><small>${x.hint}</small></button>`).join('') || '<div class="p-4 text-center text-xs text-slate-400">No matching commands</div>';
    $$('.cmd-item', cmdList).forEach(btn => btn.addEventListener('click', () => {
      const item = list[+btn.dataset.ci];
      closeCmd();
      item && item.run();
    }));
  }
  function openCmd() {
    if (!cmdBg) return;
    cmdBg.hidden = false; cmdBg.setAttribute('aria-hidden', 'false');
    syncScrollLock();
    cmdInput.value = ''; renderCmd('');
    setTimeout(() => cmdInput.focus(), 20);
    if (window.gsap && !RM) gsap.fromTo('.cmd-modal', { y: -16, scale: .96, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: .25, ease: 'power3.out' });
  }
  function closeCmd() { if (!cmdBg || cmdBg.hidden) return; cmdBg.hidden = true; cmdBg.setAttribute('aria-hidden', 'true'); syncScrollLock(); }
  $('#cmd-trigger') && $('#cmd-trigger').addEventListener('click', openCmd);
  cmdBg && cmdBg.addEventListener('click', e => { if (e.target === cmdBg) closeCmd(); });
  cmdInput && cmdInput.addEventListener('input', e => renderCmd(e.target.value));
  cmdInput && cmdInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const first = $('.cmd-item', cmdList);
      if (first) { e.preventDefault(); first.click(); }
    }
  });
  window.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); cmdBg && cmdBg.hidden ? openCmd() : closeCmd(); }
    if (e.key === 'Escape') { closeCmd(); closeLightbox(); closeReader(); closeDeck(); }
    if (dkModal && !dkModal.hidden) {
      if (e.key === 'ArrowRight') { e.preventDefault(); stopAutoPlay(); showSlide(dkIdx + 1, true); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); stopAutoPlay(); showSlide(dkIdx - 1, true); }
      else if (e.key === ' ') { e.preventDefault(); dkPlay && dkPlay.click(); }
    } else if (rdModal && !rdModal.hidden && rdBook !== 'quiz' && document.activeElement !== rdPageIn) {
      if (e.key === 'ArrowRight' && rdPage < rdNumPages) { e.preventDefault(); rdPage++; renderPdfPage(true); }
      else if (e.key === 'ArrowLeft' && rdPage > 1) { e.preventDefault(); rdPage--; renderPdfPage(true); }
    }
  });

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
    $$('[data-ring]').forEach(c => { c.style.strokeDashoffset = 226.2 * (1 - (+c.dataset.ring) / 100); });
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

    // Ambient cursor halo
    const glow = $('#cursor-glow');
    if (glow) {
      document.body.classList.add('has-pointer');
      const gx = gsap.quickTo(glow, 'x', { duration: .55, ease: 'power3.out' });
      const gy = gsap.quickTo(glow, 'y', { duration: .55, ease: 'power3.out' });
      window.addEventListener('pointermove', e => { gx(e.clientX - 220); gy(e.clientY - 220); }, { passive: true });
    }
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

  // Animated SVG Impact Rings
  $$('[data-ring]').forEach(circle => {
    const target = 226.2 * (1 - (+circle.dataset.ring) / 100);
    gsap.to(circle, {
      strokeDashoffset: target, duration: 1.5, ease: 'power3.out',
      scrollTrigger: { trigger: circle, start: 'top 88%', once: true }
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
