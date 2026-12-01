:root{--bg:#F7D794;--sec:#FF9A00;--acc:#EE6200;--ink:#2f2a26;--brown:#3a1d08;--card:#FFF8E7;--r:1.5rem;--sh:0 14px 30px -14px rgba(58,29,8,.45)}
*{box-sizing:border-box;margin:0}
html{scroll-behavior:smooth}
body{font-family:ui-rounded,"SF Pro Rounded",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:var(--bg) radial-gradient(circle at 100% 0,rgba(255,154,0,.3),transparent 45%) fixed;color:var(--brown);line-height:1.55;padding-bottom:calc(5.5rem + env(safe-area-inset-bottom,0px));overflow-x:hidden}
.skip{position:absolute;left:-999px}.skip:focus{left:.5rem;top:.5rem;background:#fff;padding:.5rem;z-index:99}
:focus-visible{outline:3px solid var(--brown);outline-offset:2px}
.wm{font-weight:800;letter-spacing:-.04em;font-size:1.5rem;color:var(--ink);white-space:nowrap}.wm .hm{color:var(--acc)}.wm sup{font-size:.4em;font-weight:600;margin-left:.1em;vertical-align:top;color:inherit}
.top{position:sticky;top:0;z-index:20;background:rgba(255,248,231,.88);backdrop-filter:blur(12px);padding:.3rem 1rem;padding-top:calc(.3rem + env(safe-area-inset-top,0px));border-radius:0 0 var(--r) var(--r);display:flex;align-items:center;justify-content:space-between;box-shadow:0 6px 18px -12px rgba(58,29,8,.5)}
.logo{background:none;border:0;min-height:48px;cursor:pointer}.logo .wm{font-size:1.7rem}
.nav{position:fixed;left:0;right:0;bottom:0;z-index:20;background:rgba(255,248,231,.92);backdrop-filter:blur(12px);display:flex;padding:.3rem .3rem calc(.3rem + env(safe-area-inset-bottom,0px));border-radius:var(--r) var(--r) 0 0;box-shadow:0 -6px 18px -12px rgba(58,29,8,.5)}
.nav button{flex:1;min-height:48px;background:none;border:0;border-radius:var(--r);color:var(--brown);font:inherit;font-size:.7rem;font-weight:600;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;cursor:pointer;transition:background .2s}
.nav .i{font-size:1.2rem;line-height:1}.nav .on{background:var(--acc);color:#fff}.nav .pop{animation:pp .4s}
.b{position:absolute;top:0;right:12%;background:var(--brown);color:#fff;border-radius:99px;padding:0 .4rem;font-size:.7rem}
@keyframes pp{50%{transform:scale(1.3)}}
.wrap{max-width:72rem;margin:auto;padding:1rem}
h1{font-size:clamp(1.9rem,6.5vw,3.2rem);line-height:1.1;letter-spacing:-.03em}h2{margin:1.4rem 0 .7rem;font-size:1.5rem;letter-spacing:-.02em}
.rv{opacity:0;transform:translateY(18px);transition:opacity .6s,transform .6s}.rv.in{opacity:1;transform:none}
.hero{position:relative;overflow:hidden;background:linear-gradient(135deg,#FFB32E,var(--sec));border-radius:2rem;padding:1.6rem 1.3rem;display:grid;gap:1rem;align-items:center;box-shadow:var(--sh)}
.hero::before{content:"";position:absolute;width:16rem;height:16rem;border-radius:50%;background:var(--acc);opacity:.25;right:-5rem;bottom:-6rem}
.hl{display:grid;gap:.8rem;justify-items:start;position:relative}
.pill{display:inline-block;background:rgba(255,255,255,.6);padding:.25rem .8rem;border-radius:99px;font-size:.85rem;font-weight:600}
.stats{display:flex;gap:1.4rem;flex-wrap:wrap}.stats b{display:block;font-size:1.5rem}.stats p{font-size:.85rem}
.hv{position:relative;height:15rem;display:grid;place-items:center}
.disc{width:12rem;height:12rem;border-radius:50%;border:0;background:#FFF3D6;font-size:6.5rem;cursor:pointer;box-shadow:0 0 0 .8rem rgba(255,255,255,.35),var(--sh);transform:translate(var(--mx,0),var(--my,0)) rotate(var(--rot,0deg));transition:transform .25s}
.disc.spin{animation:spin .6s}@keyframes spin{from{transform:rotate(-180deg) scale(.6)}}
.fl{position:absolute;font-size:2.4rem;animation:fl 4s ease-in-out infinite}.f1{top:4%;left:6%}.f2{bottom:6%;right:4%;animation-delay:1s}.f3{top:10%;right:10%;animation-delay:2s}
@keyframes fl{50%{transform:translateY(-.7rem) rotate(8deg)}}
.usp{display:grid;grid-template-columns:repeat(2,1fr);gap:.7rem;margin-top:1rem}.u{display:flex;gap:.6rem;align-items:center;background:var(--card);border-radius:1.2rem;padding:.7rem}.u>span{font-size:1.7rem}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(10.5rem,1fr));gap:.9rem}.grid3{display:grid;grid-template-columns:repeat(auto-fit,minmax(12rem,1fr));gap:.9rem}
.rail{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(10.5rem,14.5rem);gap:.9rem;overflow-x:auto;scroll-snap-type:x mandatory;padding:.5rem .3rem 1rem}.rail>*{scroll-snap-align:start}
.card{position:relative;background:var(--card);border-radius:var(--r);padding:.8rem;display:flex;flex-direction:column;gap:.3rem;box-shadow:0 3px 10px rgba(58,29,8,.12);transition:transform .25s,box-shadow .25s}
.card:hover{transform:translateY(-6px);box-shadow:var(--sh)}.card:hover .ph span{transform:scale(1.18) rotate(-6deg)}
.cat{border:0;color:var(--brown);font:inherit;cursor:pointer;align-items:center}
.ph{display:grid;place-items:center;width:100%;border:0;font-size:3.4rem;background:linear-gradient(145deg,#FFE9BD,#FFC76B);border-radius:1.1rem;padding:.6rem;cursor:pointer;color:inherit}.ph span{display:inline-block;transition:transform .3s}.ph.xl{font-size:6rem;min-height:11rem;cursor:default}
.bd{position:absolute;top:1.1rem;left:1.1rem;z-index:1;background:var(--acc);color:#fff;font-size:.72rem;font-weight:700;padding:.15rem .6rem;border-radius:99px}
.pr{font-weight:800;color:var(--acc);font-size:1.05rem}.pbig{font-size:1.5rem;font-weight:800;color:var(--acc);margin-left:.5rem}
.sm{font-size:.85rem;opacity:.8}.cl{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.out,.err{color:#b00020;font-weight:600;font-size:.9rem}
.btn{min-height:44px;padding:0 1rem;border-radius:99px;border:2px solid var(--sec);background:transparent;font-weight:700;color:var(--brown);cursor:pointer;font-family:inherit;transition:transform .15s,box-shadow .2s}
.btn:hover{transform:translateY(-2px);box-shadow:0 6px 14px -6px rgba(58,29,8,.5)}.btn:active{transform:scale(.97)}
.btn.pri{background:var(--acc);border-color:var(--acc);color:#fff}.btn.lg{min-height:52px;padding:0 1.5rem}.btn:disabled{opacity:.5;cursor:not-allowed;transform:none;box-shadow:none}
.hero .btn.pri{background:var(--brown);border-color:var(--brown)}.hero .btn{border-color:var(--brown)}
.ic{min-width:44px;min-height:44px;border-radius:50%;border:0;background:rgba(255,154,0,.25);font-size:1.1rem;cursor:pointer;color:var(--brown);transition:transform .15s}.ic:active{transform:scale(.9)}
.row{display:flex;gap:.5rem;flex-wrap:wrap;align-items:center}.row .grow{flex:1}.sp{justify-content:space-between}
.chips{display:flex;gap:.5rem;overflow-x:auto;padding:.2rem 0 .6rem}.chip{min-height:44px;padding:0 1rem;border-radius:99px;border:2px solid rgba(58,29,8,.15);background:var(--card);color:var(--brown);font:inherit;font-weight:600;cursor:pointer;white-space:nowrap;transition:all .2s}.chip.on{background:var(--acc);border-color:var(--acc);color:#fff}
.tag{background:rgba(255,154,0,.25);padding:.15rem .7rem;border-radius:99px;font-size:.85rem}.tag.no{background:#f9d0d0}
.lb{font-weight:700;margin:.8rem 0 .3rem}
input,select,textarea{width:100%;min-height:44px;border:2px solid var(--sec);border-radius:.9rem;padding:.5rem .7rem;background:#fff;color:var(--brown);font:inherit}
label{display:block;font-weight:600;margin-top:.6rem}
.panel{background:var(--card);border-radius:var(--r);padding:1rem;margin-bottom:.8rem}
.num{width:2.2rem;height:2.2rem;border-radius:50%;background:var(--sec);display:grid;place-items:center;font-weight:800}
.band{margin:1.6rem 0;background:var(--brown);color:#FFF1D0;border-radius:2rem;padding:1.4rem;display:flex;gap:1rem;flex-wrap:wrap;align-items:center;justify-content:space-between}.band h2{margin:0 0 .2rem;color:var(--sec)}
.tools{display:grid;gap:.5rem;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));margin-bottom:.6rem}
.ov{position:fixed;inset:0;background:rgba(58,29,8,.6);backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;z-index:50;padding:1rem}
.md{background:var(--card);max-width:44rem;width:100%;max-height:90vh;overflow:auto;border-radius:var(--r);padding:1.2rem;animation:pin .25s}@keyframes pin{from{transform:scale(.94);opacity:0}}
.dt{display:grid;gap:1rem}
#toasts{position:fixed;left:1rem;right:1rem;top:4.6rem;z-index:60;pointer-events:none}
.t{background:var(--brown);color:#fff;border-radius:1rem;padding:.7rem 1rem;margin:0 auto .4rem;max-width:26rem;animation:tin .3s}@keyframes tin{from{transform:translateY(-1rem);opacity:0}}
.fly{position:fixed;left:0;top:0;z-index:99;font-size:1.6rem;pointer-events:none}
.steps{display:flex;gap:.3rem;margin:.5rem 0 1rem}.st{flex:1;text-align:center;font-size:.75rem;font-weight:600;padding:.5rem .2rem;border-radius:.8rem;background:rgba(58,29,8,.1);transition:background .4s}.st.d{background:var(--acc);color:#fff}
.hide{display:none}.two{display:grid;gap:1rem}
footer{background:var(--brown);color:#FFF1D0;text-align:center;padding:1.6rem 1rem;margin-top:2rem;border-radius:2rem 2rem 0 0;display:grid;gap:.3rem;justify-items:center}footer .wm{color:#fff}
@media(min-width:640px){.dt{grid-template-columns:1fr 1.3fr}.dt .full{grid-column:1/-1}}
@media(min-width:768px){.nav{position:static;background:none;backdrop-filter:none;box-shadow:none;padding:0;border-radius:0}.nav button{flex:none;flex-direction:row;gap:.3rem;padding:0 .9rem;font-size:.95rem}.b{position:static;margin-left:.2rem}body{padding-bottom:0}.two{grid-template-columns:1.3fr 1fr}.usp{grid-template-columns:repeat(4,1fr)}.hero{grid-template-columns:1.2fr 1fr;padding:2.4rem}.hv{height:20rem}.disc{width:16rem;height:16rem;font-size:8.5rem}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}.rv{opacity:1;transform:none}}
