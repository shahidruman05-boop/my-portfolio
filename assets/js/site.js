(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const st={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const root=document.documentElement,page=document.body.dataset.page;
/* theme + text size */
const tb=$("#themeBtn");const dark=()=>{const t=root.getAttribute("data-theme");return t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches};
const paint=()=>{tb.setAttribute("aria-pressed",dark());tb.textContent=dark()?"Light":"Dark"};
const sv=st.get("theme");if(sv)root.setAttribute("data-theme",sv);paint();
tb.onclick=()=>{const n=dark()?"light":"dark";root.setAttribute("data-theme",n);st.set("theme",n);paint()};
let size=parseInt(st.get("size")||"1",10);if(![1,2,3].includes(size))size=1;
const ap=()=>{root.setAttribute("data-size",size);st.set("size",size);$("#sd").disabled=size===1;$("#su").disabled=size===3};ap();
$("#sd").onclick=()=>{if(size>1){size--;ap()}};$("#su").onclick=()=>{if(size<3){size++;ap()}};
const mb=$("#menuBtn"),nav=$("#nav");mb.onclick=()=>{mb.setAttribute("aria-expanded",nav.classList.toggle("open"))};
/* cards */
const card=p=>{const i=PROJECTS.indexOf(p);return `<li class="card"><div class="frame t${i%5}"><span class="num"><span>${esc(p.topics[0])}</span><span>0${i+1} / 0${PROJECTS.length}</span></span><img src="${esc(p.image)}" alt="${esc(p.imageAlt)}" loading="lazy"></div><div class="cbody"><p class="meta">${esc(p.date)} · ${esc(p.course)}</p><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p><ul class="tags" aria-label="Topics">${p.topics.map(t=>`<li>${esc(t)}</li>`).join("")}</ul><a class="btn" href="project.html?id=${esc(p.id)}">View project<span class="vh">: ${esc(p.title)}</span></a></div></li>`};
const ul=a=>`<ul class="pl">${a.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`;
if(page==="home"){$("#featured").innerHTML=PROJECTS.slice(0,3).map(card).join("")}
if(page==="projects"){let cur="All projects";const f=$("#filters"),g=$("#grid"),c=$("#count");
 const rf=()=>{f.innerHTML=TOPICS.map(t=>`<button class="fchip" type="button" aria-pressed="${t===cur}" data-t="${esc(t)}">${esc(t)}</button>`).join("")};
 const rg=()=>{const l=PROJECTS.filter(p=>cur==="All projects"||p.topics.includes(cur));c.textContent=l.length===PROJECTS.length?`Showing all ${l.length} projects.`:`Showing ${l.length} of ${PROJECTS.length} projects about ${cur}.`;g.innerHTML=l.length?l.map(card).join(""):`<li class="empty">No projects match this topic yet. Choose “All projects” to see everything.</li>`};
 f.onclick=e=>{const b=e.target.closest("[data-t]");if(!b)return;cur=b.dataset.t;rf();rg();$(`[data-t="${CSS.escape(cur)}"]`,f).focus()};rf();rg()}
if(page==="project"){const id=new URLSearchParams(location.search).get("id"),i=PROJECTS.findIndex(p=>p.id===id),m=$("#pmain");
 if(i<0){document.title="Project not found | Ruman Shahid";m.innerHTML=`<div class="wrap"><p class="empty">We couldn’t find that project. <a href="projects.html">Go back to all projects</a>.</p></div>`}
 else{const p=PROJECTS[i],pr=PROJECTS[i+1],nx=PROJECTS[i-1];document.title=p.title+" | Ruman Shahid";
 m.innerHTML=`<div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a> / <a href="projects.html">Projects</a> / <span aria-current="page">${esc(p.title)}</span></nav>
 <p class="meta">${esc(p.date)} · ${esc(p.course)}</p><h1>${esc(p.title)}</h1><p style="margin-top:1.2rem;font-size:1.25rem">${esc(p.overview)}</p>
 <div class="pgrid"><div><div class="big t${i%5}"><img src="${esc(p.image)}" alt="${esc(p.imageAlt)}"></div><h2>What it does</h2>${ul(p.does)}<h2>Result</h2><p>${esc(p.results)}</p></div>
 <div><div class="panel plum"><h2>Project facts</h2>${p.role?`<p><strong>My part.</strong> ${esc(p.role)}</p>`:""}<p><strong>Team.</strong> ${esc(p.team)}</p><p><strong>Built with.</strong> ${p.tech.map(esc).join(", ")}.</p>${p.links.length?`<div class="links">${p.links.map((l,k)=>`<a class="btn s ${k?"q":""}" style="${k?"color:var(--on-plum);border-color:var(--gold-lit)":"background:var(--gold-lit);border-color:var(--gold-lit);color:#2A1430"}" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)}<span class="vh"> (opens in a new tab)</span></a>`).join("")}</div>`:""}</div>
 <div class="panel rv"><h2>HCI review</h2><div class="w"><h3>What works</h3>${ul(p.works)}</div><div class="i"><h3>What I’d improve</h3>${ul(p.improve)}</div></div></div></div>
 <nav class="pager" aria-label="More projects">${pr?`<a class="btn q" href="project.html?id=${pr.id}">Earlier: ${esc(pr.title)}</a>`:"<span></span>"}${nx?`<a class="btn q" href="project.html?id=${nx.id}">Later: ${esc(nx.title)}</a>`:"<span></span>"}</nav></div>`}}
if(page==="hci"){$("#heur").innerHTML=HEURISTICS.map((h,i)=>`<li><span class="hn" aria-hidden="true">${i+1}</span><div><h3>${esc(h[0])}</h3><p>${esc(h[1])}</p></div>${h[2]?`<a class="btn q s" href="${esc(h[2])}" ${h[2]==="#guide"?'data-g="1"':""}>${esc(h[3])}</a>`:""}</li>`).join("");
 $$("[data-g]").forEach(a=>a.onclick=()=>{$("#guide").open=true})}
/* contact + shared links */
const items=[];if(CONFIG.email)items.push(`<li><strong>Email:</strong> <a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a></li>`);
["github","linkedin"].forEach(k=>{if(CONFIG[k])items.push(`<li><strong>${k==="github"?"GitHub":"LinkedIn"}:</strong> <a href="${esc(CONFIG[k])}" target="_blank" rel="noopener">${esc(CONFIG[k].replace(/^https?:\/\//,""))}<span class="vh"> (opens in a new tab)</span></a></li>`)});
const cl=$("#clist");if(cl)cl.innerHTML=items.join("");
$$("[data-cv]").forEach(a=>a.setAttribute("href",CONFIG.cv));
const form=$("#form");if(form){const S=$("#fstat"),F={name:{e:$("#name"),r:$("#name-err"),c:v=>v.trim()?"":"Enter your name so I know who to reply to."},email:{e:$("#email"),r:$("#email-err"),c:v=>!v.trim()?"Enter your email address so I can reply.":/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())?"":"This doesn’t look like an email address. Check it has an @ and a domain, like name@example.com."},message:{e:$("#message"),r:$("#message-err"),c:v=>v.trim().length>=10?"":"Write at least a short sentence (10 characters or more) so I know what you need."}};
 const show=(f,m)=>{f.r.textContent=m;f.r.hidden=!m;m?f.e.setAttribute("aria-invalid","true"):f.e.removeAttribute("aria-invalid")};
 Object.values(F).forEach(f=>f.e.addEventListener("blur",()=>show(f,f.c(f.e.value))));
 form.onsubmit=e=>{e.preventDefault();S.className="fstat";S.textContent="";let bad=null,n=0;Object.values(F).forEach(f=>{const m=f.c(f.e.value);show(f,m);if(m){n++;bad=bad||f.e}});
  if(bad){S.textContent=`Fix ${n} ${n===1?"field":"fields"} to continue.`;bad.focus();return}
  if(!CONFIG.email){S.textContent="This form can’t send yet because no email address has been set up. Please check back soon.";return}
  const nm=F.name.e.value.trim();location.href=`mailto:${CONFIG.email}?subject=${encodeURIComponent("Portfolio message from "+nm)}&body=${encodeURIComponent(F.message.e.value.trim()+"\n\nFrom: "+nm+" ("+F.email.e.value.trim()+")")}`;
  S.className="fstat ok";S.textContent="Your email app should open with the message ready. Press Send there to finish."}}
$$("img[data-fallback]").forEach(im=>{const f=()=>{im.hidden=true};im.addEventListener("error",f);if(im.complete&&im.naturalWidth===0)f()});
})();
