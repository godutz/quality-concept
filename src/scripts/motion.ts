import Lenis from 'lenis';

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

let lenis: Lenis | null = null;
let io: IntersectionObserver | null = null;
let parallaxEls: HTMLElement[] = [];
let rafId = 0;

document.documentElement.classList.add('js');

function initLenis() {
  if (reduce || lenis) return;
  lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.95 });
  (window as any).__lenis = lenis;
}

/** Wrap each visual line of [data-split] text in masks, so lines rise in one by one. */
function splitLines(el: HTMLElement) {
  if (el.dataset.splitDone) return;
  const text = el.textContent?.trim() ?? '';
  if (!text) return;
  // Respect explicit line breaks authored with <br> or "|" markers
  const html = el.innerHTML;
  const manual = html.includes('<br') ? html.split(/<br\s*\/?>/i) : null;
  if (manual) {
    el.innerHTML = manual
      .map((l, i) => `<span class="split-line" style="--i:${i}"><span>${l.trim()}</span></span>`)
      .join('');
    el.dataset.splitDone = '1';
    return;
  }
  const words: string[] = [];
  el.childNodes.forEach((n) => {
    if (n.nodeType === Node.TEXT_NODE) words.push(...(n.textContent ?? '').split(/\s+/).filter(Boolean));
    else if (n instanceof HTMLElement) {
      const tag = n.tagName.toLowerCase();
      (n.textContent ?? '').split(/\s+/).filter(Boolean).forEach((w) => words.push(`<${tag}>${w}</${tag}>`));
    }
  });
  el.innerHTML = words.map((w) => `<span class="w" style="display:inline-block">${w}</span>`).join(' ');
  const spans = Array.from(el.querySelectorAll<HTMLElement>('.w'));
  const lines: string[][] = [];
  let lastTop: number | null = null;
  spans.forEach((s) => {
    const top = s.offsetTop;
    if (lastTop === null || Math.abs(top - lastTop) > 4) { lines.push([]); lastTop = top; }
    lines[lines.length - 1].push(s.innerHTML);
  });
  el.innerHTML = lines
    .map((l, i) => `<span class="split-line" style="--i:${i}"><span>${l.join(' ')}</span></span>`)
    .join('');
  el.dataset.splitDone = '1';
}

async function initReveal() {
  io?.disconnect();
  try { await document.fonts.ready; } catch {}
  const targets = document.querySelectorAll<HTMLElement>('[data-reveal], [data-split]');
  document.querySelectorAll<HTMLElement>('[data-split]').forEach(splitLines);
  if (reduce) { targets.forEach((t) => t.classList.add('in')); return; }
  // clip-path hidden elements report no intersection, so masks are watched through their parent
  const map = new Map<Element, HTMLElement[]>();
  targets.forEach((t) => {
    const watch = t.dataset.reveal === 'mask' && t.parentElement ? t.parentElement : t;
    map.set(watch, [...(map.get(watch) ?? []), t]);
  });
  io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        map.get(e.target)?.forEach((el) => el.classList.add('in'));
        io?.unobserve(e.target);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.01 },
  );
  map.forEach((_, w) => io!.observe(w));
}

function initParallax() {
  parallaxEls = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
}

function tick(time: number) {
  lenis?.raf(time);
  if (!reduce && parallaxEls.length) {
    const vh = window.innerHeight;
    for (const el of parallaxEls) {
      const host = el.parentElement!;
      const r = host.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) continue;
      const speed = parseFloat(el.dataset.parallax || '0.12');
      const progress = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2)));
      const room = Math.max(0, (el.offsetHeight - r.height) / 2);
      el.style.transform = `translate3d(0, ${(-progress * room * Math.min(1, speed * 7)).toFixed(1)}px, 0)`;
    }
  }
  rafId = requestAnimationFrame(tick);
}

let lastY = 0;
function onHeaderScroll() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > 40);
  header.classList.toggle('hide', y > lastY && y > 400 && !document.body.classList.contains('menu-open'));
  lastY = y;
}
window.addEventListener('scroll', onHeaderScroll, { passive: true });
function initHeader() {
  lastY = 0;
  onHeaderScroll();
}

function initCursor() {
  if (!fine) return;
  let cursor = document.querySelector<HTMLElement>('.cursor');
  if (!cursor) {
    cursor = document.createElement('div');
    cursor.className = 'cursor';
    cursor.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cursor);
    let x = -200, y = -200, cx = -200, cy = -200;
    window.addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY; }, { passive: true });
    const loop = () => {
      cx += (x - cx) * 0.18; cy += (y - cy) * 0.18;
      cursor!.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      requestAnimationFrame(loop);
    };
    loop();
  }
  cursor.classList.remove('on');
  document.querySelectorAll<HTMLElement>('[data-cursor]').forEach((el) => {
    el.addEventListener('pointerenter', () => { cursor!.textContent = el.dataset.cursor || 'Vezi'; cursor!.classList.add('on'); });
    el.addEventListener('pointerleave', () => cursor!.classList.remove('on'));
  });
}

function initMagnetic() {
  if (!fine || reduce) return;
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${dx * 0.22}px, ${dy * 0.3}px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
}

function onPageLoad() {
  initLenis();
  lenis?.scrollTo(0, { immediate: true });
  lenis?.resize();
  const intro = document.documentElement.classList.contains('intro');
  setTimeout(initReveal, intro ? 1950 : 0);
  initParallax();
  initHeader();
  initCursor();
  initMagnetic();
  document.body.classList.remove('menu-open');
  lenis?.start();
}

document.addEventListener('astro:page-load', onPageLoad);
document.addEventListener('astro:before-swap', () => {
  document.querySelector('.cursor')?.classList.remove('on');
});

if (!rafId) rafId = requestAnimationFrame(tick);

export function getLenis() { return lenis; }
