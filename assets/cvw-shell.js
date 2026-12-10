import {CV_TEMPLATES} from '../cv-templates.js?v=5869a33c91b28532';

// Presentation only: the existing editor still creates, saves and renders every field.
const get=id=>document.getElementById(id);
const previewOnly=new URLSearchParams(location.search).get('preview')==='1';
const printReady=previewOnly && new URLSearchParams(location.search).get('print')==='1';
if(previewOnly) {
  document.body.classList.add('preview-only');
  get('previewActions').append(get('print'));
  get('previewActions').prepend(get('downloadPDF'));
}
if(printReady) {
  document.body.classList.add('print-ready');
  get('useTemplate').textContent='Back to editing';
  get('useTemplateMain').textContent='Back to editing';
}

function groupFields() {
  const root=get('fields');
  if(!root || !get('name') || root.dataset.grouped) return;
  root.dataset.grouped='true';
  const heading=text=>{
    const element=document.createElement('h2');
    element.className='group-title mono';
    element.textContent=text;
    root.append(element);
  };
  heading('02 — Details');
  for(const id of ['name','role','contact','summary','experience','education','skills','languages','references']) {
    if(id==='experience') heading('03 — Experience · education · skills');
    const input=get(id);
    const label=root.querySelector('label[for="'+id+'"]');
    const field=document.createElement('div');
    field.className='field';
    field.append(label,input);
    const hint=get(id+'Hint');
    if(hint)field.append(hint);
    if(['experience','education','skills','languages','references'].includes(id)) {
      const details=document.createElement('details');
      const summary=document.createElement('summary');
      details.className='field-collapse';
      details.open=id==='experience';
      summary.textContent=label.textContent;
      details.append(summary,field);
      root.append(details);
    } else root.append(field);
  }
}

function syncMetadata() {
  const index=CV_TEMPLATES.findIndex(template=>template.id===get('templateChoice').value);
  if(index<0)return;
  const template=CV_TEMPLATES[index];
  get('templateNumber').textContent=printReady?'Print preview':'Template '+String(index+1).padStart(3,'0');
  get('templateTitle').textContent=printReady?(get('name').value.trim() || 'Your CV'):template.name;
  get('templateDescription').textContent=printReady?'Review your CV, then choose Print / Save PDF.':template.description;
  get('templateTags').replaceChildren(...[template.family,'Photo','A4'].map(text=>{
    const tag=document.createElement('span');tag.textContent=text;return tag;
  }));
  get('useTemplateMain').href=get('useTemplate').href;
  for(const [id,offset] of [['previousTemplate',-1],['nextTemplate',1]]) {
    const neighbour=CV_TEMPLATES[(index+offset+CV_TEMPLATES.length)%CV_TEMPLATES.length];
    const url=new URL(location.href);
    url.searchParams.set('template',neighbour.id);
    url.searchParams.set('preview','1');
    url.hash='';
    get(id).href=url.href;
    get(id).setAttribute('aria-label',(offset<0?'Previous':'Next')+' template: '+neighbour.name);
  }
  if(previewOnly)document.title=(printReady?'Print your CV':template.name)+' — CV.WEB';
}

function initialize() {
  groupFields();
  syncMetadata();
  new MutationObserver(syncMetadata).observe(get('previewName'),{childList:true,characterData:true,subtree:true});
  get('templateChoice').addEventListener('change',syncMetadata);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initialize,{once:true});
else initialize();
