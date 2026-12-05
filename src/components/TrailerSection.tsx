import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Play } from "lucide-react";
import tavern from "@/assets/tavern-web.webp";

export default function TrailerSection() {
  const { t } = useTranslation();
  const [playing, setPlaying] = useState(false);
  return (
    <section id="trailer" className="frame editorial-block trailer-panel">
      <div className="section-lead"><p className="eyebrow">DRAQU / VIDEO</p><h2>{t("watchTrailer")}</h2></div>
      <div className="trailer-media">
        {playing ? (
          <iframe
            src="https://www.youtube-nocookie.com/embed/yKd9jKCQ7TA?autoplay=1"
            title={t("watchTrailer")}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            ref={(frame) => frame?.focus()}
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={t("watchTrailer")} style={{ backgroundImage: `linear-gradient(180deg,#14161430,#14161499), url("${tavern}")` }}>
            <span className="trailer-play" aria-hidden="true"><Play fill="currentColor" /></span>
          </button>
        )}
      </div>
      <a className="trailer-link" href="https://www.youtube.com/watch?v=yKd9jKCQ7TA" target="_blank" rel="noopener noreferrer">{t("watchOnYouTube")}</a>
    </section>
  );
}
