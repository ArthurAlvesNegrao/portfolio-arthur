import { ArrowRight, FileDown, FileText } from 'lucide-react';
import type { MediaAsset } from '@/types/content';
import { ButtonLink } from '@/components/ui/button';
import { GithubIcon } from '@/components/ui/brand-icons';
import { assetPath } from '@/utils/asset-path';
import { HeroBackground } from './hero-background';
import { HeroStep } from './hero-intro';
import { HeroPortrait } from './hero-portrait';

export interface HeroProps {
  name: string;
  title: string;
  tagline: string;
  focusAreas: readonly string[];
  copy: {
    greeting: string;
    ctaJourney: string;
    ctaResume: string;
    ctaDownload: string;
    ctaContact: string;
    scrollLabel: string;
  };
  portrait: MediaAsset;
  githubUrl: string;
  /** Resume PDF — the "Download CV" button only renders once it exists. */
  resumeFile?: MediaAsset;
}

/** Full-screen hero (spec Chapter 4 "HOME"). All copy arrives as props. */
export function Hero({
  name,
  title,
  tagline,
  focusAreas,
  copy,
  portrait,
  githubUrl,
  resumeFile,
}: HeroProps) {
  const [first, ...rest] = name.split(' ');
  return (
    <section
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-20"
    >
      <HeroBackground />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-16 px-5 sm:px-6 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          <HeroStep step={0}>
            <p className="text-fg-muted flex items-center gap-3 font-mono text-xs tracking-[0.25em] uppercase">
              <span aria-hidden="true" className="bg-fg/60 h-px w-10" />
              {copy.greeting}
            </p>
          </HeroStep>
          <HeroStep step={1}>
            <h1
              id="hero-title"
              className="text-fg mt-6 text-[clamp(2.9rem,8vw,6rem)] leading-[0.95] font-extrabold tracking-[-0.04em]"
            >
              {first}
              <br />
              <span className="text-fg-secondary">{rest.join(' ')}</span>
            </h1>
          </HeroStep>
          <HeroStep step={2}>
            <p className="text-fg mt-8 text-xl font-semibold tracking-tight md:text-2xl">{title}</p>
            <ul
              className="text-fg-muted mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs tracking-wide md:text-sm"
              aria-label="Focus areas"
            >
              {focusAreas.map((area, index) => (
                <li key={area} className="flex items-center gap-3">
                  {index > 0 ? (
                    <span aria-hidden="true" className="bg-fg-muted h-1 w-1 rounded-full" />
                  ) : null}
                  {area}
                </li>
              ))}
            </ul>
            <p className="text-fg-secondary mt-6 max-w-xl text-base leading-relaxed text-pretty md:text-lg">
              {tagline}
            </p>
          </HeroStep>
          <HeroStep step={3} className="mt-10 flex flex-wrap items-center gap-3">
            <ButtonLink href="#journey" size="lg">
              {copy.ctaJourney}
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              />
            </ButtonLink>
            <ButtonLink href="/resume" variant="secondary" size="lg">
              <FileText aria-hidden="true" className="h-4 w-4" />
              {copy.ctaResume}
            </ButtonLink>
            {resumeFile && !resumeFile.isPlaceholder ? (
              <ButtonLink href={assetPath(resumeFile.src)} variant="ghost" size="lg" download>
                <FileDown aria-hidden="true" className="h-4 w-4" />
                {copy.ctaDownload}
              </ButtonLink>
            ) : null}
            <ButtonLink href="#contact" variant="ghost" size="lg">
              {copy.ctaContact}
            </ButtonLink>
            <ButtonLink href={githubUrl} variant="icon" aria-label="GitHub profile">
              <GithubIcon className="h-[18px] w-[18px]" />
            </ButtonLink>
          </HeroStep>
        </div>
        <HeroStep
          step={4}
          className="mx-auto w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[420px]"
        >
          <HeroPortrait image={portrait} />
        </HeroStep>
      </div>
      <HeroStep step={6} className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:block">
        <a
          href="#about"
          className="text-fg-muted hover:text-fg flex flex-col items-center gap-2 font-mono text-[10px] tracking-[0.3em] uppercase transition-colors"
        >
          {copy.scrollLabel}
          <span className="border-fg-muted/60 relative flex h-9 w-5 justify-center rounded-full border">
            <span className="animate-scroll-cue bg-fg mt-1.5 h-1.5 w-1 rounded-full" />
          </span>
          <span className="sr-only">to the About section</span>
        </a>
      </HeroStep>
    </section>
  );
}
