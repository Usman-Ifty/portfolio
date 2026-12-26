"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { HiOutlineMagnifyingGlassPlus, HiOutlineXMark } from "react-icons/hi2";

type Certificate = { name: string; issuer: string; image: string };

export function CertificateGallery({ items }: { items: Certificate[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [shown, setShown] = useState<Certificate | null>(null);

  return (
    <>
      <ul className="cert-strip">
        {items.map((c) => (
          <li key={c.image}>
            <button
              type="button"
              onClick={() => {
                setShown(c);
                dialog.current?.showModal();
              }}
            >
              <span className="cert-img">
                <Image src={c.image} alt="" fill sizes="(max-width: 700px) 70vw, 270px" />
                <HiOutlineMagnifyingGlassPlus aria-hidden />
              </span>
              <strong>{c.name}</strong>
              <span className="muted">{c.issuer}</span>
              <span className="sr-only">, view certificate</span>
            </button>
          </li>
        ))}
      </ul>
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: Escape already closes a modal dialog */}
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={shown ? shown.name : "Certificate"}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        onClose={() => setShown(null)}
      >
        {shown && (
          <>
            <div className="lightbox-bar">
              <span>
                {shown.name} · {shown.issuer}
              </span>
              <button type="button" className="icon-btn" onClick={() => dialog.current?.close()} aria-label="Close">
                <HiOutlineXMark aria-hidden />
              </button>
            </div>
            <img src={shown.image} alt={`${shown.name} certificate`} />
          </>
        )}
      </dialog>
    </>
  );
}
