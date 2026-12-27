import { createFileRoute } from "@tanstack/react-router";
import { PlatformPage } from "../components/platform-page";
import { platformHead } from "../seo";
import { fetchPage, useVunoraEditScope, loadBlocks } from "../lib/vunora";

export const Route = createFileRoute("/windows")({
  loader: () => loadBlocks(["26e62b6a6cdb7701", "9f07c8e2a1cbe072"]),
  head: () => platformHead("windows"),
  component: () => {
  const { data: cmsPage } = fetchPage("windows");
  useVunoraEditScope(cmsPage, "src/routes/windows.tsx");
  return <PlatformPage id="windows" />
},
});
