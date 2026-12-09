import Script from "next/script";
import { site } from "@/site.config";

/**
 * - Initializes dataLayer and a single delegated click listener (~0.4 KB, no React needed)
 *   that pushes phone_click / quote_click with a `location` param from [data-track] elements.
 * - Loads GTM with strategy="lazyOnload" only when site.gtmId is set.
 */
const clickScript = `window.dataLayer=window.dataLayer||[];document.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;var a=t.closest('[data-track]');if(a){window.dataLayer.push({event:a.getAttribute('data-track'),location:a.getAttribute('data-location')||''});}var g=t.closest('[data-gallery]');if(g){var k=document.getElementById('gallery-track');if(k){var c=k.firstElementChild;var w=c?c.getBoundingClientRect().width+16:k.clientWidth;k.scrollBy({left:g.getAttribute('data-gallery')==='next'?w:-w,behavior:'smooth'});}}var m=t.closest('details[open] nav a');if(m){m.closest('details').removeAttribute('open');}},true);`;

export default function Tracking() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: clickScript }} />
      {site.gtmId ? (
        <Script id="gtm" strategy="lazyOnload">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${site.gtmId}');`}
        </Script>
      ) : null}
    </>
  );
}
