// ثيمات سند — تُطبَّق مبكراً لتفادي الوميض، وتُحفظ على الجهاز
(function(){
  var KEY='sanad_theme';
  var T={
    midnight:{n:'منتصف الليل',c:['#06080D','#5B8CFF','#A78BFA']},
    emerald:{n:'زمرّد',c:['#04100C','#10B981','#34D399'],
      v:'--bg-0:#04100C;--bg-1:#08170F;--bg-2:#0E2218;--bg-3:#14301F;--card:#0C1D15;--card-2:#12291D;--glass:rgba(12,29,21,.88);--glass-2:rgba(18,41,29,.92);--blue:#10B981;--blue-dark:#059669;--purple:#34D399;--purple-dark:#10B981;--purple-rgb:52,211,153;--grad-blue:linear-gradient(135deg,#10B981,#059669);--grad-purple:linear-gradient(135deg,#34D399,#10B981);--grad-ai:linear-gradient(135deg,#34D399,#10B981);--glow-blue:0 0 28px rgba(16,185,129,.38);--glow-purple:0 0 28px rgba(52,211,153,.35)'},
    royal:{n:'أرجواني ملكي',c:['#0A0612','#8B5CF6','#C084FC'],
      v:'--bg-0:#0A0612;--bg-1:#110A1E;--bg-2:#1A1130;--bg-3:#241842;--card:#160E27;--card-2:#1F1538;--glass:rgba(22,14,39,.88);--glass-2:rgba(31,21,56,.92);--blue:#8B5CF6;--blue-dark:#6D28D9;--purple:#C084FC;--purple-dark:#9333EA;--purple-rgb:192,132,252;--grad-blue:linear-gradient(135deg,#8B5CF6,#6D28D9);--grad-purple:linear-gradient(135deg,#C084FC,#9333EA);--grad-ai:linear-gradient(135deg,#C084FC,#8B5CF6);--glow-blue:0 0 28px rgba(139,92,246,.4);--glow-purple:0 0 28px rgba(192,132,252,.38)'},
    gold:{n:'ذهبي فاخر',c:['#0B0905','#F5B83D','#FFD97A'],
      v:'--bg-0:#0B0905;--bg-1:#14110A;--bg-2:#1F1A0F;--bg-3:#2B2415;--card:#18140B;--card-2:#231D10;--glass:rgba(24,20,11,.88);--glass-2:rgba(35,29,16,.92);--blue:#F5B83D;--blue-dark:#D99A14;--purple:#FFD97A;--purple-dark:#F5B83D;--purple-rgb:255,217,122;--gold:#FFD97A;--grad-blue:linear-gradient(135deg,#F5B83D,#D99A14);--grad-purple:linear-gradient(135deg,#FFD97A,#F5B83D);--grad-ai:linear-gradient(135deg,#FFD97A,#F5B83D);--glow-blue:0 0 28px rgba(245,184,61,.35);--glow-purple:0 0 28px rgba(255,217,122,.3)'},
    rose:{n:'وردي ذهبي',c:['#0F0709','#F472B6','#FDA4AF'],
      v:'--bg-0:#0F0709;--bg-1:#180C10;--bg-2:#26121A;--bg-3:#331A24;--card:#1D0E14;--card-2:#2A141D;--glass:rgba(29,14,20,.88);--glass-2:rgba(42,20,29,.92);--blue:#F472B6;--blue-dark:#DB2777;--purple:#FDA4AF;--purple-dark:#F472B6;--purple-rgb:253,164,175;--grad-blue:linear-gradient(135deg,#F472B6,#DB2777);--grad-purple:linear-gradient(135deg,#FDA4AF,#F472B6);--grad-ai:linear-gradient(135deg,#FDA4AF,#F472B6);--glow-blue:0 0 28px rgba(244,114,182,.38);--glow-purple:0 0 28px rgba(253,164,175,.32)'},
    ocean:{n:'محيط',c:['#040B12','#22D3EE','#38BDF8'],
      v:'--bg-0:#040B12;--bg-1:#08141F;--bg-2:#0E2030;--bg-3:#142D42;--card:#0A1927;--card-2:#102334;--glass:rgba(10,25,39,.88);--glass-2:rgba(16,35,52,.92);--blue:#22D3EE;--blue-dark:#0891B2;--purple:#38BDF8;--purple-dark:#0284C7;--purple-rgb:56,189,248;--grad-blue:linear-gradient(135deg,#22D3EE,#0891B2);--grad-purple:linear-gradient(135deg,#38BDF8,#0284C7);--grad-ai:linear-gradient(135deg,#38BDF8,#22D3EE);--glow-blue:0 0 28px rgba(34,211,238,.38);--glow-purple:0 0 28px rgba(56,189,248,.35)'},
    amoled:{n:'أسود تام',c:['#000000','#FFFFFF','#9CA3AF'],
      v:'--bg-0:#000;--bg-1:#050505;--bg-2:#0D0D0D;--bg-3:#151515;--card:#0A0A0A;--card-2:#121212;--glass:rgba(10,10,10,.9);--glass-2:rgba(18,18,18,.94);--border-0:rgba(255,255,255,.08);--border-1:rgba(255,255,255,.16)'}
  };
  var st=document.createElement('style');st.id='sanad-themes';
  st.textContent=Object.keys(T).map(function(id){return T[id].v?'html[data-theme="'+id+'"]{'+T[id].v+'}':'';}).join('\n')+
  '#thmFab{position:fixed;left:12px;bottom:calc(var(--nav-height,68px) + env(safe-area-inset-bottom,0px) + 14px);z-index:190;width:44px;height:44px;border-radius:50%;border:1px solid var(--border-2,#333);background:var(--glass,#111);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);color:var(--text-1,#fff);font-size:20px;cursor:pointer;box-shadow:var(--shadow-md,0 4px 20px #0008)}'+
  '#thmSheet{position:fixed;top:0;right:0;bottom:0;left:0;z-index:9000;display:none;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.55);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}'+
  '#thmSheet.on{display:flex}'+
  '#thmBody{width:100%;max-width:560px;background:var(--bg-1,#0D1017);border:1px solid var(--border-1,#333);border-radius:26px 26px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom,0px));direction:rtl;color:var(--text-1,#fff);font-family:var(--font,system-ui);animation:thmUp .3s cubic-bezier(.16,1,.3,1)}'+
  '@keyframes thmUp{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}'+
  '#thmBody h3{margin:0 0 14px;font-size:1rem;text-align:center}'+
  '.thmGrid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}'+
  '.thmItem{border:2px solid var(--border-1,#333);border-radius:18px;padding:10px 6px;background:var(--card,#131722);color:var(--text-1,#fff);cursor:pointer;font:inherit;font-size:.72rem;text-align:center}'+
  '.thmItem.sel{border-color:var(--blue,#5B8CFF)}'+
  '.thmDots{display:flex;justify-content:center;margin-bottom:7px}.thmDots i{width:22px;height:22px;border-radius:50%;margin:0 -4px;border:2px solid var(--bg-1,#0D1017)}'+
  '#thmClose{display:block;width:100%;margin-top:14px;padding:12px;border:0;border-radius:14px;background:var(--bg-3,#1C2230);color:var(--text-2,#ddd);font:inherit;cursor:pointer}';
  document.head.appendChild(st);

  function get(){try{return localStorage.getItem(KEY)||'midnight';}catch(e){return 'midnight';}}
  function apply(id){
    if(!T[id])id='midnight';
    if(id==='midnight')document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme',id);
    var bg=T[id].c[0];
    [].forEach.call(document.querySelectorAll('meta[name="theme-color"]'),function(m){m.setAttribute('content',bg);m.removeAttribute('media');});
    try{localStorage.setItem(KEY,id);}catch(e){}
    var g=document.getElementById('thmGrid');
    if(g)[].forEach.call(g.children,function(b){b.classList.toggle('sel',b.dataset.id===id);});
  }
  apply(get());

  function build(){
    if(document.getElementById('thmFab'))return;
    var f=document.createElement('button');f.id='thmFab';f.type='button';f.textContent='🎨';f.setAttribute('aria-label','الثيمات');
    var s=document.createElement('div');s.id='thmSheet';
    s.innerHTML='<div id="thmBody"><h3>🎨 اختر المظهر</h3><div class="thmGrid" id="thmGrid"></div><button id="thmClose" type="button">إغلاق</button></div>';
    document.body.appendChild(f);document.body.appendChild(s);
    var g=s.querySelector('#thmGrid');
    Object.keys(T).forEach(function(id){
      var b=document.createElement('button');b.type='button';b.className='thmItem';b.dataset.id=id;
      b.innerHTML='<div class="thmDots">'+T[id].c.map(function(c){return '<i style="background:'+c+'"></i>';}).join('')+'</div>'+T[id].n;
      b.onclick=function(){apply(id);};g.appendChild(b);
    });
    f.onclick=function(){s.classList.add('on');apply(get());};
    s.onclick=function(e){if(e.target===s)s.classList.remove('on');};
    s.querySelector('#thmClose').onclick=function(){s.classList.remove('on');};
    apply(get());
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
