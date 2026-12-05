import { useTranslation } from "react-i18next";
import { Compass, Layers3, UsersRound } from "lucide-react";
import tavern from "@/assets/tavern-web.webp";
import draqu from "@/assets/draqu-mark.webp";
import { Follow, Jump, Pill } from "@/components/Editorial";
import { RUNEDUEL_LOGO, STEAM } from "@/lib/site";
import TrailerSection from "@/components/TrailerSection";

export default function Index() {
  const { t } = useTranslation();
  return <main className="editorial">
    <section className="home-mast" style={{ backgroundImage: `linear-gradient(180deg,#0e100e63 0%, #111410b0 62%, #101310 100%), url("${tavern}")` }}>
      <div className="frame home-mast-body">
        <p className="eyebrow"><span aria-hidden="true">◆</span> ALT F4 GAMES</p>
        <h1><img src={draqu} alt="DraQu: Elemental Awakening" width={690} height={313} fetchPriority="high" /></h1>
        <p className="home-hook">{t("homeHook")}</p>
        <p className="lede">{t("homeLead")}</p>
        <div className="button-row"><Jump to={STEAM} primary>{t("heroSteamCta")}</Jump><Jump to="/runeduel">{t("runeLink")}</Jump></div>
      </div>
    </section>
    <section id="nexus" className="frame editorial-block portals-section">
      <div className="section-lead"><p className="eyebrow">01 / DRAQU</p><h2>{t("tablesTitle")}</h2><p>{t("tablesBody")}</p></div>
      <div className="portals">
        <article className="portal portal-nexus">
          <div className="portal-top"><Pill tone="live">{t("stateLive")}</Pill><UsersRound aria-hidden="true" size={27} /></div>
          <h3>Nexus</h3><p>{t("nexusLead")}</p><Jump to="/nexus">{t("nexusLink")}</Jump>
        </article>
        <article className="portal portal-rune">
          <div className="portal-top"><Pill tone="active">{t("stateActive")}</Pill><Layers3 aria-hidden="true" size={27} /></div>
          <h3><img src={RUNEDUEL_LOGO} alt="RuneDuel" width={760} height={178} /></h3><p>{t("runeLead")}</p><Jump to="/runeduel">{t("runeLink")}</Jump>
        </article>
      </div>
    </section>
    <TrailerSection />
    <section id="roadmap" className="frame editorial-block">
      <div className="focus-panel"><div className="feature-icon"><Compass aria-hidden="true" /></div><div><p className="eyebrow">{t("stateActive")}</p><h2>{t("roadRuneTitle")}</h2><p>{t("roadRuneBody")}</p></div><Jump to="/roadmap">{t("roadLink")}</Jump></div>
    </section>
    <Follow steam />
  </main>;
}
