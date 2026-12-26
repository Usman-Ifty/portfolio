"use client";

import { useState } from "react";
import { HiOutlineCheck, HiOutlineClipboard } from "react-icons/hi2";

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2500);
  };

  return (
    <button type="button" className="btn" onClick={copy}>
      {state === "copied" ? <HiOutlineCheck aria-hidden /> : <HiOutlineClipboard aria-hidden />}
      <span aria-live="polite">
        {state === "copied" ? "Email copied" : state === "failed" ? "Copy failed" : "Copy email"}
      </span>
    </button>
  );
}
