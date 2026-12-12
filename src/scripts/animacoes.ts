// Animações da home (GSAP). Tudo respeita "reduzir movimento" do aparelho.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';

gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin);

const CHARS = '01/_#{}*$';
const MOVE = '(prefers-reduced-motion: no-preference)';

export function iniciarAnimacoes() {
  esconderWhatsAppNoTopo();
  const mm = gsap.matchMedia();

  // 2 · título "renderizando": cada palavra aparece como código e ganha o sublinhado verde
  mm.add(MOVE, () => {
    const palavras = gsap.utils.toArray<HTMLElement>('#hero .hl');
    const barras = palavras.map((p) => p.querySelector('.hl-bar'));
    gsap.set(barras, { scaleX: 0 });
    const tl = gsap.timeline({ delay: 0.45 });
    palavras.forEach((p, i) => {
      const texto = p.firstChild as Text;
      const final = texto.textContent || '';
      const larg = p.getBoundingClientRect().width;
      const alvo = document.createElement('span');
      alvo.textContent = final;
      texto.replaceWith(alvo);
      p.style.width = larg + 'px'; // trava a largura pra linha não pular durante o efeito
      tl.to(alvo, { duration: 0.7, scrambleText: { text: final, chars: CHARS, revealDelay: 0.25, speed: 0.6 }, onComplete: () => { p.style.width = ''; } }, i * 0.32)
        .to(barras[i], { scaleX: 1, duration: 0.45, ease: 'power3.out' }, i * 0.32 + 0.55);
    });
    return () => gsap.set(barras, { clearProps: 'all' });
  });

  // 3 · mockups do topo com vida: mensagem chegando, pin pulando, gráfico subindo, em ciclo
  mm.add(MOVE, () => {
    const hero = document.querySelector('#hero');
    if (!hero) return;
    const q = gsap.utils.selector(hero);
    const curva = q('.mk-curva')[0] as SVGPathElement | undefined;
    const comp = curva ? curva.getTotalLength() : 0;
    const ciclo = gsap.timeline({ delay: 2.2, repeat: -1, repeatDelay: 1.5, defaults: { immediateRender: false } });
    ciclo
      .fromTo(q('.mk-pin'), { y: 0 }, { y: -5, duration: 0.22, yoyo: true, repeat: 3, ease: 'power1.out', transformOrigin: '50% 100%' }, 0)
      .fromTo(q('.mk-barra'), { scaleY: 0.15 }, { scaleY: 1, duration: 0.55, stagger: 0.06, ease: 'power3.out', transformOrigin: '50% 100%' }, 0.4)
      .to(q('.mk-notif'), { autoAlpha: 0, x: -10, duration: 0.3 }, 2.6)
      .fromTo(q('.mk-notif'), { autoAlpha: 0, x: -18 }, { autoAlpha: 1, x: 0, duration: 0.5, ease: 'back.out(1.6)' }, 3.1)
      .fromTo(q('.mk-cta'), { scale: 1 }, { scale: 1.06, duration: 0.25, yoyo: true, repeat: 1, ease: 'power1.inOut' }, 3.15);
    if (curva) ciclo.fromTo(curva, { strokeDasharray: comp, strokeDashoffset: comp }, { strokeDashoffset: 0, duration: 1, ease: 'power2.inOut' }, 0.3);
    return () => { ciclo.kill(); gsap.set(q('.mk-notif, .mk-cta, .mk-pin, .mk-barra, .mk-curva'), { clearProps: 'all' }); };
  });

  // 3 · parallax dos cards acompanhando o mouse (só no computador)
  mm.add(`${MOVE} and (hover: hover) and (min-width: 1024px)`, () => {
    const hero = document.querySelector<HTMLElement>('#hero');
    if (!hero) return;
    const camadas = gsap.utils.toArray<HTMLElement>('#hero .mk-par').map((el) => {
      const prof = Number(el.dataset.prof) || 10;
      return { prof, x: gsap.quickTo(el, 'x', { duration: 0.8, ease: 'power3.out' }), y: gsap.quickTo(el, 'y', { duration: 0.8, ease: 'power3.out' }) };
    });
    const mover = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
      camadas.forEach((c) => { c.x(nx * c.prof * 1.6); c.y(ny * c.prof * 1.2); });
    };
    const sair = () => camadas.forEach((c) => { c.x(0); c.y(0); });
    hero.addEventListener('pointermove', mover);
    hero.addEventListener('pointerleave', sair);
    return () => { hero.removeEventListener('pointermove', mover); hero.removeEventListener('pointerleave', sair); gsap.set('#hero .mk-par', { clearProps: 'transform' }); };
  });

  // 1 · rolagem com história: celular parado, tela trocando (computador com tela alta o bastante)
  mm.add(`${MOVE} and (min-width: 1024px) and (min-height: 680px)`, () => {
    const sec = document.querySelector<HTMLElement>('#historia');
    if (!sec) return;
    sec.classList.add('st-on');
    const passos = gsap.utils.toArray<HTMLElement>('.st-passo', sec);
    const telas = gsap.utils.toArray<HTMLElement>('.st-tela', sec);
    const segs = gsap.utils.toArray<HTMLElement>('.st-seg i', sec);
    const fone = sec.querySelector('.st-fone')!;
    const f = gsap.utils.selector(fone);

    gsap.set(passos, { autoAlpha: 0, y: 30 });
    gsap.set(telas, { autoAlpha: 0, yPercent: 5, scale: 0.97 });
    gsap.set([passos[0], telas[0]], { autoAlpha: 1, y: 0, yPercent: 0, scale: 1 });

    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', scrub: 0.6 },
    });
    tl.from(f('.t0-maps'), { y: 30, autoAlpha: 0, duration: 0.4, ease: 'power2.out' }, 0.1)
      .to(segs[0], { scaleX: 1, duration: 1 }, 0);

    for (let i = 1; i < passos.length; i++) {
      const t = tl.duration();
      tl.to(passos[i - 1], { autoAlpha: 0, y: -30, duration: 0.3 }, t)
        .to(telas[i - 1], { autoAlpha: 0, yPercent: -5, scale: 0.97, duration: 0.4 }, t)
        .to(passos[i], { autoAlpha: 1, y: 0, duration: 0.35 }, t + 0.3)
        .to(telas[i], { autoAlpha: 1, yPercent: 0, scale: 1, duration: 0.4 }, t + 0.2);
      const m = t + 0.55;
      if (i === 1) tl.from(f('.st-tela:nth-child(2) .t1-bloco'), { autoAlpha: 0, y: 12, stagger: 0.08, duration: 0.3 }, m);
      if (i === 2) tl.from(f('.st-msg'), { autoAlpha: 0, y: 14, scale: 0.96, stagger: 0.14, duration: 0.25, transformOrigin: '50% 100%' }, m);
      if (i === 3) {
        tl.from(f('.st-bar'), { scaleY: 0, stagger: 0.05, duration: 0.35, transformOrigin: '50% 100%', ease: 'power2.out' }, m)
          .from(f('.st-num'), { textContent: 0, snap: { textContent: 1 }, duration: 0.6 }, m)
          .from(f('.st-kpi'), { autoAlpha: 0, y: 10, stagger: 0.08, duration: 0.25 }, m + 0.3);
      }
      tl.to(segs[i], { scaleX: 1, duration: 1 }, m);
    }
    ScrollTrigger.refresh();

    return () => {
      sec.classList.remove('st-on');
      gsap.set([...passos, ...telas, ...segs], { clearProps: 'all' });
    };
  });

  // fontes carregadas mudam a altura das seções: recalcula as posições da rolagem
  if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
}

// O botão flutuante do WhatsApp (celular) só aparece depois que o botão verde do topo sai da tela
function esconderWhatsAppNoTopo() {
  const cta = document.getElementById('hero-cta'), wa = document.querySelector('.wa-float');
  if (!cta || !wa || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(([e]) => wa.classList.toggle('wa-off', e.isIntersecting)).observe(cta);
}
