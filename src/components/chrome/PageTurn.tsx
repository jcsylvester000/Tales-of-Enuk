import { ViewTransition, type ReactNode } from "react";

/**
 * K-05 / AN-10 Route transition. Links tag navigations "page-forward" or "page-back";
 * the CSS in src/styles/transitions.css curls the old page away (desktop) or wipes it (phones).
 * Browsers without the View Transitions API just navigate normally.
 * Wrap each page.tsx (not the layout: layouts persist, so enter/exit never fire there).
 */
export function PageTurn({ children }: { children: ReactNode }) {
  return (
    <ViewTransition
      enter={{ "page-forward": "page-forward", "page-back": "page-back", default: "none" }}
      exit={{ "page-forward": "page-forward", "page-back": "page-back", default: "none" }}
      default="none"
    >
      {children}
    </ViewTransition>
  );
}
