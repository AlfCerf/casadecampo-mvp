/* Movimiento v4 · GSAP 3 + ScrollTrigger + SplitText + Flip (locales).
   Todo se anima con from(): sin JS o con reduced-motion el contenido queda visible. */
(function () {
  var root = document.documentElement, iov = document.getElementById('iov');
  if (!window.gsap || !root.classList.contains('anim')) { if (iov) iov.remove(); return; }
  gsap.registerPlugin(ScrollTrigger, SplitText, Flip);
  MOTION = true;
  var desk = matchMedia('(min-width:961px) and (pointer:fine)').matches;

  /* 1. Intro: logo con clip-path, titular letra por letra, luego texto y botones */
  var h1 = document.querySelector('.hero h1');
  var sH = SplitText.create(h1, { type: 'chars,words', mask: 'chars' }); SPLITS.push(sH);
  var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.from('#iov img', { clipPath: 'inset(100% 0 0 0)', duration: .7 })
    .from('#iov span, #iov small', { y: 14, opacity: 0, stagger: .08, duration: .4 }, '-=.25')
    .to(iov, { clipPath: 'inset(0 0 100% 0)', duration: .6, ease: 'power3.inOut' }, '+=.25')
    .set(iov, { display: 'none' })
    .from('.hero .eyebrow', { y: 16, opacity: 0, duration: .4 }, '-=.35')
    .from(sH.chars, { yPercent: 110, duration: .6, stagger: .018 }, '-=.25')
    .from('.hero-meta p, .hero .ctas .btn, .dn', { y: 22, opacity: 0, stagger: .08, duration: .5 }, '-=.35')
    .from('.nav', { yPercent: -100, duration: .5 }, '<');
  iov.addEventListener('click', function () { tl.progress(1); });
  addEventListener('keydown', function k() { tl.progress(1); removeEventListener('keydown', k); });

  /* 2. Portada: Ken Burns lento + parallax */
  gsap.fromTo('.hero .bg', { scale: 1.12 }, { scale: 1, duration: 14, ease: 'none' });
  gsap.to('#bgw', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero-in', { y: -60, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.hero', start: '30% top', end: 'bottom top', scrub: true } });
  var pano = document.getElementById('panoImg');
  gsap.fromTo(pano, { yPercent: -12 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.pano', start: 'top bottom', end: 'bottom top', scrub: true } });

  /* 3. Títulos por líneas con máscara + separadores que se dibujan */
  document.fonts.ready.then(function () {
    document.querySelectorAll('section:not(.hero) h2').forEach(function (h) {
      var s = SplitText.create(h, { type: 'lines', mask: 'lines' }); SPLITS.push(s);
      gsap.from(s.lines, { yPercent: 105, duration: .9, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 85%' } });
    });
    ScrollTrigger.refresh();
  });
  gsap.utils.toArray('.rule').forEach(function (r) {
    gsap.from(r, { scaleX: 0, duration: 1, ease: 'power2.out', scrollTrigger: { trigger: r, start: 'top 90%' } });
  });
  gsap.utils.toArray('.eyebrow:not(.hero .eyebrow), .intro p, .head p, .loc p, .trust p, .near li').forEach(function (el) {
    gsap.from(el, { y: 20, opacity: 0, duration: .7, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
  });
  gsap.from('.collage .a', { clipPath: 'inset(0 0 100% 0)', duration: 1.2, ease: 'power3.inOut', scrollTrigger: { trigger: '.collage', start: 'top 80%' } });
  gsap.from('.collage .b', { clipPath: 'inset(100% 0 0 0)', duration: 1, delay: .3, ease: 'power3.inOut', scrollTrigger: { trigger: '.collage', start: 'top 80%' } });
  gsap.from('.collage .tag', { scale: 0, rotate: -20, duration: .6, delay: .8, ease: 'back.out(2)', scrollTrigger: { trigger: '.collage', start: 'top 80%' } });
  ScrollTrigger.batch('.stats > div, .perk', { start: 'top 90%', once: true, onEnter: function (b) { gsap.from(b, { y: 30, opacity: 0, stagger: .1, duration: .6 }); } });

  /* 4. Habitaciones: entrada escalonada con clip-path, precio que cuenta */
  gsap.from('.room', { clipPath: 'inset(18% 10% 18% 10%)', opacity: 0, y: 40, duration: 1, stagger: .15, ease: 'power3.out', scrollTrigger: { trigger: '.rooms', start: 'top 80%' } });
  document.querySelectorAll('.cnt').forEach(function (c) {
    var to = +c.dataset.to, dec = +(c.dataset.dec || 0), o = { v: 0 };
    ScrollTrigger.create({ trigger: c, start: 'top 92%', once: true, onEnter: function () {
      gsap.to(o, { v: to, duration: 1.4, ease: 'power2.out', onUpdate: function () { c.textContent = o.v.toFixed(dec); } });
    } });
  });

  /* 5. Día / noche fijado con scrub: la noche entra en círculo y cambia el texto */
  var mm = gsap.matchMedia();
  mm.add('(min-width:0px)', function () {
    var dt = gsap.timeline({ scrollTrigger: { trigger: '#dianoche', start: 'top top', end: '+=130%', scrub: .6, pin: true } });
    dt.to('#dianoche .di', { scale: 1.08, ease: 'none' }, 0)
      .to('#dianoche .ni', { clipPath: 'circle(150% at 70% 40%)', ease: 'power1.in' }, 0)
      .to('#dianoche .t1', { opacity: 0, y: -30, ease: 'none', duration: .2 }, .15)
      .fromTo('#dianoche .t2', { opacity: 0, y: 30 }, { opacity: 1, y: 0, ease: 'none', duration: .25 }, .38);
  });

  /* 6. Espacios: mosaico que entra por bloques */
  ScrollTrigger.batch('.tile', { start: 'top 88%', once: true, onEnter: function (b) {
    gsap.from(b, { clipPath: 'inset(0 0 100% 0)', duration: 1, stagger: .12, ease: 'power3.inOut' });
  } });

  /* 7. Galería: scroll horizontal fijado en escritorio (lista vertical en móvil) */
  mm.add('(min-width:961px)', function () {
    root.classList.add('gal-pin');
    var grid = document.getElementById('grid'), sec = document.getElementById('galeria');
    var dist = function () { return Math.max(0, grid.scrollWidth - sec.clientWidth + 44); };
    var tw = gsap.to(grid, { x: function () { return -dist(); }, ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: function () { return '+=' + dist(); }, scrub: .5, pin: true, invalidateOnRefresh: true } });
    gsap.utils.toArray('#grid figure').forEach(function (f) {
      gsap.from(f.querySelector('img'), { scale: 1.25, ease: 'none', scrollTrigger: { trigger: f, containerAnimation: tw, start: 'left right', end: 'right left', scrub: true } });
    });
    return function () { root.classList.remove('gal-pin'); };
  });
  mm.add('(max-width:960px)', function () {
    ScrollTrigger.batch('#grid figure', { start: 'top 92%', once: true, onEnter: function (b) { gsap.from(b, { y: 30, opacity: 0, stagger: .06, duration: .5 }); } });
  });

  /* 8. Mapa, CTA final y pie */
  gsap.from('.map', { clipPath: 'inset(0 0 0 100%)', duration: 1.1, ease: 'power3.inOut', scrollTrigger: { trigger: '.map', start: 'top 85%' } });
  gsap.fromTo('.cta .bg', { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.cta', start: 'top bottom', end: 'bottom top', scrub: true } });

  /* 9. Botones magnéticos (solo escritorio con mouse) */
  if (desk) document.querySelectorAll('.btn').forEach(function (b) {
    var xt = gsap.quickTo(b, 'x', { duration: .4, ease: 'power3' }), yt = gsap.quickTo(b, 'y', { duration: .4, ease: 'power3' });
    b.addEventListener('mousemove', function (e) { var r = b.getBoundingClientRect(); xt((e.clientX - r.left - r.width / 2) * .25); yt((e.clientY - r.top - r.height / 2) * .35); });
    b.addEventListener('mouseleave', function () { xt(0); yt(0); });
  });

  addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
