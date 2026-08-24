import { useI18n } from "@/contexts/I18nContext";

type Props = {
  size?: number;
  showText?: boolean;
  className?: string;
  /** 無金框浮雕背板，直接秀官方 logo（英雄區用） */
  bare?: boolean;
};

/**
 * ISAAC Apostolic Center brand mark
 * -------------------------------------------------------------
 * 直接使用官方 logo 圖檔（藍色鴿子火焰），確保品牌辨識度。
 * 外圈加上手工金框浮雕底座（雙環金邊 + 內珍珠白），後方雙層呼吸光暈。
 * 讓官方符號成為主角；網頁質感由外框、光暈、留白承擔。
 */
const DOVE_URL = "/manus-storage/isaac-dove-mark_ce52db35.png";

export default function BrandLogo({
  size = 52,
  showText = true,
  className = "",
  bare = false,
}: Props) {
  const { lang } = useI18n();

  return (
    <div className={`flex items-center gap-3.5 ${className}`}>
      {/* Logo 區 */}
      <div
        className="relative shrink-0"
        style={{ width: size, height: size }}
      >
        {/* 外層淡藍光暈（4.5s 呼吸） */}
        <div
          aria-hidden
          className="absolute inset-[-38%] rounded-full animate-logo-breathe pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, oklch(0.82 0.12 250 / 0.55) 0%, oklch(0.78 0.1 250 / 0.22) 40%, transparent 72%)",
            filter: "blur(5px)",
          }}
        />
        {/* 內層金色柔光（7s 錯拍呼吸） */}
        <div
          aria-hidden
          className="absolute inset-[-14%] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, oklch(0.94 0.08 85 / 0.4) 0%, oklch(0.86 0.1 85 / 0.12) 48%, transparent 78%)",
            animation: "logo-breathe 7s ease-in-out infinite",
            animationDelay: "-2s",
          }}
        />

        {bare ? (
          <img
            src={DOVE_URL}
            alt="Isaac Apostolic Center"
            width={size}
            height={size}
            className="relative block"
            style={{
              filter:
                "drop-shadow(0 6px 14px oklch(0.32 0.14 275 / 0.35)) drop-shadow(0 0 1px oklch(0.72 0.14 75 / 0.5))",
            }}
          />
        ) : (
          <div
            className="relative rounded-full flex items-center justify-center"
            style={{
              width: size,
              height: size,
              // 金框浮雕背板
              background:
                "radial-gradient(circle at 30% 28%, oklch(0.99 0.01 85) 0%, oklch(0.96 0.03 85) 55%, oklch(0.9 0.07 82) 100%)",
              boxShadow: [
                // 外金框
                "0 0 0 1px oklch(0.72 0.145 75 / 0.75)",
                // 中珠白間隙
                "0 0 0 3px oklch(0.985 0.012 85)",
                // 內金框
                "0 0 0 4px oklch(0.62 0.145 68 / 0.6)",
                // 柔光
                "inset 0 1.5px 0 oklch(1 0 0 / 0.85)",
                "inset 0 -2px 3px oklch(0.72 0.14 75 / 0.35)",
                // 外投影
                "0 4px 10px -3px oklch(0.3 0.09 285 / 0.35)",
              ].join(", "),
            }}
          >
            <img
              src={DOVE_URL}
              alt="Isaac Apostolic Center"
              className="relative block"
              style={{
                width: size * 0.7,
                height: size * 0.7,
                filter:
                  "drop-shadow(0 1px 1.5px oklch(0.18 0.12 280 / 0.55))",
                objectFit: "contain",
              }}
            />
          </div>
        )}
      </div>

      {showText && (
        <div className="flex flex-col leading-tight select-none">
          <span
            className="font-serif-tc text-[15px] font-semibold"
            style={{
              color: "oklch(0.26 0.08 285)",
              letterSpacing: "0.06em",
            }}
          >
            {lang === "zh" ? "雲彩般見證" : "A Great Cloud of Witnesses"}
          </span>
          <span
            className="font-display text-[10px] italic mt-0.5"
            style={{
              color: "oklch(0.52 0.11 65)",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
            }}
          >
            Isaac Apostolic Center
          </span>
        </div>
      )}
    </div>
  );
}
