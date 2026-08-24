import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef, MouseEvent, useCallback, useState } from "react";

type Variant = "primary" | "gold" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  asChild?: false;
};

/**
 * v1.7 AnointedButton
 * - primary: 深邃藍底 + 金色細邊 + 金色文字（聖殿寶藍）+ 極淡陰影 + shimmer + ripple
 * - outline: 透明底 + 金色細邊 + 金色文字（詩篇頁質感）
 * - gold: 金色柔光填色（僅次要裝飾用）
 * - ghost: 透明底金色文字（連結樣式）
 */
const VARIANTS: Record<Variant, string> = {
  primary: [
    "bg-[oklch(0.24_0.08_285)] text-[oklch(0.92_0.1_82)]",
    "hover:bg-[oklch(0.28_0.09_285)]",
    // 細金邊（ring-inset 不佔空間，避免跳動）
    "ring-1 ring-inset ring-[oklch(0.72_0.145_75)]/55",
    "hover:ring-[oklch(0.78_0.14_78)]/80",
  ].join(" "),
  outline: [
    "bg-[oklch(0.985_0.008_82)]/60 backdrop-blur-sm text-[oklch(0.52_0.115_65)]",
    "hover:bg-[oklch(0.98_0.015_82)]/90",
    "ring-1 ring-inset ring-[oklch(0.72_0.145_75)]/45",
    "hover:ring-[oklch(0.72_0.145_75)]/75",
  ].join(" "),
  // gold: v1.8 改為「深藍空氣感外框 + 金字」的雙生變體：仍與 primary 對比，但不再大面積金色填色
  gold: [
    "bg-[oklch(0.985_0.01_82)]/55 backdrop-blur-sm",
    "text-[oklch(0.5_0.13_70)]",
    "hover:bg-[oklch(0.98_0.02_82)]/90",
    "ring-[1.5px] ring-inset ring-[oklch(0.68_0.15_72)]/70",
    "hover:ring-[oklch(0.7_0.15_72)]/95",
    "hover:text-[oklch(0.44_0.13_70)]",
  ].join(" "),
  ghost: [
    "bg-transparent text-[oklch(0.52_0.115_65)]",
    "hover:bg-[oklch(0.91_0.055_82)]/40",
  ].join(" "),
};

const SIZES: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-[15px]",
  lg: "h-14 px-9 text-lg",
};

type RippleShape = { id: number; x: number; y: number };

const AnointedButton = forwardRef<HTMLButtonElement, Props>(function AnointedButton(
  { className, variant = "primary", size = "md", onClick, children, disabled, ...rest },
  ref
) {
  const [ripples, setRipples] = useState<RippleShape[]>([]);

  const handleClick = useCallback(
    (e: MouseEvent<HTMLButtonElement>) => {
      if (disabled) return;
      const target = e.currentTarget;
      const rect = target.getBoundingClientRect();
      const ripple: RippleShape = {
        id: Date.now() + Math.random(),
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
      setRipples((rs) => [...rs, ripple]);
      setTimeout(() => {
        setRipples((rs) => rs.filter((r) => r.id !== ripple.id));
      }, 760);
      onClick?.(e);
    },
    [onClick, disabled]
  );

  return (
    <button
      ref={ref}
      onClick={handleClick}
      disabled={disabled}
      className={cn(
        "relative inline-flex items-center justify-center gap-2 rounded-full font-serif-tc",
        "transition-all duration-300 ease-out",
        "tracking-[0.08em]",
        // v1.7 淡陰影（不要強烈 drop shadow）
        "shadow-[0_8px_22px_-14px_oklch(0.28_0.09_285/0.45),inset_0_1px_0_oklch(1_0_0/0.12)]",
        "hover:shadow-[0_14px_30px_-14px_oklch(0.28_0.09_285/0.55),inset_0_1px_0_oklch(1_0_0/0.18)]",
        "hover:-translate-y-[1px]",
        "active:translate-y-[0.5px]",
        "disabled:opacity-55 disabled:cursor-not-allowed disabled:hover:shadow-none disabled:hover:translate-y-0",
        variant === "primary" && "btn-shimmer",
        "btn-ripple",
        VARIANTS[variant],
        SIZES[size],
        className
      )}
      {...rest}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {ripples.map((r) => (
        <span
          key={r.id}
          className="ripple-dot"
          style={{ left: r.x, top: r.y, width: 22, height: 22 }}
        />
      ))}
    </button>
  );
});

export default AnointedButton;
