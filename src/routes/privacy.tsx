import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "../seo";
import { TextPage } from "../components/text-page";
import { SOURCE } from "../downloads";
import { fetchPage, useFields, useVunoraEditScope, loadPage, VunoraSections, type VunoraSectionMap } from "../lib/vunora";

export const Route = createFileRoute("/privacy")({
  loader: () => loadPage("privacy"),
  head: () =>
    pageHead({
      path: "/privacy",
      title: "Privacy · ilo",
      description:
        "What leaves your computer when you use ilo, and every service and address it talks to.",
    }),
  component: Privacy,
});

// The services, each with the hosts it reaches, as the browser's code on main names them: the
// branding files (app/branding/update-feed, app/branding/crash-reports, app/branding/daily-count),
// core/crash_reports.cc's and core/daily_count.cc's traffic annotations, core/search.cc and
// core/suggest.h, core/link_card.cc, engine/README.md › What reaches Google, core/widevine.cc,
// tools/flatpak-repo.sh's runtime repository, and uBlock Origin's own assets.json for the lists,
// and for sync core/sync.cc, core/sync_guard.h, app/src/account.rs and ilo-server's README › What
// the server can see. It says no more than the code does. Every host it names is in the browser's
// app/check/hosts.txt, whose hosts run fails on any other the browser asks (#684).

// The services below in a line each, as the page tells them: what, when and to whom. A change to a
// service changes its row too.
function Privacy() {
  const { data: cmsPage } = fetchPage("privacy", { loaded: Route.useLoaderData() });
  const f = useFields(cmsPage);
  useVunoraEditScope(cmsPage, "src/routes/privacy.tsx");
  const GLANCE = [
  {
    id: "pages",
    what: "The pages you open",
    when: (f.text_5 ?? 'As you browse and search, and with ⇧ on a link'),
    to: (f.text_6 ?? 'Each site, and your search engine'),
  },
  {
    id: "chrome-web-store",
    what: "Extensions",
    when: (f.text_7 ?? 'When you use the store, and about every five hours with one installed'),
    to: "Google",
  },
  {
    id: "security-updates",
    what: (f.text_8 ?? 'Security updates'),
    when: (f.text_9 ?? 'A minute after launch, then every five hours'),
    to: "Google",
  },
  {
    id: "widevine",
    what: (f.text_10 ?? 'Protected video'),
    when: (f.text_11 ?? 'On Linux, once you allow it'),
    to: "Google",
  },
  {
    id: "ad-block-lists",
    what: "Ad block lists",
    when: (f.text_12 ?? 'About once a week'),
    to: (f.text_13 ?? 'The lists\' hosts'),
  },
  {
    id: "updates",
    what: "ilo's updates",
    when: (f.text_14 ?? 'Every 8 hours on a Mac and Windows; with Flatpak on Linux'),
    to: (f.text_15 ?? 'GitHub, or your Flatpak remote'),
  },
  {
    id: "daily-count",
    what: "A daily count",
    when: (f.text_16 ?? 'Once a day, only if you turn it on'),
    to: "ilo's server",
  },
  {
    id: "crash-reports",
    what: "Crash reports",
    when: (f.text_17 ?? 'Only those you send'),
    to: "Sentry, in the EU",
  },
  {
    id: "sync",
    what: "Sync",
    when: (f.text_18 ?? 'Only while you\'re signed in, end-to-end encrypted'),
    to: (f.text_19 ?? 'ilo\'s sync server, or your own'),
  },
];
  const sections: VunoraSectionMap = {
    at_a_glance: (f) => (
      /* vunora-anchor: textpage[0]/section[0] */
      <section id="at-a-glance">
        <h2>{f.heading_1 ?? 'At a glance'}</h2>
        <table className="glance">
          <thead>
            <tr>
              <th scope="col">{f.text_3 ?? 'What'}</th>
              <th scope="col">{f.text_21 ?? 'When'}</th>
              <th scope="col">{f.text_22 ?? 'To'}</th>
            </tr>
          </thead>
          <tbody>
            {GLANCE.map((row) => (
              <tr key={row.id}>
                <th scope="row">
                  <a href={`#${row.id}`}>{row.what}</a>
                </th>
                <td>{row.when}</td>
                <td>{row.to}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    ),
    pages: (f) => (
      /* vunora-anchor: textpage[0]/section[1] */
      <section id="pages">
        <h2>{f.text_4 ?? 'The pages you open'}</h2>
        <p>
          {f.para_1 ?? 'A page you open, or preview with Peek, gets what any browser sends it: your IP address, the page you asked for and the cookies it set before. ilo blocks ads and trackers on every site unless you turn that off.'}
        </p>
        <p>
          {f.para_2 ?? 'When you hold Shift (⇧) on a link, ilo asks that link\'s page for its title, description and picture and shows them in a card. It sends no cookies with the request. The picture can be on another site. Both sites see your IP address and the address they\'re asked for, before you click. Settings › Links › Link cards turns this off.'}
        </p>
        <p>
          {f.para_3 ?? 'A search goes to your search engine when you press return: DuckDuckGo ('}
          <code>{f.duckduckgo_com_1 ?? 'duckduckgo.com'}</code>{f.para_4 ?? ') unless you choose another in Settings › General. Nothing you type in the command bar leaves your computer before you search: ilo asks your search engine for no suggestions as you type.'}
        </p>
      </section>
    ),
    section: (f) => (
      /* vunora-anchor: textpage[0]/section[2] */
      <section>
        <h2>{f.heading_2 ?? 'Every service ilo talks to'}</h2>
        <dl className="services">
          <dt id="chrome-web-store">The Chrome Web Store, from Google</dt>
          <dd>
            <p>
              {f.para_39 ?? 'Extensions come from the Chrome Web Store. When you visit the store, it sees which extensions you have. Installing one you\'ve confirmed fetches its icon from Google\'s image host, and the extension from Google.'}
            </p>
            <p>
              {f.para_7 ?? 'With a store extension installed, ilo checks for its updates soon after launch, then about every five hours. The check sends each extension\'s id and version, and ilo\'s version, system and language, without cookies.'}
            </p>
            <p className="hosts">
              <code>{f.chromewebstore_google_com_1 ?? 'chromewebstore.google.com'}</code> <code>{f.field_clients2_google_com_1 ?? 'clients2.google.com'}</code>{" "}
              <code>{f.field_clients2_googleusercontent_com_1 ?? 'clients2.googleusercontent.com'}</code>
            </p>
          </dd>

          <dt id="security-updates">{f.text_23 ?? 'Chromium\'s security updates, from Google'}</dt>
          <dd>
            <p>
              {f.para_8 ?? 'ilo is built on ungoogled-chromium, which cuts Chromium\'s calls to Google. ilo brings one back, for safety: a check for three components that keep the browser from trusting what\'s known to be bad. They\'re the list of revoked certificates (CRLSet), the certificate authorities and logs Chromium trusts (PKI Metadata), and the certificate error helper. It runs a minute after launch, then every five hours.'}
            </p>
            <p>
              {f.para_9 ?? 'The check names ilo\'s engine version, your operating system and its version, and the components it has. It carries no cookies and nothing that ties one check to the next, but Google sees your IP address. There\'s no switch for it, as without it a revoked certificate would stay trusted.'}
            </p>
            <p className="hosts">
              <code className="path">{f.text_24 ?? 'update.googleapis.com/service/update2/json'}</code>{f.para_10 ?? ', with downloads only from'} <code>{f.dl_google_com_1 ?? 'dl.google.com'}</code>, <code>{f.text_25 ?? '*.gvt1.com'}</code> {f.para_5 ?? 'and'}{" "}
              <code>{f.text_26 ?? 'www.google.com/dl/'}</code>
            </p>
          </dd>

          <dt id="widevine">{f.text_27 ?? 'Widevine, for protected video on Linux'}</dt>
          <dd>
            <p>
              {f.para_11 ?? 'On Linux, Netflix and other protected video need Google\'s Widevine module, which ilo doesn\'t ship. Once you allow protected video, ilo downloads it, and keeps it up to date, from the same Google hosts as the security updates. Removing it in Settings stops that. On a Mac, protected video plays in macOS\'s own web engine, and on Windows with Windows\' own PlayReady, so ilo fetches nothing for it there.'}
            </p>
          </dd>

          <dt id="ad-block-lists">{f.text_28 ?? 'Ad block lists'}</dt>
          <dd>
            <p>
              {f.para_12 ?? 'ilo blocks ads with uBlock Origin, built in. It ships with its lists, so it blocks from the first page, and fetches new ones about once a week from the hosts the lists come from. uBlock Origin may also add a list for your language. Those hosts see your IP address and that the lists were fetched; the blocking itself happens on your computer, so nothing about the pages you visit goes with it. Settings › Ad Blocking › Block ads and trackers turns it off, and a site\'s own controls turn it off there.'}
            </p>
            <p className="hosts">
              <code>{f.ublockorigin_github_io_1 ?? 'ublockorigin.github.io'}</code> <code>{f.ublockorigin_pages_dev_1 ?? 'ublockorigin.pages.dev'}</code>{" "}
              <code>{f.cdn_jsdelivr_net_1 ?? 'cdn.jsdelivr.net'}</code> <code>{f.raw_githubusercontent_com_1 ?? 'raw.githubusercontent.com'}</code>{" "}
              <code>{f.publicsuffix_org_1 ?? 'publicsuffix.org'}</code> <code>{f.pgl_yoyo_org_1 ?? 'pgl.yoyo.org'}</code>{" "}
              <code>{f.text_29 ?? 'malware-filter.gitlab.io'}</code> <code>{f.text_30 ?? 'malware-filter.pages.dev'}</code>{" "}
              <code>{f.curbengh_github_io_1 ?? 'curbengh.github.io'}</code>
            </p>
          </dd>

          <dt id="updates">{f.text_31 ?? 'ilo\'s updates'}</dt>
          <dd>
            <p>
              {f.para_13 ?? 'Only a copy that updates itself checks. On a Mac and on Windows, ilo reads its update feed every 8 hours, sending its version and no profile of your system, and downloads an update from ilo\'s releases on GitHub, which hands the file over from its own download host. Each update is signed, and ilo checks the signature before it installs. A copy from the Microsoft Store leaves its updates to the Store. There\'s no switch to stop the checks yet ('}
              <a href={f.link_href_1 ?? 'https://github.com/MartinPTielemans/ilo/issues/1793'}>{f.link_label_1 ?? '#1793'}</a>).
            </p>
            <p className="hosts">
              <code className="path">
                {f.text_32 ?? 'github.com/MartinPTielemans/ilo/releases/download/updates/appcast.xml'}
              </code>{" "}
              <code>{f.text_33 ?? 'release-assets.githubusercontent.com'}</code>
            </p>
            <p>
              {f.para_14 ?? 'On Linux, only the Flatpak updates, through Flatpak\'s own remote, as your other Flatpak apps do. Installing it fetches the runtime it runs on from Flathub, if you don\'t have it yet.'}
            </p>
            <p className="hosts">
              <code>{f.dl_flathub_org_1 ?? 'dl.flathub.org'}</code>
            </p>
          </dd>

          <dt id="daily-count">{f.text_34 ?? 'A daily count'}, only if you turn it on</dt>
          <dd>
            <p>
              Once a day, about 30 seconds after ilo opens, or when you come back to it on a new
              day, ilo sends one count to ilo's server, so its makers know how many copies are in
              use. It says which version of ilo you have and whether it's a release or a nightly
              build, your operating system and its major version, and your chip. With it go four
              yes-or-no answers: whether it's the copy's first count since you turned it on, and
              whether it's its first today, this week and this month. ilo works those out from the
              date of its last count, which it keeps with the fact that you turned it on.
            </p>
            <p>
              {f.para_16 ?? 'The count has no ID, so no two counts can be tied together or to you. It carries no cookies and nothing about your pages, tabs, Spaces, agents, accounts or settings. A count that fails isn\'t sent again until ilo next opens that day, and a day ilo isn\'t used sends nothing. The server adds it to that day\'s totals and keeps only the numbers, not your IP address or the time. Like any server, it sees the address the count comes from; ilo-server doesn\'t keep or log it, but a proxy in front of it could.'}
            </p>
            <p>
              {f.para_17 ?? 'It\'s off until you turn it on: the first switch of the last step when ilo first opens, or Settings › Privacy › Send a daily usage count, which also turns it off again at once. A copy that sent counts before it was off by default stops with the update that made it so, and isn\'t asked again. The count goes to ilo\'s server whichever sync server you use, and a build of ilo that names no server sends none.'}
            </p>
            <p className="hosts">
              <code className="path">{f.text_35 ?? 'sync.ilobrowser.com/v1/daily'}</code>
            </p>
          </dd>

          <dt id="crash-reports">{f.text_36 ?? 'Crash reports'}, only the ones you send</dt>
          <dd>
            <p>
              {f.para_18 ?? 'When ilo crashes it writes a report on your computer, and the report leaves it only if you say so. The next time ilo opens, it asks whether to send that one. Settings › Privacy › Send crash reports, off unless you turn it on, sends each one without asking, and turning it off deletes those not yet sent.'}
            </p>
            <p>
              A report is what the crashed part of ilo was doing: its threads and their stacks,
              which can hold bits of what it was working on, the code it had loaded, and ilo's
              version, its switches, your graphics chip and your extensions' ids. Switches naming
              your folders are left out. It goes to {f.para_20 ?? 'Sentry, in the EU'}, told to keep no IP address
              with it, and carries no cookies.
            </p>
            <p className="hosts">
              <code>{f.field_o4512341293334528_ingest_de_sentry_io_1 ?? 'o4512341293334528.ingest.de.sentry.io'}</code>
            </p>
          </dd>

          <dt id="sync">Sync, only if you sign in</dt>
          <dd>
            <p>
              {f.para_21 ?? 'Sync is off until you sign in to an ilo account, in Settings › Sync or when ilo first opens. Signing in sends your email address, then a code mailed to you or a passkey, to the account\'s server: ilo\'s, unless you give ilo the address of one you run yourself from'} <a href={f.link_href_2 ?? 'https://github.com/MartinPTielemans/ilo-server'}>{f.link_label_2 ?? 'its source'}</a>{f.para_22 ?? '. It needs no Google account.'}
            </p>
            <p>
              {f.para_23 ?? 'Signed in, ilo syncs your Spaces and your first profile\'s bookmarks, passwords and open tabs. They\'re encrypted on your computer with your 24 recovery words, which only your devices have, and the server keeps them encrypted and turns away anything that arrives unencrypted. Even which site and username a password is for stays hidden.'}
            </p>
            <p>
              {f.para_24 ?? 'What the server can see is your email address and when your account was made. It knows each device by a label, such as "ilo on Mac", which can include its hardware model, as in "ilo on Mac (MacBookPro18,3)", with its form factor, its operating system and when it was last active. A device being added also gives its label and operating system. The server also sees a few of Chromium\'s settings it keeps unencrypted; and, for the rest, which kinds of data you sync, how many items, how large, when they change and how bookmarks nest, but not their names, addresses or contents. When your devices message each other through it, it sees when and how much, not what they say.'}
            </p>
            <p>
              {f.para_25 ?? 'Like any server, it sees the IP address each request comes from. ilo-server, the software it runs, doesn\'t log addresses, but a proxy in front of it could. Signing out stops it all.'}
            </p>
            <p className="hosts">
              <code>{f.sync_ilobrowser_com_1 ?? 'sync.ilobrowser.com'}</code>
            </p>
          </dd>
        </dl>
      </section>
    ),
    network: (f) => (
      /* vunora-anchor: textpage[0]/section[3] */
      <section id="network">
        <h2>{f.heading_3 ?? 'Names, proxies and the rest'}</h2>
        <p>
          {f.para_26 ?? 'ilo finds the sites you visit, and the services above, through your system\'s DNS, as your other apps do. It sends those lookups to no DNS service of its own.'}
        </p>
        <p>
          {f.para_27 ?? 'Where your system\'s proxy settings say to find a proxy automatically, as Windows\' do by default, ilo asks your local network for one ('}<code>{f.text_38 ?? 'wpad'}</code>{f.para_28 ?? '), as your system does.'}
        </p>
        <p>
          {f.para_29 ?? 'When you ask an agent from ilo, ilo runs the'} <code>{f.text_39 ?? 'claude'}</code> {f.para_19 ?? 'or'} <code>{f.text_40 ?? 'codex'}</code>{" "}
          {f.para_30 ?? 'program you installed, which talks to its own company under your account. ilo has no AI service of its own and sends it nothing itself.'}
        </p>
        <p>
          {f.para_31 ?? 'On a Windows computer joined to a work or school directory, ilo can sign you in to your organisation\'s sites with Windows\' own Microsoft sign-in, as your organisation set it up.'}
        </p>
      </section>
    ),
    section_2: (f) => (
      /* vunora-anchor: textpage[0]/section[4] */
      <section>
        <h2>{f.heading_4 ?? 'What ilo never sends'}</h2>
        <p>
          {f.para_32 ?? 'Nothing about what you do in ilo, and nothing for advertisers: the daily count above says only that a copy is in use. Of Google\'s services, ilo brings back only those above: no Safe Browsing, no Google sync and no Google metrics.'}
        </p>
      </section>
    ),
    section_3: (f) => (
      /* vunora-anchor: textpage[0]/section[5] */
      <section>
        <h2>{f.heading_5 ?? 'Someone else\'s build of ilo'}</h2>
        <p>
          {f.para_33 ?? 'ilo is open source, so anyone can build their own. Official builds differ from such a fork only in their name and logo, their signing keys and a few addresses: the update feed, where crash reports and the daily count go, where ad block lists come from and this site. A fork chooses its own. What a fork sends is up to whoever makes it, so read theirs.'}
        </p>
      </section>
    ),
    section_4: (f) => (
      /* vunora-anchor: textpage[0]/section[6] */
      <section>
        <h2>{f.heading_6 ?? 'This site'}</h2>
        <p>
          {f.para_34 ?? 'ilobrowser.com sets no cookies and runs no analytics or third-party scripts. Cloudflare serves it, and sees each request as any host does.'}
        </p>
      </section>
    ),
    checked: (f) => (
      /* vunora-anchor: textpage[0]/section[7] */
      <section id="checked">
        <h2>{f.heading_7 ?? 'How this list is checked'}</h2>
        <p>
          {f.para_35 ?? 'A check in ilo\'s code starts ilo on a new profile, waits through its first security check, opens a page and types a search, then reads every address ilo reached. It fails if ilo asked any host this page doesn\'t name, or one of those it names only for what you turn on. It runs on a Mac, Windows and Linux.'}
        </p>
      </section>
    ),
    section_5: (f) => (
      /* vunora-anchor: textpage[0]/section[8] */
      <section>
        <h2>{f.heading_8 ?? 'Questions and changes'}</h2>
        <p>
          {f.para_36 ?? 'Ask on'} <a href={`${SOURCE}/issues`}>{f.link_label_3 ?? 'GitHub'}</a>{f.para_37 ?? '. Every change to this page is in'}{" "}
          <a href={f.link_href_3 ?? 'https://github.com/MartinPTielemans/ilo-site/commits/main/src/routes/privacy.tsx'}>
            {f.link_label_4 ?? 'the site\'s history'}
          </a>
          {f.para_38 ?? '. Last changed 18 November 2026.'}
        </p>
      </section>
    ),
  }
  return (
    <TextPage
      title={f.textpage_title_1 ?? 'Privacy'}
      lead={
        <>
          {f.text_20 ?? 'ilo needs no account, has no ads, and sells nothing about you. If you turn it on, it sends one anonymous count a day. What leaves your computer is the pages you open, that count and the few checks below, each with where it goes.'}
        </>
      }
    >
      <VunoraSections page={cmsPage} fields={f} sections={sections} fallback={['at_a_glance', 'pages', 'section', 'network', 'section_2', 'section_3', 'section_4', 'checked', 'section_5']} />
    </TextPage>
  );
}
