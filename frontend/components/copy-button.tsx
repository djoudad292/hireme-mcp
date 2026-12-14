"use client";

import { useState } from "react";
import { Check } from "lucide-react";

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        } catch {
          /* clipboard unavailable */
        }
      }}
      className="rounded-md border border-border bg-secondary px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
    >
      {copied ? (
        <span className="inline-flex items-center gap-1">
          <Check className="h-3 w-3" aria-hidden="true" /> Copied
        </span>
      ) : (
        label
      )}
    </button>
  );
}
