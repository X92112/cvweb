// Per-tab print snapshots preserve a CV across Google's navigation delay.
// The normal draft and its storage format stay unchanged. No CV data enters URLs.
const storageKey='cvw.print.snapshots.v1';
const lifetime=24*60*60*1000;
const valid=entry=>entry && typeof entry.id==='string' && Number.isFinite(entry.created) &&
  entry.created<=Date.now() && Date.now()-entry.created<lifetime &&
  entry.draft && typeof entry.draft==='object' && !Array.isArray(entry.draft);

export function createPrintSnapshot(draft) {
  try {
    const value=JSON.parse(sessionStorage.getItem(storageKey));
    const snapshots=Array.isArray(value)?value.filter(valid):[];
    const id=crypto.randomUUID();
    snapshots.push({id,created:Date.now(),draft});
    sessionStorage.setItem(storageKey,JSON.stringify(snapshots.slice(-5)));
    return id;
  } catch {return null;}
}

export function readPrintSnapshot(id) {
  try {
    const snapshots=JSON.parse(sessionStorage.getItem(storageKey));
    return Array.isArray(snapshots)?snapshots.find(entry=>valid(entry) && entry.id===id)?.draft || null:null;
  } catch {return null;}
}
