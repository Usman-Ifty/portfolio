import Image from "next/image";
import { HiOutlineCircleStack, HiOutlineSparkles } from "react-icons/hi2";
import type { Project } from "@/data/projects";
import { MaeViewer } from "./MaeViewer";

function RagDiagram() {
  return (
    <div className="rag" role="img" aria-label="A query is embedded, searched against clinical notes and knowledge graphs, and both results ground the model's answer.">
      <p className="rag-node">Clinical query</p>
      <span className="rag-line" />
      <p className="rag-node small">Jina embedding · 1024-d</p>
      <span className="rag-line" />
      <div className="rag-split">
        <p className="rag-node store">
          <HiOutlineCircleStack aria-hidden />
          Clinical notes
          <small>Qdrant collection</small>
        </p>
        <p className="rag-node store">
          <HiOutlineCircleStack aria-hidden />
          Knowledge graphs
          <small>Qdrant collection</small>
        </p>
      </div>
      <span className="rag-line" />
      <p className="rag-node accent">
        <HiOutlineSparkles aria-hidden />
        Gemini answers from the retrieved context
      </p>
    </div>
  );
}

export function ProjectVisual({ project, priority }: { project: Project; priority?: boolean }) {
  if (project.visual === "mae") return <MaeViewer />;
  if (project.visual === "rag") return <RagDiagram />;
  const shot = project.shot;
  if (!shot) return null;
  const image = (
    <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="(max-width: 900px) 100vw, 640px" priority={priority} />
  );
  // A narrow image is the extension popup; a wide one is a web page.
  return shot.width < 500 ? (
    <div className="popup-frame">{image}</div>
  ) : (
    <div className="browser-frame">
      <span className="browser-bar" aria-hidden>
        <i />
        <i />
        <i />
      </span>
      {image}
    </div>
  );
}
