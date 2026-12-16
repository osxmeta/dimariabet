/* DIMARIABET Loader */
(function () {
    var V = "v13";
    var BASE = "https://cdn.jsdelivr.net/gh/osxmeta/dimariabet@main/dist/" + V;
    var l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = BASE + "/bundle.css";
    document.head.appendChild(l);
    var s = document.createElement("script");
    s.src = BASE + "/bundle.js";
    document.head.appendChild(s);
})();
