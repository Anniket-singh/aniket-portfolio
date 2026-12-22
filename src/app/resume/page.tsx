import ResumeView from "./resume-view";
import { config } from "@/data/config";

export const metadata = {
  title: `Résumé | ${config.author}`,
  description: config.description.long,
};

export default function ResumePage() {
  return <ResumeView />;
}
