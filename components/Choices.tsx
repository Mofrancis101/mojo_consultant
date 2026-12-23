"use client";

/**
 * What the visitor picked in the preview (business name, trade, format)
 * and the preview's own clicks. The booking form reads the same values,
 * so a choice made at the top carries down into the form.
 */
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { FormId, KindId } from "@/lib/catalog";

export type View = "home" | "list" | "visit";

export type Choices = {
  biz: string;
  kind: KindId;
  form: FormId;
  view: View;
  slot: string;
  cart: Record<number, number>;
  /** Goes up each time a link asks the booking form to start over at step one. */
  bookingReset: number;
};

type Ctx = Choices & {
  set: (patch: Partial<Choices>) => void;
  /** A "Book a …" link: picks a format and restarts the booking form. */
  bookFormat: (form: FormId) => void;
  pickKind: (kind: KindId) => void;
  pickForm: (form: FormId) => void;
  previewShop: () => void;
};

const ChoiceContext = createContext<Ctx | null>(null);

export function ChoiceProvider({ children }: { children: ReactNode }) {
  const [c, setC] = useState<Choices>({
    biz: "",
    kind: "cafe",
    form: "site",
    view: "home",
    slot: "",
    cart: {},
    bookingReset: 0,
  });

  const set = useCallback((patch: Partial<Choices>) => setC((s) => ({ ...s, ...patch })), []);
  const pickKind = useCallback((kind: KindId) => set({ kind, slot: "", cart: {}, view: "home" }), [set]);
  const pickForm = useCallback((form: FormId) => set({ form, view: "home" }), [set]);
  const bookFormat = useCallback(
    (form: FormId) => setC((s) => ({ ...s, form, view: "home", bookingReset: s.bookingReset + 1 })),
    [],
  );
  const previewShop = useCallback(() => set({ form: "shop", kind: "wear", view: "home", cart: {} }), [set]);

  const value = useMemo(
    () => ({ ...c, set, pickKind, pickForm, bookFormat, previewShop }),
    [c, set, pickKind, pickForm, bookFormat, previewShop],
  );
  return <ChoiceContext.Provider value={value}>{children}</ChoiceContext.Provider>;
}

export function useChoices(): Ctx {
  const ctx = useContext(ChoiceContext);
  if (!ctx) throw new Error("useChoices must be used inside <ChoiceProvider>");
  return ctx;
}
