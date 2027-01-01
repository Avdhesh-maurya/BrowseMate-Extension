const status = document.getElementById("status");

async function activeTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

document.getElementById("copy-url").addEventListener("click", async () => {
  const tab = await activeTab();
  await navigator.clipboard.writeText(tab.title + "\n" + tab.url);
  status.textContent = "Copied title + URL.";
});

document.getElementById("toggle-dark").addEventListener("click", async () => {
  const tab = await activeTab();
  try {
    const res = await chrome.tabs.sendMessage(tab.id, { type: "toggle-dark" });
    status.textContent = res.darkMode ? "Dark mode on." : "Dark mode off.";
  } catch (e) {
    status.textContent = "This page does not allow content scripts.";
  }
});

document.getElementById("count-words").addEventListener("click", async () => {
  const tab = await activeTab();
  try {
    const res = await chrome.tabs.sendMessage(tab.id, { type: "count-words" });
    status.textContent = res.words.toLocaleString() + " words on this page.";
  } catch (e) {
    status.textContent = "This page does not allow content scripts.";
  }
});
