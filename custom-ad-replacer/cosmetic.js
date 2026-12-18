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
