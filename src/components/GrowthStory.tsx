"use client";

import { useEffect, useState } from "react";
import { STAGES } from "@/data/stages";
import GrowthStage from "./GrowthStage";

export default function GrowthStory() {
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const articles = Array.from(
      document.querySelectorAll<HTMLElement>("article[data-stage]")
    );
    if (articles.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-stage"));
            if (!Number.isNaN(idx)) setActiveStage(idx);
          }
        }
      },
      { threshold: 0.45 }
    );

    articles.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="yasam-dongusu" aria-label="Tohumun yaşam döngüsü">
      {STAGES.map((stage, idx) => (
        <GrowthStage
          key={stage.id}
          stageData={stage}
          index={idx}
          total={STAGES.length}
          isActive={activeStage === idx}
        />
      ))}
    </section>
  );
}
