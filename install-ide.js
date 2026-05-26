/**
 * install-ide.js — Installer for Antigravity IDE (AutoClicker & Indonesian separate)
 * 
 * IDE uses unpacked structure (app/) instead of app.asar.
 * Injects via <script> tags in workbench.html.
 * Automatically disables integrity check (checksums) in product.json.
 * Integrates translation of settings and other Webview frames.
 * 
 * Usage:
 *   node install-ide.js                    — Install (defaults to Clicker only on English systems, both on Indonesian systems)
 *   node install-ide.js --only-clicker     — Install AutoClicker only
 *   node install-ide.js --only-indonesian  — Install Indonesian Translator only
 *   node install-ide.js --with-indonesian  — Install both AutoClicker and Indonesian Translator
 *   node install-ide.js --uninstall        — Uninstall all
 */

const fs = require('fs');
const path = require('path');

const MARKER_AC = '<!-- AntiG AutoClicker -->';
const MARKER_RU = '<!-- AntiG Indonesian -->';
const MARKER_WV = '<!-- AntiG Webview Indonesian -->';

// Determine OS locale
const sysLocale = (
    process.env.LANG ||
    process.env.LC_ALL ||
    (typeof Intl !== 'undefined' ? Intl.DateTimeFormat().resolvedOptions().locale : '') ||
    ''
).toLowerCase();
const isId = sysLocale.startsWith('id');

// Translation dictionary for IDE installer
const L = {
    id: {
        title: '=== Pemasang Antigravity IDE (Terpisah) ===\n',
        errorNotFound: 'KESALAHAN: Antigravity IDE tidak ditemukan!',
        errorAsar: 'KESALAHAN: IDE menggunakan app.asar. Pemasang ini dirancang untuk struktur unpacked.',
        errorHtmlNotFound: 'KESALAHAN: workbench.html tidak ditemukan!',
        htmlFound: 'workbench.html ditemukan di:',
        backupHtml: 'Membuat cadangan workbench.html...',
        installClicker: 'Memasang AutoClicker...',
        copied: '  Disalin ke:',
        acInjected: '  Tag AutoClicker ditambahkan ke workbench.html',
        acRemoved: '  Tag AutoClicker dihapus dari html.',
        acUnlinked: '  File lama AutoClicker dihapus.',
        installRussifier: 'Memasang Penerjemah Bahasa Indonesia...',
        ruInjected: '  Tag Penerjemah Bahasa Indonesia ditambahkan ke workbench.html',
        ruRemoved: '  Tag Penerjemah Bahasa Indonesia dihapus dari html.',
        ruUnlinked: '  File lama Penerjemah Bahasa Indonesia dihapus.',
        backupJetski: 'Membuat cadangan workbench-jetski-agent.html...',
        jetskiRuInjected: '  Tag Penerjemah Bahasa Indonesia ditambahkan ke workbench-jetski-agent.html',
        jetskiAcInjected: '  Tag AutoClicker ditambahkan ke workbench-jetski-agent.html',
        backupWebview: 'Membuat cadangan webview/index.html...',
        webviewRuInjected: '  Penerjemah Bahasa Indonesia inline disuntikkan ke webview/index.html dengan bypass CSP',
        webviewRuRemoved: '  Penerjemah Bahasa Indonesia dihapus dari webview.',
        backupProduct: 'Membuat cadangan product.json...',
        checksumsDisabled: 'Pemeriksaan integritas (checksums) dinonaktifkan di product.json (mengatasi kesalahan "instalasi rusak").',
        checksumsError: 'Gagal mengubah product.json:',
        success: '\n=== Pemasangan selesai! ===\nSilakan restart Antigravity IDE.',
        uninstallTitle: '=== Menghapus Pemasangan dari Antigravity IDE ===\n',
        htmlRestored: 'workbench.html dipulihkan dari cadangan.',
        htmlTagsRemoved: 'Tag injeksi dihapus dari workbench.html.',
        jetskiRestored: 'workbench-jetski-agent.html dipulihkan dari cadangan.',
        jetskiTagsRemoved: 'Tag injeksi dihapus dari workbench-jetski-agent.html.',
        webviewRestored: 'webview/index.html dipulihkan dari cadangan.',
        webviewTagsRemoved: 'Tag injeksi dihapus dari webview/index.html.',
        webviewUnlinked: 'antig_indo.js dihapus dari webview.',
        productRestored: 'product.json dipulihkan dari cadangan asli.',
        acDeleted: 'antig_autoclicker.js dihapus.',
        ruDeleted: 'antig_indo.js dihapus.',
        uninstallSuccess: '\nPenghapusan pemasangan berhasil diselesaikan!'
    },
    en: {
        title: '=== Antigravity IDE Installer (Separate) ===\n',
        errorNotFound: 'ERROR: Antigravity IDE not found!',
        errorAsar: 'ERROR: IDE uses app.asar. This installer is designed for unpacked structures.',
        errorHtmlNotFound: 'ERROR: workbench.html not found!',
        htmlFound: 'workbench.html found at:',
        backupHtml: 'Creating backup of workbench.html...',
        installClicker: 'Installing AutoClicker...',
        copied: '  Copied to:',
        acInjected: '  AutoClicker tag added to workbench.html',
        acRemoved: '  AutoClicker tag removed from html.',
        acUnlinked: '  Old AutoClicker file deleted.',
        installRussifier: 'Installing Indonesian Translator...',
        ruInjected: '  Indonesian Translator tag added to workbench.html',
        ruRemoved: '  Indonesian Translator tag removed from html.',
        ruUnlinked: '  Old Indonesian Translator file deleted.',
        backupJetski: 'Created backup of workbench-jetski-agent.html...',
        jetskiRuInjected: '  Indonesian Translator tag added to workbench-jetski-agent.html',
        jetskiAcInjected: '  AutoClicker tag added to workbench-jetski-agent.html',
        backupWebview: 'Created backup of webview/index.html...',
        webviewRuInjected: '  Inlined Indonesian Translator injected into webview/index.html with CSP bypass',
        webviewRuRemoved: '  Indonesian Translator removed from webview.',
        backupProduct: 'Created backup of product.json...',
        checksumsDisabled: 'Integrity check (checksums) disabled in product.json (fixes "installation corrupted" error).',
        checksumsError: 'Failed to modify product.json:',
        success: '\n=== Installation completed! ===\nPlease restart Antigravity IDE.',
        uninstallTitle: '=== Uninstalling from Antigravity IDE ===\n',
        htmlRestored: 'workbench.html restored from backup.',
        htmlTagsRemoved: 'Injection tags removed from workbench.html.',
        jetskiRestored: 'workbench-jetski-agent.html restored from backup.',
        jetskiTagsRemoved: 'Injection tags removed from workbench-jetski-agent.html.',
        webviewRestored: 'webview/index.html restored from backup.',
        webviewTagsRemoved: 'Injection tags removed from webview/index.html.',
        webviewUnlinked: 'antig_indo.js removed from webview.',
        productRestored: 'product.json restored from original backup (integrity check re-enabled).',
        acDeleted: 'antig_autoclicker.js deleted.',
        ruDeleted: 'antig_indo.js deleted.',
        uninstallSuccess: '\nUninstall successfully completed!'
    }
};

const t = isId ? L.id : L.en;

function findIDEPath() {
    const platform = process.platform;
    const paths = [];

    if (platform === 'win32') {
        paths.push(
            path.join(process.env.LOCALAPPDATA || '', 'Programs', 'Antigravity IDE', 'resources'),
            path.join('C:', 'Program Files', 'Antigravity IDE', 'resources'),
            path.join('C:', 'Program Files (x86)', 'Antigravity IDE', 'resources')
        );
    } else if (platform === 'darwin') {
        paths.push('/Applications/Antigravity IDE.app/Contents/Resources');
    } else {
        paths.push(
            '/opt/Antigravity IDE/resources',
            '/usr/lib/antigravity-ide/resources',
            path.join(process.env.HOME || '', '.local', 'share', 'antigravity-ide', 'resources')
        );
    }

    for (const p of paths) {
        const appDir = path.join(p, 'app');
        const appAsar = path.join(p, 'app.asar');
        if (fs.existsSync(appDir) && fs.statSync(appDir).isDirectory()) {
            return { resourcesDir: p, type: 'unpacked', appDir };
        }
        if (fs.existsSync(appAsar)) {
            return { resourcesDir: p, type: 'asar', appAsar };
        }
    }
    return null;
}

function findWorkbenchHtml(appDir) {
    const candidates = [
        path.join(appDir, 'out', 'vs', 'code', 'electron-browser', 'workbench', 'workbench.html'),
        path.join(appDir, 'out', 'vs', 'code', 'electron-sandbox', 'workbench', 'workbench.html'),
    ];
    for (const c of candidates) {
        if (fs.existsSync(c)) return c;
    }
    return findFileRecursive(appDir, 'workbench.html', 3);
}

function findFileRecursive(dir, name, maxDepth, depth = 0) {
    if (depth > maxDepth) return null;
    try {
        const entries = fs.readdirSync(dir, { withFileTypes: true });
        for (const entry of entries) {
            const full = path.join(dir, entry.name);
            if (entry.isFile() && entry.name === name) return full;
            if (entry.isDirectory() && !entry.name.startsWith('.') && entry.name !== 'node_modules') {
                const found = findFileRecursive(full, name, maxDepth, depth + 1);
                if (found) return found;
            }
        }
    } catch {}
    return null;
}

function install() {
    console.log(t.title);

    const onlyClicker = process.argv.includes('--only-clicker');
    const onlyIndonesian = process.argv.includes('--only-indonesian') || process.argv.includes('--only-russifier');
    const withIndonesian = process.argv.includes('--with-indonesian') || process.argv.includes('--with-russifier');

    let installClicker = true;
    let installIndonesian = false;

    if (onlyClicker) {
        installClicker = true;
        installIndonesian = false;
    } else if (onlyIndonesian) {
        installClicker = false;
        installIndonesian = true;
    } else {
        // Default logic: on Indonesian system install both, on English system install only clicker
        if (isId || withIndonesian) {
            installClicker = true;
            installIndonesian = true;
        } else {
            installClicker = true;
            installIndonesian = false;
        }
    }

    const ide = findIDEPath();
    if (!ide) {
        console.error(t.errorNotFound);
        process.exit(1);
    }

    if (ide.type !== 'unpacked') {
        console.error(t.errorAsar);
        process.exit(1);
    }

    const workbenchHtml = findWorkbenchHtml(ide.appDir);
    if (!workbenchHtml) {
        console.error(t.errorHtmlNotFound);
        process.exit(1);
    }
    console.log(t.htmlFound, workbenchHtml);

    const workbenchDir = path.dirname(workbenchHtml);
    const backupPath = workbenchHtml + '.backup';

    // 1. Create backup of workbench.html
    if (!fs.existsSync(backupPath)) {
        console.log(t.backupHtml);
        fs.copyFileSync(workbenchHtml, backupPath);
    }

    let html = fs.readFileSync(workbenchHtml, 'utf8');

    // 2. Copy and inject AutoClicker in workbench
    const acDst = path.join(workbenchDir, 'antig_autoclicker.js');
    if (installClicker) {
        console.log(t.installClicker);
        const acSrc = path.join(__dirname, 'autoclicker.js');
        fs.copyFileSync(acSrc, acDst);
        console.log(t.copied, acDst);

        if (!html.includes(MARKER_AC)) {
            const tag = `\n${MARKER_AC}\n<script src="./antig_autoclicker.js" defer></script>\n`;
            const pos = html.lastIndexOf('</html>');
            if (pos !== -1) {
                html = html.slice(0, pos) + tag + html.slice(pos);
            } else {
                html += tag;
            }
            console.log(t.acInjected);
        }
    } else {
        if (html.includes(MARKER_AC)) {
            const lines = html.split('\n');
            html = lines.filter(line => !line.includes('antig_autoclicker.js') && !line.includes(MARKER_AC)).join('\n');
            console.log(t.acRemoved);
        }
        if (fs.existsSync(acDst)) {
            fs.unlinkSync(acDst);
            console.log(t.acUnlinked);
        }
    }

    // 3. Copy and inject Indonesian in workbench
    const ruDst = path.join(workbenchDir, 'antig_indo.js');
    const oldRuFile = path.join(workbenchDir, 'antig_russify.js'); // Clean old Russifier
    if (fs.existsSync(oldRuFile)) {
        try { fs.unlinkSync(oldRuFile); } catch(e){}
    }

    if (installIndonesian) {
        console.log(t.installRussifier);
        const ruSrc = path.join(__dirname, 'indo.js');
        fs.copyFileSync(ruSrc, ruDst);
        console.log(t.copied, ruDst);

        if (!html.includes(MARKER_RU)) {
            const tag = `\n${MARKER_RU}\n<script src="./antig_indo.js" defer></script>\n`;
            const pos = html.lastIndexOf('</html>');
            if (pos !== -1) {
                html = html.slice(0, pos) + tag + html.slice(pos);
            } else {
                html += tag;
            }
            console.log(t.ruInjected);
        }
    } else {
        if (html.includes(MARKER_RU)) {
            const lines = html.split('\n');
            html = lines.filter(line => !line.includes('antig_indo.js') && !line.includes('antig_russify.js') && !line.includes(MARKER_RU)).join('\n');
            console.log(t.ruRemoved);
        }
        if (fs.existsSync(ruDst)) {
            fs.unlinkSync(ruDst);
            console.log(t.ruUnlinked);
        }
    }

    fs.writeFileSync(workbenchHtml, html, 'utf8');

    // 3.5. Patch workbench-jetski-agent.html (agent panel / settings)
    const jetskiHtmlPath = path.join(workbenchDir, 'workbench-jetski-agent.html');
    if (fs.existsSync(jetskiHtmlPath)) {
        const jetskiBackupPath = jetskiHtmlPath + '.backup';
        if (!fs.existsSync(jetskiBackupPath)) {
            fs.copyFileSync(jetskiHtmlPath, jetskiBackupPath);
            console.log(t.backupJetski);
        }

        // Always patch from backup for cleanliness
        let jetskiHtml = fs.readFileSync(jetskiBackupPath, 'utf8');

        // Clean up old Russifier references
        jetskiHtml = jetskiHtml.split('\n').filter(line => !line.includes('antig_russify.js') && !line.includes('<!-- AntiG Russifier -->')).join('\n');

        if (installIndonesian) {
            if (!jetskiHtml.includes(MARKER_RU)) {
                const tag = `\n${MARKER_RU}\n<script src="./antig_indo.js" defer></script>\n`;
                const pos = jetskiHtml.lastIndexOf('</html>');
                if (pos !== -1) {
                    jetskiHtml = jetskiHtml.slice(0, pos) + tag + jetskiHtml.slice(pos);
                } else {
                    jetskiHtml += tag;
                }
                console.log(t.jetskiRuInjected);
            }
        }

        if (installClicker) {
            if (!jetskiHtml.includes(MARKER_AC)) {
                const tag = `\n${MARKER_AC}\n<script src="./antig_autoclicker.js" defer></script>\n`;
                const pos = jetskiHtml.lastIndexOf('</html>');
                if (pos !== -1) {
                    jetskiHtml = jetskiHtml.slice(0, pos) + tag + jetskiHtml.slice(pos);
                } else {
                    jetskiHtml += tag;
                }
                console.log(t.jetskiAcInjected);
            }
        }

        fs.writeFileSync(jetskiHtmlPath, jetskiHtml, 'utf8');
    }

    const webviewIndexHtml = path.join(ide.appDir, 'out', 'vs', 'workbench', 'contrib', 'webview', 'browser', 'pre', 'index.html');
    if (fs.existsSync(webviewIndexHtml)) {
        const webviewBackupPath = webviewIndexHtml + '.backup';
        const webviewRuDst = path.join(path.dirname(webviewIndexHtml), 'antig_indo.js');
        const oldWebviewRuDst = path.join(path.dirname(webviewIndexHtml), 'antig_russify.js');
        if (fs.existsSync(oldWebviewRuDst)) {
            try { fs.unlinkSync(oldWebviewRuDst); } catch(e){}
        }
        
        if (installIndonesian) {
            // Backup
            if (!fs.existsSync(webviewBackupPath)) {
                fs.copyFileSync(webviewIndexHtml, webviewBackupPath);
                console.log(t.backupWebview);
            }
            
            // Always read clean file from backup
            let wvh = fs.readFileSync(webviewBackupPath, 'utf8');
            
            // Clean up old residual tag blocks from backup if any
            wvh = wvh.split('\n').filter(line => !line.includes('antig_russify.js') && !line.includes('antig_indo.js') && !line.includes('<!-- AntiG Webview Russifier -->') && !line.includes(MARKER_WV)).join('\n');
            
            // 1. Disable CSP restriction on inline-scripts
            wvh = wvh.replace(/script-src 'sha256-[^']+' 'self'/g, "script-src 'unsafe-inline' 'unsafe-eval' 'self'");
            
            // 2. Read Indonesian translator code and inject as inline tag
            const ruSrc = path.join(__dirname, 'indo.js');
            const ruCode = fs.readFileSync(ruSrc, 'utf8');
            
            const tag = `\n\t${MARKER_WV}\n\t<script>\n${ruCode}\n\t</script>\n`;
            wvh = wvh.replace('</head>', `${tag}</head>`);
            
            fs.writeFileSync(webviewIndexHtml, wvh, 'utf8');
            console.log(t.webviewRuInjected);
            
            // Remove old external file if left
            if (fs.existsSync(webviewRuDst)) {
                fs.unlinkSync(webviewRuDst);
            }
        } else {
            // Remove if installing only clicker
            if (fs.existsSync(webviewBackupPath)) {
                fs.copyFileSync(webviewBackupPath, webviewIndexHtml);
            } else {
                let wvh = fs.readFileSync(webviewIndexHtml, 'utf8');
                const lines = wvh.split('\n');
                wvh = lines.filter(line => !line.includes('antig_russify.js') && !line.includes('antig_indo.js') && !line.includes('<!-- AntiG Webview Russifier -->') && !line.includes(MARKER_WV)).join('\n');
                fs.writeFileSync(webviewIndexHtml, wvh, 'utf8');
            }
            if (fs.existsSync(webviewRuDst)) {
                fs.unlinkSync(webviewRuDst);
            }
            console.log(t.webviewRuRemoved);
        }
    }

    // 5. Patch product.json to disable Integrity Check warning
    try {
        const productJsonPath = path.join(ide.resourcesDir, 'app', 'product.json');
        if (fs.existsSync(productJsonPath)) {
            const backupProduct = productJsonPath + '.backup';
            if (!fs.existsSync(backupProduct)) {
                fs.copyFileSync(productJsonPath, backupProduct);
                console.log(t.backupProduct);
            }
            let data = JSON.parse(fs.readFileSync(productJsonPath, 'utf8'));
            if (data.checksums && Object.keys(data.checksums).length > 0) {
                data.checksums = {};
                fs.writeFileSync(productJsonPath, JSON.stringify(data, null, '\t'), 'utf8');
                console.log(t.checksumsDisabled);
            }
        }
    } catch (e) {
        console.log(t.checksumsError, e.message);
    }

    console.log(t.success);
}

function uninstall() {
    console.log(t.uninstallTitle);

    const ide = findIDEPath();
    if (!ide || ide.type !== 'unpacked') {
        console.error(t.errorNotFound);
        process.exit(1);
    }

    const workbenchHtml = findWorkbenchHtml(ide.appDir);
    if (!workbenchHtml) {
        console.error(t.errorHtmlNotFound);
        process.exit(1);
    }

    const backupPath = workbenchHtml + '.backup';
    const backupProduct = path.join(ide.resourcesDir, 'app', 'product.json.backup');
    const productJsonPath = path.join(ide.resourcesDir, 'app', 'product.json');

    const acDst = path.join(path.dirname(workbenchHtml), 'antig_autoclicker.js');
    const ruDst = path.join(path.dirname(workbenchHtml), 'antig_indo.js');
    const legacyRuDst = path.join(path.dirname(workbenchHtml), 'antig_russify.js');

    // Restore workbench.html
    if (fs.existsSync(backupPath)) {
        fs.copyFileSync(backupPath, workbenchHtml);
        console.log(t.htmlRestored);
    } else {
        let html = fs.readFileSync(workbenchHtml, 'utf8');
        const lines = html.split('\n');
        html = lines.filter(line => 
            !line.includes('antig_autoclicker.js') && 
            !line.includes(MARKER_AC) &&
            !line.includes('antig_indo.js') && 
            !line.includes('antig_russify.js') && 
            !line.includes(MARKER_RU) &&
            !line.includes('<!-- AntiG Russifier -->')
        ).join('\n');
        fs.writeFileSync(workbenchHtml, html, 'utf8');
        console.log(t.htmlTagsRemoved);
    }

    // Restore workbench-jetski-agent.html
    const jetskiHtmlPath = path.join(path.dirname(workbenchHtml), 'workbench-jetski-agent.html');
    const jetskiBackupPath = jetskiHtmlPath + '.backup';
    if (fs.existsSync(jetskiBackupPath)) {
        fs.copyFileSync(jetskiBackupPath, jetskiHtmlPath);
        console.log(t.jetskiRestored);
    } else if (fs.existsSync(jetskiHtmlPath)) {
        let jHtml = fs.readFileSync(jetskiHtmlPath, 'utf8');
        const lines = jHtml.split('\n');
        jHtml = lines.filter(line => 
            !line.includes('antig_autoclicker.js') && 
            !line.includes(MARKER_AC) &&
            !line.includes('antig_indo.js') && 
            !line.includes('antig_russify.js') && 
            !line.includes(MARKER_RU) &&
            !line.includes('<!-- AntiG Russifier -->')
        ).join('\n');
        fs.writeFileSync(jetskiHtmlPath, jHtml, 'utf8');
        console.log(t.jetskiTagsRemoved);
    }

    // Restore webview
    const webviewIndexHtml = path.join(ide.appDir, 'out', 'vs', 'workbench', 'contrib', 'webview', 'browser', 'pre', 'index.html');
    const webviewBackupPath = webviewIndexHtml + '.backup';
    const webviewRuDst = path.join(path.dirname(webviewIndexHtml), 'antig_indo.js');
    const legacyWebviewRuDst = path.join(path.dirname(webviewIndexHtml), 'antig_russify.js');

    if (fs.existsSync(webviewBackupPath)) {
        fs.copyFileSync(webviewBackupPath, webviewIndexHtml);
        console.log(t.webviewRestored);
    } else if (fs.existsSync(webviewIndexHtml)) {
        let wvh = fs.readFileSync(webviewIndexHtml, 'utf8');
        const lines = wvh.split('\n');
        wvh = lines.filter(line => !line.includes('antig_russify.js') && !line.includes('antig_indo.js') && !line.includes('<!-- AntiG Webview Russifier -->') && !line.includes(MARKER_WV)).join('\n');
        fs.writeFileSync(webviewIndexHtml, wvh, 'utf8');
        console.log(t.webviewTagsRemoved);
    }

    if (fs.existsSync(webviewRuDst)) {
        fs.unlinkSync(webviewRuDst);
        console.log(t.webviewUnlinked);
    }
    if (fs.existsSync(legacyWebviewRuDst)) {
        try { fs.unlinkSync(legacyWebviewRuDst); } catch(e){}
    }

    // Restore product.json
    if (fs.existsSync(backupProduct)) {
        fs.copyFileSync(backupProduct, productJsonPath);
        console.log(t.productRestored);
    }

    if (fs.existsSync(acDst)) {
        fs.unlinkSync(acDst);
        console.log(t.acDeleted);
    }
    if (fs.existsSync(ruDst)) {
        fs.unlinkSync(ruDst);
        console.log(t.ruDeleted);
    }
    if (fs.existsSync(legacyRuDst)) {
        try { fs.unlinkSync(legacyRuDst); } catch(e){}
    }

    console.log(t.uninstallSuccess);
}

if (process.argv.includes('--uninstall')) {
    uninstall();
} else {
    install();
}
