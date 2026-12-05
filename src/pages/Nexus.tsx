import { useTranslation } from "react-i18next";
import { EyeOff, HeartHandshake, Sparkles } from "lucide-react";
import { FeatureGrid, Follow, Jump, Pill } from "@/components/Editorial";
import { STEAM } from "@/lib/site";
import TrailerSection from "@/components/TrailerSection";

export default function Nexus() {
  const { t } = useTranslation();
  return <main className="editorial theme-nexus">
    <header className="editorial-mast">
      <div className="frame mast-inner">
        <Pill tone="live">{t("stateLive")}</Pill>
        <h1>Nexus</h1><p className="mast-hook">{t("nexusHook")}</p><p className="lede">{t("nexusLead")}</p>
        <div className="button-row"><Jump to={STEAM} primary>{t("heroSteamCta")}</Jump><Jump to="/faq">{t("faq")}</Jump></div>
      </div>
    </header>
    <section className="frame editorial-block">
      <div className="section-lead"><p className="eyebrow">01 / NEXUS</p><h2>{t("howToPlay")}</h2></div>
      <FeatureGrid entries={[[t("nexus1T"), t("nexus1D"), <EyeOff />],[t("nexus2T"), t("nexus2D"), <Sparkles />],[t("nexus3T"), t("nexus3D"), <HeartHandshake />]]} />
    </section>
    <section className="frame editorial-block example-nexus">
      <div><p className="eyebrow">02 / NEXUS</p><h2>{t("nexusExampleT")}</h2><p>{t("nexusExampleD")}</p></div>
      <div className="nexus-cards" aria-hidden="true"><span>?</span><span><Sparkles /></span><span>?</span></div>
    </section>
    <figure className="frame nexus-shot">
      <a href="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4031220/3dd36339b5dc801cbb6da12ab11203ca80cb2a5f/ss_3dd36339b5dc801cbb6da12ab11203ca80cb2a5f.1920x1080.jpg?t=1773941069" target="_blank" rel="noopener noreferrer">
        <img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4031220/3dd36339b5dc801cbb6da12ab11203ca80cb2a5f/ss_3dd36339b5dc801cbb6da12ab11203ca80cb2a5f.600x338.jpg?t=1773941069" srcSet="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4031220/3dd36339b5dc801cbb6da12ab11203ca80cb2a5f/ss_3dd36339b5dc801cbb6da12ab11203ca80cb2a5f.600x338.jpg?t=1773941069 600w, https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4031220/3dd36339b5dc801cbb6da12ab11203ca80cb2a5f/ss_3dd36339b5dc801cbb6da12ab11203ca80cb2a5f.1920x1080.jpg?t=1773941069 1920w" sizes="(max-width: 650px) 95vw, (max-width: 1190px) 91vw, 1136px" alt={t("nexusScreenshotAlt")} width={1920} height={1080} loading="lazy" decoding="async" />
      </a>
      <figcaption>{t("nexusScreenshotCaption")}</figcaption>
    </figure>
    <TrailerSection />
    <Follow steam />
  </main>;
}
