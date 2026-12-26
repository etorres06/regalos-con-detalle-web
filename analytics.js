/* Analítica opcional: no envía datos hasta tener G-ID válido y enabled:true. */
(function(){
  'use strict';
  const cfg=window.RCD_ANALYTICS||{};
  const enabled=cfg.enabled===true && /^G-[A-Z0-9]{5,20}$/.test(cfg.ga4MeasurementId||'');
  if(enabled){
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){window.dataLayer.push(arguments)};
    window.gtag('js',new Date());
    window.gtag('config',cfg.ga4MeasurementId);
    const script=document.createElement('script');
    script.async=true;
    script.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(cfg.ga4MeasurementId);
    document.head.appendChild(script);
  }
  window.RCD_TRACK_WHATSAPP=function(data){
    if(!enabled || typeof window.gtag!=='function')return;
    const u=new URL(window.location.href);
    const allowed=['instagram','facebook','tiktok','whatsapp','direct','other'];
    const rawSource=(u.searchParams.get('utm_source')||'direct').toLowerCase();
    const source=allowed.includes(rawSource)?rawSource:'other';
    window.gtag('event','whatsapp_click',{
      intent:String(data.intent||'general').slice(0,40),
      product_code:String(data.product_code||'').slice(0,16),
      sector:String(data.sector||'').slice(0,24),
      quantity:Number(data.quantity)||0,
      quote_items:Number(data.quote_items)||0,
      campaign_source:source
    });
  };
})();
