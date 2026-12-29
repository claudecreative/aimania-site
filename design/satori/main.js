'use strict';

// 電話と見積りの入口を、冒頭のボタンと固定表示で交代する。
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const menu = $('#menu');
const nav = $('#navigation');
const header = $('.header');
const actions = $('.hero-actions');
const desktop = matchMedia('(min-width: 1060px)');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニュー');
  nav.classList.toggle('open', open);
}

function refreshActions() {
  const box = actions.getBoundingClientRect();
  const visible = box.top >= header.offsetHeight && box.bottom <= window.innerHeight;
  document.body.classList.toggle('has-actions', visible);
}
let ticking = false;
window.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    refreshActions();
    ticking = false;
  });
}, { passive: true });
window.addEventListener('resize', refreshActions);
window.addEventListener('pageshow', refreshActions);
document.fonts.ready.then(refreshActions);
refreshActions();
menu.addEventListener('click', () => {
  const open = !nav.classList.contains('open');
  setMenu(open);
  if (open) $('a', nav).focus({ preventScroll: true });
});
desktop.addEventListener('change', () => setMenu(false));
nav.addEventListener('click', () => setMenu(false));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!header.contains(event.target) && !event.target.closest('.mobile-contact')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});

// 1つの敷地が、スクロールに合わせて 解体→整地→建築→外構 と変わる。
{
  const section = $('.process');
  const stage = $('.stage');
  const frames = $$('picture', stage);
  const steps = $$('.steps button');
  const marker = $('.sweep', stage);
  const word = $('.word', stage);
  const last = frames.length - 1;
  let chosen = 0, waiting = false;

  function draw(value) {
    const position = Math.max(0, Math.min(last, value));
    const whole = Math.floor(position);
    const ratio = position - whole;
    frames.forEach((picture, i) => {
      const amount = Math.min(1, Math.max(0, position - i + 1));
      picture.style.clipPath = amount === 1 ? 'none' : `inset(0 ${(1 - amount) * 100}% 0 0)`;
    });
    marker.hidden = ratio < .02 || ratio > .98;
    marker.style.left = `${ratio * 100}%`;
    steps.forEach((button, i) => button.style.setProperty('--p', Math.max(0, Math.min(1, position - i + 1))));
    const selected = Math.round(position);
    if (chosen === selected) return;
    chosen = selected;
    steps.forEach((button, i) => button.setAttribute('aria-pressed', String(i === chosen)));
    word.textContent = steps[chosen].textContent;
    word.classList.remove('change');
    void word.offsetWidth;
    word.classList.add('change');
  }
  // 各工程で少し止まり、間だけ画面が切り替わる。
  const range = () => section.offsetHeight - stage.offsetHeight;
  function follow() {
    waiting = false;
    const travel = Math.max(0, Math.min(1, (header.offsetHeight - section.getBoundingClientRect().top) / range()));
    const raw = travel * (last + .8) - .3;
    const base = Math.floor(raw);
    const part = Math.min(1, Math.max(0, (raw - base - .2) / .6));
    draw(raw < 0 ? 0 : base + part * part * (3 - 2 * part));
  }
  const request = () => { if (!waiting) { waiting = true; requestAnimationFrame(follow); } };
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  steps.forEach((button, i) => button.addEventListener('click', () => {
    const top = section.getBoundingClientRect().top + scrollY - header.offsetHeight;
    scrollTo({ top: top + range() * (i + .3) / (last + .8), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }));
  steps[0].style.setProperty('--p', 1);
  follow();
}

// 画面に入った見出しと写真を、いちどだけ動かす。
if ('IntersectionObserver' in window) {
  const seen = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('seen'); seen.unobserve(entry.target); }
  }), { threshold: .2 });
  $$('.departments, .care, .recruit picture, .contact-number').forEach(item => { item.classList.add('watch'); seen.observe(item); });
}

// ダイアログの外側または閉じるボタンで元の操作位置に戻す。
$$('dialog').forEach(dialog => {
  dialog.addEventListener('click', event => {
    if (event.target.closest('[data-close]')) dialog.close();
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
});

// 事例の絞り込みと写真拡大。拡大中は表示対象だけを巡回。
const viewer = $('.viewer');
{
  const filters = $$('.filters button');
  const works = $$('.work');
  const category = work => $('span', work).textContent.trim();
  let current;
  filters.forEach((button, index) => {
    button.addEventListener('click', () => {
      filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      works.forEach(work => {
        work.closest('li').hidden = index > 0 && category(work) !== button.textContent;
      });
      $('.works-grid').classList.toggle('filtered', index > 0);
    });
  });
  function show(work) {
    current = work;
    const original = $('img', work);
    const photo = $('img', viewer);
    photo.src = original.src;
    photo.alt = original.alt;
    $('#photo-title').textContent = category(work);
    if (!viewer.open) viewer.showModal();
  }
  const browse = step => {
    const visible = works.filter(work => !work.closest('li').hidden);
    show(visible[(visible.indexOf(current) + visible.length + step) % visible.length]);
  };
  works.forEach(work => work.addEventListener('click', () => show(work)));
  $('.previous', viewer).addEventListener('click', () => browse(-1));
  $('.next', viewer).addEventListener('click', () => browse(1));
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') browse(-1);
    if (event.key === 'ArrowRight') browse(1);
  });
}

// 入力見本。method="dialog" と preventDefault の両方でページ遷移を防ぐ。
// 入力値はダイアログ内にだけ反映し、閉じたときに破棄する。
{
  const dialog = $('#irai');
  const form = $('form', dialog);
  const pane = $('.form-body', dialog);
  const summary = $('.summary', dialog);
  const list = $('dl', summary);
  const work = $$('input[name="work"]', form);

  $$('[data-form]').forEach(button => button.addEventListener('click', () => {
    if (viewer.open) viewer.close();
    setMenu(false);
    form.elements.namedItem('kind').value = button.dataset.form;
    dialog.showModal();
    pane.scrollTop = 0;
  }));

  work.forEach(input => input.addEventListener('change', () => {
    if (!input.checked) return;
    work.forEach(item => {
      if ((item.value === '未定') !== (input.value === '未定')) item.checked = false;
    });
  }));

  form.addEventListener('submit', event => {
    event.preventDefault();
    const values = new FormData(form);
    const fields = [
      ['ご用件', 'kind'], ['工事の内容', 'work'], ['工事の場所', 'place'],
      ['ご相談内容', 'message'], ['お名前', 'fullname'], ['電話番号', 'tel']
    ];
    list.replaceChildren();
    for (const [label, key] of fields) {
      const value = values.getAll(key).join('、').trim();
      if (!value) continue;
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = label;
      dd.textContent = value;
      list.append(dt, dd);
    }
    form.hidden = true;
    summary.hidden = false;
    pane.scrollTop = 0;
    $('#summary-title').focus({ preventScroll: true });
  });

  $('#revise').addEventListener('click', () => {
    form.hidden = false;
    summary.hidden = true;
    pane.scrollTop = 0;
    $('input:checked', form).focus({ preventScroll: true });
  });
  dialog.addEventListener('close', () => {
    form.reset();
    list.replaceChildren();
    form.hidden = false;
    summary.hidden = true;
  });
}
