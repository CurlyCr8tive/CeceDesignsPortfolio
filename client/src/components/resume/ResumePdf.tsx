/**
 * Downloadable PDF resume, built from client/src/data/resume.ts.
 * This module (and @react-pdf/renderer) is only loaded when someone clicks
 * "Download PDF", so it adds nothing to the normal page load.
 */
import { Document, Page, View, Text, Link, Svg, Path, Rect, StyleSheet, Font, pdf } from "@react-pdf/renderer";
import {
  profile,
  summary,
  skills,
  experience,
  education,
  featuredBuilds,
  featuredDesigns,
  portfolioUrlWithRef,
  RESUME_PDF_FILENAME,
  type FeaturedItem,
} from "@/data/resume";
import { qrPath } from "@/lib/qr";

// Never split words with hyphens at line ends (keeps text clean for ATS parsing).
Font.registerHyphenationCallback((word) => [word]);

const ACCENT = "#A24D64";
const INK = "#1F1F1F";
const MUTED = "#555555";
const RULE = "#D9D4D1";

const s = StyleSheet.create({
  page: {
    paddingTop: 34,
    paddingBottom: 30,
    paddingHorizontal: 44,
    fontFamily: "Helvetica",
    fontSize: 9.5,
    lineHeight: 1.35,
    color: INK,
  },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  headerText: { flex: 1, paddingRight: 16 },
  name: { fontFamily: "Helvetica-Bold", fontSize: 24, lineHeight: 1.1, letterSpacing: -0.3 },
  headline: { marginTop: 4, fontSize: 10.5, color: ACCENT, fontFamily: "Helvetica-Bold" },
  contactRow: { marginTop: 8, flexDirection: "row", flexWrap: "wrap", fontSize: 9, color: MUTED },
  contactItem: { color: MUTED, textDecoration: "none" },
  sep: { color: RULE },
  qrBox: { alignItems: "center", width: 64 },
  qrCaption: { marginTop: 2, fontSize: 6.5, color: MUTED, textAlign: "center" },

  section: { marginTop: 11 },
  sectionTitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: 9.5,
    textTransform: "uppercase",
    color: ACCENT,
    paddingBottom: 3,
    marginBottom: 5,
    borderBottomWidth: 0.75,
    borderBottomColor: RULE,
  },
  body: { color: INK },

  skillRow: { flexDirection: "row", marginBottom: 2 },
  skillLabel: { width: 78, fontFamily: "Helvetica-Bold" },
  skillList: { flex: 1, color: INK },

  workRow: { flexDirection: "row", marginBottom: 2 },
  link: { color: ACCENT, textDecoration: "none", fontFamily: "Helvetica-Bold" },

  job: { marginBottom: 6 },
  jobHead: { flexDirection: "row", justifyContent: "space-between" },
  jobTitle: { fontFamily: "Helvetica-Bold", fontSize: 10 },
  jobCompany: { color: MUTED },
  jobMeta: { color: MUTED, fontSize: 9 },
  bullet: { flexDirection: "row", marginTop: 1.5, paddingLeft: 2 },
  bulletDot: { width: 9, color: ACCENT },
  bulletText: { flex: 1 },

  eduRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 2 },
  eduProgram: { fontFamily: "Helvetica-Bold" },
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={s.section} wrap={false}>
      <Text style={s.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

function WorkLinks({ label, items }: { label: string; items: FeaturedItem[] }) {
  return (
    <View style={s.workRow}>
      <Text style={s.skillLabel}>{label}</Text>
      <Text style={s.skillList}>
        {items.map((item, i) => (
          <Text key={item.name}>
            <Link src={item.href} style={s.link}>
              {item.name}
            </Link>
            {i < items.length - 1 ? "   ·   " : ""}
          </Text>
        ))}
      </Text>
    </View>
  );
}

function ResumeDocument() {
  const qrUrl = portfolioUrlWithRef("resume-pdf");
  const qr = qrPath(qrUrl);
  const portfolioLabel = profile.portfolio.replace(/^https?:\/\//, "");
  const contacts = [
    { label: profile.email, href: `mailto:${profile.email}` },
    { label: profile.phone, href: profile.phoneHref },
    { label: profile.location },
    { label: portfolioLabel, href: profile.portfolio },
    { label: "LinkedIn", href: profile.linkedin },
    { label: "GitHub", href: profile.github },
  ];

  return (
    <Document
      title={`${profile.name} — Resume`}
      author={profile.name}
      subject={profile.headline}
      keywords="UX, UI, Product Design, AI, Accessibility"
    >
      <Page size="LETTER" style={s.page}>
        <View style={s.header}>
          <View style={s.headerText}>
            <Text style={s.name}>{profile.name}</Text>
            <Text style={s.headline}>{profile.headline}</Text>
            {/* Two deliberate lines: how to reach me, then where to see my work */}
            {[contacts.slice(0, 3), contacts.slice(3)].map((line, row) => (
              <View key={row} style={[s.contactRow, row === 1 ? { marginTop: 1 } : {}]}>
                {line.map((c, i) => (
                  <Text key={c.label}>
                    {c.href ? (
                      <Link src={c.href} style={s.contactItem}>
                        {c.label}
                      </Link>
                    ) : (
                      c.label
                    )}
                    {i < line.length - 1 ? <Text style={s.sep}>{"   |   "}</Text> : null}
                  </Text>
                ))}
              </View>
            ))}
          </View>
          <Link src={qrUrl} style={{ textDecoration: "none" }}>
            <View style={s.qrBox}>
              <Svg width={60} height={60} viewBox={`0 0 ${qr.size} ${qr.size}`}>
                <Rect x={0} y={0} width={qr.size} height={qr.size} fill="#FFFFFF" />
                <Path d={qr.d} fill="#111111" />
              </Svg>
              <Text style={s.qrCaption}>Scan for portfolio</Text>
            </View>
          </Link>
        </View>

        <Section title="Summary">
          <Text style={s.body}>{summary}</Text>
        </Section>

        <Section title="Skills">
          <View style={s.skillRow}>
            <Text style={s.skillLabel}>Design</Text>
            <Text style={s.skillList}>{skills.design.join("  ·  ")}</Text>
          </View>
          <View style={s.skillRow}>
            <Text style={s.skillLabel}>Development</Text>
            <Text style={s.skillList}>{skills.development.join("  ·  ")}</Text>
          </View>
          <View style={s.skillRow}>
            <Text style={s.skillLabel}>Tools</Text>
            <Text style={s.skillList}>{skills.tools.join("  ·  ")}</Text>
          </View>
        </Section>

        <Section title="Selected Work">
          <WorkLinks label="AI Builds" items={featuredBuilds} />
          <WorkLinks label="Figma Designs" items={featuredDesigns} />
        </Section>

        <View style={s.section}>
          <Text style={s.sectionTitle}>Professional Experience</Text>
          {experience.map((job) => (
            <View key={job.title + job.company} style={s.job} wrap={false}>
              <View style={s.jobHead}>
                <Text>
                  <Text style={s.jobTitle}>{job.title}</Text>
                  <Text style={s.jobCompany}>{`  —  ${job.company}`}</Text>
                </Text>
                <Text style={s.jobMeta}>{`${job.period}  ·  ${job.location}`}</Text>
              </View>
              {job.achievements.map((a) => (
                <View key={a} style={s.bullet}>
                  <Text style={s.bulletDot}>•</Text>
                  <Text style={s.bulletText}>{a}</Text>
                </View>
              ))}
            </View>
          ))}
        </View>

        <Section title="Education">
          {education.map((e) => (
            <View key={e.program} style={s.eduRow}>
              <Text>
                <Text style={s.eduProgram}>{e.program}</Text>
                <Text style={s.jobCompany}>{`  —  ${e.institution}, ${e.location}`}</Text>
              </Text>
              <Text style={s.jobMeta}>{e.year}</Text>
            </View>
          ))}
        </Section>
      </Page>
    </Document>
  );
}

export async function downloadResumePdf() {
  const blob = await pdf(<ResumeDocument />).toBlob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = RESUME_PDF_FILENAME;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

/** Used for testing/preview: returns the PDF as a Blob without downloading. */
export function renderResumePdfBlob() {
  return pdf(<ResumeDocument />).toBlob();
}
