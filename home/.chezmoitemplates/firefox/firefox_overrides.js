/*** MY OVERRIDES ***/
user_pref("_user.js.parrot", "overrides section syntax error");

/* --- SHARED SETTINGS FOR ALL PROFILES --- */
/* Disable DoH */
user_pref("network.trr.mode", 5); // 0710

/* APPEARANCE ***/
user_pref("browser.tabs.inTitlebar", 0); // Disable title bar
user_pref("sidebar.verticalTabs", true); // [FF136+] [DEFAULT: false]

/* Dark Mode for Firefox internal pages & websites */
user_pref("browser.theme.toolbar-theme", 0); // 0 = Dark, 1 = Light, 2 = System
user_pref("browser.theme.content-theme", 0); // 0 = Dark, 1 = Light, 2 = System
user_pref("layout.css.prefers-color-scheme.content-override", 0); // 0 = Dark, 1 = Light, 2 = System
user_pref("privacy.fingerprintingProtection.overrides", "-CSSPrefersColorScheme");

/* Catppuccin Theme (controlled per-profile via installed XPI) */
user_pref("extensions.activeThemeID", "{2adf0361-e6d8-4b74-b3bc-3f450e8ebb69}");

/* UX FEATURES ***/
user_pref("extensions.pocket.enabled", false); // Pocket Account [FF46+]

/* 9001: Turn off previews when tabbing ***/
user_pref("browser.ctrlTab.recentlyUsedOrder", false);
/* 9002: Enable root certs for local CA ***/
user_pref("security.enterprise_roots.enabled", true);

/* Disable the Privacy-Preserving Attribution */
user_pref("dom.private-attribution.submission.enabled", false); // [FF128+]


/* --- PROXY SETTINGS (DIRECT PROFILES ONLY) --- */
{{ if .is_direct -}}
user_pref("network.proxy.type", 1);
user_pref("network.proxy.socks", "localhost");
user_pref("network.proxy.socks_port", 8881);
user_pref("network.proxy.socks_remote_dns", true);
{{ end -}}


/* --- HISTORY RETENTION (RFP ACTIVE OR DEFAULT PROFILE ONLY) --- */
{{ if or .rfp (not .is_direct) -}}
/* Keep tabs and history between reboots */
user_pref("browser.startup.page", 3); // 0102
user_pref("privacy.clearHistory.browsingHistoryAndDownloads", false);
user_pref("privacy.clearHistory.formdata", true);
user_pref("privacy.clearOnShutdown_v2.browsingHistoryAndDownloads", false);
user_pref("privacy.clearOnShutdown_v2.downloads", true);
user_pref("privacy.clearOnShutdown_v2.formdata", true);
user_pref("privacy.clearSiteData.browsingHistoryAndDownloads", false);
user_pref("privacy.clearSiteData.formdata", true);
{{ end -}}

user_pref("_user.js.parrot", "overrides section successful");
