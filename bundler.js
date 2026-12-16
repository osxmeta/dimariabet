/**
 * DIMARIABET - Bundle üretici (build.js ve dev-server.js ortak kullanır)
 * Dev'de gördüğün bundle ile canlıya giden bundle birebir aynı olsun diye tek yerde.
 */

const fs = require('fs');
const path = require('path');
const config = require('./build.config');

const BASE = __dirname;

function embedBrand(content) {
    return content.replace(/@brand\/([a-z]+\.(?:svg|webp))/g, (_, name) => {
        const data = fs.readFileSync(path.join(BASE, 'src/brand', name));
        const type = name.endsWith('.svg') ? 'svg+xml' : 'webp';
        return 'data:image/' + type + ';base64,' + data.toString('base64');
    });
}

function read(file) {
    const p = path.join(BASE, file);
    if (!fs.existsSync(p)) {
        console.warn('  [!] Bulunamadı: ' + file);
        return null;
    }
    return fs.readFileSync(p, 'utf-8');
}

// Panelden kopyalanmış dosyalarda kalan <script> / </script> satırlarını temizle
function stripScriptTags(content) {
    return content
        .replace(/^\s*<script\b[^>]*>\s*$/gim, '')
        .replace(/^\s*<\/script>\s*$/gim, '');
}

function buildCSS(version) {
    let out = '/* DIMARIABET ' + version + ' */\n';
    let count = 0;
    config.CSS_FILES.forEach(function (file) {
        const c = read(file);
        if (c == null) return;
        out += '\n/* ===== ' + file + ' ===== */\n' + c.trim() + '\n';
        count++;
    });
    return { content: embedBrand(out), count: count };
}

/**
 * Her JS dosyası kendi IIFE + try/catch'i içine alınır:
 * bir dosya hata verirse diğerleri çalışmaya devam eder.
 * Bütün bundle çift yüklenmeye karşı korunur.
 */
function buildJS(version) {
    let body = '';
    let count = 0;
    config.JS_FILES.forEach(function (file) {
        const c = read(file);
        if (c == null) return;
        body += '\n/* ===== ' + file + ' ===== */\n' +
            ';(function(){ try {\n' + stripScriptTags(c).trim() + '\n' +
            '} catch (e) { console.error("[dimaria] ' + file + '", e); } })();\n';
        count++;
    });
    const out = '/* DIMARIABET ' + version + ' */\n' +
        ';(function(){\n' +
        'if (window.__DM_LOADED__) return; window.__DM_LOADED__ = true;\n' +
        '(window.DM = window.DM || {}).version = "' + version + '";\n' +
        body +
        '})();\n';
    return { content: embedBrand(out), count: count };
}

module.exports = { buildCSS: buildCSS, buildJS: buildJS, config: config };
