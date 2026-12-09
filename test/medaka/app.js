/* medaka sample shop — shared data / cart / detail */
(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const yen=n=>n.toLocaleString('ja-JP');
/* ---------- colors (name, hex, family, tone) ---------- */
const COLORS=[
['スノーホワイト','#F7F6F2','ホワイト','ペール'],['きなり','#EFE8D8','ホワイト','ナチュラル'],['ミルク','#F3EEE4','ホワイト','ペール'],['アイボリー','#EDE3C8','ホワイト','ライト'],
['ライトグレー','#CFD2D2','グレー','ペール'],['ストーングレー','#9EA29F','グレー','ナチュラル'],['スレート','#5E6669','グレー','ダーク'],['チャコール','#3B3F42','グレー','ダーク'],
['スミ','#262626','ブラック','ダーク'],['ブラック','#151515','ブラック','ビビッド'],
['ベージュ','#D8C3A5','ブラウン','ライト'],['オーク','#B48A5C','ブラウン','ナチュラル'],['チーク','#8C5E3C','ブラウン','ナチュラル'],['ウォルナット','#5A3B28','ブラウン','ダーク'],['ココア','#7B5A4A','ブラウン','ダーク'],
['さくら','#F2C9C9','ピンク','ペール'],['ピーチ','#F4B9A0','ピンク','ライト'],['ローズ','#D9707A','ピンク','ビビッド'],['くすみピンク','#C9A3A0','ピンク','ナチュラル'],
['トマト','#D9452B','レッド','ビビッド'],['あか','#C4302B','レッド','ビビッド'],['れんが','#A24A36','レッド','ナチュラル'],['ボルドー','#6E2230','レッド','ダーク'],
['アプリコット','#F7C59F','オレンジ','ペール'],['みかん','#F08A24','オレンジ','ビビッド'],['テラコッタ','#C2683F','オレンジ','ナチュラル'],['ひのき','#E2A55E','オレンジ','ライト'],
['レモン','#F4E36B','イエロー','ビビッド'],['クリーム','#F5EBB8','イエロー','ペール'],['からし','#D2A631','イエロー','ナチュラル'],['オーカー','#B98A2E','イエロー','ダーク'],
['ミント','#BFE3CF','グリーン','ペール'],['わかば','#A8CB6F','グリーン','ライト'],['セージ','#9DAE91','グリーン','ナチュラル'],['オリーブ','#7B7A3A','グリーン','ナチュラル'],['ふかみどり','#2F5D50','グリーン','ダーク'],['エメラルド','#1E9A6E','グリーン','ビビッド'],['ボトルグリーン','#24412F','グリーン','ダーク'],
['みずいろ','#B9DDEB','ブルー','ペール'],['スカイ','#8ECDE2','ブルー','ライト'],['ブルーグレー','#8CA0AE','ブルー','ナチュラル'],['あい','#2E4C7A','ブルー','ダーク'],['ネイビー','#1E2D4F','ブルー','ダーク'],['コバルト','#1F5FBF','ブルー','ビビッド'],['ターコイズ','#2BA7B0','ブルー','ビビッド'],
['ラベンダー','#CFC4E3','パープル','ペール'],['ふじ','#A898C8','パープル','ライト'],['すみれ','#6B4E9B','パープル','ビビッド'],['なす','#43304F','パープル','ダーク'],
['ゴールド','#C8A24A','メタリック','メタリック'],['シルバー','#B5B8BA','メタリック','メタリック'],['カッパー','#B66A3E','メタリック','メタリック'],['クリア','#E9DFC6','クリア','クリア']];
const C=COLORS.map((c,i)=>({i,name:c[0],hex:c[1],fam:c[2],tone:c[3]}));
const ci=n=>C.find(c=>c.name===n).i;
/* ---------- series ---------- */
const S=[
{k:'wp',name:'水性ペイント',type:'tin',cat:'水性塗料',use:['屋内家具','壁・天井','小物・雑貨'],mat:['木部','壁紙・石膏ボード','コンクリート・モルタル'],gloss:['つや消し','3分つや','7分つや'],sizes:[['100ml',580],['200ml',980],['0.5L',1880]],colors:'all-nometal',desc:'においが少なく、水で薄められる扱いやすい塗料。屋内の家具や壁、雑貨に。'},
{k:'ws',name:'水性ウッドステイン',type:'open',cat:'ニス・仕上げ',use:['屋内家具','屋外・ガーデン'],mat:['木部'],gloss:['つや消し'],sizes:[['100ml',640],['200ml',1080]],colors:['きなり','ベージュ','オーク','チーク','ウォルナット','ココア','スミ','ブルーグレー','セージ','ふかみどり','れんが','ストーングレー'],desc:'木目を活かして色をつける着色剤。しみこんで、木の風合いを残します。'},
{k:'vn',name:'水性ニス',type:'open',cat:'ニス・仕上げ',use:['屋内家具','小物・雑貨'],mat:['木部'],gloss:['つや消し','3分つや','つやあり'],sizes:[['100ml',620],['200ml',1040]],colors:['クリア','オーク','チーク','ウォルナット'],desc:'塗った面を保護して、つやを整える仕上げ用。'},
{k:'op',name:'油性ペイント',type:'tin',cat:'油性塗料',use:['屋外・ガーデン','鉄部・門扉'],mat:['木部','鉄部'],gloss:['3分つや','つやあり'],sizes:[['100ml',680],['200ml',1180],['0.5L',2280]],colors:['スノーホワイト','アイボリー','ストーングレー','チャコール','ブラック','チーク','ウォルナット','れんが','ボルドー','テラコッタ','からし','オリーブ','ふかみどり','ボトルグリーン','あい','ネイビー','ブルーグレー','あか','みかん','クリーム'],desc:'雨や日差しに強く、屋外の木部や鉄部に向く塗料。'},
{k:'rs',name:'鉄部用さび止め',type:'tin',cat:'下地・プライマー',use:['鉄部・門扉','屋外・ガーデン'],mat:['鉄部'],gloss:['3分つや'],sizes:[['100ml',720],['200ml',1240]],colors:['れんが','ストーングレー','ブラック','チャコール','スノーホワイト'],desc:'鉄部のさびを防ぐ下塗り・仕上げ兼用タイプ。'},
{k:'pr',name:'下地プライマー',type:'tin',cat:'下地・プライマー',use:['壁・天井','屋内家具','小物・雑貨'],mat:['木部','鉄部','プラスチック','ガラス・陶器','壁紙・石膏ボード'],gloss:['つや消し'],sizes:[['100ml',600],['200ml',1020]],colors:['スノーホワイト','ライトグレー','ストーングレー','クリア'],desc:'上塗りの密着をよくする下地用。仕上がりがきれいに整います。'},
{k:'mc',name:'模型用カラー',type:'jar',cat:'模型用塗料',use:['模型・ホビー','小物・雑貨'],mat:['プラスチック','木部'],gloss:['つや消し','3分つや','つやあり'],sizes:[['10ml',220],['18ml',330]],colors:'all',desc:'細かい塗り分けに向く小びんタイプ。筆塗りしやすい濃さです。'},
{k:'sp',name:'ミニスプレー',type:'spray',cat:'スプレー塗料',use:['小物・雑貨','模型・ホビー','屋外・ガーデン'],mat:['プラスチック','鉄部','木部'],gloss:['つや消し','つやあり'],sizes:[['100ml',690],['300ml',1380]],colors:'all-nopale',desc:'吹きつけるだけで、むらなく手軽に塗れるスプレー。'},
{k:'tu',name:'補修用タッチアップ',type:'jar',cat:'補修用品',use:['小物・雑貨','屋内家具'],mat:['木部','鉄部','プラスチック'],gloss:['3分つや','つやあり'],sizes:[['15ml',380]],colors:['スノーホワイト','アイボリー','ライトグレー','チャコール','ブラック','ベージュ','オーク','チーク','ウォルナット','シルバー','ゴールド','ネイビー'],desc:'キズやはげの部分だけを、ちょこっと直せる補修用。'},
{k:'gl',name:'ガラス・陶器用ペイント',type:'jar',cat:'水性塗料',use:['小物・雑貨'],mat:['ガラス・陶器'],gloss:['つやあり'],sizes:[['20ml',420]],colors:['スノーホワイト','ブラック','さくら','ローズ','みかん','レモン','わかば','エメラルド','みずいろ','コバルト','すみれ','ゴールド'],desc:'ガラスや陶器の小物に描ける、密着のよいペイント。'},
{k:'bb',name:'黒板塗料',type:'tin',cat:'水性塗料',use:['壁・天井','屋内家具','小物・雑貨'],mat:['木部','壁紙・石膏ボード'],gloss:['つや消し'],sizes:[['100ml',780],['200ml',1320]],colors:['スミ','ボトルグリーン','ネイビー','スレート','ふかみどり'],desc:'塗った面がチョークで書ける黒板になります。'},
{k:'ex',name:'外壁・ブロック用ペイント',type:'tin',cat:'水性塗料',use:['屋外・ガーデン','壁・天井'],mat:['コンクリート・モルタル'],gloss:['つや消し','3分つや'],sizes:[['200ml',1080],['0.5L',2080]],colors:['スノーホワイト','きなり','アイボリー','ライトグレー','ストーングレー','ベージュ','テラコッタ','セージ','ブルーグレー'],desc:'ブロック塀や鉢、モルタル面に。屋外でも色あせしにくいタイプ。'},
{k:'mt',name:'メタリックペイント',type:'jar',cat:'水性塗料',use:['小物・雑貨','模型・ホビー'],mat:['木部','プラスチック','鉄部'],gloss:['つやあり'],sizes:[['20ml',460],['50ml',860]],colors:['ゴールド','シルバー','カッパー'],desc:'金属のような輝きを出せるペイント。アクセントに。'}];
const TOOLS=[['少量向け 刷毛 15mm',380],['少量向け 刷毛 30mm',480],['少量向け 刷毛 50mm',620],['刷毛 3本セット',980],['面相筆（細筆）',320],['マスキングテープ 15mm',260],['紙やすり セット',300],['ミニローラー',540],['ミニバケット',280],['かくはん棒 3本',180],['塗料ふき取りクロス',240],['使い捨て手袋 10枚',300]];
/* ---------- build 500 products ---------- */
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const P=[];
const colorList=s=>{if(Array.isArray(s.colors))return s.colors.map(ci);return C.filter(c=>!(s.colors==='all-nometal'&&(c.fam==='メタリック'||c.fam==='クリア'))&&!(s.colors==='all-nopale'&&(c.tone==='ペール'||c.fam==='クリア'))&&!(s.colors==='all'&&c.fam==='クリア')).map(c=>c.i)};
S.forEach(s=>{colorList(s).forEach(cx=>{s.gloss.forEach(g=>{P.push({s,c:C[cx],gloss:g})})})});
// reduce/expand to exactly 488 colored + 12 tools
P.sort(()=>rnd()-.5);
const colored=P.slice(0,488);
const ITEMS=colored.map((p,ix)=>{const s=p.s,c=p.c;const id='M'+String(ix+1).padStart(3,'0');return{id,series:s.name,sk:s.k,name:`${s.name} ${c.name}`,cat:s.cat,type:s.type,color:c.name,hex:c.hex,fam:c.fam,tone:c.tone,gloss:p.gloss,use:s.use,mat:s.mat,sizes:s.sizes,price:s.sizes[0][1],desc:s.desc,isNew:rnd()<.14,score:rnd()}});
TOOLS.forEach((t,k)=>ITEMS.push({id:'T'+String(k+1).padStart(3,'0'),series:'道具',sk:'tool',name:t[0],cat:'刷毛・道具',type:'tool',color:'—',hex:'#E3C49A',fam:'道具',tone:'—',gloss:'—',use:['屋内家具','屋外・ガーデン','壁・天井','鉄部・門扉','模型・ホビー','小物・雑貨'],mat:[],sizes:[['1点',t[1]]],price:t[1],desc:'少量の塗装にちょうどいいサイズの道具です。',isNew:rnd()<.1,score:rnd()}));
const img=p=>p.type==='tool'?'img/prod/tool.jpg':`img/prod/${p.type}_${C.findIndex(c=>c.name===p.color)}.jpg`;
const F={
 use:['屋内家具','屋外・ガーデン','壁・天井','鉄部・門扉','模型・ホビー','小物・雑貨'],
 tone:['ペール','ライト','ビビッド','ナチュラル','ダーク','メタリック','クリア'],
 fam:['ホワイト','グレー','ブラック','ブラウン','レッド','ピンク','オレンジ','イエロー','グリーン','ブルー','パープル','メタリック','クリア'],
 mat:['木部','鉄部','プラスチック','コンクリート・モルタル','壁紙・石膏ボード','ガラス・陶器'],
 gloss:['つや消し','3分つや','7分つや','つやあり'],
 price:[['〜500円',0,500],['500〜1,000円',500,1000],['1,000〜2,000円',1000,2000],['2,000円〜',2000,1e9]],
 cat:['水性塗料','油性塗料','ニス・仕上げ','下地・プライマー','スプレー塗料','模型用塗料','補修用品','刷毛・道具']};
const FAMHEX={'ホワイト':'#F3EFE6','グレー':'#9EA29F','ブラック':'#1B1B1B','ブラウン':'#8C5E3C','レッド':'#C4302B','ピンク':'#E7A0A6','オレンジ':'#F08A24','イエロー':'#F2D24B','グリーン':'#5E9C6C','ブルー':'#3E7CC0','パープル':'#8A6BB3','メタリック':'linear-gradient(135deg,#E8D9A6,#B5B8BA,#B66A3E)','クリア':'repeating-conic-gradient(#fff 0 25%,#E6EEF2 0 50%) 0 0/10px 10px'};
const TONEHEX={'ペール':['#F6DCDC','#DDEFF5','#E6F2E4'],'ライト':['#F4B9A0','#8ECDE2','#A8CB6F'],'ビビッド':['#D9452B','#1F5FBF','#F4E36B'],'ナチュラル':['#C2683F','#9DAE91','#B48A5C'],'ダーク':['#2E4C7A','#24412F','#5A3B28'],'メタリック':['#C8A24A','#B5B8BA','#B66A3E'],'クリア':['#F7F4EC','#EDE6D4','#E9DFC6']};
/* ---------- cart ---------- */
const KEY='medaka_cart';
const cart={get(){try{return JSON.parse(localStorage.getItem(KEY))||[]}catch(e){return[]}},set(v){try{localStorage.setItem(KEY,JSON.stringify(v))}catch(e){}this._m=v;render()},
 add(id,size,q){const v=this.get();const f=v.find(x=>x.id===id&&x.size===size);if(f)f.q+=q;else v.push({id,size,q});this.set(v)},
 count(){return this.get().reduce((a,b)=>a+b.q,0)}};
const FAVK='medaka_fav';const fav={get(){try{return JSON.parse(localStorage.getItem(FAVK))||[]}catch(e){return[]}},toggle(id){let v=fav.get();v=v.includes(id)?v.filter(x=>x!==id):[...v,id];try{localStorage.setItem(FAVK,JSON.stringify(v))}catch(e){}return v.includes(id)}};
const byId=id=>ITEMS.find(p=>p.id===id);
const sizePrice=(p,size)=>(p.sizes.find(s=>s[0]===size)||p.sizes[0])[1];
/* ---------- UI: cart drawer + detail modal (injected) ---------- */
const ARR='<svg viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
const HEART='<svg viewBox="0 0 20 20"><path d="M10 17s-6-3.8-6-8.3A3.4 3.4 0 0 1 10 6.6a3.4 3.4 0 0 1 6 2.1C16 13.2 10 17 10 17z"/></svg>';
const CARTI='<svg viewBox="0 0 20 20"><path d="M2 3h3l2 9h9l2-6H6"/><circle cx="8" cy="16.5" r="1.2"/><circle cx="14" cy="16.5" r="1.2"/></svg>';
function inject(){document.body.insertAdjacentHTML('beforeend',`
<div class="ov" id="ov"></div>
<aside class="drawer" id="drawer" aria-label="カート" aria-hidden="true"><div class="dh"><div><span class="ttl2">CART</span><b>カートの中身</b></div><button class="x" data-close aria-label="閉じる"><svg viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15"/></svg></button></div><div class="dl" id="dl"></div><div class="df" id="df"></div></aside>
<div class="modal" id="modal" role="dialog" aria-modal="true" aria-hidden="true"><div class="mbox" id="mbox"></div></div>
<div class="toast" id="toast"><img src="img/a1.png" alt=""><span id="tmsg">カートに入れました</span><a href="#" data-opencart>カートを見る</a></div>`);
 $('#ov').onclick=closeAll;document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});
 document.addEventListener('click',e=>{const oc=e.target.closest('[data-opencart]');if(oc){e.preventDefault();openCart()}if(e.target.closest('[data-close]'))closeAll();const op=e.target.closest('[data-open]');if(op){e.preventDefault();openDetail(op.dataset.open)}const qa=e.target.closest('[data-quick]');if(qa){e.preventDefault();e.stopPropagation();const p=byId(qa.dataset.quick);cart.add(p.id,p.sizes[0][0],1);toast(`${p.name}（${p.sizes[0][0]}）を入れました`)}const fv=e.target.closest('[data-fav]');if(fv){e.preventDefault();e.stopPropagation();fv.classList.toggle('on',fav.toggle(fv.dataset.fav))}});
}
function closeAll(){$('#drawer').classList.remove('on');$('#modal').classList.remove('on');$('#ov').classList.remove('on');document.documentElement.style.overflow='';$('#drawer').setAttribute('aria-hidden','true');$('#modal').setAttribute('aria-hidden','true')}
function openCart(){closeAll();render();$('#drawer').classList.add('on');$('#ov').classList.add('on');$('#drawer').setAttribute('aria-hidden','false');document.documentElement.style.overflow='hidden'}
function toast(m){const t=$('#toast');$('#tmsg').textContent=m;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),2600)}
function render(){const v=cart.get();const n=v.reduce((a,b)=>a+b.q,0);$$('.cnt').forEach(c=>{if(c.textContent!=n){c.textContent=n;c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump')}});
 const dl=$('#dl');if(!dl)return;
 if(!v.length){dl.innerHTML=`<div class="empty"><img src="img/a3.png" alt="" style="width:120px"><p>カートはまだ空っぽです。<br>気になる色を探してみましょう。</p><a href="shop.html" class="pillb">塗料をさがす</a></div>`;$('#df').innerHTML='';return}
 let sum=0;dl.innerHTML=v.map((x,k)=>{const p=byId(x.id);if(!p)return'';const pr=sizePrice(p,x.size);sum+=pr*x.q;return `<div class="ci"><img src="${img(p)}" alt=""><div><p class="cs">${p.series}</p><b>${p.color==='—'?p.name:p.name}</b><p class="cz">${x.size}${p.gloss!=='—'?'・'+p.gloss:''}</p><div class="qr"><div class="qty"><button data-q="${k}" data-d="-1" aria-label="ひとつ減らす">−</button><span>${x.q}</span><button data-q="${k}" data-d="1" aria-label="ひとつ増やす">＋</button></div><span class="lp">${yen(pr*x.q)}<small>円</small></span></div><button class="rm" data-rm="${k}">削除</button></div></div>`}).join('');
 $('#df').innerHTML=`<dl><dt>商品合計（${n}点）</dt><dd>${yen(sum)}<small>円</small></dd><dt>送料</dt><dd class="dash">—</dd></dl><p class="dn">※サンプル価格です。送料は今のショップの設定に合わせます。</p><button class="pillb big" id="checkout">ご購入手続きへ</button>`;
 dl.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{const v=cart.get();const it=v[+b.dataset.q];it.q=Math.max(1,Math.min(99,it.q+ +b.dataset.d));cart.set(v)});
 dl.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{const v=cart.get();v.splice(+b.dataset.rm,1);cart.set(v)});
 $('#checkout').onclick=()=>toast('サンプルのため、ご購入手続きは本番のショップでご利用いただけます');}
function tags(p){return [p.cat,p.gloss!=='—'?p.gloss:null].filter(Boolean)}
function openDetail(id){const p=byId(id);if(!p)return;closeAll();let size=p.sizes[0][0],q=1;
 const sib=ITEMS.filter(x=>x.sk===p.sk&&x.gloss===p.gloss&&x.id!==p.id).slice(0,10);
 const draw=()=>{const pr=sizePrice(p,size);$('#mbox').innerHTML=`<button class="x" data-close aria-label="閉じる"><svg viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15"/></svg></button>
 <div class="mg"><div class="mi"><img src="${img(p)}" alt="${p.name}の商品写真"><span class="sw2" style="background:${p.hex}"></span>${p.isNew?'<span class="bdg">NEW</span>':''}</div>
 <div class="mt"><p class="ms">${p.series}<i></i>${p.id}</p><h2>${p.color==='—'?p.name:`${p.series}<br><span>${p.color}</span>`}</h2>
 <div class="mtags">${p.tone!=='—'?`<span><i style="background:${p.hex}"></i>${p.fam}・${p.tone}</span>`:''}${p.gloss!=='—'?`<span>${p.gloss}</span>`:''}<span>${p.cat}</span></div>
 <p class="md">${p.desc}</p>
 <dl class="spec"><dt>用途</dt><dd>${p.use.join('・')}</dd>${p.mat.length?`<dt>塗れる素材</dt><dd>${p.mat.join('・')}</dd>`:''}</dl>
 <p class="lbl2">容量</p><div class="sizes">${p.sizes.map(s=>`<button class="${s[0]===size?'on':''}" data-size="${s[0]}">${s[0]}<small>${yen(s[1])}円</small></button>`).join('')}</div>
 <div class="buy"><div class="price">${yen(pr*q)}<small>円（税込）</small><em>サンプル価格</em></div><div class="qty big"><button data-mq="-1" aria-label="ひとつ減らす">−</button><span>${q}</span><button data-mq="1" aria-label="ひとつ増やす">＋</button></div></div>
 <div class="acts"><button class="pillb big" id="madd">${CARTI}カートに入れる</button><button class="favb ${fav.get().includes(p.id)?'on':''}" data-fav="${p.id}" aria-label="お気に入り">${HEART}</button></div>
 ${sib.length?`<p class="lbl2">同じシリーズのほかの色</p><div class="sib">${sib.map(s=>`<button data-open="${s.id}" title="${s.color}" style="background:${s.hex}"><span>${s.color}</span></button>`).join('')}</div>`:''}
 </div></div>`;
 $$('#mbox [data-size]').forEach(b=>b.onclick=()=>{size=b.dataset.size;draw()});$$('#mbox [data-mq]').forEach(b=>b.onclick=()=>{q=Math.max(1,Math.min(99,q+ +b.dataset.mq));draw()});
 $('#madd').onclick=()=>{cart.add(p.id,size,q);toast(`${p.name}（${size}）×${q} を入れました`)}};
 draw();$('#modal').classList.add('on');$('#ov').classList.add('on');$('#modal').setAttribute('aria-hidden','false');document.documentElement.style.overflow='hidden';$('#modal').scrollTop=0}
function card(p){return `<article class="pc2"><a href="#" class="pim" data-open="${p.id}"><img src="${img(p)}" alt="${p.name}" loading="lazy">${p.isNew?'<span class="bdg">NEW</span>':''}<span class="dot" style="background:${p.hex}"></span></a><button class="fv2 ${fav.get().includes(p.id)?'on':''}" data-fav="${p.id}" aria-label="お気に入り">${HEART}</button><div class="ptx"><p class="pse">${p.series}</p><a href="#" data-open="${p.id}" class="pnm">${p.color==='—'?p.name:p.color}</a><p class="ptg">${tags(p).map(t=>`<span>${t}</span>`).join('')}</p><div class="prw"><p class="ppr">${yen(p.price)}<small>円〜</small></p><button class="qadd" data-quick="${p.id}" aria-label="${p.name}をカートに入れる">${CARTI}</button></div></div></article>`}
window.MEDAKA={ITEMS,C,F,FAMHEX,TONEHEX,img,yen,card,openDetail,openCart,cart,toast,inject,render};
document.addEventListener('DOMContentLoaded',()=>{inject();render();$$('[data-opencart-btn]').forEach(b=>b.onclick=e=>{e.preventDefault();openCart()})});
})();
