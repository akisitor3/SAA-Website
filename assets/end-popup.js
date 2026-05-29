(function() {
  'use strict';

  var SHOWN_KEY = 'serral_end_popup_shown';
  var TRIGGER_PCT = 0.85; // dispara quando 85% da página foi scrollada
  var shown = false;

  if (sessionStorage.getItem(SHOWN_KEY) === '1') return;

  // CSS
  var css = document.createElement('style');
  css.textContent = [
    '#serral-end-backdrop{position:fixed;inset:0;z-index:9997;background:rgba(0,0,0,0.78);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);opacity:0;pointer-events:none;transition:opacity .35s ease;display:flex;align-items:center;justify-content:center;padding:20px;}',
    '#serral-end-backdrop.open{opacity:1;pointer-events:auto;}',
    '#serral-end-modal{position:relative;max-width:1080px;width:100%;max-height:94vh;background:#0a0a0c;border:1px solid rgba(242,106,31,0.4);border-radius:22px;overflow:hidden;box-shadow:0 50px 140px rgba(0,0,0,0.8), 0 0 0 1px rgba(242,106,31,0.15), 0 0 80px rgba(242,106,31,0.08);transform:scale(0.94) translateY(20px);transition:transform .45s cubic-bezier(0.2,0.9,0.3,1.25);display:grid;grid-template-columns:1fr;font-family:"Inter",sans-serif;}',
    '#serral-end-backdrop.open #serral-end-modal{transform:scale(1) translateY(0);}',
    '@media(min-width:860px){#serral-end-modal{grid-template-columns:1.15fr 0.85fr;max-height:88vh;}}',

    /* VIDEO SIDE */
    '.se-video{position:relative;background:#000;min-height:240px;overflow:hidden;display:flex;align-items:center;justify-content:center;}',
    '.se-video video{width:100%;height:100%;object-fit:cover;display:block;}',
    '.se-video::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0.2) 0%,rgba(0,0,0,0.05) 30%,rgba(0,0,0,0.5) 75%,rgba(0,0,0,0.85) 100%);pointer-events:none;}',
    '@media(max-width:859px){.se-video{aspect-ratio:16/10;min-height:0;max-height:38vh;}}',
    '@media(min-width:860px){.se-video{min-height:600px;}}',

    /* OVERLAY TEXT */
    '.se-overlay{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:36px 32px 32px;color:#fff;font-family:"Barlow Condensed",sans-serif;}',
    '@media(min-width:860px){.se-overlay{padding:44px 40px 40px;}}',
    '.se-brand{display:block;font-family:"Barlow Condensed",sans-serif;font-size:clamp(22px,3vw,32px);font-weight:700;letter-spacing:0.42em;text-transform:uppercase;color:#f26a1f;margin-bottom:18px;opacity:0;transform:translateY(8px);transition:opacity .5s ease .2s, transform .5s ease .2s;}',
    '#serral-end-backdrop.open .se-brand{opacity:1;transform:translateY(0);}',
    '.se-headline{font-size:clamp(26px,4.2vw,44px);font-weight:900;line-height:0.98;letter-spacing:-0.01em;margin:0;text-transform:uppercase;font-family:"Barlow Condensed",sans-serif;}',
    '.se-headline span{display:block;opacity:0;transform:translateY(14px);transition:opacity .55s ease, transform .55s ease;}',
    '#serral-end-backdrop.open .se-headline span:nth-child(1){transition-delay:0.5s;opacity:1;transform:translateY(0);}',
    '#serral-end-backdrop.open .se-headline span:nth-child(2){transition-delay:1.1s;opacity:1;transform:translateY(0);}',
    '#serral-end-backdrop.open .se-headline span:nth-child(3){transition-delay:1.7s;opacity:1;transform:translateY(0);}',
    '.se-headline .se-strike{position:relative;color:#a1a1aa;}',
    '.se-headline .se-strike::after{content:"";position:absolute;left:-2%;right:-2%;top:52%;height:3px;background:#f26a1f;transform:scaleX(0);transform-origin:left center;transition:transform .6s cubic-bezier(0.65,0,0.35,1);}',
    '#serral-end-backdrop.open .se-headline span:nth-child(1) .se-strike::after{transition-delay:1.0s;transform:scaleX(1);}',
    '#serral-end-backdrop.open .se-headline span:nth-child(2) .se-strike::after{transition-delay:1.6s;transform:scaleX(1);}',
    '.se-headline .se-flame{color:#f26a1f;font-style:italic;text-shadow:0 0 30px rgba(242,106,31,0.5);}',

    /* FORM SIDE */
    '.se-form-wrap{padding:32px 28px;display:flex;flex-direction:column;gap:14px;background:#0a0a0c;color:#f5f5f6;overflow-y:auto;}',
    '@media(min-width:860px){.se-form-wrap{padding:48px 42px;}}',
    '.se-form-eyebrow{font-family:"Barlow Condensed",sans-serif;font-size:12px;font-weight:700;letter-spacing:0.22em;text-transform:uppercase;color:#f26a1f;}',
    '.se-form-title{font-family:"Barlow Condensed",sans-serif;font-size:clamp(22px,2.6vw,28px);font-weight:800;line-height:1.05;letter-spacing:-0.005em;margin:0;color:#f5f5f6;text-transform:uppercase;}',
    '.se-form-sub{font-size:13.5px;line-height:1.5;color:#a1a1aa;margin:0 0 6px;}',
    '.se-field{position:relative;}',
    '.se-input,.se-select,.se-textarea{width:100%;padding:13px 14px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:10px;color:#f5f5f6;font-size:14px;font-family:inherit;transition:border-color .2s, background .2s;outline:none;box-sizing:border-box;}',
    '.se-input:focus,.se-select:focus,.se-textarea:focus{border-color:#f26a1f;background:rgba(242,106,31,0.06);}',
    '.se-input::placeholder,.se-textarea::placeholder{color:#71717a;}',
    '.se-select{appearance:none;-webkit-appearance:none;background-image:url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'12\' viewBox=\'0 0 12 12\'><path d=\'M2 4l4 4 4-4\' stroke=\'%23a1a1aa\' stroke-width=\'1.5\' fill=\'none\' stroke-linecap=\'round\'/></svg>");background-repeat:no-repeat;background-position:right 14px center;padding-right:36px;}',
    '.se-select option{background:#0a0a0c;color:#f5f5f6;}',
    '.se-textarea{min-height:72px;resize:vertical;font-family:inherit;}',
    '.se-row{display:grid;grid-template-columns:90px 1fr;gap:8px;}',
    '.se-flag{display:flex;align-items:center;justify-content:center;gap:6px;padding:13px 8px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:10px;font-size:13px;color:#f5f5f6;font-weight:600;}',
    '.se-flag-emoji{font-size:16px;line-height:1;}',
    '.se-submit{margin-top:6px;padding:15px 20px;background:#f26a1f;color:#fff;border:none;border-radius:10px;font-family:"Barlow Condensed",sans-serif;font-size:16px;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;cursor:pointer;transition:background .2s, transform .15s, box-shadow .25s;box-shadow:0 8px 24px rgba(242,106,31,0.32);}',
    '.se-submit:hover{background:#ff7a2e;transform:translateY(-1px);box-shadow:0 12px 32px rgba(242,106,31,0.45);}',
    '.se-submit:active{transform:translateY(0);}',
    '.se-fineprint{font-size:11px;color:#71717a;text-align:center;margin:2px 0 0;letter-spacing:0.02em;}',

    /* CLOSE */
    '.se-close{position:absolute;top:14px;right:14px;z-index:5;width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,0.18);background:rgba(0,0,0,0.7);color:#e5e5e6;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:18px;line-height:1;transition:background .2s,border-color .2s,color .2s,transform .2s;padding:0;}',
    '.se-close:hover{background:rgba(0,0,0,0.95);border-color:#f26a1f;color:#f26a1f;transform:rotate(90deg);}',

    /* SUCCESS STATE */
    '.se-success{display:none;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:14px;padding:40px 20px;}',
    '.se-success.on{display:flex;}',
    '.se-form-wrap.sent .se-form-content{display:none;}',
    '.se-check{width:56px;height:56px;border-radius:50%;background:rgba(242,106,31,0.15);border:2px solid #f26a1f;display:flex;align-items:center;justify-content:center;color:#f26a1f;font-size:28px;}',
    '.se-success-title{font-family:"Barlow Condensed",sans-serif;font-size:24px;font-weight:800;text-transform:uppercase;color:#f5f5f6;margin:0;letter-spacing:-0.01em;}',
    '.se-success-text{font-size:14px;color:#a1a1aa;margin:0;line-height:1.5;max-width:320px;}'
  ].join('');
  document.head.appendChild(css);

  // HTML
  var backdrop = document.createElement('div');
  backdrop.id = 'serral-end-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.innerHTML = [
    '<div id="serral-end-modal">',
    '  <button class="se-close" aria-label="Fechar">✕</button>',
    '  <div class="se-video">',
    '    <video autoplay muted loop playsinline preload="metadata">',
    '      <source src="assets/videos/superioridade.mp4" type="video/mp4">',
    '    </video>',
    '    <div class="se-overlay">',
    '      <div class="se-brand">SERRAL</div>',
    '      <h2 class="se-headline">',
    '        <span>Não é <i class="se-strike">alumínio.</i></span>',
    '        <span>Não é <i class="se-strike">ferro.</i></span>',
    '        <span>É <i class="se-flame">superioridade.</i></span>',
    '      </h2>',
    '    </div>',
    '  </div>',
    '  <div class="se-form-wrap">',
    '    <div class="se-form-content">',
    '      <span class="se-form-eyebrow">Pedir orçamento</span>',
    '      <h3 class="se-form-title">Vamos construir<br>algo superior.</h3>',
    '      <p class="se-form-sub">Conte-nos sobre o seu projeto. Resposta técnica em 48 horas.</p>',
    '      <form class="se-form" id="se-form-el" novalidate>',
    '        <div class="se-field"><input class="se-input" type="text" name="nome" placeholder="Nome completo" required></div>',
    '        <div class="se-field"><input class="se-input" type="email" name="email" placeholder="Email" required></div>',
    '        <div class="se-field"><div class="se-row"><div class="se-flag"><span class="se-flag-emoji">🇦🇴</span><span>+244</span></div><input class="se-input" type="tel" name="telefone" placeholder="900 000 000" required></div></div>',
    '        <div class="se-field"><select class="se-select" name="servico" required>',
    '          <option value="" disabled selected>Tipo de serviço</option>',
    '          <option value="estruturas">Estruturas metálicas</option>',
    '          <option value="janelas">Janelas e portas</option>',
    '          <option value="portoes">Portões e gradeamentos</option>',
    '          <option value="escadas">Escadas e guardas</option>',
    '          <option value="coberturas">Coberturas e telhados</option>',
    '          <option value="outro">Outro</option>',
    '        </select></div>',
    '        <div class="se-field"><textarea class="se-textarea" name="mensagem" placeholder="Descreva o seu projeto (opcional)"></textarea></div>',
    '        <button class="se-submit" type="submit">Enviar pedido →</button>',
    '        <p class="se-fineprint">Sem compromisso · Resposta em 48h</p>',
    '      </form>',
    '    </div>',
    '    <div class="se-success">',
    '      <div class="se-check">✓</div>',
    '      <h3 class="se-success-title">Pedido enviado</h3>',
    '      <p class="se-success-text">Recebemos o seu pedido. A nossa equipa técnica vai analisar e responder em até 48 horas.</p>',
    '    </div>',
    '  </div>',
    '</div>'
  ].join('');
  document.body.appendChild(backdrop);

  function show() {
    if (shown) return;
    shown = true;
    sessionStorage.setItem(SHOWN_KEY, '1');
    requestAnimationFrame(function() {
      backdrop.classList.add('open');
    });
    document.body.style.overflow = 'hidden';
    // garantir que o vídeo arranca
    var v = backdrop.querySelector('video');
    if (v) { try { v.play(); } catch(e) {} }
  }

  function close() {
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  backdrop.querySelector('.se-close').addEventListener('click', close);
  backdrop.addEventListener('click', function(e) {
    if (e.target === backdrop) close();
  });
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && backdrop.classList.contains('open')) close();
  });

  // Trigger: scroll perto do fim
  function checkScroll() {
    if (shown) return;
    var doc = document.documentElement;
    var scrollable = doc.scrollHeight - window.innerHeight;
    if (scrollable < 400) return; // página curta demais
    var pct = (window.scrollY || doc.scrollTop) / scrollable;
    if (pct >= TRIGGER_PCT) show();
  }
  window.addEventListener('scroll', checkScroll, { passive: true });
  // Verificar após 2s caso a página seja curta e já esteja no fim
  setTimeout(checkScroll, 2000);

  // Form submit
  var form = backdrop.querySelector('#se-form-el');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      var data = new FormData(form);
      var nome = encodeURIComponent(data.get('nome') || '');
      var email = encodeURIComponent(data.get('email') || '');
      var tel = encodeURIComponent(data.get('telefone') || '');
      var servico = encodeURIComponent(data.get('servico') || '');
      var msg = encodeURIComponent(data.get('mensagem') || '');
      var text = 'Olá Serral, gostaria de um orçamento.%0A%0A' +
                 '*Nome:* ' + nome + '%0A' +
                 '*Email:* ' + email + '%0A' +
                 '*Telefone:* +244 ' + tel + '%0A' +
                 '*Serviço:* ' + servico + '%0A' +
                 (msg ? '*Mensagem:* ' + msg : '');
      // Mostra estado de sucesso
      var wrap = backdrop.querySelector('.se-form-wrap');
      var success = backdrop.querySelector('.se-success');
      wrap.classList.add('sent');
      success.classList.add('on');
      // Abre WhatsApp em nova janela
      setTimeout(function() {
        window.open('https://wa.me/244928124079?text=' + text, '_blank', 'noopener');
      }, 600);
    });
  }
})();
