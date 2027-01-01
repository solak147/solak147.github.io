function drawCode() {
    if (!window.hljs) return;
    document.querySelectorAll('pre code:not(.hljs)').forEach((el) => {
        window.hljs.highlightElement(el);
    });
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
