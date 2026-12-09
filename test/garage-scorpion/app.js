// Garage・Scorpion shared script
var PRODUCTS=[
 {id:'p1',name:'ヴィンテージ風ブリキ看板「ROUTE 66」',cat:'TIN SIGN',price:4980,img:'img/p1.jpg',rank:'B'},
 {id:'p2',name:'USナンバープレート カリフォルニア',cat:'LICENSE PLATE',price:6800,img:'img/p2.jpg',rank:'B'},
 {id:'p3',name:'レトロ ガソリン缶 5L レッド',cat:'GARAGE',price:8900,img:'img/p3.jpg',rank:'C'},
 {id:'p4',name:'ホーロー マグカップ ネイビー',cat:'KITCHEN',price:2480,img:'img/p4.jpg',rank:'A'},
 {id:'p5',name:'スチール ツールボックス 2段',cat:'GARAGE',price:12800,img:'img/p5.jpg',rank:'B'},
 {id:'p6',name:'ダイナー キャニスター 3点セット',cat:'KITCHEN',price:5600,img:'img/p6.jpg',rank:'A'},
 {id:'p7',name:'メカニック ワークキャップ',cat:'APPAREL',price:3900,img:'img/p7.jpg',rank:'A'},
 {id:'p8',name:'真鍮 キータグ ガレージナンバー',cat:'APPAREL',price:1980,img:'img/p8.jpg',rank:'B'}
];
function yen(n){return '¥'+n.toLocaleString('ja-JP')}
function getCart(){try{return JSON.parse(localStorage.getItem('gs_cart')||'null')||[{id:'p2',q:1},{id:'p4',q:1}]}catch(e){return [{id:'p2',q:1},{id:'p4',q:1}]}}
function setCart(c){try{localStorage.setItem('gs_cart',JSON.stringify(c))}catch(e){}}
function cartCount(){return getCart().reduce(function(a,b){return a+b.q},0)}
function refreshCount(bump){document.querySelectorAll('.cnt').forEach(function(el){el.textContent=cartCount();if(bump){el.classList.remove('bump');void el.offsetWidth;el.classList.add('bump')}})}
function toast(msg){var t=document.getElementById('toast');if(!t)return;t.querySelector('span').textContent=msg;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(function(){t.classList.remove('on')},2600)}
function addToCart(id,btn){var c=getCart(),f=c.find(function(x){return x.id===id});if(f){toast('一点ものなので、カートには1点までです')}else{c.push({id:id,q:1});setCart(c);refreshCount(true);toast('カートに入れました')}if(btn){btn.classList.add('ok');setTimeout(function(){btn.classList.remove('ok')},1200)}}
function cardHTML(p,i){return '<article class="pcard rv d'+(i%4+1)+'"><a href="product.html" class="im"><img src="'+p.img+'" alt="'+p.name+'" loading="lazy"><span class="stamp">残り1点</span></a><div class="tagp"><span>'+yen(p.price)+'</span></div><div class="tx"><p class="cat">'+p.cat+'<span class="rank">RANK <b>'+p.rank+'</b></span></p><h3><a href="product.html">'+p.name+'</a></h3><div class="row"><p class="pr">'+yen(p.price)+'<small>税込</small></p><button class="add" data-id="'+p.id+'" aria-label="カートに入れる"><svg viewBox="0 0 24 24"><path d="M3 4h3l2.4 11h10.2L21 7H7.2"/><circle cx="10" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/></svg></button></div></div></article>'}
function bindAdds(root){(root||document).querySelectorAll('.add').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();addToCart(b.dataset.id,b)})})}
function reveal(){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});document.querySelectorAll('.rv').forEach(function(el){io.observe(el)})}
document.addEventListener('DOMContentLoaded',function(){refreshCount(false)});
