gsap.registerPlugin(ScrollTrigger);

window.RogiApp = window.RogiApp || {};
window.RogiApp.initPipeAnimation = function initPipeAnimation() {
  const section = document.querySelector('#presupuesto');
  if (!section) return;

  const mobileProgress = section.querySelector('.pipe-mobile__progress');
  const media = gsap.matchMedia();

  media.add('(min-width: 992px)', () => {
    gsap.set('#mask-seg-1', { attr: { y: 250, height: 0 } });
    gsap.set('#mask-seg-2', { attr: { width: 0 } });
    gsap.set('#mask-seg-3', { attr: { height: 0 } });
    gsap.set('#mask-seg-4', { attr: { width: 0 } });
    gsap.set('#mask-seg-5', { attr: { width: 0 } });
    gsap.set('.pipe-step', { opacity: 0, y: 16 });

    gsap.to('#mask-seg-1', {
      attr: { y: 150, height: 100 },
      ease: 'none',
      scrollTrigger: {
        trigger: '#presupuesto',
        start: 'top 75%',
        end: 'top 72px',
        scrub: 0.8
      }
    });

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: '#presupuesto',
        start: 'top 72px',
        end: '+=2200',
        pin: true,
        scrub: 1
      }
    });

    timeline
      .to('#mask-seg-2', { attr: { width: 138 }, duration: 0.16, ease: 'none' })
      .to('.pipe-step--1', { opacity: 1, y: 0, duration: 0.10 }, '-=0.05')
      .to('#mask-seg-3', { attr: { height: 100 }, duration: 0.15, ease: 'none' }, '+=0.03')
      .to('.pipe-step--2', { opacity: 1, y: 0, duration: 0.10 }, '-=0.05')
      .to('#mask-seg-4', { attr: { width: 200 }, duration: 0.18, ease: 'none' }, '+=0.03')
      .to('.pipe-step--3', { opacity: 1, y: 0, duration: 0.10 }, '-=0.05')
      .to('#mask-seg-5', { attr: { width: 142 }, duration: 0.16, ease: 'none' }, '+=0.03')
      .to('.pipe-step--4', { opacity: 1, y: 0, duration: 0.10 }, '-=0.05')
      .to({}, { duration: 0.12 });

  });

  media.add('(max-width: 991.98px)', () => {
    gsap.set(mobileProgress, { scaleY: 0 });
    const tween = gsap.to(mobileProgress, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top 68%',
        end: 'bottom 35%',
        scrub: 0.6
      }
    });
    return () => tween.scrollTrigger && tween.scrollTrigger.kill();
  });
};
