document.getElementById("year").textContent=new Date().getFullYear();
const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");revealObserver.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>revealObserver.observe(el));
if(matchMedia("(hover:hover)").matches&&!matchMedia("(prefers-reduced-motion:reduce)").matches){
 document.querySelectorAll("[data-tilt]").forEach(el=>{const m=+el.dataset.tilt;
  el.addEventListener("mousemove",e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform="perspective(900px) rotateY("+x*m+"deg) rotateX("+-y*m+"deg) translateZ(8px)"});
  el.addEventListener("mouseleave",()=>{el.style.transform=""});});
}
fetch("https://api.github.com/repos/jaiswalprakash/my-khata-nepal-releases/releases/latest",{headers:{Accept:"application/vnd.github+json"}}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(rel=>{
 const a=rel.assets||[],f={windows:a.find(x=>/^(?:My-khataBahi|My-Khata-Nepal)-Setup-.+\.exe$/.test(x.name)),arm64:a.find(x=>/^(?:My-khataBahi|My-Khata-Nepal)-.+-arm64\.dmg$/.test(x.name)),x64:a.find(x=>/^(?:My-khataBahi|My-Khata-Nepal)-.+-x64\.dmg$/.test(x.name))};
 Object.keys(f).forEach(k=>{if(f[k])document.querySelectorAll("[data-dl="+k+"]").forEach(l=>l.href=f[k].browser_download_url)});
 document.getElementById("download-status").textContent=(f.windows&&f.arm64&&f.x64)?"Latest published release: "+rel.tag_name:"Some downloads are unavailable. Use the release page to see all files.";
}).catch(()=>{document.getElementById("download-status").textContent="Direct downloads are temporarily unavailable. Use the release page."});

(function(){const h=document.querySelector(".hero");if(!h||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
h.addEventListener("mousemove",e=>{const x=(e.clientX/innerWidth-.5)*2;h.querySelectorAll(".ly").forEach(l=>{l.style.transform="translateX("+(-x*l.dataset.d)+"px)"})});
const flags=h.querySelectorAll(".pf");
const kick=(f,ms=900)=>{f.classList.add("gust");clearTimeout(f._t);f._t=setTimeout(()=>f.classList.remove("gust"),ms)};
flags.forEach(f=>f.addEventListener("mouseenter",()=>kick(f,950)));
setInterval(()=>{if(document.hidden)return;flags.forEach((f,i)=>setTimeout(()=>kick(f,700),i*28))},5500);})();

