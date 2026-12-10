const cooldownKey='cvw_last_print_ad';
const cooldown=3*60*1000;
let lastShown=0;
let active=false;

function recentlyShown() {
  try {lastShown=Math.max(lastShown,Number(localStorage.getItem(cooldownKey))||0);}catch{}
  const elapsed=Date.now()-lastShown;
  return elapsed>=0 && elapsed<cooldown;
}

/** Gate the existing native-print callback without touching the CV document. */
export async function requestPrintAd(print,{name='',trigger=document.activeElement}={}) {
  if(active)return;
  const dialog=document.getElementById('cvwPrintDialog');
  if(!dialog || recentlyShown())return print();
  active=true;
  lastShown=Date.now();
  try {localStorage.setItem(cooldownKey,String(lastShown));}catch{}
  const get=id=>document.getElementById(id);
  const continueButton=get('cvwAdContinue');
  const cancelButton=get('cvwAdCancel');
  const ring=dialog.querySelector('.cvw-countdown');
  const fileName=name.trim().replace(/[\\/:*?"<>|\x00-\x1f]/g,'').slice(0,80)||'My-CV';
  get('cvwAdFile').textContent=fileName+'.pdf · A4';
  get('cvwAdSeconds').textContent='5';
  get('cvwAdAnnouncement').textContent='Print will open in five seconds. Cancel to stay in the editor.';
  continueButton.disabled=true;
  continueButton.textContent='Continue in 5s';
  ring.classList.remove('is-running');
  const origin=trigger instanceof HTMLElement?trigger:null;

  return new Promise(resolve=>{
    let finished=false;
    let timer;
    let deadline;
    const finish=async shouldPrint=>{
      if(finished)return;
      finished=true;
      clearInterval(timer);
      dialog.removeEventListener('cancel',onCancel);
      dialog.removeEventListener('keydown',onKeydown);
      dialog.removeEventListener('close',onClose);
      continueButton.removeEventListener('click',onContinue);
      cancelButton.removeEventListener('click',onCancel);
      ring.classList.remove('is-running');
      dialog.close();
      try {if(shouldPrint)await print();}
      finally {
        active=false;
        if(origin?.isConnected)origin.focus({preventScroll:true});
        resolve();
      }
    };
    const onCancel=event=>{event.preventDefault();void finish(false);};
    const onClose=()=>void finish(false);
    const onContinue=()=>{if(!continueButton.disabled)void finish(true);};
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
    continueButton.addEventListener('click',onContinue);
    cancelButton.addEventListener('click',onCancel);
    dialog.showModal();
    cancelButton.focus();
    // A monotonic deadline avoids extending the countdown when the tab is throttled.
    deadline=performance.now()+5000;
    requestAnimationFrame(()=>{if(!finished)ring.classList.add('is-running');});
    timer=setInterval(()=>{
      const seconds=Math.max(0,Math.ceil((deadline-performance.now())/1000));
      get('cvwAdSeconds').textContent=String(seconds);
      continueButton.textContent=seconds?'Continue in '+seconds+'s':'Continue';
      if(!seconds){continueButton.disabled=false;void finish(true);}
    },100);
  });
}
