// Avdhesh Tools - content script
const STYLE_ID = "avdhesh-tools-dark";

function toggleDarkMode() {
  const existing = document.getElementById(STYLE_ID);
  if (existing) {
    existing.remove();
    return false;
  }
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent =
    "html { filter: invert(1) hue-rotate(180deg); } img, video { filter: invert(1) hue-rotate(180deg); }";
  document.head.appendChild(style);
  return true;
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "toggle-dark") {
    sendResponse({ darkMode: toggleDarkMode() });
  } else if (message.type === "count-words") {
    const text = document.body ? document.body.innerText : "";
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    sendResponse({ words });
  }
});
