import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Style_Script } from "next/font/google";
import { SoundToggle } from "@/components/SoundToggle";
import "./globals.css";

// Headings: Anton, condensed to 62% width with fontTools (see public/fonts/Anton-OFL.txt).
const antonCond = localFont({
  src: "./fonts/AntonCondensedAS.woff2",
  variable: "--font-anton-cond",
  display: "swap",
});

// Everything else: Switzer (Fontshare, free for commercial use), as on manogii.vercel.app.
const switzer = localFont({
  src: [
    { path: "./fonts/Switzer-400.woff2", weight: "400" },
    { path: "./fonts/Switzer-500.woff2", weight: "500" },
    { path: "./fonts/Switzer-600.woff2", weight: "600" },
  ],
  variable: "--font-switzer",
  display: "swap",
});

const styleScript = Style_Script({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-style-script",
});

// Vercel sets this to the production domain (including a custom one) at build time.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  title: "Raj Gupta — Full-Stack Developer",
  description:
    "Full-stack developer in Mumbai and software developer intern at ZootechX, building websites, CRMs and automation that ships.",
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: "Raj Gupta — Full-Stack Developer",
    description: "Building websites, CRMs and automation that ships.",
    url: "/",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#e8dcc8",
};

// 1. Hides reveal targets only when scripts run; falls back to visible if the motion layer
//    never reports ready.
// 2. The signature splash, on every load of the homepage (not with a #hash, not for reduced
//    motion). The writing runs in CSS; when the underline's animation ends, the splash holds for
//    a beat and opens by itself. Any key, click, wheel or touch finishes the writing early. The
//    exit flies the signature onto the header logo via CSS variables on <html> (React's markup
//    is never touched).
const motionFlag = `(function(){var d=document.documentElement;d.classList.add('js-motion');setTimeout(function(){if(!d.classList.contains('motion-ready'))d.classList.remove('js-motion')},4500);

// One of the site's own scripts failed to download (patchy signal, or a new version was just
// published): reload once.
addEventListener('error',function(e){var t=e.target;if(t&&t.tagName==='SCRIPT'&&/_next/.test(t.src)){try{if(!sessionStorage.getItem('retry')){sessionStorage.setItem('retry','1');location.reload()}}catch(x){}}},true);
addEventListener('load',function(){setTimeout(function(){try{if(window.__hydrated)sessionStorage.removeItem('retry')}catch(x){}},3000)});
// A refresh always opens at the top. The browser puts the old scroll position back shortly after
// this runs (setting history.scrollRestoration here is already too late), so until the visitor
// scrolls or taps, or the page has settled, any such jump is undone. A #section left in the
// address by the menu is dropped. Shared #section links and the back button work as usual.
try{var nav=performance.getEntriesByType('navigation')[0];if(nav&&nav.type==='reload'){if(location.hash)history.replaceState(null,'',location.pathname+location.search);
var acts=['wheel','touchstart','keydown','pointerdown'],top=function(){if(scrollY>0)scrollTo(0,0)},stop=function(){removeEventListener('scroll',top);acts.forEach(function(n){removeEventListener(n,stop)})};
addEventListener('scroll',top);acts.forEach(function(n){addEventListener(n,stop,{passive:true})});addEventListener('load',function(){setTimeout(stop,2000)})}}catch(e){}
var show=false;try{show=location.pathname==='/'&&!location.hash&&!matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
if(!show)return;d.classList.add('is-splash');var state=0,t1;
function open(hold){if(state)return;state=1;clearTimeout(t1);removeEventListener('animationend',onEnd,true);setTimeout(exit,hold)}
function done(){d.classList.remove('is-splash','is-splash-exit','is-splash-skip');window.dispatchEvent(new Event('splash:done'))}
function exit(){
var svg=document.querySelector('.splash-sig'),logo=document.querySelector('[data-logo]');
if(svg&&logo){var r=svg.getBoundingClientRect(),h=logo.getBoundingClientRect(),f=parseFloat(getComputedStyle(logo).fontSize)/480,vb=svg.viewBox.baseVal,k=f*vb.width/r.width;
d.style.setProperty('--sig-x',(h.left+f*vb.x-r.left)+'px');d.style.setProperty('--sig-y',(h.top+f*vb.y-r.top)+'px');d.style.setProperty('--sig-k',k)}
d.classList.add('is-splash-exit');setTimeout(done,880)}
function onEnd(e){var t=e.target;if(t&&t.classList&&t.classList.contains('sig-underline'))open(450)}
addEventListener('animationend',onEnd,true);t1=setTimeout(function(){open(0)},6000);
['wheel','touchstart','keydown','pointerdown'].forEach(function(n){addEventListener(n,function(){if(state===0){d.classList.add('is-splash-skip');open(200)}},{passive:true})})})();`;

// Runs as soon as the HTML has arrived, without waiting for the site's scripts, which can take
// many seconds on a weak phone signal. window.__page() is safe to call again: components/Motion.tsx
// does so after client-side navigations.
// - [data-reveal] elements get data-inview when they scroll in (CSS does the animation).
// - video[data-clip]: poster and file are attached when the clip is near (phones get the lighter
//   "-m" file); it plays from the start in view and pauses out of view. With reduced motion it
//   stays on the poster. The tile's outer frame is what gets watched: the video itself is clipped
//   to nothing until its curtain opens, so it would only count as near once already on screen.
//   A request that got no answer at all within 9 seconds is sent again, up to three times.
const pageScript = `(function(){var d=document.documentElement,mm=function(q){return matchMedia(q).matches},still=mm('(prefers-reduced-motion: reduce)'),phone=mm('(max-width: 767px)');
if(!('IntersectionObserver' in window)){d.classList.remove('js-motion');return}
var reveal=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.setAttribute('data-inview','');reveal.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px',threshold:.01});
function attach(v){if(!v.poster)v.poster=v.dataset.poster;if(!still&&!v.getAttribute('src')){v.src=phone?v.dataset.clip.replace(/\\.mp4$/,'-m.mp4'):v.dataset.clip;watch(v,0)}}
function watch(v,n){setTimeout(function(){if(v.readyState||n>2)return;v.load();resume(v);watch(v,n+1)},9000)}
function resume(v){if(v.__in&&v.paused&&!still){var p=v.play();if(p)p.catch(function(){})}}
var near=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){near.unobserve(e.target);attach(e.target.__v)}})},{rootMargin:'1000px 0px'});
var view=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target.__v;v.__in=e.isIntersecting;if(!v.__in){v.pause();return}attach(v);if(v.currentTime)v.currentTime=0;resume(v)})},{threshold:.3});
window.__page=function(){document.querySelectorAll('[data-reveal]:not([data-inview])').forEach(function(el){reveal.observe(el)});
document.querySelectorAll('video[data-clip]').forEach(function(v){if(v.__on)return;v.__on=1;v.muted=true;var box=v.closest('[data-reveal]')||v;box.__v=v;near.observe(box);view.observe(box);v.addEventListener('canplay',function(){resume(v)})});d.classList.add('motion-ready')};
window.__page()})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${antonCond.variable} ${switzer.variable} ${styleScript.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
      </head>
      <body>
        {children}
        <SoundToggle />
        <script dangerouslySetInnerHTML={{ __html: pageScript }} />
      </body>
    </html>
  );
}
