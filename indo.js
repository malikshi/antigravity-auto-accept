// indo.js v28 — Penerjemah Bersih untuk Chat 2.0 + IDE
// Menerjemahkan teks antarmuka bahasa Inggris ke bahasa Indonesia
// Bekerja dengan Shadow DOM dan Iframe, kompatibel dengan CSP
(function(){
'use strict';
if(window.__ANTIG_INDO){try{window.__ANTIG_INDO.destroy();}catch(e){}}

var st={riv:null};

/// === KAMUS TERJEMAHAN ===
var TR={
    // --- PENJAGA SUFIKS / PREFIKS (Untuk mencegah Bukaed, Tutupd, dll.) ---
    'Recently Opened': 'Terakhir Dibuka',
    'Recently opened': 'Terakhir dibuka',
    'Clear Recently Opened': 'Bersihkan Daftar Terakhir Dibuka',
    'Clear Recently Opened...': 'Bersihkan Daftar Terakhir Dibuka...',
    'Reopen Closed Editor': 'Buka Kembali Editor yang Tertutup',
    'Reopen Closed editor': 'Buka kembali editor yang tertutup',
    'Clear Recently Bukaed...': 'Bersihkan Daftar Terakhir Dibuka...',
    'Reopen Tutupd Editor': 'Buka Kembali Editor yang Tertutup',
    'Opened': 'Terbuka',
    'opened': 'terbuka',
    'Closed': 'Tertutup',
    'closed': 'tertutup',
    'Saving': 'Menyimpan',
    'saving': 'menyimpan',
    'Saved': 'Disimpan',
    'saved': 'disimpan',
    'Closing': 'Menutup',
    'closing': 'menutup',
    'Cloning': 'Mengkloning',
    'cloning': 'mengkloning',
    'Cloned': 'Dikloning',
    'cloned': 'dikloning',
    'Deleting': 'Menghapus',
    'deleting': 'menghapus',
    'Deleted': 'Dihapus',
    'deleted': 'dihapus',
    'Allowed': 'Diizinkan',
    'allowed': 'diizinkan',
    'Allowing': 'Mengizinkan',
    'allowing': 'mengizinkan',
    'Allows': 'Mengizinkan',
    'allows': 'mengizinkan',
    'Denied': 'Ditolak',
    'denied': 'ditolak',
    'Denying': 'Melarang',
    'denying': 'melarang',
    'Searching': 'Mencari',
    'searching': 'mencari',
    'Searched': 'Dicari',
    'searched': 'dicari',
    'Selected': 'Dipilih',
    'selected': 'dipilih',
    'Selecting': 'Memilih',
    'selecting': 'memilih',
    'Installing': 'Memasang',
    'installing': 'memasang',
    'Installed': 'Terpasang',
    'installed': 'terpasang',
    'Uninstalling': 'Menghapus Pemasangan',
    'uninstalling': 'menghapus pemasangan',
    'Uninstalled': 'Dihapus Pemasangannya',
    'uninstalled': 'dihapus pemasangannya',
    'Creating': 'Membuat',
    'creating': 'membuat',
    'Created': 'Dibuat',
    'created': 'dibuat',
    'Creates': 'Membuat',
    'creates': 'membuat',
    'Updating': 'Memperbarui',
    'updating': 'memperbarui',
    'Updated': 'Diperbarui',
    'updated': 'diperbarui',
    'Requesting': 'Meminta',
    'requesting': 'meminta',
    'Requested': 'Diminta',
    'requested': 'diminta',
    'Reviewing': 'Meninjau',
    'reviewing': 'meninjau',
    'Reviewed': 'Ditinjau',
    'reviewed': 'ditinjau',
    'Changing': 'Mengubah',
    'changing': 'mengubah',
    'Changed': 'Diubah',
    'changed': 'diubah',
    'Changes': 'Perubahan',
    'changes': 'perubahan',
    'Running': 'Berjalan',
    'running': 'berjalan',

    // --- MENU UTAMA & SUBMENU VS CODE ---
    'File': 'Berkas',
    'Edit': 'Ubah',
    'Selection': 'Pilihan',
    'View': 'Tampilan',
    'Go': 'Buka',
    'Run': 'Jalankan',
    'Help': 'Bantuan',
    'New Text File': 'Berkas Teks Baru',
    'New File...': 'Berkas Baru...',
    'New Window': 'Jendela Baru',
    'New Window with Profile': 'Jendela Baru dengan Profil',
    'Open File...': 'Buka Berkas...',
    'Open Folder...': 'Buka Folder...',
    'Open Workspace from File...': 'Buka Ruang Kerja dari Berkas...',
    'Open Recent': 'Buka Terakhir Dibuka',
    'Add Folder to Workspace...': 'Tambahkan Folder ke Ruang Kerja...',
    'Save Workspace As...': 'Simpan Ruang Kerja Sebagai...',
    'Duplicate Workspace': 'Duplikatkan Ruang Kerja',
    'Save': 'Simpan',
    'Save As...': 'Simpan Sebagai...',
    'Save All': 'Simpan Semua',
    'Share': 'Bagikan',
    'Auto Save': 'Simpan Otomatis',
    'Preferences': 'Preferensi',
    'Revert File': 'Pulihkan Berkas',
    'Close Editor': 'Tutup Editor',
    'Close Folder': 'Tutup Folder',
    'Close Window': 'Tutup Jendela',
    'Exit': 'Keluar',
    'More...': 'Selengkapnya...',
    'Search': 'Cari',
    'Run and Debug': 'Jalankan dan Debug',
    'Source Control': 'Kontrol Sumber',
    'Extensions': 'Ekstensi',
    'Explorer': 'Penjelajah',
    'Outline': 'Garis Besar',
    'Timeline': 'Linimasa',
    'Output': 'Output',
    'Debug Console': 'Konsol Debug',
    'Problems': 'Masalah',
    'Ports': 'Port',
    'Welcome': 'Selamat Datang',
    'About': 'Tentang',

    // --- PENGATURAN / TAB UTAMA ---
    'General':'Umum','Account':'Akun','Permissions':'Izin',
    'Appearance':'Tampilan','Notifications':'Notifikasi','Models':'Model',
    'Customizations':'Kustomisasi','Browser':'Browser','Tab':'Penyelesaian Otomatis',
    'Editor':'Editor','Workspaces':'Ruang Kerja',
    'Shortcuts':'Pintasan Keyboard','Provide Feedback':'Berikan Umpan Balik',
    
    // --- SEKSI AGEN ---
    'Agent':'Agen','Agent Auto-Fix Lints':'Perbaikan Otomatis Lint Agen',
    'Auto Execution':'Eksekusi Otomatis',
    'Review Policy':'Kebijakan Peninjauan',
    'Manage':'Kelola','Advanced Settings':'Pengaturan Lanjutan',
    'Settings':'Pengaturan','AI Shortcuts':'Pintasan AI',
    'Request Review':'Minta Peninjauan',
    'Suggestions in Editor':'Saran di Editor',
    'Tab Gitignore Access':'Akses Tab ke .gitignore',
    'Tab Speed':'Kecepatan Tab','Tab to Import':'Tab untuk Mengimpor',
    'Tab to Jump':'Tab untuk Melompat','Snooze':'Tunda','Start':'Mulai',
    'On':'Aktif','Off':'Nonaktif','Fast':'Cepat','Normal':'Normal','Slow':'Lambat',
    'Always proceed':'Selalu lanjutkan','Always Proceed':'Selalu Lanjutkan',
    'Always Ask':'Selalu Tanya',

    // --- SEKSI KEAMANAN & SANDBOX ---
    'Agent security mode':'Mode keamanan agen',
    'Select one of the three options. Agent settings and permissions can be further customized below.':
        'Pilih salah satu dari tiga opsi. Pengaturan dan izin agen dapat dikustomisasi lebih lanjut di bawah.',
    'Full access':'Akses penuh',
    'Agents have full access to your machine and external resources.':
        'Agen memiliki akses penuh ke mesin Anda dan sumber daya eksternal.',
    'Sandboxed':'Sandbox',
    'Agents run in a secure sandbox that restricts access to external resources outside of your trusted folders.':
        'Agen berjalan di sandbox aman yang membatasi akses ke sumber daya luar di luar folder tepercaya Anda.',
    'Strict':'Ketat',
    'Terminal commands always require review and the agent cannot access files outside of its given workspaces.':
        'Perintah terminal selalu memerlukan peninjauan dan agen tidak dapat mengakses file di luar ruang kerja yang diberikan.',
    'Terminal':'Terminal',
    'Terminal Command Auto Execution':'Eksekusi Otomatis Perintah Terminal',
    'Controls whether terminal commands require your approval before running.':
        'Mengontrol apakah perintah terminal memerlukan persetujuan Anda sebelum dijalankan.',
    'Note: A change to this setting will only apply to new messages sent to Agent. In-progress responses will use the previous setting value.':
        'Catatan: Perubahan pada pengaturan ini hanya akan berlaku untuk pesan baru yang dikirim ke Agen. Respons yang sedang berjalan akan menggunakan nilai pengaturan sebelumnya.',
    'Enable Shell Integration':'Aktifkan Integrasi Shell',
    'When enabled, Agent will use IDE\'s shell integration to detect and report terminal command execution.':
        'Agen menggunakan integrasi shell untuk memantau perintah.',
    'File Access':'Akses File',
    'Agent Non-Workspace File Access':'Akses File Non-Ruang Kerja Agen',
    'Allows the agent to access files outside of your current workspace.':
        'Mengizinkan agen untuk mengakses file di luar ruang kerja Anda saat ini.',
    'Auto-Open Edited Files':'Buka Otomatis File',
    'Open files in the background if Agent creates or edits them':
        'Buka file saat dibuat atau diedit oleh agen',
    'Planning':'Perencanaan',

    // --- TAMPILAN & OBROLAN ---
    'Configure the agent\'s visual theme and display preferences.':
        'Konfigurasikan tema visual agen dan preferensi tampilan.',
    'Chat Settings':'Pengaturan Obrolan',
    'Verbose agent chat':'Obrolan agen verbose',
    'Display and preserve intermediate thinking steps':
        'Tampilkan langkah pemikiran perantara',

    // --- AKUN & TELEMETRI ---
    'Manage your plan, credentials, and general preferences.':
        'Kelola paket, kredensial, dan preferensi umum Anda.',
    'Enable Telemetry':'Telemetri',
    'When toggled on, Antigravity IDE collects usage data to help Google enhance performance and features.':
        'Antigravity IDE mengumpulkan data untuk meningkatkan performa.',
    'Marketing Emails':'Email Pemasaran',
    'Receive product updates, tips, and promotions from Google Antigravity IDE via email.':
        'Terima pembaruan dan promosi dari Google Antigravity IDE.',
    'Your Plan: Google AI Unlim for AntiG':'Paket Anda: Google AI Unlim untuk AntiG',
    'You have unlimited access to all AntiG features.':'Akses tanpa batas ke semua fitur.',
    'Email':'Email','Sign Out':'Keluar',
    'By using this app, you agree to its':'Menggunakan aplikasi ini berarti Anda menyetujui',
    'Terms of Service':'Ketentuan Layanan',

    // --- KUSTOMISASI & MCP ---
    'Configure default behaviors, skills, and MCP servers.':
        'Konfigurasikan perilaku default, skill, dan server MCP.',
    'Token Usage':'Penggunaan Token',
    'The breakdown below shows token usage from customizations like skills, rules, and MCP. If the budget is exceeded, large customizations will be truncated automatically.':
        'Penggunaan token: skill, aturan, dan MCP. Jika anggaran terlampaui, kustomisasi otomatis dipotong.',
    'of the customization budget is available.':'dari anggaran kustomisasi tersedia.',
    'Rules':'Aturan','Show 1 breakdown':'Tampilkan 1 rincian',
    'Installed MCP Servers':'Server MCP Terpasang',
    'Add MCP +':'Tambah MCP +','Refresh':'Segarkan',
    'Open MCP Config':'Buka Konfig MCP',
    'No MCP Servers':'Tidak Ada Server MCP',
    'You currently don\'t have any MCP Servers installed. Add an MCP server above or add a custom one via the MCP Config.':
        'Server MCP tidak terpasang. Tambahkan server atau konfigurasi via Konfig MCP.',
    'Build With Google Plugins':'Plugin Google','Customize':'Kustomisasi',

    // --- NOTIFIKASI ---
    'Manage your notification preferences.':'Kelola preferensi notifikasi Anda.',
    'Notification Settings':'Pengaturan Notifikasi',
    'To modify notification settings, open your operating system\'s system preferences.':
        'Untuk mengubah preferensi, buka pengaturan sistem OS Anda.',
    'Open System Preferences':'Pengaturan Sistem',

    // --- MODEL ---
    'Select a model':'Pilih model','Default model':'Model default',
    'Model Settings':'Pengaturan Model',
    'Configure your default model and model-specific settings.':
        'Konfigurasikan model default dan parameter model.',

    // --- BROWSER ---
    'Configure browser settings for Agent.':'Pengaturan browser untuk agen.',
    'Browser Settings':'Pengaturan Browser',

    // --- EDITOR ---
    'Configure editor settings.':'Pengaturan editor.',
    'Editor Settings':'Pengaturan Editor',

    // --- UMUM ---
    'Configure general settings.':'Pengaturan umum.',
    'Language':'Bahasa','Theme':'Tema',

    // --- PINTASAN KEYBOARD ---
    'Open Command':'Buka Perintah','No shortcut':'Tidak ada',
    'Open Agent':'Buka Agen',
    'View all Antigravity IDE shortcuts':'Semua pintasan keyboard',
    'Reset to default shortcuts':'Setel ulang pintasan',

    // --- DIALOG & INTERAKSI ---
    'Allow running this command?':'Izinkan menjalankan perintah ini?',
    'Yes, allow this time':'Ya, izinkan kali ini',
    'Yes, and always allow':'Ya, selalu izinkan',
    'No (tell the agent what to do instead)':'Tidak (beri tahu agen)',
    'Skip':'Lewati','Submit':'Kirim','Send':'Kirim',
    'Cancel':'Batal','Retry':'Coba Lagi','Close':'Tutup',
    'Save':'Simpan','Delete':'Hapus','Copy':'Salin',
    'Idle':'Siaga','Thinking':'Berpikir',
    'Loading':'Memuat','Stop':'Stop',
    'Code with Agent':'Kode dengan Agen',
    'Open Folder':'Buka Folder','Clone Repository':'Kloning Repositori',
    'Allow Tab to view and edit the files in .gitignore. Use with caution if your .gitignore lists files containing credentials, secrets, or other sensitive information.':
        'Izinkan Tab melihat file .gitignore. Hati-hati dengan informasi sensitif.',
    'Ask anything, @ to mention, / for actions':'Tanyakan apa saja, @ untuk menyebutkan, / untuk tindakan',
    'Type a message...':'Ketik pesan...',
    
    // --- IZIN KEAMANAN RINCI ---
    'Agent never asks for confirmation before executing terminal commands (except those in the Deny list). This provides the Agent with the maximum ability to operate over long periods without intervention, but also has the highest risk of an Agent executing an unsafe terminal command.': 'Agen tidak pernah meminta konfirmasi sebelum mengeksekusi perintah terminal (kecuali yang ada di daftar larangan). Ini memberi otonomi maksimum bagi agen, tetapi memiliki risiko tertinggi mengeksekusi perintah yang tidak aman.',
    'Proceed In Sandbox': 'Jalankan di Sandbox',
    'Terminal command automatically proceeds if the command runs inside the sandbox. Otherwise, it requests review.': 'Perintah terminal dijalankan otomatis jika berada di dalam sandbox. Jika tidak, akan meminta peninjauan.',
    'Agent always asks for review.': 'Agen selalu meminta konfirmasi untuk ditinjau.',
    'Agent never asks for review. This maximizes the autonomy of the Agent, but also has the highest risk of the Agent operating over unsafe or injected Artifact content.': 'Agen tidak pernah meminta konfirmasi. Ini memaksimalkan otonomi agen tetapi meningkatkan risiko bekerja dengan konten artefak yang dimodifikasi.',
    'Note: A change to this setting will only apply to new progress responses. In-progress responses will use the previous setting value.': 'Catatan: Perubahan setelan ini hanya berlaku untuk respons proses baru.',
    'Conversation History': 'Riwayat Obrolan',
    'When enabled, the agent will be able to access past conversations to inform its responses.': 'Jika aktif, agen dapat menggunakan riwayat obrolan masa lalu untuk konteks respons.',
    'Allow List Terminal Commands': 'Daftar Perintah Terminal yang Diizinkan',
    'Deny List Terminal Commands': 'Daftar Perintah Terminal yang Dilarang',
    'Automation': 'Otomatisasi',
    'History': 'Riwayat',

    // --- LAIN-LAIN ---
    'Read Files': 'Membaca File',
    'Paths the agent can read.': 'Jalur yang dapat dibaca oleh agen.',
    'Write Files': 'Menulis File',
    'Paths the agent can modify.': 'Jalur yang dapat diubah oleh agen.',
    'Advanced Command Access': 'Akses Perintah Lanjutan',
    'Commands': 'Perintah',
    'Projects': 'Proyek',
    'Local Permissions': 'Izin Lokal',
    'Enable Terminal Sandbox': 'Aktifkan Sandbox Terminal',
    'AI may make mistakes. Double-check all generated code.': 'AI dapat membuat kesalahan. Periksa kembali kode Anda.',
    'Agent asks for permission before executing commands matched by a deny list entry.': 'Agen meminta izin sebelum mengeksekusi perintah yang cocok dengan daftar larangan.',
    'When enabled, Agent can interact with Google Workspace through the API to search and read documents.': 'Jika aktif, agen dapat berinteraksi dengan Google Workspace melalui API.',
    'When enabled, terminal commands run with sandbox restrictions.': 'Jika aktif, perintah terminal berjalan dengan batasan sandbox.',
    'Sandbox Allow Network': 'Izinkan Jaringan di Sandbox',
    'When enabled, sandboxed commands are allowed to make network requests.': 'Jika aktif, perintah di sandbox diizinkan membuat permintaan jaringan.',
    'Proceed in Sandbox': 'Jalankan di Sandbox',
    'Controls whether the agent can run custom JavaScript to automate complex browser actions.': 'Mengontrol apakah agen dapat menjalankan JavaScript kustom untuk browser.',
    'The default terminal command decoration background color.': 'Warna latar belakang default dekorasi perintah terminal.',
    'The terminal command decoration background color for successful commands.': 'Warna latar belakang dekorasi perintah terminal sukses.',
    'The terminal command decoration background color for error commands.': 'Warna latar belakang dekorasi perintah terminal error.',
    'Paths the agent can modify inside this workspace.': 'Jalur yang dapat diubah agen di proyek ini.',
    'Terminal commands the agent can execute in this workspace.': 'Perintah terminal yang dapat dijalankan agen di proyek ini.',
    'Commands the agent can run outside the sandbox in this workspace.': 'Perintah luar sandbox yang dapat dijalankan agen di proyek ini.',
    'URLs the agent can actuate on in this workspace.': 'URL yang dapat diinteraksikan agen di proyek ini.',
    'Projects serve as your workspace where your agents work. Each project has its own file scope and permissions.': 'Proyek berfungsi sebagai ruang kerja agen Anda.',
    'Configure editor-specific behaviors and shortcuts.': 'Konfigurasikan perilaku editor dan pintasan.',
    'Marketplace': 'Marketplace',
    'Marketplace Item URL': 'URL Item Marketplace',
    'Changes the base URL on each extension page. You must restart Antigravity IDE to use the new marketplace after changing this value.': 'Mengubah URL dasar pada setiap halaman ekstensi. Anda harus memulai ulang Antigravity IDE.',
    'Changes the base URL on each extension page. You must restart Antigravity to use the new marketplace after changing this value.': 'Mengubah URL dasar pada setiap halaman ekstensi. Anda harus memulai ulang Antigravity.',
    'settings within the editor window.': 'pengaturan di dalam jendela editor.',
    'Open ': 'Buka ',
    'Open': 'Buka',
    'Open Pengaturan Editor': 'Buka Pengaturan Editor',

    // --- PROFIL PENGGUNA BROWSER ---
    'Browser User Profile Path': 'Jalur Profil Pengguna Browser',
    'Browser CDP Port': 'Port CDP Browser',
    'Browser Javascript Execution Policy': 'Kebijakan Eksekusi JavaScript Browser',
    'Browser JS execution policy': 'Kebijakan eksekusi JS browser',
    'Chrome Binary Path': 'Jalur Biner Chrome',
    'Enable Browser Tools': 'Aktifkan Alat Browser',
    'Browser CDP port': 'Port CDP browser',
    'Browser user profile path': 'Jalur profil pengguna browser',
    'Custom path for the browser user profile directory. Leave empty for default (~/.gemini/antigravity-browser-profile).': 'Jalur kustom profil browser. Kosongkan untuk default (~/.gemini/antigravity-browser-profile).',
    'Port number for Chrome DevTools Protocol remote debugging. Leave empty for default (9222).': 'Nomor port remote debugging CDP. Kosongkan untuk default (9222).',
    'Absolute path to the Chrome/Chromium executable': 'Jalur absolut ke file biner Chrome/Chromium',
    'When enabled, Agent can use browser tools to open URLs, read web pages, and interact with browser content. This allows the Agent access to important (and often critical) knowledge and methods of validation, but any browser integration does increase exposure to external malicious parties for security exploits.': 'Jika aktif, agen dapat menggunakan alat browser untuk membuka URL, membaca halaman web, dan berinteraksi dengan konten.',
    
    // --- IZIN RUANG KERJA ---
    'Workspace File Access': 'Akses File Ruang Kerja',
    'Workspace Command Access': 'Akses Perintah Ruang Kerja',
    'Workspace Web Access': 'Akses Web Ruang Kerja',
    'Browser Actuation Rules': 'Aturan Interaksi Browser',
    'Configure allowed and denied URLs for browser actuation.': 'Konfigurasikan URL yang diizinkan/dilarang untuk browser.',
    'Allow/deny agent browser actuation access to specific URLs.': 'Izinkan/larang interaksi browser agen ke URL tertentu.',
    
    // --- REMOTE CONTROL & LAINNYA ---
    'Remote Control': 'Remote Control',
    'Enable Remote Control': 'Aktifkan Remote Control',
    'If enabled, you can manage your conversations from the Antigravity website. Please reload the application to apply this setting.': 'Jika aktif, Anda dapat mengelola obrolan dari situs web Antigravity. Muat ulang aplikasi.',
    'Include Jetski Default Customizations': 'Sertakan Kustomisasi Default Jetski',
    'When enabled, the agent will include default customizations, including default skills.': 'Jika aktif, agen menyertakan kustomisasi default termasuk skill bawaan.',
    'Gives the agent permission to search through google drive. The agent will only see file titles, not file contents': 'Memberikan agen izin mencari di Google Drive. Hanya melihat judul file.',
    'Manage Google Drive access permissions.': 'Kelola izin akses Google Drive.',
    'Configure AI models and view your quota.': 'Konfigurasikan model AI dan lihat kuota Anda.',
    "When toggled on, Antigravity will use your AI credits to fulfill model requests once you're out of model quota. Antigravity will always use your model quota first before using AI credits.": "Jika aktif, Antigravity akan menggunakan kredit AI setelah kuota model habis.",
    "When toggled on, Antigravity IDE will use your AI credits to fulfill model requests once you're out of model quota. Antigravity IDE will always use your model quota first before using AI credits.": "Jika aktif, Antigravity IDE akan menggunakan kredit AI setelah kuota model habis."
};

var TR_KEYS = Object.keys(TR).sort(function(a,b){return b.length - a.length;});

// === PENERJEMAHAN PENUH (Shadow DOM & Iframes) ===
function russifyNode(root){
    if(!root)return;
    // 1. Objek Text Nodes
    var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null,false),n;
    while(n=w.nextNode()){
        var t=n.textContent.trim();
        if(t&&TR[t]){n.textContent=n.textContent.replace(t,TR[t]);continue;}
        for(var i=0; i<TR_KEYS.length; i++){
            var k=TR_KEYS[i];
            if(k.length>3&&t.indexOf(k)>=0){n.textContent=n.textContent.split(k).join(TR[k]);}
        }
    }
    // 2. Elemen, Shadow DOM, Iframe
    var els=root.querySelectorAll?root.querySelectorAll('*'):[];
    els.forEach(function(el){
        if(el.children&&el.children.length===0){
            var t=el.textContent.trim();
            if(t&&TR[t])el.textContent=TR[t];
        }
        if(el.placeholder){var p=el.placeholder.trim();if(TR[p])el.placeholder=TR[p];}
        if(el.title){var tl=el.title.trim();if(TR[tl])el.title=TR[tl];}
        var al=el.getAttribute?el.getAttribute('aria-label'):null;
        if(al&&TR[al.trim()])el.setAttribute('aria-label',TR[al.trim()]);
        
        if(el.shadowRoot)russifyNode(el.shadowRoot);
        if(el.tagName==='IFRAME'){
            try{if(el.contentDocument)russifyNode(el.contentDocument);}catch(e){}
        }
    });
}
function russify(){russifyNode(document.body);}

// === MULAI ===
function init(){
    if(!document.body){setTimeout(init,500);return;}
    russify();st.riv=setInterval(russify,3000);
    
    // Dukungan penerjemahan di dalam webview iframe
    var isWebviewHost = !!document.getElementById('active-frame') || window.location.pathname.indexOf('webview') >= 0;
    if (isWebviewHost) {
        st.wvRiv = setInterval(function() {
            var frame = document.getElementById('active-frame') || document.getElementById('pending-frame');
            if (frame && frame.contentDocument) {
                russifyNode(frame.contentDocument);
            }
        }, 1000);
        console.log('[RU] Memantau frame webview aktif');
    }
    
    console.log('[ID] Penerjemah v28 Bahasa Indonesia dimulai');
}
setTimeout(init,document.querySelector('.monaco-workbench')?4000:500);

window.__ANTIG_INDO={destroy:function(){
    clearInterval(st.riv);st.riv=null;
    if(st.wvRiv){clearInterval(st.wvRiv);st.wvRiv=null;}
}};
window.__ANTIG_RUSSIFY_NODE = russifyNode; // Keep original reference mapping for runtime safety
})();
