// 申し込みページのURLをここに入れると、「初回お試しを申し込む」の2つのボタンに入ります
const MOUSHIKOMI_URL = '';

document.documentElement.classList.add('js');
document.querySelectorAll('[data-moushikomi]').forEach((a) => { if (MOUSHIKOMI_URL) a.href = MOUSHIKOMI_URL; });

// 画面に入ったら、ふわっと出す
const de = document.querySelectorAll('.de');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('mieta'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  de.forEach((el) => io.observe(el));
} else {
  de.forEach((el) => el.classList.add('mieta'));
}
