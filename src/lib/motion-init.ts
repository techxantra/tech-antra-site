/** Storage key for the site-wide "pause motion" preference. */
export const MOTION_KEY = "tx-motion";

/** Inline script for <head>: restores a saved "pause motion" choice before first paint. */
export const motionInitScript = `try{if(localStorage.getItem("${MOTION_KEY}")==="paused")document.documentElement.dataset.motion="paused"}catch(e){}`;
