import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Compass, Diamond, Layers3, Sparkles } from "lucide-react";
import { FeatureGrid, Follow, Jump, Pill, RuneLaunch } from "@/components/Editorial";
import { RUNEDUEL_LOGO } from "@/lib/site";

function RuneCard({ top, right, bottom, left, rival = false }: { top: number, right: number, bottom: number, left: number, rival?: boolean }) {
  return <span className={`rune-card ${rival ? "rival" : "ally"}`} aria-hidden="true">
    <b>{top}</b><b>{right}</b><b>{bottom}</b><b>{left}</b><Diamond />
  </span>;
}

function BoardExample() {
  const { t } = useTranslation();
  const [move, setMove] = useState<1 | 3 | null>(null);
  return <section className="frame editorial-block rune-example">
    <div><p className="eyebrow">02 / RUNEDUEL</p><h2>{t("demoTitle")}</h2><p>{t("demoIntro")}</p>
      <div className="demo-hand"><RuneCard top={4} right={7} bottom={2} left={3} /><span>{t("demoHand")}</span></div>
      <p className="demo-result" aria-live="polite" aria-atomic="true">{t(move === 3 ? "demoWin" : move === 1 ? "demoMiss" : "demoHint")}</p>
      <button className="editorial-button" onClick={() => setMove(null)} disabled={move === null}>{t("demoReset")}</button>
    </div>
    <div className="board-frame">
      <div className="rune-board" dir="ltr">
        {Array.from({ length: 9 }, (_, i) => {
          if (i === 1 || i === 3) return <button key={i} className={`tile playable${move === i ? " placed" : ""}`} onClick={() => setMove(i)} aria-pressed={move === i} aria-label={t(i === 1 ? "demoAbove" : "demoLeft")}>
            {move === i ? <RuneCard top={4} right={7} bottom={2} left={3} /> : <span aria-hidden="true">+</span>}
          </button>;
          if (i === 4) return <div key={i} className="tile" role="img" aria-label={t(move === 3 ? "demoCaptured" : "demoRival")}><RuneCard top={5} right={4} bottom={6} left={3} rival={move !== 3} /></div>;
          return <div key={i} className="tile empty" aria-hidden="true"><Diamond size={12}/></div>;
        })}
      </div>
      <p>{t("demoExampleOnly")}</p>
    </div>
  </section>;
}
export default function RuneDuel() {
  const { t } = useTranslation();
  return <main className="editorial theme-rune">
    <header className="editorial-mast">
      <div className="frame mast-inner">
        <Pill tone="active">{t("stateActive")}</Pill>
        <h1 className="rune-heading"><img src={RUNEDUEL_LOGO} alt="RuneDuel" width={760} height={178} fetchPriority="high" /></h1>
        <p className="mast-hook">{t("runeHook")}</p><p className="lede">{t("runeLead")}</p>
        <RuneLaunch />
        <div className="button-row"><Jump to="/roadmap" primary>{t("roadLink")}</Jump><Jump to="/faq">{t("faq")}</Jump></div>
      </div>
    </header>
    <section className="frame editorial-block">
      <div className="section-lead"><p className="eyebrow">01 / RUNEDUEL</p><h2>{t("runeScopeT")}</h2><p>{t("runeScopeD")}</p></div>
      <FeatureGrid entries={[[t("rune1T"), t("rune1D"), <Compass />],[t("rune2T"), t("rune2D"), <Layers3 />],[t("rune3T"), t("rune3D"), <Sparkles />]]} />
    </section>
    <BoardExample />
    <Follow />
  </main>;
}
