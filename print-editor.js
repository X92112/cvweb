import {CV_TEMPLATES,findTemplate} from './cv-templates.js';
import {renderedSource,updateSourceDocument,SAMPLE_CV,PHOTO_PLACEHOLDER} from './source-templates.js';

const get=id=>document.getElementById(id);
const key='cvweb.printable.v1';
let draft={};
try {
  const saved=JSON.parse(localStorage.getItem(key));
  if(saved && typeof saved==='object')draft=saved;
} catch {}
const fields=[
  ['name','Full name'],['role','Professional title'],['contact','Contact details'],
  ['summary','Professional summary'],['experience','Work experience'],['education','Education'],['skills','Skills'],['languages','Languages'],['references','References']
];
for(const [id] of fields)if(typeof draft[id]!=='string')draft[id]=SAMPLE_CV[id];
if(typeof draft.photo==='string' && draft.photo.endsWith('/assets/sample-portrait.png'))draft.photo=PHOTO_PLACEHOLDER;
if(!draft.photo)draft.photo=PHOTO_PLACEHOLDER;
const frame=get('cvFrame');
const stage=get('previewStage');
let templateVersion=0;
let ready=false;
function resizePreview() {
  frame.style.height='1123px';
  const height=frame.contentDocument?.documentElement.scrollHeight||1123;
  const scale=stage.clientWidth/794;
  frame.style.height=height+'px';
  frame.style.transform='scale('+scale+')';
  stage.style.height=(height*scale)+'px';
}
function renderPhotoControls() {
  get('photoThumb').hidden=!draft.photo;
  if(draft.photo)get('photoThumb').src=draft.photo;
  else get('photoThumb').removeAttribute('src');
  get('photoHint').textContent=draft.photo===PHOTO_PLACEHOLDER
    ? 'Upload your photo to replace the profile placeholder.'
    : (draft.photo ? 'Your photo appears in the preview and printed CV.' : 'Upload a photo or use the profile placeholder.');
  get('remove').hidden=draft.photo===PHOTO_PLACEHOLDER;
}
function render() {
  if(!ready)return;
  updateSourceDocument(frame.contentDocument,draft);
  resizePreview();
}
function save() {
  try {
    localStorage.setItem(key,JSON.stringify(draft));
    get('status').textContent='Saved in this browser.';
  } catch {
    get('status').textContent='Browser storage is unavailable. You can still print your CV.';
  }
}
const groups=new Map();
for(const template of CV_TEMPLATES) {
  if(!groups.has(template.family)) {
    const group=document.createElement('optgroup');
    group.label=template.family;
    get('templateChoice').append(group);
    groups.set(template.family,group);
  }
  const option=document.createElement('option');
  option.value=template.id;
  option.textContent=template.name;
  groups.get(template.family).append(option);
}
async function selectTemplate(template) {
  const version=++templateVersion;
  ready=false;
  get('print').disabled=true;
  get('previewError').hidden=true;
  draft.template=template.id;
  get('templateChoice').value=template.id;
  get('useTemplate').href='editor.html?template='+template.id;
  get('sourceCredit').href=template.sourceUrl;
  try {
    const html=await renderedSource(template,draft);
    if(version!==templateVersion)return;
    frame.onload=()=>{
      if(version!==templateVersion)return;
      ready=true;
      frame.dataset.template=template.id;
      render();
      get('print').disabled=false;
    };
    frame.srcdoc=html;
  } catch {
    if(version!==templateVersion)return;
    get('previewError').textContent='Could not load this template. Select it again to retry.';
    get('previewError').hidden=false;
  }
}
for(const [id,label] of fields) {
  const input=document.createElement(['name','role'].includes(id)?'input':'textarea');
  const caption=document.createElement('label');
  caption.htmlFor=id;
  caption.textContent=label;
  input.id=id;
  input.value=draft[id];
  if(input.tagName==='TEXTAREA')input.rows=3;
  get('fields').append(caption,input);
  input.oninput=()=>{draft[id]=input.value;render();save()};
}
get('templateChoice').onchange=()=>{
  selectTemplate(findTemplate(get('templateChoice').value));
  history.replaceState(null,'','editor.html?template='+draft.template);
  save();
};
get('photo').onchange=async event=>{
  const file=event.target.files[0];
  if(!file)return;
  try {
    const image=await createImageBitmap(file);
    const scale=Math.min(1,960/Math.max(image.width,image.height));
    const canvas=document.createElement('canvas');
    canvas.width=Math.max(1,Math.round(image.width*scale));
    canvas.height=Math.max(1,Math.round(image.height*scale));
    canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);
    image.close();
    draft.photo=canvas.toDataURL('image/webp',.87);
    draft.photoRemoved=false;
    renderPhotoControls();
    render();
    save();
  } catch {get('status').textContent='Choose a readable PNG, JPEG, or WebP image.'}
  finally {event.target.value=''}
};
renderPhotoControls();
get('remove').onclick=()=>{
  draft.photo=PHOTO_PLACEHOLDER;
  delete draft.photoRemoved;
  renderPhotoControls();
  render();
  save();
};
get('print').onclick=async()=>{
  if(!ready)return;
  await Promise.all([...frame.contentDocument.images].filter(image=>!image.hidden).map(image=>image.decode().catch(()=>{})));
  frame.contentWindow.focus();
  frame.contentWindow.print();
};
new ResizeObserver(resizePreview).observe(stage);
const params=new URLSearchParams(location.search);
if(params.get('preview')==='1')document.body.classList.add('preview-only');
selectTemplate(findTemplate(params.get('template'))||findTemplate(draft.template)||findTemplate('sidebar'));
