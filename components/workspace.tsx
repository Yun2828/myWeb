"use client";

import { Children, Fragment, isValidElement, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  activityProjectRecords, activityWorkNodes, additionalEducation, constellationInterests, constellationWork, contactEmail, credentials, education, experience, focusKeywords, githubRepositoriesUrl, linkedinUrl, openSourceContributions, portfolioActivities, projects, research, researchQuestion, sessionScoutResults, skills, teaching, youtubeUrl,
  type ActivityCategory, type CredentialCategory,
} from "@/data/portfolio";
import { IntellectualConstellation, type ConstellationSelection } from "@/components/intellectual-constellation";
import { Icon } from "@/components/navigation-hub";
import { TutoringContent } from "@/components/tutoring-content";

type Section = "overview" | "work" | "constellation" | "skills" | "credentials" | "activities" | "about" | "tutoring";
const workspaceSections: Section[] = ["overview", "work", "constellation", "skills", "credentials", "activities", "about", "tutoring"];
type WorkFilter = "all" | "research" | "ai" | "engineering";
type WorkNode = (typeof constellationWork)[number] | (typeof activityWorkNodes)[number];
const allWorkNodes = [...constellationWork, ...activityWorkNodes];
const slug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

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

function ExternalLinkIcon() {
  return <svg className="external-link-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9" /><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" /></svg>;
}

export function Sidebar({ active, onChange }: { active: Section; onChange: (section: Section) => void }) {
  const items: { id: Section; label: string; icon: "overview" | "projects" | "research" | "skills" | "about" | "cv" | "notes" | "tutoring" }[] = [
    { id: "overview", label: "Overview", icon: "overview" }, { id: "work", label: "Work", icon: "projects" }, { id: "skills", label: "Skills", icon: "skills" }, { id: "activities", label: "Activities", icon: "notes" }, { id: "credentials", label: "Credentials", icon: "cv" }, { id: "about", label: "About Yun", icon: "about" }, { id: "tutoring", label: "Tutoring", icon: "tutoring" },
  ];
  const socials = [{ label: "GitHub", icon: "github" as const, href: githubRepositoriesUrl }, { label: "LinkedIn", icon: "linkedin" as const, href: linkedinUrl }, { label: "Email", icon: "email" as const, href: `mailto:${contactEmail}` }, { label: "YouTube", icon: "youtube" as const, href: youtubeUrl, disabled: !youtubeUrl }];
  return <aside className="workspace-sidebar"><div className="workspace-identity"><Link href="/" target="_blank" rel="noreferrer">Yun Waddy Oo</Link><p>AI · Machine Learning · Software&nbsp;Engineering</p><small>Computer Science, Cal Poly</small></div><p className="workspace-label">Workspace</p><nav className="workspace-nav" aria-label="Workspace navigation">{items.map((item) => <button type="button" className={active === item.id ? "is-active" : ""} key={item.id} onClick={() => onChange(item.id)}><Icon name={item.icon} /><span>{item.label}</span></button>)}</nav><p className="workspace-label connect-label">Connect</p><div className="workspace-socials">{socials.map((item) => item.disabled ? <span className="workspace-social is-disabled" data-tooltip="Coming soon" key={item.label}><Icon name={item.icon} /><span>{item.label}</span></span> : item.href.startsWith("/") ? <Link className="workspace-social" href={item.href} target="_blank" rel="noreferrer" key={item.label}><Icon name={item.icon} /><span>{item.label}</span></Link> : <a className="workspace-social" href={item.href} target="_blank" rel="noreferrer" key={item.label}><Icon name={item.icon} /><span>{item.label}</span></a>)}</div></aside>;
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
  const informsActivity = portfolioActivities.find((activity) => activity.id === "informs-2026");
  const title = sourceTitle(source, node.label); const highlights = sourceHighlights(source); const isSessionScout = node.id === "session-scout"; const detailDate = "dates" in source ? source.dates : "status" in source ? source.status : null; const interestLabels = node.interestIds.map((interestId) => constellationInterests.find((item) => item.id === interestId)?.label).filter((label): label is string => Boolean(label)); const technologies = [...new Set(sourceTech(source).filter((technology) => !interestLabels.includes(technology)))];
  const sessionScoutStats = [{ value: "5,116", label: "Conference presentations" }, { value: "1,093", label: "Conference sessions" }, { value: "3", label: "Development team members" }, { value: "2", label: "Additional researchers funded" }];
  return <article className="workspace-detail"><div className="detail-topline"><span>{isSessionScout ? "Research · Applied AI · Software Engineering" : nodeCategoryLabel(node)}</span></div>{detailDate && <p className="detail-category">{detailDate}</p>}<h1>{title}</h1>{isSessionScout && <p className="detail-role">Technical Lead &amp; AI Researcher</p>}<p className="detail-summary">{sourceDescription(source)}</p>{isSessionScout && <div className="session-scout-stats" aria-label="Session Scout project highlights">{sessionScoutStats.map((stat) => <div className="session-scout-stat" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</div>}{isSessionScout ? <><section className="detail-section"><h2>Project Ownership &amp; Leadership</h2><p>Independently designed the system architecture, selected the technology stack, developed the project roadmap, secured research funding, recruited two researchers, and led the development team.</p></section><section className="detail-section"><h2>Engineering Contributions</h2><p>Developed semantic retrieval and ranking components, hybrid similarity scoring, document-upload functionality, and a greedy conflict-aware scheduling algorithm.</p></section><section className="detail-section"><h2>Research &amp; Evaluation</h2><p>Designed controlled experiments comparing BGE-small, MiniLM-L6, MiniLM-L12, and TF-IDF across 100 research-interest queries, investigating retrieval effectiveness and computational efficiency.</p></section></> : <section className="detail-section"><h2>My contributions</h2><p>{highlights.slice(0, 4).join(" ") || "Details are available in the related work record."}</p></section>}{isSessionScout && <section className="detail-section"><h2>Retrieval evaluation</h2><p className="detail-note">Metrics show Precision@5: the percentage of the top five recommendations judged relevant to each research-interest query. Higher is better.</p><div className="result-bars">{sessionScoutResults.map((result) => <div className="result-row" key={result.label}><span>{result.label}</span><div><i style={{ width: result.value }} /></div><strong>{result.value}</strong></div>)}</div></section>}{isSessionScout && <section className="detail-section"><h2>Research Dissemination</h2><div className="dissemination-list"><div className="dissemination-item dissemination-item--informs"><span className="dissemination-marker" aria-hidden="true" /><div className="dissemination-copy"><strong>2026 INFORMS Annual Meeting</strong><span>San Francisco, California · Sole presenter</span></div>{informsActivity?.video && <div className="dissemination-video"><ActivityMedia activity={informsActivity} videoOnly /></div>}<span className="dissemination-links"><a href="/?section=activities&activity=informs-2026" target="_blank" rel="noreferrer">View Conference Experience</a>{informsActivity?.officialConferenceUrl && <a href={informsActivity.officialConferenceUrl} target="_blank" rel="noreferrer">Official Conference Program</a>}</span></div><div><span className="dissemination-marker" aria-hidden="true" /><strong>Cal Poly AI Symposium 2026</strong><span>Sole presenter</span></div><div><span className="dissemination-marker" aria-hidden="true" /><strong>Two research manuscripts</strong><span>In preparation · First author and co-author</span></div></div></section>}<section className="detail-section"><h2>Skills</h2><div className="interest-tags">{node.interestIds.map((interestId) => { const interest = constellationInterests.find((item) => item.id === interestId); return interest ? <button type="button" key={interest.id} onClick={() => onInterest(interest.id)}>{interest.label}</button> : null; })}{technologies.map((technology) => <span className="skill-tag" key={technology}>{technology}</span>)}</div></section>{"github" in source && source.github && <div className="detail-links"><a href={source.github} target="_blank" rel="noreferrer">Repository</a></div>}</article>;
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

function ActivityMedia({ activity, videoOnly = false }: { activity: (typeof portfolioActivities)[number]; videoOnly?: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => {
      setReducedMotion(preference.matches);
      if (preference.matches) videoRef.current?.pause();
    };
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);
  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play();
    else video.pause();
  };
  return <div className={`activity-media ${activity.id === "aws-ai-summer-camp" ? "activity-media--aws" : ""} ${videoOnly ? "activity-media--video-only" : ""}`}>{activity.video && <div className="activity-video"><video ref={videoRef} src={activity.video.src} poster={activity.video.poster} autoPlay={!reducedMotion} muted loop playsInline aria-label={activity.video.alt} onPlay={() => setIsVideoPlaying(true)} onPause={() => setIsVideoPlaying(false)} /><button type="button" className="activity-video-toggle" onClick={toggleVideo} aria-label={isVideoPlaying ? "Pause presentation video" : "Play presentation video"}>{isVideoPlaying ? "Ⅱ" : "▶"}</button></div>}{!videoOnly && activity.media?.map((media) => <Image key={media.src} src={media.src} alt={media.alt} width={800} height={600} sizes="(max-width: 780px) 100vw, 50vw" />)}</div>;
}

function ActivityDetail({ activity, onViewProject, pinned }: { activity: (typeof portfolioActivities)[number]; onViewProject: () => void; pinned: boolean }) {
  const isAwsCamp = activity.id === "aws-ai-summer-camp";
  const projectLinks = <div className="detail-links">{activity.officialUrl && <a href={activity.officialUrl} target="_blank" rel="noreferrer">View Official Project Page</a>}{activity.relatedProjectId && <button type="button" onClick={onViewProject}>View related work</button>}{activity.github && <a href={activity.github} target="_blank" rel="noreferrer">GitHub</a>}{activity.devpost && <a href={activity.devpost} target="_blank" rel="noreferrer">Devpost</a>}</div>;
  return <article className={`workspace-detail activity-detail ${isAwsCamp ? "activity-detail--aws" : ""}`}><div className="detail-topline"><span>{activityLabels[activity.category]}{isAwsCamp && activity.date ? ` / ${activity.date}` : ""}</span></div>{!isAwsCamp && <p className="detail-category">{activity.date ?? "Activity"}{activity.location ? ` / ${activity.location}` : ""}</p>}<h1>{activity.title}</h1>{activity.role && <p className="activity-role">{activity.role}</p>}{activity.teamName && <p className="activity-team">Team: {activity.teamName}</p>}{activity.stats?.length ? <div className="activity-stats" aria-label={`${activity.title} statistics`}>{activity.stats.map((stat) => <div className="activity-stat" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</div> : null}<p className="detail-summary">{activity.description}</p>{activity.application && <section className="detail-section activity-project-section"><h2>Project</h2><h3>{activity.application}</h3>{activity.projectDescription && <p className="activity-project-description">{activity.projectDescription}</p>}{activity.highlights && <ul className="detail-list">{activity.highlights.map((item) => <li key={item}>{item}</li>)}</ul>}{activity.technologies?.length ? <p className="detail-tech"><span>Technology</span>{activity.technologies.join(" · ")}</p> : null}{isAwsCamp && activity.technicalDetails && <details className="activity-technical-details"><summary>Technical details</summary><p>{activity.technicalDetails}</p></details>}</section>}{!activity.application && activity.highlights?.length ? <section className="detail-section"><h2>My contributions</h2><p>{activity.highlights.slice(0, 4).join(" ")}</p></section> : null}{!isAwsCamp && activity.technologies?.length ? <section className="detail-section"><h2>Technology</h2><p className="detail-tech">{activity.technologies.join(" · ")}</p></section> : null}{projectLinks}{(activity.video || activity.media?.length) ? <section className="detail-section activity-gallery-section"><h2>Media</h2><ActivityMedia activity={activity} /></section> : null}</article>;
}

const journeyMilestones = [
  { period: "2017–2021 · Burma", title: "Where It All Began", description: "Pursued medical education at the University of Medicine 1, Yangon, before discovering my interest in technology." },
  { period: "2021–2023 · A Turning Point", title: "Choosing a Different Path", description: "Taught myself programming around frequent power outages and made the decision to leave medicine to pursue computer science." },
  { period: "2023–2025 · Mt. San Antonio College", title: "Finding My Direction", description: "Moved to the United States as a first-generation international student without a clear academic roadmap. Navigated an unfamiliar education system, balanced employment with full-time coursework, and earned an associate degree in mathematics with honors." },
  { period: "2025–Present · Cal Poly", title: "Creating My Own Opportunities", description: "Transferred to Cal Poly, led software development for an Abbott industry project, collaborated with AWS DxHub, contributed to open-source software, and pursued machine learning research." },
  { period: "2026 · Research & Leadership", title: "From Learning to Leading", description: "Independently designed Session Scout's architecture, secured research funding, recruited and led a team, and presented at INFORMS. Developed my own syllabus and established a faculty-supervised independent study." },
  { period: "2021–Present · Ongoing Commitment", title: "Creating Opportunities for Others", description: "Mentored 200+ Burmese students and built educational resources and collaborative learning communities." },
  { period: "The Road Ahead", title: "Still Creating My Own Path", description: "Advance AI research, build efficient and reliable intelligent systems, and continue creating opportunities for others through education, research, and mentorship." },
];


function JourneyTimeline() {
  const paneRef = useRef<HTMLElement>(null);
  const [visibleMilestones, setVisibleMilestones] = useState<Set<number>>(() => new Set([0]));
  const [activeMilestone, setActiveMilestone] = useState(0);
  const [progress, setProgress] = useState(0);
  const [motionReady, setMotionReady] = useState(false);

  useEffect(() => {
    const pane = paneRef.current;
    if (!pane) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = Array.from(pane.querySelectorAll<HTMLElement>(".journey-timeline-item"));
    if (reducedMotion) {
      setVisibleMilestones(new Set(items.map((_, index) => index)));
      setActiveMilestone(0);
    } else {
      setMotionReady(true);
    }
    const updateProgress = () => {
      const paneRect = pane.getBoundingClientRect();
      const activationLine = paneRect.top + pane.clientHeight * .55;
      const activationPosition = pane.scrollTop + activationLine - paneRect.top;
      const line = pane.querySelector<HTMLElement>(".journey-line");
      const lineTop = line ? line.getBoundingClientRect().top - paneRect.top + pane.scrollTop : 0;
      const lineHeight = line?.offsetHeight ?? 0;
      const nextProgress = lineHeight > 0 ? Math.min(1, Math.max(0, (activationPosition - lineTop) / lineHeight)) : 0;
      setProgress(nextProgress);
      let nextActiveMilestone = 0;
      items.forEach((item, index) => {
        const itemPosition = item.getBoundingClientRect().top - paneRect.top + pane.scrollTop;
        if (itemPosition <= activationPosition) nextActiveMilestone = index;
      });
      setActiveMilestone(nextActiveMilestone);
    };
    updateProgress();
    pane.addEventListener("scroll", updateProgress, { passive: true });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const index = Number((entry.target as HTMLElement).dataset.index);
        setVisibleMilestones((current) => {
          const next = new Set(current);
          if (entry.isIntersecting) next.add(index);
          else next.delete(index);
          return next;
        });
      });
    }, { root: pane, threshold: 0.18, rootMargin: "-8% 0px -16%" });
    items.forEach((item) => observer.observe(item));
    return () => { pane.removeEventListener("scroll", updateProgress); observer.disconnect(); };
  }, []);

  return <section className="about-constellation-pane journey-pane" ref={paneRef}><div className="journey-content"><div className="about-constellation-header"><h2>How I Create My Own Path</h2></div><div className={`journey-timeline ${motionReady ? "is-motion-ready" : ""}`}><div className="journey-line" aria-hidden="true"><span style={{ transform: `scaleY(${progress})` }} /></div>{journeyMilestones.map((milestone, index) => <article className={`journey-timeline-item ${visibleMilestones.has(index) ? "is-visible" : ""}`} data-index={index} key={milestone.title}><span className={`journey-marker ${index < activeMilestone ? "is-complete" : ""} ${activeMilestone === index ? "is-active" : ""}`} aria-hidden="true" /><div className="journey-entry"><p className="journey-period">{milestone.period}</p><h3>{milestone.title}</h3><p>{milestone.description}</p></div></article>)}</div></div></section>;
}

function AboutView() {
  return <ResizableWorkspace storageKey="yunwaddyoo-about-panes" defaultWidths={[40, 60]}><section className="about-profile-pane"><div className="about-profile-inner"><h1>About Yun</h1><div className="about-role-tags" aria-label="Roles"><span>Computer Science Student</span><span>AI Researcher</span><span>Software Developer</span><span>Educator</span></div><p className="about-description">I&apos;m curious about how intelligent systems learn, reason, and represent information. I enjoy exploring the mathematical foundations behind technology, building software, and creating opportunities for others to learn and grow.</p><section className="about-subsection"><p className="about-kicker">Education</p><div className="about-education-item"><strong>B.S. Computer Science</strong><span>{education.school}</span><small>Expected {education.expectedGraduation}</small></div><div className="about-education-item"><strong>{additionalEducation.degree}</strong><span>{additionalEducation.school}</span><small>June 2025</small></div></section></div></section><JourneyTimeline /></ResizableWorkspace>;
}

const normalizeTechnology = (value: string) => value.toLowerCase().replace(/^google\s+/, "").trim();

function SkillsView({ onOpenWork, onOpenActivity }: { onOpenWork: (id: string) => void; onOpenActivity: (id: string) => void }) {
  const [query, setQuery] = useState("");
  const [selectedTechnology, setSelectedTechnology] = useState("Python");
  useEffect(() => {
    const syncSkill = () => {
      const params = new URLSearchParams(window.location.search);
      if (params.get("section") !== "skills") return;
      const skill = params.get("skill");
      if (skill && skills.some((group) => group.values.includes(skill))) setSelectedTechnology(skill);
      else setSelectedTechnology("Python");
    };
    syncSkill();
    window.addEventListener("popstate", syncSkill);
    return () => window.removeEventListener("popstate", syncSkill);
  }, []);
  const selectTechnology = (value: string) => { setSelectedTechnology(value); window.history.pushState({}, "", `/?section=skills&skill=${encodeURIComponent(value)}`); };
  const normalizedQuery = query.trim().toLowerCase();
  const visibleGroups = skills.map((group) => ({ ...group, values: group.values.filter((value) => !normalizedQuery || value.toLowerCase().includes(normalizedQuery)) })).filter((group) => group.values.length);
  const selectedKey = normalizeTechnology(selectedTechnology);
  const relatedWork = allWorkNodes.filter((node) => { const source = sourceFor(node); return source && sourceTech(source).some((technology) => normalizeTechnology(technology) === selectedKey); });
  const relatedActivities = portfolioActivities.filter((activity) => activity.technologies?.some((technology) => normalizeTechnology(technology) === selectedKey));
  const selectedGroup = skills.find((group) => group.values.includes(selectedTechnology));
  const selectedSource = relatedWork.length ? sourceFor(relatedWork[0]) : null;
  const selectedActivity = relatedActivities[0];
  const selectedEvidence = selectedSource ? sourceHighlights(selectedSource)[0] ?? sourceDescription(selectedSource) : selectedActivity ? selectedActivity.highlights?.[0] ?? selectedActivity.description : "This skill is listed in the technical inventory without a linked portfolio record yet.";
  const totalSkills = skills.reduce((total, group) => total + group.values.length, 0);
  const visibleSkillCount = visibleGroups.reduce((total, group) => total + group.values.length, 0);

  return <ResizableWorkspace storageKey="yunwaddyoo-skills-panes" defaultWidths={[58, 42]}><section className="workspace-index skills-index-pane" aria-labelledby="skills-index-heading"><div className="index-heading"><div><p className="content-kicker">Technical Expertise</p><h2 id="skills-index-heading">Skills</h2></div><span>{normalizedQuery ? `${visibleSkillCount} / ${totalSkills}` : `${totalSkills} skills`}</span></div><label className="workspace-search"><span aria-hidden="true">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a skill..." aria-label="Find a skill" /></label><div className="skills-index-categories">{visibleGroups.map((group) => <section className="skills-index-category" key={group.name}><h3>{group.name}</h3><div className="skills-tag-list">{group.values.map((value) => <button type="button" className={selectedTechnology === value ? "is-selected" : ""} aria-pressed={selectedTechnology === value} onClick={() => selectTechnology(value)} key={value}>{value}</button>)}</div></section>)}{!visibleGroups.length && <p className="workspace-empty">No technologies match “{query}”.</p>}</div></section><section className="workspace-content skills-detail-pane" aria-live="polite"><article className="workspace-detail"><div className="detail-topline"><span>{selectedGroup?.name ?? "Technical skill"}</span></div><h1>{selectedTechnology}</h1><p className="detail-summary">{selectedEvidence}</p>{relatedWork.length ? <section className="detail-section"><h2>Related work</h2><div className="skills-detail-links">{relatedWork.map((node) => { const source = sourceFor(node); if (!source) return null; const evidence = sourceHighlights(source)[0] ?? sourceDescription(source); return <Link className="skills-detail-link" href={`/?section=work&project=${node.id}`} onClick={(event) => { event.preventDefault(); onOpenWork(node.id); }} key={node.id}><strong>{sourceTitle(source, node.label)}</strong><small>{nodeCategoryLabel(node)}</small>{evidence && <span>{evidence}</span>}<ExternalLinkIcon /></Link>; })}</div></section> : null}{relatedActivities.length ? <section className="detail-section"><h2>Related activities</h2><div className="skills-detail-links">{relatedActivities.map((activity) => { const evidence = activity.highlights?.[0] ?? activity.description; return <Link className="skills-detail-link" href={`/?section=activities&activity=${activity.id}`} onClick={(event) => { event.preventDefault(); onOpenActivity(activity.id); }} key={activity.id}><strong>{activity.title}</strong><small>{activityLabels[activity.category]}{activity.application ? ` · ${activity.application}` : ""}</small>{evidence && <span>{evidence}</span>}<ExternalLinkIcon /></Link>; })}</div></section> : null}</article></section></ResizableWorkspace>;
}

function OverviewView({ onWork, onAbout, onSessionScout, onAccessibility, onResearchStudy, onGoogleIO, onSkills }: { onWork: () => void; onAbout: () => void; onSessionScout: () => void; onAccessibility: () => void; onResearchStudy: () => void; onGoogleIO: () => void; onSkills: () => void }) {
  const [selection, setSelection] = useState<ConstellationSelection>(null);
  const accomplishments = [
    { icon: "ticket" as const, title: "Google I/O - Invited Attendee", date: "2026", description: "Invited to attend Google's invitation-only, in-person flagship developer conference in Mountain View, California.", action: onGoogleIO },
    { icon: "research" as const, title: "Cal Poly Research", date: "2026", description: "Secured research funding, recruited two undergraduate researchers, and led the development of Session Scout.", action: onSessionScout },
    { icon: "notes" as const, title: "INFORMS Annual Meeting", date: "2026", description: "Presented our AI research as the sole presenter at an international conference in San Francisco.", action: onSessionScout },
    { icon: "overview" as const, title: "Cal Poly × AWS DxHub", date: "2026", description: "Collaborated on an AI-powered accessibility dashboard covering 4,000+ university courses.", action: onAccessibility },
    { icon: "experience" as const, title: "Abbott × Society of Women Engineers", date: "2025–2026", description: "Led software development for an Arduino-based medical-device mechanism.", href: "/experience" },
    { icon: "notes" as const, title: "Independent Research Study", date: "2026", description: "Designed my own syllabus, approached several professors, and established faculty-supervised study in neural representation learning.", action: onResearchStudy },
    { icon: "tutoring" as const, title: "Education & Mentorship", date: "2021–Present", description: "Mentored 200+ Burmese students and developed educational resources and collaborative learning communities.", href: "/tutoring" },
  ];
  const expertise = ["AI & Machine Learning", "Generative AI & LLMs", "Full-Stack Engineering", "Cloud Architecture & DevOps", "Databases & Vector Retrieval", "Research & Evaluation"];
  return <section className="overview-pane"><div className="overview-inner"><div className="overview-hero"><header className="overview-introduction"><p className="overview-kicker">COMPUTER SCIENCE · CAL POLY</p><h1>Hi, I&apos;m Yun!</h1><p className="overview-identity">AI Researcher · Software Engineer · Lifelong Learner</p><p className="overview-quote"><em>&quot;I see limitations as opportunities to think differently.&quot;</em></p><p className="overview-journey">I enjoy understanding why things work, building something from what I learn, and sharing that knowledge with others.</p><nav className="overview-links" aria-label="Overview navigation"><button type="button" onClick={onAbout}>Read My Journey</button><button type="button" onClick={onWork}>Explore My Work</button></nav></header><div className="overview-mental-map"><IntellectualConstellation selection={selection} onSelect={setSelection} onViewRelatedWork={onWork} subtitle="" showPanel={false} /></div></div><section className="overview-accomplishments" aria-labelledby="selected-accomplishments"><div className="overview-section-heading"><h2 id="selected-accomplishments">Selected Accomplishments</h2></div><div className="accomplishment-list">{accomplishments.map((item) => { const content = <><span className="accomplishment-icon"><Icon name={item.icon} /></span><span className="accomplishment-copy"><strong>{item.title}</strong><span>{item.description}</span></span><time>{item.date}</time></>; return item.href ? <Link className="accomplishment-row" href={item.href} target="_blank" rel="noreferrer" key={item.title}>{content}</Link> : <button className="accomplishment-row" type="button" onClick={item.action} key={item.title}>{content}</button>; })}</div></section><section className="overview-expertise" aria-labelledby="technical-expertise"><div className="overview-section-heading"><h2 id="technical-expertise">Technical Expertise</h2><span>Selected areas of practice</span></div><div className="overview-expertise-list">{expertise.map((item) => <span key={item}>{item}</span>)}</div><Link className="overview-expertise-link" href="/?section=skills" onClick={(event) => { event.preventDefault(); onSkills(); }}>Explore All Technical Skills ↗</Link></section></div></section>;
}

export function Workspace() {
  const [locationReady, setLocationReady] = useState(false);
  const [active, setActive] = useState<Section>("overview"); const [workFilter, setWorkFilter] = useState<WorkFilter>("all"); const [query, setQuery] = useState(""); const [interestId, setInterestId] = useState<string | null>(null); const [hoveredWorkId, setHoveredWorkId] = useState<string | null>(null); const [selectedWorkId, setSelectedWorkId] = useState("session-scout"); const [pinnedWorkId, setPinnedWorkId] = useState<string | null>("session-scout");
  const [activityFilter, setActivityFilter] = useState<ActivityCategory | "all">("all"); const [activityQuery, setActivityQuery] = useState(""); const [hoveredActivityId, setHoveredActivityId] = useState<string | null>(null); const [selectedActivityId, setSelectedActivityId] = useState("informs-2026"); const [pinnedActivityId, setPinnedActivityId] = useState<string | null>("informs-2026");
  useIsomorphicLayoutEffect(() => {
    const syncLocation = () => {
      const params = new URLSearchParams(window.location.search);
      const section = params.get("section") as Section | null;
      const hash = window.location.hash.replace("#", "");
      if (hash === "work" || hash === "projects") setActive("work");
      else if (section && workspaceSections.includes(section)) setActive(section);
      else if (!hash && !section) setActive("overview");
      const project = params.get("project");
      if (section === "work" && project && allWorkNodes.some((node) => node.id === project)) { setSelectedWorkId(project); setPinnedWorkId(project); }
      const activity = params.get("activity");
      if (section === "activities" && activity && portfolioActivities.some((item) => item.id === activity)) { setSelectedActivityId(activity); setPinnedActivityId(activity); }
      setLocationReady(true);
    };
    syncLocation();
    window.addEventListener("hashchange", syncLocation);
    window.addEventListener("popstate", syncLocation);
    return () => { window.removeEventListener("hashchange", syncLocation); window.removeEventListener("popstate", syncLocation); };
  }, []);
  const visibleWork = useMemo(() => { const normalized = query.trim().toLowerCase(); return allWorkNodes.filter((node) => { const source = sourceFor(node); if (!source) return false; const categoryMatch = workFilter === "all" || nodeCategory(node) === workFilter; const interestMatch = !interestId || node.interestIds.includes(interestId); const haystack = [node.label, sourceDescription(source), sourceTech(source).join(" "), sourceHighlights(source).join(" ")].join(" ").toLowerCase(); return categoryMatch && interestMatch && (!normalized || normalized.split(/\s+/).every((term) => haystack.includes(term))); }); }, [interestId, query, workFilter]);
  const visibleActivities = useMemo(() => { const normalized = activityQuery.trim().toLowerCase(); return portfolioActivities.filter((activity) => { const categoryMatch = activityFilter === "all" || activity.category === activityFilter; const haystack = [activity.title, activity.description, activity.application ?? "", activityLabels[activity.category]].join(" ").toLowerCase(); return categoryMatch && (!normalized || normalized.split(/\s+/).every((term) => haystack.includes(term))); }); }, [activityFilter, activityQuery]);
  const selectedWork = allWorkNodes.find((node) => node.id === (hoveredWorkId && !pinnedWorkId ? hoveredWorkId : pinnedWorkId ?? selectedWorkId)) ?? visibleWork[0] ?? allWorkNodes[0]; const selectedActivity = visibleActivities.find((item) => item.id === (hoveredActivityId && !pinnedActivityId ? hoveredActivityId : pinnedActivityId ?? selectedActivityId)) ?? visibleActivities[0] ?? portfolioActivities[0];
  useEffect(() => { if (active !== "work" && active !== "constellation") return; if (!visibleWork.some((node) => node.id === pinnedWorkId)) { const next = visibleWork[0]?.id ?? null; setPinnedWorkId(next); setSelectedWorkId(next ?? ""); } }, [active, pinnedWorkId, visibleWork]);
  useEffect(() => { if (active !== "activities") return; if (!visibleActivities.some((item) => item.id === pinnedActivityId)) { const next = visibleActivities[0]?.id ?? null; setPinnedActivityId(next); setSelectedActivityId(next ?? ""); } }, [active, pinnedActivityId, visibleActivities]);
  const selectWork = (id: string, pin = true) => { setSelectedWorkId(id); if (pin) { setPinnedWorkId(id); const section = active === "constellation" ? "constellation" : "work"; window.history.pushState({}, "", `/?section=${section}&project=${id}`); } }; const selectActivity = (id: string, pin = true) => { setSelectedActivityId(id); if (pin) { setPinnedActivityId(id); window.history.pushState({}, "", `/?section=activities&activity=${id}`); } }; const onGraphSelect = (selection: ConstellationSelection) => { if (!selection) { setInterestId(null); return; } if (selection.kind === "interest") setInterestId(selection.id); else selectWork(selection.id); }; const changeSection = (section: Section) => { setActive(section); setInterestId(null); setHoveredWorkId(null); setHoveredActivityId(null); window.history.pushState({}, "", section === "overview" ? "/" : `/?section=${section}`); };
  const relatedNode = selectedActivity.relatedProjectId ? allWorkNodes.find((node) => node.id === selectedActivity.relatedProjectId || slug(node.label) === selectedActivity.relatedProjectId) : undefined;
  const workIndex = <section className="workspace-index"><div className="index-heading"><div><p className="content-kicker">{interestId ? "Related work" : "Work"}</p><h2>{interestId ? constellationInterests.find((item) => item.id === interestId)?.label : "All work"}</h2></div><span>{visibleWork.length} items</span></div><label className="workspace-search"><span aria-hidden="true">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search work..." aria-label="Search work" /></label><div className="workspace-filters">{(["all", "research", "ai", "engineering"] as WorkFilter[]).map((item) => <button type="button" className={workFilter === item ? "is-active" : ""} key={item} onClick={() => setWorkFilter(item)}>{item === "ai" ? "AI / Machine Learning" : item === "engineering" ? "Software Engineering" : item[0].toUpperCase() + item.slice(1)}</button>)}</div>{interestId && <button className="clear-interest" type="button" onClick={() => setInterestId(null)}>Clear interest filter</button>}<div className="project-index-list">{visibleWork.map((node) => { const source = sourceFor(node); if (!source) return null; const current = node.id === selectedWork.id; const preview = node.id === hoveredWorkId && !pinnedWorkId; return <button type="button" className={`project-index-row ${current ? "is-current" : ""} ${preview ? "is-preview" : ""}`} key={node.id} onMouseEnter={() => setHoveredWorkId(node.id)} onMouseLeave={() => setHoveredWorkId(null)} onFocus={() => setHoveredWorkId(node.id)} onBlur={() => setHoveredWorkId(null)} onClick={() => selectWork(node.id)}><strong>{node.label}</strong><span>{sourceTech(source).join(" · ")}</span></button>; })}{!visibleWork.length && <p className="workspace-empty">No matching work. Clear a filter or try another search.</p>}</div></section>;
  const activityIndex = <section className="workspace-index"><div className="index-heading"><div><p className="content-kicker">Activities</p><h2>Beyond the Classroom</h2></div><span>{visibleActivities.length} items</span></div><label className="workspace-search"><span aria-hidden="true">⌕</span><input value={activityQuery} onChange={(event) => setActivityQuery(event.target.value)} placeholder="Search activities..." aria-label="Search activities" /></label><div className="workspace-filters">{(["all", "conference", "presentation", "hackathon", "program", "community"] as const).map((item) => <button type="button" className={activityFilter === item ? "is-active" : ""} key={item} onClick={() => setActivityFilter(item)}>{item === "all" ? "All" : activityLabels[item]}</button>)}</div><div className="activity-index-list">{visibleActivities.map((activity) => <button type="button" className={`activity-index-row ${activity.id === selectedActivity.id ? "is-current" : ""} ${activity.id === hoveredActivityId && !pinnedActivityId ? "is-preview" : ""}`} key={activity.id} onMouseEnter={() => setHoveredActivityId(activity.id)} onMouseLeave={() => setHoveredActivityId(null)} onFocus={() => setHoveredActivityId(activity.id)} onBlur={() => setHoveredActivityId(null)} onClick={() => selectActivity(activity.id)}><span>{activity.date ?? <CalendarIcon />}</span><strong>{activity.title}</strong><small>{activityLabels[activity.category]}{activity.application ? ` · ${activity.application}` : ""}</small></button>)}{!visibleActivities.length && <p className="workspace-empty">No matching activities.</p>}</div></section>;
  return <main className="workspace-shell" style={locationReady ? undefined : { visibility: "hidden" }}><ResizableWorkspace>{<Sidebar active={active} onChange={changeSection} />}{active === "overview" ? <OverviewView onAbout={() => changeSection("about")} onWork={() => changeSection("work")} onSkills={() => changeSection("skills")} onSessionScout={() => { selectWork("session-scout"); setActive("work"); }} onAccessibility={() => { selectWork("accessibility-vpat-assessment"); setActive("work"); }} onResearchStudy={() => { selectWork("neural-representation-learning"); setActive("work"); }} onGoogleIO={() => { setActivityFilter("all"); setActivityQuery(""); selectActivity("google-io-2026"); setActive("activities"); }} /> : active === "skills" ? <SkillsView onOpenWork={(id) => { selectWork(id); setActive("work"); }} onOpenActivity={(id) => { selectActivity(id); setActive("activities"); }} /> : active === "credentials" ? <CredentialView /> : active === "about" ? <AboutView /> : active === "tutoring" ? <TutoringContent /> : active === "activities" ? <>{activityIndex}<section className="workspace-content"><ActivityDetail activity={selectedActivity} pinned={pinnedActivityId === selectedActivity.id} onViewProject={() => { if (relatedNode) { selectWork(relatedNode.id); setActive("work"); } }} /></section></> : active === "constellation" ? <>{workIndex}<section className="workspace-content"><div className="workspace-graph-view"><IntellectualConstellation selection={interestId ? { kind: "interest", id: interestId } : { kind: "work", id: selectedWork.id }} onSelect={onGraphSelect} onViewRelatedWork={() => setActive("work")} /></div></section></> : <>{workIndex}<section className="workspace-content"><WorkDetail node={selectedWork} pinned={pinnedWorkId === selectedWork.id} onInterest={(id) => { setInterestId(id); setActive("work"); }} /></section></>}</ResizableWorkspace><footer className="workspace-footer">© 2025–2026 Yun Waddy Oo</footer></main>;
}
