import type { Metadata } from "next";
import ProjectScreen from "@/components/desk/ProjectScreen";
import { Mug } from "@/components/desk/objects";
import styles from "@/components/desk/projects.module.css";

export const metadata: Metadata = {
  title: "Projects — Zeen Zheng",
  description: "UW Ave Food Guide, kept up to date by an agent; EduPath, a planning assistant for students; Yield Signal, a crop data chat app; FormCheck, a badminton coach that works from video; and VerifAI, which spots AI-made images.",
};

export default function ProjectsPage() {
  return (
    <div className={styles.page}>
      <svg viewBox="-2 -54 88 134" className={styles.mug} aria-hidden="true"><Mug /></svg>
      <ProjectScreen />
    </div>
  );
}
