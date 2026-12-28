"use client";

import { useState } from "react";
import { IntellectualConstellation, type ConstellationSelection } from "@/components/intellectual-constellation";
import { NavigationHub } from "@/components/navigation-hub";
import { SelectedWork } from "@/components/selected-work";

export function HomePortal() {
  const [selection, setSelection] = useState<ConstellationSelection>(null);
  const goToConstellation = () => document.getElementById("constellation")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  const goToWork = () => document.getElementById("selected-work")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  return <main><NavigationHub onScrollToConstellation={goToConstellation} /><IntellectualConstellation selection={selection} onSelect={setSelection} onViewRelatedWork={goToWork} /><SelectedWork selection={selection} onSelect={setSelection} onReset={() => setSelection(null)} /></main>;
}
