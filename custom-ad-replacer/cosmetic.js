(() => {
  "use strict";

  const AD_SELECTORS = [
    "ins.adsbygoogle",
    "[data-ad-slot]",
    "[data-ad-client]",
    "[id^='div-gpt-ad']",
    ".ad-slot",
    ".ad-banner",
    ".sponsored-ad"
  ];

  const DEFAULT_SETTINGS = {
    mode: "text",
    replacementText: "Ad blocked · Replaced with custom content",
    replacementImageUrl: "",
    replacementLinkUrl: ""
  };

  function resolveImageUrl(rawUrl) {
    if (!rawUrl) return "";
    if (rawUrl.startsWith("https://") || rawUrl.startsWith("chrome-extension://")) {
      return rawUrl;
    }
    return chrome.runtime.getURL(rawUrl.replace(/^\/+/, ""));
  }

  function buildReplacement(settings) {
    const wrapper = document.createElement("div");
    wrapper.dataset.customAdReplaced = "true";
    wrapper.style.cssText =
      "border:1px dashed #94a3b8;padding:12px;border-radius:8px;background:#f8fafc;color:#0f172a;font-size:13px;";

    if (settings.mode === "image" && settings.replacementImageUrl) {
      const img = document.createElement("img");
      img.src = resolveImageUrl(settings.replacementImageUrl);
      img.alt = settings.replacementText || DEFAULT_SETTINGS.replacementText;
      img.style.cssText = "max-width:100%;height:auto;display:block;border-radius:6px;";
      wrapper.appendChild(img);
    } else {
      wrapper.textContent = settings.replacementText || DEFAULT_SETTINGS.replacementText;
    }

    if (settings.replacementLinkUrl) {
      const link = document.createElement("a");
      link.href = settings.replacementLinkUrl;
      link.rel = "noopener noreferrer nofollow";
      link.target = "_blank";
      link.append(...wrapper.childNodes);
      wrapper.appendChild(link);
    }

    return wrapper;
  }

  async function applyReplacements() {
    const stored = await chrome.storage.sync.get(DEFAULT_SETTINGS);
    const settings = { ...DEFAULT_SETTINGS, ...stored };
    const selector = AD_SELECTORS.join(",");
    const slots = document.querySelectorAll(selector);

    for (const slot of slots) {
      if (slot.dataset.customAdProcessed === "true") continue;
      slot.dataset.customAdProcessed = "true";
      slot.replaceChildren(buildReplacement(settings));
    }
  }

  const observer = new MutationObserver(() => {
    applyReplacements().catch(() => {});
  });

  document.addEventListener("DOMContentLoaded", () => {
    applyReplacements().catch(() => {});
    observer.observe(document.body || document.documentElement, {
      childList: true,
      subtree: true
    });
  });

  chrome.storage.onChanged.addListener((_changes, area) => {
    if (area === "sync") {
      document.querySelectorAll('[data-custom-ad-processed="true"]').forEach((el) => {
        delete el.dataset.customAdProcessed;
      });
      applyReplacements().catch(() => {});
    }
  });
})();
