import { CheckCircle2, Compass, Flag } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Follow, Jump, Pill, RuneLaunch } from "@/components/Editorial";

const phases = [
  { id: "nexus-live", tone: "live", status: "stateLive", title: "roadNexusTitle", body: "roadNexusBody", bullets: ["roadNexus1", "roadNexus2"], icon: CheckCircle2, link: "/nexus", label: "nexusLink" },
  { id: "runeduel-pve", tone: "active", status: "stateActive", title: "roadRuneTitle", body: "roadRuneBody", bullets: ["roadRune1", "roadRune2", "roadRune3", "roadRune4"], icon: Compass, link: "/runeduel", label: "runeLink" },
  { id: "future", tone: "plan", status: "statePlan", title: "roadLaterTitle", body: "roadLaterBody", bullets: ["roadLater1", "roadLater2", "roadLater3"], icon: Flag },
] as const;

export default function Roadmap() {
  const { t, i18n } = useTranslation();
  const edition = new Intl.DateTimeFormat(i18n.resolvedLanguage, { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date("2026-12-05"));
  return <main className="editorial theme-road">
    <header className="editorial-mast">
      <div className="frame mast-inner">
        <p className="eyebrow">DRAQU / <time dateTime="2026-12">{edition}</time></p>
        <h1>{t("roadmapPageTitle")}</h1><p className="mast-hook">{t("roadHook")}</p><p className="lede">{t("roadIntro")}</p>
        <div className="road-anchors">{phases.map((p) => <a key={p.id} href={`#${p.id}`}><Pill tone={p.tone}>{t(p.status)}</Pill></a>)}</div>
      </div>
    </header>
    <section className="frame editorial-block road-list" aria-label={t("roadmapPageTitle")}>
      {phases.map((p, index) => <article id={p.id} key={p.id} className={`road-card road-${p.tone}`}>
        <div className="road-marker"><p.icon aria-hidden="true" /><span>0{index + 1}</span></div>
        <div><Pill tone={p.tone}>{t(p.status)}</Pill><h2>{t(p.title)}</h2><p>{t(p.body)}</p>
          {p.id === "runeduel-pve" && <RuneLaunch />}
          <ul>{p.bullets.map((key) => <li key={key}>{t(key)}</li>)}</ul>
          {"link" in p && <Jump to={p.link}>{t(p.label)}</Jump>}
        </div>
      </article>)}
      <p className="road-note">{t("roadNote")}</p>
    </section>
    <Follow />
  </main>;
}
