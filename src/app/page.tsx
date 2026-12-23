import type { Metadata } from "next";
import { config } from "@/data/config";
import MainPage from "./page-content";

export const metadata: Metadata = {
  title: config.title,
  description: config.description.long,
  ...(config.site ? { alternates: { canonical: config.site } } : {}),
};

export default function Page() {
  return <MainPage />;
}
