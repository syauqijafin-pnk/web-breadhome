'use strict';
const $=s=>document.querySelector(s);
const h=(t,a={},...k)=>{const e=document.createElement(t);for(const[n,v]of Object.entries(a)){if(n==='class')e.className=v;else if(n.startsWith('on'))e.addEventListener(n.slice(2),v);else if(v!==false&&v!=null)e.setAttribute(n,v)}k.flat().forEach(c=>{if(c!=null&&c!==false)e.append(c)});return e};
const mem={},st={get(k,d){try{const v=localStorage.getItem('bh_'+k);return v?JSON.parse(v):d}catch(e){return k in mem?mem[k]:d}},set(k,v){mem[k]=v;try{localStorage.setItem('bh_'+k,JSON.stringify(v))}catch(e){}}};
const rp=n=>new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(n);
const CATS=[['pizza','Pizza','🍕'],['roti','Roti','🥖'],['lainnya','Lainnya','🧁']];
const PZ=[['Reguler 20cm',0],['Large 30cm',30000]],RT=[['Satuan',0],['Box isi 4',30000]],ONE=[['Standar',0]];
const P=[
{id:1,n:'Pizza Margherita',c:'pizza',p:55000,e:'🍕',d:'Klasik tomat, mozzarella, dan basil segar.',k:'Adonan homemade, saus tomat, mozzarella, basil',pop:95,r:4.8,s:PZ,v:['Original','Extra Keju'],st:20},
{id:2,n:'Pizza Pepperoni',c:'pizza',p:68000,e:'🍕',d:'Pepperoni sapi gurih dengan keju leleh.',k:'Adonan, saus tomat, mozzarella, pepperoni sapi',pop:98,r:4.9,s:PZ,v:['Original','Pedas'],st:15},
{id:3,n:'Pizza Beef Mushroom',c:'pizza',p:72000,e:'🍄',d:'Daging sapi cincang dan jamur champignon.',k:'Adonan, saus tomat, mozzarella, daging sapi, jamur',pop:80,r:4.7,s:PZ,v:['Original','Saus BBQ'],st:12},
{id:4,n:'Pizza Four Cheese',c:'pizza',p:78000,e:'🧀',d:'Empat keju untuk pencinta keju sejati.',k:'Adonan, mozzarella, cheddar, parmesan, cream cheese',pop:70,r:4.6,s:PZ,v:['Original','Honey Drizzle'],st:8},
{id:5,n:'Roti Sobek',c:'roti',p:25000,e:'🍞',d:'Roti sobek lembut isi berlimpah.',k:'Tepung terigu, susu, mentega, telur, isian pilihan',pop:90,r:4.8,s:ONE,v:['Cokelat','Keju','Original'],st:30},
{id:6,n:'Roti Cokelat Lumer',c:'roti',p:12000,e:'🍫',d:'Isi cokelat leleh di setiap gigitan.',k:'Tepung, susu, mentega, cokelat batang',pop:85,r:4.7,s:RT,v:['Dark','Milk'],st:40},
{id:7,n:'Croissant Butter',c:'roti',p:18000,e:'🥐',d:'Berlapis renyah dengan aroma butter.',k:'Tepung, butter, ragi, gula, garam',pop:75,r:4.6,s:RT,v:['Butter','Almond'],st:0},
{id:8,n:'Roti Gandum Sehat',c:'roti',p:28000,e:'🌾',d:'Roti gandum utuh tanpa pengawet.',k:'Tepung gandum utuh, biji bunga matahari, madu',pop:50,r:4.5,s:ONE,v:['Original','Biji-bijian'],st:10},
{id:9,n:'Donat Kentang',c:'roti',p:8000,e:'🍩',d:'Empuk dan manis, favorit semua umur.',k:'Tepung, kentang, telur, gula, mentega',pop:88,r:4.7,s:[['Satuan',0],['Box isi 6',40000]],v:['Gula Halus','Cokelat','Matcha'],st:50},
{id:10,n:'Cinnamon Roll',c:'roti',p:20000,e:'🌀',d:'Gulungan kayu manis dengan glaze krim.',k:'Tepung, kayu manis, gula merah, cream cheese',pop:72,r:4.6,s:RT,v:['Original','Extra Glaze'],st:18},
{id:11,n:'Brownies Panggang',c:'lainnya',p:24000,e:'🧁',d:'Brownies padat dan fudgy.',k:'Cokelat, telur, mentega, tepung, gula',pop:65,r:4.5,s:[['Potong',0],['Loyang kecil',60000]],v:['Original','Almond'],st:14},
{id:12,n:'Es Teh Lemon',c:'lainnya',p:10000,e:'🥤',d:'Pendamping segar untuk pizza.',k:'Teh, lemon, gula, es batu',pop:60,r:4.4,s:[['Gelas',0],['Botol 1L',20000]],v:['Manis','Less Sugar'],st:99}];
const S={cart:st.get('cart',[]),wish:st.get('wish',[]),users:st.get('users',[]),me:st.get('me',null),orders:st.get('orders',[]),rev:st.get('rev',{}),f:{q:'',cat:'',max:0,sort:'pop'},view:'home'};
const V={},WA='6285270089567';
const avg=p=>{const r=S.rev[p.id]||[];return(p.r*10+r.reduce((a,x)=>a+x.s,0))/(10+r.length)};
const stars=p=>{const n=Math.round(avg(p));return'★'.repeat(n)+'☆'.repeat(5-n)};
const line=c=>{const p=P.find(x=>x.id===c.pid);return{p,u:p.p+p.s[c.si][1]}};
const sub=()=>S.cart.reduce((a,c)=>a+line(c).u*c.q,0);
const hx=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
function toast(m){const t=h('div',{class:'t'},m);$('#toasts').append(t);setTimeout(()=>t.remove(),3000)}
function modal(t,n){const ov=h('div',{class:'ov',onclick:e=>{if(e.target===ov)close()}});const close=()=>ov.remove();ov.append(h('div',{class:'md',role:'dialog','aria-modal':'true','aria-label':t},h('div',{class:'row sp'},h('h2',{},t),h('button',{class:'ic','aria-label':'Tutup',onclick:close},'✕')),n));document.body.append(ov);return close}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const o=[...document.querySelectorAll('.ov')].pop();if(o)o.remove()}});
const sel=(o,v,fn,l)=>h('select',{'aria-label':l,onchange:e=>fn(e.target.value)},o.map(([a,b])=>h('option',{value:a,selected:String(a)===String(v)},b)));
const wrap=(...k)=>h('div',{class:'wrap'},...k);
function add(p,si,vi,q,src){fly(src,p.e);const c=S.cart.find(x=>x.pid===p.id&&x.si===si&&x.vi===vi);if(c)c.q=Math.min(20,c.q+q);else S.cart.push({pid:p.id,si,vi,q});st.set('cart',S.cart);drawNav();toast(p.n+' masuk keranjang')}
function qty(i,d){const c=S.cart[i];c.q=Math.min(20,c.q+d);if(c.q<=0)S.cart.splice(i,1);st.set('cart',S.cart);draw()}
function fav(id){const i=S.wish.indexOf(id);if(i<0){S.wish.push(id);toast('Ditambahkan ke favorit')}else S.wish.splice(i,1);st.set('wish',S.wish);draw()}
let fresh=false;
const io='IntersectionObserver'in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08}):null;
const rvc=()=>fresh&&io?' rv':'';
const reveal=()=>{if(io)document.querySelectorAll('.rv:not(.in)').forEach(el=>io.observe(el))};
const prog=n=>h('div',{class:'steps'},['🛒 Keranjang','📝 Isi Data','💬 Kirim WhatsApp'].map((x,i)=>h('div',{class:'st'+(i<=n?' d':'')},x)));
function fly(from,e){const t=$('#nav [data-k="cart"]');if(!from||!t||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const a=from.getBoundingClientRect(),b=t.getBoundingClientRect(),s=h('span',{class:'fly'},e);document.body.append(s);const m=s.animate([{transform:'translate('+a.left+'px,'+a.top+'px) scale(1)',opacity:1},{transform:'translate('+(b.left+b.width/2-12)+'px,'+b.top+'px) scale(.4)',opacity:.5}],{duration:700,easing:'ease-in'});m.onfinish=()=>{s.remove();const c=$('#nav [data-k="cart"]');if(c){c.classList.add('pop');setTimeout(()=>c.classList.remove('pop'),400)}}}
function card(p){const w=S.wish.includes(p.id);return h('article',{class:'card'},p.pop>=85?h('span',{class:'bd'},'🔥 Terlaris'):null,h('button',{class:'ph','aria-label':'Lihat detail '+p.n,onclick:()=>detail(p)},h('span',{},p.e)),h('h3',{},p.n),h('p',{class:'sm'},stars(p)+' '+avg(p).toFixed(1)),h('p',{class:'sm cl'},p.d),h('p',{class:'pr'},'Mulai '+rp(p.p)),p.st?null:h('p',{class:'out'},'Stok habis'),h('div',{class:'row'},h('button',{class:'ic','aria-label':'Favorit','aria-pressed':String(w),onclick:()=>fav(p.id)},w?'♥':'♡'),h('button',{class:'btn pri grow',disabled:!p.st,onclick:e=>add(p,0,0,1,e.currentTarget)},'+ Keranjang')))}
function detail(p){let si=0,vi=0,q=1,rt=5;const price=h('b',{class:'pbig'}),qv=h('b',{}),upd=()=>{price.textContent=rp((p.p+p.s[si][1])*q);qv.textContent=q};
const opts=(arr,g,fn)=>{const w=h('div',{class:'chips',role:'radiogroup'}),f=()=>w.replaceChildren(...arr.map((x,i)=>h('button',{class:'chip'+(g()===i?' on':''),role:'radio','aria-checked':String(g()===i),onclick:()=>{fn(i);f();upd()}},x)));f();return w};
const rl=h('div'),fr=()=>{const L=S.rev[p.id]||[];rl.replaceChildren(...(L.length?L.map(r=>h('p',{class:'panel sm'},'★'.repeat(r.s)+' '+r.u+': '+r.t)):[h('p',{class:'sm'},'Belum ada ulasan. Jadilah yang pertama.')]))};fr();upd();
const ta=h('textarea',{maxlength:'300','aria-label':'Ulasan',placeholder:'Tulis ulasan Anda'});
modal(p.n,h('div',{class:'dt'},h('div',{class:'ph xl'},h('span',{},p.e)),h('div',{},h('p',{},p.d),h('p',{class:'sm'},'Komposisi: '+p.k),h('div',{class:'row'},h('span',{class:'tag'},stars(p)+' '+avg(p).toFixed(1)),h('span',{class:'tag'+(p.st?'':' no')},p.st?'✅ Tersedia · stok '+p.st:'⛔ Stok habis')),
h('p',{class:'lb'},'Ukuran'),opts(p.s.map(x=>x[0]+(x[1]?' +'+rp(x[1]):'')),()=>si,i=>{si=i}),h('p',{class:'lb'},'Varian rasa'),opts(p.v,()=>vi,i=>{vi=i}),
h('p',{class:'lb'},'Jumlah'),h('div',{class:'row'},h('button',{class:'ic','aria-label':'Kurangi',onclick:()=>{q=Math.max(1,q-1);upd()}},'−'),qv,h('button',{class:'ic','aria-label':'Tambah',onclick:()=>{q=Math.min(20,q+1);upd()}},'+'),price),
h('div',{class:'row'},h('button',{class:'btn pri',disabled:!p.st,onclick:e=>add(p,si,vi,q,e.currentTarget)},'+ Keranjang'),h('button',{class:'btn',onclick:()=>fav(p.id)},'♥ Favorit'))),
h('div',{class:'full'},h('h3',{},'Ulasan'),rl,h('label',{},'Beri nilai',sel([5,4,3,2,1].map(n=>[n,'★'.repeat(n)]),5,v=>{rt=+v},'Nilai')),ta,h('button',{class:'btn pri',onclick:()=>{const t=ta.value.trim();if(t.length<3)return toast('Ulasan minimal 3 karakter');(S.rev[p.id]=S.rev[p.id]||[]).push({s:rt,u:'Pelanggan',t});st.set('rev',S.rev);ta.value='';fr();toast('Ulasan terkirim')}},'Kirim ulasan'))))}

V.home=()=>{const top=[...P].sort((a,b)=>b.pop-a.pop).slice(0,6),rec=P.filter(p=>!top.includes(p)).sort((a,b)=>avg(b)-avg(a)).slice(0,4),E=['🍕','🥖','🥐','🍩'];let ei=0;
const disc=h('button',{class:'disc','aria-label':'Ganti gambar roti',onclick:e=>{const d=e.currentTarget;ei=(ei+1)%4;d.textContent=E[ei];d.classList.remove('spin');void d.offsetWidth;d.classList.add('spin')}},E[0]);
const hero=h('section',{class:'hero'},h('div',{class:'hl'},h('p',{class:'pill'},'🎉 Gratis ongkir min. '+rp(100000)),h('h1',{},'Roti & pizza hangat, langsung dari oven ke rumahmu'),h('p',{},'Pilih menu favoritmu, salin teks pesanan, lalu kirim lewat WhatsApp.'),
h('div',{class:'row'},h('button',{class:'btn pri lg',onclick:()=>{S.f.cat='';go('menu')}},'Pesan Sekarang'),h('button',{class:'btn lg',onclick:()=>go('cart')},'Lihat Keranjang')),
h('div',{class:'stats'},[['12','Menu pilihan'],['4.8★','Rating rata-rata'],['3','Cara bayar']].map(([a,b])=>h('p',{},h('b',{},a),b)))),
h('div',{class:'hv'},disc,h('span',{class:'fl f1','aria-hidden':'true'},'🥐'),h('span',{class:'fl f2','aria-hidden':'true'},'🍩'),h('span',{class:'fl f3','aria-hidden':'true'},'🧀')));
hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;hero.style.setProperty('--mx',x*24+'px');hero.style.setProperty('--my',y*24+'px');hero.style.setProperty('--rot',x*10+'deg')});
const bp=P[1],bt=P[11],bundle=h('section',{class:'band'+rvc()},h('div',{},h('h2',{},'Paket Hemat Berdua'),h('p',{},'Pizza Pepperoni + 2 Es Teh Lemon, cuma '+rp(bp.p+bt.p*2)+'.')),h('button',{class:'btn pri lg',onclick:e=>{add(bp,0,0,1,e.currentTarget);add(bt,0,0,2)}},'Ambil Paket'));
const sec=(t,a,...k)=>h('section',{class:rvc().trim()},h('div',{class:'row sp'},h('h2',{},t),a),...k);
const usp=h('div',{class:'usp'},[['🔥','Dipanggang fresh','Setiap hari'],['🛵','Gratis ongkir','Min. '+rp(100000)],['💳','3 cara bayar','QRIS, transfer, tunai'],['💬','Pesan via WhatsApp','Salin lalu kirim']].map(([i,a,b])=>h('div',{class:'u'},h('span',{'aria-hidden':'true'},i),h('div',{},h('b',{},a),h('p',{class:'sm'},b)))));
return wrap(hero,usp,
sec('Kategori',null,h('div',{class:'grid'},CATS.map(([k,l,i])=>h('button',{class:'card cat',onclick:()=>{S.f.cat=k;go('menu')}},h('span',{class:'ph'},h('span',{},i)),h('b',{},l),h('span',{class:'sm'},P.filter(p=>p.c===k).length+' menu'))))),
sec('Produk Terlaris',h('button',{class:'btn',onclick:()=>{S.f.cat='';go('menu')}},'Lihat semua'),h('div',{class:'rail'},top.map(card))),
bundle,
sec('Cara Pesan',null,h('div',{class:'grid3'},[['1','Pilih menu','Telusuri katalog, pilih ukuran dan rasa.'],['2','Isi data','Pilih diantar atau ambil di toko, teks pesanan terisi otomatis.'],['3','Kirim','Salin teks, tempel di WhatsApp toko.']].map(([n,a,b])=>h('div',{class:'panel'},h('span',{class:'num'},n),h('h3',{},a),h('p',{class:'sm'},b))))),
sec('Rekomendasi Menu',null,h('div',{class:'grid'},rec.map(card))))};

V.menu=()=>{const f=S.f,grid=h('div',{class:'grid'}),chips=h('div',{class:'chips'}),cnt=h('p',{class:'sm'});
const fill=()=>{const L=P.filter(p=>(!f.cat||p.c===f.cat)&&(!f.max||p.p<=f.max)&&p.n.toLowerCase().includes(f.q.toLowerCase().trim()));L.sort({pop:(a,b)=>b.pop-a.pop,lo:(a,b)=>a.p-b.p,hi:(a,b)=>b.p-a.p,az:(a,b)=>a.n.localeCompare(b.n)}[f.sort]);cnt.textContent='Menampilkan '+L.length+' produk';
grid.replaceChildren(...(L.length?L.map(card):[h('p',{},'Produk tidak ditemukan. Coba ubah kata kunci atau filter.')]));
chips.replaceChildren(...[['','Semua','✨'],...CATS].map(([k,l,i])=>h('button',{class:'chip'+(f.cat===k?' on':''),'aria-pressed':String(f.cat===k),onclick:()=>{f.cat=k;fill()}},i+' '+l+' ('+P.filter(p=>!k||p.c===k).length+')')))};fill();
return wrap(h('h2',{},'Menu'),chips,h('div',{class:'tools'},h('input',{type:'search',maxlength:'50',placeholder:'Cari nama produk',value:f.q,'aria-label':'Cari',oninput:e=>{f.q=e.target.value;fill()}}),
sel([[0,'Semua harga'],[15000,'≤ Rp15.000'],[30000,'≤ Rp30.000'],[60000,'≤ Rp60.000']],f.max,v=>{f.max=+v;fill()},'Harga'),
sel([['pop','Terpopuler'],['lo','Termurah'],['hi','Termahal'],['az','Nama A–Z']],f.sort,v=>{f.sort=v;fill()},'Urutkan')),cnt,grid)};

V.cart=()=>{if(!S.cart.length)return wrap(h('h2',{},'Keranjang'),h('p',{},'Keranjang masih kosong.'),h('button',{class:'btn pri',onclick:()=>go('menu')},'Lihat Menu'));
return wrap(h('h2',{},'Keranjang'),prog(0),S.cart.map((c,i)=>{const{p,u}=line(c);return h('div',{class:'panel row sp'},h('div',{},h('b',{},p.e+' '+p.n),h('p',{class:'sm'},p.s[c.si][0]+' · '+p.v[c.vi]),h('p',{class:'pr'},rp(u*c.q))),h('div',{class:'row'},h('button',{class:'ic','aria-label':'Kurangi',onclick:()=>qty(i,-1)},'−'),h('b',{},String(c.q)),h('button',{class:'ic','aria-label':'Tambah',onclick:()=>qty(i,1)},'+'),h('button',{class:'ic','aria-label':'Hapus',onclick:()=>qty(i,-99)},'🗑')))}),
h('div',{class:'panel'},h('h3',{},'Total belanja: '+rp(sub())),h('button',{class:'btn pri',onclick:()=>need('checkout')},'Lanjut ke Checkout')))};
V.checkout=()=>{if(!S.cart.length)return V.cart();
const c0=st.get('cust',{}),o={mode:'delivery',pay:'QRIS'},err=h('p',{class:'err',role:'alert'}),R=n=>rp(n).replace(/\u00a0/g,' ');
const nm=h('input',{maxlength:'60',value:c0.name||'',autocomplete:'name'}),ph=h('input',{type:'tel',maxlength:'16',placeholder:'08xxxxxxxxxx',value:c0.phone||'',autocomplete:'tel'}),ad=h('textarea',{maxlength:'200',placeholder:'Alamat lengkap pengantaran'},c0.addr||''),nt=h('textarea',{maxlength:'200',placeholder:'Contoh: tanpa cabai, antar jam 5 sore'}),ab=h('div',{},h('label',{},'Alamat pengantaran',ad));
const out=h('textarea',{readonly:'',rows:'16','aria-label':'Teks pesanan'}),done=h('button',{class:'btn hide',onclick:()=>{S.cart=[];st.set('cart',S.cart);toast('Keranjang dikosongkan');go('menu')}},'Selesai, kosongkan keranjang');
const valid=()=>{const m=nm.value.trim().length<2?'Isi nama Anda dulu.':!/^(\+62|62|0)8\d{7,12}$/.test(ph.value.trim())?'Nomor WhatsApp tidak valid (contoh: 081234567890).':o.mode==='delivery'&&ad.value.trim().length<10?'Alamat minimal 10 karakter.':'';err.textContent=m;return !m};
const wa=h('a',{class:'btn lg',href:'https://wa.me/'+WA,target:'_blank',rel:'noopener noreferrer',onclick:e=>{if(!valid())e.preventDefault();else{build();done.classList.remove('hide')}}},'💬 Buka WhatsApp');
const build=()=>{const s=sub(),fee=o.mode==='delivery'&&s<100000?8000:0,L=S.cart.map((i,n)=>{const l=line(i);return(n+1)+'. '+l.p.n+' ('+l.p.s[i.si][0]+', '+l.p.v[i.vi]+') x'+i.q+' = '+R(l.u*i.q)});
out.value=['*PESANAN BREADHOME*',new Date().toLocaleString('id-ID'),'','Nama: '+nm.value.trim(),'No. WhatsApp: '+ph.value.trim(),'Pengambilan: '+(o.mode==='delivery'?'Diantar':'Ambil di toko'),o.mode==='delivery'?'Alamat: '+ad.value.trim():null,'','*Daftar Pesanan*',...L,'','Subtotal: '+R(s),'Ongkir: '+(o.mode==='pickup'?'-':fee?R(fee):'Gratis'),'*Total: '+R(s+fee)+'*','Pembayaran: '+o.pay,nt.value.trim()?'Catatan: '+nt.value.trim():null,'','Terima kasih!'].filter(x=>x!==null).join('\n');wa.href='https://wa.me/'+WA+'?text='+encodeURIComponent(out.value)};
const chg=()=>{build();st.set('cust',{name:nm.value,phone:ph.value,addr:ad.value})};[nm,ph,ad,nt].forEach(e=>e.addEventListener('input',chg));build();
const copy=async()=>{if(!valid())return;build();let ok=false;try{await navigator.clipboard.writeText(out.value);ok=true}catch(e){out.focus();out.select();try{ok=document.execCommand('copy')}catch(e2){}}toast(ok?'Teks pesanan disalin. Tempel di chat WhatsApp toko.':'Gagal menyalin otomatis. Tekan lama teks lalu pilih Salin.');done.classList.remove('hide')};
const form=h('div',{class:'panel'},h('h3',{},'Data pemesan'),h('label',{},'Nama',nm),h('label',{},'No. WhatsApp',ph),
h('label',{},'Pengambilan',sel([['delivery','Diantar ke alamat'],['pickup','Ambil di toko']],'delivery',v=>{o.mode=v;ab.className=v==='pickup'?'hide':'';build()},'Pengambilan')),ab,
h('label',{},'Metode pembayaran',sel([['QRIS','QRIS'],['Transfer bank','Transfer bank'],['Tunai','Tunai']],'QRIS',v=>{o.pay=v;build()},'Pembayaran')),h('label',{},'Catatan (opsional)',nt)),
prev=h('div',{class:'panel'},h('h3',{},'Teks pesanan'),h('p',{class:'sm'},'Terisi otomatis. Salin lalu tempel di WhatsApp toko, atau langsung buka WhatsApp.'),out,err,h('div',{class:'row'},h('button',{class:'btn pri lg',onclick:copy},'📋 Salin teks pesanan'),wa,done));
return wrap(h('h2',{},'Checkout'),prog(1),h('div',{class:'two'},form,prev))};
V.wish=()=>{const L=P.filter(p=>S.wish.includes(p.id));return wrap(h('h2',{},'Favorit'),L.length?h('div',{class:'grid'},L.map(card)):h('p',{},'Belum ada favorit. Ketuk ♡ pada produk untuk menyimpannya.'))};
const NAV=[['home','Beranda','🏠'],['menu','Menu','🍕'],['cart','Keranjang','🛒'],['wish','Favorit','♥']];
function drawNav(){$('#nav').replaceChildren(...NAV.map(([k,l,i])=>h('button',{'data-k':k,class:S.view===k?'on':'','aria-current':S.view===k?'page':false,onclick:()=>need(k)},h('span',{class:'i'},i),h('span',{},l),k==='cart'&&S.cart.length?h('span',{class:'b'},String(S.cart.reduce((a,c)=>a+c.q,0))):null)))}
function draw(){$('#app').replaceChildren(V[S.view]());drawNav();reveal()}
function go(v){S.view=v;fresh=true;draw();fresh=false;window.scrollTo(0,0);$('#app').focus({preventScroll:true})}
function need(k){if(k==='orders'&&!S.me){toast('Masuk dulu untuk melihat pesanan');k='akun'}go(k)}
$('#logo').addEventListener('click',()=>go('home'));
fresh=true;draw();fresh=false;
