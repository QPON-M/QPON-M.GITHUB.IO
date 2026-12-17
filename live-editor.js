import {createModalCopy} from './modal-copy.js?v=local-object-1';

const textFields = {
    appName:['שם האתר',40,'Qpon-M'],
    authSubtitle:['הסבר במסך הכניסה',120,'התחבר עם Google כדי לפתוח את הארנק ולסנכרן עם הענן'],
    googleLabel:['כיתוב כפתור Google',40,'התחבר עם Google'],
    approvalPending:['כותרת המתנה',60,'ממתין לאישור מנהל'],
    approvalBlocked:['כותרת חסימה',60,'הגישה לחשבון נחסמה'],
    searchPlaceholder:['טקסט בשדה החיפוש',120,'חיפוש חכם: שם תו, חנות (אמריקן איגל, פוקס, זארה), קטגוריה, קוד...'],
    tipLine:['הטיפ מעל הרשימה',160,'💡 טיפ: לחיצה ארוכה על כרטיס פותחת בחירה מרובה. לחיצה על תמונת הכרטיס מגדילה אותה.'],
    balanceLabel:['כותרת יתרה',60,'יתרה זמינה (בתוקף)'],
    footerRights:['כיתוב תחתית ({year} מתחלף בשנה)',200,'© {year} Qpon-M • כל הזכויות שמורות למאיר חדד. אין להעתיק או להפיץ ללא אישור.'],
    legalTitle:['כותרת תנאי שימוש',80,'⚖️ זכויות יוצרים ותנאי שימוש'],
    legalBody:['תוכן תנאי שימוש',1200,'כל הזכויות באפליקציית Qpon-M, בעיצוב ובקוד שמורות בלעדית למאיר חדד.\nאין להעתיק, לשכפל, להפיץ או לעשות שימוש מסחרי במערכת ללא אישור מראש ובכתב. הארנק האישי מסונכרן באמצעות Firebase. מנהלי האתר מנהלים גישה ועיצוב בלבד ואינם יכולים לפתוח ארנקים של אחרים דרך האתר.'],
    useButton:['מציאת חנויות',40,'איפה להשתמש?'],
    batchButton:['פעולת AI מרובה',40,'עדכן, אמת וסדר הכל ב-AI'],
    legalButton:['כפתור תנאי שימוש',40,'תנאי שימוש וזכויות יוצרים'],
    emptyWallet:['טקסט כשאין תוצאות',120,'אין הטבות תואמות לסינון הנוכחי'],
    addButton:['תווית כפתור ההוספה',40,'הוסף הטבה'],
    hideExpired:['תווית הסתרת פגי תוקף',40,'הסתר פגי תוקף'],
    showExpired:['תווית כשפגי תוקף מוסתרים',40,'מסתיר פגי תוקף']
};
const themeFields = {
    accent:['צבע ראשי','#6366f1'], accent2:['צבע משני','#9333ea'],
    bgDark:['רקע כהה','#0f172a'], bgLight:['רקע בהיר','#f3f4f6'], cardDark:['רקע כרטיס כהה','#1e293b']
};
const layoutFields = {
    singleColumn:['טור יחיד במחשב',false], compactCards:['כרטיסים צפופים',false],
    showAi:['הצג פעולות AI',true], showBalance:['הצג יתרה',true], showTip:['הצג טיפ',true],
    showScrollDock:['הצג כפתורי גלילה',true], showNfc:['הצג אפשרות NFC',true]
};
const categoryDefaults = { all:'הכל', food:'סופר ומזון', fashion:'אופנה', home:'לבית', gifts:'כללי', expiring:'פג בקרוב', pinned:'נעוצים', expired:'פג תוקף' };
const categoryIcons = { food:'🛒', fashion:'👕', home:'🏠', gifts:'🎁', expiring:'⏳', pinned:'📌', expired:'🚫' };
const objectFrom = (map, fn) => Object.fromEntries(Object.entries(map).map(([key, value]) => [key,fn(key,value)]));
export const designDefaults = Object.freeze({
    revision:0, texts:Object.freeze(objectFrom(textFields, (_,v) => v[2])),
    theme:Object.freeze(objectFrom(themeFields, (_,v) => v[1])),
    layout:Object.freeze(objectFrom(layoutFields, (_,v) => v[1])), categories:Object.freeze(categoryDefaults), logo:''
});
const raster = /^data:image\/(png|webp);base64,[a-zA-Z0-9+/=]+$/;
const requiredLabels = new Set(['appName','googleLabel','approvalPending','approvalBlocked','addButton','legalButton','useButton','batchButton','hideExpired','showExpired']);
const compactText = (value, length, fallback) => typeof value === 'string' ? value.slice(0,length) : fallback;
export function normalizeDesign(input = {}) {
    return {
        revision:Number.isSafeInteger(input.revision) && input.revision > 0 ? input.revision : 0,
        texts:objectFrom(textFields, (k,v) => {const raw=compactText(input.texts?.[k],v[1],v[2]);return requiredLabels.has(k) && !raw.trim() ? v[2] : raw;}),
        theme:objectFrom(themeFields, (k,v) => /^#[0-9a-f]{6}$/i.test(input.theme?.[k]) ? input.theme[k].toLowerCase() : v[1]),
        layout:objectFrom(layoutFields, (k,v) => typeof input.layout?.[k] === 'boolean' ? input.layout[k] : v[1]),
        categories:objectFrom(categoryDefaults, (k,v) => compactText(input.categories?.[k],40,v) || v),
        logo:typeof input.logo === 'string' && input.logo.length <= 70000 && raster.test(input.logo) ? input.logo : ''
    };
}
const el = (tag, {className,text,attrs={}} = {}, ...children) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    for (const [key,value] of Object.entries(attrs)) node.setAttribute(key,value);
    node.append(...children);
    return node;
};
const button = (text, call, className='qpon-control') => {
    const node = el('button',{className,text,attrs:{type:'button'}}); node.addEventListener('click',call); return node;
};
const fieldLabel = (name,input) => el('label',{className:'qpon-field'},el('span',{text:name}),input);
const byId = id => document.getElementById(id);
const printableError = 'לא ניתן לשמור כרגע. בדוק חיבור, הרשאות וכללי Firebase.';
const personalFields = {headerAppName:'appName',headerLogoImg:'logoUrl',balanceLabel:'balanceLabel',mainSearchInput:'searchPlaceholder',tipLine:'tipLine',batchButtonText:'batchButton',useButtonText:'useButton',footerRights:'footerRights',legalButtonText:'legalButton',legalTitle:'legalTitle',legalBody:'legalBody'};
const personalVisual = {walletHeader:'theme',balanceBlock:'layout','scroll-dock':'layout'};

export function createEditor(api) {
    let draft, baseRevision, publisher, previewTab='wallet', selected='texts.appName', light=false, saving=false, dirty=false, conflict=false;
    let adminSection='design', modalContext='addModal', returnFocus=null, editorHistory=null;
    let personal=false, originalTargets = new Map(), editOpener, restorePersonalFocus;
    const adminDialog = el('dialog',{className:'qpon-dialog qpon-admin-dialog',attrs:{'aria-labelledby':'qpon-admin-title',dir:'rtl',id:'qponAdminEditor'}});
    const privateDialog = el('dialog',{className:'qpon-dialog qpon-private-dialog',attrs:{'aria-labelledby':'qpon-personal-title',dir:'rtl',id:'qponPrivateEditor'}});
    const status = el('p',{className:'qpon-editor-status',attrs:{role:'status'}});
    const panel = el('div',{className:'qpon-inspector'});
    const preview = el('div',{className:'qpon-preview'});
    const tabs = el('nav',{className:'qpon-tabs',attrs:{'aria-label':'מסכי תצוגה מקדימה'}});
    const publishButton = button('פרסם עיצוב',publish,'qpon-control qpon-orange');
    const reloadButton = button('טען עיצוב שפורסם',() => {if (!dirty || confirm('לוותר על הטיוטה ולטעון שוב?')) loadDraft();});
    const close = button('חזרה לאתר',() => { if (!saving) adminDialog.close(); });
    const designMode=button('עיצוב האתר',()=>showSection('design'));
    const copyMode=button('מסכים וחלונות',()=>showSection('copy'));
    const modeBar=el('nav',{className:'qpon-editor-modes',attrs:{'aria-label':'סוג עריכה'}},designMode,copyMode);
    const legalTitle = el('h2',{text:'עריכה חיה · עיצוב האתר',attrs:{id:'qpon-admin-title'}});
    const sectionHint=el('p');
    adminDialog.append(
        el('header',{className:'qpon-editor-header'},el('div',{},legalTitle,sectionHint),close),
        modeBar,
        el('div',{className:'qpon-editor-shell'},el('section',{className:'qpon-preview-pane'},tabs,preview),panel),
        el('footer',{className:'qpon-editor-footer'},status,el('div',{className:'qpon-editor-actions'},reloadButton,publishButton))
    );
    document.body.append(adminDialog,privateDialog);
    const copy=createModalCopy({canAdmin:api.canAdmin,canEdit:api.canEditObjects,canEditLegal:api.canEditLegal,session:api.session,focusReturn:()=>priorField});
    let priorField=null;
    document.addEventListener('focusin', event=>{
        const field=event.target;
        if (field instanceof Element && field.matches('input:not([type=hidden]),textarea,select') && field.closest('[data-qpon-copy-panel]')) priorField=field;
    });
    const known = () => api.canAdmin() && api.session() && api.isDesignReady();

    function loadDraft() {
        if (!api.canAdmin()) return;
        draft = normalizeDesign(api.getDesign() || {});
        baseRevision = draft.revision; dirty=false; conflict=false;
        status.textContent = known() ? 'בחר מסגרת כתומה או שדה. האתר לא משתנה עד לפרסום.' : 'ממתין לחיבור למסד. אי אפשר לפרסם עד שהגרסה הנוכחית אומתה.';
        renderPreview(); renderInspector(); updatePublish();
    }
    function updatePublish() {
        publishButton.disabled = !known() || !dirty || saving || conflict;
        reloadButton.disabled = saving; close.disabled=saving; designMode.disabled=copyMode.disabled=saving;
    }
    function publicChanged() {
        if (!adminDialog.open || saving || adminSection!=='design') return;
        if (!dirty) { loadDraft(); return; }
        if (api.isDesignReady() && (api.getDesign()?.revision || 0) !== baseRevision) {
            conflict = true; status.textContent='פורסם עיצוב חדש במקום אחר. הטיוטה שלך לא נדרסה. טען את הגרסה החדשה לפני שתפרסם.';
        }
        updatePublish();
    }
    function setDraft(group,key,value) {
        if (!api.canAdmin() || !adminDialog.open || adminSection!=='design' || saving) return;
        if (group === 'logo') draft.logo=value; else draft[group][key]=value;
        dirty=true; if (!conflict) status.textContent='טיוטה מקומית בלבד · טרם פורסמה';
        renderPreview(); updatePublish();
    }
    async function publish() {
        if (adminSection!=='design' || !known() || !dirty || saving || conflict || api.session() !== publisher) return;
        if ([...requiredLabels].some(k => !draft.texts[k].trim())) { status.textContent='תוויות הכפתורים וכותרות הכניסה אינן יכולות להיות ריקות.'; return; }
        if (!confirm('לפרסם את הטקסטים, הצבעים והתמונה שבטיוטה לכל מי שפותח את האתר? אין לכלול קודים, צילומי שוברים או פרטים אישיים.')) return;
        const identity=publisher;
        saving=true; status.textContent='מפרסם לברירת המחדל של האתר…'; updatePublish();
        try {
            await api.publish(normalizeDesign(draft),baseRevision,identity);
            if (adminDialog.open && publisher === identity && api.session() === identity) {
                dirty=false; adminDialog.close();
                const message = el('p',{className:'qpon-live-confirm',text:'עיצוב האתר פורסם',attrs:{role:'status'}});
                document.body.append(message); setTimeout(() => message.remove(),3200);
            }
        } catch (err) {
            if (adminDialog.open && publisher === identity) {
                conflict=err.message === 'conflict';
                status.textContent=conflict ? 'עיצוב אחר פורסם בינתיים. טען את הגרסה האחרונה לפני שמירה.' : printableError;
            }
        } finally { saving=false; updatePublish(); }
    }
    function editGroup(key, focus=false) {
        selected=key; renderPreview(); renderInspector();
        if (focus) panel.querySelector('.qpon-edit-input')?.focus({preventScroll:false});
    }
    function target(path,text,className='',children=[]) {
        const control=button(text,() => editGroup(path,true),`qpon-target ${className}`);
        if (selected === path) control.setAttribute('aria-pressed','true');
        control.dataset.designField=path;
        control.append(...children);
        return control;
    }
    function renderPreview() {
        if (!draft) return;
        const t=draft.texts, l=draft.layout, c=draft.theme;
        preview.style.setProperty('--preview-bg',light?c.bgLight:c.bgDark);
        preview.style.setProperty('--preview-card',light?'#fff':c.cardDark);
        preview.style.setProperty('--preview-accent',c.accent);
        preview.style.setProperty('--preview-secondary',c.accent2);
        preview.classList.toggle('is-light',light);
        tabs.replaceChildren(...[['wallet','ארנק לדוגמה'],['login','כניסה'],['approval','אישור גישה'],['legal','תחתית ותנאים']].map(([id,name])=>{
            const control=button(name,()=>{previewTab=id;renderPreview();}); control.setAttribute('aria-pressed',String(previewTab===id)); return control;
        }),button(light?'תצוגה כהה':'תצוגה בהירה',()=>{light=!light;renderPreview();}));
        const txt=(key,cls='')=>target(`texts.${key}`,t[key]||'טקסט ריק',cls);
        const logo=()=>target('logo','', 'qpon-preview-logo',[el('img',{attrs:{src:draft.logo||'icon-192.png',alt:'לוגו האתר'}})]);
        if (previewTab==='login') {
            preview.replaceChildren(el('div',{className:'qpon-preview-login'},logo(),txt('appName','qpon-preview-title'),txt('authSubtitle'),txt('googleLabel','qpon-preview-login-btn')));
        } else if (previewTab==='approval') {
            preview.replaceChildren(el('div',{className:'qpon-preview-login'},el('div',{className:'qpon-preview-mark',text:'◷'}),txt('approvalPending','qpon-preview-title'),txt('approvalBlocked'),el('p',{text:'התצוגה אינה מציגה שמות, כתובות או חשבונות מהאתר.'})));
        } else if (previewTab==='legal') {
            preview.replaceChildren(el('div',{className:'qpon-preview-login'},txt('legalTitle','qpon-preview-title'),txt('legalBody','qpon-preview-legal'),txt('legalButton'),target('texts.footerRights',t.footerRights.replace('{year}',String(new Date().getFullYear())))));
        } else {
            const demoCards=el('div',{className:`qpon-demo-cards ${l.singleColumn?'one':''} ${l.compactCards?'compact':''}`},
                target('layout.compactCards','כרטיס דוגמה בלבד','qpon-demo-card',[el('small',{text:'דוגמת פריסה, ללא נתוני ארנק'})]),
                target('theme.cardDark','כרטיס דוגמה בלבד','qpon-demo-card',[el('small',{text:'דוגמת רקע'})]));
            const chips=el('div',{className:'qpon-demo-chips'},...Object.entries(draft.categories).map(([k,v])=>target(`categories.${k}`,`${categoryIcons[k]||''} ${v}`.trim())));
            const visibility=(key,on)=>target(`layout.${key}`,`${layoutFields[key][0]} · ${on?'כן':'לא'}`);
            preview.replaceChildren(
                el('div',{className:'qpon-preview-heading'},logo(),txt('appName','qpon-preview-title'),target('theme.accent','צבעי האתר','qpon-theme-target')),
                el('div',{className:'qpon-preview-balance'},l.showBalance?txt('balanceLabel'):visibility('showBalance',false),txt('useButton','qpon-preview-action'),l.showAi?txt('batchButton','qpon-preview-action secondary'):visibility('showAi',false)),
                el('div',{className:'qpon-preview-search'},txt('searchPlaceholder'),txt('hideExpired'),txt('showExpired')),
                chips,l.showTip?txt('tipLine','qpon-tip-target'):visibility('showTip',false),demoCards,txt('emptyWallet'),
                el('div',{className:'qpon-demo-chips'},txt('addButton','qpon-preview-action'),visibility('showScrollDock',l.showScrollDock),visibility('showNfc',l.showNfc),visibility('singleColumn',l.singleColumn),target('theme.bgDark','רקע האתר')),
                el('div',{className:'qpon-preview-foot'},target('texts.footerRights',t.footerRights.replace('{year}',String(new Date().getFullYear()))),txt('legalButton'))
            );
        }
    }
    function renderInspector() {
        if (!draft) return;
        const [group,key]=selected.split('.');
        let label, field;
        const selector = el('select',{className:'qpon-edit-select',attrs:{'aria-label':'רכיב לעריכה'}});
        for (const [bucket,title,entries] of [['texts','טקסטים',Object.entries(textFields).map(([k,v])=>[k,v[0]])],['theme','צבעים',Object.entries(themeFields).map(([k,v])=>[k,v[0]])],['layout','פריסה ותצוגה',Object.entries(layoutFields).map(([k,v])=>[k,v[0]])],['categories','שמות קטגוריות',Object.entries(categoryDefaults)],['logo','תמונה',[['','לוגו ציבורי']]]]) {
            const options = el('optgroup',{attrs:{label:title}});
            for (const [name,human] of entries) { const option=el('option',{text:human,attrs:{value:name?`${bucket}.${name}`:bucket}}); options.append(option); }
            selector.append(options);
        }
        selector.value=selected; selector.onchange=()=>editGroup(selector.value);
        panel.replaceChildren(el('h3',{text:'עריכת רכיב'}),fieldLabel('בחר רכיב',selector));
        if (group==='logo') {
            const file=el('input',{className:'qpon-edit-input',attrs:{type:'file',accept:'image/png,image/jpeg,image/webp'}});
            file.onchange=async()=>{
                const choice=file.files?.[0], identity=publisher, activeDraft=draft;
                if (!choice) return;
                try {
                    if (!/^image\/(png|jpeg|webp)$/.test(choice.type) || choice.size > 8*1024*1024) throw Error('invalid image');
                    const image=await createImageBitmap(choice);
                    const scale=Math.min(1,192/Math.max(image.width,image.height));
                    const canvas=el('canvas');canvas.width=Math.max(1,Math.round(image.width*scale));canvas.height=Math.max(1,Math.round(image.height*scale));
                    canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);image.close();
                    const data=canvas.toDataURL('image/webp',0.84);
                    if (!raster.test(data) || data.length>70000) throw Error('invalid output');
                    if (publisher===identity && activeDraft===draft) setDraft('logo','',data);
                } catch (_) { if (adminDialog.open && publisher===identity) status.textContent='לא ניתן להשתמש בתמונה. בחר PNG, JPG או WebP בגודל עד 8MB.'; }
            };
            panel.append(fieldLabel('לוגו ציבורי',file),el('p',{text:'בחר תמונת לוגו בלבד. התמונה תוצג לכל המבקרים לאחר פרסום.'}),button('החזר את הלוגו המקורי',()=>setDraft('logo','','')));
        } else {
            if (group==='texts' || group==='categories') {
                const [title,max]=group==='texts'?textFields[key]:[`שם: ${categoryDefaults[key]}`,40];
                label=title;
                field=el(max>100?'textarea':'input',{className:'qpon-edit-input',attrs:{maxlength:max,dir:'auto'}});
                if (field.tagName==='TEXTAREA') field.rows=max>200?6:3;
                field.value=draft[group][key];
                field.oninput=()=>setDraft(group,key,field.value);
            } else if (group==='theme') {
                label=themeFields[key][0];field=el('input',{className:'qpon-edit-input',attrs:{type:'color'}});field.value=draft.theme[key];field.oninput=()=>setDraft(group,key,field.value);
            } else {
                label=layoutFields[key][0];field=el('input',{className:'qpon-edit-input',attrs:{type:'checkbox'}});field.checked=draft.layout[key];field.onchange=()=>setDraft(group,key,field.checked);
            }
            panel.append(fieldLabel(label,field));
        }
        panel.append(button('החזר ברירת מחדל לרכיב',()=>{setDraft(group,key,group==='logo'?'':designDefaults[group][key]);renderInspector();}));
        panel.append(el('small',{text:'פרטי ארנק וגיבויים אישיים אינם חלק מהעיצוב. שינוי לא מבטל התאמות אישיות שמשתמשים כבר שמרו.'}));
    }

    function showSection(mode) {
        if (!api.canAdmin() || !adminDialog.open || saving) return;
        adminSection=mode;
        legalTitle.textContent=mode==='copy'?'עריכה חיה · מסכים וחלונות':'עריכה חיה · עיצוב האתר';
        sectionHint.textContent=mode==='copy'?'שינויי טקסט ומראה נוספים · תצוגה בכרטיסייה או ייצוא ל-GitHub Pages.':'עיצוב האתר מתפרסם לכל המשתמשים רק בלחיצה על פרסם עיצוב.';
        adminDialog.classList.toggle('qpon-copy-mode',mode==='copy');
        adminDialog.querySelector('.qpon-editor-footer').hidden=mode==='copy';
        designMode.setAttribute('aria-pressed',String(mode==='design'));
        copyMode.setAttribute('aria-pressed',String(mode==='copy'));
        tabs.hidden=mode==='copy';
        if (mode==='copy') {
            // Recreate preview surfaces, never clone or read real form values.
            preview.classList.remove('is-light');preview.style.removeProperty('--preview-bg');
            copy.render(modalContext,panel,preview,{
                previewHere:()=>adminDialog.close(),
                sectionChanged:id=>{modalContext=id;},
                switchToDesign:(tab,key)=>{previewTab=tab;selected=key;showSection('design');}
            });
        } else {
            copy.clearRender();
            if(!draft || !dirty) loadDraft();
            else if (draft) {renderPreview();renderInspector();publicChanged();}
        }
    }
    function exitAdmin() {
        returnFocus=null; if (adminDialog.open) adminDialog.close();
        draft=null;publisher=null;dirty=false;conflict=false;priorField=null;copy.leaveAdmin();
    }
    function openPublic(context) {
        if (!api.canAdmin() || !api.session() || adminDialog.open || saving) return;
        if(publisher!==api.session()) {draft=null;dirty=false;conflict=false;}
        publisher=api.session();
        const active=document.activeElement, wrapper=context && byId(context);
        returnFocus=wrapper?.contains(priorField) && priorField.getClientRects().length ? priorField : active;
        editorHistory=history.state;
        modalContext=context||'addModal';
        adminDialog.showModal();showSection(context?'copy':'design');close.focus({preventScroll:true});
    }
    byId('openPublicEditor').onclick=()=>openPublic();
    adminDialog.addEventListener('cancel',event=>{event.preventDefault();close.click();});
    adminDialog.addEventListener('close',()=>{
        if (adminDialog.open) return;
        copy.clearRender();
        if (returnFocus?.isConnected && returnFocus.getClientRects().length) returnFocus.focus({preventScroll:true});
        returnFocus=null;
    });
    function onBack() {
        const context=copy.cancelDirect(true);
        if (context) {
            try { history.pushState(context.endsWith('Modal')?{qponModal:context}:{qponGuard:true},'',location.href); } catch (_) {}
            return true;
        }
        if (!adminDialog.open) return false;
        try {history.pushState(editorHistory,'',location.href);} catch (_) {}
        close.click(); return true;
    }

    function mark(node,label) {
        if (!node || originalTargets.has(node)) return;
        originalTargets.set(node,[node.getAttribute('role'),node.getAttribute('tabindex'),node.getAttribute('aria-label')]);
        node.dataset.personalTarget = label;
        if (!node.matches('button,input,select')) {node.tabIndex=0;node.setAttribute('role','button');}
        node.setAttribute('aria-label',`עריכה ישירה: ${label}`);
    }
    function markPersonal() {
        for (const node of originalTargets.keys()) if (!node.isConnected) originalTargets.delete(node);
        Object.entries(personalFields).forEach(([id,key])=>mark(byId(id),key==='logoUrl'?'לוגו אישי':textFields[key][0]));
        Object.entries(personalVisual).forEach(([id,group])=>mark(byId(id),group==='theme'?'צבעים':'פריסה ותצוגה'));
        document.querySelectorAll('#categoryFilter [data-cat]').forEach(node=>mark(node,'קטגוריה'));
        document.querySelectorAll('[data-live-voucher]').forEach(node=>mark(node,'הטבה אישית'));
        mark(byId('walletAddButton'),'הוספת הטבה');
    }
    function exitPersonal(focus=false) {
        if (!personal) return;
        personal=false; document.body.classList.remove('qpon-personal-live');byId('personalLiveBar').classList.add('hidden');
        personalObserver.disconnect();
        if (privateDialog.open) privateDialog.close();
        for (const [node,attrs] of originalTargets) {
            delete node.dataset.personalTarget;
            ['role','tabindex','aria-label'].forEach((attr,i)=>attrs[i]===null?node.removeAttribute(attr):node.setAttribute(attr,attrs[i]));
        }
        originalTargets.clear();
        if (focus) restorePersonalFocus?.focus();
        restorePersonalFocus=null;
    }
    const personalObserver=new MutationObserver(()=>{if(personal)markPersonal();});
    function enterPersonal() {
        if (!api.canPersonal()) return;
        api.closeStudio(); restorePersonalFocus=byId('studioButton');
        personal=true;document.body.classList.add('qpon-personal-live');byId('personalLiveBar').classList.remove('hidden');
        personalObserver.observe(byId('couponsContainer'),{childList:true});
        personalObserver.observe(byId('categoryFilter'),{childList:true});
        markPersonal();byId('exitPersonalLive').focus();
    }
    function inspectPersonal(node) {
        if (!api.canPersonal()) { exitPersonal(); return; }
        if (node.hasAttribute('data-live-voucher')) {api.editVoucher(node.dataset.liveVoucher); return;}
        if (node.id==='walletAddButton') {api.newVoucher();return;}
        if (personalVisual[node.id]) {
            api.openStudio();
            const tab=personalVisual[node.id]; window.switchStudioTab(tab,document.querySelector(`#studioModal .studio-tab[onclick*="'${tab}'"]`));return;
        }
        const config=api.getPersonal(), category=node.dataset.cat, key=personalFields[node.id];
        const cat=category && config.categories.find(row=>row.key===category);
        if (!key && !cat) return;
        editOpener=node;
        const title=cat?'עריכת קטגוריה אישית':key==='logoUrl'?'לוגו אישי':textFields[key][0];
        const large=key && (textFields[key]?.[1]||0)>100;
        const field=el(large?'textarea':'input',{className:'qpon-edit-input',attrs:{maxlength:cat?40:key==='logoUrl'?500:textFields[key][1],dir:'auto'}});
        if (key==='logoUrl') field.type='url';
        if (large) field.rows=key==='legalBody'?6:3;
        field.value=cat?cat.label:config.texts[key];
        const emoji=el('input',{className:'qpon-edit-input',attrs:{maxlength:12,dir:'auto'}}); emoji.value=cat?.emoji||'';
        const hidden=el('input',{attrs:{type:'checkbox'}});hidden.checked=cat?.hidden||false;hidden.disabled=cat?.key==='all';
        const form=el('form',{className:'qpon-private-form'},el('h2',{text:title,attrs:{id:'qpon-personal-title'}}),el('p',{text:'השינוי נשמר רק בארנק שלך.'}),fieldLabel(cat?'שם קטגוריה':title,field));
        if(cat)form.append(fieldLabel('סמל',emoji),fieldLabel('הסתר מסרגל הסינון',hidden));
        const apply=el('button',{text:'שמור בארנק שלי',className:'qpon-control qpon-orange',attrs:{type:'submit'}});
        form.append(el('div',{className:'qpon-editor-actions'},button('ביטול',()=>privateDialog.close()),apply));
        form.onsubmit=(event)=>{
            event.preventDefault(); if (!api.canPersonal()) {exitPersonal();return;}
            if (key==='logoUrl' && field.value && !/^https:\/\//i.test(field.value)) {field.setCustomValidity('יש להזין קישור HTTPS או להשאיר ריק.');field.reportValidity();return;}
            api.setPersonal(cfg=>{
                if (cat) { const row=cfg.categories.find(r=>r.key===cat.key); if(row){row.label=field.value.trim()||row.label;row.emoji=emoji.value;row.hidden=row.key==='all'?false:hidden.checked;} }
                else cfg.texts[key]=field.value;
            });
            privateDialog.close();
        };
        field.oninput=()=>field.setCustomValidity('');
        privateDialog.replaceChildren(form);privateDialog.showModal();field.focus();
    }
    privateDialog.addEventListener('close',()=>{
        privateDialog.replaceChildren();
        if (personal && editOpener?.isConnected) editOpener.focus();
        else if (personal) byId('exitPersonalLive').focus();
        editOpener=null;
    });
    function targetIn(event) {
        if (!personal || !(event.target instanceof Element) || event.target.closest('.qpon-dialog,#studioModal,#personalLiveBar')) return null;
        return event.target.closest('[data-personal-target]');
    }
    document.addEventListener('click',event=>{
        const node=targetIn(event);if(!node)return;
        event.preventDefault();event.stopImmediatePropagation();inspectPersonal(node);
    },true);
    for (const type of ['mousedown','touchstart','touchend','pointerdown']) document.addEventListener(type,event=>{
        if (targetIn(event)) event.stopImmediatePropagation();
    },{capture:true,passive:true});
    document.addEventListener('keydown',event=>{
        if (adminDialog.open) return;
        if (event.key==='Escape' && personal && !privateDialog.open && !document.querySelector('.fixed.inset-0:not(.hidden)')) {exitPersonal(true);return;}
        const node=targetIn(event);
        if (!node || !['Enter',' '].includes(event.key)) return;
        event.preventDefault();event.stopImmediatePropagation();inspectPersonal(node);
    },true);
    byId('startPersonalLive').onclick=enterPersonal;
    byId('exitPersonalLive').onclick=()=>exitPersonal(true);
    byId('liveSettings').onclick=api.openStudio;
    return {exitPersonal,exitAdmin,publicChanged,onBack, nativeOpen:()=>adminDialog.open||privateDialog.open, refreshObjectAccess:copy.refreshAccess, refreshModalCopy:copy.apply, cancelDirect:copy.cancelDirect};
}
