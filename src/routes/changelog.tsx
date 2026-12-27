import { createFileRoute } from "@tanstack/react-router";
import { FEED, pageHead } from "../seo";
import { TextPage } from "../components/text-page";
import { Clip } from "../components/clip";
import { SOURCE } from "../downloads";
import { RELEASES } from "../changelog";
import { fetchPage, useFields, useVunoraEditScope, loadPage } from "../lib/vunora";

export const Route = createFileRoute("/changelog")({
  loader: () => loadPage("changelog", { blocks: ["26e62b6a6cdb7701", "9f07c8e2a1cbe072"] }),
  head: () =>
    pageHead({
      path: "/changelog",
      title: "Changelog · ilo",
      description:
        "What changed in each version of ilo, the free, open-source browser, with a short clip of what's new.",
    }),
  component: Changelog,
});

function Changelog() {
  const { data: cmsPage } = fetchPage("changelog", { loaded: Route.useLoaderData() });
  const f = useFields(cmsPage);
  useVunoraEditScope(cmsPage, "src/routes/changelog.tsx");
  return (
    <TextPage
      title={f.textpage_title_1 ?? 'Changelog'}
      lead={
        <>
          {f.text_1 ?? 'What changed in each version of ilo. Every change is in'}{" "}
          <a href={`${SOURCE}/releases`}>{f.link_label_1 ?? 'the releases on GitHub'}</a>{f.text_2 ?? ', and a feed reader can follow this page by'} <a href={FEED}>{f.link_label_2 ?? 'its feed'}</a>.
        </>
      }
    >
      {/* A release without its date isn't out, so the page doesn't name it yet. */}
      {RELEASES.filter((release) => release.date).map((release) => {
        const shown = release.notes.filter((note) => typeof note !== "string");
        const listed = release.notes.filter((note) => typeof note === "string");
        return (
          <section key={release.version} className="release" id={release.version}>
            <h2>
              <a href={`#${release.version}`}>{release.version}</a> <span>{release.date}</span>
            </h2>
            <p>{release.summary}</p>
            {shown.map((note) => (
              <figure key={note.clip}>
                <Clip name={note.clip} label={note.text} />
                <figcaption>{note.text}</figcaption>
              </figure>
            ))}
            {listed.length > 0 && (
              <ul>
                {listed.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
    </TextPage>
  );
}
