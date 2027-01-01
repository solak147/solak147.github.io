function drawCode() {
    if (!window.hljs) return;
    document.querySelectorAll('pre code:not(.hljs)').forEach((el) => {
        window.hljs.highlightElement(el);
    });
}
