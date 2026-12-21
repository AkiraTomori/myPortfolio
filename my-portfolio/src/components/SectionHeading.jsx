/**
 * Numbered editorial section heading: "01 —— Eyebrow" over a display title.
 * `action` renders on the right on wide screens (e.g. a "See all" link).
 */
const SectionHeading = ({ id, index, eyebrow, title, description, action, as = 'h2' }) => {
  const Tag = as;
  return (
    <div className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
      <div className="max-w-[46rem]">
        <p className="eyebrow m-0 flex items-center gap-3">
          {index && <span className="text-ink-soft">{index}</span>}
          {index && <span aria-hidden="true" className="h-px w-8 bg-line-strong" />}
          <span>{eyebrow}</span>
        </p>
        <Tag id={id} className="display-md mt-4 mb-0">
          {title}
        </Tag>
        {description && <p className="body-copy mt-4 mb-0 max-w-[62ch]">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
};

export default SectionHeading;
