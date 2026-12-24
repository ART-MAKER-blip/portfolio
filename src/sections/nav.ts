import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type Lenis from 'lenis';
import type { ParticleSystem } from '../particles/ParticleSystem';
import type { buildTimeline } from '../scroll/timeline';

/**
 * Menu links jump straight to a stage: the text fades out, the page moves there at once and
 * the particles morph directly into that stage's shape, skipping everything in between.
 */
export function setupNav(system: ParticleSystem, { st, scrollFor }: ReturnType<typeof buildTimeline>, lenis: Lenis | null, reduced: boolean) {
  const stage = document.querySelector<HTMLElement>('.stage')!;

  const jump = (label: string) => {
    const y = scrollFor(label);
    if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
    else window.scrollTo(0, y);
    ScrollTrigger.update();
    st.getTween()?.progress(1); // finish the scrub now, so no panels flash past
    system.jumpTo(Math.round(system.state.progress));
    const panel = document.querySelector<HTMLElement>(`[data-panel="${label}"]`)!;
    panel.tabIndex = -1;
    panel.focus({ preventScroll: true });
  };

  document.querySelectorAll<HTMLAnchorElement>('[data-jump]').forEach((a) =>
    a.addEventListener('click', (e) => {
      e.preventDefault();
      if (document.body.classList.contains('is-loading')) return;
      gsap.killTweensOf(stage);
      gsap
        .timeline()
        .to(stage, { opacity: 0, duration: reduced ? 0 : 0.25 })
        .add(() => jump(a.dataset.jump!))
        .to(stage, { opacity: 1, duration: reduced ? 0 : 0.6 }, reduced ? '>' : '+=0.45');
    }),
  );
}
