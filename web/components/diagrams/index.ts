import type { ComponentType } from "react";
import type { ProjectSlug } from "@/lib/projects";
import { DividendTrackerDiagram } from "./DividendTracker";
import { JobTrackerDiagram } from "./JobTracker";
import { PastDiscountsDiagram } from "./PastDiscounts";

export type DiagramProps = {
  /** The steps' titles, in order: what each number is called for a screen reader. */
  titles: readonly string[];
  label: string;
};

export const DIAGRAMS: Record<ProjectSlug, ComponentType<DiagramProps>> = {
  "past-discounts": PastDiscountsDiagram,
  "dividend-tracker": DividendTrackerDiagram,
  "job-tracker": JobTrackerDiagram,
};
