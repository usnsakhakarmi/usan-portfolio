import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  getExperience,
  getHeroStats,
  getProfile,
  getSocials,
  type HomeSection,
} from "@/lib/content";
import { Container } from "@/components/ui/container";
import { ProfileCodeCard } from "@/components/content/profile-code-card";
import { NowCard } from "@/components/content/now-card";
import { cn, delay } from "@/lib/utils";

const primaryButton =
  "group inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-fg shadow-[0_0_0_0_transparent] transition-[box-shadow,translate] duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-8px_var(--accent)]";
const outlineButton =
  "group inline-flex min-h-12 items-center gap-1.5 rounded-full border border-border px-5 text-sm font-semibold transition-[border-color,translate] duration-300 hover:-translate-y-0.5 hover:border-fg";

/** Pill styles cycle through the roles: filled accent, neutral, pink outline. */
const rolePill = [
  "bg-accent text-accent-fg border-accent",
  "bg-surface-2 text-fg border-surface-2",
  "bg-transparent text-fg border-pink",
];

export function HeroSection({ title }: Omit<HomeSection, "id">) {
  const profile = getProfile();
  const socials = getSocials();
  const firstName = profile.name.split(" ")[0] ?? profile.name;
  const restOfName = profile.name.slice(firstName.length);
  const currentJob = getExperience().find((job) => job.end === null);

  const facts = [
    profile.location && { label: "Location", value: profile.location },
    { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    profile.availability && { label: "Status", value: profile.availability.status, dot: true },
  ].filter(Boolean) as { label: string; value: string; href?: string; dot?: boolean }[];

  return (
    <section id="profile" aria-label={title} className="overflow-x-clip">
      <Container className="grid gap-16 pt-16 pb-8 md:pt-24 md:pb-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="load-in font-mono text-sm text-accent" style={delay(0)}>
            {"// hello world, I'm"}
          </p>
          <h1 className="mt-6 font-display text-hero font-bold">
            <span className="mask-line">
              <span className="mask-inner" style={delay(120)}>
                {firstName}
              </span>
            </span>
            {restOfName && (
              // Surname in outline on its own line, sized to fit the column.
              <span
                style={delay(520)}
                className="wipe-in mt-2 block text-[clamp(2.5rem,0.25rem+11vw,6.5rem)] leading-none font-semibold tracking-[-0.005em] text-bg [-webkit-text-stroke:3px_var(--accent)] [paint-order:stroke_fill] lg:text-[clamp(3.25rem,0.25rem+4.2vw,4.75rem)]"
              >
                {restOfName.trim()}
              </span>
            )}
          </h1>

          {profile.roles.length > 0 && (
            <ul aria-label="Roles" className="mt-10 flex flex-wrap gap-2">
              {profile.roles.map((role, i) => (
                <li
                  key={role}
                  style={delay(760 + 80 * i)}
                  className={cn(
                    "load-in rounded-full border px-3.5 py-1.5 text-sm font-medium",
                    rolePill[i % rolePill.length],
                  )}
                >
                  {role}
                </li>
              ))}
            </ul>
          )}

          {profile.intro && (
            <p
              className="load-in mt-8 max-w-xl text-lg leading-relaxed text-muted"
              style={delay(980)}
            >
              {profile.intro}
            </p>
          )}

          <dl className="load-in mt-10 grid max-w-xl gap-6 sm:grid-cols-3" style={delay(1080)}>
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="font-mono text-[0.6875rem] tracking-widest text-muted uppercase">
                  {fact.label}
                </dt>
                <dd className="mt-1.5 flex items-center gap-2 text-sm font-medium break-all">
                  {fact.dot && (
                    <span
                      aria-hidden="true"
                      className="pulse-ring relative size-1.5 shrink-0 rounded-full bg-accent text-accent"
                    />
                  )}
                  {fact.href ? (
                    <a href={fact.href} className="transition-colors hover:text-accent">
                      {fact.value}
                    </a>
                  ) : (
                    fact.value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <div className="load-in mt-10 flex flex-wrap items-center gap-3" style={delay(1180)}>
            <a href="#contact" className={primaryButton}>
              Get in touch
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            {profile.resume && (
              <a href={profile.resume} download className={outlineButton}>
                Resume
                <ArrowDown aria-hidden="true" className="size-4" />
              </a>
            )}
            {socials.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={outlineButton}
              >
                {social.label}
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ))}
          </div>
        </div>

        <div className="relative lg:col-span-5 lg:pt-10">
          {/* Soft violet/pink glow behind the portrait. */}
          <div
            aria-hidden="true"
            className="glow-breathe pointer-events-none absolute -inset-x-16 -top-24 bottom-0 bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--pink)_45%,transparent),color-mix(in_oklch,var(--accent)_14%,transparent)_55%,transparent)] blur-2xl"
          />

          <div
            className="card-in relative mx-auto max-w-sm lg:mr-4 lg:max-w-[26rem]"
            style={delay(200)}
          >
            {/* Depth: an offset outline card and a dot pattern behind the photo. */}
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-4 translate-y-4 rotate-3 rounded-[2rem] border border-accent/40"
            />
            <div
              aria-hidden="true"
              className="dot-grid absolute -right-6 -bottom-6 size-32 rounded-2xl opacity-60"
            />

            <div className="photo-ring group/photo relative -rotate-2 rounded-[2rem] p-[2px] shadow-[0_40px_80px_-40px_var(--accent)] transition-[rotate] duration-500 hover:rotate-0">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(2rem-2px)] bg-surface">
                <Image
                  src="/profile/usan.jpg"
                  alt={`Portrait of ${profile.name}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 384px"
                  className="object-cover object-[50%_25%] transition-[scale] duration-700 group-hover/photo:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(to_top,color-mix(in_oklch,var(--bg)_75%,transparent)_0%,transparent_35%),linear-gradient(140deg,color-mix(in_oklch,var(--accent)_20%,transparent),transparent_45%)]"
                />
              </div>
            </div>

            {currentJob && (
              <div className="card-in absolute top-8 -right-3 z-10 sm:-right-6" style={delay(760)}>
                <p className="float-soft rounded-2xl border border-border bg-surface/75 px-4 py-2.5 shadow-xl shadow-black/40 backdrop-blur-md">
                  <span className="block font-mono text-[0.625rem] tracking-widest text-muted uppercase">
                    Currently at
                  </span>
                  <span className="block text-sm font-semibold">{currentJob.company}</span>
                </p>
              </div>
            )}
            {profile.availability && (
              <div className="card-in absolute bottom-8 -left-3 z-10 sm:-left-6" style={delay(900)}>
                <p className="float-soft flex items-center gap-2.5 rounded-full border border-border bg-surface/75 px-4 py-2.5 text-sm font-semibold shadow-xl shadow-black/40 backdrop-blur-md [animation-delay:1.8s]">
                  <span
                    aria-hidden="true"
                    className="pulse-ring relative size-2 shrink-0 rounded-full bg-accent text-accent"
                  />
                  {profile.availability.status}
                </p>
              </div>
            )}
            {profile.availability?.badge && (
              <div
                aria-hidden="true"
                className="card-in absolute -top-8 -left-5 z-10 sm:-left-8"
                style={delay(1040)}
              >
                <RotatingBadge text={profile.availability.badge} />
              </div>
            )}
          </div>
        </div>

        {/* Bento strip under the hero: the profile as code, and what I am doing now. */}
        <div className="grid gap-5 lg:col-span-12 lg:grid-cols-12 lg:pt-6">
          <div className="lg:col-span-5" data-reveal style={delay(0, "reveal")}>
            <div className="h-full [&>figure]:h-full">
              <ProfileCodeCard profile={profile} />
            </div>
          </div>
          <div className="lg:col-span-7" data-reveal style={delay(140, "reveal")}>
            <NowCard items={profile.now} stats={getHeroStats()} wide />
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Round badge with its text running around the edge; the ring turns slowly. */
function RotatingBadge({ text }: { text: string }) {
  const label = `${text} • ${text} • `.toUpperCase();

  return (
    <div className="relative flex size-20 items-center justify-center rounded-full bg-accent shadow-[0_12px_36px_-10px_var(--accent)] sm:size-24">
      <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 size-full text-accent-fg">
        <defs>
          <path id="badge-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
        </defs>
        <text className="fill-current font-mono text-[10.5px] font-bold tracking-[0.12em]">
          <textPath href="#badge-circle" textLength="275">
            {label}
          </textPath>
        </text>
      </svg>
      <ArrowUpRight className="size-6 text-accent-fg" strokeWidth={2.5} />
    </div>
  );
}
