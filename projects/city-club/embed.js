/* ?embed: the page sits inside the combined story page (index.html). It hides
   its own chrome and tells the parent how tall it is, so the frame never scrolls. */
(function () {
  if (!/[?&]embed\b/.test(location.search)) return;
  document.documentElement.classList.add("embed");
  const send = () => parent.postMessage({ bccHeight: Math.ceil(document.body.getBoundingClientRect().height) }, location.origin);
  addEventListener("DOMContentLoaded", () => { new ResizeObserver(send).observe(document.body); send(); });
  addEventListener("load", send);
})();
