/* Shwe Nae Thit: inline Burmese invitation text editor (local browser save). */
(() => {
  const storageKey = 'shwenaethit-text-' + location.pathname.split('/').pop();
  const selectors = 'h1,h2,h3,p,dt,dd,.guest-to-name,.guest-to-label,.english-line,.leaf-hosts';
  const targets = [...document.querySelectorAll(selectors)].filter(el =>
    !el.closest('button,a,nav,.float-controls,.text-editor-dock,.modal-overlay') &&
    !el.matches('script,style') && el.childElementCount === 0 && el.textContent.trim().length
  );
  // Add the text on the Kinnara covers after existing fields to preserve saved IDs.
  document.querySelectorAll('.kinnara-cover .cover-label, .kinnara-cover .cover-names span, .kinnara-cover .cover-date')
    .forEach(el => targets.push(el));
  targets.forEach((el, i) => { el.dataset.editTextId = String(i); });
  const restore = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
      targets.forEach(el => { if (typeof saved[el.dataset.editTextId] === 'string') el.textContent = saved[el.dataset.editTextId]; });
    } catch (_) {}
  };
  restore();
  const dock = document.createElement('aside');
  dock.className = 'text-editor-dock'; dock.setAttribute('aria-label','ဖိတ်စာစာသားပြင်ဆင်ရန်');
  dock.innerHTML = '<button type="button" data-action="toggle" aria-pressed="false">✎ စာသားပြင်ရန်</button><button type="button" data-action="save">သိမ်းရန်</button><button type="button" data-action="print">PDF ထုတ်ရန်</button><button type="button" data-action="reset">မူလစာသား</button><span class="text-editor-help">ပြင်ဆင်ရန် စာသားကိုနှိပ်ပါ</span>';
  document.body.append(dock);
  const style = document.createElement('style');
  style.textContent = '.text-editor-dock{position:fixed;z-index:9999;right:12px;bottom:12px;display:flex;flex-wrap:wrap;align-items:center;gap:7px;padding:9px 11px;background:rgba(36,20,19,.94);border:1px solid #d4af37;border-radius:14px;box-shadow:0 6px 24px #0004;color:#fff;font:14px/1.4 system-ui,sans-serif}.text-editor-dock button{border:1px solid #d4af37;border-radius:999px;background:#fff8e8;color:#4a1420;padding:8px 12px;font:inherit;cursor:pointer}.text-editor-dock [data-action=toggle][aria-pressed=true]{background:#d4af37;color:#23140a}.text-editor-help{font-size:12px;color:#f3dfad;padding:0 4px}.text-edit-active [data-edit-text-id]{cursor:text;outline:1px dashed #b88a1e;outline-offset:3px}.text-edit-active [data-edit-text-id]:focus{outline:2px solid #c99e2e;background:#fff9e8;color:#24170f}@media(max-width:560px){.text-editor-dock{left:8px;right:8px;bottom:8px;justify-content:center}.text-editor-help{flex-basis:100%;text-align:center}}@media print{.text-editor-dock{display:none!important}}';
  document.head.append(style);
  let editing = false;
  dock.addEventListener('click', ev => {
    const action = ev.target.closest('button')?.dataset.action; if (!action) return;
    if (action === 'toggle') {
      editing = !editing; document.body.classList.toggle('text-edit-active', editing);
      targets.forEach(el => { el.contentEditable = String(editing); el.spellcheck = false; });
      const b = dock.querySelector('[data-action=toggle]'); b.setAttribute('aria-pressed', String(editing)); b.textContent = editing ? '✓ ပြင်ဆင်မှု ပြီးပါပြီ' : '✎ စာသားပြင်ရန်';
    }
    if (action === 'save') {
      const values = {}; targets.forEach(el => { values[el.dataset.editTextId] = el.textContent; });
      try { localStorage.setItem(storageKey, JSON.stringify(values)); dock.querySelector('.text-editor-help').textContent = 'ဤစက်တွင် သိမ်းပြီးပါပြီ'; }
      catch (_) { dock.querySelector('.text-editor-help').textContent = 'သိမ်းမရပါ၊ browser storage ကိုစစ်ပါ'; }
    }
    if (action === 'print') window.print();
    if (action === 'reset' && confirm('ပြင်ထားသောစာသားများကို မူလအတိုင်း ပြန်ထားမလား။')) { localStorage.removeItem(storageKey); location.reload(); }
  });
})();

