export interface RouteMeta {
  title: string;
  description: string;
  canonical: string;
  image?: string;
  ogTitle?: string;
  ogDescription?: string;
}

export const ROUTE_METADATA_MAP: Record<string, RouteMeta> = {
  "/": {
    title: "Daya Solusi Integra | Konsultan IT, GRC Integra & ICOFR",
    description:
      "PT Daya Solusi Integra (DSI) adalah perusahaan konsultan teknologi informasi, implementasi sistem aplikasi, serta pengembang platform GRC Integra untuk manajemen risiko (ERM) dan ICOFR.",
    canonical: "https://dsintegra.co.id/",
    image: "https://dsintegra.co.id/og-image.jpg",
    ogTitle: "Daya Solusi Integra | Konsultan IT, GRC Integra & ICOFR",
    ogDescription:
      "Solusi terpadu konsultasi IT, implementasi sistem aplikasi, serta GRC Integra untuk ERM dan ICOFR bersama prinsipal BDO dan Parker Russell."
  }
};
