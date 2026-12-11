import type { Sponsor } from '../../../shared/types'

export function SponsorBanner({ sponsor }: { sponsor: Sponsor }) {
  const cta = URL.canParse(sponsor.targetUrl) ? new URL(sponsor.targetUrl) : null
  if (cta?.protocol !== 'https:') return null
  return (
    <aside aria-label="Sponsored Content" className="sponsor">
      <div>
        <p className="sponsor-label">Sponsored · Demo placement</p>
        <h2>{sponsor.businessName}</h2>
        <p>{sponsor.headline}</p>
      </div>
      <a href={cta.href} target="_blank" rel="noopener noreferrer">
        {sponsor.ctaText}<span className="sr-only">: {sponsor.businessName} (opens in a new tab)</span>
      </a>
    </aside>
  )
}
