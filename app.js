/* The skin booklet people fill in by tapping. index.html: nothing is stored or sent, the person copies the
   answers into their own direct message. online.html (data-save): with the person's yes they go to the team's list. */
(() => {
  const DM = 'https://ig.me/m/shadibeautyy';
  const SAVE = document.documentElement.dataset.save || '';
  const GOOGLE = /^https?:/.test(SAVE);
  const ID = Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, '0')).join('');
  /** Answers of somebody under 18 are never stored: they copy them into the direct message. */
  const stores = () => SAVE && a.age !== 'زیر ۱۸ سال';
  const NONE = 'هیچ‌کدام';
  const a = { skin: '', worry: [], sens: [], have: [], am: [], pm: [], age: '', state: [], name: '', keep: false };
  const book = document.getElementById('book');
  const TYPES = [['چرب', 'oily', 'زود برق می‌زند'], ['خشک', 'dry', 'بعد از شستن می‌کشد'], ['مختلط', 'mixed', 'فقط پیشانی و بینی چرب است'], ['معمولی', 'normal', 'نه چرب، نه خشک']];
  const WORRY = [['لک', 'spot'], ['جوش', 'acne'], ['خشکی', 'flaky'], ['چروک', 'wrinkle'], ['منفذ باز', 'pore'], ['زیر چشم', 'eye'], ['قرمزی', 'red'], ['شلی پوست', 'loose'], ['کدری', 'dull']];
  const SENS = ['رتینول', 'ویتامین C', 'لایه‌بردار', 'عطر', 'ضدآفتاب', NONE, 'نمی‌دانم'];
  const HAVE = ['شوینده', 'تونر', 'سرم', 'کرم مرطوب‌کننده', 'ضدآفتاب', 'دور چشم', NONE];
  const AM = ['فقط آب', 'شوینده', 'سرم', 'کرم', 'ضدآفتاب', 'هیچی'];
  const PM = ['فقط آب', 'شوینده', 'سرم', 'کرم', 'هیچی'];
  const AGE = ['زیر ۱۸ سال', '۱۸ تا ۲۵ سال', '۲۶ تا ۳۵ سال', '۳۶ تا ۴۵ سال', '۴۶ تا ۵۵ سال', 'بالای ۵۵ سال'];
  const STATE = ['باردارم', 'شیر می‌دهم', 'یائسه شده‌ام', 'داروی پوستی می‌گیرم', NONE];
  const ALONE = [NONE, 'نمی‌دانم', 'هیچی'];

  const el = (tag, props = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) k in n ? (n[k] = v) : n.setAttribute(k, v);
    n.append(...kids); return n;
  };
  const img = (f, cls = '') => el('img', { src: f + '.jpg', alt: '', className: cls, draggable: false });
  const press = (b, on) => b.setAttribute('aria-pressed', String(on));

  /** Buttons where several may be on; "none" answers switch the others off. */
  function many(key, items, make, max, changed) {
    const btns = items.map((it, i) => {
      const v = Array.isArray(it) ? it[0] : it;
      const b = make(it, i); press(b, a[key].includes(v));
      b.onclick = () => {
        let s = a[key];
        if (s.includes(v)) s = s.filter((x) => x !== v);
        else if (ALONE.includes(v)) s = [v];
        else { s = s.filter((x) => !ALONE.includes(x)); s = max && s.length >= max ? [...s.slice(1), v] : [...s, v]; }
        a[key] = s;
        btns.forEach((x, j) => press(x, s.includes(Array.isArray(items[j]) ? items[j][0] : items[j])));
        changed();
      };
      return b;
    });
    return btns;
  }
  const chip = (t) => el('button', { type: 'button', className: 'chip' }, t);
  const tile = (t, f, small, i) => { const b = el('button', { type: 'button', className: 'tile' }, img(f), el('span', {}, t)); if (small) b.lastChild.append(el('small', {}, small)); b.style.animationDelay = i * 50 + 'ms'; return b; };
  const next = (label, ready) => { const b = el('button', { type: 'button', className: 'go', onclick: () => go(1) }, label); b.disabled = !ready(); b.sync = () => { b.disabled = !ready(); }; return b; };

  /* Quiet music. Phones only allow sound after a tap, so it starts with "open my booklet". */
  const song = new Audio(); song.loop = true; song.preload = 'none'; song.src = 'music.mp3';
  let quiet = false;
  const play = () => { if (!quiet) song.play().catch(() => { /* silent phone or blocked: the booklet works without it */ }); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) song.pause(); else if (at > 0) play(); });
  window.addEventListener('pagehide', () => song.pause());
  function sound() {
    const b = el('button', { type: 'button', className: 'sound' });
    const draw = () => { b.innerHTML = `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/>${quiet ? '<path d="M16 9.5l5 5m0-5l-5 5"/>' : '<path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>'}</svg>`; b.setAttribute('aria-label', quiet ? 'پخش آهنگ' : 'قطع آهنگ'); };
    b.onclick = () => { quiet = !quiet; if (quiet) song.pause(); else play(); draw(); };
    draw(); return b;
  }

  const pages = [
    () => { const s = el('section', { className: 'sheet cover' }, el('header', {}, el('h1', {}, 'شناسنامهٔ پوست'), el('p', {}, 'شادی بیوتی • فقط عکس‌ها را لمس کن')),
      el('div', { className: 'faces' }, img('cover-1'), img('cover-2'), img('cover-3')),
      el('div', { className: 'foot' }, el('button', { type: 'button', className: 'go', onclick: () => { play(); go(1); } }, 'دفترچه‌ام را باز کن'))); return s; },
    () => page('چند سالته؟', '', img('age', 'photo'), el('div', { className: 'chips' }, ...AGE.map((t) => { const b = chip(t); b.style.flex = '1 1 40%'; press(b, a.age === t); b.onclick = () => pick('age', t, b); return b; }))),
    () => page('پوستت کدام است؟', '', el('div', { className: 'tiles two' }, ...TYPES.map(([t, f, d], i) => { const b = tile(t, f, d, i); press(b, a.skin === t); b.onclick = () => pick('skin', t, b); return b; })),
      el('button', { type: 'button', className: 'link', onclick: () => { a.skin = 'نمی‌دانم'; go(1); } }, 'نمی‌دانم، شادی بگوید')),
    () => { const n = next('ورق بزن', () => a.worry.length > 0); return page('چه چیزی اذیتت می‌کند؟', 'تا ۳ تا را لمس کن', el('div', { className: 'tiles three' }, ...many('worry', WORRY, ([t, f], i) => tile(t, f, '', i), 3, () => n.sync())), n); },
    () => { const n = next('ورق بزن', () => a.sens.length > 0); return page('پوستت با چه چیزی بد شد؟', 'سوخت، قرمز شد یا خارش گرفت', img('drop', 'photo'), el('div', { className: 'chips' }, ...many('sens', SENS, chip, 0, () => n.sync())), n); },
    () => { const n = next('ورق بزن', () => a.have.length > 0); return page('الان چه چیزهایی داری؟', '', img('shelf', 'photo'), el('div', { className: 'chips' }, ...many('have', HAVE, chip, 0, () => n.sync())), n); },
    () => { const n = next('ورق بزن', () => a.am.length > 0 && a.pm.length > 0); const band = (f, t) => el('div', { className: 'band' }, img(f), el('b', {}, t));
      return page('به صورتت چه می‌زنی؟', '', band('sun', 'صبح'), el('div', { className: 'chips' }, ...many('am', AM, chip, 0, () => n.sync())), band('moon', 'شب'), el('div', { className: 'chips' }, ...many('pm', PM, chip, 0, () => n.sync())), n); },
    () => { const n = next('ورق بزن', () => a.state.length > 0); return page('الان کدام هستی؟', 'برای انتخاب محصول امن لازم است', img('wash', 'photo'), el('div', { className: 'chips' }, ...many('state', STATE, chip, 0, () => n.sync())), n); },
    () => { const n = next('دفترچه‌ام را ببینم', () => a.name.trim().length > 0);
      const i = el('input', { className: 'name', maxLength: 40, value: a.name, autocomplete: 'given-name', enterKeyHint: 'done', placeholder: 'اسمت' }); i.setAttribute('aria-label', 'اسم تو');
      i.oninput = () => { a.name = i.value; n.sync(); }; i.onkeydown = (e) => { if (e.key === 'Enter' && !n.disabled) { i.blur(); go(1); } };
      const k = el('input', { type: 'checkbox', checked: a.keep, onchange: () => { a.keep = k.checked; } });
      return page('این دفترچه به نام کیست؟', '', img('care', 'photo'), i, ...(stores() ? [] : [el('label', { className: 'keep' }, k, el('span', {}, 'شادی این شناسنامه را برای مشاوره‌های بعدی من نگه دارد.'))]), n); },
    finished,
  ];
  const LAST = pages.length - 1;
  let at = 0, busy = false;

  function page(title, sub, ...kids) {
    const dots = el('div', { className: 'dots', role: 'img' }); dots.setAttribute('aria-label', `برگهٔ ${at.toLocaleString('fa-IR')} از ${(LAST - 1).toLocaleString('fa-IR')}`);
    for (let i = 1; i < LAST; i++) dots.append(el('i', { className: i <= at ? 'on' : '' }));
    const last = kids[kids.length - 1], foot = last.className === 'go' || last.className === 'link' ? kids.pop() : null;
    const inn = el('div', { className: 'in' }, el('h2', {}, title)); if (sub) inn.append(el('p', { className: 'sub' }, sub)); inn.append(...kids);
    const s = el('section', { className: 'sheet' }, el('div', { className: 'top' }, dots, el('button', { type: 'button', onclick: () => go(-1) }, 'قبلی'), sound()), inn);
    if (foot) s.append(el('div', { className: 'foot' }, foot)); return s;
  }
  function pick(key, v, b) { if (busy) return; a[key] = v; [...b.parentNode.children].forEach((x) => press(x, x === b)); setTimeout(() => go(1), 330); }
  function go(d) {
    if (busy || !pages[at + d]) return; busy = true;
    const old = book.lastElementChild; at += d;
    const neu = pages[at]();
    if (d > 0) { book.prepend(neu); old.classList.add('out'); } else { neu.classList.add('back'); book.append(neu); }
    setTimeout(() => { old.remove(); neu.classList.remove('back'); busy = false; }, d > 0 ? 620 : 500);
  }

  const fa = (n) => String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);
  /** The booklet's number, or 0 when it did not arrive. */
  async function save() {
    try {
      const r = await fetch(SAVE, { method: 'POST', headers: { 'content-type': GOOGLE ? 'text/plain;charset=utf-8' : 'application/json' }, body: JSON.stringify({ ...(GOOGLE ? { id: ID } : {}), name: a.name.trim(), age: a.age, state: a.state, skin: a.skin, worry: a.worry, sens: a.sens, have: a.have, am: a.am, pm: a.pm, agreed: true }) });
      if (r.ok) return (await r.json()).code || 0;
    } catch { /* no connection */ }
    return 0;
  }
  const list = (x) => x.join('، ');
  /** The same numbers that the app's "paste the answer" box reads. */
  const message = () => ['شناسنامهٔ پوست من 🌸', `۱. اسم: ${a.name.trim().replace(/\s+/g, ' ')}`, `۲. نوع پوست: ${a.skin}`, `۳. مشکل اصلی: ${list(a.worry)}`, `۴. حساسیت: ${list(a.sens)}`, `۵. محصول‌هایم: ${list(a.have)}`,
    `۶. صبح: ${list(a.am)}؛ شب: ${list(a.pm)}`, `۷. سن و وضعیت: ${a.age}؛ ${list(a.state)}`, `۸. نگه داشتن شناسنامه: ${a.keep ? 'بله' : 'نه'}`].join('\n');

  function finished() {
    const rows = [['سن', a.age], ['وضعیت', list(a.state)], ['نوع پوست', a.skin], ['مشکل اصلی', list(a.worry)], ['حساسیت', list(a.sens)], ['محصول‌ها', list(a.have)], ['صبح', list(a.am)], ['شب', list(a.pm)]];
    const dl = el('dl', {}, ...rows.map(([t, v], i) => { const r = el('div', {}, el('dt', {}, t), el('dd', {}, v)); r.style.animationDelay = 400 + i * 160 + 'ms'; return r; }));
    const mine = el('div', { className: 'mine' }, ...WORRY.filter(([t]) => a.worry.includes(t)).map(([, f], i) => { const m = img(f); m.style.animationDelay = i * 120 + 'ms'; return m; }));
    const slot = el('div', {}), foot = el('div', { className: 'foot' });
    const show = () => slot.scrollIntoView({ block: 'end', behavior: 'smooth' });
    const dm = (href, label) => { const l = el('a', { href, className: 'go' }, label); l.style.cssText = 'display:grid;place-items:center;text-decoration:none'; return l; };
    /** Without storing: the answers go to the clipboard and the person pastes them in the direct message. */
    const copy = async () => {
      const text = message(); let ok = false;
      try { await navigator.clipboard.writeText(text); ok = true; } catch { /* older in-app browsers */ }
      const box = el('textarea', { value: text, readOnly: true }); box.setAttribute('aria-label', 'متن شناسنامه');
      slot.replaceChildren(el('div', { className: 'after', role: 'status' }));
      const w = slot.firstChild;
      if (!ok) { w.append(box); box.select(); try { ok = document.execCommand('copy'); } catch { /* shown below for copying by hand */ } if (ok) box.remove(); }
      w.prepend(el('ol', {}, el('li', {}, ok ? 'دفترچه‌ات کپی شد.' : 'متن پایین را کپی کن.'), el('li', {}, 'دایرکت شادی را باز کن.'), el('li', {}, 'انگشتت را روی کادر پیام نگه دار، «Paste» (چسباندن) را بزن و بفرست.')));
      foot.replaceChildren(dm(DM, 'باز کردن دایرکت')); show();
    };
    const send = el('button', { type: 'button', className: 'go', onclick: async () => {
      if (!stores()) return copy();
      send.disabled = true; send.textContent = 'در حال فرستادن…';
      const code = await save();
      if (!code) {
        send.disabled = false; send.textContent = 'دوباره بفرست';
        slot.replaceChildren(el('p', { className: 'sorry', role: 'alert' }, 'نرسید. دوباره بزن. اگر باز هم نشد، «نمی‌خواهم ذخیره شود» را بزن و متن را در دایرکت بفرست.')); show(); return;
      }
      document.querySelector('.top button')?.remove();
      slot.replaceChildren(el('div', { className: 'after', role: 'status' }, el('b', {}, 'رسید 🌸'), el('p', {}, GOOGLE ? 'حالا به دایرکت برگرد و فقط این شماره را بفرست:' : 'حالا دکمهٔ پایین را بزن و به دایرکت برگرد. جوابت همان‌جا می‌آید.'), el('p', { className: 'code' }, GOOGLE ? fa(code) : `شمارهٔ شناسنامه: ${fa(code)}`)));
      foot.replaceChildren(dm(`${DM}?ref=shenasname--${code}`, 'برگشت به دایرکت شادی')); show();
    } }, stores() ? 'قبول دارم، بفرست' : 'برای شادی بفرست');
    if (stores()) foot.append(el('p', { className: 'under' }, 'با این دکمه، جواب‌هایت از جمله سن و بارداری ذخیره می‌شود. فقط شادی و همکارانش آن را می‌بینند.'), send, el('button', { type: 'button', className: 'link', onclick: copy }, 'نمی‌خواهم ذخیره شود'));
    else foot.append(send);
    return el('section', { className: 'sheet done' }, el('div', { className: 'top' }, el('div', { className: 'dots' }), el('button', { type: 'button', onclick: () => go(-1) }, 'قبلی'), sound()),
      el('div', { className: 'in' }, el('h2', {}, `شناسنامهٔ پوست ${a.name.trim()}`), mine, dl, el('div', { className: 'stamp' }, 'آمادهٔ مشاوره'), slot), foot);
  }
  book.append(pages[0]());
  // Fetch the photos while the cover is being read, so pages turn without a wait.
  window.addEventListener('load', () => [...TYPES.map((t) => t[1]), ...WORRY.map((t) => t[1]), 'age', 'drop', 'shelf', 'sun', 'moon', 'wash', 'care'].forEach((f) => { new Image().src = f + '.jpg'; }));
})();
