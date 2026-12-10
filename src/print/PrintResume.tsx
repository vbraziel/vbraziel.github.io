import { For, Show } from "solid-js";
import { resume } from "../data/resume";
import { displayUrl, formatDateRange } from "./resumeFormat";

/**
 * Traditional one-column resume, rendered from the same data as the site.
 * Hidden on screen; @media print in index.css hides the site and shows only this.
 * Plain semantic HTML with real text so the saved PDF stays ATS-readable.
 */
export function PrintResume() {
  const contact = [
    resume.location,
    resume.email,
    displayUrl(resume.social.github.url),
    displayUrl(resume.social.linkedin.url),
  ];

  return (
    <article class="print-resume">
      <header class="pr-header">
        <h1>{resume.name}</h1>
        <p class="pr-title">{resume.title}</p>
        <p class="pr-contact">{contact.join("  •  ")}</p>
      </header>

      <section>
        <h2>Summary</h2>
        <p>{resume.summary}</p>
      </section>

      <section>
        <h2>Experience</h2>
        <For each={resume.experience}>
          {(job) => (
            <div class="pr-entry">
              <div class="pr-row">
                <strong>{job.role}</strong>
                <span>{formatDateRange(job.start, job.end)}</span>
              </div>
              <div class="pr-row pr-sub">
                <span>{job.org}</span>
                <span>{job.location}</span>
              </div>
              <Show
                when={job.highlights.length > 0}
                fallback={<p>{job.summary}</p>}
              >
                <ul>
                  <For each={job.highlights}>{(h) => <li>{h}</li>}</For>
                </ul>
              </Show>
            </div>
          )}
        </For>
      </section>

      <section>
        <h2>Skills</h2>
        <ul class="pr-skills">
          <For each={resume.skills}>
            {(group) => (
              <li>
                <strong>{group.category}:</strong> {group.items.join(", ")}
              </li>
            )}
          </For>
        </ul>
      </section>

      <div class="pr-two-col">
        <section>
          <h2>Education</h2>
          <For each={resume.credentials.education}>
            {(edu) => (
              <div class="pr-compact">
                <div class="pr-row">
                  <span>{edu.degree}</span>
                  <span>{edu.year ?? ""}</span>
                </div>
                <div class="pr-sub">{edu.institution}</div>
              </div>
            )}
          </For>
        </section>

        <section>
          <h2>Certifications</h2>
          <For each={resume.credentials.certifications}>
            {(cert) => (
              <div class="pr-row pr-compact">
                <span>{cert.name}</span>
                <span>{cert.year ?? ""}</span>
              </div>
            )}
          </For>
        </section>
      </div>
    </article>
  );
}
