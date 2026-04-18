import type { MetadataRoute } from "next";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} — ${SITE_TAGLINE}`,
    short_name: SITE_NAME,
    description:
      "Automate your college placement cell — job drives, eligibility, selections, offers, waitlists, training, NAAC reports.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#080C14",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
    categories: ["business", "education", "productivity"],
    lang: "en-IN",
  };
}
