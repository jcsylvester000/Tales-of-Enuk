/**
 * Batch 16: the boot script lives here, outside the "use client" settings module. Imported from that
 * module, a server component (the root layout) received a client reference instead of the string, so
 * the pre-paint script on every page was broken and never ran (found while adding the intro film).
 */
export const SETTINGS_KEY = "enuk.settings.v1";

/**
 * Runs before first paint (inlined in <head>) so reduced-motion and CRT choices never flash.
 * Keep it dependency-free and tiny.
 */
export const SETTINGS_BOOT_SCRIPT = `(function(){try{var d=document.documentElement,r=false;try{r=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}var s={};try{s=JSON.parse(localStorage.getItem('${SETTINGS_KEY}')||'{}')||{}}catch(e){}d.dataset.motion=(s.motion==='full'||s.motion==='reduced')?s.motion:(r?'reduced':'full');d.dataset.crt=s.crt===false?'off':'on';d.dataset.bit16=s.bit16===true?'on':'off';d.dataset.gate=s.seenGate===true?'seen':'show'}catch(e){}})();`;
