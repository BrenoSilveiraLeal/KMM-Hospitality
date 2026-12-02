/* KMM Hospitality — comportamento comum a todas as páginas
   - idioma EN/PT (padrão EN), moeda EUR/BRL, cabeçalho/rodapé, cookies (LGPD/GDPR), UTM, formulários */
(function () {
  const IMG = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w || 1600}&q=70`;
  window.KMM_IMG = IMG;

  /* Dados das residências: modelo reutilizável (no CMS cada casa vira um registro) */
  window.KMM_HOMES = {
    'casa-leme': {
      name: 'Casa Leme', city: { en: 'Rio de Janeiro, Brazil', pt: 'Rio de Janeiro, Brasil' },
      eur: 420, guests: 8, bedrooms: 4, baths: 4, area: 320, platform: 'Airbnb',
      lat: -22.9637, lng: -43.1696,
      hero: '1483729558449-99ef09a8c325',
      gallery: ['1738168246881-40f35f8aba0a', '1544989164-22f292ae11b7', '1738168279272-c08d6dd22002', '1715985160053-d339e8b6eb94', '1757924461488-ef9ad0670978', '1544991337-95176b5233c4'],
      intro: {
        en: 'A light-filled residence steps from Leme beach, framed by the Sugarloaf and the Atlantic. Designed for slow mornings, long lunches and sunsets on the terrace.',
        pt: 'Uma residência iluminada a poucos passos da praia do Leme, emoldurada pelo Pão de Açúcar e pelo Atlântico. Pensada para manhãs lentas, almoços longos e o pôr do sol no terraço.'
      },
      amen: { en: ['Ocean view terrace', 'Private chef on request', 'Fibre Wi‑Fi 500 Mb', 'Daily housekeeping', 'Air conditioning in all rooms', 'Workspace with monitor', 'Beach kit & towels', 'Concierge 7 days'], pt: ['Terraço com vista para o mar', 'Chef particular sob pedido', 'Wi‑Fi fibra 500 Mb', 'Arrumação diária', 'Ar-condicionado em todos os quartos', 'Espaço de trabalho com monitor', 'Kit praia e toalhas', 'Concierge 7 dias'] },
      rules: { en: [['Check-in', 'from 3 pm'], ['Check-out', 'until 11 am'], ['Minimum stay', '3 nights'], ['Events', 'Not allowed'], ['Pets', 'On request'], ['Smoking', 'Outdoor areas only']], pt: [['Check-in', 'a partir das 15h'], ['Check-out', 'até 11h'], ['Estadia mínima', '3 noites'], ['Eventos', 'Não permitidos'], ['Pets', 'Sob consulta'], ['Fumar', 'Somente áreas externas']] },
      wifi: ['CasaLeme_5G', 'leme-sunset-2026'], door: '4 8 1 9 ✓'
    },
    'casa-philoxenou': {
      name: 'Casa PhiloXenou', city: { en: 'Athens, Greece', pt: 'Atenas, Grécia' },
      eur: 360, guests: 6, bedrooms: 3, baths: 2, area: 210, platform: 'Spotahome · Flatio',
      lat: 37.9715, lng: 23.7257,
      hero: '1603565816030-6b389eeb23cb',
      gallery: ['1741764014072-68953e93cd48', '1555993539-1732b0258235', '1680416124510-5eae1beca412', '1636589034541-c46fe8f2c3ac', '1738168279272-c08d6dd22002', '1715985160053-d339e8b6eb94'],
      intro: {
        en: 'Philoxenia, the Greek art of welcoming the stranger, shapes every detail of this neoclassical home beneath the Acropolis. Mid-term stays for those who want to live Athens, not just visit it.',
        pt: 'Philoxenia, a arte grega de acolher o estrangeiro, define cada detalhe desta casa neoclássica aos pés da Acrópole. Estadias de média duração para quem quer viver Atenas, não só visitar.'
      },
      amen: { en: ['Acropolis view balcony', 'Mid-term stays (1–6 months)', 'Fibre Wi‑Fi', 'Weekly housekeeping', 'Fully equipped kitchen', 'Washer & dryer', 'Dedicated desk', 'Local concierge'], pt: ['Varanda com vista para a Acrópole', 'Estadias de 1 a 6 meses', 'Wi‑Fi fibra', 'Limpeza semanal', 'Cozinha completa', 'Lavadora e secadora', 'Mesa de trabalho', 'Concierge local'] },
      rules: { en: [['Check-in', 'from 4 pm'], ['Check-out', 'until 11 am'], ['Minimum stay', '1 month'], ['Events', 'Not allowed'], ['Pets', 'Not allowed'], ['Smoking', 'Balcony only']], pt: [['Check-in', 'a partir das 16h'], ['Check-out', 'até 11h'], ['Estadia mínima', '1 mês'], ['Eventos', 'Não permitidos'], ['Pets', 'Não permitidos'], ['Fumar', 'Somente na varanda']] },
      wifi: ['PhiloXenou', 'acropolis-light'], door: '2 7 3 0 ✓'
    }
  };

  /* Idioma e moeda (salvos no navegador) */
  const store = { get: (k, d) => { try { return localStorage.getItem(k) || d; } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
  const params = new URLSearchParams(location.search);
  let lang = params.get('lang') || store.get('kmm-lang', 'en');
  let cur = store.get('kmm-cur', lang === 'pt' ? 'BRL' : 'EUR');
  const RATE = 6.2; /* EUR→BRL de referência; no site final vem de uma API de câmbio */
  window.KMM = { get lang() { return lang; }, get cur() { return cur; } };

  window.KMM_money = (eur) => cur === 'EUR' ? '€ ' + eur.toLocaleString('en-US') : 'R$ ' + (Math.round(eur * RATE / 10) * 10).toLocaleString('pt-BR');
  function apply() {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.documentElement.dataset.lang = lang;
    document.querySelectorAll('[data-eur]').forEach((el) => { el.textContent = window.KMM_money(+el.dataset.eur); });
    document.querySelectorAll('[data-ph-en]').forEach((el) => { el.placeholder = el.dataset['ph' + (lang === 'pt' ? 'Pt' : 'En')]; });
    document.querySelectorAll('.tog [data-lang]').forEach((b) => b.classList.toggle('on', b.dataset.lang === lang));
    document.querySelectorAll('.tog [data-cur]').forEach((b) => b.classList.toggle('on', b.dataset.cur === cur));
    document.dispatchEvent(new CustomEvent('kmm:change'));
  }
  window.KMM_apply = apply;

  /* Cabeçalho e rodapé compartilhados */
  const base = document.body.dataset.base || '';
  const L = (en, pt) => `<span data-l="en">${en}</span><span data-l="pt">${pt}</span>`;
  const head = document.getElementById('kmm-header');
  if (head) head.outerHTML = `
  <header data-header>
   <div class="wrap nav">
    <nav class="l"><a href="${base}index.html#residences">${L('Residences', 'Residências')}</a><a href="${base}concierge.html">Concierge</a><a href="${base}index.html#corporate">${L('Corporate', 'Corporativo')}</a></nav>
    <a href="${base}index.html" class="logo" aria-label="KMM Hospitality"><b>KMM</b><small>HOSPITALITY</small></a>
    <div class="r">
     <a class="hide-m" href="${base}index.html#journal">Journal</a>
     <div class="tog" role="group" aria-label="Language"><button data-lang="en"><span>EN</span></button><button data-lang="pt"><span>PT</span></button></div>
     <div class="tog" role="group" aria-label="Currency"><button data-cur="EUR"><span>EUR</span></button><button data-cur="BRL"><span>BRL</span></button></div>
     <button class="burger" data-menu-btn aria-label="Menu" aria-expanded="false"><span></span><span></span></button>
    </div>
   </div>
  </header>
  <div class="mob">
   <a href="${base}residence.html?h=casa-leme">Casa Leme</a><a href="${base}residence.html?h=casa-philoxenou">Casa PhiloXenou</a>
   <a href="${base}concierge.html">Concierge</a><a href="${base}index.html#corporate">${L('Corporate stays', 'Estadias corporativas')}</a><a href="${base}index.html#journal">Journal</a><a href="${base}index.html#inquire">${L('Inquire', 'Consultar')}</a>
   <div class="tg"><div class="tog"><button data-lang="en"><span>EN</span></button><button data-lang="pt"><span>PT</span></button></div><div class="tog"><button data-cur="EUR"><span>EUR</span></button><button data-cur="BRL"><span>BRL</span></button></div></div>
  </div>`;
  const foot = document.getElementById('kmm-footer');
  if (foot) foot.outerHTML = `
  <section class="sec news" style="padding:90px 0">
   <div class="wrap"><span class="kick" style="color:#cdbb9c">Newsletter</span>
    <h2>${L('Letters from Rio & Athens', 'Cartas do Rio e de Atenas')}</h2>
    <form id="news" data-list="brevo"><input type="email" required data-ph-en="Your email" data-ph-pt="Seu e-mail" aria-label="Email"><button>${L('Subscribe', 'Assinar')}</button></form>
    <p id="news-ok" style="margin-top:14px;opacity:0;transition:opacity .5s">${L('Thank you. Welcome to KMM.', 'Obrigado. Bem-vindo à KMM.')}</p>
   </div>
  </section>
  <footer>
   <div class="wrap">
    <a href="${base}index.html" class="logo" style="align-items:center"><b>KMM</b><small>HOSPITALITY</small></a>
    <nav><a href="${base}residence.html?h=casa-leme">Casa Leme</a><a href="${base}residence.html?h=casa-philoxenou">Casa PhiloXenou</a><a href="${base}concierge.html">Concierge</a><a href="${base}index.html#journal">Journal</a><a href="${base}index.html#inquire">${L('Contact', 'Contato')}</a></nav>
    <nav><a href="${base}legal.html#privacy">${L('Privacy (GDPR · LGPD)', 'Privacidade (GDPR · LGPD)')}</a><a href="${base}legal.html#terms">${L('Terms', 'Termos')}</a><a href="${base}legal.html#cookies">Cookies</a></nav>
    <p>© ${new Date().getFullYear()} KMM Hospitality · Rio de Janeiro · Athens</p>
    <p class="previa">${L('Layout preview. Photos, texts, prices and palette will follow the KMM brand guidelines.', 'Prévia de layout. Fotos, textos, preços e paleta seguirão a identidade visual da KMM.')}</p>
   </div>
  </footer>
  <a class="wa" href="https://wa.me/5500000000000" target="_blank" rel="noopener" aria-label="WhatsApp"><svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 2.4 1 2.9.8 3.4.7.5-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z"/></svg></a>
  <div class="cookie" id="cookie" role="dialog" aria-label="Cookies">${L('We use essential cookies and, with your consent, analytics to understand which campaigns bring our guests.', 'Usamos cookies essenciais e, com seu consentimento, de análise para entender quais campanhas trazem nossos hóspedes.')}
   <div><button class="btn btn-d" data-ck="all">${L('Accept', 'Aceitar')}</button><button class="btn" data-ck="essential">${L('Essential only', 'Só essenciais')}</button></div></div>`;

  /* CSS do idioma */
  const st = document.createElement('style');
  st.textContent = 'html[data-lang=en] [data-l=pt],html[data-lang=pt] [data-l=en]{display:none!important}';
  document.head.appendChild(st);

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-lang],[data-cur],[data-ck]');
    if (!b) return;
    if (b.dataset.lang) { lang = b.dataset.lang; store.set('kmm-lang', lang); apply(); }
    if (b.dataset.cur) { cur = b.dataset.cur; store.set('kmm-cur', cur); apply(); }
    if (b.dataset.ck) { store.set('kmm-consent', b.dataset.ck); const c = document.getElementById('cookie'); c.classList.remove('in'); setTimeout(() => c.classList.remove('show'), 600); }
  });

  /* UTM: guarda a origem da visita para enviar junto com a consulta */
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'fbclid', 'gclid'].forEach((k) => { if (params.get(k)) store.set('kmm-' + k, params.get(k)); });
  window.KMM_utm = () => ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'fbclid', 'gclid'].reduce((o, k) => { const v = store.get('kmm-' + k, ''); if (v) o[k] = v; return o; }, { landing: location.pathname });

  /* Envio de formulários para a API (serverless) — com resposta local na prévia */
  window.KMM_post = async (url, data) => {
    try { const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }); return r.ok; } catch (e) { return false; }
  };

  document.addEventListener('DOMContentLoaded', () => {
    apply();
    const c = document.getElementById('cookie');
    if (c && !store.get('kmm-consent', '')) { c.classList.add('show'); setTimeout(() => c.classList.add('in'), 1200); }
    const nf = document.getElementById('news');
    if (nf) nf.addEventListener('submit', async (e) => {
      e.preventDefault();
      await window.KMM_post('/api/newsletter', { email: nf.querySelector('input').value, lang, ...window.KMM_utm() });
      nf.style.opacity = '.4'; document.getElementById('news-ok').style.opacity = 1;
    });
  });
})();
