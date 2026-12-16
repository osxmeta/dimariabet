/* DIMARIABET Loader */
(function () {
    var V = "v1";
    var CDN = "https://cdn.jsdelivr.net/gh/osxmeta/dimariabet@main/dist/" + V;
    var DEV = "http://localhost:3000";

    // Geliştirme modu: adrese ?dmdev=1 ekle (kapatmak için ?dmdev=0)
    try {
        var q = new URLSearchParams(location.search).get("dmdev");
        if (q === "1") localStorage.setItem("dm-dev", "1");
        if (q === "0") localStorage.removeItem("dm-dev");
    } catch (e) {}
    var dev = false;
    try { dev = localStorage.getItem("dm-dev") === "1"; } catch (e) {}
    var BASE = dev ? DEV : CDN;
    var bust = dev ? "?t=" + Date.now() : "";

    if (document.getElementById("dm-bundle-css")) return;

    var link = document.createElement("link");
    link.id = "dm-bundle-css";
    link.rel = "stylesheet";
    link.href = BASE + "/bundle.css" + bust;
    document.head.appendChild(link);

    var s = document.createElement("script");
    s.id = "dm-bundle-js";
    s.src = BASE + "/bundle.js" + bust;
    document.head.appendChild(s);
})();
