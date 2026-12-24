import type { ParticleSystem } from '../particles/ParticleSystem';
import { layoutRect } from './contact';
import { featured } from './data';

/** Build one slide per featured project. The slides are stacked; the timeline shows them in turn. */
export function buildProjects() {
  const panel = document.querySelector<HTMLElement>('.project')!;
  panel.innerHTML = `<h2 class="sr-only">Featured projects</h2>` + featured
    .map((p, i) => {
      const img = `<img src="${p.image}" alt="${p.alt}" width="1200" height="630" loading="lazy" />`;
      const attrs = p.link && `href="${p.link.href}" target="_blank" rel="noopener"`;
      return `
      <div class="project-inner">
        ${attrs ? `<a class="project-media" ${attrs}>${img}</a>` : `<div class="project-media">${img}</div>`}
        <div class="project-copy">
          <p class="label">Featured projects · ${i + 1} / ${featured.length}</p>
          <h3 class="project-title">${p.title}</h3>
          <p class="muted project-sub">${p.sub}</p>
          <p class="project-lead">${p.lead}</p>
          <p class="muted project-text">${p.text}</p>
          ${attrs ? `<a class="project-link" ${attrs}>${p.link!.label} ↗</a>` : '<p class="project-private">Private project</p>'}
        </div>
      </div>`;
    })
    .join('');
}

/** Make the particle frame hug the preview image (every slide's image has the same place and size). */
export function setupProject(system: ParticleSystem, frameName: string) {
  const stage = document.querySelector<HTMLElement>('.stage')!;
  const media = document.querySelector<HTMLElement>('.project-media')!;

  const resize = () => {
    const r = layoutRect(media, stage);
    const pad = Math.max(10, window.innerWidth * 0.012);
    system.fitFrameToRect(frameName, { x: r.x - pad, y: r.y - pad, width: r.width + pad * 2, height: r.height + pad * 2 });
  };

  return { resize };
}
