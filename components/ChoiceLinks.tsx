"use client";

import type { ReactNode } from "react";
import type { FormId } from "@/lib/catalog";
import { useChoices } from "./Choices";

/** "Book a website" and similar: jumps to the form with that format picked. */
export function BookFormatLink({ form, className = "btn", children }: { form: FormId; className?: string; children: ReactNode }) {
  const { bookFormat } = useChoices();
  return (
    <a className={className} href="#book" onClick={() => bookFormat(form)}>
      {children}
    </a>
  );
}

/** "Preview a shop": switches the preview to a clothing shop and scrolls up to it. */
export function PreviewShopLink({ children }: { children: ReactNode }) {
  const { previewShop } = useChoices();
  return (
    <a className="btn" href="#top" onClick={previewShop}>
      {children}
    </a>
  );
}
