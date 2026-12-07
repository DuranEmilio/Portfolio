import type { Diagram as DiagramData } from "../content";

const CHIP = "rounded-md border border-ink/15 bg-paper font-mono";

/**
 * Architecture drawn with the site's own grid and type instead of a screenshot.
 * `compact` is the small version shown on project cards.
 */
export default function Diagram({
  diagram,
  compact,
}: {
  diagram: DiagramData;
  compact?: boolean;
}) {
  if (diagram.kind === "flow") {
    const last = diagram.steps.length - 1;
    if (compact) {
      return (
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-2.5 text-xs">
          {diagram.steps.map(({ label }, i) => (
            <li key={label} className="flex items-center gap-2">
              <span className={`${CHIP} px-2.5 py-1`}>{label}</span>
              {i < last && <span className="font-mono text-accent">→</span>}
            </li>
          ))}
        </ol>
      );
    }
    return (
      <ol className="grid gap-px overflow-hidden rounded-xl border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
        {diagram.steps.map(({ label, note }, i) => (
          <li key={label} className="bg-paper p-5 md:p-6">
            <span className="font-mono text-xs text-accent">
              0{i + 1}
              {i < last && " →"}
            </span>
            <p className="mt-3 font-mono font-medium">{label}</p>
            <p className="mt-1 text-sm text-pretty text-ink/70">{note}</p>
          </li>
        ))}
      </ol>
    );
  }

  if (compact) {
    return (
      <div className="grid gap-3">
        {diagram.rows.map(({ label, items }) => (
          <div key={label}>
            <p className="mb-1.5 font-mono text-[10px] tracking-widest text-ink/60 uppercase">
              {label}
            </p>
            <ul className="flex flex-wrap gap-1.5 text-xs">
              {items.map((item) => (
                <li key={item} className={`${CHIP} px-2 py-0.5`}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="overflow-hidden rounded-xl border border-ink/10 bg-ink/5">
      {diagram.rows.map(({ label, items }) => (
        <div
          key={label}
          className="grid gap-3 border-ink/10 p-5 not-first:border-t md:grid-cols-[11rem_1fr] md:items-center md:p-6"
        >
          <p className="font-mono text-xs tracking-widest text-ink/60 uppercase">
            {label}
          </p>
          <ul className="flex flex-wrap gap-2 text-sm">
            {items.map((item) => (
              <li key={item} className={`${CHIP} px-3 py-1.5`}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
