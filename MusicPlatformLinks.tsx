import { FaApple, FaSpotify, FaYoutube } from "react-icons/fa";

type Language = "zh" | "en";

export type MusicPlatformLink = {
  platform: "youtube" | "spotify" | "apple";
  url: string;
};

const platformMeta = {
  youtube: { label: "YouTube", Icon: FaYoutube },
  spotify: { label: "Spotify", Icon: FaSpotify },
  apple: { label: "Apple Music", Icon: FaApple },
} as const;

export function MusicPlatformLinks({
  links,
  trackTitle,
  lang,
  compact = false,
}: {
  links: MusicPlatformLink[];
  trackTitle: string;
  lang: Language;
  compact?: boolean;
}) {
  return (
    <div className={`music-platform-links ${compact ? "music-platform-links-compact" : ""}`} aria-label={lang === "zh" ? `${trackTitle} 聆聽平台` : `Listen to ${trackTitle}`}>
      {links.map(({ platform, url }) => {
        const { label, Icon } = platformMeta[platform];
        const accessibleLabel = lang === "zh" ? `在 ${label} 開啟《${trackTitle}》` : `Open ${trackTitle} on ${label}`;
        return (
          <a key={platform} href={url} target="_blank" rel="noreferrer" className="music-platform-link" aria-label={accessibleLabel} title={accessibleLabel}>
            <Icon aria-hidden="true" />
            <span className="music-platform-label">{label}</span>
          </a>
        );
      })}
    </div>
  );
}
