import { createFileRoute } from "@tanstack/react-router";
import { PlatformPage } from "../components/platform-page";
import { platformHead } from "../seo";
import { fetchPage, useVunoraEditScope, loadBlocks } from "../lib/vunora";

export const Route = createFileRoute("/mac")({
  loader: () => loadBlocks(["26e62b6a6cdb7701", "9f07c8e2a1cbe072"]),
  head: () => platformHead("mac"),
  component: () => {
  const { data: cmsPage } = fetchPage("mac");
  useVunoraEditScope(cmsPage, "src/routes/mac.tsx");
  return <PlatformPage id="mac" />
},
});
