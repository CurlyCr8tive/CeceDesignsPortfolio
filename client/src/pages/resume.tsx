import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, Code2, Link2, Globe, ExternalLink, Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import QrCode from "@/components/QrCode";
import {
  profile,
  summary,
  skills,
  experience,
  education,
  featuredBuilds,
  featuredDesigns,
  portfolioUrlWithRef,
} from "@/data/resume";

export default function Resume() {
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState(false);

  const contactInfo = [
    { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: profile.phone, href: profile.phoneHref },
    { icon: Code2, label: "GitHub", href: profile.github },
    { icon: Link2, label: "LinkedIn", href: profile.linkedin },
    { icon: Globe, label: "Portfolio", href: profile.portfolio },
  ];

  const handleDownload = async () => {
    setDownloading(true);
    setDownloadError(false);
    try {
      // Loaded on demand so the PDF library isn't part of the normal page load.
      const { downloadResumePdf } = await import("@/components/resume/ResumePdf");
      await downloadResumePdf();
    } catch (err) {
      console.error(err);
      setDownloadError(true);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="max-w-5xl mx-auto flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10">
          <div className="min-w-0">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-3" data-testid="text-resume-name">
            {profile.name}
          </h1>
          <p className="text-lg md:text-xl text-primary font-medium mb-6">
            {profile.headline}
          </p>

          <div className="mb-6">
            <Button
              size="lg"
              onClick={handleDownload}
              disabled={downloading}
              className="rounded-full px-6"
              data-testid="button-download-resume"
            >
              {downloading ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden="true" />
              ) : (
                <Download className="w-4 h-4 mr-2" aria-hidden="true" />
              )}
              {downloading ? "Preparing PDF…" : "Download PDF"}
            </Button>
            <p role="status" className="text-sm text-destructive mt-2 min-h-[1.25rem]">
              {downloadError ? "Sorry, the PDF couldn't be created. Please try again." : ""}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 mb-8">
            {contactInfo.map((contact, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                asChild
                className="hover-elevate"
                data-testid={`button-contact-${index}`}
              >
                <a href={contact.href} target={contact.href.startsWith('http') ? '_blank' : undefined} rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}>
                  <contact.icon className="w-4 h-4 mr-2" />
                  {contact.label}
                  {contact.href.startsWith('http') && <ExternalLink className="w-3 h-3 ml-2" />}
                </a>
              </Button>
            ))}
          </div>

          {/* Featured Work */}
          <div className="flex flex-wrap gap-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">Featured AI Builds</p>
              <div className="flex gap-3">
                {featuredBuilds.map((item, i) => (
                  item.href ? (
                    <a key={i} href={item.href} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium text-sm">
                      {item.name}
                    </a>
                  ) : (
                    <span key={i} className="text-foreground font-medium text-sm">{item.name}</span>
                  )
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">Featured Figma Designs</p>
              <div className="flex gap-3">
                {featuredDesigns.map((item, i) => (
                  item.href ? (
                    <a key={i} href={item.href} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium text-sm">
                      {item.name}
                    </a>
                  ) : (
                    <span key={i} className="text-foreground font-medium text-sm">{item.name}</span>
                  )
                ))}
              </div>
            </div>
          </div>
          </div>

          {/* QR code: most useful on large screens and when shown in person */}
          <figure
            className="hidden md:flex shrink-0 flex-col items-center gap-2 self-start rounded-xl border bg-card p-4 shadow-sm"
            data-testid="qr-resume"
          >
            <QrCode
              value={portfolioUrlWithRef("resume-page")}
              label="QR code linking to Cherice Heron's portfolio"
              className="w-32 h-32"
            />
            <figcaption className="text-center text-xs text-muted-foreground leading-snug">
              Scan to view my portfolio
              <br />
              <span className="font-medium text-foreground">{profile.portfolio.replace(/^https?:\/\//, "")}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Professional Summary */}
      <section className="py-16 px-4" data-testid="section-summary">
        <div className="max-w-5xl mx-auto">
          <Card className="p-8 hover-elevate">
            <h2 className="text-3xl font-serif font-bold mb-4">Professional Summary</h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              {summary}
            </p>
          </Card>
        </div>
      </section>

      {/* Skills */}
      <section className="py-16 px-4 bg-muted/30" data-testid="section-skills">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-serif font-bold mb-8">Key Skills</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 hover-elevate" data-testid="card-design-skills">
              <h3 className="text-xl font-semibold mb-4 text-primary">Design</h3>
              <div className="flex flex-wrap gap-2">
                {skills.design.map((skill, index) => (
                  <Badge key={index} variant="secondary">{skill}</Badge>
                ))}
              </div>
            </Card>

            <Card className="p-6 hover-elevate" data-testid="card-dev-skills">
              <h3 className="text-xl font-semibold mb-4 text-primary">Development</h3>
              <div className="flex flex-wrap gap-2">
                {skills.development.map((skill, index) => (
                  <Badge key={index} variant="secondary">{skill}</Badge>
                ))}
              </div>
            </Card>

            <Card className="p-6 hover-elevate" data-testid="card-tools-skills">
              <h3 className="text-xl font-semibold mb-4 text-primary">Tools</h3>
              <div className="flex flex-wrap gap-2">
                {skills.tools.map((skill, index) => (
                  <Badge key={index} variant="secondary">{skill}</Badge>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="py-16 px-4" data-testid="section-experience">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-serif font-bold mb-8">Professional Experience</h2>

          <div className="space-y-6">
            {experience.map((job, index) => (
              <Card key={index} className="p-8 hover-elevate" data-testid={`card-experience-${index}`}>
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-semibold mb-1">{job.title}</h3>
                    <p className="text-lg text-primary font-medium">{job.company}</p>
                  </div>
                  <div className="text-muted-foreground mt-2 md:mt-0 md:text-right">
                    <p>{job.period}</p>
                    <p>{job.location}</p>
                  </div>
                </div>
                <ul className="space-y-2 list-disc pl-5 text-muted-foreground">
                  {job.achievements.map((achievement, i) => (
                    <li key={i} className="leading-relaxed">{achievement}</li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="py-16 px-4 bg-muted/30" data-testid="section-education">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-serif font-bold mb-8">Education</h2>

          <div className="space-y-4">
            {education.map((edu, index) => (
              <Card key={index} className="p-6 hover-elevate" data-testid={`card-education-${index}`}>
                <div className="flex flex-col md:flex-row md:justify-between md:items-center">
                  <div>
                    <h3 className="text-xl font-semibold mb-1">{edu.program}</h3>
                    <p className="text-primary font-medium">{edu.institution}</p>
                    <p className="text-muted-foreground text-sm">{edu.location}</p>
                  </div>
                  <p className="text-muted-foreground mt-2 md:mt-0 font-medium">{edu.year}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
