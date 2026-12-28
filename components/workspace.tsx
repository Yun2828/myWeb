"use client";

import { Children, Fragment, isValidElement, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  activityProjectRecords, activityWorkNodes, additionalEducation, constellationInterests, constellationWork, contactEmail, credentials, education, experience, focusKeywords, githubRepositoriesUrl, linkedinUrl, openSourceContributions, portfolioActivities, projects, research, researchQuestion, sessionScoutResults, teaching, youtubeUrl,
  type ActivityCategory, type CredentialCategory,
} from "@/data/portfolio";
import { IntellectualConstellation, type ConstellationSelection } from "@/components/intellectual-constellation";
import { Icon } from "@/components/navigation-hub";

type Section = "work" | "constellation" | "credentials" | "activities" | "about" | "tutoring";
type WorkFilter = "all" | "research" | "ai" | "engineering";
type WorkNode = (typeof constellationWork)[number] | (typeof activityWorkNodes)[number];
const allWorkNodes = [...constellationWork, ...activityWorkNodes];
const slug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function sourceFor(node: WorkNode) {
  if (node.sourceType === "research") return research.find((item) => item.project === node.sourceKey);
  if (node.sourceType === "project") return projects.find((item) => item.title === node.sourceKey) ?? activityProjectRecords.find((item) => item.title === node.sourceKey);
  if (node.sourceType === "experience") return experience.find((item) => item.organization === node.sourceKey);
  return openSourceContributions.find((item) => item.title === node.sourceKey);
}
type Source = NonNullable<ReturnType<typeof sourceFor>>;
const sourceTitle = (source: Source, fallback: string) => "project" in source ? source.project : "title" in source ? source.title : fallback;
const sourceDescription = (source: Source) => "summary" in source ? source.summary : source.description;
const sourceTech = (source: Source) => "technologies" in source ? source.technologies : source.tags;
const sourceHighlights = (source: Source) => "highlights" in source ? source.highlights : [];
const nodeCategory = (node: WorkNode) => {
  if (node.sourceType === "research") return "research";
  const source = sourceFor(node);
  return source && "category" in source && source.category === "AI / Machine Learning" ? "ai" : "engineering";
};
const nodeCategoryLabel = (node: WorkNode) => nodeCategory(node) === "research" ? "Research" : nodeCategory(node) === "ai" ? "AI / Machine Learning" : "Software Engineering";
const categoryLabels: Record<CredentialCategory, string> = { certification: "Certifications", award: "Awards", honor: "Honors", training: "Training" };
const activityLabels: Record<ActivityCategory, string> = { conference: "Conferences", presentation: "Presentations", hackathon: "Hackathons", program: "Programs", community: "Communities" };

function CalendarIcon() {
  return <svg className="activity-calendar-icon" viewBox="0 0 24 24" aria-label="Date not specified"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4M17 3v4M3 10h18" /></svg>;
}

export function Sidebar({ active, onChange }: { active: Section; onChange: (section: Section) => void }) {
  const items: { id: Section; label: string; icon: "projects" | "research" | "experience" | "about" | "cv" | "notes" | "tutoring" }[] = [
    { id: "work", label: "Work", icon: "projects" }, { id: "activities", label: "Activities", icon: "notes" }, { id: "credentials", label: "Credentials", icon: "cv" }, { id: "about", label: "About Yun", icon: "about" }, { id: "tutoring", label: "Tutoring", icon: "tutoring" },
  ];
  const socials = [{ label: "GitHub", icon: "github" as const, href: githubRepositoriesUrl }, { label: "LinkedIn", icon: "linkedin" as const, href: linkedinUrl }, { label: "Email", icon: "email" as const, href: `mailto:${contactEmail}` }, { label: "YouTube", icon: "youtube" as const, href: youtubeUrl, disabled: !youtubeUrl }];
  return <aside className="workspace-sidebar"><div className="workspace-identity"><Link href="/">Yun Waddy Oo</Link><p>AI · Machine Learning · Software&nbsp;Engineering</p><small>Computer Science, Cal Poly</small></div><p className="workspace-label">Workspace</p><nav className="workspace-nav" aria-label="Workspace navigation">{items.map((item) => item.id === "tutoring" ? <Link className={active === item.id ? "is-active" : ""} href="/tutoring" key={item.id}><Icon name={item.icon} /><span>{item.label}</span></Link> : <button type="button" className={active === item.id ? "is-active" : ""} key={item.id} onClick={() => onChange(item.id)}><Icon name={item.icon} /><span>{item.label}</span></button>)}</nav><p className="workspace-label connect-label">Connect</p><div className="workspace-socials">{socials.map((item) => item.disabled ? <span className="workspace-social is-disabled" key={item.label}><Icon name={item.icon} /><span>{item.label}</span></span> : item.href.startsWith("/") ? <Link className="workspace-social" href={item.href} key={item.label}><Icon name={item.icon} /><span>{item.label}</span></Link> : <a className="workspace-social" href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel={item.href.startsWith("http") ? "noreferrer" : undefined} key={item.label}><Icon name={item.icon} /><span>{item.label}</span></a>)}</div></aside>;
}

const paneDefaults = (count: number) => count === 2 ? [20, 80] : [20, 30, 50];
const paneMinimums = [180, 260, 320];

export function ResizableWorkspace({ children, storageKey = "yunwaddyoo-workspace-panes", defaultWidths }: { children: ReactNode; storageKey?: string; defaultWidths?: number[] }) {
  const panes = Children.toArray(children).flatMap((child) => isValidElement(child) && child.type === Fragment ? Children.toArray((child.props as { children?: ReactNode }).children) : [child]);
  const defaults = defaultWidths ?? paneDefaults(panes.length);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ index: number; startX: number } | null>(null);
  const loadedRef = useRef(false);
  const previousPaneCount = useRef(panes.length);
  const [widths, setWidths] = useState(defaults);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? "null") as { widths?: number[]; collapsed?: boolean } | null;
      if (saved?.widths?.length === panes.length && saved.widths.every((width) => Number.isFinite(width) && width > 0)) setWidths(saved.widths);
      if (typeof saved?.collapsed === "boolean") setCollapsed(saved.collapsed);
      loadedRef.current = true;
    } catch { /* Ignore malformed preferences. */ }
  }, [panes.length, storageKey]);

  useEffect(() => {
    if (loadedRef.current) localStorage.setItem(storageKey, JSON.stringify({ widths, collapsed }));
  }, [collapsed, storageKey, widths]);

  useEffect(() => {
    const previous = previousPaneCount.current;
    if (previous !== panes.length) {
      setWidths((current) => {
        if (previous === 3 && panes.length === 2 && current.length >= 3) return [current[0], current[1] + current[2]];
        if (previous === 2 && panes.length === 3 && current.length >= 2) return [current[0], current[1] * 3 / 8, current[1] * 5 / 8];
        return defaults;
      });
      previousPaneCount.current = panes.length;
    }
  }, [defaults, panes.length]);

  const reset = () => { setWidths(defaults); setCollapsed(false); };
  const resize = (index: number, deltaPixels: number) => {
    const container = containerRef.current;
    if (!container || index < 0 || index >= widths.length - 1) return;
    const total = container.getBoundingClientRect().width;
    if (!total) return;
    setWidths((current) => {
      const pairTotal = current[index] + current[index + 1];
      const pairPixels = total * pairTotal / 100;
      const leftPixels = total * current[index] / 100;
      const minLeft = paneMinimums[index] ?? 180;
      const minRight = paneMinimums[index + 1] ?? 260;
      const nextLeft = Math.max(minLeft, Math.min(pairPixels - minRight, leftPixels + deltaPixels));
      const next = [...current];
      next[index] = pairTotal * nextLeft / pairPixels;
      next[index + 1] = pairTotal - next[index];
      return next;
    });
  };

  useEffect(() => {
    const move = (event: PointerEvent) => {
      if (!dragRef.current) return;
      const delta = event.clientX - dragRef.current.startX;
      dragRef.current.startX = event.clientX;
      resize(dragRef.current.index, delta);
    };
    const end = () => { dragRef.current = null; document.body.style.cursor = ""; document.body.style.userSelect = ""; };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", end);
    return () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", end); };
  });

  return <div className={`workspace-resizable ${collapsed ? "is-nav-collapsed" : ""}`} ref={containerRef}>
    {panes.flatMap((pane, index) => [
      <div className="workspace-pane" key={`pane-${index}`} style={{ flex: collapsed && index === 0 ? "0 0 72px" : collapsed ? `${widths[index] / (100 - widths[0])} 1 0` : `${widths[index]} 1 0` }}>
        {index === 0 && <button className="workspace-collapse" type="button" onClick={() => setCollapsed((value) => !value)} aria-label={collapsed ? "Expand navigation sidebar" : "Collapse navigation sidebar"} title={collapsed ? "Expand navigation" : "Collapse navigation"}>{collapsed ? "›" : "‹"}</button>}
        {pane}
      </div>,
      ...(index < panes.length - 1 ? [<button className="workspace-splitter" key={`splitter-${index}`} type="button" role="separator" aria-orientation="vertical" aria-label={`Resize pane ${index + 1}`} tabIndex={0} onPointerDown={(event) => { event.preventDefault(); dragRef.current = { index, startX: event.clientX }; document.body.style.cursor = "col-resize"; document.body.style.userSelect = "none"; }} onDoubleClick={reset} onKeyDown={(event) => { if (event.key === "ArrowLeft") { event.preventDefault(); resize(index, -16); } if (event.key === "ArrowRight") { event.preventDefault(); resize(index, 16); } if (event.key === "Home") { event.preventDefault(); reset(); } }} />] : []),
    ])}
  </div>;
}

function WorkDetail({ node, onInterest, pinned }: { node: WorkNode; onInterest: (id: string) => void; pinned: boolean }) {
  const source = sourceFor(node); if (!source) return null;
  const title = sourceTitle(source, node.label); const highlights = sourceHighlights(source); const isSessionScout = node.id === "session-scout"; const detailDate = "dates" in source ? source.dates : "status" in source ? source.status : null; const interestLabels = node.interestIds.map((interestId) => constellationInterests.find((item) => item.id === interestId)?.label).filter((label): label is string => Boolean(label)); const technologies = [...new Set(sourceTech(source).filter((technology) => !interestLabels.includes(technology)))];
  return <article className="workspace-detail"><div className="detail-topline"><span>{nodeCategoryLabel(node)}</span></div>{detailDate && <p className="detail-category">{detailDate}</p>}<h1>{title}</h1><p className="detail-summary">{sourceDescription(source)}</p><section className="detail-section"><h2>My contributions</h2><p>{highlights.slice(0, 4).join(" ") || "Details are available in the related work record."}</p></section>{isSessionScout && <section className="detail-section"><h2>Retrieval evaluation</h2><p className="detail-note">Each percentage shows how many of the top five recommendations were relevant to a research-interest query. Higher is better.</p><div className="result-bars">{sessionScoutResults.map((result) => <div className="result-row" key={result.label}><span>{result.label}</span><div><i style={{ width: result.value }} /></div><strong>{result.value}</strong></div>)}</div></section>}<section className="detail-section"><h2>Skills</h2><div className="interest-tags">{node.interestIds.map((interestId) => { const interest = constellationInterests.find((item) => item.id === interestId); return interest ? <button type="button" key={interest.id} onClick={() => onInterest(interest.id)}>{interest.label}</button> : null; })}{technologies.map((technology) => <span className="skill-tag" key={technology}>{technology}</span>)}</div></section>{"github" in source && source.github && <div className="detail-links"><a href={source.github} target="_blank" rel="noreferrer">Repository</a></div>}</article>;
}

type CredentialFilter = CredentialCategory | "all";
const credentialCategories: CredentialFilter[] = ["all", "certification", "award", "honor", "training"];

function CredentialIndex({ filter, onChange }: { filter: CredentialFilter; onChange: (filter: CredentialFilter) => void }) {
  return <section className="credential-index-pane"><h1>Credentials</h1><nav aria-label="Credential categories">{credentialCategories.map((item) => { const count = item === "all" ? credentials.length : credentials.filter((credential) => credential.category === item).length; return <button type="button" className={filter === item ? "is-active" : ""} key={item} onClick={() => onChange(item)}><span>{item === "all" ? "All" : categoryLabels[item]}</span><small>{count}</small></button>; })}</nav></section>;
}

function CredentialGallery({ filter }: { filter: CredentialFilter }) {
  const visible = credentials.filter((item) => filter === "all" || item.category === filter);
  const heading = filter === "all" ? "All credentials" : categoryLabels[filter];
  return <section className="credential-gallery-pane"><header><h2>{heading}</h2><span>{visible.length} {visible.length === 1 ? "credential" : "credentials"}</span></header><div className="credential-gallery">{visible.map((item) => <article className="credential-card" key={item.id}><h3>{item.title}</h3><p className="credential-issuer">{item.issuer}{item.date ? ` · ${item.date}` : ""}</p></article>)}</div></section>;
}

function CredentialView() {
  const [filter, setFilter] = useState<CredentialFilter>("all");
  return <ResizableWorkspace storageKey="yunwaddyoo-credentials-panes" defaultWidths={[30, 70]}><CredentialIndex filter={filter} onChange={setFilter} /><CredentialGallery filter={filter} /></ResizableWorkspace>;
}

function ActivityDetail({ activity, onViewProject, pinned }: { activity: (typeof portfolioActivities)[number]; onViewProject: () => void; pinned: boolean }) {
  return <article className="workspace-detail activity-detail"><div className="detail-topline"><span>{activityLabels[activity.category]}</span></div><p className="detail-category">{activity.date ?? "Activity"}{activity.location ? ` / ${activity.location}` : ""}</p><h1>{activity.title}</h1><p className="detail-summary">{activity.description}</p>{activity.application && <section className="detail-section"><h2>Application</h2><h3>{activity.application}</h3>{activity.highlights && <ul className="detail-list">{activity.highlights.map((item) => <li key={item}>{item}</li>)}</ul>}</section>}{activity.technologies?.length ? <section className="detail-section"><h2>Technology</h2><p className="detail-tech">{activity.technologies.join(" · ")}</p></section> : null}{activity.media?.length ? <section className="detail-section"><h2>Media</h2><div className="activity-media">{activity.media.map((media) => <Image key={media.src} src={media.src} alt={media.alt} width={800} height={600} sizes="(max-width: 780px) 100vw, 50vw" />)}</div></section> : null}<div className="detail-links">{activity.relatedProjectId && <button type="button" onClick={onViewProject}>View related work</button>}{activity.github && <a href={activity.github} target="_blank" rel="noreferrer">GitHub</a>}{activity.devpost && <a href={activity.devpost} target="_blank" rel="noreferrer">Devpost</a>}</div></article>;
}

function AboutView() {
  const [selection, setSelection] = useState<ConstellationSelection>(null);
  const interestItems = [
    { id: "mathematical-foundations", label: "Mathematical Foundations" },
    { id: "learning-algorithms", label: "Learning & Optimization" },
    { id: "neural-architectures", label: "Neural Architectures" },
    { id: "software-systems", label: "Software Systems" },
    { id: "information-preservation", label: "Information Preservation" },
    { id: "computational-efficiency", label: "Computational Efficiency" },
  ];
  const selectedInterest = selection?.kind === "interest" ? constellationInterests.find((item) => item.id === selection.id) : undefined;
  return <ResizableWorkspace storageKey="yunwaddyoo-about-panes" defaultWidths={[40, 60]}><section className="about-profile-pane"><div className="about-profile-inner"><h1>About Yun</h1><div className="about-role-tags" aria-label="Roles"><span>Computer Science Student</span><span>Undergraduate Researcher</span><span>Educator</span></div><p className="about-description">I&apos;m interested in the mathematical and computational principles behind intelligent systems, from how they learn to how they represent information.</p><section className="about-subsection"><p className="about-kicker">Education</p><div className="about-education-item"><strong>B.S. Computer Science</strong><span>{education.school}</span><small>Expected {education.expectedGraduation}</small></div><div className="about-education-item"><strong>{additionalEducation.degree}</strong><span>{additionalEducation.school}</span><small>June 2025</small></div></section><section className="about-subsection"><p className="about-kicker">Interests</p><div className="about-interest-list">{interestItems.map((item) => <button type="button" className={selection?.kind === "interest" && selection.id === item.id ? "is-selected" : ""} key={item.id} onClick={() => setSelection({ kind: "interest", id: item.id })}>{item.label}</button>)}</div></section></div></section><section className="about-constellation-pane"><div className="about-constellation-header"><h2>Yun&apos;s Mental Map</h2></div><div className="about-constellation-visual"><IntellectualConstellation selection={selection} onSelect={setSelection} onViewRelatedWork={() => {}} /></div><section className="about-question"><p className="about-kicker">{selectedInterest ? selectedInterest.label : "Central research question"}</p><h3>{selectedInterest ? selectedInterest.label : "Neural Representation Learning"}</h3><p>{selectedInterest ? selectedInterest.description : researchQuestion}</p></section></section></ResizableWorkspace>;
}

export function Workspace() {
  const [active, setActive] = useState<Section>("work"); const [workFilter, setWorkFilter] = useState<WorkFilter>("all"); const [query, setQuery] = useState(""); const [interestId, setInterestId] = useState<string | null>(null); const [hoveredWorkId, setHoveredWorkId] = useState<string | null>(null); const [selectedWorkId, setSelectedWorkId] = useState("session-scout"); const [pinnedWorkId, setPinnedWorkId] = useState<string | null>("session-scout");
  const [activityFilter, setActivityFilter] = useState<ActivityCategory | "all">("all"); const [activityQuery, setActivityQuery] = useState(""); const [hoveredActivityId, setHoveredActivityId] = useState<string | null>(null); const [selectedActivityId, setSelectedActivityId] = useState("informs-2026"); const [pinnedActivityId, setPinnedActivityId] = useState<string | null>("informs-2026");
  useEffect(() => {
    const syncLocation = () => {
      const section = new URLSearchParams(window.location.search).get("section") as Section | null;
      const hash = window.location.hash.replace("#", "");
      if (hash === "work" || hash === "projects") { setActive("work"); return; }
      if (section && ["work", "constellation", "credentials", "activities", "about"].includes(section)) setActive(section);
    };
    syncLocation();
    window.addEventListener("hashchange", syncLocation);
    return () => window.removeEventListener("hashchange", syncLocation);
  }, []);
  const visibleWork = useMemo(() => { const normalized = query.trim().toLowerCase(); return allWorkNodes.filter((node) => { const source = sourceFor(node); if (!source) return false; const categoryMatch = workFilter === "all" || nodeCategory(node) === workFilter; const interestMatch = !interestId || node.interestIds.includes(interestId); const haystack = [node.label, sourceDescription(source), sourceTech(source).join(" "), sourceHighlights(source).join(" ")].join(" ").toLowerCase(); return categoryMatch && interestMatch && (!normalized || normalized.split(/\s+/).every((term) => haystack.includes(term))); }); }, [interestId, query, workFilter]);
  const visibleActivities = useMemo(() => { const normalized = activityQuery.trim().toLowerCase(); return portfolioActivities.filter((activity) => { const categoryMatch = activityFilter === "all" || activity.category === activityFilter; const haystack = [activity.title, activity.description, activity.application ?? "", activityLabels[activity.category]].join(" ").toLowerCase(); return categoryMatch && (!normalized || normalized.split(/\s+/).every((term) => haystack.includes(term))); }); }, [activityFilter, activityQuery]);
  const selectedWork = allWorkNodes.find((node) => node.id === (hoveredWorkId && !pinnedWorkId ? hoveredWorkId : pinnedWorkId ?? selectedWorkId)) ?? visibleWork[0] ?? allWorkNodes[0]; const selectedActivity = visibleActivities.find((item) => item.id === (hoveredActivityId && !pinnedActivityId ? hoveredActivityId : pinnedActivityId ?? selectedActivityId)) ?? visibleActivities[0] ?? portfolioActivities[0];
  useEffect(() => { if (active !== "work" && active !== "constellation") return; if (!visibleWork.some((node) => node.id === pinnedWorkId)) { const next = visibleWork[0]?.id ?? null; setPinnedWorkId(next); setSelectedWorkId(next ?? ""); } }, [active, pinnedWorkId, visibleWork]);
  useEffect(() => { if (active !== "activities") return; if (!visibleActivities.some((item) => item.id === pinnedActivityId)) { const next = visibleActivities[0]?.id ?? null; setPinnedActivityId(next); setSelectedActivityId(next ?? ""); } }, [active, pinnedActivityId, visibleActivities]);
  const selectWork = (id: string, pin = true) => { setSelectedWorkId(id); if (pin) { setPinnedWorkId(id); window.history.replaceState({}, "", `/?project=${id}`); } }; const selectActivity = (id: string, pin = true) => { setSelectedActivityId(id); if (pin) setPinnedActivityId(id); }; const onGraphSelect = (selection: ConstellationSelection) => { if (!selection) { setInterestId(null); return; } if (selection.kind === "interest") setInterestId(selection.id); else selectWork(selection.id); }; const changeSection = (section: Section) => { setActive(section); setInterestId(null); setHoveredWorkId(null); setHoveredActivityId(null); };
  const relatedNode = selectedActivity.relatedProjectId ? allWorkNodes.find((node) => node.id === selectedActivity.relatedProjectId || slug(node.label) === selectedActivity.relatedProjectId) : undefined;
  const workIndex = <section className="workspace-index"><div className="index-heading"><div><p className="content-kicker">{interestId ? "Related work" : "Work"}</p><h2>{interestId ? constellationInterests.find((item) => item.id === interestId)?.label : "All work"}</h2></div><span>{visibleWork.length} items</span></div><label className="workspace-search"><span aria-hidden="true">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search work..." aria-label="Search work" /></label><div className="workspace-filters">{(["all", "research", "ai", "engineering"] as WorkFilter[]).map((item) => <button type="button" className={workFilter === item ? "is-active" : ""} key={item} onClick={() => setWorkFilter(item)}>{item === "ai" ? "AI / Machine Learning" : item === "engineering" ? "Software Engineering" : item[0].toUpperCase() + item.slice(1)}</button>)}</div>{interestId && <button className="clear-interest" type="button" onClick={() => setInterestId(null)}>Clear interest filter</button>}<div className="project-index-list">{visibleWork.map((node) => { const source = sourceFor(node); if (!source) return null; const current = node.id === selectedWork.id; const preview = node.id === hoveredWorkId && !pinnedWorkId; return <button type="button" className={`project-index-row ${current ? "is-current" : ""} ${preview ? "is-preview" : ""}`} key={node.id} onMouseEnter={() => setHoveredWorkId(node.id)} onMouseLeave={() => setHoveredWorkId(null)} onFocus={() => setHoveredWorkId(node.id)} onBlur={() => setHoveredWorkId(null)} onClick={() => selectWork(node.id)}><strong>{node.label}</strong><span>{sourceTech(source).join(" · ")}</span></button>; })}{!visibleWork.length && <p className="workspace-empty">No matching work. Clear a filter or try another search.</p>}</div></section>;
  const activityIndex = <section className="workspace-index"><div className="index-heading"><div><p className="content-kicker">Activities</p><h2>Activity index</h2></div><span>{visibleActivities.length} items</span></div><label className="workspace-search"><span aria-hidden="true">⌕</span><input value={activityQuery} onChange={(event) => setActivityQuery(event.target.value)} placeholder="Search activities..." aria-label="Search activities" /></label><div className="workspace-filters">{(["all", "conference", "presentation", "hackathon", "program", "community"] as const).map((item) => <button type="button" className={activityFilter === item ? "is-active" : ""} key={item} onClick={() => setActivityFilter(item)}>{item === "all" ? "All" : activityLabels[item]}</button>)}</div><div className="activity-index-list">{visibleActivities.map((activity) => <button type="button" className={`activity-index-row ${activity.id === selectedActivity.id ? "is-current" : ""} ${activity.id === hoveredActivityId && !pinnedActivityId ? "is-preview" : ""}`} key={activity.id} onMouseEnter={() => setHoveredActivityId(activity.id)} onMouseLeave={() => setHoveredActivityId(null)} onFocus={() => setHoveredActivityId(activity.id)} onBlur={() => setHoveredActivityId(null)} onClick={() => selectActivity(activity.id)}><span>{activity.date ?? <CalendarIcon />}</span><strong>{activity.title}</strong><small>{activityLabels[activity.category]}{activity.application ? ` · ${activity.application}` : ""}</small></button>)}{!visibleActivities.length && <p className="workspace-empty">No matching activities.</p>}</div></section>;
  return <main className="workspace-shell"><ResizableWorkspace>{<Sidebar active={active} onChange={changeSection} />}{active === "credentials" ? <CredentialView /> : active === "about" ? <AboutView /> : active === "activities" ? <>{activityIndex}<section className="workspace-content"><ActivityDetail activity={selectedActivity} pinned={pinnedActivityId === selectedActivity.id} onViewProject={() => { if (relatedNode) { selectWork(relatedNode.id); setActive("work"); } }} /></section></> : active === "constellation" ? <>{workIndex}<section className="workspace-content"><div className="workspace-graph-view"><IntellectualConstellation selection={interestId ? { kind: "interest", id: interestId } : { kind: "work", id: selectedWork.id }} onSelect={onGraphSelect} onViewRelatedWork={() => setActive("work")} /></div></section></> : <>{workIndex}<section className="workspace-content"><WorkDetail node={selectedWork} pinned={pinnedWorkId === selectedWork.id} onInterest={(id) => { setInterestId(id); setActive("work"); }} /></section></>}</ResizableWorkspace><footer className="workspace-footer">© 2025–2026 Yun Waddy Oo</footer></main>;
}
