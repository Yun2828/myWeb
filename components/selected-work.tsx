"use client";

import { useMemo } from "react";
import { constellationInterests, constellationWork, experience, openSourceContributions, projects, research } from "@/data/portfolio";
import type { ConstellationSelection } from "@/components/intellectual-constellation";

type Props = { selection: ConstellationSelection; onSelect: (selection: ConstellationSelection) => void; onReset: () => void };

const resolveSource = (sourceType: string, sourceKey: string) => {
  if (sourceType === "research") return research.find((item) => item.project === sourceKey);
  if (sourceType === "project") return projects.find((item) => item.title === sourceKey);
  if (sourceType === "experience") return experience.find((item) => item.organization === sourceKey);
  return openSourceContributions.find((item) => item.title === sourceKey);
};

export function SelectedWork({ selection, onSelect, onReset }: Props) {
  const selectedInterestId = selection?.kind === "interest" ? selection.id : null;
  const selectedWorkId = selection?.kind === "work" ? selection.id : null;
  const selectedInterest = selectedInterestId ? constellationInterests.find((item) => item.id === selectedInterestId) : null;
  const items = useMemo(() => {
    const ordered = [...constellationWork].sort((a, b) => Number(b.id !== "session-scout") - Number(a.id !== "session-scout"));
    if (!selectedInterestId && !selectedWorkId) return ordered;
    if (selectedWorkId) return ordered.filter((item) => item.id === selectedWorkId || item.interestIds.includes(selectedWorkId));
    return ordered.filter((item) => item.interestIds.includes(selectedInterestId as string));
  }, [selectedInterestId, selectedWorkId]);

  return <section id="selected-work" className="selected-work-section landing-section">
    <div className="selected-work-heading"><div><h2>{selectedInterest ? selectedInterest.label : selectedWorkId ? "Selected work" : "Selected work"}</h2></div><div className="selected-work-meta"><span>{items.length} related {items.length === 1 ? "item" : "items"}</span>{selection && <button type="button" onClick={onReset}>Show all</button>}</div></div>
    <div className="selected-work-grid" aria-live="polite">{items.map((item) => { const source = resolveSource(item.sourceType, item.sourceKey); if (!source) return null; const isSelected = selectedWorkId === item.id; const title = "project" in source ? source.project : "title" in source ? source.title : item.label; const description = "summary" in source ? source.summary : source.description; const highlights = "highlights" in source ? source.highlights.slice(0, 3) : []; const technologies = "technologies" in source ? source.technologies : source.tags; return <article className={`selected-work-card ${isSelected ? "is-selected" : ""}`} key={item.id} onMouseEnter={() => onSelect({ kind: "work", id: item.id })} onFocus={() => onSelect({ kind: "work", id: item.id })} tabIndex={0}>
      <div className="selected-work-card-top"><span className="selected-work-type">{item.sourceType.replace("-", " ")}</span>{"status" in source && source.status && <span className="selected-work-status">{source.status}</span>}</div>
      <h3>{title}</h3><p>{description}</p>{highlights.length > 0 && <ul className="selected-work-highlights">{highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>}<div className="selected-work-card-bottom"><div className="selected-work-tags">{item.interestIds.slice(0, 3).map((interestId) => { const interest = constellationInterests.find((candidate) => candidate.id === interestId); return interest ? <button type="button" className={selectedInterestId === interest.id ? "is-selected" : ""} key={interest.id} onClick={(event) => { event.stopPropagation(); onSelect({ kind: "interest", id: interest.id }); }}>{interest.label}</button> : null; })}</div><a href={item.sourceType === "research" ? "#research" : "#work"} target="_blank" rel="noreferrer">View details ↗</a></div><div className="selected-work-tech">{technologies.slice(0, 5).join(" · ")}</div>
    </article>; })}</div>
  </section>;
}
