/* Hide main until app.js has drawn it (stops layout shift). Safety: show anyway after 3 s. */
document.documentElement.classList.add("loading");
setTimeout(function () { document.documentElement.classList.remove("loading"); }, 3000);
