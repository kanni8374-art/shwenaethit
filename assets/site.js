(() => {
  const themes = {
    crimson: {
      label: "CRIMSON & GOLD",
      image: "assets/studio/art/wedding-10-crimson-gold.webp",
      alt: "ကြက်သွေးနှင့်ရွှေရောင် မြန်မာ့ရိုးရာဖိတ်စာအလှဆင်ပုံ"
    },
    silver: {
      label: "MIDNIGHT SILVER",
      image: "assets/studio/art/wedding-09-midnight-silver.webp",
      alt: "ညသန်းခေါင်ပြာနှင့် ငွေရောင် မြန်မာ့ရိုးရာဖိတ်စာအလှဆင်ပုံ"
    }
  };

  const defaults = {
    groom: "မောင်လင်းထက်",
    bride: "မမြတ်နိုး",
    hosts: "ဦး...၊ ဒေါ်... တို့၏ သားသမီး",
    date: "၂၀၂၇ ခုနှစ်၊ ဇန်နဝါရီလ ၁၇ ရက် (တနင်္ဂနွေနေ့)",
    time: "နံနက် ၁၀ နာရီမှ မွန်းတည့် ၁၂ နာရီအထိ",
    venue: "ရန်ကုန်မြို့ရှိ မင်္ဂလာခန်းမ",
    message: "ကြွရောက်ချီးမြှင့်ပေးပါရန် လေးစားစွာ ဖိတ်ကြားအပ်ပါသည်။"
  };

  const form = document.querySelector("#invite-form");
  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  const storageKey = "shwenaethit-invitation-v1";
  const stored = (() => {
    try { return JSON.parse(localStorage.getItem(storageKey) || "null"); }
    catch { return null; }
  })();
  let theme = themes[params.get("theme")] ? params.get("theme") : (stored?.theme === "silver" ? "silver" : "crimson");
  const fields = [...form.querySelectorAll("[data-field]")];
  const status = document.querySelector("#status-message");
  const invitation = document.querySelector("#invitation");
  const art = document.querySelector("#invitation-art");
  const themeLabel = document.querySelector("#theme-label");
  const copy = invitation.querySelector(".invitation-copy");
  const previewTip = document.querySelector(".preview-tip");
  const defaultTip = previewTip.textContent;

  function fitInvitation() {
    const maxSize = Math.max(7, Math.min(13, invitation.clientWidth * 0.031));
    const minSize = Math.max(6, Math.min(9, invitation.clientWidth * 0.021));
    let size = maxSize;
    copy.style.fontSize = size + "px";
    while (copy.scrollHeight > copy.clientHeight + 1 && size > minSize) {
      size = Math.max(minSize, size - 0.5);
      copy.style.fontSize = size + "px";
    }
    previewTip.textContent = copy.scrollHeight > copy.clientHeight + 1
      ? "စာသားများ ရှည်နေပါသည်။ ဖိတ်စာပေါ် အပြည့်အစုံပေါ်စေရန် စာတိုအောင် ပြင်ပေးပါ။"
      : defaultTip;
  }

  for (const field of fields) {
    const key = field.dataset.field;
    field.value = stored?.[key] ?? defaults[key];
  }

  function render() {
    for (const field of fields) {
      const output = document.querySelector(`[data-output="${field.dataset.field}"]`);
      if (output) output.textContent = field.value.trim();
    }
    invitation.dataset.theme = theme;
    art.src = themes[theme].image;
    art.alt = themes[theme].alt;
    themeLabel.textContent = themes[theme].label;
    document.querySelectorAll("[data-theme-choice]").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.themeChoice === theme));
    });
    fitInvitation();
  }

  function save() {
    const data = Object.fromEntries(fields.map(field => [field.dataset.field, field.value]));
    try {
      localStorage.setItem(storageKey, JSON.stringify({...data, theme}));
      status.textContent = "ပြင်ဆင်ထားသောစာသားကို ဒီ browser ထဲတွင် သိမ်းထားပါပြီ။";
    } catch {
      status.textContent = "ဒီ browser မှာ အလိုအလျောက်မသိမ်းနိုင်ပါ။ မျှဝေမည့်လင့်ခ်ကို အသုံးပြုပါ။";
    }
  }

  function setTheme(nextTheme) {
    if (!themes[nextTheme]) return;
    theme = nextTheme;
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.set("theme", theme);
    window.history.replaceState({}, "", nextUrl);
    render();
    save();
  }

  fields.forEach(field => field.addEventListener("input", () => { render(); save(); }));
  document.querySelectorAll("[data-theme-choice]").forEach(button => {
    button.addEventListener("click", () => setTheme(button.dataset.themeChoice));
  });
  document.querySelector("#reset-button").addEventListener("click", () => {
    for (const field of fields) field.value = defaults[field.dataset.field];
    try { localStorage.removeItem(storageKey); } catch { /* Continue with the visible defaults. */ }
    render();
    status.textContent = "နမူနာစာသားအတိုင်း ပြန်ထားပါပြီ။";
  });

  render();
  if ("ResizeObserver" in window) new ResizeObserver(fitInvitation).observe(invitation);
  else window.addEventListener("resize", fitInvitation);
})();
