"use client";

import Image from "next/image";
import { useState } from "react";

const stages = [
  { key: "masked", label: "Masked input", note: "What the model receives: 25% of the image." },
  { key: "recon", label: "Reconstruction", note: "What the model draws from that quarter." },
  { key: "truth", label: "Original", note: "The image it never fully saw." },
];
const samples = [1, 2, 3];

/** Real outputs from the trained model, switchable between the three stages. */
export function MaeViewer() {
  const [stage, setStage] = useState(0);

  return (
    <div className="mae">
      <fieldset className="mae-tabs">
        <legend className="sr-only">Show</legend>
        {stages.map((s, i) => (
          <button key={s.key} type="button" aria-pressed={stage === i} onClick={() => setStage(i)}>
            {s.label}
          </button>
        ))}
      </fieldset>
      <div className="mae-grid">
        {samples.map((n) => (
          <div key={n} className="mae-tile">
            {stages.map((s, i) => (
              <Image
                key={s.key}
                src={`/img/mae/${n}-${s.key}.jpg`}
                alt={stage === i ? `Sample ${n}: ${s.label.toLowerCase()}` : ""}
                aria-hidden={stage !== i}
                width={384}
                height={384}
                sizes="(max-width: 700px) 30vw, 180px"
                className={stage === i ? "on" : undefined}
              />
            ))}
          </div>
        ))}
      </div>
      <p className="mae-note" aria-live="polite">
        {stages[stage].note}
      </p>
    </div>
  );
}
