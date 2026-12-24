import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ParticleSystem } from '../particles/ParticleSystem';

gsap.registerPlugin(ScrollTrigger);

/** Shape order — must match the array passed to ParticleSystem.setShapes(). */
export const SHAPE = { portrait: 0, project: 1, globe: 2, map: 3, cdo: 4, ribbons: 5, network: 6, cap: 7, frame: 8 } as const;

/** How many viewport heights of scrolling one timeline unit takes. */
const SCREENS_PER_UNIT = 0.7; // half the scrolling per stage (the particles keep their own slow pace)

/**
 * One pinned master ScrollTrigger. The stage (100vh) is pinned while a
 * scrubbed timeline drives `system.state.progress` (the particle morph) and
 * every panel's in/out animation.
 */
export function buildTimeline(system: ParticleSystem, reduced: boolean) {
  const stage = document.querySelector<HTMLElement>('.stage')!;
  const bar = document.querySelector<HTMLElement>('.scroll-progress-bar')!;
  const $ = (s: string) => document.querySelector<HTMLElement>(s)!;

  const dy = reduced ? 0 : 36;

  const tl = gsap.timeline({ defaults: { ease: 'none' } });

  const morph = (to: number, at: number, duration = 1) =>
    tl.to(system.state, { progress: to, duration, ease: 'none' }, at);
  const show = (el: HTMLElement, at: number, duration = 0.35) =>
    tl.fromTo(el, { autoAlpha: 0, y: dy }, { autoAlpha: 1, y: 0, duration, ease: 'power2.out' }, at);
  const hide = (el: HTMLElement, at: number, duration = 0.3) =>
    tl.to(el, { autoAlpha: 0, y: -dy, duration, ease: 'power2.in' }, at);

  // 1. Hero → projects
  tl.to(system.state, { parallaxWeight: 0, duration: 0.6 }, 0.3);
  // the name disintegrates like the portrait: each letter scatters upward, spins, blurs and fades
  hide($('.hero-title'), 0.3);
  hide($('.hero-hint'), 0.2, 0.2);
  tl.to(
    '.hero-intro .char',
    {
      x: () => (reduced ? 0 : gsap.utils.random(-180, 180)),
      y: () => (reduced ? 0 : gsap.utils.random(-260, -40)),
      rotation: () => (reduced ? 0 : gsap.utils.random(-70, 70)),
      opacity: 0,
      filter: reduced ? 'blur(0px)' : 'blur(9px)',
      duration: 0.5,
      ease: 'power2.in',
      stagger: { each: 0.014, from: 'random' },
    },
    0.25,
  );
  tl.set($('.hero'), { autoAlpha: 0 }, 1.0);
  morph(SHAPE.project, 0.6);

  // 2. Featured projects: a particle frame stays put while the slides change inside it
  show($('.project'), 1.25);
  tl.addLabel('project', 1.9);
  const slides = gsap.utils.toArray<HTMLElement>('.project-inner');
  const SLIDE = 1.2; // timeline units per extra slide
  slides.slice(1).forEach((slide, i) => {
    const at = 2.3 + i * SLIDE;
    hide(slides[i], at, 0.25);
    show(slide, at + 0.25, 0.3);
    tl.addLabel(`project${i + 2}`, at + 0.85);
  });
  const slidesEnd = 2.65 + (slides.length - 1) * SLIDE;
  hide($('.project'), slidesEnd);

  /** One stage after the slides: morph in, show its panel, hold, hide. Returns when the next one starts. */
  const stop = (name: string, shape: number, at: number, t: { morph: number; show: number; label: number; hide: number }) => {
    const panel = $(`.${name}`);
    morph(shape, at, t.morph);
    show(panel, at + t.show);
    tl.addLabel(name, at + t.label);
    hide(panel, at + t.hide);
    return at + t.hide + 0.15;
  };
  const QUICK = { morph: 0.8, show: 0.5, label: 0.9, hide: 1.1 }; // the trip from globe to city
  const READ = { morph: 1, show: 0.6, label: 1.2, hide: 1.85 }; // stages with text to read

  let at = slidesEnd + 0.15;
  at = stop('globe', SHAPE.globe, at, QUICK);
  at = stop('location', SHAPE.map, at, QUICK);
  at = stop('cdo', SHAPE.cdo, at, QUICK); // every particle flies outward from Cagayan de Oro and a pin drops on it
  at = stop('approach', SHAPE.ribbons, at, READ);
  at = stop('skills', SHAPE.network, at, READ);
  at = stop('education', SHAPE.cap, at, READ);

  // Contact
  morph(SHAPE.frame, at, 1.1);
  show($('.contact'), at + 0.7, 0.4);
  tl.addLabel('contact', at + 1.35);
  tl.to({}, { duration: 0.3 }, at + 1.35); // hold at the end

  tl.addLabel('hero', 0);

  const st = ScrollTrigger.create({
    trigger: stage,
    start: 'top top',
    end: () => `+=${window.innerHeight * tl.duration() * SCREENS_PER_UNIT}`,
    pin: true,
    scrub: reduced ? true : 0.6, // text and panels follow the scroll closely
    animation: tl,
    invalidateOnRefresh: true,
    onUpdate: (self) => {
      bar.style.transform = `scaleY(${self.progress.toFixed(4)})`;
    },
  });

  /** Scroll position (px) of a timeline label. */
  const scrollFor = (label: string) => st.start + (st.end - st.start) * (tl.labels[label] / tl.duration());

  return { tl, st, scrollFor };
}
