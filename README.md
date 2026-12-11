<div align="center">
<h1>Citizen-Userscript-Wikimedia</h1>

<p>
<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/"><img src="assets/badges/1-cc-by-nc-sa.svg" alt="CC BY-NC-SA 4.0"></a><a href="https://github.com/StarCitizenTools/mediawiki-skins-Citizen"><img src="assets/badges/2-mediawiki-citizen-skin.svg" alt="MediaWiki Citizen Skin"></a><a href="https://zh.wikipedia.org/"><img src="assets/badges/3-zh-wikipedia.svg" alt="Chinese Wikipedia"></a><a href="https://wikimediafoundation.org/"><img src="assets/badges/4-wikimedia-foundation.svg" alt="Wikimedia Foundation"></a>
</p>

**English** [简体中文](https://github.com/Chatsven/citizen-userscript-wikimedia/blob/main/README.ZH-CN.md)

This script lets you use the [Citizen](https://github.com/StarCitizenTools/mediawiki-skins-Citizen) skin on Wikipedia and other Wikimedia projects.

This project **is not a fork of Citizen**, but a Citizen-style interface built with scripts on top of the Vector 2022 DOM.

<img width="3024" height="1895" alt="Citizen skin applied to a Wikipedia article" src="https://github.com/user-attachments/assets/dfe6670a-e49d-499e-95f4-4d14b754b595" />

</div>

## Compatibility Environment

| Browser Type | Browser Extension | Supported Script Managers |
| :---: | :---: | :---: |
| Chrome / Chromium Kernel [^1] | ✅ (v3.70+) | [Tampermonkey][Tampermonkey], [Violentmonkey][Violentmonkey] |
| Safari (All Platforms) | ❌ | [Tampermonkey][Tampermonkey], [Macaque][Macaque], [Stay][Stay] |

[^1]: [Except on mobile](https://support.google.com/chrome/answer/2664769?hl=zh-Hans#zippy=%2C%E5%9C%A8%E6%89%8B%E6%9C%BA%E4%B8%8A%E5%AE%89%E8%A3%85%E6%89%A9%E5%B1%95%E7%A8%8B%E5%BA%8F)

## Installation

| Browser Type | Browser Extension | User Scripts | Visual Extensions |
| :---: | :---: | :---: | :---: |
| Chrome / Chromium Kernel | ✅ | ✅ | ✅ |
| Safari (All Platforms) | ❌ | ✅ | ❌ |

### Browser Extension (Recommended)

Since v3.70, the user script and Visual Expansion are packaged into a single browser extension with bundled fonts. No script manager is required.

1. Download [citizen-for-wikimedia-v3.70.zip](https://github.com/Chatsven/citizen-userscript-wikimedia/releases/download/v3.70/citizen-for-wikimedia-v3.70.zip).
2. Unzip the downloaded archive.
3. Open Chrome, go to `chrome://extensions/`, and enable **"Developer Mode"** under "Extensions".
4. Click **"Load unpacked"**, select the **`extension`** folder, and click **"OK"**.
5. Open any `*.wikipedia.org` or `*.wikimedia.org` page to activate it. **This extension only runs on the Vector 2022 skin.**
6. If you previously installed the user script or Visual Expansion, disable them to avoid double initialization.
7. Restart your browser if necessary.

### User Scripts (Tampermonkey)

1. Install a userscript manager:
   - Recommended: [Tampermonkey][Tampermonkey]
2. **For Chrome / Chromium Kernel browsers:**
   1. Enable **"Developer Mode"** under "Extensions".
   2. Enable **"Allow User Scripts"** for your script manager extension under "Extensions".
   3. For details, see the [Tampermonkey FAQ](https://www.tampermonkey.net/faq.php#Q209).
3. Install from:
   - [GitHub](https://raw.githubusercontent.com/Chatsven/citizen-userscript-wikimedia/main/Citizen-UserScript/citizen-wikimedia-projects.user.js)
4. Open any `*.wikipedia.org` or `*.wikimedia.org` page to activate the script. **This script only runs on the Vector 2022 skin.**
5. Restart your browser if necessary.

### Visual Expansion

Visual Expansion is included in the browser extension since v3.70. The standalone download below is only needed for user script setups.

1. Download the [expansion](https://github.com/Chatsven/citizen-userscript-wikimedia/releases/download/v3.00/v3.00.zip).
2. Unzip the downloaded archive.
3. Open Chrome, go to `chrome://extensions/`, and enable **"Developer Mode"** under "Extensions".
4. Click **"Load unpacked"**, select the **`Citizen-Visual-Expansion`** folder, and click **"OK"**.
5. Open any `*.wikipedia.org` or `*.wikimedia.org` page to activate it. **This script only runs on the Vector 2022 skin, and depends on `citizen-wikimedia-projects.user.js`.**
6. Restart your browser if necessary.

## Compatibility

* This project has only been tested on Chinese Wikipedia, and may not work correctly in most other languages.
* This project may conflict with some gadgets. Known compatible gadgets: `Hotcat`.

## Licensing

Unless otherwise stated, this project is licensed under [**CC BY-NC-SA 4.0**](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en), and additional terms may apply.

<!-- LINK GROUP -->

[Tampermonkey]: https://www.tampermonkey.net/ "Tampermonkey"
[Violentmonkey]: https://violentmonkey.github.io/ "Violentmonkey"
[Macaque]: https://macaque.app/ "Macaque"
[Stay]: https://apps.apple.com/cn/app/stay-for-safari-%E6%B5%8F%E8%A7%88%E5%99%A8%E4%BC%B4%E4%BE%A3/id1591620171 "Stay"
