const text = (key, label, selector, max=80) => [key,label,selector,'text',max];
const hint = (key,label,selector) => [key,label,selector,'placeholder',145];
const attr = (key,label,selector,name,fallback) => [key,label,selector,name,90,fallback];
const action = (key,label,fn) => text(key,label,`button[onclick="${fn}"]`);
const close = (key,id) => attr(key,'תווית כפתור סגירה (נגישות)',`button[onclick="closeModal('${id}')"]`,'aria-label','סגור');
const optionFields = (prefix,selector,values) => values.map(([k,label])=>text(`${prefix}_${k}`,label,`${selector} option[value="${k}"]`,95));
const dynamic = (key,label,selector,fallback,max=120) => [key,label,selector,'dynamic',max,fallback];
const addInputs = [
    ['addStore','שם הכרטיס או הרשת'],['addTitle','תיאור'],['addValue','שווי'],['addCategory','קטגוריה'],
    ['addCode','תווית קוד קופון'],['addCvv','תווית קוד אבטחה'],['addPin','תווית פרט נוסף'],['addExp','תוקף'],
    ['addLink','קישור'],['addNotes','הערות'],['addStores','רשימת חנויות']
];
const addEdit = [
    ['addHeading','כותרת הוספה','#modalTitle','add',70,'הוספת הטבה חדשה'],
    ['editHeading','כותרת עריכה','#modalTitle','edit',70,'עריכת הטבה'],
    ...addInputs.map(([id,label])=>text(`${id}Label`,label,`label[for="${id}"]`)),
    ...addInputs.filter(([id])=>!['addCategory','addExp'].includes(id)).map(([id,label])=>hint(`${id}Hint`,`${label} · טקסט מנחה`,`#${id}`)),
    text('addImage','העלאת תמונה','button[onclick*="imageInput"]'),action('addRemoveImage','הסרת תמונה','removeCouponImage()'),
    text('addScanImage','סריקה חוזרת','button[onclick="scanCurrentImageWithAI()"].underline'),action('addNfc','כפתור NFC','startNFCScan()'),
    action('addVerify','חיפוש חנויות בטופס','autoFillStoresWithAI()'),text('addSave','כפתור שמירה','button[type="submit"]'),close('addClose','addModal')
];
const sections = {
    walletHeader:['כותרת הארנק וניווט',[
        text('installLabel','כפתור התקנה','#installBtn'),attr('aiTooltip','תווית הגדרות AI','button[onclick="openAiSettingsModal()"]','title'),
        attr('trashTooltip','תווית סל מחזור','button[onclick="openTrashModal()"]','title'),attr('backupTooltip','תווית תפריט גיבוי','button[onclick="toggleDataMenu(event)"]','title'),
        attr('themeTooltip','תווית מעבר בין ערכות','button[onclick="toggleTheme()"]','title'),attr('studioTooltip','תווית הסטודיו האישי','#studioButton','title'),
        attr('avatarTooltip','תווית תפריט חשבון','#userAvatar','title')
    ]],
    walletSearch:['חיפוש, מיון וגלילה',[
        attr('searchClear','תווית ניקוי חיפוש','#clearMainSearchBtn','title'),attr('sortLabel','תווית תפריט מיון','#sortSelect','aria-label','מיון הטבות'),
        attr('expiredTooltip','תווית סינון פגי תוקף','#toggleHideExpiredBtn','title'),
        ...optionFields('sort','#sortSelect',[['smart','ברירת המחדל'],['value_desc','שווי יורד'],['value_asc','שווי עולה'],['exp_asc','תוקף קרוב'],['exp_desc','תוקף רחוק'],['stores_desc','מספר חנויות'],['name_asc','שם עולה'],['name_desc','שם יורד'],['newest','חדשים קודם'],['oldest','ישנים קודם'],['category','מיון לפי קטגוריה']]),
        attr('scrollTop','גלילה למעלה','#scroll-top-btn','title'),attr('scrollBottom','גלילה למטה','#scroll-bottom-btn','title'),
        dynamic('searchAi','חיפוש חכם · בדיקה ב-AI','[data-qpon-text="searchAi"]','בדוק גם ב-AI ↗'),
        dynamic('showAll','אין תוצאות בסינון · הצג הכול','[data-qpon-text="showAll"]','הצג את כל ההטבות')
    ]],
    selectionBar:['בחירה מרובה וביטול פעולה',[
        action('selectAll','בחר הכול','toggleSelectAll()'),action('selectAi','נתח ועדכן נבחרים','runBatchAiUpdate(true)'),action('selectDelete','מחק נבחרים','deleteSelectedCoupons()'),
        attr('selectExit','תווית יציאה מבחירה','button[onclick="exitSelectionMode()"]','aria-label','יציאה מבחירה מרובה'),
        text('undoLabel','כפתור ביטול פעולה','button[onclick="triggerUndo()"] span')
    ]],
    dataMenu:['תפריט גיבוי ושחזור',[
        ...[['backupJson','כותרת גיבוי JSON','downloadJsonBackup()'],['backupText','כותרת ייצוא TXT','downloadTxtBackup()'],['backupImport','כותרת ייבוא','triggerUpload()'],['backupRescue','כותרת שחזור חירום','restoreFromLocalRescueBackup()']].map(([key,label,fn])=>text(key,label,`button[onclick="${fn}"] span:first-child`)),
        text('rescueButton','כפתור שחזור חירום מהדף','#localRescueBanner button')
    ]],
    userMenuDropdown:['תפריט חשבון',[
        text('roleRetryLabel','תווית בדיקה חוזרת','#roleRetry'),action('accountSwitch','כפתור החלפת חשבון','handleSwitchAccount()'),action('accountLogout','כפתור יציאה','handleLogout()')
    ]],
    authOverlay:['מסך כניסה',[
        attr('loginLogoAlt','טקסט חלופי ללוגו','#authLogoImg','alt')
    ]],
    approvalOverlay:['המתנה לאישור וחסימה',[
        text('approvalRetryLabel','כפתור ניסיון נוסף','#approvalRetry'),action('approvalSwitch','כפתור החלפת חשבון','handleSwitchAccount()'),action('approvalLogout','כפתור יציאה','handleLogout()')
    ]],
    voucherCard:['כרטיס הטבה ותפריט הכרטיס',[
        dynamic('cardEdit','כפתור עריכה','[data-qpon-text="cardEdit"]','ערוך'),dynamic('cardNoExpiry','תווית כשאין תאריך תוקף','[data-qpon-text="cardNoExpiry"]','ללא תוקף'),
        dynamic('cardRedeem','תווית מימוש חלקי','[data-qpon-text="cardRedeem"]','מימוש חלקי / יתרה'),dynamic('cardDelete','כפתור מחיקה','[data-qpon-text="cardDelete"]','מחק')
    ]],
    addModal:['הוספה ועריכת הטבה',addEdit],
    storesModal:['רשימת חנויות',[
        hint('storesSearch','שדה חיפוש','#modalSearch'),hint('storesAdd','שדה חנות חדשה','#newStoreInput'),text('storesVerify','כפתור בדיקת חנויות','#verifySingleStoreBtn',160),
        ['storesCount','תווית מספר רשתות ({count} = המספר)','#storeModalSubtitle','count',100,'תקף ב-{count} רשתות:'],
        attr('storesEdit','תווית מצב עריכה','button[onclick="toggleStoreEditMode()"]','aria-label','ערוך רשימת חנויות'),attr('storesAddAction','תווית הוספת חנות','button[onclick="addNewStore()"]','aria-label','הוסף חנות'),close('storesClose','storesModal')
    ]],
    paymentModal:['איפה להשתמש?',[
        text('paymentTitle','כותרת','h3'),text('paymentDesc','הסבר','h3 + p',150),hint('paymentSearch','שדה חיפוש','#checkStoreInput'),text('paymentAI','כפתור בדיקה','#btnAskAiStore'),
        attr('paymentClear','תווית ניקוי שדה','#clearCheckStoreBtn','aria-label','נקה שדה חיפוש'),close('paymentClose','paymentModal'),
        dynamic('paymentEmpty','מצב לפני חיפוש','[data-qpon-text="paymentEmpty"]','הקלד שם חנות כדי לראות מיד אילו תווים מתאימים'),
        dynamic('paymentMore','כפתור בדיקה נוספת','[data-qpon-text="paymentMore"]','✨ רוצה שה-AI יבדוק בחיפוש חי אם יש עוד תווים מהארנק שמתקבלים כאן?'),
        dynamic('paymentLookup','כפתור בדיקה כשאין התאמות','[data-qpon-text="paymentLookup"]','בדוק בחיפוש חי עם AI מול כל הארנק')
    ]],
    aiSettingsModal:['הגדרות AI',[
        text('aiTitle','כותרת','h3'),text('aiProvider','תווית בחירת ספק','label[for="aiProviderSelect"]'),action('aiTest','כפתור בדיקת חיבור','testAiConnection()'),action('aiSave','כפתור שמירה במכשיר','saveAiConfig()'),
        ...optionFields('provider','#aiProviderSelect',[['auto','אופן בחירה אוטומטי'],['gemini','Google Gemini'],['groq','Groq'],['openrouter','OpenRouter'],['free','ללא מפתח']]),
        ...[['Gemini','aistudio.google.com'],['Groq','console.groq.com'],['OpenRouter','openrouter.ai']].map(([k,host])=>text(`aiKeyLink${k}`,`כיתוב קישור ${k}`,`a[href*="${host}"]`)),close('aiClose','aiSettingsModal')
    ]],
    batchAiModal:['סריקת AI מרובה',[
        text('batchTitle','כותרת','h3'),action('batchStop','כפתור עצירת סריקה','cancelBatchAi()')
    ]],
    trashModal:['סל מחזור',[
        text('trashTitle','כותרת','h3'),text('trashDesc','הסבר','h3 + p',160),action('trashEmptyAction','כפתור ריקון סל מחזור','emptyTrash()'),close('trashClose','trashModal'),
        dynamic('trashRestore','כפתור שחזור הטבה','[data-qpon-text="trashRestore"]','שחזר'),dynamic('trashEmpty','הודעה כשהסל ריק','[data-qpon-text="trashEmpty"]','סל המחזור ריק')
    ]],
    adminUsersModal:['ניהול גישה',[
        text('adminTitle','כותרת','h3'),text('adminRefresh','כפתור רענון','#adminUsersRefresh'),text('adminMore','כפתור תוצאות נוספות','#adminUsersMore'),close('adminClose','adminUsersModal')
    ]],
    studioModal:['סטודיו אישי',[
        text('studioTitle','כותרת','#studioHeading'),hint('studioNewCategory','שדה קטגוריה חדשה','#studioNewCatLabel'),
        hint('studioNewEmoji','דוגמה לאימוג׳י','#studioNewCatEmoji'),hint('studioLogoHint','דוגמה לקישור לוגו','#studioText_logoUrl'),
        action('studioAddCategory','כפתור הוספת קטגוריה','studioAddCategory()'),action('studioRetry','כפתור שמירה מחדש','retryStudioSave()'),action('studioReset','כפתור איפוס','resetSiteConfig()'),
        text('studioDone','כפתור סגירה תחתון',`button[onclick="closeModal('studioModal')"]:last-child`),attr('studioCloseLabel','תווית כפתור סגירה עליון','#studioClose','aria-label'),
        ...[['texts','טקסטים'],['cats','קטגוריות'],['theme','צבעים'],['layout','פריסה']].map(([key,label])=>text(`studioTab_${key}`,`לשונית ${label}`,`.studio-tab[onclick*="'${key}'"]`)),
        ...[['appName','שם הארנק'],['searchPlaceholder','חיפוש'],['tipLine','טיפ'],['balanceLabel','יתרה'],['footerRights','זכויות'],['useButton','חיפוש לפי חנות'],['batchButton','עדכון מרוכז'],['legalButton','תנאי שימוש'],['legalTitle','כותרת התנאים'],['legalBody','תוכן התנאים']].map(([key,label])=>text(`studioField_${key}`,`תווית שדה · ${label}`,`label[for="studioText_${key}"]`,110)),
        ...[['singleColumn','טור יחיד'],['compactCards','צפיפות'],['showAi','פעולות AI'],['showBalance','יתרה'],['showTip','טיפ'],['showScrollDock','גלילה'],['showNfc','NFC']].map(([key,label])=>text(`studioLayout_${key}`,`תווית אפשרות · ${label}`,`label:has(#studioLay_${key}) > span`))
    ]],
    imageLightboxModal:['תצוגת תמונה',[
        action('imageClose','כפתור סגירה',"closeModal('imageLightboxModal')"),attr('imageAlt','טקסט חלופי לתמונת ההטבה','#lightboxImg','alt')
    ]],
    legalModal:['תנאי שימוש',[
        action('legalAccept','כפתור אישור','acceptLegalNotice()'),close('legalClose','legalModal')
    ]]
};
// Only this fixed key list may affect the DOM. Values never enter markup, selectors, href, inline styles or handlers.
const modalIds = ['addModal','storesModal','paymentModal','aiSettingsModal','batchAiModal','trashModal','adminUsersModal','studioModal','imageLightboxModal','legalModal'];
const styleIds = [...modalIds,'authOverlay','approvalOverlay','dataMenu','userMenuDropdown','voucherCard'];
const tones = {default:'ברירת מחדל',ocean:'כחול',violet:'סגול',jade:'ירוק',amber:'ענבר'};
const corners = {default:'ברירת מחדל',soft:'מעוגל',square:'פינות עדינות'};
const clean = (value,max) => typeof value === 'string' ? value.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g,' ').trim().slice(0,max) : '';
const bare = value => value && typeof value === 'object' && !Array.isArray(value);
const panels = Object.keys(sections);
export function createModalCopy({canAdmin,openEditor}) {
    const fields=new Map(), styleTargets=new Map(), launchers=[];
    const option = (value,label) => new Option(label,value);
    let deployed={}, draft={}, deployedStyles={}, draftStyles={}, previewOn=false, fileReady=false, editorRefresh=null;
    for (const [id,[label,definitions]] of Object.entries(sections)) {
        const root=document.getElementById(id);
        const wrapper=modalIds.includes(id) ? root?.children[1] : root || document;
        if (!wrapper) continue;
        if (styleIds.includes(id) && id!=='voucherCard') styleTargets.set(id,(['authOverlay','approvalOverlay'].includes(id) ? wrapper.firstElementChild : wrapper) || wrapper);
        if (modalIds.includes(id)) {
            wrapper.dataset.qponCopyPanel=id;
            const row=document.createElement('div'); row.className='qpon-context-row'; row.hidden=true;
            const launcher=document.createElement('button'); launcher.type='button'; launcher.className='qpon-control qpon-orange qpon-context-launch';
            launcher.textContent='✎ עריכה חיה'; launcher.setAttribute('aria-label',`עריכה חיה: ${label}`); launcher.setAttribute('aria-haspopup','dialog');
            launcher.onclick=()=>{if(canAdmin())openEditor(id);};
            row.append(launcher); wrapper.prepend(row); launchers.push(row);
        }
        for (const [key,name,sel,kind,max,fallback] of definitions) {
            if (kind==='dynamic') {fields.set(key,{id,name,kind,max,original:fallback,sel});continue;}
            const node=wrapper.querySelector(sel) || (id==='dataMenu' || id==='selectionBar' ? document.querySelector(sel) : null);
            if (!node) continue;
            const rawNode=kind==='text' ? [...node.childNodes].find(n=>n.nodeType===Node.TEXT_NODE && n.textContent.trim()) : null;
            if (kind==='text' && !rawNode) continue;
            const original=fallback ?? (rawNode?.textContent.trim() ?? node.getAttribute(kind));
            if (original===null) continue;
            fields.set(key,{id,name,kind,max,original,node,rawNode,baseline:rawNode?.textContent});
        }
    }
    const cardRoot=document.getElementById('couponsContainer');
    if (cardRoot) styleTargets.set('voucherCard',cardRoot);
    const normalize = input => {
        const result={};
        for (const [key,field] of fields) {
            const value=clean(Object.hasOwn(input,key)?input[key]:undefined,field.max);
            if(value && value!==field.original && (field.kind!=='count' || value.includes('{count}'))) result[key]=value;
        }
        return result;
    };
    const normalizeStyles = input => {
        const result={};
        if(!bare(input)) return result;
        for (const key of styleIds) {
            const entry=Object.hasOwn(input,key) ? input[key] : null;
            if(!bare(entry)) continue;
            const style={};
            if(typeof entry.tone==='string' && entry.tone!=='default' && Object.hasOwn(tones,entry.tone)) style.tone=entry.tone;
            if(typeof entry.corner==='string' && entry.corner!=='default' && Object.hasOwn(corners,entry.corner)) style.corner=entry.corner;
            if(Object.keys(style).length) result[key]=style;
        }
        return result;
    };
    function applyAppearance(node, style) {
        for(const key of ['tone','corner']) {
            const attr=`data-qpon-${key}`;
            if(style?.[key] && style[key]!=='default') node.setAttribute(attr,style[key]); else node.removeAttribute(attr);
        }
    }
    let previewCopy={}, previewStyles={};
    const selectedCopy=()=>previewOn && canAdmin() ? previewCopy : deployed;
    const selectedStyles=()=>previewOn && canAdmin() ? previewStyles : deployedStyles;
    function apply(id, subtree=document) {
        const config=selectedCopy();
        for (const [key,f] of fields) {
            if ((id && id!==f.id) || (subtree!==document && f.kind!=='dynamic')) continue;
            const value=config[key] || f.original;
            if (f.kind==='dynamic') {
                for (const node of subtree.querySelectorAll(f.sel)) if(node.textContent!==value) node.textContent=value;
            } else if (f.kind==='text') {
                const next=config[key] ? (f.node.children.length ? ` ${value} ` : value) : f.baseline;
                if(f.rawNode.textContent!==next) f.rawNode.textContent=next;
            } else if (['placeholder','title','alt','aria-label'].includes(f.kind)) {
                f.node.setAttribute(f.kind,value);
                if(f.kind==='title' && (f.node.matches('button') || f.node.hasAttribute('aria-label'))) f.node.setAttribute('aria-label',value);
            } else if (f.kind==='count' && f.node.dataset.qponCount!==undefined) f.node.textContent=value.replaceAll('{count}',f.node.dataset.qponCount);
            else if (f.kind==='add'||f.kind==='edit') {
                if(f.kind===(f.node.dataset.qponAddMode||'add')) f.node.textContent=value;
            }
        }
        const appearance=selectedStyles();
        if(subtree===document) for (const [key,node] of styleTargets) if(!id || id===key) applyAppearance(node,appearance[key]);
    }
    function refreshAccess() { for(const row of launchers) row.hidden=!canAdmin(); }
    function resetDraft() {draft={...deployed};draftStyles=structuredClone(deployedStyles);}
    function leave() { previewOn=false;resetDraft();editorRefresh=null;apply();refreshAccess(); }
    fetch(new URL('./dialog-copy.json',import.meta.url),{cache:'no-cache',redirect:'error'})
        .then(async res=>{
            if(!res.ok) throw Error('not available');
            const raw=await res.text();
            if(new TextEncoder().encode(raw).length>128000) throw Error('too large');
            const parsed=JSON.parse(raw);
            if(parsed?.version!==1 || !bare(parsed.copy) || (parsed.appearance!==undefined && !bare(parsed.appearance))) throw Error('invalid schema');
            deployed=normalize(parsed.copy); deployedStyles=normalizeStyles(parsed.appearance); resetDraft();fileReady=true;apply();
        }).catch(()=>{}).finally(()=>editorRefresh?.());
    function render(id, panel, preview, {previewHere, switchToDesign, sectionChanged}) {
        const active=panels.includes(id)?id:'addModal';
        const card=document.createElement('div');card.className='qpon-copy-preview';
        const disclaimer=document.createElement('p');disclaimer.className='qpon-copy-hint';disclaimer.textContent='הדגמת רכיבי ממשק בלבד · בלי פרטי ארנק או חשבון';
        preview.replaceChildren(disclaimer,card);
        const screen=document.createElement('select');screen.className='qpon-edit-select';screen.setAttribute('aria-label','מסך לעריכה');
        for(const [label,ids] of [['חלונות',modalIds],['מסכים ותפריטים',panels.filter(key=>!modalIds.includes(key))]]) {
            const group=document.createElement('optgroup');group.label=label;
            for(const key of ids) group.append(option(key,sections[key][0]));screen.append(group);
        }
        screen.value=active;
        screen.onchange=()=>{sectionChanged(screen.value);render(screen.value,panel,preview,{previewHere,switchToDesign,sectionChanged});};
        const title=document.createElement('h3');title.textContent='טקסטים ומראה';
        const wrap=(caption,input)=>{const label=document.createElement('label');label.className='qpon-field';label.append(caption,input);return label;};
        panel.replaceChildren(title,wrap('בחר מסך או חלון',screen));
        const action=(label,fn,accent=false)=>{const b=document.createElement('button');b.type='button';b.className=`qpon-control${accent?' qpon-orange':''}`;b.textContent=label;b.onclick=()=>{if(canAdmin())fn();};return b;};
        const links={legalModal:['כותרת ותוכן תנאי השימוש','legal','texts.legalTitle'],authOverlay:['שם, לוגו וטקסט כניסה','login','texts.authSubtitle'],approvalOverlay:['כותרות המתנה וחסימה','approval','texts.approvalPending'],walletHeader:['שם, לוגו וצבעי האתר','wallet','texts.appName'],walletSearch:['טקסט שדה החיפוש','wallet','texts.searchPlaceholder']};
        if(links[active]) {const [label,tab,key]=links[active];panel.append(action(`${label} · עיצוב האתר`,()=>switchToDesign(tab,key)));}
        const entries=[...fields].filter(([,f])=>f.id===active);
        const heading=document.createElement('h3');heading.textContent=sections[active][0];card.append(heading);
        const grid=document.createElement('div');grid.className='qpon-copy-grid';card.append(grid);
        const controls=document.createElement('select');controls.className='qpon-edit-select';controls.setAttribute('aria-label','טקסט לעריכה');
        for (const [key,f] of entries) controls.append(option(key,f.name));
        const input=document.createElement('input');input.className='qpon-edit-input';input.dir='auto';
        const editHelp=document.createElement('small');editHelp.setAttribute('aria-live','polite');
        const sampleLabel=document.createElement('span');sampleLabel.className='qpon-copy-selected';sampleLabel.setAttribute('aria-hidden','true');card.append(sampleLabel);
        const mobileSample=document.createElement('p');mobileSample.className='qpon-copy-mobile-sample';mobileSample.setAttribute('aria-hidden','true');
        const dots=new Map(), baselineControls=[controls,input];
        for(const [key,f] of entries){
            const demo=action('',()=>{controls.value=key;select();input.focus();});
            demo.className='qpon-target';demo.dataset.copyField=key;demo.title=f.name;dots.set(key,demo);grid.append(demo);baselineControls.push(demo);
        }
        const valueFor=(key,f)=>draft[key]??f.original;
        const draw=()=>{
            for(const [key,f] of entries){const demo=dots.get(key);demo.textContent=(clean(valueFor(key,f),f.max)||f.original).replaceAll('{count}','4');demo.setAttribute('aria-pressed',String(key===controls.value));}
            sampleLabel.textContent=fields.get(controls.value)?.name || '';
            const f=fields.get(controls.value);
            mobileSample.textContent=f ? (clean(valueFor(controls.value,f),f.max)||f.original).replaceAll('{count}','4') : sections[active][0];
            applyAppearance(card,draftStyles[active]);applyAppearance(mobileSample,draftStyles[active]);
        };
        const select=()=>{const f=fields.get(controls.value);if(!f)return;input.maxLength=f.max;input.value=valueFor(controls.value,f);editHelp.textContent=f.kind==='count'?'שמור את {count} במקום שבו יופיע מספר החנויות.':'ריק = ברירת המחדל של האתר.';draw();};
        controls.onchange=select;
        input.oninput=()=>{if(canAdmin() && fileReady){draft[controls.value]=input.value;draw();}};
        const revert=action('אפס את הטקסט הזה',()=>{delete draft[controls.value];select();});baselineControls.push(revert);
        panel.append(wrap('בחר רכיב',controls),wrap('הטקסט שיוצג',input),editHelp,revert);
        if(styleIds.includes(active)) {
            const pickStyle=(caption,key,values)=>{
                const control=document.createElement('select');control.className='qpon-edit-select';
                for(const [k,label] of Object.entries(values)) control.append(option(k,label));
                control.value=draftStyles[active]?.[key] || 'default';
                control.onchange=()=>{if(canAdmin() && fileReady){(draftStyles[active]??={})[key]=control.value;draw();}};
                baselineControls.push(control);panel.append(wrap(caption,control));
                return control;
            };
            const tone=pickStyle('גוון מסגרת','tone',tones),corner=pickStyle('פינות','corner',corners);
            const prevRefresh=()=>{tone.value=draftStyles[active]?.tone || 'default';corner.value=draftStyles[active]?.corner || 'default';};
            baselineControls.sync=prevRefresh;
        }
        const hint=document.createElement('p');hint.className='qpon-copy-hint';hint.setAttribute('role','status');
        const invalid=()=>entries.some(([key,f])=>f.kind==='count' && draft[key]?.trim() && !draft[key].includes('{count}')) || (draft.storesCount?.trim() && !draft.storesCount.includes('{count}'));
        const here=action('הצג בכרטיסייה זו',()=>{if(invalid()){hint.textContent='בתווית מספר החנויות חייב להופיע {count}.';return;} previewCopy=normalize(draft);previewStyles=normalizeStyles(draftStyles);previewOn=true;apply();previewHere();},true);
        const undo=action('בטל תצוגה בכרטיסייה',()=>{previewOn=false;apply();undo.hidden=true;});undo.hidden=!previewOn;
        const download=action('הורד dialog-copy.json לפרסום',()=>{
            if(!fileReady)return;
            if(invalid()){hint.textContent='בתווית מספר החנויות חייב להופיע {count}.';return;}
            if(!confirm('הקובץ מיועד לפרסום ב-GitHub Pages. ודא שאין בו קודים, כתובות דוא״ל או פרטים אישיים. להוריד?'))return;
            const data=new Blob([JSON.stringify({version:1,copy:normalize(draft),appearance:normalizeStyles(draftStyles)},null,2)+'\n'],{type:'application/json'});
            const href=URL.createObjectURL(data);const a=document.createElement('a');a.download='dialog-copy.json';a.href=href;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),5000);
        });
        const resetAll=action('בטל טיוטה וחזור לגרסת האתר',()=>{if(confirm('לוותר על כל הטיוטות בלשונית הזו ולחזור לגרסה שנטענה מהאתר?')){leave();render(active,panel,preview,{previewHere,switchToDesign,sectionChanged});}});
        baselineControls.push(here,download,resetAll);
        const availability=()=>{
            hint.textContent=fileReady?'״הצג״ חל רק כאן. לפרסום לכל המשתמשים, הורד את הקובץ והחלף אותו ב־GitHub Pages. כפתור ״פרסם עיצוב״ אינו מפרסם אותו.':'הקובץ מהאתר לא זמין או עדיין נטען. אם ההודעה נשארת, פתח את האתר מחדש עם אינטרנט כדי שלא לדרוס עריכות קיימות.';
            for(const control of baselineControls) control.disabled=!fileReady;
            baselineControls.sync?.();select();
        };
        editorRefresh=()=>{if(download.isConnected)availability();};
        panel.append(mobileSample,hint,here,undo,download,resetAll);availability();
    }
    return {apply,refreshAccess,leave,render,clearRender:()=>{editorRefresh=null;}};
}
