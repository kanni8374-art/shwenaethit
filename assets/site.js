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

  for (const field of fields) {
    const key = field.dataset.field;
    const fromLink = params.get(key);
    field.value = fromLink !== null ? fromLink : (stored?.[key] ?? defaults[key]);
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

  function shareUrl() {
    const url = new URL("invite.html", window.location.href);
    url.searchParams.set("theme", theme);
    for (const field of fields) url.searchParams.set(field.dataset.field, field.value.trim());
    return url.toString();
  }

  fields.forEach(field => field.addEventListener("input", () => { render(); save(); }));
  document.querySelectorAll("[data-theme-choice]").forEach(button => {
    button.addEventListener("click", () => setTheme(button.dataset.themeChoice));
  });
  document.querySelector("#print-button").addEventListener("click", () => window.print());
  document.querySelector("#reset-button").addEventListener("click", () => {
    for (const field of fields) field.value = defaults[field.dataset.field];
    try { localStorage.removeItem(storageKey); } catch { /* Continue with the visible defaults. */ }
    render();
    status.textContent = "နမူနာစာသားအတိုင်း ပြန်ထားပါပြီ။";
  });
  document.querySelector("#share-button").addEventListener("click", async () => {
    const url = shareUrl();
    try {
      if (navigator.share) {
        await navigator.share({title: "မင်္ဂလာဖိတ်စာ — ရွှေနေ့သစ်", text: "ကျွန်တော်တို့ရဲ့ မင်္ဂလာဖိတ်စာကို ကြည့်ရှုပါ။", url});
        status.textContent = "ဖိတ်စာလင့်ခ်ကို မျှဝေလိုက်ပါပြီ။";
      } else {
        await navigator.clipboard.writeText(url);
        status.textContent = "ကိုယ်ပိုင်ဖိတ်စာလင့်ခ်ကို ကူးယူပြီးပါပြီ။";
      }
    } catch {
      status.textContent = "လင့်ခ်ကူးယူမှု မအောင်မြင်ပါ။ Browser ခွင့်ပြုချက်ကို စစ်ဆေးပါ။";
    }
  });

  render();
})();
