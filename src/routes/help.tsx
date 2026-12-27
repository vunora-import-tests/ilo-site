import { createFileRoute } from "@tanstack/react-router";
import { Fragment } from "react";
import { pageHead } from "../seo";
import { TextPage } from "../components/text-page";
import { SOURCE } from "../downloads";
import { FAQ, faqData } from "../faq";
import { fetchPage, useFields, useVunoraEditScope, loadPage, VunoraSections, type VunoraSectionMap } from "../lib/vunora";

export const Route = createFileRoute("/help")({
  loader: () => loadPage("help", { blocks: ["26e62b6a6cdb7701", "9f07c8e2a1cbe072"] }),
  head: () =>
    pageHead({
      path: "/help",
      title: "Help · ilo",
      description:
        "How to use ilo: installing it on Mac, Windows and Linux, Spaces and profiles, tabs, the command bar, split view, extensions, ad blocking and updates, and answers to common questions.",
      data: faqData(),
    }),
  component: Help,
});

// The keys are the app's (the browser's docs/ux-spec.md › Keyboard). Off the Mac each is pressed
// with Ctrl for ⌘ and Alt for ⌃, which the page says once rather than at every key.
function Help() {
  const { data: cmsPage } = fetchPage("help", { loaded: Route.useLoaderData() });
  const f = useFields(cmsPage);
  useVunoraEditScope(cmsPage, "src/routes/help.tsx");
  const sections: VunoraSectionMap = {
    navigation: (f) => (
      /* vunora-anchor: textpage[0]/nav[0] */
      <nav className="toc" aria-label={f.nav_aria_label_1 ?? 'On this page'}>
        <a href="#install">{f.link_label_1 ?? 'Installing'}</a>
        <a href="#spaces">{f.link_label_2 ?? 'Spaces and profiles'}</a>
        <a href="#tabs">{f.link_label_3 ?? 'Tabs'}</a>
        <a href="#command-bar">{f.link_label_4 ?? 'The command bar'}</a>
        <a href="#split">{f.link_label_5 ?? 'Split view'}</a>
        <a href="#extensions">{f.link_label_6 ?? 'Extensions and ad blocking'}</a>
        <a href="#updates">{f.link_label_7 ?? 'Updates'}</a>
        <a href="#problem">{f.link_label_8 ?? 'Reporting a problem'}</a>
        <a href="#questions">{f.link_label_9 ?? 'Questions'}</a>
      </nav>
    ),
    install: (f) => (
      /* vunora-anchor: textpage[0]/section[0] */
      <section id="install">
        <h2>{f.heading_1 ?? 'Installing'}</h2>
        <p>
          {f.para_1 ?? 'On a Mac, ilo needs macOS 15 Sequoia or later on Apple silicon. Open the download and drag ilo into Applications.'}
        </p>
        <p>
          {f.para_2 ?? 'On Windows, ilo needs 64-bit Windows 10 or later. Run the installer, which installs ilo for you alone and asks for no administrator. The installer isn\'t signed yet, so Windows may say it protected your PC: choose More info, then Run anyway.'}
        </p>
        <p>
          {f.para_3 ?? 'On Linux, ilo is a Flatpak for x64. Open the download with your software centre, or run'}{" "}
          <code>{f.text_1 ?? 'flatpak install --user ilo-linux-x86_64.flatpak'}</code> {f.para_4 ?? 'where you saved it. Flatpak fetches the runtime ilo runs on from Flathub if you don\'t have it.'}
        </p>
        <p>
          {f.para_5 ?? 'To bring your tabs, bookmarks and history from another browser, choose Import from Other Browsers… in the ilo menu, or type "import" in the command bar.'}
        </p>
      </section>
    ),
    spaces: (f) => (
      /* vunora-anchor: textpage[0]/section[1] */
      <section id="spaces">
        <h2>{f.heading_2 ?? 'Spaces and profiles'}</h2>
        <p>
          {f.para_7 ?? 'A Space holds the tabs for one part of your life, such as work or a trip, each with its own colour. Switch Spaces with'} <kbd>{f.text_2 ?? '⌃1'}</kbd> {f.para_8 ?? 'to'} <kbd>{f.text_3 ?? '⌃9'}</kbd>, <kbd>⌥⌘←</kbd> {f.para_6 ?? 'and'}{" "}
          <kbd>⌥⌘→</kbd>{f.para_9 ?? ', a click on a dot at the foot of the sidebar, or a two-finger swipe over the sidebar.'}
        </p>
        <p>
          {f.para_10 ?? 'A profile holds your logins, cookies, history and extensions. Several Spaces can share a profile, so you stay signed in across them, or a Space can have a profile of its own to keep a work account apart.'}
        </p>
      </section>
    ),
    tabs: (f) => (
      /* vunora-anchor: textpage[0]/section[2] */
      <section id="tabs">
        <h2>{f.heading_3 ?? 'Tabs'}</h2>
        <p>
          {f.para_11 ?? 'The sidebar keeps a Space\'s tabs. New tabs go under Today. Pin a tab with'} <kbd>{f.text_4 ?? '⌘D'}</kbd> {f.para_12 ?? 'to keep it, or drag it into the favorites at the top, which the Spaces of a profile share unless you choose otherwise in Settings › General.'} <kbd>{f.text_5 ?? '⌘S'}</kbd> {f.para_13 ?? 'hides the sidebar and shows it again.'}
        </p>
        <p>
          {f.para_14 ?? 'Today tabs tidy themselves: one you haven\'t looked at for 12 hours goes to the archive, as one you close with'} <kbd>{f.text_6 ?? '⌘W'}</kbd> {f.para_15 ?? 'does. Clear, or'} <kbd>{f.text_7 ?? '⇧⌘K'}</kbd>{f.para_16 ?? ', closes Today\'s tabs but the one you\'re on, and'} <kbd>{f.text_8 ?? '⌘Z'}</kbd> {f.para_17 ?? 'brings them back.'} <kbd>{f.text_9 ?? '⇧⌘T'}</kbd> {f.para_18 ?? 'reopens the tab you closed last. The archive is in the Library,'} <kbd>{f.text_10 ?? '⇧⌘L'}</kbd>{f.para_19 ?? ', for 30 days.'}
        </p>
      </section>
    ),
    command_bar: (f) => (
      /* vunora-anchor: textpage[0]/section[3] */
      <section id="command-bar">
        <h2>{f.heading_4 ?? 'The command bar'}</h2>
        <p>
          <kbd>{f.text_11 ?? '⌘T'}</kbd> {f.para_20 ?? 'opens the command bar. Type an address, a search, an open tab\'s name or a command, such as "clear cookies", and press Return.'} <kbd>{f.text_12 ?? '⌘L'}</kbd> {f.para_21 ?? 'opens it on the page\'s address to change it.'} <kbd>{f.text_13 ?? '⇧⌘C'}</kbd> {f.para_22 ?? 'copies the page\'s address.'}
        </p>
      </section>
    ),
    split: (f) => (
      /* vunora-anchor: textpage[0]/section[4] */
      <section id="split">
        <h2>{f.heading_5 ?? 'Split view'}</h2>
        <p>
          <kbd>⌃⇧=</kbd> {f.para_23 ?? 'adds a page beside the one you\'re on, and you can drag a tab from the sidebar onto the page to split it there. A split stays together in the sidebar as one row.'}
        </p>
      </section>
    ),
    extensions: (f) => (
      /* vunora-anchor: textpage[0]/section[5] */
      <section id="extensions">
        <h2>{f.heading_6 ?? 'Extensions and ad blocking'}</h2>
        <p>
          {f.para_24 ?? 'Chrome\'s extensions work in ilo: install them from the Chrome Web Store, and find them in the Extensions menu. ilo blocks ads and trackers from the start. If a site breaks, turn blocking off for that site in Site Controls, the button in the address field, or everywhere in Settings › Ad Blocking.'}
        </p>
      </section>
    ),
    updates: (f) => (
      /* vunora-anchor: textpage[0]/section[6] */
      <section id="updates">
        <h2>{f.heading_7 ?? 'Updates'}</h2>
        <p>
          {f.para_25 ?? 'ilo updates itself. To look now, choose Check for Updates… in the ilo menu, or type "update" in the command bar. On Linux, Flatpak updates it with your other Flatpak apps. What changed is in the'} <a href="/changelog">{f.link_label_10 ?? 'changelog'}</a>.
        </p>
      </section>
    ),
    problem: (f) => (
      /* vunora-anchor: textpage[0]/section[7] */
      <section id="problem">
        <h2>{f.heading_8 ?? 'Reporting a problem'}</h2>
        <p>
          {f.para_26 ?? 'Help › Report a Problem… opens a new issue on GitHub with ilo\'s version and your system filled in. Nothing is sent until you submit it. You can also'}{" "}
          <a href={`${SOURCE}/issues`}>{f.link_label_11 ?? 'look through the issues'}</a> {f.para_27 ?? 'others have reported. What ilo sends and where is on'} <a href="/privacy">{f.link_label_12 ?? 'Privacy'}</a>.
        </p>
      </section>
    ),
    questions: (f) => (
      /* vunora-anchor: textpage[0]/section[8] */
      <section id="questions">
        <h2>{f.heading_9 ?? 'Questions'}</h2>
        <dl className="services">
          {FAQ.map(({ question, answer }) => (
            <Fragment key={question}>
              <dt>{question}</dt>
              <dd>
                <p>{answer}</p>
              </dd>
            </Fragment>
          ))}
        </dl>
      </section>
    ),
  }
  return (
    <TextPage
      title={f.textpage_title_1 ?? 'Help'}
      lead={
        <>
          The short version of how ilo works. The keys are the Mac's: on Windows and Linux, press
          Ctrl for <kbd>⌘</kbd> and Alt for <kbd>⌃</kbd>. Settings › Shortcuts lists them all and
          lets you change them.
        </>
      }
    >
      <VunoraSections page={cmsPage} fields={f} sections={sections} fallback={['navigation', 'install', 'spaces', 'tabs', 'command_bar', 'split', 'extensions', 'updates', 'problem', 'questions']} />
    </TextPage>
  );
}
