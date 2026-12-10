import {CV_TEMPLATES} from './cv-templates.js?v=52c7bfa9354ca8c3';

const release=new URL(import.meta.url).searchParams.get('v') || 'development';
const grid=document.getElementById('templateGrid');
const search=document.getElementById('templateSearch');
const layout=document.getElementById('layoutFilter');
const count=document.getElementById('templateCount');
const cards=[];
let visibleLimit=12;
const showMore=document.getElementById('showMoreTemplates');


for (const family of new Map(CV_TEMPLATES.map(template=>[template.layout,template.family]))) {
  const option=document.createElement('option');
  option.value=family[0];
  option.textContent=family[1];
  layout.append(option);
}
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const observer='IntersectionObserver' in window && !reducedMotion.matches
  ? new IntersectionObserver(entries=>{
      for (const entry of entries) {
        if(entry.isIntersecting) {
          entry.target.classList.remove('reveal-pending');
          observer.unobserve(entry.target);
        }
      }
    },{threshold:.05})
  : null;
for (const template of CV_TEMPLATES) {
  const card=document.createElement('article');
  card.className='template-card';
  card.dataset.template=template.id;
  const preview='editor.html?template='+template.id+'&preview=1&v='+encodeURIComponent(release);
  // All sample markup and labels come from the bundled template catalogue.
  card.innerHTML=`
    <a class="template-art" href="${preview}" aria-label="Preview ${template.name}">
      <div class="source-thumb">
        <iframe loading="lazy" src="template-preview.html?template=${template.id}&amp;v=${release}" title="${template.name} sample" tabindex="-1" aria-hidden="true" sandbox="allow-scripts allow-same-origin"></iframe>
      </div>
    </a>
    <div class="card-heading"><span class="card-number">${String(cards.length+1).padStart(3,'0')}</span><h3>${template.name}</h3><span class="color-name"><i style="background:${template.accent}" aria-hidden="true"></i>${template.color}</span></div>
    <p>${template.description}</p>
    <details class="design-credit"><summary>Design credit</summary><a class="source-credit" href="${template.sourceUrl}" target="_blank" rel="noopener noreferrer">Original template source ↗</a></details>
    <div class="card-actions"><a href="${preview}">Preview</a><a class="use-template" href="editor.html?template=${template.id}&amp;v=${release}">Use template <span aria-hidden="true">→</span></a></div>`;

  grid.append(card);
  cards.push({element:card,template});
  if(observer) {
    card.classList.add('reveal-pending');
    observer.observe(card);
  }
}
const previewSizes=new ResizeObserver(entries=>{
  for(const {target} of entries) {
    const frame=target.querySelector('iframe');
    frame.style.transform='scale('+(target.clientWidth/794)+')';
  }
});
for(const stage of document.querySelectorAll('.source-thumb'))previewSizes.observe(stage);
function filterTemplates(reset=true) {
  if(reset)visibleLimit=12;
  const terms=search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let visible=0;
  for(const {element,template} of cards) {
    const text=(template.name+' '+template.description+' '+template.keywords).toLowerCase();
    const matches=(!layout.value || template.layout===layout.value) && terms.every(term=>text.includes(term));
    if(matches)visible++;
    element.hidden=!matches || visible>visibleLimit;
  }
  const filtered=terms.length>0 || !!layout.value;
  count.textContent='Showing '+Math.min(visible,visibleLimit)+' of '+visible+(filtered?' matching templates':'');
  showMore.hidden=visible<=visibleLimit;
  document.getElementById('noTemplates').hidden=visible!==0;
}
search.addEventListener('input',()=>filterTemplates());
layout.addEventListener('change',()=>filterTemplates());
showMore.addEventListener('click',()=>{
  visibleLimit+=12;
  filterTemplates(false);
});
document.getElementById('clearSearch').addEventListener('click',()=>{
  search.value='';
  layout.value='';
  filterTemplates();
  search.focus();
});
filterTemplates();
reducedMotion.addEventListener('change',()=>{
  if(reducedMotion.matches) {
    observer?.disconnect();
    for(const {element} of cards) element.classList.remove('reveal-pending');
  }
});
