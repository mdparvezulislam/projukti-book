/**
 * Cloudflare Worker configuration for Projukti Book D1 Sync API.
 * Uses `cf` CLI conventions (https://developers.cloudflare.com/cf/projects/cloudflare-config/).
 * Replace `databaseId` after creating the D1 database (`cf d1 create projukti-book-db`).
 */
export default {
  name: "projukti-book-sync",
  main: "src/index.ts",
  compatibilityDate: "2026-12-30",
  observability: {
    enabled: true,
    traces: {
      enabled: true,
    },
  },
  d1Databases: [
    {
      binding: "DB",
      databaseName: "projukti-book-db",
      databaseId: "432bfeb2-ca6f-4739-a2f9-6d8d27ef73b8",
    },
  ],
};
