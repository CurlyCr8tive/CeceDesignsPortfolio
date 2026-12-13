import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Link } from "wouter";
import heroImage from "@assets/fef-student-success.jpg";
import attendanceImage from "@assets/fef-attendance.jpg";
import curriculumImage from "@assets/fef-curriculum-planner.jpg";
import scoreEntryImage from "@assets/fef-score-entry.jpg";
import progressImage from "@assets/fef-student-progress.jpg";

const FIGMA_URL = "https://www.figma.com/design/Q5cswt7xbJITZCYcXjBisi";

const stats = [
  { value: "104", label: "of the project's 272 commits" },
  { value: "23", label: "merged pull requests" },
  { value: "3", label: "usability sessions with the lead instructor" },
  { value: "94", label: "enrollments syncing to Salesforce, no duplicates" },
];

const screens = [
  {
    image: attendanceImage,
    title: "Attendance",
    body: "Instructors mark each student in one tap per session. After testing with the lead instructor, I extended the Reason Absent options to Late and Unexcused, made a failed save roll back instead of showing data that never saved, and fixed a save conflict that fired on nearly every page load.",
  },
  {
    image: curriculumImage,
    title: "Curriculum Planner",
    body: "Rubrics for 13 assignments across five career competencies. I added copying from an existing curriculum and a warning before editing one that other cohorts share. I also compared the rubric against the instructor's source PDF and corrected 11 of 65 cells whose text had drifted.",
  },
  {
    image: scoreEntryImage,
    title: "Score Entry",
    body: "Instructors score each student 1–5 on every competency, with the rubric and the student's survey answers beside the buttons. I added a Clear scores option to the scoring window and removed 7,670 leftover demo scores so real cohorts started clean.",
  },
  {
    image: progressImage,
    title: "Student Progress",
    body: "Each student's growth against the Proficient line. I reworked the chart so the whole semester shows on the axis, the baseline sits on the y-axis, empty states explain themselves, and the scale caption reads clearly.",
  },
];

export default function FefCareerLabCaseStudy() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-20 md:py-32">
        <Link href="/">
          <Button variant="ghost" className="mb-8 hover-elevate active-elevate-2" data-testid="button-back">
            <ArrowLeft className="mr-2 w-4 h-4" />
            Back to Portfolio
          </Button>
        </Link>

        <p className="text-sm font-bold uppercase tracking-widest text-primary mb-4">Food Education Fund × Pursuit</p>
        <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-foreground">
          Career Lab Learning Management System
        </h1>

        <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
          A platform for Food Education Fund's Career Lab instructors to take attendance, score students on five career competencies, and catch students who are falling behind, with Salesforce kept in sync.
        </p>

        <img
          src={heroImage}
          alt="Student Success Dashboard showing cohort progress and at-risk flags (sample data)"
          className="w-full rounded-xl shadow-lg mb-3 border border-border"
        />
        <p className="text-sm text-muted-foreground mb-12">
          Screens recreated from the running app. All student names and scores are invented sample data.
        </p>

        <div className="grid md:grid-cols-4 gap-8 mb-16">
          <div>
            <h3 className="font-bold mb-2 text-foreground">Role</h3>
            <p className="text-muted-foreground">UX/UI Builder (Builder 2)</p>
          </div>
          <div>
            <h3 className="font-bold mb-2 text-foreground">Timeline</h3>
            <p className="text-muted-foreground">Aug – Nov 2026</p>
          </div>
          <div>
            <h3 className="font-bold mb-2 text-foreground">Team</h3>
            <p className="text-muted-foreground">Lead builder Ethan Davey, FEF program staff</p>
          </div>
          <div>
            <h3 className="font-bold mb-2 text-foreground">Stack</h3>
            <p className="text-muted-foreground">React, Supabase, Netlify, Salesforce, Claude Code</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {stats.map((s) => (
            <div key={s.label} className="rounded-xl border border-border bg-card p-5">
              <p className="text-3xl font-serif font-bold text-primary">{s.value}</p>
              <p className="text-sm text-muted-foreground leading-snug mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <section className="mb-12">
            <h2 className="text-3xl font-serif font-bold mb-4 text-foreground">The Problem</h2>
            <p className="text-muted-foreground leading-relaxed">
              Career Lab instructors tracked attendance and assessments in spreadsheets, separate from the Salesforce records FEF reports from. Scores lived in a separate tracker for each class, and there was no single view of which students were slipping. The program needed one place to record the work and see progress, without creating more data entry.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-serif font-bold mb-4 text-foreground">My Role</h2>
            <p className="text-muted-foreground leading-relaxed">
              I joined as the second builder on a project led by Ethan Davey. I owned attendance, curriculum planning, score entry and the student progress views, ran usability sessions with the lead instructor, and built the Salesforce roster sync. I built with AI coding tools; my part was deciding what to build, testing it against how instructors actually work, and making the calls on data rules and edge cases.
            </p>
          </section>
        </div>

        <section className="mb-16">
          <h2 className="text-3xl font-serif font-bold mb-8 text-foreground">What I Built</h2>
          <div className="flex flex-col gap-14">
            {screens.map((s) => (
              <div key={s.title}>
                <img
                  src={s.image}
                  alt={`${s.title} screen (sample data)`}
                  className="w-full rounded-xl shadow-md border border-border mb-5"
                  loading="lazy"
                />
                <h3 className="text-2xl font-serif font-bold mb-2 text-foreground">{s.title}</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <section className="mb-12">
            <h2 className="text-3xl font-serif font-bold mb-4 text-foreground">Testing With the Instructor</h2>
            <p className="text-muted-foreground leading-relaxed">
              I walked the lead instructor through cohort setup, roster changes, attendance and the Curriculum Planner over Zoom, then wrote up each finding with a fix. One session surfaced a roster that showed zero students. I traced it to a database change that had been written but never applied, applied it, and flagged the pattern so the team could check for the same gap elsewhere.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-serif font-bold mb-4 text-foreground">Key Decisions</h2>
            <ul className="space-y-4 text-muted-foreground">
              <li><strong>Salesforce wins on clear cases; disagreements wait for a person.</strong> When the class roster in Salesforce and the app disagree, clear changes apply automatically. Anything ambiguous goes to the instructor in a single review email instead of being changed silently.</li>
              <li><strong>Never drop a student who is still showing up.</strong> If Salesforce marks a student as dropped but they attended or were scored after that date, the sync reports it rather than removing them.</li>
              <li><strong>Each teacher's summary covers only their own classes.</strong> The weekly summary email had no scheduler and bundled every cohort into one message. I scoped it to the signed-in teacher and set up an hourly schedule, then confirmed it firing in production.</li>
              <li><strong>Every database change ships with a way back.</strong> Each change was written as a reviewed migration with a rollback script before it touched production.</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-serif font-bold mb-4 text-foreground">Outcome</h2>
            <p className="text-muted-foreground leading-relaxed">
              The platform runs against FEF's production Salesforce, with 4 live classes and 94 enrollments syncing without duplicates. Instructors record attendance and scores in one place, and the at-risk view flags missed sessions, missing work and low completion before a student falls too far behind.
            </p>
          </section>

          <div className="flex flex-wrap gap-4 pt-8">
            <Button asChild size="lg" className="rounded-full">
              <a href={FIGMA_URL} target="_blank" rel="noopener noreferrer" data-testid="link-figma">
                View Figma File <ExternalLink className="ml-2 w-4 h-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full">
              <Link href="/" data-testid="link-back-bottom">
                More Projects
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
