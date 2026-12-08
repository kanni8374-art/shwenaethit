
/* =========================================================================
   Myanmar Digital Wedding Invitation — Interactive Engine (8 Themes)
   Includes: Opening Curtain/Door, Canvas Particles, Gentle Harp Melody,
   Smooth Auto-Scroll, Smart Countdown, Lightbox Gallery, RSVP/Wishes,
   Digital Gift Modal, and Customer 8-Theme Switcher Drawer.
   ========================================================================= */

(function() {
  const cfg = window.INVITE_CONFIG || {};


  const EVENT_LISTS = {
    wedding: {
      title: "မင်္ဂလာဆောင် နမူနာ (၈) မျိုး",
      prefix: "theme",
      wishesKey: "mm_wedding_wishes_v1",
      defaultWishes: [
        { name: "ဦးမင်းသူ နှင့် ဒေါ်သီတာ", attend: "တက်ရောက်ပါမည်", msg: "မောင်အေးချမ်းမင်း နှင့် မအိသန္တာကိုတို့ နှစ်ဦးသား သက်ဆုံးတိုင် ချစ်ခင်ကြင်နာစွာဖြင့် ရွှေလက်တွဲ မြဲကြပါစေ။" },
        { name: "ကိုဇော်လင်းထွန်း", attend: "တက်ရောက်ပါမည်", msg: "မင်္ဂလာရက်မြတ်မှစ၍ စိတ်ချမ်းသာ ကိုယ်ကျန်းမာစွာဖြင့် ပျော်ရွှင်သော အိမ်ထောင်သည်ဘဝကို ပိုင်ဆိုင်နိုင်ကြပါစေ။" }
      ]
    },
    shinbyu: {
      title: "ရှင်ပြု၊ နားသ နမူနာ (၈) မျိုး",
      prefix: "shinbyu",
      wishesKey: "mm_shinbyu_wishes_v1",
      defaultWishes: [
        { name: "ဦးကျော်ဇင် နှင့် ဒေါ်မေသန်း", attend: "ကြွရောက်ချီးမြှင့်ပါမည်", msg: "မွန်မြတ်သော ရှင်ပြု၊ နားသ အလှူတော်မင်္ဂလာအတွက် ဝမ်းမြောက်ဝမ်းသာ သာဓု၊ သာဓု၊ သာဓု ခေါ်ဆိုအပ်ပါသည်။" },
        { name: "ကိုသက်နိုင် နှင့် မိသားစု", attend: "အဝေးမှ သာဓုခေါ်ဆိုပါသည်", msg: "သာသနာ့ဘောင်သို့ ဝင်ရောက်မည့် ရှင်သာမဏေလောင်းနှင့် မိသားစုအပေါင်း ဘေးရန်ကင်းရှင်း ကျန်းမာချမ်းသာကြပါစေ။" }
      ]
    },
    soonkat: {
      title: "မင်္ဂလာဆွမ်းကပ် နမူနာ (၈) မျိုး",
      prefix: "soonkat",
      wishesKey: "mm_soonkat_wishes_v1",
      defaultWishes: [
        { name: "ဒေါ်ခင်မာလာ နှင့် မိသားစု", attend: "ကြွရောက်ပါမည်", msg: "မင်္ဂလာဦး ဆွမ်းကပ်အလှူတော်အတွက် သာဓု၊ သာဓု၊ သာဓု ခေါ်ဆိုပါသည်။ ကျက်သရေမင်္ဂလာအပေါင်းနှင့် ပြည့်စုံကြပါစေ။" },
        { name: "ကိုမင်းခန့်", attend: "အဝေးမှ သာဓုခေါ်ဆိုပါသည်", msg: "ကောင်းမှုကုသိုလ်အကျိုးကြောင့် လိုအင်ဆန္ဒအဝဝ ပြည့်ဝပြီး အေးချမ်းသာယာကြပါစေ။" }
      ]
    },
    birthday: {
      title: "မွေးနေ့ဖိတ်စာ နမူနာ (၈) မျိုး",
      prefix: "birthday",
      wishesKey: "mm_birthday_wishes_v1",
      defaultWishes: [
        { name: "မဆုမြတ်နိုး", attend: "တက်ရောက်ပါမည်", msg: "Happy Birthday ပါ သူငယ်ချင်းရေ! မွေးနေ့မှစ၍ နောင်နှစ်ပေါင်းများစွာတိုင် စိတ်ချမ်းသာ ကိုယ်ကျန်းမာပြီး လိုရာဆန္ဒတွေ ပြည့်ဝပါစေ။" },
        { name: "ကိုအာကာ နှင့် သူငယ်ချင်းများ", attend: "တက်ရောက်ပါမည်", msg: "ပျော်ရွှင်ဖွယ် မွေးနေ့ရက်မြတ်ဖြစ်ပါစေ! ညနေပွဲမှာ ဆုံကြမယ်နော်။" }
      ]
    }
  };
  const activeEv = EVENT_LISTS[cfg.eventType || "wedding"] || EVENT_LISTS.wedding;

  const ALL_THEMES = [
    { num: "01", file: activeEv.prefix + "-01-royal-gold.html", mm: "ရွှေမြန်မာ ဂန္ထဝင်", en: "Royal Burmese Gold", dot: "#7A1220" },
    { num: "02", file: activeEv.prefix + "-02-sage-botanical.html", mm: "သဘာဝ စိမ်းနုရောင်", en: "Sage Green & Botanical", dot: "#4F6D54" },
    { num: "03", file: activeEv.prefix + "-03-dusty-rose.html", mm: "နှင်းဆီဖျော့ ရိုမန်းတစ်", en: "Dusty Rose & Blush", dot: "#B36372" },
    { num: "04", file: activeEv.prefix + "-04-classic-ivory.html", mm: "ဆင်စွယ်နှင့် ရှန်ပိန်ရောင်", en: "Classic Ivory & Champagne", dot: "#C8AA76" },
    { num: "05", file: activeEv.prefix + "-05-emerald-luxury.html", mm: "မြစိမ်းနှင့် ရွှေရောင်", en: "Emerald & Gold Luxury", dot: "#0B3B2E" },
    { num: "06", file: activeEv.prefix + "-06-navy-celestial.html", mm: "နက်ပြာရောင် ခေတ်မီဟန်", en: "Navy Blue & Silver Gold", dot: "#16284C" },
    { num: "07", file: activeEv.prefix + "-07-terracotta-bagan.html", mm: "အုတ်ကြွပ်ရောင် နွေးထွေးဟန်", en: "Terracotta & Bagan Rust", dot: "#A6462E" },
    { num: "08", file: activeEv.prefix + "-08-pastel-lavender.html", mm: "ခရမ်းနုရောင် စိတ်ကူးယဉ်", en: "Pastel Lavender & Lilac", dot: "#8B6BAF" }
  ];

  // ---------- 1. Burmese Numeral Helper ----------
  const MM_DIGITS = ['၀','၁','၂','၃','၄','၅','၆','၇','၈','၉'];
  function toMM(n) {
    return String(n).padStart(2, '0').replace(/\d/g, d => MM_DIGITS[Number(d)]);
  }

  // ---------- 2. Gentle Wedding Harp Melody (Web Audio API — zero broken MP3!) ----------
  let audioCtx = null;
  let musicTimer = null;
  let isMusicPlaying = false;
  let customAudio = null;

  function playNote(freq, duration, delay) {
    if (!audioCtx) return;
    const now = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc2.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.065, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    const subGain = audioCtx.createGain();
    subGain.gain.value = 0.18;
    osc.connect(gain);
    osc2.connect(subGain);
    subGain.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc2.start(now);
    osc.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
  }

  // Soft romantic pentatonic wedding chime loop (C major / pentatonic inspired by Burmese harp)
  const MELODY = [
    [261.63, 1.4], [329.63, 1.2], [392.00, 1.4], [523.25, 2.0],
    [440.00, 1.2], [392.00, 1.4], [329.63, 1.8], [293.66, 1.4],
    [329.63, 1.2], [392.00, 1.4], [587.33, 1.6], [523.25, 2.2],
    [392.00, 1.2], [440.00, 1.4], [329.63, 1.6], [261.63, 2.2]
  ];
  let noteIdx = 0;

  function startMusic() {
    if (isMusicPlaying) return;
    // Check if user placed optional custom music.mp3
    if (cfg.customMusicUrl && !customAudio) {
      customAudio = new Audio(cfg.customMusicUrl);
      customAudio.loop = true;
      customAudio.volume = 0.45;
    }
    if (customAudio) {
      customAudio.play().catch(() => startSynthMusic());
      isMusicPlaying = true;
      updateMusicUI();
      return;
    }
    startSynthMusic();
  }

  function startSynthMusic() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      isMusicPlaying = true;
      updateMusicUI();
      const tick = () => {
        if (!isMusicPlaying) return;
        const [f, d] = MELODY[noteIdx % MELODY.length];
        playNote(f, d * 1.4, 0);
        // soft bass accompaniment every 4 notes
        if (noteIdx % 4 === 0) playNote(f / 2, 2.6, 0.02);
        noteIdx++;
        musicTimer = setTimeout(tick, 950);
      };
      tick();
    } catch (e) {}
  }

  function stopMusic() {
    isMusicPlaying = false;
    if (musicTimer) clearTimeout(musicTimer);
    if (customAudio) customAudio.pause();
    updateMusicUI();
  }

  function toggleMusic() {
    if (isMusicPlaying) stopMusic();
    else startMusic();
  }

  function updateMusicUI() {
    const btn = document.getElementById('btnMusic');
    if (!btn) return;
    btn.classList.toggle('active', isMusicPlaying);
    btn.innerHTML = isMusicPlaying ? '♪' : '✕';
    btn.title = isMusicPlaying ? 'တေးဂီတ ပိတ်ရန်' : 'တေးဂီတ ဖွင့်ရန်';
  }

  // ---------- 3. Gentle Auto-Scroll ----------
  let autoScrollOn = false;
  let scrollRaf = null;
  let scrollAccum = 0;

  function autoScrollLoop() {
    if (!autoScrollOn) return;
    scrollAccum += 0.52; // gentle cinematic reading speed
    if (scrollAccum >= 1) {
      const step = Math.floor(scrollAccum);
      window.scrollBy(0, step);
      scrollAccum -= step;
    }
    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 4) {
      stopAutoScroll();
      return;
    }
    scrollRaf = requestAnimationFrame(autoScrollLoop);
  }

  function startAutoScroll() {
    if (autoScrollOn) return;
    autoScrollOn = true;
    updateScrollUI();
    scrollRaf = requestAnimationFrame(autoScrollLoop);
  }

  function stopAutoScroll() {
    autoScrollOn = false;
    if (scrollRaf) cancelAnimationFrame(scrollRaf);
    updateScrollUI();
  }

  function toggleAutoScroll() {
    if (autoScrollOn) stopAutoScroll();
    else startAutoScroll();
  }

  function updateScrollUI() {
    const btn = document.getElementById('btnAutoScroll');
    if (!btn) return;
    btn.classList.toggle('active', autoScrollOn);
    btn.innerHTML = autoScrollOn ? '❚❚' : '↓';
    btn.title = autoScrollOn ? 'Auto-Scroll ရပ်ရန်' : 'Auto-Scroll ဖွင့်ရန်';
  }

  // Pause auto-scroll gracefully if user interacts
  ['wheel', 'touchstart', 'keydown'].forEach(ev => {
    window.addEventListener(ev, () => { if (autoScrollOn) stopAutoScroll(); }, { passive: true });
  });

  // ---------- 4. Envelope / Opening Gate ----------
  window.openInvitation = function() {
    const cover = document.getElementById('openingCover');
    if (!cover) return;
    cover.classList.add('opened');
    document.body.classList.remove('locked');
    startMusic();
    // Play hero video gently
    const vid = document.getElementById('heroVideo');
    if (vid && document.getElementById('heroVideoWrap')?.style.display !== 'none') vid.play().catch(() => {});
    // Start gentle auto-scroll after 2.4s so guest enjoys hero first
    setTimeout(() => {
      if (window.scrollY < 40) startAutoScroll();
    }, 2400);
    setTimeout(() => { cover.style.display = 'none'; }, 1150);
  };

  // ---------- 5. Theme-Specific Canvas Particles ----------
  function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;
    window.addEventListener('resize', () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    });

    const silver = document.body.dataset.effect === 'silver' || document.body.dataset.design === 'wedding-09';
    const mode = cfg.particleMode || (silver ? 'silver_butterflies' : 'gold_butterflies');
    const colors = cfg.particleColors || (silver ? ['#bccce2','#e9f2ff','#a4b8d6'] : ['#D4AF37', '#F3D98B', '#FFF3C4']);
    const count = window.innerWidth < 700 ? 18 : 28;
    const items = [];

    for (let i = 0; i < count; i++) {
      items.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 4.5 + 2,
        vx: (Math.random() - 0.5) * 0.55,
        vy: mode === 'fireflies' ? -(Math.random() * 0.45 + 0.15) : (Math.random() * 0.55 + 0.18),
        a: Math.random() * Math.PI * 2,
        va: (Math.random() - 0.5) * 0.03,
        color: colors[i % colors.length],
        alpha: Math.random() * 0.55 + 0.25,
        kind: (mode.includes('butterflies') && i % 5 === 0) ? 'butterfly' : mode
      });
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      for (const p of items) {
        p.x += p.vx + Math.sin(p.a) * 0.35;
        p.y += p.vy;
        p.a += p.va;
        if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; }
        if (p.y < -20) { p.y = H + 20; p.x = Math.random() * W; }
        if (p.x > W + 20) p.x = -20;
        if (p.x < -20) p.x = W + 20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.a);
        ctx.fillStyle = p.color;

        if (p.kind === 'butterfly') {
          const flap = Math.abs(Math.sin(p.a * 5)) * 0.7 + 0.3;
          ctx.globalAlpha = 0.78;
          ctx.beginPath();
          ctx.ellipse(-4 * flap, -2, 5 * flap, 3.2, -0.3, 0, Math.PI * 2);
          ctx.ellipse(4 * flap, -2, 5 * flap, 3.2, 0.3, 0, Math.PI * 2);
          ctx.ellipse(-3 * flap, 3, 3.5 * flap, 2.2, 0.2, 0, Math.PI * 2);
          ctx.ellipse(3 * flap, 3, 3.5 * flap, 2.2, -0.2, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'petals' || p.kind === 'leaves' || p.kind === 'lavender') {
          ctx.globalAlpha = p.alpha;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 1.6, p.r * 0.85, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'stars') {
          const twinkle = (Math.sin(p.a * 4) + 1) * 0.4 + 0.2;
          ctx.globalAlpha = twinkle;
          const s = p.r * 1.1;
          ctx.beginPath();
          ctx.moveTo(0, -s); ctx.lineTo(s * 0.28, -s * 0.28);
          ctx.lineTo(s, 0); ctx.lineTo(s * 0.28, s * 0.28);
          ctx.lineTo(0, s); ctx.lineTo(-s * 0.28, s * 0.28);
          ctx.lineTo(-s, 0); ctx.lineTo(-s * 0.28, -s * 0.28);
          ctx.closePath();
          ctx.fill();
        } else {
          // glowing gold dust / fireflies / champagne shimmer
          const pulse = (Math.sin(p.a * 3) + 1) * 0.35 + 0.25;
          ctx.globalAlpha = pulse;
          ctx.shadowBlur = 10;
          ctx.shadowColor = p.color;
          ctx.beginPath();
          ctx.arc(0, 0, p.r * 0.65, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      requestAnimationFrame(draw);
    }
    draw();
  }

  // ---------- 6. Smart Demo Countdown Timer ----------
  function initCountdown() {
    // If target wedding date has passed, automatically demo-count 28 days ahead so customers always see ticking numbers
    let target = new Date(cfg.weddingDateISO || "2026-12-05T07:00:00+06:30").getTime();
    if (target <= Date.now() + 60000) {
      target = Date.now() + (28 * 86400 + 6 * 3600 + 42 * 60) * 1000;
    }
    function tick() {
      const diff = Math.max(0, target - Date.now());
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      const elD = document.getElementById('cdDays');
      const elH = document.getElementById('cdHours');
      const elM = document.getElementById('cdMins');
      const elS = document.getElementById('cdSecs');
      if (elD) elD.textContent = toMM(d);
      if (elH) elH.textContent = toMM(h);
      if (elM) elM.textContent = toMM(m);
      if (elS) elS.textContent = toMM(s);
    }
    tick();
    setInterval(tick, 1000);
  }

  // ---------- 7. Hero Media Switcher (Video / Portrait) ----------
  window.switchHeroMedia = function(mode) {
    const vidBox = document.getElementById('heroVideoWrap');
    const imgBox = document.getElementById('heroPhotoWrap');
    const bVid = document.getElementById('tabVideo');
    const bImg = document.getElementById('tabPhoto');
    if (!vidBox || !imgBox) return;
    if (mode === 'video') {
      vidBox.style.display = 'block';
      imgBox.style.display = 'none';
      if (bVid) bVid.classList.add('active');
      if (bImg) bImg.classList.remove('active');
      const v = document.getElementById('heroVideo');
      if (v) v.play().catch(() => {});
    } else {
      vidBox.style.display = 'none';
      imgBox.style.display = 'block';
      if (bImg) bImg.classList.add('active');
      if (bVid) bVid.classList.remove('active');
    }
  };

  // ---------- 8. Lightbox Gallery ----------
  let galleryUrls = [];
  let currentPhotoIdx = 0;

  window.openLightbox = function(idx) {
    const lb = document.getElementById('lightboxModal');
    const img = document.getElementById('lightboxImg');
    const cap = document.getElementById('lightboxCap');
    if (!lb || !img) return;
    currentPhotoIdx = idx;
    img.src = galleryUrls[currentPhotoIdx].src;
    if (cap) cap.textContent = `${toMM(currentPhotoIdx + 1)} / ${toMM(galleryUrls.length)} — ${galleryUrls[currentPhotoIdx].alt}`;
    lb.classList.add('show');
  };

  window.closeLightbox = function() {
    const lb = document.getElementById('lightboxModal');
    if (lb) lb.classList.remove('show');
  };

  window.stepLightbox = function(dir) {
    currentPhotoIdx = (currentPhotoIdx + dir + galleryUrls.length) % galleryUrls.length;
    window.openLightbox(currentPhotoIdx);
  };

  // ---------- 9. Interactive Wishes & RSVP Demo ----------
  const DEFAULT_WISHES = [
    { name: "ဦးမင်းသူ နှင့် ဒေါ်သီတာ", attend: "တက်ရောက်မည်", msg: "မောင်အေးချမ်းမင်း နှင့် မအိသန္တာကိုတို့ နှစ်ဦးသား သက်ဆုံးတိုင် ချစ်ခင်ကြင်နာစွာဖြင့် ရွှေလက်တွဲ မြဲကြပါစေ။" },
    { name: "ကိုဇော်လင်းထွန်း", attend: "တက်ရောက်မည်", msg: "မင်္ဂလာရက်မြတ်မှစ၍ စိတ်ချမ်းသာ ကိုယ်ကျန်းမာစွာဖြင့် ပျော်ရွှင်သော အိမ်ထောင်သည်ဘဝကို ပိုင်ဆိုင်နိုင်ကြပါစေ။" },
    { name: "မဆုမြတ်နိုး", attend: "ဆုမွန်ကောင်းပို့သ", msg: "အရမ်းလှတဲ့ စုံတွဲလေးပါရှင်။ သာယာပျော်ရွှင်တဲ့ မိသားစုဘဝလေး တည်ဆောက်နိုင်ပါစေလို့ ဆုတောင်းပေးပါတယ်။" }
  ];

  function renderWishes() {
    const list = document.getElementById('wishesList');
    if (!list) return;
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem(activeEv.wishesKey) || '[]'); } catch(e) {}
    const all = [...saved, ...activeEv.defaultWishes];
    list.innerHTML = all.map(w => `
      <div class="wish-item">
        <div class="wish-head">
          <strong>${escapeHtml(w.name)}</strong>
          <span class="wish-tag">${escapeHtml(w.attend)}</span>
        </div>
        <p>${escapeHtml(w.msg)}</p>
      </div>
    `).join('');
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  }

  window.submitWish = function(e) {
    e.preventDefault();
    const nameEl = document.getElementById('wishName');
    const attendEl = document.getElementById('wishAttend');
    const msgEl = document.getElementById('wishMsg');
    if (!nameEl.value.trim() || !msgEl.value.trim()) return;
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem(activeEv.wishesKey) || '[]'); } catch(err) {}
    saved.unshift({ name: nameEl.value.trim(), attend: attendEl.value, msg: msgEl.value.trim() });
    try { localStorage.setItem(activeEv.wishesKey, JSON.stringify(saved.slice(0, 12))); } catch(err) {}
    nameEl.value = '';
    msgEl.value = '';
    renderWishes();
    showToast('ဆုမွန်ကောင်း ပေးပို့မှုအတွက် ကျေးဇူးတင်ပါသည်');
  };

  // ---------- 10. Digital Gift Modal & Toast ----------
  window.toggleGiftModal = function(show) {
    const m = document.getElementById('giftModal');
    if (m) m.classList.toggle('show', !!show);
  };

  window.copyAccount = function(num) {
    navigator.clipboard && navigator.clipboard.writeText(num);
    showToast('ဖုန်းနံပါတ် ' + num + ' ကို Copy ကူးပြီးပါပြီ');
  };

  function showToast(text) {
    let t = document.getElementById('inviteToast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'inviteToast';
      t.className = 'invite-toast';
      document.body.appendChild(t);
    }
    t.textContent = text;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2600);
  }

  // ---------- 11. Floating Theme Switcher Drawer (for Customer Demos) ----------
  function initDemoSwitcher() {
    const currentNum = cfg.themeNum || "01";
    const wrap = document.createElement('div');
    wrap.className = 'demo-switcher-wrap';
    wrap.innerHTML = `
      <button class="demo-fab" id="demoFab" title="နမူနာ ၈ မျိုး ပြောင်းကြည့်ရန်">
        <span class="demo-dot"></span> နမူနာ ၈ မျိုး
      </button>
      <div class="demo-drawer" id="demoDrawer">
        <div class="demo-drawer-head">
          <span>${activeEv.title}</span>
          <button id="demoClose" aria-label="Close">&times;</button>
        </div>
        <div class="demo-drawer-list">
          ${ALL_THEMES.map(t => `
            <a href="${t.file}" class="demo-item ${t.num === currentNum ? 'current' : ''}">
              <span class="demo-swatch" style="background:${t.dot}"></span>
              <span class="demo-txt">
                <strong>${t.num}. ${t.mm}</strong>
                <small>${t.en}</small>
              </span>
              ${t.num === currentNum ? '<span class="demo-now">လက်ရှိ</span>' : ''}
            </a>
          `).join('')}
        </div>
        <a href="memories.html" class="demo-back-all" style="color:#FFF3C4; border-bottom:1px solid rgba(255,255,255,0.08);">📸 ပွဲနေ့ Live Photo Wall စမ်းကြည့်ရန်</a>
        <a href="index.html" class="demo-back-all">&#8592; နမူနာစာရင်းအားလုံး (Catalog) သို့</a>
      </div>
    `;
    document.body.appendChild(wrap);

    const fab = document.getElementById('demoFab');
    const drawer = document.getElementById('demoDrawer');
    const closeBtn = document.getElementById('demoClose');
    fab.addEventListener('click', () => drawer.classList.toggle('open'));
    closeBtn.addEventListener('click', () => drawer.classList.remove('open'));
  }

  // ---------- 12. Scroll Reveal Observer ----------
  function initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach(e => e.classList.add('visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('visible');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(e => io.observe(e));
  }


  // ---------- 13. Personalized Guest Name (?to=...) & Add-to-Calendar (.ics) ----------
  function getGuestName() {
    try {
      const p = new URLSearchParams(window.location.search);
      const raw = sessionStorage.getItem('shwenaethit-preview-guest') || '';
      return raw.trim().slice(0, 60);
    } catch (e) { return ''; }
  }

  function applyGuestPersonalization() {
    const guest = getGuestName();
    const el = document.getElementById('guestGreeting');
    if (el) {
      if (guest) {
        el.innerHTML = `<span class="guest-to-label">အထူးဖိတ်ကြားအပ်သော ဧည့်သည်တော်</span><strong class="guest-to-name">${escapeHtml(guest)} ထံသို့</strong>`;
      } else {
        el.innerHTML = `<span class="guest-to-label">ချစ်ခင်လေးစားရပါသော</span><strong class="guest-to-name">ဧည့်သည်တော် နှင့် မိသားစု ထံသို့</strong>`;
      }
    }

  }

  window.downloadCalendarICS = function() {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Shwe Nae Thit Studio//Invitation//MY',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      'DTSTART:' + (cfg.icsStart || '20261205T003000Z'),
      'DTEND:' + (cfg.icsEnd || '20261205T043000Z'),
      'SUMMARY:' + (cfg.icsSummary || 'မင်္ဂလာဆွမ်းကပ် ဖိတ်ကြားလွှာ - မောင်အေးချမ်းမင်း နှင့် မအိသန္တာကို'),
      'DESCRIPTION:' + (cfg.icsDesc || 'မောင်အေးချမ်းမင်း နှင့် မအိသန္တာကို တို့၏ မင်္ဂလာဆွမ်းကပ်နှင့် ဧည့်ခံပွဲ အခမ်းအနား'),
      'LOCATION:' + (cfg.icsLoc || 'မတ္တရာမြို့၊ အမှတ် (၄) ကူးတို့ဆိပ်ရပ်၊ (ဦးတင်အောင်ကို) + ဒေါ်မော် နေအိမ်မင်္ဂလာမဏ္ဍပ်'),
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'wedding-invitation-2026-12-05.ics';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('ပွဲရက်ကို ဖုန်းပြက္ခဒိန် (.ics) အဖြစ် သိမ်းဆည်းပြီးပါပြီ');
  };


  // ---------- 14. FAQ Accordion & RSVP Attend Toggle ----------
  let rsvpAttending = true;
  window.setRsvpAttend = function(yes) {
    rsvpAttending = !!yes;
    const bY = document.getElementById('btnAttendYes');
    const bN = document.getElementById('btnAttendNo');
    if (bY) bY.classList.toggle('active', rsvpAttending);
    if (bN) bN.classList.toggle('active', !rsvpAttending);
  };

  window.toggleFaqItem = function(btn) {
    if (btn && btn.parentElement) btn.parentElement.classList.toggle('open');
  };

  // Override submitWish to support Attend Toggle + Guest Count (၁ ဦး ~ ၅ ဦး)
  window.submitWish = function(e) {
    e.preventDefault();
    const nameEl = document.getElementById('wishName');
    const countEl = document.getElementById('wishCount');
    const msgEl = document.getElementById('wishMsg');
    if (!nameEl || !nameEl.value.trim()) return;
    const countTxt = countEl ? countEl.value : '၁ ဦး';
    const statusTxt = rsvpAttending ? ('✓ တက်ရောက်ပါမည် (' + countTxt + ')') : 'မတက်ရောက်နိုင်ပါ';
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem(activeEv.wishesKey) || '[]'); } catch(err) {}
    saved.unshift({
      name: nameEl.value.trim(),
      attend: statusTxt,
      msg: (msgEl && msgEl.value.trim()) ? msgEl.value.trim() : 'မင်္ဂလာဆုမွန်ကောင်း ပို့သအပ်ပါသည်။'
    });
    try { localStorage.setItem(activeEv.wishesKey, JSON.stringify(saved.slice(0, 20))); } catch(err) {}
    nameEl.value = '';
    if (msgEl) msgEl.value = '';
    renderWishes();
    showToast('အကြောင်းပြန်ပေးသည့်အတွက် ကျေးဇူးအထူးတင်ရှိပါသည် 💐');
  };

  // ---------- Rotating photo gallery ----------
  function initPhotoCarousel(imgs) {
    const grid = document.querySelector('.gallery-grid');
    if (!grid || imgs.length < 2) {
      imgs.forEach((im, idx) => im.addEventListener('click', () => window.openLightbox(idx)));
      return;
    }
    const photos = Array.from(imgs);
    grid.classList.add('photo-carousel');
    const controls = document.createElement('div');
    controls.className = 'photo-carousel-controls';
    controls.innerHTML = '<button type="button" data-dir="-1" aria-label="ရှေ့ပုံ">‹</button><span aria-live="polite"></span><button type="button" data-dir="1" aria-label="နောက်ပုံ">›</button><button type="button" class="photo-motion" aria-label="ပုံလည်ခြင်း ရပ်ရန်">❚❚</button>';
    grid.insertAdjacentElement('afterend', controls);
    let current = 0, timer = null, paused = false;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function show() {
      photos.forEach((img, index) => {
        let d = (index - current + photos.length) % photos.length;
        if (d > photos.length / 2) d -= photos.length;
        img.dataset.slot = String(d);
        img.style.transform = 'translateX(-50%) translateX(' + (d * 57) + '%) scale(' + (d === 0 ? 1 : .86) + ') rotateY(' + (d < 0 ? 22 : d > 0 ? -22 : 0) + 'deg)';
        img.style.zIndex = String(10 - Math.abs(d));
        img.style.opacity = Math.abs(d) > 2 ? '0' : (d === 0 ? '1' : '.74');
        img.style.pointerEvents = Math.abs(d) > 1 ? 'none' : 'auto';
        img.setAttribute('aria-hidden', Math.abs(d) > 1 ? 'true' : 'false');
        img.tabIndex = Math.abs(d) > 1 ? -1 : 0;
      });
      controls.querySelector('span').textContent = (current + 1) + ' / ' + photos.length;
    }
    function step(dir) { current = (current + dir + photos.length) % photos.length; show(); }
    function stop() { if (timer) clearInterval(timer); timer = null; }
    function start() { stop(); if (!reduced && !paused) timer = setInterval(() => step(1), 4500); }
    photos.forEach((img, idx) => {
      img.setAttribute('role', 'button');
      const activate = () => {
        if (idx === current) window.openLightbox(idx);
        else { current = idx; show(); start(); }
      };
      img.addEventListener('click', activate);
      img.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); } });
    });
    controls.addEventListener('click', e => {
      const btn = e.target.closest('button'); if (!btn) return;
      if (btn.dataset.dir) { step(Number(btn.dataset.dir)); start(); }
      else { paused = !paused; btn.textContent = paused ? '▶' : '❚❚'; btn.setAttribute('aria-label',paused ? 'ပုံလည်ခြင်း ဖွင့်ရန်' : 'ပုံလည်ခြင်း ရပ်ရန်'); start(); }
    });
    grid.addEventListener('mouseenter', stop);
    grid.addEventListener('mouseleave', start);
    grid.addEventListener('focusin', stop);
    grid.addEventListener('focusout', start);
    let touchX = null, touchY = null;
    grid.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; touchY = e.touches[0].clientY; stop(); }, {passive:true});
    grid.addEventListener('touchend', e => {
      if (touchX !== null && e.changedTouches.length) {
        const dx = e.changedTouches[0].clientX - touchX;
        const dy = e.changedTouches[0].clientY - touchY;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
      }
      touchX = null; touchY = null; start();
    }, {passive:true});
    if (reduced) { paused = true; controls.querySelector('.photo-motion').hidden = true; }
    show(); start();
  }

  // ---------- Boot ----------
  document.addEventListener('DOMContentLoaded', () => {
    const imgs = document.querySelectorAll('.gallery-grid img');
    galleryUrls = Array.from(imgs).map(im => ({ src: im.getAttribute('src'), alt: im.getAttribute('alt') || '' }));
    initPhotoCarousel(imgs);

    const btnMusic = document.getElementById('btnMusic');
    if (btnMusic) btnMusic.addEventListener('click', toggleMusic);
    const btnScroll = document.getElementById('btnAutoScroll');
    if (btnScroll) btnScroll.addEventListener('click', toggleAutoScroll);

    initParticles();
    initCountdown();
    renderWishes();
    initReveal();
    initDemoSwitcher();
    applyGuestPersonalization();
  });
})();

