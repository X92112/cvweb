import {CV_TEMPLATES,findTemplate} from './cv-templates.js?v=5869a33c91b28532';
import {renderedSource,updateSourceDocument,SAMPLE_CV,PHOTO_PLACEHOLDER} from './source-templates.js?v=5869a33c91b28532';
import {requestPrintAd} from './assets/cvw-print-ad.js?v=5869a33c91b28532';
import {createPrintSnapshot,readPrintSnapshot} from './assets/cvw-print-state.js?v=5869a33c91b28532';
import {createCVPDF,offerPDF} from './assets/cvw-download-pdf.js?v=5869a33c91b28532';

const get = id => document.getElementById(id);
const release = new URL(import.meta.url).searchParams.get('v') || 'development';
const storageKey = 'cvweb.printable.v1';
const params = new URLSearchParams(location.search);
const previewOnly = params.get('preview') === '1';
let draft = {};
const snapshotRequested = previewOnly && params.get('print') === '1' && params.has('printDraft');
const snapshot = snapshotRequested ? readPrintSnapshot(params.get('printDraft')) : null;
const snapshotMissing = snapshotRequested && !snapshot;
if (snapshot) draft = snapshot;
else if (!snapshotMissing) try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) draft = saved;
} catch {}

const fields = [
    ['name','Full name'], ['role','Professional title'], ['contact','Contact details'],
    ['summary','Professional summary'], ['experience','Work experience'],
    ['education','Education'], ['skills','Skills'],
    ['languages','Languages'], ['references','References']
];
for (const [id] of fields) {
    if (typeof draft[id] !== 'string') draft[id] = snapshotMissing ? '' : SAMPLE_CV[id];
}
if (typeof draft.photo !== 'string' || !/^data:image\/(png|jpeg|webp);base64,/.test(draft.photo)) {
    draft.photo = PHOTO_PLACEHOLDER;
}

const frame = get('cvFrame');
const stage = get('previewStage');
const preview = get('previewPanel');
let templateVersion = 0;
let ready = false;
let uploadingPhoto = false;
let printing = false;
let widthMode = false;
let resizeRequest = 0;
let frameLoadTimer;

function syncPrintButton() {
    get('print').disabled = !ready || uploadingPhoto || printing;
    get('downloadPDF').disabled = !ready || uploadingPhoto || printing;
}
function resizePreview() {
    if (!ready || preview.clientWidth === 0) return;
    frame.style.height = '1123px';
    const height = Math.max(1123,frame.contentDocument.documentElement.scrollHeight);
    const widthScale = Math.min(1,(preview.clientWidth - 2) / 794);
    const pageScale = Math.max(240,innerHeight - 220) / height;
    const fitWidth = widthMode || matchMedia('(max-width:720px)').matches;
    const scale = fitWidth ? widthScale : Math.min(widthScale,pageScale);
    frame.style.height = height + 'px';
    frame.style.transform = 'scale(' + scale + ')';
    stage.style.width = Math.ceil(794 * scale + 2) + 'px';
    stage.style.height = Math.ceil(height * scale + 2) + 'px';
}
function scheduleResize() {
    if (resizeRequest) return;
    resizeRequest = requestAnimationFrame(() => {
        resizeRequest = 0;
        resizePreview();
    });
}
function renderPhotoControls() {
    get('photoThumb').src = draft.photo;
    get('photoThumb').hidden = false;
    get('photoHint').textContent = draft.photo === PHOTO_PLACEHOLDER
        ? 'Upload your photo to replace the profile placeholder.'
        : 'Your photo appears in the preview and printed CV.';
    get('remove').hidden = draft.photo === PHOTO_PLACEHOLDER;
}
function render() {
    if (!ready) return;
    updateSourceDocument(frame.contentDocument,draft);
    scheduleResize();
}
function save() {
    try {
        localStorage.setItem(storageKey,JSON.stringify(draft));
        get('status').textContent = 'Saved in this browser';
    } catch {
        get('status').textContent = 'Could not save in this browser. Keep this page open to print your CV.';
    }
}
const groups = new Map();
for (const template of CV_TEMPLATES) {
    if (!groups.has(template.family)) {
        const group = document.createElement('optgroup');
        group.label = template.family;
        get('templateChoice').append(group);
        groups.set(template.family,group);
    }
    const option = document.createElement('option');
    option.value = template.id;
    option.textContent = template.name;
    groups.get(template.family).append(option);
}
async function selectTemplate(template) {
    const version = ++templateVersion;
    clearTimeout(frameLoadTimer);
    ready = false;
    syncPrintButton();
    get('previewFailure').hidden = true;
    get('previewLoading').hidden = false;
    frame.style.visibility = 'hidden';
    stage.setAttribute('aria-busy','true');
    draft.template = template.id;
    get('templateChoice').value = template.id;
    get('previewName').textContent = template.name;
    get('useTemplate').href = 'editor.html?template=' + template.id + '&v=' + encodeURIComponent(release);
    get('sourceCredit').href = template.sourceUrl;
    try {
        const html = await renderedSource(template,draft);
        if (version !== templateVersion) return;
        frame.onload = () => {
            if (version !== templateVersion ||
                frame.contentDocument.documentElement.dataset.editorLoadVersion !== String(version)) return;
            clearTimeout(frameLoadTimer);
            ready = true;
            frame.dataset.template = template.id;
            frame.style.visibility = 'visible';
            get('previewLoading').hidden = true;
            stage.setAttribute('aria-busy','false');
            render();
            syncPrintButton();
            if (!previewOnly) save();
        };
        // The editor owns this marker even when an older renderer is cached.
        const doc = new DOMParser().parseFromString(html,'text/html');
        doc.documentElement.dataset.editorLoadVersion = String(version);
        frame.srcdoc = '<!doctype html>\n' + doc.documentElement.outerHTML;
        frameLoadTimer = setTimeout(() => {
            if (version !== templateVersion || ready) return;
            ++templateVersion;
            get('previewLoading').hidden = true;
            get('previewError').textContent = 'The preview took too long to load. Please retry.';
            get('previewFailure').hidden = false;
            stage.setAttribute('aria-busy','false');
        },20000);
    } catch {
        if (version !== templateVersion) return;
        get('previewLoading').hidden = true;
        get('previewError').textContent = 'Could not load this template. Check your connection and retry.';
        get('previewFailure').hidden = false;
        stage.setAttribute('aria-busy','false');
    }
}
for (const [id,label] of fields) {
    const input = document.createElement(['name','role'].includes(id) ? 'input' : 'textarea');
    const caption = document.createElement('label');
    caption.htmlFor = id;
    caption.textContent = label;
    input.id = id;
    input.value = draft[id];
    if (input.tagName === 'TEXTAREA') input.rows = 3;
    get('fields').append(caption,input);
    const hintText = {
        experience: 'Separate jobs with a blank line. Start bullet points with a dash.',
        education: 'Separate qualifications with a blank line.',
        references: 'Separate reference contacts with a blank line.'
    }[id];
    if (hintText) {
        const hint = document.createElement('p');
        hint.id = id + 'Hint';
        hint.className = 'field-hint';
        hint.textContent = hintText;
        input.setAttribute('aria-describedby',hint.id);
        get('fields').append(hint);
    }
    input.oninput = () => {
        draft[id] = input.value;
        render();
        save();
    };
}
get('templateChoice').onchange = () => {
    selectTemplate(findTemplate(get('templateChoice').value));
    history.replaceState(null,'','editor.html?template=' + draft.template + '&v=' + encodeURIComponent(release));
    if (!previewOnly) save();
};
get('retryPreview').onclick = () => selectTemplate(findTemplate(get('templateChoice').value));
get('previewZoom').onclick = () => {
    widthMode = !widthMode;
    get('previewZoom').textContent = widthMode ? 'Fit page' : 'Fit width';
    get('previewZoom').setAttribute('aria-pressed',String(widthMode));
    scheduleResize();
};
get('photo').onchange = async event => {
    const file = event.target.files[0];
    if (!file || uploadingPhoto) return;
    if (file.size > 12 * 1024 * 1024 ||
        (file.type && !['image/png','image/jpeg','image/webp'].includes(file.type))) {
        get('status').textContent = 'Choose a PNG, JPEG, or WebP photo under 12 MB.';
        event.target.value = '';
        return;
    }
    uploadingPhoto = true;
    get('photo').disabled = true;
    get('remove').disabled = true;
    syncPrintButton();
    get('status').textContent = 'Preparing your photo…';
    try {
        const image = await createImageBitmap(file);
        const scale = Math.min(1,960 / Math.max(image.width,image.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1,Math.round(image.width * scale));
        canvas.height = Math.max(1,Math.round(image.height * scale));
        canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);
        image.close();
        draft.photo = canvas.toDataURL('image/webp',.87);
        delete draft.photoRemoved;
        renderPhotoControls();
        render();
        save();
    } catch {
        get('status').textContent = 'Could not read this photo. Choose a PNG, JPEG, or WebP image.';
    } finally {
        uploadingPhoto = false;
        get('photo').disabled = false;
        get('remove').disabled = false;
        event.target.value = '';
        syncPrintButton();
    }
};
renderPhotoControls();
get('remove').onclick = () => {
    if (uploadingPhoto) return;
    draft.photo = PHOTO_PLACEHOLDER;
    delete draft.photoRemoved;
    renderPhotoControls();
    render();
    save();
};
async function printCV() {
    if (!ready || uploadingPhoto || printing) return;
    if (matchMedia('(max-width:720px)').matches && !previewOnly) {
        showMobileView('preview');
        await new Promise(requestAnimationFrame);
    }
    const version = templateVersion;
    const document = frame.contentDocument;
    printing = true;
    syncPrintButton();
    try {
        await Promise.all([...document.images].map(image => image.decode().catch(() => {})));
        if (!ready || version !== templateVersion || document !== frame.contentDocument) return;
        frame.contentWindow.focus();
        frame.contentWindow.print();
    } catch {
        get('status').textContent = 'Could not open print preview. Please try again.';
    } finally {
        printing = false;
        syncPrintButton();
    }
}
function requestPrint() {
    if (!ready || uploadingPhoto || printing) return;
    return requestPrintAd(printCV,{
        name:draft.name,trigger:get('print'),prepareNavigation:()=>createPrintSnapshot(draft)
    });
}
get('print').onclick = requestPrint;
let releasePDF;
async function downloadPDF() {
    if (!ready || uploadingPhoto || printing) return;
    showMobileView('preview');
    const document = frame.contentDocument;
    const name = draft.name;
    printing = true;
    syncPrintButton();
    get('pdfStatus').textContent = 'Preparing your PDF…';
    try {
        const file = await createCVPDF(document,{name,progress:message=>get('pdfStatus').textContent=message});
        releasePDF?.();
        releasePDF = offerPDF(file,get('pdfResult'));
        get('pdfStatus').textContent = 'Your PDF is ready. Use Save or Open PDF below if it did not download.';
    } catch {
        get('pdfStatus').textContent = 'Could not create the PDF. Try again, or use Print / Save PDF.';
    } finally {
        printing = false;
        syncPrintButton();
    }
}
get('downloadPDF').onclick = () => {
    if (!ready || uploadingPhoto || printing) return;
    return requestPrintAd(downloadPDF,{
        name:draft.name,trigger:get('downloadPDF'),prepareNavigation:()=>createPrintSnapshot(draft)
    });
};
document.addEventListener('keydown',event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'p') {
        event.preventDefault();
        requestPrint();
    }
});
function showMobileView(view) {
    document.body.dataset.mobileView = view;
    get('editMode').setAttribute('aria-pressed',String(view === 'edit'));
    get('previewMode').setAttribute('aria-pressed',String(view === 'preview'));
    scheduleResize();
}
get('editMode').onclick = () => showMobileView('edit');
get('previewMode').onclick = () => showMobileView('preview');
let previewWidth = 0;
new ResizeObserver(() => {
    if (preview.clientWidth === previewWidth) return;
    previewWidth = preview.clientWidth;
    scheduleResize();
}).observe(preview);
function syncMobileControls() {
    document.querySelector('.mobile-view-switch').hidden =
        previewOnly || !matchMedia('(max-width:720px)').matches;
    scheduleResize();
}
addEventListener('resize',syncMobileControls);
syncMobileControls();
if (previewOnly) document.body.classList.add('preview-only');
if (snapshotMissing) {
    get('previewLoading').hidden = true;
    get('previewError').textContent = 'This print preview could not be restored. Return to the editor tab and print again.';
    get('previewFailure').hidden = false;
    get('retryPreview').hidden = true;
    stage.setAttribute('aria-busy','false');
} else selectTemplate(findTemplate(params.get('template')) || findTemplate(draft.template) || findTemplate('sidebar'));
