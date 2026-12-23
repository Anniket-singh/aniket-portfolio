import ResumeView from "./resume-view";
import { config } from "@/data/config";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `Résumé | ${config.author}`,
  description: config.description.long,
  ...(config.site ? { alternates: { canonical: `${config.site}/resume` } } : {}),
  openGraph: {
    title: `Résumé | ${config.author}`,
    description: config.description.long,
    ...(config.site ? { url: `${config.site}/resume` } : {}),
    type: "website",
    ...(config.site ? { images: [{ url: config.ogImg, width: 1200, height: 630, alt: "Aniket Singh's Java backend developer portfolio" }] } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: `Résumé | ${config.author}`,
    description: config.description.long,
    ...(config.site ? { images: [config.ogImg] } : {}),
  },
};

export default function ResumePage() {
  return <ResumeView />;
}
