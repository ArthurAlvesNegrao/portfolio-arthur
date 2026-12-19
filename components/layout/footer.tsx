import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/brand-icons';
import type { NavItem } from '@/types/content';
import { BrandMark } from './brand-mark';
import { Container } from '@/components/shared/section';

export interface FooterProps {
  name: string;
  initials: string;
  message: string;
  items: readonly NavItem[];
  secondaryLinks: readonly { label: string; href: string }[];
  githubUrl: string;
  linkedinUrl: string;
  version: string;
  lastUpdated: string;
  year: number;
}

/**
 * The footer as the conclusion of the story (spec Chapter 9): a closing
 * message, navigation, social links, copyright, version and last update.
 */
export function Footer({
  name,
  initials,
  message,
  items,
  secondaryLinks,
  githubUrl,
  linkedinUrl,
  version,
  lastUpdated,
  year,
}: FooterProps) {
  return (
    <footer role="contentinfo" className="border-border/70 relative mt-12 border-t">
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <BrandMark initials={initials} />
            <p className="text-fg mt-6 max-w-md text-xl leading-relaxed font-medium text-pretty">
              “{message}”
            </p>
          </div>
          <nav aria-label="Footer">
            <p className="text-fg-muted mb-4 font-mono text-xs tracking-[0.2em] uppercase">
              Navigate
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {items.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.kind === 'anchor' ? `/${item.href}` : item.href}
                    className="text-fg-secondary hover:text-fg text-sm transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              {secondaryLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-fg-secondary hover:text-fg text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-fg-muted mb-4 font-mono text-xs tracking-[0.2em] uppercase">
              Connect
            </p>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group text-fg-secondary hover:text-fg inline-flex items-center gap-2 text-sm transition-colors"
                >
                  <LinkedinIcon className="h-4 w-4" aria-hidden="true" /> LinkedIn
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </li>
              <li>
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group text-fg-secondary hover:text-fg inline-flex items-center gap-2 text-sm transition-colors"
                >
                  <GithubIcon className="h-4 w-4" aria-hidden="true" /> GitHub
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-border/70 text-fg-muted mt-16 flex flex-col gap-3 border-t pt-8 font-mono text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {name}. All rights reserved.
          </p>
          <p>
            v{version} · Last updated {lastUpdated}
          </p>
        </div>
      </Container>
    </footer>
  );
}
