import { useTranslation } from "react-i18next";
import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight, Menu } from "lucide-react";
import LanguageSelector from "./LanguageSelector";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { mainLinks, STEAM } from "@/lib/site";

export default function Navigation() {
  const { t } = useTranslation();
  return (
    <header className="site-bar">
      <nav className="site-nav frame" aria-label={t("menuLabel")}>
        <Link className="site-brand" to="/">DraQu<span aria-hidden="true">◆</span></Link>
        <div className="nav-links">
          {mainLinks.map(([to, key]) => <NavLink key={to} to={to} end={to === "/"}>{t(key)}</NavLink>)}
        </div>
        <div className="nav-actions">
          <LanguageSelector />
          <a className="nav-steam" href={STEAM} target="_blank" rel="noopener noreferrer">Steam <ArrowUpRight size={14} aria-hidden="true" /></a>
          <div className="nav-mobile">
            <Sheet>
              <SheetTrigger className="menu-toggle" aria-label={t("menuLabel")}><Menu size={23} aria-hidden="true" /></SheetTrigger>
              <SheetContent side="left" className="border-border bg-background text-start">
                <SheetHeader>
                  <SheetTitle>{t("menuLabel")}</SheetTitle>
                  <SheetDescription className="sr-only">DraQu</SheetDescription>
                </SheetHeader>
                <div className="mobile-links">
                  {mainLinks.map(([to, key]) => <SheetClose key={to} asChild><NavLink to={to} end={to === "/"}>{t(key)}</NavLink></SheetClose>)}
                  <SheetClose asChild><a href={STEAM} target="_blank" rel="noopener noreferrer">{t("heroSteamCta")}</a></SheetClose>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </header>
  );
}
