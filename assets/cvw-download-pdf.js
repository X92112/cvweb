const release=new URL(import.meta.url).searchParams.get('v') || 'development';
let libraries;
function loadScript(file,ready) {
  if(ready())return Promise.resolve();
  return new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.src=new URL(file+'?v='+encodeURIComponent(release),import.meta.url).href;
    script.onload=()=>ready()?resolve():reject(new Error('PDF library unavailable'));
    script.onerror=()=>{script.remove();reject(new Error('PDF library could not load'));};
    document.head.append(script);
  });
}
function loadLibraries() {
  return libraries ||= Promise.all([
    loadScript('html2canvas.min.js',()=>!!window.html2canvas),
    loadScript('jspdf.umd.min.js',()=>!!window.jspdf?.jsPDF)
  ]).catch(error=>{libraries=null;throw error;});
}

export async function createCVPDF(source,{name='',progress=()=>{}}={}) {
  const width=186*96/25.4;
  const pageHeight=273*96/25.4;
  const clone=document.createElement('iframe');
  clone.title='Preparing PDF';clone.setAttribute('aria-hidden','true');
  clone.style.cssText=`position:fixed;left:0;top:0;width:${width}px;height:${pageHeight}px;border:0;opacity:0;pointer-events:none;z-index:-1`;
  // Only the isolated CV is copied, never the editor, Google scripts or ads.
  const copy=source.documentElement.cloneNode(true);
  copy.querySelectorAll('script').forEach(script=>script.remove());
  let printStyles='';
  for(const sheet of source.styleSheets) {
    for(const rule of sheet.cssRules) {
      if(rule.type===CSSRule.MEDIA_RULE && /\bprint\b/.test(rule.conditionText))
        printStyles += [...rule.cssRules].map(rule=>rule.cssText).join('\n');
    }
  }
  const style=document.createElement('style');
  style.textContent=printStyles+`\nhtml,body{width:${width}px!important;max-width:none!important;margin:0!important;padding:0!important}`;
  copy.querySelector('head').append(style);
  // Snapshot before loading libraries so later editor changes cannot alter this export.
  await loadLibraries();
  try {
    await new Promise((resolve,reject)=>{
      clone.onload=resolve;clone.onerror=reject;
      clone.srcdoc='<!doctype html>'+copy.outerHTML;
      document.body.append(clone);
    });
    const doc=clone.contentDocument;
    await doc.fonts.ready;
    await Promise.all([...doc.images].map(image=>image.decode()));
    const resume=doc.getElementById('cvweb-resume');
    const height=Math.ceil(resume.getBoundingClientRect().height);
    const lines=[];
    const walker=doc.createTreeWalker(resume,NodeFilter.SHOW_TEXT);
    while(walker.nextNode()) {
      if(!walker.currentNode.textContent.trim())continue;
      const range=doc.createRange();range.selectNodeContents(walker.currentNode);
      for(const rect of range.getClientRects())if(rect.height)lines.push({top:rect.top,bottom:rect.bottom});
    }
    for(const image of doc.images){const rect=image.getBoundingClientRect();lines.push({top:rect.top,bottom:rect.bottom});}
    const pdf=new window.jspdf.jsPDF({unit:'mm',format:'a4',compress:true});
    pdf.setProperties({title:(name.trim() || 'Your CV')+' — CV',creator:'CV.WEB'});
    let offset=0,page=0;
    while(offset<height) {
      let end=Math.min(height,offset+pageHeight);
      // Keep text lines and portraits intact at page boundaries.
      for(let attempt=0;attempt<20;attempt++) {
        const crossing=lines.filter(line=>line.top<end && line.bottom>end && line.top>offset+8);
        if(!crossing.length || end===height)break;
        end=Math.floor(Math.min(...crossing.map(line=>line.top)))-1;
      }
      if(end<=offset)throw new Error('Could not paginate CV');
      progress('Preparing PDF page '+(page+1)+'…');
      const canvas=await window.html2canvas(doc.body,{
        x:0,y:offset,width,height:Math.ceil(end-offset),scale:2,
        windowWidth:Math.ceil(width),windowHeight:Math.ceil(pageHeight),
        scrollX:0,scrollY:0,backgroundColor:'#ffffff',logging:false
      });
      if(page++)pdf.addPage();
      pdf.addImage(canvas.toDataURL('image/jpeg',.95),'JPEG',12,12,186,(end-offset)*186/width);
      canvas.width=canvas.height=1;
      offset=end;
    }
    const filename=(name.trim().replace(/[\\/:*?"<>|\x00-\x1f]/g,'').slice(0,80)||'My-CV')+'.pdf';
    return {blob:pdf.output('blob'),filename};
  } finally {clone.remove();}
}

export function offerPDF({blob,filename},container) {
  const url=URL.createObjectURL(blob);
  const link=document.createElement('a');
  link.href=url;link.download=filename;link.textContent='Save '+filename;
  const open=document.createElement('a');
  open.href=url;open.target='_blank';open.rel='noopener';open.textContent='Open PDF';
  const hint=document.createElement('p');
  hint.textContent='On iPhone or iPad, open the PDF and use Share → Save to Files. This download is image-based; use Print / Save PDF for selectable text.';
  container.replaceChildren(link,open,hint);container.hidden=false;
  link.click();
  return ()=>{URL.revokeObjectURL(url);container.replaceChildren();container.hidden=true;};
}
