"use client";

import { Award, BookOpen, Cloud, GraduationCap, Theater } from "lucide-react";
import { EDUCATION_ACHIEVEMENTS } from "@/data/constants";
import { SectionHeader } from "./section-header";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";
import SectionWrapper from "../ui/section-wrapper";
import { motion } from "motion/react";
import { usePreloader } from "../preloader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const icons = [GraduationCap, Award, Cloud, BookOpen, Theater];

const ExperienceSection = () => (
  <SectionWrapper className="flex flex-col items-center justify-center min-h-[120vh] py-20">
    <div className="w-full max-w-4xl px-4 md:px-8 mx-auto">
      <SectionHeader id="experience" title="Education & Achievements" desc="Education, certifications and activities." className="z-0 mb-12 md:mb-20 mt-0" />
      <div className="flex flex-col gap-8 md:gap-12">
        {EDUCATION_ACHIEVEMENTS.map((entry, index) => (
          <EducationCard key={entry.id} entry={entry} index={index} />
        ))}
      </div>
    </div>
  </SectionWrapper>
);

function EducationCard({ entry, index }: { entry: (typeof EDUCATION_ACHIEVEMENTS)[number]; index: number }) {
  const { isLoading } = usePreloader();
  const Icon = icons[index];
  return (
    <motion.div key={isLoading ? "static" : "reveal"} initial={isLoading ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: index * 0.1, ease: "easeOut" }} viewport={{ once: true, margin: "-50px" }} className="relative z-10">
      <Card className={cn("group bg-card text-card-foreground border-border", "hover:border-primary/20 transition-colors duration-300", "shadow-sm hover:shadow-md")}>
        <CardHeader className="pb-3">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="flex items-start gap-3 space-y-1">
              <Icon aria-hidden className="mt-1 size-5 shrink-0 text-muted-foreground" />
              <div>
                <CardTitle className="text-xl font-bold tracking-tight">{entry.title}</CardTitle>
                {entry.organization && <div className="text-base font-medium text-muted-foreground">{entry.organization}</div>}
              </div>
            </div>
            {entry.period && <span className="font-mono text-xs text-muted-foreground md:text-right">{entry.period}</span>}
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <p className="text-base leading-relaxed text-muted-foreground">{entry.description}</p>
          {entry.details && <div className="flex flex-wrap gap-2">{entry.details.map((detail) => <Badge key={detail} variant="outline" className="text-xs font-normal text-muted-foreground bg-secondary/30 border-transparent">{detail}</Badge>)}</div>}
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default ExperienceSection;
