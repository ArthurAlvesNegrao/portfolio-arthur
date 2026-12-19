import type { Partner, SectionCopy } from '@/types/content';
import { assetPath } from '@/utils/asset-path';
import { Container } from '@/components/shared/section';
import { Reveal } from '@/components/animations/reveal';

function PartnerMark({ partner }: { partner: Partner }) {
  const content = partner.logo.isPlaceholder ? (
    // Until the official logo file lands, the name is set as a wordmark.
    <span className="text-fg-secondary group-hover:text-fg text-lg font-semibold tracking-tight whitespace-nowrap transition-colors md:text-xl">
      {partner.name}
    </span>
  ) : (
    // eslint-disable-next-line @next/next/no-img-element -- static SVG logos, no optimization needed
    <img
      src={assetPath(partner.logo.src)}
      alt={partner.logo.alt}
      className="h-8 w-auto opacity-70 grayscale transition-opacity group-hover:opacity-100"
      loading="lazy"
    />
  );
  return partner.url ? (
    <a
      href={partner.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block px-8 py-2"
      aria-label={`${partner.name} (opens in a new tab)`}
    >
      {content}
    </a>
  ) : (
    <span className="group block px-8 py-2">{content}</span>
  );
}

/**
 * Infinite partner carousel (spec Chapter 5, United Solutions reference).
 * CSS marquee: pauses on hover/focus, stops entirely under reduced motion.
 * The visible track is duplicated for a seamless loop; the copy is
 * aria-hidden and removed from tab order, so assistive tech reads the
 * list exactly once (review §16.6).
 */
export function Partners({
  heading,
  partners,
}: {
  heading: SectionCopy;
  partners: readonly Partner[];
}) {
  return (
    <section
      aria-labelledby="partners-title"
      className="border-border/60 relative border-y py-16 md:py-20"
    >
      <Container>
        <Reveal>
          <p className="text-fg-muted text-center font-mono text-xs tracking-[0.2em] uppercase">
            {heading.eyebrow}
          </p>
          <h2
            id="partners-title"
            className="text-fg mt-3 text-center text-2xl font-semibold tracking-tight"
          >
            {heading.title}
          </h2>
        </Reveal>
      </Container>
      <div className="marquee-group relative mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="animate-marquee flex w-max items-center">
          <ul className="flex items-center">
            {partners.map((partner) => (
              <li key={partner.id}>
                <PartnerMark partner={partner} />
              </li>
            ))}
          </ul>
          <ul className="flex items-center" aria-hidden="true" inert>
            {partners.map((partner) => (
              <li key={`${partner.id}-copy`}>
                <PartnerMark partner={partner} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
