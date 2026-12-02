import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// The site is fully static (SSG) apart from no dynamic data sources, so the
// default OpenNext configuration is sufficient. Cache storage (R2/KV) is not
// required for this deployment.
export default defineCloudflareConfig({});
