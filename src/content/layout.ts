// Root layout content: the site-wide title and description used for search and sharing.

import type { Metadata } from "next";

export const LAYOUT_METADATA: Metadata = {
  title: "Telemko — Monitoring Assets | Best Quality GPS Trackers",
  description:
    "European-engineered GPS trackers and real-time asset monitoring solutions for fleets, vehicles, and mission-critical equipment.",
};

export type LayoutContent = typeof LAYOUT_METADATA;
