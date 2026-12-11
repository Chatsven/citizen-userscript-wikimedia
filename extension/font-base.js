(function () {
    try {
        var base = chrome.runtime.getURL("fonts/");
        if (document.documentElement) {
            document.documentElement.setAttribute("data-cv-font-base", base);
        }
    } catch (e) {}
})();
