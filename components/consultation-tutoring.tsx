"use client";

import { useRouter } from "next/navigation";
import { ResizableWorkspace, Sidebar } from "@/components/workspace";
import { TutoringContent } from "@/components/tutoring-content";

export function ConsultationTutoring() {
  const router = useRouter();
  return <main className="workspace-shell consultation-page"><ResizableWorkspace storageKey="yunwaddyoo-tutoring-panes"><Sidebar active="tutoring" onChange={(section) => { if (section !== "tutoring") router.push(`/?section=${section}`); }} /><TutoringContent /></ResizableWorkspace></main>;
}
