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
    text('addScanAgain','כפתור סריקה חוזרת','#aiScanBanner button'),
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
        ...[['backupJson','downloadJsonBackup()'],['backupText','downloadTxtBackup()'],['backupImport','triggerUpload()'],['backupRescue','restoreFromLocalRescueBackup()']].map(([key,fn])=>text(`${key}Desc`,'תיאור הפעולה',`button[onclick="${fn}"] span:nth-child(2)`,150)),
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
        text('aiTitle','כותרת','h3'),...['Gemini','Groq','OpenRouter'].map((name)=>text(`aiKeyLabel${name}`,`תווית ${name}`,`label:has(+a[href*='${{Gemini:'aistudio.google.com',Groq:'console.groq.com',OpenRouter:'openrouter.ai'}[name]}'])`)),text('aiProvider','תווית בחירת ספק','label[for="aiProviderSelect"]'),action('aiTest','כפתור בדיקת חיבור','testAiConnection()'),action('aiSave','כפתור שמירה במכשיר','saveAiConfig()'),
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
export function createModalCopy({canAdmin,canEdit,canEditLegal,session,focusReturn}) {
    const fields=new Map(), styleTargets=new Map(), contexts=new Map(), objects=new Map(), staticObjects=new WeakMap();
    const option = (value,label) => new Option(label,value);
    const interactive='button,a[href],input,textarea,select,[onclick],summary';
    const objectSelector=`${interactive},label,h1,h2,h3,h4,h5,h6,p,img,progress,output,span,[data-qpon-text],:has(>#batchAiBar),#imagePreview`;
    const groups={
        storesModal:['aiStoreAdviceBox','storeListContent'],paymentModal:['interceptionResult','interceptionMetaHint'],
        trashModal:['trashListContent'],adminUsersModal:['adminUsersList'],studioModal:['studioCatList'],legalModal:['legalBody']
    };
    const groupKinds={button:'פעולה ברשימה',a:'קישור ברשימה',input:'שדה ברשימה',textarea:'שדה ברשימה',select:'תפריט בחירה ברשימה',label:'תווית ברשימה',img:'תמונה ברשימה',p:'טקסט ברשימה',span:'טקסט ברשימה',h3:'כותרת ברשימה',h4:'כותרת ברשימה',div:'רכיב ברשימה'};
    let deployed={}, draft={}, deployedStyles={}, draftStyles={}, previewOn=false, fileReady=false, editorRefresh=null;
    let direct=null, savedUid=null, savedCopy={}, savedStyles={}, savedSource=null, sourceText=null;
    const groupFor=(id,node)=>groups[id]?.find(name=>document.getElementById(name)?.contains(node));
    function candidates(wrapper) {
        return [...wrapper.querySelectorAll(objectSelector)].filter(node=>{
            if(!(node instanceof HTMLElement)||node.matches('input[type=hidden],input[type=file]')||node.closest('.qpon-object-tools,[aria-hidden="true"]'))return false;
            const parentAction=node.parentElement?.closest(interactive);
            if(parentAction && wrapper.contains(parentAction))return false;
            if(node.matches('span'))return !node.parentElement?.closest('p,h1,h2,h3,h4,h5,h6,label,span') && !!node.textContent.trim();
            return true;
        });
    }
    const kindLabel=node=>({button:'כפתור',a:'קישור',input:'שדה בטופס',textarea:'שדה טקסט',select:'תפריט בחירה',label:'תווית שדה',img:'תמונה',p:'פסקה',span:'טקסט',progress:'מד התקדמות',output:'חיווי',h1:'כותרת',h2:'כותרת',h3:'כותרת',h4:'כותרת'})[node.localName]||'רכיב בחלון';
    function objectKey(id,node) {
        const stat=staticObjects.get(node);
        if(stat)return stat;
        const group=groupFor(id,node);
        const key=group && `object.${id}.${group}.${node.localName}`;
        return objects.has(key)?key:null;
    }
    for (const [id,[label,definitions]] of Object.entries(sections)) {
        const root=document.getElementById(id);
        const wrapper=modalIds.includes(id) ? root?.children[1] : root || document;
        if (!wrapper) continue;
        if (styleIds.includes(id) && id!=='voucherCard') styleTargets.set(id,(['authOverlay','approvalOverlay'].includes(id) ? wrapper.firstElementChild : wrapper) || wrapper);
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
        // Do not add editing to the auth or approval gates. The site-wide editor is unchanged.
        if (!modalIds.includes(id) && !['dataMenu','userMenuDropdown'].includes(id))continue;
        for(const name of groups[id]||[]) for(const [tag,caption] of Object.entries(groupKinds))
            objects.set(`object.${id}.${name}.${tag}`,{id,label:caption,group:true});
        const used=new Map();
        for(const node of candidates(wrapper)) {
            if(groupFor(id,node) && !node.matches('[data-qpon-text]'))continue;
            const bound=[...fields].find(([,f])=>f.id===id && (f.node===node || (f.node && node.matches(interactive) && node.contains(f.node)) || (f.kind==='dynamic' && node.matches(f.sel))));
            const path=[];
            for(let el=node;el!==wrapper;el=el.parentElement)path.unshift([...el.parentElement.children].indexOf(el));
            const safeName=node.id || (node.matches('label[for]') ? `label-${node.htmlFor}` : bound?.[0]) || `${node.localName}-${path.join('-')}`;
            const n=used.get(safeName)||0;used.set(safeName,n+1);
            const key=`object.${id}.${safeName}${n?`-${n}`:''}`;
            staticObjects.set(node,key);
            objects.set(key,{id,node,label:bound?.[1].name||kindLabel(node)});
            // These nodes are authored UI labels. Do not expose form values, status messages or row data as editable copy.
            if(!bound && node.matches('button,a[href],label,h1,h2,h3,h4,h5,h6,p') && !node.id && !node.closest('#legalBody') && !node.matches('[role=status]')) {
                const rawNode=[...node.childNodes].find(n=>n.nodeType===Node.TEXT_NODE && n.textContent.trim());
                if(rawNode && (node.children.length===0 || [...node.children].every(child=>child.matches('i,svg,input')))) {
                    const baseline=rawNode.textContent;
                    fields.set(`${key}.copy`,{id,name:kindLabel(node),kind:'text',max:node.matches('p')?210:100,original:baseline.trim(),node,rawNode,baseline});
                }
            }
        }
        wrapper.dataset.qponCopyPanel=id;
        const region=document.createElement('div');region.className='qpon-object-tools';
        const launcher=directButton('✎ עריכה לפי רכיב',()=>startDirect(id),'qpon-control qpon-orange qpon-object-launch');
        launcher.hidden=true;launcher.setAttribute('aria-label',`עריכה לפי רכיב: ${label}`);launcher.setAttribute('aria-expanded','false');launcher.setAttribute('aria-controls',`qpon-direct-${id}`);
        region.append(launcher);
        if(id==='addModal') {
            wrapper.querySelector('#modalTitle').after(region);
        } else if(modalIds.includes(id)) {
            let anchor=wrapper.querySelector('h3,h2') || (id==='imageLightboxModal'?wrapper.querySelector('button'):null);
            while(anchor && anchor.parentElement!==wrapper)anchor=anchor.parentElement;
            if(anchor)anchor.after(region);else wrapper.prepend(region);
        } else wrapper.prepend(region);
        contexts.set(id,{root,wrapper,region,launcher, label});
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
    const normalizeStyles = (input,keepDefault=false) => {
        const result={};
        if(!bare(input)) return result;
        for (const key of [...styleIds,...objects.keys()]) {
            const entry=Object.hasOwn(input,key) ? input[key] : null;
            if(!bare(entry)) continue;
            const style={};
            if(typeof entry.tone==='string' && (keepDefault || entry.tone!=='default') && Object.hasOwn(tones,entry.tone)) style.tone=entry.tone;
            if(typeof entry.corner==='string' && (keepDefault || entry.corner!=='default') && Object.hasOwn(corners,entry.corner)) style.corner=entry.corner;
            if(Object.keys(style).length) result[key]=style;
        }
        return result;
    };
    function applyAppearance(node, style) {
        for(const key of ['tone','corner']) {
            const attr=`data-qpon-${key}`;
            if(style?.[key] && style[key]!=='default') {if(node.getAttribute(attr)!==style[key])node.setAttribute(attr,style[key]);} else if(node.hasAttribute(attr))node.removeAttribute(attr);
        }
    }
    let previewCopy={}, previewStyles={};
    const mergeStyles=(base,overrides)=>Object.fromEntries([...new Set([...Object.keys(base),...Object.keys(overrides)])].map(key=>[key,{...base[key],...overrides[key]}]));
    const currentUid=()=>canEdit()?session():null;
    const canEditContext=id=>!!currentUid() && (id!=='adminUsersModal' || canAdmin()) && (id!=='legalModal' || canEditLegal());
    // Local overrides follow the approved wallet. Admin privileges never come from local state.
    const localRecord=()=>direct && canEditContext(direct.id) && direct.uid===currentUid() ? direct : {copy:savedCopy,styles:savedStyles};
    const selectedCopy=()=>!currentUid() ? (previewOn && canAdmin()?previewCopy:deployed) : {...(previewOn && canAdmin() && !direct ? previewCopy : deployed),...localRecord().copy};
    const selectedStyles=()=>!currentUid() ? (previewOn && canAdmin()?previewStyles:deployedStyles) : mergeStyles(previewOn && canAdmin() && !direct ? previewStyles : deployedStyles,localRecord().styles);
    function apply(id, subtree=document) {
        const config=selectedCopy();
        for (const [key,f] of fields) {
            if ((id && id!==f.id) || (subtree!==document && f.kind!=='dynamic')) continue;
            const value=(f.id==='legalModal' && !canEditLegal() ? deployed[key] : config[key]) || f.original;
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
        if(subtree===document) for (const [key,node] of styleTargets) if(!id || id===key) applyAppearance(node,key==='legalModal' && !canEditLegal() ? deployedStyles[key] : appearance[key]);
        for(const [key,obj] of objects) {
            if(id && obj.id!==id)continue;
            if(obj.node && subtree===document && obj.node.isConnected)applyAppearance(obj.node,obj.id==='legalModal' && !canEditLegal() ? deployedStyles[key] : appearance[key]);
        }
        for(const [context,ctx] of contexts) {
            if(id && context!==id)continue;
            for(const name of groups[context]||[]) {
                const container=document.getElementById(name);
                if(!container)continue;
                for(const node of candidates(container)) if(!staticObjects.has(node))applyAppearance(node,(context==='legalModal' && !canEditLegal() ? deployedStyles : appearance)[objectKey(context,node)]);
            }
        }
    }
    const privateKey=uid=>`qpon.presentation.objects.v1:${uid}`;
    const previousKey=uid=>`qpon.presentation.add.v1:${uid}`;
    function normalizeLocal(value) {
        if(!bare(value)) return {};
        return Object.fromEntries([...fields].flatMap(([key,f])=>{
            const text=clean(Object.hasOwn(value,key)?value[key]:undefined,f.max);
            return text && text!==(deployed[key] ?? f.original) && (f.kind!=='count' || text.includes('{count}')) ? [[key,text]] : [];
        }));
    }
    const readLocal=uid=>localStorage.getItem(privateKey(uid)) ?? localStorage.getItem(previousKey(uid));
    function readSaved(force=false) {
        const uid=currentUid();
        if(uid===savedUid && !force) return;
        savedUid=uid;savedCopy={};savedStyles={};savedSource=null;
        if(!uid)return;
        try {
            const source=savedSource=readLocal(uid);
            if(!source || source.length>128000)return;
            const record=JSON.parse(source);
            savedCopy=normalizeLocal(record.copy);
            savedStyles=normalizeStyles(record.appearance,true);
        } catch (_) {}
    }
    function refreshAccess() {
        const uid=currentUid();
        readSaved();
        if(direct && (uid!==direct.uid || !canEditContext(direct.id)))cancelDirect(false);
        for(const [id,ctx] of contexts) ctx.launcher.hidden=!canEditContext(id) || direct?.id===id;
        direct?.refreshPublish();
        apply();
    }
    function resetDraft() {draft={...deployed};draftStyles=structuredClone(deployedStyles);}
    function leaveAdmin() { previewOn=false;resetDraft();editorRefresh=null;refreshAccess(); }
    function directButton(label,fn,className='qpon-control') {
        const button=document.createElement('button');button.type='button';button.className=className;button.textContent=label;button.addEventListener('click',fn);return button;
    }
    function fieldsFor(current,node) {
        return [...fields].filter(([,f])=>{
            if(f.id!==current.id) return false;
            if(f.kind==='add'||f.kind==='edit') return node===f.node && f.kind===(f.node.dataset.qponAddMode||'add');
            if(f.kind==='dynamic') return node.matches(f.sel) || (!!node.matches('button,a,[onclick]') && !!node.querySelector(f.sel));
            if(f.node?.tagName==='OPTION') return f.node.closest('select')===node;
            return f.node===node || (!!node.matches('button,a,[onclick],label') && node.contains(f.node));
        });
    }
    function markObjects(current) {
        if(direct!==current) return;
        if(!current.ctx.root.getClientRects().length || currentUid()!==current.uid){cancelDirect(false);return;}
        const visible=new Set(candidates(current.ctx.wrapper).filter(node=>{
            const css=getComputedStyle(node);
            return node.getClientRects().length && css.visibility==='visible' && !node.closest('[hidden],[aria-hidden="true"],.qpon-object-tools');
        }));
        for(const [node,old] of current.marked) if(!visible.has(node)) {unmark(node,old);current.marked.delete(node);}
        for(const node of visible) {
            if(current.marked.has(node))continue;
            const old=['tabindex','aria-label','role','aria-keyshortcuts'].map(a=>[a,node.getAttribute(a)]);
            current.marked.set(node,old);
            const key=objectKey(current.id,node);
            const [entry]=fieldsFor(current,node);
            const label=entry?.[1].name || objects.get(key)?.label || kindLabel(node);
            node.tabIndex=0;
            if(!node.matches('button,a[href]') && !node.querySelector('input,button,a,select,textarea'))node.setAttribute('role','button');
            node.setAttribute('aria-label',`עריכת רכיב: ${label}`);
            node.setAttribute('aria-keyshortcuts','Enter Space');
            node.classList.add('qpon-object-target');
        }
        if(current.selected && !visible.has(current.selected))current.clearSelection(false);
        const appearance=selectedStyles();
        for(const node of visible) applyAppearance(node,appearance[objectKey(current.id,node)]);
    }
    function unmark(node,attrs){
        node.classList.remove('qpon-object-target','qpon-object-selected');
        for(const [name,value] of attrs) {if(value===null)node.removeAttribute(name);else node.setAttribute(name,value);}
    }
    function cancelDirect(restoreFocus=false,id) {
        if(!direct || (id && id!==direct.id))return false;
        const current=direct;direct=null;
        current.observer.disconnect();cancelAnimationFrame(current.frame);
        for(const [node,attrs] of current.marked)unmark(node,attrs);
        current.ctx.wrapper.classList.remove('qpon-object-active');
        current.panel.remove();
        current.ctx.launcher.hidden=!canEditContext(current.id);current.ctx.launcher.setAttribute('aria-expanded','false');
        apply(current.id);
        if(restoreFocus) {
            const {backTo,ctx}=current;
            (backTo?.isConnected && backTo.getClientRects().length ? backTo : ctx.launcher).focus({preventScroll:true});
        }
        return current.id;
    }
    function startDirect(id) {
        const uid=currentUid(),ctx=contexts.get(id);
        if(!uid || !canEditContext(id) || !ctx || direct || !ctx.root.getClientRects().length)return;
        readSaved(true);
        const panel=document.createElement('section');panel.id=`qpon-direct-${id}`;panel.className='qpon-object-panel';panel.setAttribute('aria-label','עריכה ישירה בחלון');
        const bar=document.createElement('div');bar.className='qpon-objects-bar';
        const heading=document.createElement('strong');heading.textContent='עריכה לפי רכיב';
        const exit=directButton('ביטול',()=>cancelDirect(true));exit.setAttribute('aria-label','בטל עריכה בלי לשמור');
        const save=directButton('שמור וסיים',saveAll,'qpon-control qpon-orange');
        bar.append(heading,save,exit);
        const info=document.createElement('p');info.className='qpon-object-info';info.textContent='לחץ על רכיב במסגרת מקווקוות. השינויים נשמרים רק בחשבון הזה ובדפדפן הזה.';
        const inspector=document.createElement('div');inspector.className='qpon-object-inspector';inspector.hidden=true;
        const state=document.createElement('p');state.className='qpon-object-state';state.setAttribute('role','status');
        const options=document.createElement('details');options.className='qpon-object-more';
        const summary=document.createElement('summary');options.append(summary);
        const actions=document.createElement('div');actions.className='qpon-object-actions';
        const windowStyle=directButton('מסגרת החלון',()=>inspect(null));
        const reset=directButton('חזור למה שפורסם בחלון',resetWindow);
        const publish=directButton('ייצוא לפרסום באתר',exportAll);
        function refreshPublish() {
            const allowed=canAdmin();
            publish.hidden=!allowed;
            summary.textContent=allowed?'מסגרת החלון, איפוס וייצוא':'מסגרת החלון ואיפוס';
        }
        actions.append(windowStyle,reset,publish);options.append(actions);
        refreshPublish();
        panel.append(bar,info);
        if(id==='studioModal') {
            const tabs=document.createElement('select');tabs.className='qpon-edit-select';tabs.setAttribute('aria-label','תוכן מוצג בסטודיו');
            for(const [key,name] of [['texts','טקסטים'],['cats','קטגוריות'],['theme','צבעים ולוגו'],['layout','תצוגה']]) {
                tabs.append(option(key,name));
                if(!document.getElementById(`studioTab${key[0].toUpperCase()+key.slice(1)}`)?.classList.contains('hidden'))tabs.value=key;
            }
            tabs.addEventListener('change',()=>{
                if(!valid())return;
                current.clearSelection(false);
                window.switchStudioTab(tabs.value,ctx.wrapper.querySelector(`.studio-tab[onclick*="'${tabs.value}'"]`));
                queue();
            });
            panel.append(tabs);
        }
        panel.append(inspector,state,options);
        const backTo=focusReturn?.();
        const current={id,uid,ctx,panel,marked:new Map(),selected:null,backTo:ctx.wrapper.contains(backTo)?backTo:null,baseline:savedSource,copy:{...savedCopy},styles:structuredClone(savedStyles),observer:null,frame:0,inspect,clearSelection,refreshPublish};
        const valid=()=>direct===current && currentUid()===uid && canEditContext(id);
        const validPublish=()=>valid() && canAdmin();
        const say=message=>state.textContent=message;
        const queue=()=>{if(direct===current && !current.frame)current.frame=requestAnimationFrame(()=>{current.frame=0;markObjects(current);});};
        function clearSelection(restore=true) {
            const last=current.selected;
            last?.classList.remove('qpon-object-selected');current.selected=null;
            inspector.replaceChildren();inspector.hidden=true;info.hidden=false;
            if(restore)(last?.isConnected?last:save).focus({preventScroll:true});
        }
        function inspect(node) {
            if(!valid())return;
            clearSelection(false);options.open=false;overrideValidity.clear();say('');
            const key=node ? objectKey(id,node) : id;
            const entries=node ? fieldsFor(current,node) : [];
            const reason=node ? entries[0]?.[1].name || objects.get(key)?.label || kindLabel(node) : 'מסגרת החלון';
            current.selected=node;node?.classList.add('qpon-object-selected');
            const head=document.createElement('div');head.className='qpon-object-inspector-head';
            const title=document.createElement('strong');title.textContent=reason;title.tabIndex=-1;
            head.append(title,directButton('חזרה לרכיבים',()=>clearSelection()));inspector.append(head);
            const settings=document.createElement('div');settings.className='qpon-object-settings';
            for(const [copyKey,f] of entries) {
                const input=document.createElement('input');input.type='text';input.dir='auto';input.autocomplete='off';input.className='qpon-edit-input';input.maxLength=f.max;
                input.value=current.copy[copyKey] ?? deployed[copyKey] ?? f.original;
                input.placeholder=deployed[copyKey] ?? f.original;
                input.addEventListener('input',()=>{
                    if(!valid())return;
                    const value=clean(input.value,f.max);
                    if(f.kind==='count' && value && !value.includes('{count}')) {
                        input.setAttribute('aria-invalid','true');overrideValidity.add(copyKey);say('בתווית זו חייב להופיע {count}.');return;
                    }
                    input.removeAttribute('aria-invalid');overrideValidity.delete(copyKey);say('');
                    if(value && value!==(deployed[copyKey] ?? f.original))current.copy[copyKey]=value;else delete current.copy[copyKey];
                    apply(id);queue();
                });
                const caption=f.kind==='placeholder'?'טקסט מנחה (לא הערך בשדה)':f.kind==='count'?'תווית הכוללת {count}':f.kind==='aria-label'||f.kind==='alt'?'תווית נגישות':entries.length===1?'הטקסט שיוצג':f.name;
                settings.append(field(caption,input));
            }
            if(key) {
                const visual=document.createElement('div');visual.className='qpon-object-visual';
                for(const [part,label,choices] of [['tone','גוון המסגרת',tones],['corner','פינות המסגרת',corners]]) {
                    const select=document.createElement('select');select.className='qpon-edit-select';
                    select.append(option('@published','כמו באתר'),...Object.entries(choices).map(([k,v])=>option(k,v)));
                    select.value=current.styles[key]?.[part] || '@published';
                    select.addEventListener('change',()=>{
                        if(!valid())return;
                        const spec={...current.styles[key]};
                        if(select.value==='@published')delete spec[part];else spec[part]=select.value;
                        if(Object.keys(spec).length)current.styles[key]=spec;else delete current.styles[key];
                        apply(id);queue();
                    });
                    visual.append(field(label,select));
                }
                settings.append(visual);
            }
            if(node && !entries.length) {
                const note=document.createElement('small');note.textContent=key?(objects.get(key)?.group?'המראה חל על כל הרכיבים מאותו סוג ברשימה. הערכים עצמם אינם משתנים.':'אפשר לשנות מראה. ערכי טופס, נתוני הארנק ותוכן שמתעדכן אוטומטית לא נערכים כאן.'):'הרכיב מציג נתונים זמניים. אפשר לבחור את המראה של החלון, אך הנתונים עצמם אינם ניתנים לעריכה כאן.';
                settings.prepend(note);
            }
            inspector.append(settings);inspector.hidden=false;info.hidden=true;
            title.focus({preventScroll:true});
        }
        function field(caption,control){const label=document.createElement('label');const span=document.createElement('span');span.textContent=caption;label.append(span,control);return label;}
        const overrideValidity=new Set();
        function resetWindow() {
            if(!valid())return;
            for(const [key,f] of fields)if(f.id===id)delete current.copy[key];
            for(const key of Object.keys(current.styles))if(key===id || objects.get(key)?.id===id)delete current.styles[key];
            overrideValidity.clear();clearSelection(false);apply(id);queue();say('החלון חזר למראה שפורסם. לשמירה בדפדפן, לחץ על ״שמור וסיים״.');
        }
        function saveAll() {
            if(!valid() || overrideValidity.size)return;
            try {
                if(readLocal(uid)!==current.baseline){say('עיצוב אחר נשמר בכרטיסייה נוספת. כדי לא לדרוס אותו, בטל, פתח מחדש והחל את השינויים הרצויים.');return;}
                const record=JSON.stringify({copy:normalizeLocal(current.copy),appearance:normalizeStyles(current.styles,true)});
                if(new TextEncoder().encode(record).length>128000){say('קובץ העיצוב גדול מדי לשמירה. קצר את הטקסט ונסה שוב.');return;}
                localStorage.setItem(privateKey(uid),record);
            }
            catch (_) {say('הדפדפן חסם את השמירה. השינויים עדיין פתוחים כאן.');return;}
            savedUid=null;readSaved();cancelDirect(true);
        }
        async function exportAll() {
            if(!validPublish() || overrideValidity.size || !confirm('לייצא רק תוויות ומראה? אל תכלול קודים או פרטים אישיים בטקסט שמפרסמים.'))return;
            publish.disabled=true;
            try {
                const res=await fetch(new URL('./dialog-copy.json',import.meta.url),{cache:'no-store',redirect:'error'});
                if(!res.ok || sourceText===null)throw Error('unavailable');
                const latest=await res.text();
                if(!validPublish())return;
                if(latest!==sourceText){say('הקובץ באתר השתנה. שמור בדפדפן, רענן ונסה שוב כדי לא לדרוס עדכון.');return;}
                const config={version:1,copy:{...deployed,...normalizeLocal(current.copy)},appearance:normalizeStyles(mergeStyles(deployedStyles,current.styles))};
                if(new TextEncoder().encode(JSON.stringify(config,null,2)+'\n').length>128000){say('קובץ העיצוב גדול מדי לפרסום. קצר את הטקסט ונסה שוב.');return;}
                downloadConfig(config);
                say('הקובץ ירד. החלף רק את dialog-copy.json ב-GitHub Pages כדי לפרסם.');
            } catch (_) {if(validPublish())say('לא ניתן לאמת את הקובץ באתר. אפשר לשמור בדפדפן בלי לפרסם.');}
            finally {publish.disabled=false;}
        }
        direct=current;ctx.region.append(panel);ctx.launcher.hidden=true;ctx.launcher.setAttribute('aria-expanded','true');ctx.wrapper.classList.add('qpon-object-active');
        current.observer=new MutationObserver(queue);
        current.observer.observe(ctx.root,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden','style']});
        apply(id);markObjects(current);save.focus({preventScroll:true});
    }
    function hit(event) {
        if(!direct || !(event.target instanceof Element) || event.target.closest('.qpon-object-tools'))return null;
        const node=event.target.closest('.qpon-object-target');
        return direct.marked.has(node)?node:null;
    }
    function capture(event) {
        const current=direct;
        if(!current || !(event.target instanceof Element))return;
        if(event.type==='keydown' && event.key==='Tab') {
            const focusable=[...current.ctx.wrapper.querySelectorAll('.qpon-object-target,.qpon-object-tools button,.qpon-object-tools input,.qpon-object-tools select,.qpon-object-tools summary')].filter(node=>!node.disabled && node.getClientRects().length && !node.closest('[hidden]'));
            const active=document.activeElement;
            if(focusable.length && (!current.ctx.wrapper.contains(active) || (event.shiftKey?active===focusable[0]:active===focusable.at(-1)))) {
                event.preventDefault();event.stopImmediatePropagation();(event.shiftKey?focusable.at(-1):focusable[0]).focus();
            }
            return;
        }
        if(event.target.closest('.qpon-object-tools') && current.ctx.wrapper.contains(event.target))return;
        if(event.type==='keydown' && event.key==='Escape') return;
        const node=hit(event), inside=current.ctx.root.contains(event.target);
        if(event.type==='wheel' && !node?.matches('input[type=number]:focus,select:focus'))return;
        if(!inside && !['click','auxclick','dblclick','pointerdown','mousedown','touchstart','submit','dragstart','drop'].includes(event.type))return;
        if(event.type==='keydown' && !node)return;
        if(event.type==='keydown' && node && !['Enter',' '].includes(event.key) && !node.matches('input,textarea,select'))return;
        event.stopImmediatePropagation();
        if(event.cancelable && !['touchstart','touchend'].includes(event.type))event.preventDefault();
        if((event.type==='click'||(event.type==='keydown' && ['Enter',' '].includes(event.key))||(event.type==='pointerup' && node?.matches(':disabled'))) && node)current.inspect(node);
        else if(event.type==='click' && event.target===current.ctx.wrapper)current.inspect(null);
    }
    for(const type of ['click','auxclick','dblclick','contextmenu','mousedown','mouseup','pointerdown','pointerup','touchstart','touchend','keydown','beforeinput','wheel','dragstart','drop','submit'])
        document.addEventListener(type,capture,{capture:true,passive:false});
    function downloadConfig(config) {
        const data=new Blob([JSON.stringify(config,null,2)+'\n'],{type:'application/json'});
        const href=URL.createObjectURL(data);const a=document.createElement('a');a.download='dialog-copy.json';a.href=href;(direct?.panel ?? document.body).append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),5000);
    }
    fetch(new URL('./dialog-copy.json',import.meta.url),{cache:'no-cache',redirect:'error'})
        .then(async res=>{
            if(!res.ok) throw Error('not available');
            const raw=await res.text();
            if(new TextEncoder().encode(raw).length>128000) throw Error('too large');
            const parsed=JSON.parse(raw);
            if(parsed?.version!==1 || !bare(parsed.copy) || (parsed.appearance!==undefined && !bare(parsed.appearance))) throw Error('invalid schema');
            deployed=normalize(parsed.copy); deployedStyles=normalizeStyles(parsed.appearance); sourceText=raw;resetDraft();fileReady=true;savedUid=null;readSaved();apply();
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
            downloadConfig({version:1,copy:normalize(draft),appearance:normalizeStyles(draftStyles)});
        });
        const resetAll=action('בטל טיוטה וחזור לגרסת האתר',()=>{if(confirm('לוותר על כל הטיוטות בלשונית הזו ולחזור לגרסה שנטענה מהאתר?')){leaveAdmin();render(active,panel,preview,{previewHere,switchToDesign,sectionChanged});}});
        baselineControls.push(here,download,resetAll);
        const availability=()=>{
            hint.textContent=fileReady?'״הצג״ חל רק כאן. לפרסום לכל המשתמשים, הורד את הקובץ והחלף אותו ב־GitHub Pages. כפתור ״פרסם עיצוב״ אינו מפרסם אותו.':'הקובץ מהאתר לא זמין או עדיין נטען. אם ההודעה נשארת, פתח את האתר מחדש עם אינטרנט כדי שלא לדרוס עריכות קיימות.';
            for(const control of baselineControls) control.disabled=!fileReady;
            baselineControls.sync?.();select();
        };
        editorRefresh=()=>{if(download.isConnected)availability();};
        panel.append(mobileSample,hint,here,undo,download,resetAll);availability();
    }
    return {apply,refreshAccess,leaveAdmin,render,cancelDirect,clearRender:()=>{editorRefresh=null;}};
}
