// autoclicker.js v30 — Clean AutoClicker for Chat 2.0 + IDE / AutoClicker Bersih untuk Chat 2.0 + IDE
// IDE: statusbar button .part.statusbar / tombol statusbar .part.statusbar
// Chat 2.0: floating button / tombol melayang (biru, bulat)
(function(){
'use strict';
if(window.__ANTIG_AUTOCLICKER){try{window.__ANTIG_AUTOCLICKER.destroy();}catch(e){}}

// === STATE / KEADAAN ===
var st={on:true,dots:false,retry:true,maxR:10,retryN:0,lastR:0,total:0,sweeping:false,lastActivity:0,pauseSec:20,iv:null,siv:null,bar:null,popup:null,initRetries:0,lang:null};

// === TRANSLATIONS / TERJEMAHAN ===
var L = {
    id: {
        on: 'Auto-Klik',
        dots: 'Sapu Titik',
        retry: 'Coba Lagi Error',
        retries: 'Percobaan:',
        pause: 'Jeda:',
        sec: 'd',
        clicked: 'Diklik: ',
        retriesCount: '  Coba lagi: ',
        statusActive: 'Aktif',
        statusOff: 'Nonaktif',
        statusPause: 'Jeda ',
        started: '[AC] v30 dimulai (tanpa terjemahan)'
    },
    en: {
        on: 'Auto-Click',
        dots: 'Sweep Dots',
        retry: 'Retry Errors',
        retries: 'Retries:',
        pause: 'Pause:',
        sec: 's',
        clicked: 'Clicked: ',
        retriesCount: '  Retries: ',
        statusActive: 'Active',
        statusOff: 'Off',
        statusPause: 'Pause ',
        started: '[AC] v30 started (without translation)'
    }
};

// === STATE SYNCHRONIZATION / SINKRONISASI KEADAAN ===
function loadState(){
    try{
        var saved=localStorage.getItem('antig_ac_state');
        if(saved){
            var parsed=JSON.parse(saved);
            for(var k in parsed){
                if(k!=='bar'&&k!=='popup'&&k!=='iv'&&k!=='siv') st[k]=parsed[k];
            }
        }
    }catch(e){}
    if(!st.lang){
        st.lang = (navigator.language || '').startsWith('id') ? 'id' : 'en';
    }
}
function saveState(){
    try{
        localStorage.setItem('antig_ac_state',JSON.stringify({
            on:st.on,dots:st.dots,retry:st.retry,maxR:st.maxR,pauseSec:st.pauseSec,total:st.total,lang:st.lang
        }));
    }catch(e){}
}

// === PATTERNS / POLA ===
var SUBMIT=['submit','send','kirim'];
var RETRY_P=['retry','try again','coba lagi','ulangi'];
var ACCEPT=['yes, allow this time','yes, and always allow when not in a project','yes, and always allow','always proceed','ya, izinkan kali ini','ya, dan selalu izinkan','selalu lanjutkan','selalu lakukan','ya, izinkan sekarang'];

// === USER ACTIVITY / АКТИВНОСТЬ ПОЛЬЗОВАТЕЛЯ ===
function userActive(e){
    if(e.target&&e.target.closest&&(e.target.closest('#ac-bar')||e.target.closest('#ac-popup')))return;
    st.lastActivity=Date.now();
}
document.addEventListener('keydown',userActive,true);
document.addEventListener('mousedown',userActive,true);
document.addEventListener('wheel',userActive,true);
function isPaused(){return Date.now()-st.lastActivity<st.pauseSec*1000;}

// === BUTTON SEARCH & CLICK / PENCARIAN & KLIK TOMBOL ===
function matchesAny(t,p){t=(t||'').trim().toLowerCase();if(!t)return false;for(var i=0;i<p.length;i++)if(t===p[i]||t.indexOf(p[i])>=0)return true;return false;}
// Sidebar/nav exclusion — prevent clicking buttons in sidebar, chat list, tree views, etc.
// Pengecualian sidebar/navigasi — mencegah klik tombol di sidebar, daftar chat, tampilan pohon, dll.
function isInSidebar(el) {
    var cur = el;
    while (cur) {
        if (cur.id) {
            var id = cur.id.toLowerCase();
            if (id.indexOf('sidebar') >= 0 || id.indexOf('side-bar') >= 0 ||
                id.indexOf('activitybar') >= 0 || id.indexOf('explorer') >= 0 ||
                id.indexOf('panel-left') >= 0 || id === 'workbench.parts.sidebar' ||
                id === 'workbench.parts.activitybar' || id === 'workbench.parts.auxiliarybar') {
                return true;
            }
        }
        var cls = (cur.className && typeof cur.className === 'string') ? cur.className.toLowerCase() : '';
        // IDE sidebar selectors
        if (cls.indexOf('sidebar') >= 0 || cls.indexOf('side-bar') >= 0 ||
            cls.indexOf('activitybar') >= 0 || cls.indexOf('explorer-') >= 0 ||
            cls.indexOf('tree-explorer') >= 0 || cls.indexOf('auxiliarybar') >= 0) {
            return true;
        }
        // Tree/list views (file tree, chat history list, etc.)
        if (cls.indexOf('monaco-list') >= 0 || cls.indexOf('monaco-tree') >= 0 ||
            cls.indexOf('pane-body') >= 0 || cls.indexOf('tree-view') >= 0) {
            return true;
        }
        // Chat 2.0 (web) sidebar — conversation list / project list
        if (cls.indexOf('conversation-list') >= 0 || cls.indexOf('chat-list') >= 0 ||
            cls.indexOf('project-list') >= 0 || cls.indexOf('nav-panel') >= 0 ||
            cls.indexOf('sidebar-content') >= 0) {
            return true;
        }
        // Generic nav elements
        var tag = (cur.tagName || '').toLowerCase();
        if (tag === 'nav') return true;
        var role = (cur.getAttribute && cur.getAttribute('role') || '').toLowerCase();
        if (role === 'navigation' || role === 'tree' || role === 'treeitem' || role === 'tablist') {
            // Only block if it looks like a sidebar navigation, not an inline dialog tablist
            if (role === 'tablist') {
                // Allow tablists inside dialogs/modals
                var inDialog = false;
                var tmp = cur.parentElement;
                while (tmp) {
                    var tmpRole = (tmp.getAttribute && tmp.getAttribute('role') || '').toLowerCase();
                    var tmpCls = (tmp.className && typeof tmp.className === 'string') ? tmp.className.toLowerCase() : '';
                    if (tmpRole === 'dialog' || tmpRole === 'alertdialog' || tmpCls.indexOf('dialog') >= 0 || tmpCls.indexOf('modal') >= 0) {
                        inDialog = true;
                        break;
                    }
                    tmp = tmp.parentElement;
                }
                if (inDialog) { cur = cur.parentElement; continue; }
            }
            return true;
        }
        cur = cur.parentElement;
    }
    return false;
}
function isBtnDisabled(b) {
    if (b.disabled) return true;
    if (b.getAttribute('aria-disabled') === 'true') return true;
    if (b.hasAttribute('disabled')) return true;
    var className = (b.className || '').toLowerCase();
    if (className.indexOf('disabled') >= 0 || className.indexOf('is-disabled') >= 0) return true;
    return false;
}
function isChatSendButton(btn) {
    var className = (btn.className || '').toLowerCase();
    if (className.indexOf('send') >= 0 || className.indexOf('submit') >= 0) {
        if (className.indexOf('chat') >= 0 || className.indexOf('input') >= 0 || className.indexOf('composer') >= 0) {
            return true;
        }
    }
    var cur = btn.parentElement;
    while (cur) {
        var pClass = (cur.className || '').toLowerCase();
        var pId = (cur.id || '').toLowerCase();
        if (pClass.indexOf('chat-input') >= 0 || 
            pClass.indexOf('interactive-input') >= 0 || 
            pClass.indexOf('composer') >= 0 || 
            pClass.indexOf('input-box') >= 0 ||
            pId.indexOf('chat-input') >= 0) {
            return true;
        }
        cur = cur.parentElement;
    }
    return false;
}
function findBtns(p){
    var f=[];
    document.querySelectorAll('button,[role="button"]').forEach(function(b){
        if(b.offsetWidth>0&&b.offsetHeight>0&&!isBtnDisabled(b)&&matchesAny(b.textContent,p)) {
            if(p===SUBMIT&&isChatSendButton(b)) return;
            if(isInSidebar(b)) return; // Skip sidebar/nav buttons to prevent chat switching
            f.push(b);
        }
    });
    return f;
}
function clickAll(p){var c=0;findBtns(p).forEach(function(b){b.click();c++;st.total++;saveState();});return c;}
function clickRetry(){
    if(!st.retry)return 0;if(Date.now()-st.lastR>60000)st.retryN=0;if(st.retryN>=st.maxR)return 0;
    var c=0;findBtns(RETRY_P).forEach(function(b){if(st.retryN<st.maxR){b.click();c++;st.retryN++;st.lastR=Date.now();saveState();}});return c;}

// === DOT SWEEP / ОБХОД ТОЧЕК ===
function getActiveDots(){
    var r=[];document.querySelectorAll('div.cursor-pointer.rounded-lg').forEach(function(el){
        var c=el.className||'';if(c.indexOf('select-none')<0||c.indexOf('min-h-')<0)return;
        if(el.getBoundingClientRect().left>280)return;
        if(el.querySelector('.animate-unread-ping')||el.querySelector('div.bg-primary.rounded-full'))r.push(el);
    });return r;}
function sweepDots(){
    loadState();if(!st.on||!st.dots||st.sweeping||isPaused())return;
    var a=getActiveDots();if(!a.length)return;st.sweeping=true;var idx=0;
    function next(){if(idx>=a.length||isPaused()){st.sweeping=false;return;}a[idx].click();idx++;
    setTimeout(function(){clickAll(SUBMIT)||clickRetry()||clickAll(ACCEPT);setTimeout(next,400);},700);}next();}
function scan(){
    loadState();if(!st.on||st.sweeping||isPaused())return;
    clickAll(SUBMIT)||clickRetry()||clickAll(ACCEPT);}

// === UI CREATION / UI СОЗДАНИЕ ===
function makeEl(tag,css,text){var el=document.createElement(tag);if(css)el.style.cssText=css;if(text)el.textContent=text;return el;}
function mkToggle(id,label,checked){
    var r=makeEl('div','display:flex;align-items:center;justify-content:space-between;padding:4px 0;');
    var lbl=makeEl('span','font-size:12px;',label);
    lbl.className='ac-label';
    r.appendChild(lbl);
    var sw=makeEl('div','width:30px;height:16px;border-radius:8px;background:'+(checked?'#166534':'#333')+';cursor:pointer;position:relative;transition:all .3s;');
    sw.id=id;var k=makeEl('div','width:12px;height:12px;border-radius:50%;background:'+(checked?'#4ade80':'#555')+';position:absolute;top:2px;left:'+(checked?'16px':'2px')+';transition:all .3s;');
    sw.appendChild(k);r.appendChild(sw);return r;}
function setToggle(el,on){el.style.background=on?'#166534':'#333';var k=el.firstChild;k.style.background=on?'#4ade80':'#555';k.style.left=on?'16px':'2px';}

function createPopup(pos){
    var p=makeEl('div','display:none;position:fixed;'+pos+'background:rgba(24,24,27,0.97);backdrop-filter:blur(16px);color:#e0e0e0;padding:12px 16px;border-radius:10px;box-shadow:0 4px 24px rgba(0,0,0,0.5);font:12px -apple-system,BlinkMacSystemFont,sans-serif;z-index:999999;border:1px solid rgba(255,255,255,0.1);user-select:none;min-width:200px;');
    p.id='ac-popup';
    
    var tOn=mkToggle('t-on','',st.on);
    var tDots=mkToggle('t-dots','',st.dots);
    var tRetry=mkToggle('t-retry','',st.retry);
    
    p.appendChild(tOn);
    p.appendChild(tDots);
    p.appendChild(tRetry);
    
    var row=makeEl('div','display:flex;align-items:center;gap:6px;padding:4px 0;font-size:11px;');
    var lblRetries=makeEl('span','color:#888;');
    lblRetries.id='lbl-retries';
    row.appendChild(lblRetries);
    
    var mI=document.createElement('input');mI.type='number';mI.id='t-maxr';mI.value=st.maxR;mI.min=1;mI.max=50;
    mI.style.cssText='width:38px;background:#333;color:#e0e0e0;border:1px solid #444;border-radius:4px;padding:1px 3px;font-size:11px;text-align:center;';
    row.appendChild(mI);
    
    var lblPause=makeEl('span','color:#888;margin-left:6px;');
    lblPause.id='lbl-pause';
    row.appendChild(lblPause);
    
    var pI=document.createElement('input');pI.type='number';pI.id='t-pause';pI.value=st.pauseSec;pI.min=5;pI.max=120;
    pI.style.cssText='width:38px;background:#333;color:#e0e0e0;border:1px solid #444;border-radius:4px;padding:1px 3px;font-size:11px;text-align:center;';
    row.appendChild(pI);
    
    var lblSec=makeEl('span','color:#666;');
    lblSec.id='lbl-sec';
    row.appendChild(lblSec);
    p.appendChild(row);
    
    var s=makeEl('div','margin-top:6px;padding-top:6px;border-top:1px solid rgba(255,255,255,0.08);font-size:11px;color:#666;');
    var sr=makeEl('div','');
    
    var sLblAcc=makeEl('span','');sLblAcc.id='s-lbl-acc';sr.appendChild(sLblAcc);
    var sA=makeEl('span','color:#4ade80;','0');sA.id='s-acc';sr.appendChild(sA);
    
    var sLblRet=makeEl('span','');sLblRet.id='s-lbl-ret';sr.appendChild(sLblRet);
    var sR=makeEl('span','color:#f59e0b;','0');sR.id='s-ret';sr.appendChild(sR);
    
    sr.appendChild(document.createTextNode('/'));
    var sM=makeEl('span','',String(st.maxR));sM.id='s-maxr';sr.appendChild(sM);
    s.appendChild(sr);
    
    var sPd=makeEl('div','margin-top:2px;');
    var sPs=makeEl('span','color:#4ade80;','');sPs.id='s-pause';sPd.appendChild(sPs);
    s.appendChild(sPd);
    
    // Language Switcher Row
    var langRow=makeEl('div','margin-top:6px;padding-top:6px;border-top:1px solid rgba(255,255,255,0.08);display:flex;justify-content:space-between;align-items:center;font-size:10px;color:#888;');
    langRow.appendChild(makeEl('span','','Language / Bahasa:'));
    var langBtn=makeEl('span','cursor:pointer;color:#38bdf8;font-weight:bold;text-decoration:underline;');
    langBtn.id='lang-btn';
    langRow.appendChild(langBtn);
    s.appendChild(langRow);
    
    p.appendChild(s);
    document.body.appendChild(p);st.popup=p;
    
    p.querySelector('#t-on').onclick=function(){st.on=!st.on;setToggle(this,st.on);saveState();updateUI();};
    p.querySelector('#t-dots').onclick=function(){st.dots=!st.dots;setToggle(this,st.dots);saveState();};
    p.querySelector('#t-retry').onclick=function(){st.retry=!st.retry;setToggle(this,st.retry);saveState();};
    mI.onchange=function(){st.maxR=parseInt(this.value)||10;saveState();updateUI();};
    pI.onchange=function(){st.pauseSec=parseInt(this.value)||20;saveState();};
    
    langBtn.onclick=function(){
        st.lang=st.lang==='id'?'en':'id';
        saveState();
        updateUI();
    };

    // Bind bar toggle events immediately on creation
    if(st.bar){
        var lastToggle = 0;
        var togglePopup = function(e){
            e.stopPropagation();
            e.preventDefault();
            var now = Date.now();
            if(now - lastToggle < 200) return;
            lastToggle = now;
            if(st.popup){
                var isHidden = st.popup.style.display === 'none' || !st.popup.style.display;
                st.popup.style.display = isHidden ? 'block' : 'none';
                if(isHidden) {
                    updateUI();
                }
            }
        };
        st.bar.addEventListener('click', togglePopup, true);
        st.bar.addEventListener('mousedown', togglePopup, true);
    }
}

function createIDEFloating(){
    var old=document.getElementById('ac-bar');if(old)old.remove();
    var bar=makeEl('div','position:fixed;bottom:8px;right:12px;height:28px;display:flex;align-items:center;gap:6px;padding:0 12px;background:rgba(0,122,204,0.92);color:#fff;font:12px -apple-system,BlinkMacSystemFont,sans-serif;cursor:pointer;z-index:999999;user-select:none;border-radius:14px;box-shadow:0 2px 12px rgba(0,0,0,0.4);');
    bar.id='ac-bar';
    var led=makeEl('span','width:7px;height:7px;border-radius:50%;background:#4ade80;box-shadow:0 0 6px #4ade80;');
    led.id='ac-led';bar.appendChild(led);
    var txt=makeEl('span','font-weight:600;','AC');txt.className='ac-bar-text';bar.appendChild(txt);
    var cnt=makeEl('span','font-weight:bold;','0');cnt.id='ac-cnt';bar.appendChild(cnt);
    bar.appendChild(makeEl('span','font-size:9px;opacity:0.6;','\u25B2'));
    document.body.appendChild(bar);st.bar=bar;createPopup('bottom:42px;right:12px;');}

function tryCreateIDE(){
    var sb=document.querySelector('.part.statusbar')||document.querySelector('[id="workbench.parts.statusbar"]');
    if(!sb){
        st.initRetries++;
        if(st.initRetries<50){setTimeout(tryCreateIDE,1000);return false;}
        // Fallback: no statusbar found (e.g. jetski agent page), use floating UI
        createIDEFloating();return true;
    }
    var container=sb.querySelector('.right-items')||sb.querySelector('.items-container')||sb;
    if(!container){setTimeout(tryCreateIDE,1000);return false;}
    var old=document.getElementById('ac-bar');if(old)old.remove();
    var item=makeEl('div','display:inline-flex;align-items:center;gap:4px;padding:0 8px;cursor:pointer;height:22px;line-height:22px;font-size:12px;color:inherit;margin-left:8px;margin-right:8px;');
    item.id='ac-bar';item.className='statusbar-item right';item.setAttribute('role','button');item.title='AutoClicker Settings';
    var led=makeEl('span','width:8px;height:8px;border-radius:50%;background:#4ade80;box-shadow:0 0 6px #4ade80;display:inline-block;margin-right:4px;');
    led.id='ac-led';item.appendChild(led);
    var txt=makeEl('span','font-weight:600;','AC');txt.className='ac-bar-text';item.appendChild(txt);
    var cnt=makeEl('span','font-weight:bold;margin-left:2px;','0');cnt.id='ac-cnt';item.appendChild(cnt);
    if(container.classList.contains('right-items')||container.querySelector('.right-items')){
        container.insertBefore(item,container.firstChild);
    }else{container.appendChild(item);}
    st.bar=item;createPopup('bottom:26px;right:10px;');return true;}

function createChat(){
    var bar=makeEl('div','position:fixed;bottom:8px;right:12px;height:28px;display:flex;align-items:center;gap:6px;padding:0 12px;background:rgba(0,122,204,0.92);color:#fff;font:12px -apple-system,BlinkMacSystemFont,sans-serif;cursor:pointer;z-index:999999;user-select:none;border-radius:14px;box-shadow:0 2px 12px rgba(0,0,0,0.4);');
    bar.id='ac-bar';
    var led=makeEl('span','width:7px;height:7px;border-radius:50%;background:#4ade80;box-shadow:0 0 6px #4ade80;');
    led.id='ac-led';bar.appendChild(led);
    var txt=makeEl('span','font-weight:600;','AutoClick');txt.className='ac-bar-text';bar.appendChild(txt);
    var cnt=makeEl('span','font-weight:bold;','0');cnt.id='ac-cnt';bar.appendChild(cnt);
    bar.appendChild(makeEl('span','font-size:9px;opacity:0.6;','\u25B2'));
    document.body.appendChild(bar);st.bar=bar;createPopup('bottom:42px;right:12px;');}

function onDocClick(e) {
    if (!e.isTrusted) return;
    if (st.popup && st.bar && !st.popup.contains(e.target) && !st.bar.contains(e.target)) {
        st.popup.style.display = 'none';
    }
}

function createUI(){
    ['ac-bar','ac-popup'].forEach(function(id){var o=document.getElementById(id);if(o)o.remove();});
    var href=window.location.href||'';
    var isIDE=!!document.querySelector('.monaco-workbench')||href.indexOf('workbench')>=0||window.location.protocol==='vscode-file:'||window.location.protocol==='vscode-webview:';
    if(isIDE){
        tryCreateIDE();
    }else{if(document.querySelector('[data-testid]')||document.querySelector('.bg-background')||href.indexOf('localhost')>=0){createChat();}}
    document.removeEventListener('click', onDocClick);
    document.addEventListener('click', onDocClick);}

function updateUI(){
    loadState();if(!st.bar)return;
    var l = L[st.lang] || L.en;
    var led=st.bar.querySelector('#ac-led');var p=isPaused();
    if(led){led.style.background=st.on?(p?'#f59e0b':'#4ade80'):'#666';led.style.boxShadow=st.on?(p?'0 0 6px #f59e0b':'0 0 6px #4ade80'):'none';}
    var c=st.bar.querySelector('#ac-cnt');if(c)c.textContent=st.total;
    
    var barText=st.bar.querySelector('.ac-bar-text');
    if(barText) {
        var isStatusbarStyle = st.bar.className && st.bar.className.indexOf('statusbar-item') >= 0;
        barText.textContent = st.lang === 'id' ? (isStatusbarStyle ? 'AC' : 'AutoKlik') : (isStatusbarStyle ? 'AC' : 'AutoClick');
    }
    
    if(!st.popup)return;
    
    var tOnLbl=st.popup.querySelector('#t-on').parentNode.querySelector('.ac-label');
    if(tOnLbl)tOnLbl.textContent=l.on;
    var tDotsLbl=st.popup.querySelector('#t-dots').parentNode.querySelector('.ac-label');
    if(tDotsLbl)tDotsLbl.textContent=l.dots;
    var tRetryLbl=st.popup.querySelector('#t-retry').parentNode.querySelector('.ac-label');
    if(tRetryLbl)tRetryLbl.textContent=l.retry;
    
    var lblRetries=st.popup.querySelector('#lbl-retries');
    if(lblRetries)lblRetries.textContent=l.retries;
    var lblPause=st.popup.querySelector('#lbl-pause');
    if(lblPause)lblPause.textContent=l.pause;
    var lblSec=st.popup.querySelector('#lbl-sec');
    if(lblSec)lblSec.textContent=l.sec;
    
    var sLblAcc=st.popup.querySelector('#s-lbl-acc');
    if(sLblAcc)sLblAcc.textContent=l.clicked;
    var sLblRet=st.popup.querySelector('#s-lbl-ret');
    if(sLblRet)sLblRet.textContent=l.retriesCount;
    
    var a=st.popup.querySelector('#s-acc');if(a)a.textContent=st.total;
    var r=st.popup.querySelector('#s-ret');if(r)r.textContent=st.retryN;
    var m=st.popup.querySelector('#s-maxr');if(m)m.textContent=st.maxR;
    
    var langBtn=st.popup.querySelector('#lang-btn');
    if(langBtn)langBtn.textContent=st.lang==='id'?'Indonesia':'English';
    
    var sp=st.popup.querySelector('#s-pause');
    if(sp){
        if(p&&st.on){
            sp.textContent=l.statusPause+Math.ceil(st.pauseSec-(Date.now()-st.lastActivity)/1000)+l.sec;
            sp.style.color='#f59e0b';
        } else {
            sp.textContent=st.on?l.statusActive:l.statusOff;
            sp.style.color=st.on?'#4ade80':'#666';
        }
    }
}

// === START / MULAI ===
function init(){
    if(!document.body){setTimeout(init,500);return;}
    loadState();createUI();st.iv=setInterval(function(){scan();updateUI();},2000);st.siv=setInterval(sweepDots,12000);
    console.log(st.lang === 'id' ? L.id.started : L.en.started);
}
setTimeout(init,document.querySelector('.monaco-workbench')?4000:500);

window.__ANTIG_AUTOCLICKER={destroy:function(){
    clearInterval(st.iv);clearInterval(st.siv);if(st.bar)st.bar.remove();if(st.popup)st.popup.remove();
    document.removeEventListener('keydown',userActive,true);document.removeEventListener('mousedown',userActive,true);document.removeEventListener('wheel',userActive,true);
    document.removeEventListener('click',onDocClick);
    st.bar=null;st.popup=null;
}};
})();
