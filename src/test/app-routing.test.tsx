import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("keeps both public pages inside the GitHub repository path", () => {
    // BASE_URL is replaced at compile time, so exercise the Pages router settings directly.
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() }, basepath: "/landing-page/", trailingSlash: "always" });
    // matchRoutes takes internal paths; browser history strips the base path before matching.
    expect(router.matchRoutes("/").at(-1)?.routeId).toBe("/");
    expect(router.matchRoutes("/privacy/").at(-1)?.routeId).toBe("/privacy");
    expect(router.buildLocation({ to: "/privacy" }).href).toBe("/landing-page/privacy/");
    expect(router.buildLocation({ to: "/" }).href).toBe("/landing-page/");
  });
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});
