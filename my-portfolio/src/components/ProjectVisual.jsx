// Abstract cover for a project. These are illustrations, not screenshots:
// no product UI is depicted, only a motif that hints at the domain.

const MOTIFS = {
  // Shield with a check mark: risk checks for suspicious messages.
  shield: (
    <>
      <path d="M100 34 L150 52 V96 C150 128 128 150 100 162 C72 150 50 128 50 96 V52 Z" />
      <path d="M78 98 L94 114 L124 82" />
    </>
  ),
  // A route with three stops: trip planning.
  route: (
    <>
      <path d="M44 146 C70 146 66 104 96 104 C126 104 122 62 156 62" strokeDasharray="6 7" />
      <circle cx="44" cy="146" r="8" />
      <circle cx="96" cy="104" r="8" />
      <path d="M156 40 C143 40 136 50 136 60 C136 74 156 88 156 88 C156 88 176 74 176 60 C176 50 169 40 156 40 Z" />
      <circle cx="156" cy="60" r="6" />
    </>
  ),
  // A seat ticket with a QR block: workshop registration and check-in.
  ticket: (
    <>
      <path d="M40 62 H160 V84 A14 14 0 0 0 160 112 V134 H40 V112 A14 14 0 0 0 40 84 Z" />
      <path d="M112 66 V130" strokeDasharray="4 6" />
      <rect x="58" y="80" width="14" height="14" />
      <rect x="80" y="80" width="14" height="14" />
      <rect x="58" y="102" width="14" height="14" />
      <rect x="80" y="102" width="6" height="6" />
      <path d="M126 86 H146 M126 98 H142 M126 110 H146" />
    </>
  ),
};

/** Real screenshot cover, framed like a window. Decorative where used (the card has its own title). */
const ScreenshotCover = ({ image, label, className }) => (
  <div
    aria-hidden="true"
    className={`relative flex flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-[var(--shadow)] ocean:ring-1 ocean:ring-accent/25 ${className}`}
  >
    <div className="flex h-8 shrink-0 items-center gap-1.5 border-b border-line bg-surface-2 px-3">
      <span className="h-2 w-2 rounded-full bg-line-strong" />
      <span className="h-2 w-2 rounded-full bg-line-strong" />
      <span className="h-2 w-2 rounded-full bg-line-strong" />
      <span className="ml-3 truncate font-mono text-[0.65rem] tracking-[0.12em] text-ink-soft">{label}</span>
    </div>
    <img
      src={image.src}
      alt=""
      loading="lazy"
      decoding="async"
      className="min-h-0 w-full flex-1 object-cover object-left-top"
    />
  </div>
);

/** Illustrative photo cover: no window frame, so it never reads as a product screenshot. */
const PhotoCover = ({ image, label, className }) => (
  <div
    aria-hidden="true"
    className={`relative overflow-hidden rounded-xl border border-line bg-surface shadow-[var(--shadow)] ocean:ring-1 ocean:ring-accent/25 ${className}`}
  >
    <img src={image.src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
    <div className="absolute inset-0 hidden bg-[linear-gradient(180deg,transparent_45%,rgb(7_27_51/0.55))] ocean:block" />
    <span className="absolute left-4 top-3 rounded bg-surface/85 px-2 py-1 font-mono text-[0.65rem] tracking-[0.12em] text-ink-soft backdrop-blur-sm">
      {label}
    </span>
  </div>
);

const ProjectVisual = ({ project, index, className = '' }) =>
  project.images?.[0]?.kind === 'photo' ? (
    <PhotoCover
      image={project.images[0]}
      label={`${String(index).padStart(2, '0')} / ${project.title.toUpperCase()}`}
      className={className}
    />
  ) : project.images?.length ? (
    <ScreenshotCover
      image={project.images[0]}
      label={`${String(index).padStart(2, '0')} / ${project.title.toUpperCase()}`}
      className={className}
    />
  ) : (
  <div
    aria-hidden="true"
    className={`relative isolate overflow-hidden rounded-xl border border-line bg-surface ${className}`}
  >
    {/* Background: fine grid (Editorial) or deep water with a cel-shaded swell (Ocean) */}
    <div className="absolute inset-0 bg-[linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] bg-[size:28px_28px] opacity-50 ocean:opacity-20" />
    <div className="absolute inset-0 hidden ocean:block bg-[radial-gradient(90%_70%_at_80%_0%,rgb(57_189_245/0.28),transparent_60%),linear-gradient(180deg,var(--surface-2),var(--surface))] -z-10" />
    <svg className="absolute inset-x-0 bottom-0 hidden h-1/3 w-full ocean:block" viewBox="0 0 400 100" preserveAspectRatio="none">
      <path d="M0 40 Q50 20 100 40 T200 40 T300 40 T400 40 V100 H0 Z" fill="var(--accent)" opacity="0.18" />
      <path d="M0 62 Q60 46 120 62 T240 62 T360 62 T480 62 V100 H0 Z" fill="var(--accent)" opacity="0.22" />
    </svg>

    <span className="absolute left-5 top-4 font-mono text-[0.7rem] tracking-[0.14em] text-ink-soft">
      {String(index).padStart(2, '0')} / {project.title.toUpperCase()}
    </span>

    <svg
      viewBox="0 0 200 200"
      className="absolute inset-0 m-auto h-[56%] w-auto max-w-[80%]"
      fill="none"
      stroke="var(--accent)"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {MOTIFS[project.motif]}
    </svg>
  </div>
);

export default ProjectVisual;
