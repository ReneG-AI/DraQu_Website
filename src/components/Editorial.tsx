import type { ReactNode } from "react";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { DISCORD, NEWS, STEAM, RUNEDUEL_PVE_TARGET, formatRuneDuelTarget } from "@/lib/site";

export function Pill({ children, tone = "plan" }: { children: ReactNode; tone?: "live" | "active" | "plan" }) {
  return <span className={`state-pill state-${tone}`}><i aria-hidden="true" />{children}</span>;
}
export function Jump({ to, children, primary = false }: { to: string; children: ReactNode; primary?: boolean }) {
  const className = `editorial-button${primary ? " primary" : ""}`;
  if (to.startsWith("https:")) return <a className={className} href={to} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={16} aria-hidden="true" /></a>;
  return <Link className={className} to={to}>{children}<span aria-hidden="true">›</span></Link>;
}
export function RuneLaunch() {
  const { t, i18n } = useTranslation();
  return <div className="launch-date">
    <CalendarDays size={21} aria-hidden="true" />
    <div><p>{t("runeDateLabel")}</p><time dateTime={RUNEDUEL_PVE_TARGET}>{formatRuneDuelTarget(i18n.resolvedLanguage)}</time><p>{t("runeDateCaveat")}</p></div>
  </div>;
}
export function Follow({ steam = false }: { steam?: boolean }) {
  const { t } = useTranslation();
  return <section className="frame editorial-follow">
    <div><p className="eyebrow">ALT F4 GAMES</p><h2>{t("followTitle")}</h2><p>{t("followDesc")}</p></div>
    <div className="button-row"><Jump to={steam ? STEAM : NEWS} primary>{t(steam ? "heroSteamCta" : "newsLink")}</Jump><Jump to={DISCORD}>Discord</Jump></div>
  </section>;
}
export function FeatureGrid({ entries }: { entries: [string, string, ReactNode][] }) {
  return <div className="feature-grid">{entries.map(([title, body, icon]) => <article className="feature-card" key={title}>
    <div className="feature-icon" aria-hidden="true">{icon}</div><h3>{title}</h3><p>{body}</p>
  </article>)}</div>;
}
