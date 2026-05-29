(function() {
  'use strict';

  var SHOWN_KEY = 'serral_exit_popup_shown';
  var DELAY_MS = 8000; // não aparece nos primeiros 8s
  var startTime = Date.now();
  var shown = false;

  if (sessionStorage.getItem(SHOWN_KEY) === '1') return;

  // CSS
  var css = document.createElement('style');
  css.textContent = [
    '#serral-exit-backdrop{position:fixed;inset:0;z-index:9998;background:rgba(0,0,0,0.72);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;pointer-events:none;transition:opacity .3s ease;display:flex;align-items:center;justify-content:center;padding:20px;}',
    '#serral-exit-backdrop.open{opacity:1;pointer-events:auto;}',
    '#serral-exit-modal{position:relative;max-width:880px;width:100%;max-height:92vh;background:#0a0a0c;border:1px solid rgba(251,191,36,0.35);border-radius:20px;overflow:hidden;box-shadow:0 40px 120px rgba(0,0,0,0.7), 0 0 0 1px rgba(251,191,36,0.1);transform:scale(0.95);transition:transform .35s cubic-bezier(0.2,0.9,0.3,1.3);display:grid;grid-template-columns:1fr;font-family:"Inter",sans-serif;}',
    '#serral-exit-backdrop.open #serral-exit-modal{transform:scale(1);}',
    '@media(min-width:720px){#serral-exit-modal{grid-template-columns:0.85fr 1.15fr;}}',
    '.sx-image{position:relative;background:#0a0a0c;min-height:220px;max-height:92vh;overflow:hidden;}',
    '.sx-image img{width:100%;height:100%;object-fit:cover;display:block;}',
    '@media(max-width:719px){.sx-image{max-height:220px;}}',
    '.sx-body{padding:36px 32px;display:flex;flex-direction:column;justify-content:center;gap:18px;color:#f5f5f6;}',
    '@media(min-width:720px){.sx-body{padding:48px 44px;}}',
    '.sx-eyebrow{display:inline-flex;align-items:center;gap:8px;font-family:"Barlow Condensed",sans-serif;font-size:12px;font-weight:700;letter-spacing:0.22em;text-transform:uppercase;color:#fbbf24;padding:5px 11px;border:1px solid rgba(251,191,36,0.35);border-radius:100px;width:fit-content;}',
    '.sx-eyebrow::before{content:"";width:6px;height:6px;border-radius:50%;background:#fbbf24;box-shadow:0 0 0 0 rgba(251,191,36,0.6);animation:sxpulse 1.8s infinite;}',
    '@keyframes sxpulse{0%{box-shadow:0 0 0 0 rgba(251,191,36,0.6);}70%{box-shadow:0 0 0 10px rgba(251,191,36,0);}100%{box-shadow:0 0 0 0 rgba(251,191,36,0);}}',
    '.sx-title{font-family:"Barlow Condensed",sans-serif;font-size:clamp(30px,4.5vw,46px);font-weight:900;line-height:1.02;letter-spacing:-0.01em;color:#f5f5f6;margin:0;}',
    '.sx-title em{font-style:italic;background:linear-gradient(135deg,#fbbf24 0%,#fcd34d 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;}',
    '.sx-sub{font-size:15px;line-height:1.55;color:#a1a1aa;margin:0;}',
    '.sx-cta{display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:16px 26px;background:#25D366;color:white;text-decoration:none;border-radius:100px;font-weight:700;font-size:15px;letter-spacing:0.01em;transition:transform .2s,box-shadow .2s;box-shadow:0 10px 30px rgba(37,211,102,0.3);}',
    '.sx-cta:hover{transform:translateY(-2px);box-shadow:0 14px 36px rgba(37,211,102,0.45);}',
    '.sx-cta svg{width:20px;height:20px;}',
    '.sx-secondary{font-size:13px;color:#71717a;text-align:left;margin:0;display:flex;align-items:center;gap:8px;}',
    '.sx-close{position:absolute;top:14px;right:14px;z-index:2;width:36px;height:36px;border-radius:50%;border:1px solid rgba(255,255,255,0.15);background:rgba(0,0,0,0.65);color:#e5e5e6;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:18px;line-height:1;transition:background .2s,border-color .2s;padding:0;}',
    '.sx-close:hover{background:rgba(0,0,0,0.9);border-color:rgba(251,191,36,0.5);color:#fbbf24;}'
  ].join('');
  document.head.appendChild(css);

  // HTML
  var backdrop = document.createElement('div');
  backdrop.id = 'serral-exit-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.innerHTML = [
    '<div id="serral-exit-modal">',
    '  <button class="sx-close" aria-label="Fechar">✕</button>',
    '  <div class="sx-image">',
    '    <img src="assets/popup/prazo-de-obra.png" alt="Equipa Serral a instalar janelas" loading="lazy"/>',
    '  </div>',
    '  <div class="sx-body">',
    '    <span class="sx-eyebrow">Espere um instante</span>',
    '    <h2 class="sx-title">Prazo de obra <em>é sagrado.</em></h2>',
    '    <p class="sx-sub">A nossa equipa instala com precisão milimétrica, sem retrabalho, sem atrasar a sua entrega. Fale connosco agora e receba um orçamento técnico em <strong style="color:#f5f5f6;">48 horas</strong>.</p>',
    '    <a class="sx-cta" href="https://wa.me/244928124079?text=Ol%C3%A1%20Serral%2C%20gostaria%20de%20um%20or%C3%A7amento." target="_blank" rel="noopener">',
    '      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.571-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.002-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>',
    '      Falar no WhatsApp · 928 124 079',
    '    </a>',
    '    <p class="sx-secondary">Sem compromisso · Resposta técnica em 48h</p>',
    '  </div>',
    '</div>'
  ].join('');
  document.body.appendChild(backdrop);

  function show() {
    if (shown) return;
    if (Date.now() - startTime < DELAY_MS) return;
    shown = true;
    sessionStorage.setItem(SHOWN_KEY, '1');
    requestAnimationFrame(function() {
      backdrop.classList.add('open');
    });
    document.body.style.overflow = 'hidden';
  }

  function close() {
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  backdrop.querySelector('.sx-close').addEventListener('click', close);
  backdrop.addEventListener('click', function(e) {
    if (e.target === backdrop) close();
  });
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && backdrop.classList.contains('open')) close();
  });

  // Exit intent desktop: rato sai pelo topo
  document.addEventListener('mouseout', function(e) {
    if (!e.toElement && !e.relatedTarget && e.clientY < 10) {
      show();
    }
  });

  // Mobile fallback: depois de 30s sem interação E scroll > 40%
  var lastInteraction = Date.now();
  ['touchstart', 'scroll', 'click'].forEach(function(ev) {
    window.addEventListener(ev, function() { lastInteraction = Date.now(); }, { passive: true });
  });
  setInterval(function() {
    if (shown) return;
    var scrollPct = (window.scrollY + window.innerHeight) / document.body.scrollHeight;
    var idle = Date.now() - lastInteraction > 20000;
    if (scrollPct > 0.4 && idle) show();
  }, 3000);

  // Back button: mostra quando o user tenta voltar (pushState hack)
  if (history.pushState) {
    history.pushState({ serral: true }, '');
    window.addEventListener('popstate', function(e) {
      if (!shown) {
        show();
        history.pushState({ serral: true }, '');
      }
    });
  }
})();
