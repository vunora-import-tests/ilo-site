import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "../seo";
import { Wordmark } from "../components/wordmark";
import { fetchPage, useFields, useVunoraEditScope, loadPage, VunoraSections, type VunoraSectionMap } from "../lib/vunora";

export const Route = createFileRoute("/ilo")({
  loader: () => loadPage("ilo"),
  head: () =>
    pageHead({
      path: "/ilo",
      title: "What ilo means",
      description: "ilo is Esperanto for a tool, and the name of a free, open-source web browser.",
    }),
  component: Meaning,
});

// The word's entry, as a dictionary gives it.
function Meaning() {
  const { data: cmsPage } = fetchPage("ilo", { loaded: Route.useLoaderData() });
  const f = useFields(cmsPage);
  useVunoraEditScope(cmsPage, "src/routes/ilo.tsx");
  const sections: VunoraSectionMap = {
    section: (f) => (
      /* vunora-anchor: main[0]/article[0] */
      <article className="word">
        <h1>
          <Wordmark label={f.wordmark_label_1 ?? 'ilo'} />
        </h1>
        <p className="pron">
          {f.para_1 ?? '/ˈi.lo/'} <span>{f.text_1 ?? 'noun'}</span>
        </p>
        <ol className="senses">
          <li>
            <p>
              {f.para_2 ?? 'Esperanto for a tool, from the ending that makes a tool of a verb:'} <i>{f.text_2 ?? 'retumi'}</i>{f.para_3 ?? ', to surf the web, gives'} <i>{f.text_3 ?? 'retumilo'}</i>{f.para_4 ?? ', a web browser.'}
            </p>
            <p className="eg">{f.para_5 ?? 'Lingvo estas ilo. A language is a tool.'}</p>
          </li>
          <li>
            <p>
              <b>{f.text_4 ?? 'A web browser'}</b> {f.para_6 ?? ' (2026–), free and open source: tabs kept in Spaces down a\n              sidebar, one bar for every command, Chromium underneath.'}
            </p>
            <p className="eg">{f.para_7 ?? 'I moved my Spaces to ilo.'}</p>
          </li>
        </ol>
        <p className="see">
          {f.para_8 ?? 'Compare Finnish'} <i>{f.text_5 ?? 'ilo'}</i>{f.para_9 ?? ', joy. ·'} <a href="/">{f.link_label_1 ?? 'ilo, the browser'}</a>
        </p>
      </article>
    ),
  }
  return (
    <main className="meaning">
      <VunoraSections page={cmsPage} fields={f} sections={sections} fallback={['section']} />
    </main>
  );
}
