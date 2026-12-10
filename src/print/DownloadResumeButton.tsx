import { resume } from "../data/resume";
import { pdfDocumentTitle } from "./resumeFormat";

/**
 * Opens the browser's print dialog; the print stylesheet swaps the site for <PrintResume />.
 * The user picks "Save as PDF". The title is swapped so the default file name is "Vance-E-Braziel-Resume.pdf".
 */
export function printResume(): void {
  const original = document.title;
  document.title = pdfDocumentTitle(resume.name);
  window.addEventListener("afterprint", () => (document.title = original), { once: true });
  window.print();
}

export function DownloadResumeButton(props: { class?: string; onClick?: () => void }) {
  return (
    <button
      type="button"
      class={props.class ?? "nav-link resume-btn"}
      onClick={() => {
        props.onClick?.();
        printResume();
      }}
      aria-label="Download resume as PDF (opens print dialog, choose Save as PDF)"
    >
      Resume PDF
    </button>
  );
}
