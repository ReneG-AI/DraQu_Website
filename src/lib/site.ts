export const STEAM = "https://store.steampowered.com/app/4031220/DraQu_Elemental_Awakening/";
export const NEWS = "https://store.steampowered.com/news/app/4031220";
export const DISCORD = "https://discord.gg/YNyBnuBVWG";
export const RUNEDUEL_LOGO = `${import.meta.env.BASE_URL}runeduel-logo.svg?v=card-edges`;
export const RUNEDUEL_PVE_TARGET = "2026-12-29";
export const formatRuneDuelTarget = (locale?: string) =>
  new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC", calendar: "gregory" })
    .format(new Date(RUNEDUEL_PVE_TARGET));

export const mainLinks = [
  ["/", "navHome"], ["/runeduel", "brandRuneDuel"], ["/nexus", "navNexus"], ["/roadmap", "navRoadmap"], ["/faq", "faq"],
] as const;
