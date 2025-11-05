import * as path from "path";

import { defineConfig, UserManifest } from "wxt";

// See https://wxt.dev/api/config.html
export default defineConfig({
  modules: ["@wxt-dev/module-react"],
  webExt: {
    binaries: {
      chrome: "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser",
    },
    chromiumArgs: [
      "--auto-open-devtools-for-tabs",
      "--hide-crash-restore-bubble",
      "--enable-extension-activity-logging",
      `--user-data-dir=${path.join(__dirname, ".browser-profiles/brave")}`,
    ],
    startUrls: ["https://www.linkedin.com/"],
  },
  manifest: (configEnv) => {
    // const browserName =
    //   configEnv.browser.charAt(0).toUpperCase() + configEnv.browser.slice(1);

    // let buildVersion = 0; // For dev purposes
    // if (process.env.BUILD_VERSION) {
    //   buildVersion = parseInt(process.env.BUILD_VERSION, 10);
    // }
    // if (isNaN(buildVersion)) {
    //   throw new Error('BUILD_VERSION must be a number');
    // }

    // let version = JSON.parse(
    //   fs.readFileSync(path.resolve(__dirname, 'package.json')).toString(),
    // ).version;

    // if (configEnv.browser === 'safari') {
    //   const [v1, v2, v3] = version.split('.');
    //   // App Store requires a version number in the format of X.X.X and we need to fit a build number there as well
    //   version = `${v1}${v2}`.replace(/^0+/, '') + `.${v3}`;
    // }

    const manifestConf = {
      author: { email: "aa@aaa.com", name: "aa" },
      description: `Marketing Tool for LinkedIn`,
      externally_connectable: {
        ids: ["*"],
        matches: [
          "https://*.linkedin.com/*",
          "http://localhost:3030/*",
          "http://localhost:*/*",
        ],
      },
      // TODO: Change this to the actual homepage
      homepage_url: "https://linkedin.com/",
      host_permissions: ["https://*/*", "http://*/*"],
      icons: { 128: "/icon/128.png" },
      name: "Marketing Tool for Linkedin",
      permissions: ["tabs", "storage", "scripting"],
      version: "1.0.0",
      web_accessible_resources: [
        {
          // extension_ids: [],
          matches: ["<all_urls>"],
          resources: ["injected.js"],
        },
      ],
    } as UserManifest;

    manifestConf.key =
      "MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAnkREArP/HX1PBZkWWDeoDFirL9EiYlkIN7JPGFFg0Bh1GdfJeCpfdHXyfizg+YWYVyJ5i5qFIVD92ATxZqecEF1VCmB33fyyWdKtmZ/d7wlGPLD7u8HlT81bGv0YZR10hVAknHaS+gnvd2WQrOgCosCm+u2vIQaPfeEk2gwl9yqysnY3I1BbX73Xl01pVcaWSQXgm8r9TFo5aRzb56aEObT/3UkYM+8NB/V3LOXSWAaHOtOsDrEaJi3fdOzUFO2XqjIhwmDHausA8p6tyvzRHji7Y0NXmjmjj+Vu2Jdi+zFBTw4kTASZuwExoZBVccUcdcbDZTo+LgCHFkQNeLGNdwIDAQAB";
    // id: mhcfdnhmheppbeoghhkcnmggkocljlaa
    // }

    return manifestConf;
  },
});
