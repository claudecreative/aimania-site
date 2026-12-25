(function(){
var d=document,b=d.body,g=d.querySelector('.bg');if(/shot/.test(location.search))b.classList.add('shot');
function m(o){b.classList.toggle('op1',o);g.setAttribute('aria-expanded',o);g.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く')}
g.onclick=function(){m(!b.classList.contains('op1'))};d.querySelectorAll('.mn a').forEach(function(a){a.addEventListener('click',function(){m(false)})});if(/menu/.test(location.search))m(true);
// 地図とエリアボタンの連動
var A=d.querySelectorAll('[data-a]');function hi(k){A.forEach(function(e){var on=e.dataset.a===k;if(e.closest('.ab'))e.classList.toggle('on',on);else e.querySelector('.z').classList.toggle('on',on)})}
A.forEach(function(e){e.addEventListener('mouseenter',function(){hi(e.dataset.a)});e.addEventListener('mouseleave',function(){hi(null)});e.addEventListener('focus',function(){hi(e.dataset.a)});e.addEventListener('click',function(v){v.preventDefault();hi(e.dataset.a)})});
// TOPの見本フォームの入力を相談ページへ引き継ぐ（この端末の中だけ）
var f=d.getElementById('f1'),h=d.getElementById('f2');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var x=new FormData(f);try{sessionStorage.setItem('soudan',JSON.stringify([x.get('type'),x.get('area'),x.get('text')]))}catch(_){}location.href='soudan.html'});
if(h){try{var v=JSON.parse(sessionStorage.getItem('soudan')||'null');if(v){h.querySelectorAll('[name=type]').forEach(function(r){r.checked=r.value===v[0]});h.area.value=v[1];h.text.value=v[2];sessionStorage.removeItem('soudan')}}catch(_){}
h.addEventListener('submit',function(e){e.preventDefault();var o=d.getElementById('ok');h.style.display='none';o.classList.add('on');o.focus();o.scrollIntoView({block:'center'})})}
})();
