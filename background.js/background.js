// Avdhesh Tools - background service worker
chrome.runtime.onInstalled.addListener(() => {
  console.log("Avdhesh Tools installed.");
  chrome.storage.local.set({ darkMode: false });
});





