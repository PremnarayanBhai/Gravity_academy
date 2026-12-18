import type { Metadata } from "next";
import { Suspense } from "react";
import { CoursesHero } from "@/components/courses/CoursesHero";
import { ProgrammeExplorer, ProgrammeList } from "@/components/courses/ProgrammeExplorer";
import { Faq } from "@/components/courses/Faq";
import { FinalCta } from "@/components/home/FinalCta";

export const metadata: Metadata = {
  title: "Courses – Classes 1–12, JEE, NEET, B.Com & BBA",
  description:
    "Gravity Academy courses in Chandkheda: Classes 1–10 all subjects, Classes 11–12 Science, Commerce and Humanities, JEE and NEET preparation, and B.Com and BBA coaching.",
  alternates: { canonical: "/courses" },
};

export default function CoursesPage() {
  return (
    <>
      <CoursesHero />
      {/* useSearchParams needs a Suspense boundary for static rendering; fallback shows all programmes */}
      <Suspense fallback={<ProgrammeList fromUrl={null} />}>
        <ProgrammeExplorer />
      </Suspense>
      <Faq />
      <FinalCta title="Found the right programme?" text="Send us your child's class and board, and we'll share the current batch details." />
    </>
  );
}
