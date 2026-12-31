/* 求人ページ：見出しのうしろに間取り図の線を引く／一日の流れの線をのばす。動かなくても、文章と写真はすべて読めます。 */
(function () {
  var page = document.querySelector('.recruit-page');
  if (!page) return;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function width() { page.style.setProperty('--recruit-vw', document.documentElement.clientWidth + 'px'); }
  width();
  addEventListener('resize', width);

  /* 待合室／作業机／骨組み／打ち合わせ／受付／玄関／診察室 */
  var plans = [
    'M0 0H420V240H0V0M8 8H250M306 8H412V232H8V8M306 8A56 56 0 0 0 250 64V8M60 60H190V84H60V60M60 104H190V128H60V104M290 130H380V190H290V130M300 140H370M40 190C120 160 210 220 270 150M340 40A18 18 0 1 0 340 76A18 18 0 1 0 340 40',
    'M20 20H400V220H20V20M50 50H250V190H50V50M70 70H150V130H70V70M150 100H230V170H110V130M280 60L380 60L330 190L280 60M296 76L364 76L330 164L296 76M250 205L360 205',
    'M20 220V30L210 0L400 30V220M20 60H400M115 220V46M210 220V34M305 220V46M20 60L115 160M400 60L305 160M20 160H400M0 220H420',
    'M0 0H420V240H0V60M8 8H412V232H8V60M130 80H290V160H130V80M150 50H190V72H150V50M230 50H270V72H230V50M150 168H190V190H150V168M230 168H270V190H230V168M0 60A52 52 0 0 0 52 8',
    'M0 0H420V240H0V0M8 8H412V232H8V8M8 90H240V8M8 98H232M260 60H330V110H260V60M276 72H314V98H276V72M60 150H200M60 166H200M60 182H200M412 150A60 60 0 0 1 352 210H412',
    'M0 0H420V240H250M170 240H0V0M8 8H412V232H250M170 232H8V8M170 232A80 80 0 0 1 250 152V240M170 240H250M60 40H130V200H60V40M60 60H130M60 80H130M60 100H130M60 120H130M60 140H130M60 160H130M60 180H130',
    'M0 0H420V240H0V0M8 8H200V232H8V8M208 8H412V112H208V8M208 120H412V232H208V120M70 70H140V170H70V70M250 40H370V70H250V40M250 160H370V190H250V160M200 120A44 44 0 0 1 156 76'
  ];
  var ns = 'http://www.w3.org/2000/svg';
  var arts = [];
  page.querySelectorAll('.recruit-heading').forEach(function (h, i) {
    if (h.closest('.recruit-entry')) return;
    var s = document.createElementNS(ns, 'svg');
    s.setAttribute('viewBox', '-2 -2 424 244');
    s.setAttribute('class', 'recruit-plan');
    s.setAttribute('aria-hidden', 'true');
    plans[i % plans.length].split(/(?=M)/).forEach(function (d) {
      var p = document.createElementNS(ns, 'path');
      p.setAttribute('d', d);
      p.setAttribute('pathLength', '1');
      s.appendChild(p);
    });
    h.appendChild(s);
    arts.push(s);
  });
  if (still || !('IntersectionObserver' in window)) {
    arts.forEach(function (s) { s.classList.add('recruit-on'); });
  } else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('recruit-on'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -18% 0px' });
    arts.forEach(function (s) { io.observe(s); });
  }

  var line = page.querySelector('.recruit-timeline');
  if (line && !still) {
    var tick = false;
    var draw = function () {
      tick = false;
      var r = line.getBoundingClientRect();
      line.style.setProperty('--recruit-p', Math.max(0, Math.min(1, (innerHeight * 0.72 - r.top) / r.height)));
    };
    draw();
    addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(draw); } }, { passive: true });
    addEventListener('resize', draw);
  }
})();
