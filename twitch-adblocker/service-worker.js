// Block Twitch ad tracking domains
const adURLs = [
  "*://*.ads.ttvnw.net/*",
  "*://*.adswtch.com/*",
  "*://*.static.ads.twitch.tv/*",
  "*://*.static.adswtch.com/*",
  "https://twitch.tv/api/live/*",
  "*://api.twitch.tv/*?ad=true*"
];

const rules = adURLs.map((url, index) => ({
  id: index + 1,
  priority: 1,
  action: { type: "block" },
  condition: { 
    urlFilter: url,
    resourceTypes: ["main_frame", "sub_frame", "script", "xmlhttprequest", "websocket", "other", "image", "media"]
  }
}));

chrome.declarativeNetRequest.updateDynamicRules({
  removeRuleIds: rules.map(rule => rule.id),
  addRules: rules
});
