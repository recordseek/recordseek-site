// Where each browser gets RecordSeek. Shared by the home page (browser grid, install dialog)
// and the /pin help page.
// Edge has its own listing; every other Chromium-based browser installs from the Chrome Web Store.
export const chromeStore =
  "https://chrome.google.com/webstore/detail/recordseek/ekdikahbgfofidpjnldofcelffahiefl";
export const edgeStore =
  "https://microsoftedge.microsoft.com/addons/detail/recordseek/caandekadjbeifokbkmhfphjhopoobcp";
export const firefoxStore = "https://addons.mozilla.org/en-US/firefox/addon/recordseek/";
export const operaStore = "https://addons.opera.com/en/extensions/details/recordseek/";
export const APP_STORE_URL = "https://apps.apple.com/us/app/recordseek/id6822916040";

export const browsers = [
  { name: "Chrome", href: chromeStore },
  { name: "Firefox", href: firefoxStore },
  { name: "Edge", href: edgeStore },
  { name: "Opera", href: operaStore },
  { name: "Brave", href: chromeStore },
  { name: "Vivaldi", href: chromeStore },
  { name: "Arc", href: chromeStore },
  { name: "Orion", href: chromeStore },
  { name: "Whale", href: chromeStore },
  { name: "Yandex", href: chromeStore },
  { name: "Chromium", href: chromeStore },
  { name: "Safari", href: APP_STORE_URL },
];
