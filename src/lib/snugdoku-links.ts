/**
 * Snugdoku ad link: /snugdoku/?s=<source> sends phones to their store; the page stays behind it, so it is what people see when
 * they close the store. Same idea as lingrid-links.ts, with one difference: WITHOUT a known ?s= nothing redirects, because the
 * app and the store listings link to this page as Snugdoku's website.
 */
import { APP_STORE_PROVIDER_TOKEN, SOURCES } from "@/lib/lingrid-links";

const PATH = "/snugdoku";
export const APP_STORE_URL = "https://apps.apple.com/app/snugdoku/id6823904798";
export const PLAY_URL = "https://play.google.com/store/apps/details?id=com.beyda.snugpath";

/**
 * Inline script for /snugdoku/ ONLY (the path check makes it a no-op elsewhere). Puts the source on the store buttons, then, once
 * the page is complete (an in-app browser that hands the store link to another app must not be left with half a page), opens the
 * store on iPhone, iPad and Android. No cookies, storage, network requests or third-party code.
 */
export const snugdokuScript = `(function(){
if(location.pathname.replace(/\\/+$/,"")!==${JSON.stringify(PATH)})return;
var s="";try{s=new URLSearchParams(location.search).get("s")||""}catch(e){}
if(${JSON.stringify(SOURCES)}.indexOf(s)<0)return;
var ios="https://apps.apple.com/app/apple-store/id6823904798?pt=${APP_STORE_PROVIDER_TOKEN}&ct="+s+"&mt=8";
var and=${JSON.stringify(PLAY_URL)}+"&referrer="+encodeURIComponent("utm_source="+s+"&utm_medium=social&utm_campaign=launch");
var ua=navigator.userAgent||"";
var isIos=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
var to=isIos?ios:/Android/.test(ua)?and:"";
document.addEventListener("DOMContentLoaded",function(){
[[${JSON.stringify(APP_STORE_URL)},ios],[${JSON.stringify(PLAY_URL)},and]].forEach(function(p){
var a=document.querySelectorAll('a[href="'+p[0]+'"]');for(var i=0;i<a.length;i++)a[i].setAttribute("href",p[1])});
if(!to)return;
var gone=0;function go(){if(!gone){gone=1;location.replace(to)}}
setTimeout(go,1200);
if(document.readyState==="complete")setTimeout(go,50);else addEventListener("load",function(){setTimeout(go,50)});
});
})();`;
