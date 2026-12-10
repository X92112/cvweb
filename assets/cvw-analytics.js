// Page-level visitor analytics only. Never read CV fields or browser drafts.
(() => {
  if(window.top!==window || location.hostname!=='x92112.github.io' || window.__cvwAnalytics)return;
  window.__cvwAnalytics=true;
  const id='G-RPJ5WW29MS';
  window.dataLayer=window.dataLayer || [];
  window.gtag=window.gtag || function(){window.dataLayer.push(arguments);};
  let referrer='';
  try {referrer=new URL(document.referrer).origin+'/';}catch {}
  const settings={
    send_page_view:true,
    page_location:location.origin+location.pathname,
    page_title:location.pathname.endsWith('/editor.html')?'CV.WEB — CV editor':'CV.WEB — Home',
    page_referrer:referrer,
    allow_google_signals:false,
    allow_ad_personalization_signals:false
  };
  // Apply global values before initialization, including migrated Google tags
  // that initialize without waiting for an on-page config command.
  window.gtag('set',settings);
  window.gtag('js',new Date());
  window.gtag('config',id,settings);
  const tag=document.createElement('script');
  tag.async=true;
  tag.src='https://www.googletagmanager.com/gtag/js?id='+id;
  document.head.append(tag);
})();
