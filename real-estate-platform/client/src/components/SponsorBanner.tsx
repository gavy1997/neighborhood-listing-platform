import type { Sponsor } from '../../shared/types';

interface SponsorBannerProps {
  sponsor: Sponsor;
}

export function SponsorBanner({ sponsor }: SponsorBannerProps) {
  return (
    <aside aria-label={`Sponsored by ${sponsor.businessName}`}>
      <div>
        <p>Sponsored</p>
        <img src={sponsor.logoUrl} alt={sponsor.logoAlt} />
        <div>
          <p>{sponsor.businessName}</p>
          <p>{sponsor.headline}</p>
        </div>
      </div>
      <a
        href={sponsor.targetUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${sponsor.ctaText} from ${sponsor.businessName}`}
      >
        {sponsor.ctaText}
      </a>
    </aside>
  );
}