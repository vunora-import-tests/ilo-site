import type { ReactNode } from "react";
import { READING } from "../reading";
import { DownloadLink } from "./download";
import { Foot } from "./foot";
import { Wordmark } from "./wordmark";
import { fetchSharedBlock, useSharedFields } from "../lib/vunora";

/**
 * A page of reading, as the app's Help menu and Settings open them: the wordmark home, the other
 * reading pages and the download, then `title`, `lead` under it, and the page's sections, with
 * `fine` as the foot's fine print. No React runs on it in the browser, so nothing here or in its
 * sections can keep state or run an effect: what such a page does is in its script (src/reading.ts).
 */
export function TextPage({
  title,
  lead,
  fine,
  children,
}: {
  title: string;
  lead: ReactNode;
  fine?: ReactNode;
  children: ReactNode;
}) {
  const sb = fetchSharedBlock("26e62b6a6cdb7701");
  const f = useSharedFields(sb.data);
  return (
    <>
      <header className="top">
        <a className="brand" href="/" aria-label={f.link_aria_label_1 ?? 'ilo, home'}>
          <Wordmark />
        </a>
        <nav className="links" aria-label={f.nav_aria_label_1 ?? 'Pages'}>
          <a href="/help">{f.link_label_1 ?? 'Help'}</a>
          <a href="/changelog">{f.link_label_2 ?? 'Changelog'}</a>
          <a href="/privacy">{f.link_label_3 ?? 'Privacy'}</a>
          <DownloadLink className="button" />
        </nav>
      </header>
      <main className="text">
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        {children}
      </main>
      <Foot>{fine}</Foot>
      <script dangerouslySetInnerHTML={{ __html: READING }} />
    </>
  );
}
