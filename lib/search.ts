import { site } from "./site";

// Keep preview builds pointing at the published origin.
export const origin = new URL(process.env.SITE_URL || site.url || "https://shaanks-studio.akbaridharmik8.workers.dev").origin;
export const absolute = (path: string) => new URL(path, origin).href;
