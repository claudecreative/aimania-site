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

// 工程写真は同じ画角のまま、境界だけを動かす。途中での再操作にも追従。
{
  const stage = $('.stage');
  const frames = $$('picture', stage);
  const steps = $$('.steps button');
  const marker = $('.sweep', stage);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const last = frames.length - 1;
  let frame = 0, position = 0, chosen = 0, pointer = null, started = false;
  const clamp = value => Math.max(0, Math.min(last, value));

  function draw(value) {
    position = clamp(value);
    const whole = Math.floor(position);
    const ratio = position - whole;
    frames.forEach((picture, i) => {
      const amount = Math.min(1, Math.max(0, position - i + 1));
      picture.style.clipPath = amount === 1 ? 'none' : `inset(0 ${(1 - amount) * 100}% 0 0)`;
    });
    marker.hidden = ratio === 0;
    marker.style.left = `${ratio * 100}%`;
    const selected = Math.round(position);
    if (chosen === selected) return;
    chosen = selected;
    steps.forEach((button, i) => button.setAttribute('aria-pressed', String(i === chosen)));
    stage.setAttribute('aria-label', $('img', frames[chosen]).alt);
  }

  function cancel() {
    started = true;
    cancelAnimationFrame(frame);
  }

  function move(to) {
    cancel();
    const dest = clamp(to);
    if (reduced.matches || position === dest) return draw(dest);
    const from = position;
    const duration = 380 + Math.abs(dest - from) * 210;
    const start = performance.now();
    function animate(now) {
      const t = Math.min(1, Math.max(0, (now - start) / duration));
      const u = .5 - .5 * Math.cos(t * Math.PI);
      draw(from + (dest - from) * u);
      if (t < 1) frame = requestAnimationFrame(animate);
      else draw(dest);
    }
    frame = requestAnimationFrame(animate);
  }

  steps.forEach((button, i) => {
    button.addEventListener('click', () => move(i));
    button.addEventListener('keydown', event => {
      const target = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: last }[event.key];
      if (target === undefined) return;
      event.preventDefault();
      steps[clamp(target)].focus({ preventScroll: true });
      move(target);
    });
  });

  stage.addEventListener('pointerdown', event => {
    if (event.button !== 0 || !event.isPrimary) return;
    cancel();
    stage.setPointerCapture(event.pointerId);
    pointer = { id: event.pointerId, x: event.clientX, position, direction: 0 };
  });
  stage.addEventListener('pointermove', event => {
    if (event.pointerId !== pointer?.id || reduced.matches) return;
    const delta = event.clientX - pointer.x;
    if (!pointer.direction && Math.abs(delta) < 6) return;
    // 両端の写真では空いている方向に進む。
    if (!pointer.direction) {
      pointer.direction = pointer.position < .1 ? Math.sign(delta) :
        pointer.position > last - .1 ? -Math.sign(delta) : -1;
    }
    draw(pointer.position + pointer.direction * delta / (stage.clientWidth * .52));
  });
  function finish(event) {
    if (event.pointerId !== pointer?.id) return;
    const delta = pointer.x - event.clientX;
    const origin = Math.round(pointer.position);
    let dest = Math.round(position);
    if (event.type === 'pointerup' && dest === origin && Math.abs(delta) > 30) {
      dest = origin === 0 ? 1 : origin === last ? last - 1 : origin + Math.sign(delta);
    }
    pointer = null;
    move(dest);
  }
  stage.addEventListener('pointerup', finish);
  stage.addEventListener('pointercancel', finish);
  reduced.addEventListener('change', () => move(chosen));

  // 一度だけ4工程を通して見せる。スクロールは止めない。
  if ('IntersectionObserver' in window && !reduced.matches) {
    const reveal = new IntersectionObserver(async entries => {
      if (!entries.some(entry => entry.isIntersecting && entry.intersectionRatio >= .5)) return;
      reveal.disconnect();
      try {
        await Promise.all(frames.map(picture => $('img', picture).decode()));
      } catch {
        return;
      }
      if (started || reduced.matches || document.hidden) return;
      started = true;
      const start = performance.now();
      function play(now) {
        const t = Math.max(0, now - start - 380) / 1330;
        const i = Math.floor(t);
        const part = Math.min(1, (t - i) / .6);
        draw(i + (1 - Math.cos(Math.PI * part)) / 2);
        if (t < last) frame = requestAnimationFrame(play);
      }
      frame = requestAnimationFrame(play);
    }, { threshold: .5 });
    reveal.observe(stage);
  }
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
