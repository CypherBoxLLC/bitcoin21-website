// Markets section: refreshes the Bitcoin price from mempool.space every minute while the
// section is on screen, recomputes the Bitcoin changes from the saved past prices, and shows
// the date and price under the pointer on the one-year chart.
(() => {
  const section = document.getElementById('markets');
  if (!section) return;

  const priceEl = section.querySelector('[data-btc-price]');
  const timeEl = section.querySelector('[data-btc-time]');
  const liveEl = section.querySelector('[data-btc-live]');
  const changeEls = section.querySelectorAll('[data-btc-change]');
  const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  const en = document.documentElement.lang === 'en';
  const clock = new Intl.DateTimeFormat(en ? 'en-US' : 'ar-u-nu-latn', { hour: 'numeric', minute: '2-digit' });
  const day = new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
  const pct = (n) => `${n > 0 ? '+' : n < 0 ? '\u2212' : ''}${Math.abs(n).toFixed(1)}%`;

  async function refresh() {
    try {
      const res = await fetch('https://mempool.space/api/v1/prices', { cache: 'no-store' });
      if (!res.ok) return;
      const price = (await res.json()).USD;
      if (typeof price !== 'number' || price <= 0) return;
      priceEl.textContent = usd.format(price);
      timeEl.textContent = en ? `Updated ${clock.format(new Date())}` : `آخر تحديث ${clock.format(new Date())}`;
      liveEl.hidden = false;
      changeEls.forEach((el) => {
        const base = Number(el.dataset.base);
        if (!base) return;
        const v = ((price - base) / base) * 100;
        el.textContent = pct(v);
        el.classList.toggle('up', v >= 0);
        el.classList.toggle('down', v < 0);
      });
    } catch {
      // Keep the saved price when the network or mempool.space is unavailable.
    }
  }

  let timer = null;
  new IntersectionObserver((entries) => {
    const visible = entries.some((e) => e.isIntersecting);
    if (visible && !timer) {
      refresh();
      timer = setInterval(refresh, 60000);
    } else if (!visible && timer) {
      clearInterval(timer);
      timer = null;
    }
  }).observe(section);

  // Chart hover: a vertical line and a readout of the nearest day.
  const fig = section.querySelector('[data-spark]');
  if (!fig) return;
  const pts = JSON.parse(fig.dataset.spark);
  const svg = fig.querySelector('svg');
  const cross = fig.querySelector('.spark-cross');
  const readout = fig.querySelector('[data-spark-readout]');
  const W = Number(fig.dataset.w);
  const idle = readout.textContent;

  function show(clientX) {
    const r = svg.getBoundingClientRect();
    const f = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    const i = Math.round(f * (pts.length - 1));
    const xPos = (i / (pts.length - 1)) * W;
    cross.setAttribute('x1', xPos);
    cross.setAttribute('x2', xPos);
    fig.classList.add('is-hover');
    readout.textContent = `${day.format(new Date(pts[i][0] * 1000))} · ${usd.format(pts[i][1])}`;
  }
  function hide() {
    fig.classList.remove('is-hover');
    readout.textContent = idle;
  }
  svg.addEventListener('pointermove', (e) => show(e.clientX));
  svg.addEventListener('pointerdown', (e) => show(e.clientX));
  svg.addEventListener('pointerleave', hide);
})();

// Monthly saving chart: place the axis labels, then follow the pointer with a crosshair, a dot on
// each line and the legend values for that month.
(() => {
  const box = document.querySelector('[data-dca]');
  if (!box) return;
  const d = JSON.parse(box.dataset.dca);
  const plot = box.querySelector('.dca-plot');
  const svg = plot.querySelector('svg');
  const cross = svg.querySelector('.dca-cross');
  const W = svg.viewBox.baseVal.width;
  const n = d.invested.length;
  const keys = Object.keys(d.series);

  box.querySelectorAll('[data-top]').forEach((el) => (el.style.top = `${el.dataset.top}%`));
  box.querySelectorAll('[data-left]').forEach((el) => (el.style.left = `${el.dataset.left}%`));
  box.classList.add('is-ready');

  const { lo, hi } = d;
  const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  const pct = (v) => `${v > 0 ? '+' : v < 0 ? '\u2212' : ''}${Math.abs(v).toFixed(1)}%`;
  const dots = Object.fromEntries(keys.map((k) => [k, box.querySelector(`[data-dca-dot="${k}"]`)]));
  const when = box.querySelector('[data-dca-when]');
  const paid = box.querySelector('[data-dca-invested]');

  function showIndex(i) {
    const left = (i / (n - 1)) * 100;
    cross.setAttribute('x1', (i / (n - 1)) * W);
    cross.setAttribute('x2', (i / (n - 1)) * W);
    for (const k of keys) {
      const [value, p] = d.series[k][i];
      box.querySelector(`[data-dca-value="${k}"]`).textContent = usd.format(value);
      box.querySelector(`[data-dca-pct="${k}"]`).textContent = pct(p);
      dots[k].style.left = `${left}%`;
      dots[k].style.top = `${((hi - value) / (hi - lo)) * 100}%`;
    }
    when.textContent = d.labels[i];
    paid.textContent = usd.format(d.invested[i]);
  }

  function onMove(e) {
    const r = svg.getBoundingClientRect();
    const f = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    box.classList.add('is-hover');
    showIndex(Math.round(f * (n - 1)));
  }
  svg.addEventListener('pointermove', onMove);
  svg.addEventListener('pointerdown', onMove);
  svg.addEventListener('pointerleave', () => {
    box.classList.remove('is-hover');
    showIndex(n - 1);
  });
})();
