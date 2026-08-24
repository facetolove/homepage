import { cn } from "@/lib/utils";
import { ReactNode, useEffect, useRef, useState } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "section";
  /** 進場延遲（秒），用於錯開多張卡片 */
  delay?: number;
};

/**
 * v1.6 漂浮卡片：滾動進入視窗時微幅上浮，並以 letter-spacing 呼吸製造文字呼吸感。
 */
export default function FloatingCard({ children, className, as = "div", delay = 0 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -80px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const Tag = as as "div";

  return (
    <Tag
      ref={ref as never}
      className={cn("floating-card", visible && "is-visible", className)}
      style={{ animationDelay: `${delay}s`, transitionDelay: `${delay}s` }}
    >
      {children}
    </Tag>
  );
}
