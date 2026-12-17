// Place this file at: src/app/sitemap.ts
// Next.js will automatically serve it at: /sitemap.xml
// No route.ts needed.

import { MetadataRoute } from "next";

const BASE = "https://www.technoexcel.in";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/blog/power-bi-roadmap-for-beginners`, lastModified: "2026-12-17", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/blog/qr-code-attendance-system-using-python`, lastModified: "2026-12-11", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/blog/raspberry-pi-pi-hole-ad-blocker`, lastModified: "2026-12-02", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/blog/object-detection-on-raspberry-pi-using-yolo`, lastModified: "2026-11-26", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/blog/microsoft-fabric-vs-power-bi`, lastModified: "2026-11-17", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/blog/power-bi-copilot-ai-data-analysis`, lastModified: "2026-11-11", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/blog/manufacturing-dashboard-power-bi`, lastModified: "2026-11-06", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/blog/power-bi-kpi-dashboard`, lastModified: "2026-10-31", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/blog/finance-dashboard-power-bi`, lastModified: "2026-10-28", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/blog/hr-dashboard-power-bi`, lastModified: "2026-10-23", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/blog/power-query-in-power-bi-beginners-guide`, lastModified: "2026-10-21", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/blog/python-automation-for-business`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/blog/python-vs-excel-data-analysis`, lastModified: "2026-10-12", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/blog/is-python-worth-learning-2026`, lastModified: "2026-10-06", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/blog/python-skills-for-data-analysts-2026`, lastModified: "2026-10-04", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}`,                                            changeFrequency: "weekly",  priority: 1.0 },
    { url: `${BASE}/solutions`,                                  changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/work`,                                       changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/courses`,                                    changeFrequency: "weekly",  priority: 0.9 },
    { url: `${BASE}/corporate`,                                  changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/about`,                                      changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/blog`,                                       changeFrequency: "weekly",  priority: 0.7 },
    { url: `${BASE}/contact`,                                    changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/courses/advanced-excel-training`,            changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/courses/power-bi-training`,                  changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/courses/data-analytics-training`,            changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/courses/data-science-course`,                changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/courses/ai-prompt-engineering-business`,     changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/courses/vba-macros-excel`,                   changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/courses/python-data-analytics`,              changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/courses/sql-for-business`,                   changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/courses/power-platform-training`,            changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/courses/data-storytelling-course`,           changeFrequency: "monthly", priority: 0.8 },
  ];
}
