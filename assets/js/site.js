/* Tiago Vieira | Conteúdo & Sites: interações e movimento.
   Sem GSAP ou com "menos movimento" ligado, tudo aparece parado e funcionando. */
(function () {
  'use strict';
  var doc = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var movimento = !!(window.gsap && window.ScrollTrigger && window.Lenis) && !reduz;
  if (!movimento) doc.classList.add('sem-movimento');
  var lenis = null;

  /* ---------- A palavra gigante ocupa a largura inteira da moldura ---------- */
  /* são duas: a cheia atrás da foto e a vazada (só contorno) por cima */
  var palavras = $$('.topo_palavra');
  function encaixa() {
    palavras.forEach(function (palavra) {
      var letra = $('span', palavra); if (!letra) return;
      letra.style.fontSize = '';
      var cabe = palavra.clientWidth, mede = letra.getBoundingClientRect().width;
      if (cabe && mede) letra.style.fontSize = (parseFloat(getComputedStyle(letra).fontSize) * cabe / mede * .995) + 'px';
    });
  }
  /* O vazado usa a foto recortada como máscara: acompanha a foto a cada quadro (ela se mexe com mouse e rolagem) */
  var vazada = $('.topo_palavra--vazada'), foto = $('.topo_foto');
  function mascara() {
    if (!vazada || !foto) return;
    var r = foto.getBoundingClientRect();
    if (r.bottom > 0 && r.width) {
      var p = vazada.getBoundingClientRect(), s = vazada.style;
      var img = 'url("' + (foto.currentSrc || foto.src) + '")';
      if (s.getPropertyValue('--m') !== img) { s.setProperty('--m', img); s.webkitMaskImage = s.maskImage = img; }
      s.webkitMaskPosition = s.maskPosition = (r.left - p.left) + 'px ' + (r.top - p.top) + 'px';
      s.webkitMaskSize = s.maskSize = r.width + 'px ' + r.height + 'px';
    }
    requestAnimationFrame(mascara);
  }
  requestAnimationFrame(mascara);

  encaixa();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(encaixa);
  addEventListener('resize', encaixa);

  /* ---------- Menu fixo: aparece quando o topo sai da tela ---------- */
  var nav = $('[data-nav]'), topo = $('.topo');
  if (nav && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { nav.classList.toggle('on', !es[0].isIntersecting); }, { threshold: .08 }).observe(topo);
  }

  /* ---------- Vídeos: abrem em tela cheia, sem carregar o YouTube antes do clique ---------- */
  var modal = $('#modal-video'), quadro = modal && $('.modal_quadro', modal);
  $$('[data-video], [data-insta]').forEach(function (b) {
    b.addEventListener('click', function () {
      var insta = b.dataset.insta;
      var pagina = insta ? 'https://www.instagram.com/p/' + insta + '/' : 'https://www.youtube.com/watch?v=' + b.dataset.video;
      if (!modal || typeof modal.showModal !== 'function') { window.open(pagina, '_blank', 'noopener'); return; }
      var src = insta ? 'https://www.instagram.com/p/' + insta + '/embed/' : 'https://www.youtube-nocookie.com/embed/' + b.dataset.video + '?autoplay=1&rel=0';
      modal.classList.toggle('modal--insta', !!insta);
      quadro.innerHTML = '<iframe src="' + src + '" title="' + b.getAttribute('aria-label') + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
      modal.showModal(); if (lenis) lenis.stop();
    });
  });
  if (modal) {
    modal.addEventListener('close', function () { quadro.innerHTML = ''; modal.classList.remove('modal--insta'); if (lenis) lenis.start(); });
    modal.addEventListener('click', function (e) { if (e.target === modal) modal.close(); });
  }

  /* ---------- Formulário: monta a mensagem e abre o WhatsApp ---------- */
  (function () {
    var f = $('#form-contato'); if (!f) return;
    function erro(campo, id, ligado) { campo.setAttribute('aria-invalid', String(ligado)); $('#' + id).hidden = !ligado; }
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var nome = f.nome.value.trim(), interesse = f.interesse.value, msg = f.mensagem.value.trim();
      erro(f.nome, 'e-nome', !nome); erro(f.interesse, 'e-interesse', !interesse);
      if (!nome) { f.nome.focus(); return; }
      if (!interesse) { f.interesse.focus(); return; }
      var texto = 'Olá, Tiago! Meu nome é ' + nome + '. Tenho interesse em: ' + interesse.toLowerCase() + '.' + (msg ? '\n\n' + msg : '');
      if (window.fbq) window.fbq('track', 'Contact');
      window.open('https://wa.me/5573981579948?text=' + encodeURIComponent(texto), '_blank', 'noopener');
    });
    ['nome', 'interesse'].forEach(function (n) {
      ['input', 'change'].forEach(function (ev) { f[n].addEventListener(ev, function () { if (f[n].value.trim()) erro(f[n], 'e-' + n, false); }); });
    });
  })();

  /* Todo clique que leva ao WhatsApp conta como contato no Pixel. */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="wa.me"]');
    if (a && window.fbq) window.fbq('track', 'Contact');
  }, true);

  /* ---------- Âncoras: rolagem suave, descontando o menu ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return;
    var id = a.getAttribute('href'); if (id.length < 2) return;
    var alvo = document.getElementById(id.slice(1)); if (!alvo) return;
    e.preventDefault();
    var foca = function () { alvo.setAttribute('tabindex', '-1'); alvo.focus({ preventScroll: true }); };
    if (lenis) lenis.scrollTo(alvo, { offset: id === '#inicio' ? 0 : -60, duration: 1.3, onComplete: foca });
    else { alvo.scrollIntoView({ behavior: reduz ? 'auto' : 'smooth' }); foca(); }
  });

  if (!movimento) {
    $$('.topo [data-entra], .topo_foto, .topo_palavra span, .faixa').forEach(function (el) { el.style.opacity = 1; });
    return;
  }

  /* ================= Só com movimento ================= */
  gsap.registerPlugin(ScrollTrigger);
  lenis = new Lenis({ lerp: .1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
  gsap.ticker.lagSmoothing(0);

  /* Entrada do topo */
  gsap.timeline({ defaults: { ease: 'expo.out' }, onComplete: function () { doc.classList.add('entrou'); } })
    .fromTo('.topo_palavra span', { opacity: 0, yPercent: 35 }, { opacity: 1, yPercent: 0, duration: 1.6 }, .1)
    .fromTo('.topo_foto', { opacity: 0, y: 70 }, { opacity: 1, y: 0, duration: 1.5 }, .35)
    .fromTo('.faixa', { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 1.1 }, .5)
    .fromTo('.topo [data-entra]', { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 1.1, stagger: .07 }, .7);

  /* No computador, a palavra e a foto se mexem de leve com o mouse (profundidade) */
  if (matchMedia('(pointer: fine) and (min-width: 900px)').matches && topo) {
    var px = gsap.quickTo('.topo_palavra', 'x', { duration: 1.2, ease: 'power3.out' });
    var fx = gsap.quickTo('.topo_foto', 'x', { duration: 1.2, ease: 'power3.out' });
    var lx = gsap.quickTo('.topo_luz', 'x', { duration: 1.6, ease: 'power3.out' });
    topo.addEventListener('pointermove', function (e) {
      var d = e.clientX / innerWidth - .5;
      px(d * -22); fx(d * 10); lx(d * 30);
    });
  }

  /* Ao rolar, a palavra sobe mais devagar que a foto */
  gsap.to('.topo_palavra', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.topo', start: 'top top', end: 'bottom top', scrub: true } });

  /* Títulos, cartões e projetos sobem uma vez ao entrar na tela */
  $$('.secao .titulo, .secao .lead').forEach(function (el) {
    gsap.from(el, { y: 40, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });
  ['.servicos', '.videos', '.passos'].forEach(function (s) {
    var g = $(s); if (!g) return;
    gsap.from(g.children, { y: 44, opacity: 0, duration: 1, stagger: .08, ease: 'expo.out', scrollTrigger: { trigger: g, start: 'top 85%', once: true } });
  });
  $$('.projeto').forEach(function (p) {
    gsap.from($('.tela--pc', p), { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: p, start: 'top 82%', once: true } });
    gsap.from($('.tela--cel', p), { y: 90, opacity: 0, duration: 1.3, delay: .15, ease: 'expo.out', scrollTrigger: { trigger: p, start: 'top 82%', once: true } });
  });

  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { encaixa(); ScrollTrigger.refresh(); });
  addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
