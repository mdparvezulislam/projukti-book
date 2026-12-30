import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "bd.projukti.pdfplayer",
  appName: "প্রযুক্তি বুক",
  webDir: "dist",
  bundledWebRuntime: false,
  includePlugins: ["@capacitor/filesystem"],
  server: {
    androidScheme: "https",
  },
  android: {
    allowMixedContent: false,
    captureInput: true,
    webContentsDebuggingEnabled: false,
  },
  plugins: {
    CapacitorSQLite: {
      iosDatabaseLocation: "Library/CapacitorDatabase",
      androidIsEncryption: false,
    },
  },
};

export default config;
