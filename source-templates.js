import {findTemplate} from './cv-templates.js?v=5869a33c91b28532';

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
const railColors={
    Cobalt:'#193b50',Forest:'#24483d',Wine:'#53323f',Slate:'#344450',Sand:'#584a35'
};
function section(doc,key,title,field){
    const element=doc.createElement('section');
    element.id='cv-'+key;
    const heading=doc.createElement('h2');
    heading.textContent=title;
    if(!field) {
        field=doc.createElement(['contact','skills','languages'].includes(key)?'ul':'div');
        field.dataset.field=key;
    }
    element.append(heading,field);
    return element;
}
export async function sourceDocument(template){
    if(!sourceCache.has(template.sourceFolder)) {
        const request=fetch('template-sources/'+template.sourceFolder+'.html?v='+encodeURIComponent(release),{
            signal:AbortSignal.timeout(20000)
        }).then(response=>{
            if(!response.ok)throw new Error('The template could not be loaded.');
            return response.text();
        }).catch(error=>{
            sourceCache.delete(template.sourceFolder);
            throw error;
        });
        sourceCache.set(template.sourceFolder,request);
    }
    const html=await sourceCache.get(template.sourceFolder);
    const doc=new DOMParser().parseFromString(html,'text/html');
    doc.documentElement.dataset.template=template.id;
    doc.documentElement.dir='auto';
    doc.documentElement.lang='en';
    // Reuse the imported templates' semantic fields in the shared professional layout.
    const fields=new Map([...doc.querySelectorAll('[data-field]')].map(field=>[field.dataset.field,field]));
    for(const field of fields.values()) {
        field.removeAttribute('id');
        field.removeAttribute('class');
        field.removeAttribute('style');
        field.removeAttribute('hidden');
    }
    const design=template.design;
    const page=doc.createElement('article');
    page.id='cvweb-resume';
    for(const [key,value] of Object.entries(design)) {
        if(['composition','identity','header','sections','photo','type','rail','density','theme'].includes(key)) {
            page.dataset[key]=value;
        }
    }
    page.style.setProperty('--cv-accent',template.accent);
    page.style.setProperty('--cv-tint',template.tint);
    page.style.setProperty('--cv-rail',railColors[template.color]);
    const body=doc.createElement('div');
    body.className='cv-body';
    const rail=doc.createElement('aside');
    rail.className='cv-rail';
    const main=doc.createElement('main');
    main.className='cv-main';
    const header=doc.createElement('header');
    header.className='cv-identity';
    const identity=doc.createElement('div');
    identity.className='cv-identity-text';
    identity.append(fields.get('name'),fields.get('role'));
    const photo=fields.get('photo');
    photo.className='cv-photo';
    photo.alt='Profile portrait';
    if(design.identity==='main') {
        rail.append(photo);
        header.append(identity);
        main.append(header);
    } else {
        header.append(identity,photo);
        if(design.identity==='rail')rail.append(header);
        else page.append(header);
    }
    const educationInMain=['single','top-band'].includes(design.composition) || template.layout==='academic';
    const skillsInMain=template.layout==='split';
    const railFields=[['contact','Contact']];
    if(!educationInMain)railFields.push(['education','Education']);
    if(!skillsInMain)railFields.push(['skills','Skills']);
    railFields.push(['languages','Languages']);
    for(const [key,title] of railFields)rail.append(section(doc,key,title,fields.get(key)));
    const content=doc.createElement('div');
    content.className='cv-main-content';
    const mainFields=[['summary','Profile']];
    if(template.layout==='academic')mainFields.push(['education','Education']);
    mainFields.push(['experience','Work experience']);
    if(educationInMain && template.layout!=='academic')mainFields.push(['education','Education']);
    if(skillsInMain)mainFields.push(['skills','Technical skills']);
    mainFields.push(['references','Reference']);
    for(const [key,title] of mainFields)content.append(section(doc,key,title,fields.get(key)));
    main.append(content);
    body.append(rail,main);
    page.append(body);
    doc.body.replaceChildren(page);
    for(const style of doc.head.querySelectorAll('style,link[rel=stylesheet]'))style.remove();
    const stylesheet=doc.createElement('link');
    stylesheet.rel='stylesheet';
    stylesheet.href=new URL('professional-cv.css?v='+encodeURIComponent(release),import.meta.url).href;
    doc.head.append(stylesheet);
    return doc;
}
function renderEntries(doc,field,value){
    for(const block of value.split(/\n\s*\n/).filter(block=>block.trim())) {
        let [title,...lines]=block.split('\n');
        let period='';
        const datedTitle=title.match(/^(.*?)\s+[·|]\s+(\d{4}(?:\s*[-–—]\s*(?:\d{4}|present|current))?)$/i);
        if(datedTitle) {
            title=datedTitle[1];
            period=datedTitle[2];
        } else if(field.dataset.field==='education' && /^\d{4}(?:\s*[-–—]\s*(?:\d{4}|present|current))?$/i.test(lines[0]?.trim() || '')) {
            period=lines.shift().trim();
        }
        const entry=doc.createElement('article');
        entry.className='cv-entry';
        const heading=doc.createElement('h3');
        heading.className='cv-entry-heading';
        const label=doc.createElement('span');
        label.className='cv-entry-label';
        label.textContent=title;
        heading.append(label);
        if(period) {
            const date=doc.createElement('span');
            date.className='cv-entry-period';
            date.textContent=period;
            heading.append(date);
        }
        entry.append(heading);
        if(lines.length) {
            const allBullets=lines.filter(line=>line.trim()).every(line=>/^\s*[-•]\s+/.test(line));
            if(allBullets) {
                const list=doc.createElement('ul');
                for(const line of lines.filter(line=>line.trim())) {
                    const item=doc.createElement('li');
                    item.textContent=line.replace(/^\s*[-•]\s+/,'');
                    list.append(item);
                }
                entry.append(list);
            } else {
                const text=doc.createElement('p');
                text.textContent=lines.join('\n');
                entry.append(text);
            }
        }
        field.append(entry);
    }
}
export function updateSourceDocument(doc,draft){
    const firstLetter=(draft.name || '').match(/\p{L}/u)?.[0] || '';
    doc.documentElement.dir=/[\u0590-\u08ff\uFB1D-\uFDFF\uFE70-\uFEFC]/u.test(firstLetter)?'rtl':'ltr';
    doc.title=(typeof draft.name==='string' && draft.name.trim()?draft.name.trim():'Your name')+' — CV';
    for(const field of doc.querySelectorAll('[data-field]')) {
        const key=field.dataset.field;
        const value=typeof draft[key]==='string'?draft[key]:'';
        if(key==='photo') {
            const photo=value===PHOTO_PLACEHOLDER || value.startsWith('data:image/')?value:PHOTO_PLACEHOLDER;
            field.dataset.placeholder=String(photo===PHOTO_PLACEHOLDER);
            field.hidden=false;
            if(field.getAttribute('src')!==photo)field.src=photo;
            continue;
        }
        field.replaceChildren();
        if(key==='name') {
            const parts=(value.trim()||'Your name').split(/\s+/);
            const first=doc.createElement('strong');
            first.textContent=parts.length>1?parts.slice(0,-1).join(' '):parts[0];
            field.append(first);
            if(parts.length>1)field.append(doc.createTextNode(' '+parts.at(-1)));
        } else if(field.tagName==='UL') {
            for(const line of value.split('\n').filter(line=>line.trim())) {
                const item=doc.createElement('li');
                item.textContent=line;
                field.append(item);
            }
        } else if(['experience','education'].includes(key) ||
                  (key==='references' && value.includes('\n'))) {
            renderEntries(doc,field,value);
        } else field.textContent=value;
        if(key==='references') {
            field.classList.toggle('cv-reference-grid',field.querySelectorAll(':scope > .cv-entry').length>1);
        }
        const parent=field.closest('section');
        if(parent)parent.hidden=!value.trim();
        else if(key!=='name')field.hidden=!value.trim();
    }
    const rail=doc.querySelector('.cv-rail');
    rail.hidden=false;
    const hasRailContent=[...rail.querySelectorAll('[data-field]')].some(field=>
        !field.closest('[hidden]') && (field.dataset.field==='photo' || field.textContent.trim())
    );
    rail.hidden=!hasRailContent;
    doc.getElementById('cvweb-resume').classList.toggle('cv-no-rail',!hasRailContent);
}
export async function renderedSource(template,draft){
    const doc=await sourceDocument(template);
    updateSourceDocument(doc,draft);
    return '<!doctype html>\n'+doc.documentElement.outerHTML;
}
export async function bootSourcePreview(){
    const template=findTemplate(new URLSearchParams(location.search).get('template'));
    if(!template)throw new Error('Template not found.');
    const html=await renderedSource(template,SAMPLE_CV);
    document.open();
    document.write(html);
    document.close();
}
