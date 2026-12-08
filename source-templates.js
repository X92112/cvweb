import {findTemplate} from './cv-templates.js?v=601268cd9c15d8ee';

const release=new URL(import.meta.url).searchParams.get('v') || 'development';
const sourceCache=new Map();
const placeholderURL=new URL('./assets/avatar-placeholder.png',import.meta.url);
placeholderURL.searchParams.set('v',release);
export const PHOTO_PLACEHOLDER=placeholderURL.href;
export const SAMPLE_CV={
  photo:PHOTO_PLACEHOLDER,
  name:'Dara Lim',role:'Operations manager',
  contact:'Phnom Penh, Cambodia\ndara@example.com',
  summary:'Operations manager experienced in coordinating teams, improving workflows, and supporting customers.',
  experience:'Operations coordinator · 2022–present\nOrganized team schedules and streamlined daily reporting.',
  education:'Bachelor of Business Administration\n2018–2022',
  skills:'Team leadership\nProject planning\nCommunication',
  languages:'Khmer\nEnglish',
  references:'Available on request'
};
export async function sourceDocument(template) {
  if(!sourceCache.has(template.sourceFolder)) {
    sourceCache.set(template.sourceFolder,fetch('template-sources/'+template.sourceFolder+'.html?v='+encodeURIComponent(release),{signal:AbortSignal.timeout(20000)}).then(response=>{
      if(!response.ok)throw new Error('The template could not be loaded.');
      return response.text();
    }).catch(error=>{sourceCache.delete(template.sourceFolder);throw error}));
  }
  const html=await sourceCache.get(template.sourceFolder);
  const doc=new DOMParser().parseFromString(html,'text/html');
  doc.title=template.name+' · CV.WEB';
  doc.documentElement.dataset.template=template.id;
  const sidebar=doc.querySelector('#sidebar');
  if(template.sourceFolder==='02-modern-sidebar') {
    const header=doc.querySelector('#resume-header');
    const photo=header.querySelector('[data-field=photo]');
    sidebar.prepend(photo);
    doc.querySelector('main').prepend(header);
  }
  for(const [key,label] of [['languages','Languages'],['references','References']]) {
    const section=doc.createElement('section');
    const heading=doc.createElement('h2');
    heading.textContent=label;
    const content=doc.createElement(key==='languages'?'ul':'p');
    content.dataset.field=key;
    content.className=key==='languages'?'languages-list':'cvweb-content';
    section.append(heading,content);
    (sidebar || doc.querySelector('aside') || doc.querySelector('main') || doc.body).append(section);
  }
  const style=doc.createElement('style');
  const accent=template.sourceFolder==='06-dark-mode'
    ? 'color-mix(in srgb,'+template.accent+' 40%,white 60%)' : template.accent;
  style.textContent=`
    :root{--color-primary:${accent};--color-surface:${template.tint};--color-track:${template.tint};--font-heading:${template.font};--color-gradient-start:${template.accent};--color-gradient-end:${template.accent}}
    *{box-sizing:border-box}
    [hidden]{display:none!important}
    body{overflow-wrap:anywhere}
    .cvweb-content{white-space:pre-line}
    .cvweb-content article{break-inside:auto;margin-bottom:1em}
    .cvweb-content article:last-child{margin-bottom:0}
    .cvweb-content p{margin:.3em 0;line-height:1.6;orphans:3;widows:3}
    .cvweb-photo{float:inline-end;width:100px;height:124px;object-fit:contain;object-position:center;background:var(--color-surface,#f3f4f0);border:1px solid var(--color-border,#d7ddda);padding:3px;margin:0 0 20px 28px}
    .cvweb-photo[data-placeholder=true]{height:100px;border-radius:50%;padding:0;border:0;background:white}
    #sidebar .cvweb-photo[data-placeholder=true]{height:120px}
    #resume-header::after{content:"";display:block;clear:both}
    #sidebar .cvweb-photo{float:none;display:block;width:120px;height:140px;margin:0 auto 20px}
    h1,h2,h3{overflow-wrap:anywhere}
    #resume-header h1{color:var(--color-primary)}
    #sidebar #resume-header h1{color:var(--color-primary-contrast,#fff)}
    .hero#resume-header h1{color:var(--color-primary-contrast,#fff)}
    section{break-inside:auto!important}
    .grid-row.cvweb-single-column{grid-template-columns:minmax(0,1fr)!important}
    @media screen{
      body{width:794px;min-height:1123px;max-width:794px;margin:0}
      .page{min-height:1123px}
    }
    @page{size:A4;margin:12mm}
    @media print{
      :root{--color-primary:${template.accent};--color-text:#252a2c;--color-bg:#fff;--color-muted:#505854}
      body{width:auto;min-height:0;max-width:none}
      .page{min-height:0}
      *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
      h2,h3{break-after:avoid}
    }`;
  if(template.sourceFolder==='02-modern-sidebar') {
    style.textContent += `
      .page{
        display:grid;grid-template-columns:31% 69%;min-height:1123px;
        background:color-mix(in srgb,${template.accent} 35%,#092531);
        --color-primary-contrast:#f5fbff;
      }
      #sidebar{background:transparent;padding:32px 0 24px;min-width:0}
      #sidebar>.cvweb-photo,#sidebar>.cvweb-photo[data-placeholder=true]{
        float:none;display:block;width:calc(100% - 52px);height:164px;
        margin:0 auto 32px;border:1px solid #ffffff80;padding:8px;
        border-radius:12px;background:var(--color-surface);object-fit:contain;
      }
      #sidebar section{
        background:var(--color-surface);color:#26353b;
        border-radius:0 20px 20px 0;padding:20px 20px 20px 26px;
        margin:0 0 20px;border:0;
      }
      #sidebar h2{
        font:700 14px/1.4 Arial,sans-serif;letter-spacing:.01em;color:${template.accent};
        border:0;margin:0 0 12px;padding:0;text-transform:none;
      }
      #sidebar p,#sidebar li,#sidebar a{
        color:#26353b;font-size:14px;line-height:1.65;overflow-wrap:anywhere;
      }
      #sidebar .skills-list,#sidebar .languages-list{
        display:block;list-style:none;padding:0;margin:0;
      }
      #sidebar .skills-list li,#sidebar .languages-list li{
        border:0;background:none;padding:0;margin:0 0 8px;border-radius:0;
      }
      #sidebar li:last-child{margin-bottom:0}
      .page main{padding:38px 32px;color:#edf5f8;min-width:0}
      .page #resume-header{
        min-height:158px;padding:0 0 28px;margin:0 0 32px;
        border-bottom:1px solid #ffffff35;background:transparent;
        max-width:none;text-align:start;
      }
      .page #resume-header h1{
        color:white;font:600 42px/1.12 var(--font-heading);letter-spacing:-.03em;
      }
      .page #resume-header .title{
        color:#dce7f0;font:400 16px/1.5 Arial,sans-serif;margin:12px 0 0;
      }
      .page main section{margin:0 0 32px}
      .page main h2{
        font:700 15px/1.4 Arial,sans-serif;letter-spacing:.01em;text-transform:none;
        color:white;border-bottom:1px solid #ffffff45;padding-bottom:10px;margin:0 0 16px;
      }
      .page main h3{
        color:white;font:600 17px/1.45 var(--font-heading);letter-spacing:-.01em;
      }
      .page main p{color:#e2eaf0;font:400 15px/1.7 Arial,sans-serif}
      .page main .cvweb-content article{margin-bottom:24px}
      .page main .cvweb-content article:last-child{margin-bottom:0}
      .page .cvweb-entry-heading{display:flex;justify-content:space-between;gap:16px;align-items:baseline}
      .cvweb-entry-label{min-width:0}
      .page .cvweb-entry-period{
        flex:none;color:#c4d4df;font:400 12px/1.5 Arial,sans-serif;
        white-space:nowrap;text-align:end;unicode-bidi:isolate;
      }
      @media print{
        .page{display:grid;grid-template-columns:31% 69%;min-height:272mm}
        #sidebar{display:block;padding:28px 0 20px}
        .page main{padding:34px 28px}
      }`;
  }
  doc.head.append(style);
  return doc;
}
export function updateSourceDocument(doc,draft) {
  doc.documentElement.dir='auto';
  doc.title=(typeof draft.name==='string' && draft.name.trim() ? draft.name.trim() : 'Your name')+' — CV';
  const columns=[...doc.querySelectorAll('.grid-row > main,.grid-row > aside,.grid-row > .grid-narrow,.grid-row > .grid-wide,.grid-row > .col')];
  for(const column of columns)column.hidden=false;
  for(const field of doc.querySelectorAll('[data-field]')) {
    const key=field.dataset.field;
    const value=typeof draft[key]==='string'?draft[key]:'';
    if(key==='photo') {
      const photo=value===PHOTO_PLACEHOLDER || value.startsWith('data:image/') ? value : PHOTO_PLACEHOLDER;
      field.dataset.placeholder=String(photo===PHOTO_PLACEHOLDER);
      field.hidden=false;
      if(field.getAttribute('src')!==photo)field.src=photo;
      continue;
    }
    field.replaceChildren();
    if(key==='name')field.textContent=value.trim()||'Your name';
    else if(field.tagName==='UL') {
      for(const line of value.split(/\n/).filter(line=>line.trim())) {
        const item=doc.createElement('li');
        item.textContent=line;
        field.append(item);
      }
    } else if(['experience','education'].includes(key)) {
      for(const block of value.split(/\n\s*\n/).filter(block=>block.trim())) {
        let [title,...lines]=block.split('\n');
        let period='';
        const isSidebar=doc.documentElement.dataset.template?.startsWith('sidebar');
        if(isSidebar) {
          const datedTitle=title.match(/^(.*?)\s+[·|]\s+(\d{4}(?:\s*[-–—]\s*(?:\d{4}|present|current))?)$/i);
          if(datedTitle) {
            title=datedTitle[1];
            period=datedTitle[2];
          } else if(key==='education' && /^\d{4}(?:\s*[-–—]\s*(?:\d{4}|present|current))?$/i.test(lines[0]?.trim() || '')) {
            period=lines.shift().trim();
          }
        }
        const article=doc.createElement('article');
        const heading=doc.createElement('h3');
        if(period) {
          heading.className='cvweb-entry-heading';
          const label=doc.createElement('span');
          label.className='cvweb-entry-label';
          label.textContent=title;
          const date=doc.createElement('span');
          date.className='cvweb-entry-period';
          date.textContent=period;
          heading.append(label,date);
        } else heading.textContent=title;
        article.append(heading);
        if(lines.length) {
          const text=doc.createElement('p');
          text.textContent=lines.join('\n');
          article.append(text);
        }
        field.append(article);
      }
    } else field.textContent=value;
    const section=field.closest('section');
    if(section)section.hidden=!value.trim();
    else if(key!=='name')field.hidden=!value.trim();
  }
  for(const column of columns) {
    const hasContent=[...column.querySelectorAll('[data-field]')].some(field=>
      !field.closest('[hidden]') && (field.dataset.field==='photo' || field.textContent.trim())
    );
    column.hidden=!hasContent;
  }
  for(const row of doc.querySelectorAll('.grid-row')) {
    row.classList.toggle('cvweb-single-column',[...row.children].filter(child=>!child.hidden).length<=1);
  }
}
export async function renderedSource(template,draft) {
  const doc=await sourceDocument(template);
  updateSourceDocument(doc,draft);
  return '<!doctype html>\n'+doc.documentElement.outerHTML;
}
export async function bootSourcePreview() {
  const template=findTemplate(new URLSearchParams(location.search).get('template'));
  if(!template)throw new Error('Template not found.');
  const html=await renderedSource(template,SAMPLE_CV);
  document.open();
  document.write(html);
  document.close();
}
