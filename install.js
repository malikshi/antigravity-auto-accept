/**
 * install.js - Installer for Antigravity Chat 2.0 (AutoClicker & Indonesian separate)
 * 
 * Injects selected scripts into app.asar of Antigravity Chat 2.0 text editor.
 * 
 * Usage:
 *   node install.js                    - Install (defaults to Clicker only on English systems, both on Indonesian systems)
 *   node install.js --only-clicker     - Install AutoClicker only
 *   node install.js --only-indonesian  - Install Indonesian Translator only
 *   node install.js --with-indonesian  - Install both AutoClicker and Indonesian Translator
 *   node install.js --uninstall        - Restore original app.asar from backup
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Determine OS locale
const sysLocale = (
    process.env.LANG ||
    process.env.LC_ALL ||
    (typeof Intl !== 'undefined' ? Intl.DateTimeFormat().resolvedOptions().locale : '') ||
    ''
).toLowerCase();
const isId = sysLocale.startsWith('id');

// Translation dictionary for installers
const L = {
    id: {
        title: '=== Pemasang Antigravity Chat 2.0 (Terpisah) ===\n',
        errorNotFound: 'KESALAHAN: Jalur instalasi Antigravity tidak ditemukan!',
        pathFound: 'Jalur Antigravity:',
        backup: 'Membuat cadangan app.asar...',
        extracting: 'Mengekstrak app.asar...',
        errorExtract: 'KESALAHAN: Gagal mengekstrak asar.',
        errorUtils: 'KESALAHAN: dist/utils.js tidak ditemukan di dalam app.asar!',
        installClicker: 'Memasang AutoClicker...',
        acInjected: '  Pemuat AutoClicker ditambahkan ke utils.js',
        acRemoved: '  File AutoClicker dihapus.',
        acUnlinked: '  Pemuat AutoClicker dihapus dari utils.js',
        installRussifier: 'Memasang Penerjemah Bahasa Indonesia...',
        ruInjected: '  Pemuat Penerjemah Bahasa Indonesia ditambahkan ke utils.js',
        ruRemoved: '  File Penerjemah Bahasa Indonesia dihapus.',
        ruUnlinked: '  Pemuat Penerjemah Bahasa Indonesia dihapus dari utils.js',
        packing: 'Mengemas app.asar...',
        errorPack: 'KESALAHAN: Gagal mengemas asar.',
        success: '\n=== Pemasangan berhasil diselesaikan! ===',
        uninstallTitle: '=== Menghapus Pemasangan dari Antigravity ===\n',
        restoreBackup: 'app.asar dipulihkan dari cadangan asli.',
        uninstallSuccess: 'Penghapusan pemasangan berhasil diselesaikan!\n',
        errorNoBackup: 'KESALAHAN: File cadangan app.asar.backup tidak ditemukan.'
    },
    en: {
        title: '=== Antigravity Chat 2.0 Installer (Separate) ===\n',
        errorNotFound: 'ERROR: Antigravity installation path not found!',
        pathFound: 'Antigravity Path:',
        backup: 'Creating backup of app.asar...',
        extracting: 'Extracting app.asar...',
        errorExtract: 'ERROR: Failed to extract asar archive.',
        errorUtils: 'ERROR: dist/utils.js not found inside app.asar!',
        installClicker: 'Installing AutoClicker...',
        acInjected: '  AutoClicker loader added to utils.js',
        acRemoved: '  AutoClicker file removed.',
        acUnlinked: '  AutoClicker loader removed from utils.js',
        installRussifier: 'Installing Indonesian Translator...',
        ruInjected: '  Indonesian Translator loader added to utils.js',
        ruRemoved: '  Indonesian Translator file removed.',
        ruUnlinked: '  Indonesian Translator loader removed from utils.js',
        packing: 'Packing app.asar...',
        errorPack: 'ERROR: Failed to pack asar archive.',
        success: '\n=== Installation successfully completed! ===',
        uninstallTitle: '=== Uninstalling from Antigravity ===\n',
        restoreBackup: 'app.asar restored from the original backup.',
        uninstallSuccess: 'Uninstall successfully completed!\n',
        errorNoBackup: 'ERROR: app.asar.backup backup file not found.'
    }
};

const t = isId ? L.id : L.en;

function findAntigravityPath() {
    const platform = process.platform;
    const possiblePaths = [];

    if (platform === 'win32') {
        possiblePaths.push(
            path.join(process.env.LOCALAPPDATA || '', 'Programs', 'Antigravity', 'resources'),
            path.join('C:', 'Program Files', 'Antigravity', 'resources'),
            path.join('C:', 'Program Files (x86)', 'Antigravity', 'resources')
        );
    } else if (platform === 'darwin') {
        possiblePaths.push(
            '/Applications/Antigravity.app/Contents/Resources'
        );
    } else {
        possiblePaths.push(
            '/opt/Antigravity/resources',
            '/usr/lib/antigravity/resources',
            path.join(process.env.HOME || '', '.local', 'share', 'antigravity', 'resources')
        );
    }

    for (const p of possiblePaths) {
        const asarPath = path.join(p, 'app.asar');
        if (fs.existsSync(asarPath)) {
            return p;
        }
    }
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

    const resourcesDir = findAntigravityPath();
    if (!resourcesDir) {
        console.error(t.errorNotFound);
        process.exit(1);
    }

    const asarPath = path.join(resourcesDir, 'app.asar');
    const backupPath = path.join(resourcesDir, 'app.asar.backup');
    const extractDir = path.join(resourcesDir, '_asar_temp');

    console.log(t.pathFound, resourcesDir);

    // 1. Create backup
    if (!fs.existsSync(backupPath)) {
        console.log(t.backup);
        fs.copyFileSync(asarPath, backupPath);
    }

    // 2. Extract
    console.log(t.extracting);
    try {
        execSync(`npx -y @electron/asar extract "${asarPath}" "${extractDir}"`, { stdio: 'pipe' });
    } catch (e) {
        console.error(t.errorExtract);
        process.exit(1);
    }

    const utilsPath = path.join(extractDir, 'dist', 'utils.js');
    if (!fs.existsSync(utilsPath)) {
        console.error(t.errorUtils);
        fs.rmSync(extractDir, { recursive: true, force: true });
        process.exit(1);
    }

    let utilsContent = fs.readFileSync(utilsPath, 'utf8');

    // Find the marker for injection inside the createWindow function
    let markerPos = utilsContent.indexOf("void win.loadURL(url);");
    if (markerPos === -1) {
        markerPos = utilsContent.indexOf("win.loadURL(url);");
    }

    // 3. Process AutoClicker
    const acDst = path.join(extractDir, 'dist', 'antig_autoclicker.js');
    if (installClicker) {
        console.log(t.installClicker);
        const acSrc = path.join(__dirname, 'autoclicker.js');
        fs.copyFileSync(acSrc, acDst);

        if (!utilsContent.includes('antig_autoclicker.js')) {
            const injectionCode = `
    // --- AutoClicker Auto-Accept ---
    win.webContents.on('did-finish-load', () => {
        try {
            const fs = require('fs');
            const path = require('path');
            const acPath = path.join(__dirname, 'antig_autoclicker.js');
            if (fs.existsSync(acPath)) {
                win.webContents.executeJavaScript(fs.readFileSync(acPath, 'utf8')).catch(() => {});
                console.log('[AC] AutoClicker injected');
            }
        } catch(e) { console.error('[AC] AutoClicker loading error:', e); }
    });
    // --- End of AutoClicker Auto-Accept ---
`;
            if (markerPos !== -1) {
                utilsContent = utilsContent.slice(0, markerPos) + injectionCode + utilsContent.slice(markerPos);
            } else {
                utilsContent += injectionCode;
            }
            console.log(t.acInjected);
        }
    } else {
        // Remove AutoClicker from bundle
        if (fs.existsSync(acDst)) {
            fs.unlinkSync(acDst);
            console.log(t.acRemoved);
        }
        // Extract AutoClicker code from utilsContent
        const lines = utilsContent.split('\n');
        let inAcBlock = false;
        utilsContent = lines.filter(line => {
            if (line.includes('// --- AutoClicker Auto-Accept ---') || line.includes('// --- Автокликер Auto-Accept ---')) { inAcBlock = true; return false; }
            if (line.includes('// --- End of AutoClicker Auto-Accept ---') || line.includes('// --- Конец загрузчика Auto-Accept ---')) { inAcBlock = false; return false; }
            return !inAcBlock;
        }).join('\n');
        console.log(t.acUnlinked);
    }

    // 4. Process Indonesian
    const ruDst = path.join(extractDir, 'dist', 'antig_indo.js');
    const oldRuDst = path.join(extractDir, 'dist', 'antig_russify.js'); // Clean old Russifier
    if (fs.existsSync(oldRuDst)) {
        try { fs.unlinkSync(oldRuDst); } catch(e){}
    }
    
    if (installIndonesian) {
        console.log(t.installRussifier);
        const ruSrc = path.join(__dirname, 'indo.js');
        fs.copyFileSync(ruSrc, ruDst);

        if (!utilsContent.includes('antig_indo.js')) {
            const injectionCode = `
    // --- Penerjemah Bahasa Indonesia ---
    win.webContents.on('did-finish-load', () => {
        try {
            const fs = require('fs');
            const path = require('path');
            const ruPath = path.join(__dirname, 'antig_indo.js');
            if (fs.existsSync(ruPath)) {
                win.webContents.executeJavaScript(fs.readFileSync(ruPath, 'utf8')).catch(() => {});
                console.log('[ID] Indonesian Translator injected');
            }
        } catch(e) { console.error('[ID] Indonesian loading error:', e); }
    });
    // --- Akhir Penerjemah Bahasa Indonesia ---
`;
            let freshMarkerPos = utilsContent.indexOf("void win.loadURL(url);");
            if (freshMarkerPos === -1) {
                freshMarkerPos = utilsContent.indexOf("win.loadURL(url);");
            }
            if (freshMarkerPos !== -1) {
                utilsContent = utilsContent.slice(0, freshMarkerPos) + injectionCode + utilsContent.slice(freshMarkerPos);
            } else {
                utilsContent += injectionCode;
            }
            console.log(t.ruInjected);
        }
    } else {
        // Remove Indonesian from bundle
        if (fs.existsSync(ruDst)) {
            fs.unlinkSync(ruDst);
            console.log(t.ruRemoved);
        }
        // Extract Indonesian code from utilsContent
        const lines = utilsContent.split('\n');
        let inRuBlock = false;
        utilsContent = lines.filter(line => {
            if (line.includes('// --- Penerjemah Bahasa Indonesia ---') || line.includes('// --- Русификатор Russifier ---')) { inRuBlock = true; return false; }
            if (line.includes('// --- Akhir Penerjemah Bahasa Indonesia ---') || line.includes('// --- Конец загрузчика Russifier ---')) { inRuBlock = false; return false; }
            return !inRuBlock;
        }).join('\n');
        console.log(t.ruUnlinked);
    }

    fs.writeFileSync(utilsPath, utilsContent, 'utf8');

    // 5. Pack asar archive back
    console.log(t.packing);
    try {
        execSync(`npx -y @electron/asar pack "${extractDir}" "${asarPath}"`, { stdio: 'pipe' });
    } catch (e) {
        console.error(t.errorPack);
        fs.rmSync(extractDir, { recursive: true, force: true });
        process.exit(1);
    }

    fs.rmSync(extractDir, { recursive: true, force: true });
    console.log(t.success);
}

function uninstall() {
    console.log(t.uninstallTitle);

    const resourcesDir = findAntigravityPath();
    if (!resourcesDir) {
        console.error(t.errorNotFound);
        process.exit(1);
    }

    const asarPath = path.join(resourcesDir, 'app.asar');
    const backupPath = path.join(resourcesDir, 'app.asar.backup');

    if (fs.existsSync(backupPath)) {
        fs.copyFileSync(backupPath, asarPath);
        console.log(t.restoreBackup);
        console.log(t.uninstallSuccess);
    } else {
        console.error(t.errorNoBackup);
        process.exit(1);
    }
}

if (process.argv.includes('--uninstall')) {
    uninstall();
} else {
    install();
}
