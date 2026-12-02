import type { Sponsor } from '../../../shared/types';

interface SponsorBannerProps {
  sponsor: Sponsor;
}

export function SponsorBanner({ sponsor }: SponsorBannerProps) {
  return (
    <aside
      aria-label="Sponsored"
      className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-slate-900 shadow-sm"
    >
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <img
            src={sponsor.logoUrl}
            alt={sponsor.logoAlt}
            className="h-12 w-12 rounded-lg border border-amber-200 object-cover"
          />
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-900">
              Sponsored · {sponsor.businessName}
            </p>
            <p className="mt-0.5 text-base font-semibold text-slate-900">
              {sponsor.headline}
            </p>
          </div>
        </div>

        <a
          href={sponsor.targetUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          {sponsor.ctaText}
        </a>
      </div>
    </aside>
  );
}