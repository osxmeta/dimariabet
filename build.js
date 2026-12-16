/**
 * DIMARIABET - Build Script
 * Aktif CSS ve JS dosyalarını versiyonlu bundle'a birleştirir.
 *
 * Kullanım:
 *   node build.js          → aktif versiyonu yeniden build eder (aynı klasörün üstüne yazar)
 *   node build.js v2       → v2 olarak build eder
 *   node build.js --new    → en yüksek versiyon +1 (yeni klasör) olarak build eder
 *
 * Canlıya alma: build → git push → paneldeki loader'da V'yi yeni versiyona çevir.
 * (Aynı versiyonun üstüne yazmak jsDelivr önbelleği yüzünden geç yansır; değişiklik = --new)
 */

const fs = require('fs');
const path = require('path');
const bundler = require('./bundler');
const config = bundler.config;

const DIST = path.join(__dirname, 'dist');
const VERSION_FILE = path.join(DIST, 'version.json');
const CDN = 'https://cdn.jsdelivr.net/gh/' + config.REPO + '@' + config.BRANCH + '/dist/';

function getVersionInfo() {
    if (fs.existsSync(VERSION_FILE)) return JSON.parse(fs.readFileSync(VERSION_FILE, 'utf-8'));
    return { active: 'v1', versions: [] };
}

function num(v) { return parseInt(String(v).replace('v', ''), 10) || 0; }

function getTargetVersion() {
    const arg = process.argv[2];
    const info = getVersionInfo();
    if (arg === '--new') {
        const max = info.versions.reduce(function (m, v) { return Math.max(m, num(v)); }, 0);
        return 'v' + (max + 1);
    }
    if (arg) return arg.charAt(0) === 'v' ? arg : 'v' + arg;
    return info.active || 'v1';
}

/* Panelin JS alanına yapıştırılan TEK kod. <script> etiketi YOK (site kendisi sarıyor). */
function loaderSource(version) {
    return [
        '/* DIMARIABET Loader */',
        '(function () {',
        '    var V = "' + version + '";',
        '    var CDN = "' + CDN + '" + V;',
        '    var DEV = "http://localhost:3000";',
        '',
        '    // Geliştirme modu: adrese ?dmdev=1 ekle (kapatmak için ?dmdev=0)',
        '    try {',
        '        var q = new URLSearchParams(location.search).get("dmdev");',
        '        if (q === "1") localStorage.setItem("dm-dev", "1");',
        '        if (q === "0") localStorage.removeItem("dm-dev");',
        '    } catch (e) {}',
        '    var dev = false;',
        '    try { dev = localStorage.getItem("dm-dev") === "1"; } catch (e) {}',
        '    var BASE = dev ? DEV : CDN;',
        '    var bust = dev ? "?t=" + Date.now() : "";',
        '',
        '    if (document.getElementById("dm-bundle-css")) return;',
        '',
        '    var link = document.createElement("link");',
        '    link.id = "dm-bundle-css";',
        '    link.rel = "stylesheet";',
        '    link.href = BASE + "/bundle.css" + bust;',
        '    document.head.appendChild(link);',
        '',
        '    var s = document.createElement("script");',
        '    s.id = "dm-bundle-js";',
        '    s.src = BASE + "/bundle.js" + bust;',
        '    document.head.appendChild(s);',
        '})();',
        '',
    ].join('\n');
}

function build(version) {
    const dir = path.join(DIST, version);
    fs.mkdirSync(dir, { recursive: true });

    const css = bundler.buildCSS(version);
    const js = bundler.buildJS(version);
    fs.writeFileSync(path.join(dir, 'bundle.css'), css.content);
    fs.writeFileSync(path.join(dir, 'bundle.js'), js.content);

    const info = getVersionInfo();
    if (info.versions.indexOf(version) === -1) info.versions.push(version);
    info.versions.sort(function (a, b) { return num(a) - num(b); });
    info.active = version;
    info.lastBuild = new Date().toISOString();
    fs.writeFileSync(VERSION_FILE, JSON.stringify(info, null, 2) + '\n');

    fs.writeFileSync(path.join(DIST, 'loader.js'), loaderSource(version));

    console.log('');
    console.log('  DIMARIABET Build - ' + version);
    console.log('  ─────────────────────────────');
    console.log('  CSS: ' + css.count + ' dosya → dist/' + version + '/bundle.css');
    console.log('  JS:  ' + js.count + ' dosya → dist/' + version + '/bundle.js');
    console.log('  Versiyonlar: ' + info.versions.join(', '));
    console.log('');
    console.log('  Push sonrası:');
    console.log('  ' + CDN + version + '/bundle.css');
    console.log('  ' + CDN + version + '/bundle.js');
    console.log('  Panel JS alanına: dist/loader.js (V = "' + version + '")');
    console.log('');
}

build(getTargetVersion());
