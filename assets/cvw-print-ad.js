let active=false;

/** Google may serve a vignette on this genuine navigation. It owns the ad's
 * duration and closing controls; the application does not time or embed it. */
export function requestPrintAd(print,{name='',trigger=document.activeElement,prepareNavigation}={}) {
  const params=new URLSearchParams(location.search);
  if(params.get('preview')==='1' && params.get('print')==='1')return print();
  if(active)return;
  const dialog=document.getElementById('cvwPrintDialog');
  const template=document.getElementById('cvFrame')?.dataset.template;
  if(!dialog || !template || typeof dialog.showModal!=='function')return print();
  const snapshot=prepareNavigation?.();
  if(!snapshot)return print();
  active=true;
  const get=id=>document.getElementById(id);
  const continueLink=get('cvwAdContinue');
  const cancelButton=get('cvwAdCancel');
  const destination=new URL('editor.html',location.href);
  destination.searchParams.set('template',template);
  destination.searchParams.set('preview','1');
  destination.searchParams.set('print','1');
  destination.searchParams.set('printDraft',snapshot);
  if(params.has('v'))destination.searchParams.set('v',params.get('v'));
  continueLink.href=destination.href;
  const fileName=name.trim().replace(/[\\/:*?"<>|\x00-\x1f]/g,'').slice(0,80)||'My-CV';
  get('cvwAdFile').textContent=fileName+'.pdf · A4';
  get('cvwAdAnnouncement').textContent='Continue to your print preview, or cancel to keep editing.';
  const origin=trigger instanceof HTMLElement?trigger:null;
  return new Promise(resolve=>{
    let finished=false;
    let closeTask;
    const finish=(restoreFocus=true)=>{
      if(finished)return;
      finished=true;
      clearTimeout(closeTask);
      dialog.removeEventListener('cancel',onCancel);
      dialog.removeEventListener('keydown',onKeydown);
      dialog.removeEventListener('close',onClose);
      continueLink.removeEventListener('click',onContinue);
      continueLink.removeEventListener('auxclick',onContinue);
      cancelButton.removeEventListener('click',onCancel);
      dialog.close();
      active=false;
      if(restoreFocus && origin?.isConnected)origin.focus({preventScroll:true});
      resolve();
    };
    const onCancel=event=>{event.preventDefault();finish();};
    const onClose=()=>finish();
    const onContinue=event=>{
      if(event.button===1 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
        // A new tab may not inherit this tab's private session snapshot.
        event.preventDefault();finish(false);void print();return;
      }
      if(event.button!==0)return;
      // Preserve the real click/default navigation for Google's tag. Close our
      // native modal after click propagation so Google's controls aren't inert.
      // This task neither times nor dismisses Google's ad.
      closeTask=setTimeout(()=>finish(false),0);
    };
    const onKeydown=event=>{
      if(event.key!=='Tab')return;
      const controls=[...dialog.querySelectorAll('button:not(:disabled),a[href],input:not(:disabled),[tabindex="0"]')].filter(element=>element.getClientRects().length);
      const first=controls[0],last=controls.at(-1);
      if(!first){event.preventDefault();return;}
      if(event.shiftKey && (document.activeElement===first || !controls.includes(document.activeElement))) {
        event.preventDefault();last.focus();
      } else if(!event.shiftKey && (document.activeElement===last || !controls.includes(document.activeElement))) {
        event.preventDefault();first.focus();
      }
    };
    dialog.addEventListener('cancel',onCancel);
    dialog.addEventListener('close',onClose);
    dialog.addEventListener('keydown',onKeydown);
    continueLink.addEventListener('click',onContinue);
    continueLink.addEventListener('auxclick',onContinue);
    cancelButton.addEventListener('click',onCancel);
    dialog.showModal();
    cancelButton.focus();
  });
}
