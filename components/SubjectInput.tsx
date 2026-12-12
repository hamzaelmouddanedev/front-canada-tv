"use client";

import { useSearchParams } from "next/navigation";
import type { ComponentProps } from "react";

/** Contact-form subject, prefilled when the visitor arrives from the free-test card (`?trial=24h`). */
export function SubjectInput({ trialSubject, ...props }: ComponentProps<"input"> & { trialSubject: string }) {
  const trial = useSearchParams().get("trial") === "24h";
  // The key remounts the input so a client-side navigation also applies the new default.
  return <input {...props} key={String(trial)} defaultValue={trial ? trialSubject : ""} />;
}
