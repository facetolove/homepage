import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/contexts/ThemeContext";

const IDLE_MS = 60_000;
const METEOR_MS = 3_000;

export function NightMeteorEasterEgg() {
  const { theme } = useTheme();
  const [isVisible, setVisible] = useState(false);
  const idleTimer = useRef<number | undefined>(undefined);
  const hideTimer = useRef<number | undefined>(undefined);
  const welcomeTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const clearTimers = () => {
      if (idleTimer.current) window.clearTimeout(idleTimer.current);
      if (hideTimer.current) window.clearTimeout(hideTimer.current);
      if (welcomeTimer.current) window.clearTimeout(welcomeTimer.current);
    };
    clearTimers();
    setVisible(false);
    if (theme !== "night" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return clearTimers;

    const showMeteor = () => {
      setVisible(true);
      hideTimer.current = window.setTimeout(() => {
        setVisible(false);
        scheduleMeteor();
      }, METEOR_MS);
    };
    const scheduleMeteor = () => {
      if (idleTimer.current) window.clearTimeout(idleTimer.current);
      idleTimer.current = window.setTimeout(showMeteor, IDLE_MS);
    };
    const resumeIdleClock = () => {
      setVisible(false);
      if (hideTimer.current) window.clearTimeout(hideTimer.current);
      scheduleMeteor();
    };
    const events: (keyof WindowEventMap)[] = ["pointerdown", "keydown", "scroll", "touchstart"];
    events.forEach((event) => window.addEventListener(event, resumeIdleClock, { passive: true }));
    const hasSeenWelcome = sessionStorage.getItem("face-to-love-night-meteor-welcome") === "seen";
    if (hasSeenWelcome) {
      scheduleMeteor();
    } else {
      sessionStorage.setItem("face-to-love-night-meteor-welcome", "seen");
      welcomeTimer.current = window.setTimeout(showMeteor, 700);
    }
    return () => {
      clearTimers();
      events.forEach((event) => window.removeEventListener(event, resumeIdleClock));
    };
  }, [theme]);

  return isVisible ? <div className="night-meteor" aria-hidden="true">
    <div className="night-meteor__haze" />
    <span className="meteor-trail meteor-trail--near" />
    <span className="meteor-trail meteor-trail--mid" />
    <span className="meteor-trail meteor-trail--far" />
    <span className="meteor-trail meteor-trail--quiet" />
    <div className="night-meteor__afterglow" />
  </div> : null;
}
