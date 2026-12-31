"use client";

import Link from "next/link";
import { contactEmail, githubRepositoriesUrl, linkedinUrl, youtubeUrl } from "@/data/portfolio";
import { LivingNetwork } from "@/components/living-network";

type IconName = "overview" | "research" | "projects" | "experience" | "skills" | "about" | "notes" | "cv" | "ticket" | "github" | "linkedin" | "email" | "tutoring" | "youtube";

export function Icon({ name }: { name: IconName }) {
  const common = { width: 30, height: 30, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  const paths: Record<IconName, React.ReactNode> = {
    overview: <><rect x="4" y="4" width="6" height="6" rx="1" /><rect x="14" y="4" width="6" height="6" rx="1" /><rect x="4" y="14" width="6" height="6" rx="1" /><rect x="14" y="14" width="6" height="6" rx="1" /></>,
    ticket: <><path d="M4 7a2 2 0 0 0 0 4 2 2 0 0 0 0 4v2h16v-2a2 2 0 0 0 0-4 2 2 0 0 0 0-4V5H4v2Z" /><path d="M12 5v2M12 11v2M12 17v2" /></>,
    research: <><circle cx="12" cy="12" r="3" /><path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M19.1 4.9l-2.8 2.8M7.7 16.3l-2.8 2.8" /></>,
    projects: <><path d="m8 9-3 3 3 3M16 9l3 3-3 3M14 6l-4 12" /></>,
    experience: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" /></>,
    skills: <><path d="M12 3v18M3 12h18" /><circle cx="12" cy="12" r="7" /><circle cx="12" cy="12" r="2" /></>,
    about: <><circle cx="12" cy="7" r="3" /><path d="M5 21a7 7 0 0 1 14 0" /></>,
    notes: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></>,
    cv: <><path d="M6 3h9l3 3v15H6z" /><path d="M15 3v4h4M9 12h6M9 16h6" /></>,
    github: <><path fill="currentColor" stroke="none" d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.67 1.25 3.32.96.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.76.11 3.05.73.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.39-5.25 5.67.41.35.78 1.04.78 2.1 0 1.52-.01 2.75-.01 3.12 0 .31.21.67.8.56C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5Z" /></>,
    linkedin: <><path fill="currentColor" stroke="none" d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.05-1.86-3.05-1.86 0-2.14 1.45-2.14 2.95v5.67H9.33V9h3.42v1.56h.05c.48-.9 1.64-1.86 3.37-1.86 3.6 0 4.28 2.37 4.28 5.45v6.3ZM5.32 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.1 20.45H3.54V9H7.1v11.45Z" /></>,
    email: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
    tutoring: <><path d="M3 9 12 4l9 5-9 5-9-5Z" /><path d="M7 12v4c2.8 2.2 7.2 2.2 10 0v-4M21 10v5" /></>,
    youtube: <><rect x="3" y="6" width="18" height="12" rx="3" /><path d="m10 9 5 3-5 3V9Z" /></>,
  };
  return <svg {...common}>{paths[name]}</svg>;
}

const primaryLinks: { label: string; icon: IconName; href: string }[] = [
  { label: "Research", icon: "research", href: "/research" }, { label: "Projects", icon: "projects", href: "/projects" }, { label: "Experience", icon: "experience", href: "/experience" }, { label: "About", icon: "about", href: "/about" }, { label: "Notes", icon: "notes", href: "/notes" }, { label: "CV", icon: "cv", href: "/cv" },
];

const profileLinks: { label: string; icon: IconName; href: string; disabled?: boolean }[] = [
  { label: "GitHub", icon: "github", href: githubRepositoriesUrl }, { label: "LinkedIn", icon: "linkedin", href: linkedinUrl }, { label: "Email", icon: "email", href: `mailto:${contactEmail}` }, { label: "Tutoring", icon: "tutoring", href: "/tutoring" }, { label: "YouTube", icon: "youtube", href: youtubeUrl, disabled: !youtubeUrl },
];

function HubCard({ label, icon, href, disabled }: { label: string; icon: IconName; href: string; disabled?: boolean }) {
  const content = <><Icon name={icon} /><span>{label}</span></>;
  if (disabled) return <span className="hub-card is-disabled" aria-label={`${label} link not configured`}>{content}</span>;
  return href.startsWith("/") ? <Link className="hub-card" href={href} target="_blank" rel="noreferrer">{content}</Link> : <a className="hub-card" href={href} target="_blank" rel="noreferrer">{content}</a>;
}

type Props = { onScrollToConstellation: () => void };

export function NavigationHub({ onScrollToConstellation }: Props) {
  return <section id="top" className="hub-hero">
    <LivingNetwork />
    <div className="hub-content"><p className="hub-eyebrow">COMPUTER SCIENCE / CAL POLY</p><h1>Yun Waddy Oo</h1><p className="hub-identity">Applied AI · Machine Learning · Software Systems</p><p className="hub-description">Building intelligent systems and exploring the principles behind them.</p>
      <p className="hub-label">Explore my work</p><div className="hub-card-grid primary-grid">{primaryLinks.map((link) => <HubCard {...link} key={link.label} />)}</div>
      <p className="hub-label connect-label">Connect with me</p><div className="hub-card-grid profile-grid">{profileLinks.map((link) => <HubCard {...link} key={link.label} />)}</div>
    </div>
    <div className="hub-annotation hub-annotation-left">01 / INTERCONNECTED SYSTEMS</div><div className="hub-annotation hub-annotation-right">MOVE TO EXPLORE</div><button className="hub-down" type="button" aria-label="Go to intellectual constellation" onClick={onScrollToConstellation}>↓</button>
  </section>;
}
