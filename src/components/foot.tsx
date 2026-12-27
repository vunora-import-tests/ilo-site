import type { ReactNode } from "react";
import { SOURCE as GITHUB } from "../downloads";
import { Wordmark } from "./wordmark";
import { fetchSharedBlock, useSharedFields } from "../lib/vunora";

/** Every page's foot: the wordmark and the tagline, where else to go, and `children` as its fine print. */
export function Foot({ children }: { children?: ReactNode }) {
  const sb = fetchSharedBlock("9f07c8e2a1cbe072");
  const f = useSharedFields(sb.data);
  return (
    <footer className="foot">
      <a className="mark" href="/ilo" aria-label={f.link_aria_label_1 ?? 'What ilo means'}>
        <Wordmark />
        <span>{f.text_1 ?? 'a good tool.'}</span>
      </a>
      <nav className="where" aria-label={f.nav_aria_label_1 ?? 'Elsewhere'}>
        <a href="/mac">{f.link_label_1 ?? 'Mac'}</a>
        <a href="/windows">{f.link_label_2 ?? 'Windows'}</a>
        <a href="/linux">{f.link_label_3 ?? 'Linux'}</a>
        <a href="/help">{f.link_label_4 ?? 'Help'}</a>
        <a href="/changelog">{f.link_label_5 ?? 'Changelog'}</a>
        <a href="/privacy">{f.link_label_6 ?? 'Privacy'}</a>
        <a href={GITHUB}>{f.link_label_7 ?? 'GitHub'}</a>
        <a href={`${GITHUB}/blob/main/LICENSE`}>{f.link_label_8 ?? 'GPL-3.0'}</a>
        <a href={f.link_href_1 ?? 'https://github.com/MartinPTielemans/ilo-site'}>{f.link_label_9 ?? 'This site\'s code'}</a>
        <a href="/ilo">{f.link_label_10 ?? 'What ilo means'}</a>
      </nav>
      <p className="when">{f.para_1 ?? '2026 · No cookies, no tracking'}</p>
      {children && <p className="fine">{children}</p>}
    </footer>
  );
}
