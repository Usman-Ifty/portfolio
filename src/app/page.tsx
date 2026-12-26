import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaApple, FaGithub, FaLinkedin } from "react-icons/fa6";
import {
  HiArrowDownTray,
  HiArrowRight,
  HiArrowTopRightOnSquare,
  HiOutlineAcademicCap,
  HiOutlineBolt,
  HiOutlineChartBar,
  HiOutlineCpuChip,
  HiOutlineDevicePhoneMobile,
  HiOutlineEnvelope,
  HiOutlineFilm,
  HiOutlineGlobeAlt,
  HiOutlineShoppingBag,
  HiOutlineSquares2X2,
  HiOutlineTrophy,
  HiOutlineUserGroup,
} from "react-icons/hi2";
import { CertificateGallery } from "@/components/CertificateGallery";
import { CopyEmail } from "@/components/CopyEmail";
import { ProjectVisual } from "@/components/ProjectVisual";
import { moreProjects, projects } from "@/data/projects";
import { SITE_URL, apps, certificates, cvs, education, experience, leadership, person, skills, tracks } from "@/data/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const trackIcons = { web: HiOutlineGlobeAlt, ai: HiOutlineCpuChip, ios: HiOutlineDevicePhoneMobile };

const appHighlights: Record<string, { icon: typeof HiOutlineFilm; text: string }[]> = {
  Litenly: [
    { icon: HiOutlineFilm, text: "Video, photo and PDF" },
    { icon: HiOutlineCpuChip, text: "On-device processing" },
    { icon: HiOutlineShoppingBag, text: "StoreKit 2" },
  ],
  Reset: [
    { icon: HiOutlineSquares2X2, text: "Widgets and Live Activities" },
    { icon: HiOutlineBolt, text: "Apple Watch sync" },
    { icon: HiOutlineChartBar, text: "Progress charts" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: person.name,
    url: SITE_URL,
    image: `${SITE_URL}/img/usman.jpg`,
    jobTitle: "Associate Software Engineer",
    description: person.summary,
    worksFor: { "@type": "Organization", name: "QBatch" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "FAST-NUCES" },
    knowsAbout: ["Machine learning", "Retrieval-augmented generation", "Full-stack web development", "iOS development"],
    email: `mailto:${person.email}`,
    sameAs: [person.github, person.linkedin],
  },
};

function Section({ id, eyebrow, title, lead, children }: { id: string; eyebrow: string; title: string; lead?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={`${id}-title`}>{title}</h2>
          {lead && <p className="lead">{lead}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

function Ext({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return (
    <a href={href} className={className} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

export default function Home() {
  const featured = projects.slice(0, 4);
  const others = projects.slice(4);
  const pictured = certificates.flatMap((c) => (c.image ? [{ ...c, image: c.image }] : []));
  const awards = certificates.filter((c) => !c.image);

  return (
    <>
      {/* biome-ignore lint/security/noDangerouslySetInnerHtml: serialised constant data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="hero">
        <div className="patches" aria-hidden />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="status">
              <span className="dot" aria-hidden /> Open to remote roles
            </p>
            <h1>
              <span className="hero-name">{person.name}</span>
              <span className="hero-title">
                <span className="grad-ai">AI/ML Engineer</span> and <span className="grad-web">Full-Stack Developer</span>
              </span>
            </h1>
            <p className="hero-text">
              I build retrieval and vision models, the web platforms around them, and native <strong>iOS apps</strong>.
              Currently {person.current}.
            </p>
            <div className="actions">
              <a className="btn primary" href="#work">
                See my work <HiArrowRight aria-hidden />
              </a>
              <a className="btn" href="#cv">
                <HiArrowDownTray aria-hidden /> Get my CV
              </a>
              <Ext className="btn square" href={person.github}>
                <FaGithub aria-hidden />
                <span className="sr-only">GitHub</span>
              </Ext>
              <Ext className="btn square" href={person.linkedin}>
                <FaLinkedin aria-hidden />
                <span className="sr-only">LinkedIn</span>
              </Ext>
              <a className="btn square" href={`mailto:${person.email}`}>
                <HiOutlineEnvelope aria-hidden />
                <span className="sr-only">Email me</span>
              </a>
            </div>
          </div>
          <figure className="portrait">
            <div className="portrait-back" aria-hidden />
            <Image src="/img/usman-cutout.webp" alt={person.name} width={498} height={640} priority sizes="(max-width: 860px) 250px, 420px" />
            <figcaption>
              <span className="chip-float one">
                <small>Now</small>Software Engineer, QBatch
              </span>
              <span className="chip-float two">
                <small>{person.location}</small>BS CS, FAST-NUCES
              </span>
            </figcaption>
          </figure>
        </div>
        <ul className="wrap tracks">
          {tracks.map((t) => {
            const Icon = trackIcons[t.key];
            return (
              <li key={t.key} className={`track t-${t.key}`}>
                <Icon className="track-icon" aria-hidden />
                <h2>{t.title}</h2>
                <p>{t.text}</p>
                <ul className="chips">
                  {t.tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
                <Link href={t.href} className="more-link">
                  {t.cta} <HiArrowRight aria-hidden />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <Section id="work" eyebrow="Selected work" title="Projects, from model to interface" lead="Real screenshots and model outputs. Every project links to its code.">
        <div className="features">
          {featured.map((p, i) => (
            <article key={p.slug} className={`feature t-${p.track}${i % 2 ? " flip" : ""}`}>
              <div className="feature-visual">
                <ProjectVisual project={p} />
              </div>
              <div className="feature-copy">
                <p className="kind">{p.kind}</p>
                <h3>{p.title}</h3>
                <p className="feature-headline">{p.headline}</p>
                <p className="muted">{p.summary}</p>
                {p.facts.length > 0 && (
                  <dl className="facts">
                    {p.facts.map((f) => (
                      <div key={f.label}>
                        <dt>{f.value}</dt>
                        <dd>{f.label}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                <ul className="chips" aria-label="Technologies">
                  {p.stack.slice(0, 5).map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <p className="links">
                  <Link href={`/work/${p.slug}`} className="btn small">
                    Read case study<span className="sr-only">: {p.title}</span> <HiArrowRight aria-hidden />
                  </Link>
                  {p.live && (
                    <Ext href={p.live}>
                      Live site <HiArrowTopRightOnSquare aria-hidden />
                    </Ext>
                  )}
                  <Ext href={p.repo[0].url}>
                    <FaGithub aria-hidden /> Code<span className="sr-only"> for {p.title}</span>
                  </Ext>
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="pair after">
          {others.map((p) => (
            <article key={p.slug} className={`card t-${p.track}`}>
              <ProjectVisual project={p} />
              <p className="kind">{p.kind}</p>
              <h3>{p.title}</h3>
              <p className="muted">{p.summary}</p>
              <p className="links">
                <Link href={`/work/${p.slug}`}>
                  Case study<span className="sr-only">: {p.title}</span> <HiArrowRight aria-hidden />
                </Link>
                <Ext href={p.repo[0].url}>
                  <FaGithub aria-hidden /> Code<span className="sr-only"> for {p.title}</span>
                </Ext>
              </p>
            </article>
          ))}
        </div>

        <h3 className="sub">More machine learning work</h3>
        <ul className="rows">
          {moreProjects.map((p) => (
            <li key={p.url}>
              <Ext href={p.url}>
                <strong>{p.title}</strong>
                <span className="muted">{p.text}</span>
                <HiArrowTopRightOnSquare aria-hidden />
              </Ext>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="apps" eyebrow="iOS at QBatch" title="Apps I develop in SwiftUI" lead="My development work. The source belongs to QBatch, so no code or screenshots are shown here.">
        <div className="pair">
          {apps.map((app) => (
            <article key={app.name} className="card app t-ios">
              <div className="app-head">
                <span className="app-icon" aria-hidden>
                  <FaApple />
                </span>
                <div>
                  <h3>{app.name}</h3>
                  <p className="muted">{app.tagline}</p>
                </div>
                <span className="badge">{app.status}</span>
              </div>
              <ul className="highlights">
                {appHighlights[app.name]?.map((h) => (
                  <li key={h.text}>
                    <h.icon aria-hidden />
                    {h.text}
                  </li>
                ))}
              </ul>
              <ul className="bullets">
                {app.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              {app.link && (
                <p className="links">
                  <Ext href={app.link}>
                    View on the App Store <HiArrowTopRightOnSquare aria-hidden />
                  </Ext>
                </p>
              )}
            </article>
          ))}
        </div>
      </Section>

      <Section id="experience" eyebrow="Experience" title="Where I have worked">
        <ol className="timeline">
          {experience.map((job) => (
            <li key={job.org} className={job.current ? "current" : undefined}>
              <p className="period">{job.period}</p>
              <div>
                <h3>{job.role}</h3>
                <p className="org">{job.org}</p>
                <ul className="bullets">
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="skills" eyebrow="Toolbox" title="Skills">
        <dl className="skills">
          {skills.map((s) => (
            <div key={s.group}>
              <dt>{s.group}</dt>
              <dd>
                <ul className="chips">
                  {s.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="credentials" eyebrow="Credentials" title="Education, certificates and awards">
        <div className="pair">
          <article className="card">
            <HiOutlineAcademicCap className="track-icon" aria-hidden />
            <h3>{education.degree}</h3>
            <p>{education.school}</p>
            <p className="muted">
              {education.period} · {education.grade}
            </p>
          </article>
          <article className="card">
            <HiOutlineUserGroup className="track-icon" aria-hidden />
            <h3>
              {leadership.role}, {leadership.org}
            </h3>
            <p className="muted">{leadership.period}</p>
            <p>{leadership.text}</p>
          </article>
        </div>
        <h3 className="sub">Certificates</h3>
        <CertificateGallery items={pictured} />
        <h3 className="sub">Awards and recognition</h3>
        <ul className="awards">
          {awards.map((a) => (
            <li key={`${a.issuer}-${a.name}`}>
              <HiOutlineTrophy aria-hidden />
              <span>
                <strong>{a.name}</strong>
                <span className="muted">{a.issuer}</span>
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="cv" eyebrow="CV" title="Pick the CV for the role" lead="Three one-page versions of the same record, each ordered for a different job.">
        <ul className="cvs">
          {cvs.map((cv) => (
            <li key={cv.file} className={`card t-${cv.key}`}>
              <a href={cv.file} target="_blank" rel="noreferrer" className="cv-preview">
                <Image src={cv.preview} alt={`Preview of the ${cv.label} CV`} width={778} height={1100} sizes="(max-width: 700px) 70vw, 320px" />
              </a>
              <h3>{cv.label}</h3>
              <p className="muted">{cv.note}</p>
              <p className="links">
                <a href={cv.file} download className="btn small primary">
                  <HiArrowDownTray aria-hidden /> Download<span className="sr-only"> {cv.label} CV</span>
                </a>
                <Ext href={cv.file}>
                  Open<span className="sr-only"> {cv.label} CV</span> <HiArrowTopRightOnSquare aria-hidden />
                </Ext>
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <section id="contact" className="section" aria-labelledby="contact-title">
        <div className="wrap">
          <div className="contact">
            <div className="patches" aria-hidden />
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title">Hiring for AI, full-stack or iOS?</h2>
            <p className="lead">I am open to remote software engineering and AI/ML roles. Email is the fastest way to reach me.</p>
            <a className="contact-mail" href={`mailto:${person.email}`}>
              {person.email}
            </a>
            <div className="actions">
              <a className="btn primary" href={`mailto:${person.email}`}>
                <HiOutlineEnvelope aria-hidden /> Send an email
              </a>
              <CopyEmail email={person.email} />
              <Ext className="btn" href={person.linkedin}>
                <FaLinkedin aria-hidden /> LinkedIn
              </Ext>
              <Ext className="btn" href={person.github}>
                <FaGithub aria-hidden /> GitHub
              </Ext>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
