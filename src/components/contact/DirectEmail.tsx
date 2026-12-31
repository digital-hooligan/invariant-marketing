"use client";

import { useState } from "react";
import { DIRECT_CONTACT_EMAIL } from "@/content/intake";

/** Direct email link plus a copy button. A mailto link does nothing on a
 *  device with no mail app set up, so the address must also be copyable. */
export function DirectEmail() {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(DIRECT_CONTACT_EMAIL);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <span className="inline-flex flex-wrap items-center gap-x-2">
      <a
        href={`mailto:${DIRECT_CONTACT_EMAIL}`}
        className="select-all underline"
        style={{ color: "var(--mk-color-link)" }}
      >
        {DIRECT_CONTACT_EMAIL}
      </a>
      <button
        type="button"
        onClick={copy}
        className="inline-flex items-center min-h-[44px] px-2 text-xs font-semibold underline"
        style={{ color: "var(--mk-color-text-muted)" }}
      >
        Copy address
      </button>
      <span role="status" className="text-xs">
        {status === "copied" && "Copied"}
        {status === "failed" && "Couldn't copy. Select the address instead."}
      </span>
    </span>
  );
}
