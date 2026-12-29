import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const baseUrl = process.env.QA_BASE_URL ?? "http://localhost:3000";

async function getPage(path) {
  const response = await fetch(`${baseUrl}${path}`);
  const html = await response.text();
  assert.equal(response.status, 200, `${path} should return 200`);
  assert.match(response.headers.get("content-type") ?? "", /text\/html/, `${path} should return HTML`);
  return html;
}

test("main pages return HTML with the global stylesheet", async () => {
  const paths = ["/", "/about", "/activities", "/credentials", "/projects", "/research", "/experience", "/notes", "/cv", "/tutoring"];
  const pages = await Promise.all(paths.map((path) => getPage(path)));
  const cssPaths = [...new Set(pages.flatMap((html) => [...html.matchAll(/\/_next\/static\/css\/[^\"']+\.css/g)].map((match) => match[0])))];

  assert.ok(cssPaths.length > 0, "pages should reference at least one CSS asset");
  for (const cssPath of cssPaths) {
    const response = await fetch(`${baseUrl}${cssPath}`);
    assert.equal(response.status, 200, `${cssPath} should return 200`);
    assert.match(response.headers.get("content-type") ?? "", /text\/css/, `${cssPath} should return CSS`);
  }
});

test("Overview contains the current hero and mental map", async () => {
  const html = await getPage("/?section=overview");

  assert.match(html, /Hi, I(?:&#x27;|&apos;|')m Yun!/);
  assert.match(html, /I see limitations as opportunities to think differently/);
  assert.match(html, /Yun(?:&#x27;|&apos;|')s Mental Map/);
  assert.match(html, /Selected Accomplishments/);
  assert.doesNotMatch(html, /WHAT DRIVES ME/);
  assert.doesNotMatch(html, /I(?:&apos;|')m a computer science student at Cal Poly\./);
});

test("About and Activities retain their page-specific headings", async () => {
  await getPage("/?section=about");
  await getPage("/?section=activities");
  const workspaceSource = await readFile("components/workspace.tsx", "utf8");
  const portfolioSource = await readFile("data/portfolio.ts", "utf8");

  assert.match(workspaceSource, /How I Create My Own Path/);
  assert.match(workspaceSource, /journey-timeline/);
  assert.match(workspaceSource, /Beyond the Classroom/);
  assert.match(workspaceSource, /label: "Activities"/);
  assert.match(portfolioSource, /Selected Participant/);
  assert.match(portfolioSource, /Selected Participant & Project Presenter/);
  assert.match(portfolioSource, /1,000\+/);
  assert.match(portfolioSource, /68/);
  assert.match(portfolioSource, /Selected through a competitive CSU-wide application process/);
  assert.match(portfolioSource, /five-person team spanning computer science, biological science, and social science/);
  assert.match(portfolioSource, /Developed and presented an AI-assisted VPAT assessment solution for Sonoma State University/);
  assert.match(portfolioSource, /AI-Assisted Accessibility Assessment/);
  assert.match(portfolioSource, /Automated document extraction and accessibility scoring/);
  assert.match(workspaceSource, /activity-detail--aws/);
  assert.match(workspaceSource, /Technical details/);
  assert.match(workspaceSource, /View Official Project Page/);
  assert.match(portfolioSource, /extracts VPAT content from PDF, DOCX, and plain-text files/);
  assert.match(workspaceSource, /activity\.projectDescription/);
  assert.match(portfolioSource, /dxhub\.calpoly\.edu\/ai-summer-camp-archive/);
  assert.match(workspaceSource, /View Official Project Page/);
  assert.match(portfolioSource, /informs-presentation\.mp4/);
  assert.match(portfolioSource, /informs-cal-poly-group\.jpg/);
  assert.match(workspaceSource, /autoPlay=\{!reducedMotion\}/);
  assert.match(workspaceSource, /muted loop playsInline/);
  assert.match(workspaceSource, /Pause presentation video/);
  assert.match(workspaceSource, /section=\$\{section\}&project=\$\{id\}/);
  assert.match(workspaceSource, /section=activities&activity=\$\{id\}/);
  assert.match(workspaceSource, /params\.get\("section"\)/);
  assert.match(workspaceSource, /useIsomorphicLayoutEffect/);
  assert.match(workspaceSource, /locationReady/);
  assert.match(workspaceSource, /hash === "work" \|\| hash === "projects"\) setActive\("work"\)/);
  assert.match(workspaceSource, /View Conference Experience/);
  assert.match(portfolioSource, /officialConferenceUrl/);
  assert.match(portfolioSource, /InformsAnnual2026\/Itinerary\/PresentationDetail\.aspx\?evdid=1169/);
});
