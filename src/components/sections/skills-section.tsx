import type { CSSProperties } from "react";
import { getSkills, getStrengths, type HomeSection } from "@/lib/content";
import { getTechIcon } from "@/lib/tech-icons";
import { cn, delay } from "@/lib/utils";
import { Section } from "@/components/ui/section";

export function SkillsSection({ index, title, subtitle }: Omit<HomeSection, "id">) {
  const strengths = getStrengths();
  const groups = getSkills();

  return (
    <Section id="skills" index={index} title={title} subtitle={subtitle}>
      {strengths.length > 0 && (
        <ul aria-label="Core strengths" className="grid gap-x-12 gap-y-8 md:grid-cols-2">
          {strengths.map((strength, i) => (
            // The bar grows from zero to its real value once this row is on screen.
            <li key={strength.name} data-reveal="fade" style={delay(90 * i, "reveal")}>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm font-medium">{strength.name}</span>
                <span className="font-mono text-xs text-accent">{strength.level}%</span>
              </div>
              <div
                aria-hidden="true"
                className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface-2"
              >
                <div className="h-full rounded-full" style={{ width: `${strength.level}%` }}>
                  <div className="bar-fill h-full rounded-full bg-accent shadow-[0_0_12px_-2px_var(--accent)]" />
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {groups.length > 0 && (
        <>
          <h3
            data-reveal="fade"
            className="mt-16 font-mono text-[0.625rem] tracking-widest text-accent uppercase"
          >
            Tech stack
          </h3>
          <div className="mt-6 space-y-4" data-reveal="fade">
            {groups.map((group, i) => (
              <TechRow
                key={group.group}
                label={group.group}
                items={group.items}
                reverse={i % 2 === 1}
              />
            ))}
          </div>
        </>
      )}
    </Section>
  );
}

function TechChip({ name }: { name: string }) {
  const icon = getTechIcon(name);

  return (
    <li className="flex shrink-0 items-center gap-2.5 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-[border-color,translate] duration-200 hover:-translate-y-0.5 hover:border-accent/60">
      {icon ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-5 shrink-0"
          fill={icon.color ?? "currentColor"}
        >
          <path d={icon.path} />
        </svg>
      ) : (
        <span
          aria-hidden="true"
          className="flex size-5 shrink-0 items-center justify-center rounded-md border border-border font-mono text-[0.5625rem] text-muted"
        >
          {"</>"}
        </span>
      )}
      {name}
    </li>
  );
}

/**
 * One endlessly scrolling row. The list is rendered twice and the track slides by half its
 * width, so the loop is seamless. With reduced motion the row wraps instead (see globals.css).
 */
function TechRow({ label, items, reverse }: { label: string; items: string[]; reverse: boolean }) {
  return (
    <div className="marquee" style={{ "--count": items.length } as CSSProperties}>
      <div className={cn("marquee-track", reverse && "marquee-reverse")}>
        <ul aria-label={label} className="marquee-group">
          {items.map((item) => (
            <TechChip key={item} name={item} />
          ))}
        </ul>
        <ul aria-hidden="true" className="marquee-group marquee-copy">
          {items.map((item) => (
            <TechChip key={item} name={item} />
          ))}
        </ul>
      </div>
    </div>
  );
}
