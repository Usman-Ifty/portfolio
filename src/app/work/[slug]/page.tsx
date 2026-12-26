import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaGithub } from "react-icons/fa6";
import { HiArrowLeft, HiArrowRight, HiArrowTopRightOnSquare } from "react-icons/hi2";
import { ProjectVisual } from "@/components/ProjectVisual";
import { projects } from "@/data/projects";
import { SITE_URL, person } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  const url = `/work/${p.slug}`;
  return {
    title: `${p.title} case study`,
    description: p.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", title: p.title, description: p.summary, url, images: ["/opengraph-image"] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  const p = projects[index];
  if (!p) notFound();
  const next = projects[(index + 1) % projects.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: p.title,
    description: p.summary,
    url: `${SITE_URL}/work/${p.slug}`,
    codeRepository: p.repo[0].url,
    author: { "@type": "Person", name: person.name },
  };

  return (
    <article className={`case t-${p.track}`}>
      {/* biome-ignore lint/security/noDangerouslySetInnerHtml: serialised constant data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="case-hero">
        <div className="patches" aria-hidden />
        <div className="wrap">
          <Link href="/#work" className="back">
            <HiArrowLeft aria-hidden /> All projects
          </Link>
          <p className="kind">{p.kind}</p>
          <h1>{p.title}</h1>
          <p className="case-headline">{p.headline}</p>
          <p className="lead">{p.summary}</p>
          <div className="actions">
            {p.live && (
              <a className="btn primary" href={p.live} target="_blank" rel="noreferrer">
                Live site <HiArrowTopRightOnSquare aria-hidden />
              </a>
            )}
            {p.repo.map((r) => (
              <a key={r.url} className="btn" href={r.url} target="_blank" rel="noreferrer">
                <FaGithub aria-hidden /> {r.label}
              </a>
            ))}
          </div>
          {p.facts.length > 0 && (
            <dl className="facts big">
              {p.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.value}</dt>
                  <dd>{f.label}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </header>

      <div className="wrap case-body">
        <figure className="case-visual">
          <ProjectVisual project={p} priority />
          {p.shot && <figcaption>{p.shot.caption}</figcaption>}
          {p.visual === "mae" && <figcaption>Outputs from the trained model, taken from the repository.</figcaption>}
        </figure>

        <section>
          <h2>The problem</h2>
          <p className="problem">{p.problem}</p>
        </section>

        <section>
          <h2>How it works</h2>
          <ol className="flow">
            {p.flow.map((f) => (
              <li key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2>What was built</h2>
          <ul className="bullets">
            {p.built.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Engineering choices</h2>
          <ul className="decisions">
            {p.decisions.map((d) => (
              <li key={d.title} className="card">
                <h3>{d.title}</h3>
                <p>{d.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {p.gallery?.map((g) => (
          <figure key={g.src} className="case-visual">
            <Image src={g.src} alt={g.alt} width={g.width} height={g.height} sizes="(max-width: 900px) 100vw, 860px" className="figure-img" />
            <figcaption>{g.caption}</figcaption>
          </figure>
        ))}

        <section>
          <h2>Result</h2>
          <p className="problem">{p.result}</p>
          <ul className="chips" aria-label="Technologies">
            {p.stack.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>

        <nav className="next" aria-label="More case studies">
          <Link href={`/work/${next.slug}`}>
            <span className="muted">Next case study</span>
            <strong>{next.title}</strong>
            <HiArrowRight aria-hidden />
          </Link>
          <Link href="/#contact" className="btn">
            Get in touch
          </Link>
        </nav>
      </div>
    </article>
  );
}
