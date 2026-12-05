import { useTranslation } from "react-i18next";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Follow } from "@/components/Editorial";
import { DISCORD, NEWS, STEAM, formatRuneDuelTarget } from "@/lib/site";
import { Link } from "react-router-dom";

const topics = [
  ["available", "faqAvailableQ", "faqAvailableA", STEAM, "steamPage"],
  ["early", "faqEarlyQ", "faqEarlyA", "/roadmap", "roadLink"],
  ["coop", "faqPlayersQ", "faqPlayersA", "/nexus", "nexusLink"],
  ["rune", "faqRuneQ", "faqRuneA", "/runeduel", "runeLink"],
  ["dates", "faqDateQ", "faqDateA", "/roadmap", "roadLink"],
  ["languages", "faqLangQ", "faqLangA", STEAM, "steamPage"],
  ["updates", "faqNewsQ", "faqNewsA", NEWS, "newsLink"],
  ["feedback", "faqReportQ", "faqReportA", DISCORD, "joinDiscord"],
] as const;

export default function FAQ() {
  const { t, i18n } = useTranslation();
  const answer = (key: string) => t(key, { date: formatRuneDuelTarget(i18n.resolvedLanguage) });
  const structured = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: topics.map(([, q, a]) => ({
    "@type": "Question", name: t(q), acceptedAnswer: { "@type": "Answer", text: answer(a) },
  })) };
  return <main className="editorial theme-road">
    <script type="application/ld+json">{JSON.stringify(structured)}</script>
    <header className="editorial-mast"><div className="frame mast-inner"><p className="eyebrow">DRAQU / {t("support")}</p><h1>{t("faqPageTitle")}</h1><p className="lede">{t("faqIntro")}</p></div></header>
    <section className="frame editorial-block faq-wrap">
      <Accordion type="single" collapsible>
        {topics.map(([id, q, a, dest, link]) => <AccordionItem key={id} value={id}>
          <AccordionTrigger className="text-start">{t(q)}</AccordionTrigger>
          <AccordionContent><p>{answer(a)}</p>{dest.startsWith("/") ? <Link to={dest}>{t(link)}</Link> : <a href={dest} target="_blank" rel="noopener noreferrer">{t(link)}</a>}</AccordionContent>
        </AccordionItem>)}
      </Accordion>
    </section><Follow />
  </main>;
}
