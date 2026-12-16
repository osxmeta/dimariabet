/**
 * DIMARIABET - Local Dev Server (bağımlılık yok, sadece Node)
 *
 *   node dev-server.js        (veya: npm run dev)
 *
 * /bundle.css ve /bundle.js her istekte src/'den taze üretilir (build ile birebir aynı içerik).
 *
 * Canlı sitede yerel kodu görmenin 2 yolu:
 *  1) Loader panelde yüklüyse: https://dimariabet.com/?dmdev=1  → artık her sayfada localhost'tan yükler
 *     (site her linkte tam yenileme yaptığı için en rahatı bu). Kapatmak: ?dmdev=0
 *  2) Loader henüz panelde değilse: http://localhost:3000 sayfasındaki bookmarklet (her sayfada tekrar tıkla)
 */

const http = require('http');
const bundler = require('./bundler');

const PORT = 3000;

const bookmarklet = "javascript:void(function(){if(document.getElementById('dm-bundle-css'))return;" +
    "var t='?t='+Date.now(),l=document.createElement('link');l.id='dm-bundle-css';l.rel='stylesheet';" +
    "l.href='http://localhost:" + PORT + "/bundle.css'+t;document.head.appendChild(l);" +
    "var s=document.createElement('script');s.id='dm-bundle-js';s.src='http://localhost:" + PORT + "/bundle.js'+t;" +
    "document.head.appendChild(s)})()";

function page() {
    const c = bundler.config;
    return '<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>DIMARIA DEV</title>' +
        '<style>body{background:#1a2738;color:#f7fafc;font-family:-apple-system,Segoe UI,sans-serif;max-width:680px;margin:60px auto;padding:0 20px;line-height:1.6}' +
        'a.bm{display:inline-block;background:#1475e1;color:#fff;padding:10px 22px;border-radius:8px;text-decoration:none;font-weight:700}' +
        'code{background:#13232d;padding:2px 6px;border-radius:4px;color:#9fbed0}li{color:#9fbed0}</style></head><body>' +
        '<h1>DIMARIA DEV</h1>' +
        '<p><b>Yol 1 (loader paneldeyse):</b> <code>https://dimariabet.com/?dmdev=1</code> aç. Kapatmak için <code>?dmdev=0</code>.</p>' +
        '<p><b>Yol 2 (bookmarklet):</b> Butonu yer imleri çubuğuna sürükle, sitede tıkla:</p>' +
        '<p><a class="bm" href="' + bookmarklet + '">DIMARIA DEV</a></p>' +
        '<h3>CSS (' + c.CSS_FILES.length + ')</h3><ul>' + c.CSS_FILES.map(f => '<li>' + f + '</li>').join('') + '</ul>' +
        '<h3>JS (' + c.JS_FILES.length + ')</h3><ul>' + c.JS_FILES.map(f => '<li>' + f + '</li>').join('') + '</ul>' +
        '</body></html>';
}

http.createServer(function (req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Private-Network', 'true');
    res.setHeader('Cache-Control', 'no-cache, no-store');
    if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }

    // build.config.js değişikliklerini de anında görmek için cache'i temizle
    delete require.cache[require.resolve('./build.config')];
    delete require.cache[require.resolve('./bundler')];

    const url = req.url.split('?')[0];
    try {
        if (url === '/bundle.css') {
            res.setHeader('Content-Type', 'text/css; charset=utf-8');
            return res.end(require('./bundler').buildCSS('dev').content);
        }
        if (url === '/bundle.js') {
            res.setHeader('Content-Type', 'text/javascript; charset=utf-8');
            return res.end(require('./bundler').buildJS('dev').content);
        }
        if (url === '/') {
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            return res.end(page());
        }
    } catch (e) {
        res.writeHead(500); return res.end(String(e));
    }
    res.writeHead(404); res.end('404');
}).listen(PORT, function () {
    console.log('\n  DIMARIA DEV → http://localhost:' + PORT + '\n');
});
