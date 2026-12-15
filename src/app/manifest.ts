import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.title,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    lang: "vi",
    background_color: "#090b10",
    theme_color: "#090b10",
    icons: [{ src: "/images/app-icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }],
  };
}
