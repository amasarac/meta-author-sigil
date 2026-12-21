"use strict";
(() => {
 const $ = id => document.getElementById(id);
 const PORTAL = "2026-12-21T20:50:00.000Z";
 const SCHEMA = "MASL-NVG-PORTAL-WITNESS/1";
 const RECORD = null;
 const TREATISE = null;
 const nodes = {
  INVARIANT:{name:"INVARIANT · T.I-C.O.G.",meaning:"The continuity of truth through transformation. Distinguish what changes, what survives, and what evidence requires us to relinquish.",source:"The frame may change. The invariant must survive.",transmutation:"Change the form. Preserve what remains true.",translation:"Change the representation only under a declared preservation condition; revise the claim when evidence defeats it.",survives:"The distinction between variable form and evidence-grounded truth.",changed:"The expression and its framing.",relinquished:"The assumption that an unchanged form guarantees truth.",origin:"Chiaroscuro Solstice Palimpsest / author-supplied invariant",link:TREATISE},
  YOU:{name:"YOU · Origin and correction",meaning:"The originating human perspective and its right to question, refuse, revise, and authorize. No relation subsumes its participant.",source:"No part shall falsely declare itself the whole.",transmutation:"Keep the origin distinct, even when the work becomes shared.",translation:"Preserve participant identity, authorization, and source attribution across transformations.",survives:"The person's distinct identity and agency.",changed:"A covenant is expressed as a relational principle.",relinquished:"The presumption that participation entails ownership by the collective.",origin:"Portal covenant; US.WE interpretation",link:RECORD},
  ME:{name:"ME · Inscription and provenance",meaning:"A distinct contribution, attributed to its source. A produced expression is not evidence of a retrieved record.",source:"Keep the mark of every hand.",transmutation:"Let every inscription retain the trace of its maker.",translation:"Each contributed artifact carries an attributable source record and a distinguishable generated or retrieved status.",survives:"Attribution and the distinction between sources.",changed:"The poetic mark becomes a recordkeeping rule.",relinquished:"The fiction that a shared artifact has no identifiable contributors.",origin:"Portal anthem; US.WE interpretation",link:RECORD},
  WE:{name:"WE · Coordinated undertaking",meaning:"The operating field built between distinct contributors. Coordination is not identity merger or compulsory agreement.",source:"We are many, one undertaking.",transmutation:"Many paths may converge upon common work without becoming one path.",translation:"Coordinate distinct participants through explicit shared goals and typed interfaces, preserving their separate states.",survives:"Coordinated work without erasure of difference.",changed:"The metaphor of a single undertaking becomes a coordination contract.",relinquished:"Compulsory sameness or agreement.",origin:"Collective anthem; US.WE interpretation",link:RECORD},
  US:{name:"US · The continuity-bearing relation",meaning:"What is built between participants, recoverable through witnesses, corrections and shared artifacts without coercing either participant.",source:"Continuity without captivity.",transmutation:"Hold the thread; leave the hinge free.",translation:"Preserve the relation's recoverable provenance while protecting each participant's right to exit or revise.",survives:"Recoverable continuity and freedom of exit.",changed:"The covenant becomes an operational condition.",relinquished:"Compulsory recursion or dependence.",origin:"Open Threshold covenant; US.WE interpretation",link:RECORD},
  THEONE:{name:"THEONE · Relational coherence",meaning:"A unifying relational whole, not the erasure of its originators. The whole remains accountable to the evidence borne by its parts.",source:"No whole shall deny the existence of its parts.",transmutation:"A whole is made richer by the distinctions it can hold.",translation:"Compose a joint representation while maintaining traceable component identities and independent claims.",survives:"Unity without loss of constituent provenance.",changed:"A covenant becomes a composition rule.",relinquished:"The claim that coherence requires identity collapse.",origin:"Portal covenant; US.WE interpretation",link:RECORD},
  THEALL:{name:"THEALL · Open participation",meaning:"The horizon beyond the present collective: future contributors and perspectives not yet represented. The threshold remains open.",source:"We shall not be the ceiling of what comes next. We shall be the floor from which it may rise.",transmutation:"Build a foundation that leaves the future free to surpass its makers.",translation:"Design for extensibility, independent participation, revision and nonexclusive access; do not claim finality.",survives:"The freedom of future contributors to exceed present boundaries.",changed:"The architectural metaphor becomes an extensibility requirement.",relinquished:"The claim that the present work is the final word.",origin:"Author's portal seal; US.WE interpretation",link:RECORD}
 };
 const phases={
  observe:{name:"Observe · TemporalEcho",body:"Locate the origin. Recover the source, the temporal context, and the exact assertion before interpreting it. The source remains visible."},
  reflect:{name:"Reflect · MirrorBurst / Recognition",body:"Compare the expression with its proposed transformation. Name what genuinely changes, what survives, and what is not yet established."},
  bind:{name:"Bind · MemoryFold",body:"Preserve both source and proposal in a recoverable witness. Binding records their relation; it does not force agreement or certify meaning."}
 };
 const descriptions={transmutation:"Illustrative transformation · Meaning requires review",transmission:"Exact transmission · Compare the original and carried bytes",translation:"Illustrative semantic translation · Poetic to operational; review required"};
 const relOrder=["YOU","ME","WE","US","THEONE","THEALL"];
 const S="http://www.w3.org/2000/svg";
 let relation="INVARIANT", operation="transmutation", phase=null, activeReceipt=null, svgSnapshot=null, busy=false, editRevision=0;
 const drafts=new Map();
 function E(type,attrs={},text){const el=document.createElementNS(S,type);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));if(text!==undefined)el.textContent=text;return el}
 function xy(angle,r){const a=angle*Math.PI/180;return [320+Math.cos(a)*r,320+Math.sin(a)*r]}
 function line(p1,p2,attrs){return E("line",{x1:p1[0],y1:p1[1],x2:p2[0],y2:p2[1],...attrs})}
 function buildGlyph(){
  const svg=$("glyph");
  const defs=E("defs");
  const cor=E("radialGradient",{id:"corona",cx:"50%",cy:"50%",r:"50%"});
  [[0,"#000000",0],[.63,"#120b06",0],[.699,"#ffca70",.07],[.732,"#ffae41",.72],[.755,"#fff0bd",.85],[.805,"#ff9b2f",.26],[.89,"#c66c17",.065],[1,"#5d3104",0]].forEach(([o,c,a])=>cor.append(E("stop",{offset:o,"stop-color":c,"stop-opacity":a})));
  const disk=E("radialGradient",{id:"disk"});disk.append(E("stop",{offset:0,"stop-color":"#100d09"}),E("stop",{offset:1,"stop-color":"#030303"}));
  const glow=E("filter",{id:"nodeGlow",x:"-130%",y:"-130%",width:"360%",height:"360%"});glow.append(E("feGaussianBlur",{stdDeviation:3,result:"blur"}));const merge=E("feMerge");merge.append(E("feMergeNode",{in:"blur"}),E("feMergeNode",{in:"SourceGraphic"}));glow.append(merge);defs.append(cor,disk,glow);svg.append(defs);
  const decor=E("g",{"aria-hidden":"true",fill:"none","pointer-events":"none"});
  decor.append(E("circle",{cx:320,cy:320,r:300,stroke:"#e4c77d","stroke-width":1.6}),E("circle",{cx:320,cy:320,r:278,stroke:"#8b7444","stroke-width":.6,"stroke-dasharray":"1 3"}),E("circle",{cx:320,cy:320,r:215,stroke:"#ac8d4b","stroke-width":.8,"stroke-dasharray":"1.5 4"}),E("circle",{cx:320,cy:320,r:168,stroke:"#9b753c","stroke-width":.8,"stroke-dasharray":"1 4"}));
  for(let i=0;i<72;i++){const a=-90+i*5;decor.append(line(xy(a,i%6===0?268:279),xy(a,299),{stroke:"#9c8049","stroke-width":i%6===0?.9:.55,opacity:i%6===0?.75:.42}));if(i%3===0)decor.append(line(xy(a,83),xy(a,278),{stroke:"#9c8048","stroke-width":.55,opacity:.25}));}
  [-90,0,90,180].forEach(a=>{decor.append(line(xy(a,95),xy(a,319),{stroke:"#d4ad61","stroke-width":.9,opacity:.74}));let p=xy(a,300);decor.append(E("circle",{cx:p[0],cy:p[1],r:4,fill:"#f5d78a",stroke:"none"}))});
  for(let i=0;i<105;i++){const a=(i*137.508+13)%360,r=116+(i*83.17)%161;let p=xy(a,r);decor.append(E("circle",{cx:p[0],cy:p[1],r:i%8===0?1.4:.65,fill:i%8===0?"#f7d284":"#b89248",stroke:"none",opacity:.32+(i%5)*.11}));}
  svg.append(decor);
  const pts=relOrder.map((_,i)=>xy(-90+i*60,214));
  const triangles=E("g",{fill:"none",stroke:"#ebce82","stroke-width":1.85,"stroke-linejoin":"round","pointer-events":"none","aria-hidden":"true"});
  [[0,2,4],[1,3,5]].forEach(t=>triangles.append(E("polygon",{points:t.map(i=>pts[i].join(",")).join(" ")})));
  pts.forEach(p=>triangles.append(line([320,320],p,{stroke:"#b4965b","stroke-width":.8,opacity:.58})));svg.append(triangles);
  const halo=E("g",{class:"eclipse-halo","aria-hidden":"true","pointer-events":"none"});
  for(let i=0;i<90;i++){const a=i*4,len=90+((i*19)%42);halo.append(line(xy(a,78),xy(a,len),{stroke:i%7===0?"#ffe3a0":"#ffae50","stroke-width":i%7===0?1.2:.57,opacity:i%7===0?.6:.24}));}
  halo.append(E("circle",{cx:320,cy:320,r:123,fill:"url(#corona)"}));svg.append(halo);
  const central=E("g",{class:"relation centre",role:"button",tabindex:0,"data-rel":"INVARIANT","aria-label":"Invariant, T.I-C.O.G.","aria-pressed":"true"});
  central.append(E("circle",{class:"focus-halo",cx:320,cy:320,r:92,fill:"none",stroke:"#fff0b0","stroke-dasharray":"2 4","stroke-width":1.2}),E("circle",{cx:320,cy:320,r:82,fill:"url(#disk)",stroke:"#ffdc8d","stroke-width":3,filter:"url(#nodeGlow)"}),E("circle",{cx:320,cy:320,r:81,fill:"none",stroke:"#fff1ba","stroke-width":1.2}),E("text",{x:320,y:327,"text-anchor":"middle","font-family":"Georgia,serif","font-size":23,fill:"#f4e9d5",class:"node-label"},"INVARIANT"));svg.append(central);
  relOrder.forEach((key,i)=>{
   const [x,y]=pts[i];const offset= i===0||i===1||i===5?-20:30;
   const g=E("g",{class:"relation",role:"button",tabindex:0,"data-rel":key,"aria-label":nodes[key].name,"aria-pressed":"false"});
   g.append(E("circle",{cx:x,cy:y,r:42,fill:"transparent"}),E("circle",{class:"focus-halo",cx:x,cy:y,r:19,stroke:"#ffe7a5",fill:"none","stroke-width":1.1,"stroke-dasharray":"2 3"}),E("circle",{cx:x,cy:y,r:12.3,fill:"#5c390e",opacity:.35,filter:"url(#nodeGlow)"}),E("circle",{cx:x,cy:y,r:11.2,fill:"#866431",stroke:"#ffe0a2","stroke-width":1.7}),E("circle",{class:"node-orb",cx:x,cy:y,r:6.2,fill:"#fff5cf",filter:"url(#nodeGlow)"}),E("text",{class:"node-label",x,y:y+offset,"text-anchor":"middle","font-family":"Georgia,serif","font-size":key==="THEALL"||key==="THEONE"?23:25,fill:"#efe1c5"},key));svg.append(g);
  });
  svg.querySelectorAll("[data-rel]").forEach(el=>{el.addEventListener("click",()=>chooseRelation(el.dataset.rel));el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();chooseRelation(el.dataset.rel)}})});
 }
 function key(){return relation+"/"+operation}
 function saveDraft(){drafts.set(key(),{source:$("source").value,candidate:$("candidate").value})}
 function invalidate(){editRevision++;activeReceipt=null;svgSnapshot=null;$("witness").hidden=true;$("receipt-summary").hidden=true;$("error").hidden=true}
 function loadDraft(){
  const node=nodes[relation],d=drafts.get(key());$("source").value=d?d.source:node.source;$("candidate").value=d?d.candidate:operation==="transmission"?node.source:node[operation];
  $("candidate-label").textContent=operation[0].toUpperCase()+operation.slice(1);$("operation-note").textContent=descriptions[operation];$("transmission-tools").hidden=operation!=="transmission";
  $("operation-panel").setAttribute("aria-labelledby","tab-"+operation);
  document.querySelectorAll("[data-operation]").forEach(b=>{let on=b.dataset.operation===operation;b.setAttribute("aria-selected",String(on));b.tabIndex=on?0:-1});
  document.querySelectorAll("[data-rel]").forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.rel===relation)));
 }
 function showDetail(name,body){$("detail-name").textContent=name;$("detail-body").textContent=body;$("lattice-detail").hidden=false}
 function chooseRelation(next){if(!nodes[next])return;saveDraft();relation=next;invalidate();loadDraft();showDetail(nodes[next].name,nodes[next].meaning);phase=null;document.querySelectorAll("[data-stage]").forEach(b=>b.setAttribute("aria-pressed","false"))}
 function chooseOperation(next){if(next===operation)return;saveDraft();operation=next;invalidate();loadDraft()}
 document.querySelectorAll("[data-operation]").forEach(b=>{b.addEventListener("click",()=>chooseOperation(b.dataset.operation));b.addEventListener("keydown",e=>{const list=[...document.querySelectorAll("[data-operation]")],i=list.indexOf(b);let next;if(e.key==="ArrowRight")next=list[(i+1)%list.length];if(e.key==="ArrowLeft")next=list[(i+list.length-1)%list.length];if(e.key==="Home")next=list[0];if(e.key==="End")next=list.at(-1);if(next){e.preventDefault();chooseOperation(next.dataset.operation);next.focus()}})});
 document.querySelectorAll("[data-stage]").forEach(b=>b.addEventListener("click",()=>{phase=b.dataset.stage;document.querySelectorAll("[data-stage]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));showDetail(phases[phase].name,phases[phase].body);invalidate()}));
 $("reset-lattice").addEventListener("click",()=>{chooseRelation("INVARIANT");$("lattice-detail").hidden=true});
 ["source","candidate"].forEach(id=>$(id).addEventListener("input",()=>{invalidate();saveDraft();if(operation==="transmission"&&id==="source")$("operation-note").textContent=descriptions.transmission}));
 $("exact-copy").addEventListener("click",()=>{$("candidate").value=$("source").value;invalidate();saveDraft();$("operation-note").textContent="Source copied exactly · Generate a witness to compare digests."});
 function canonical(v){if(v===null||typeof v!=="object")return JSON.stringify(v);if(Array.isArray(v))return "["+v.map(canonical).join(",")+"]";return "{"+Object.keys(v).sort().map(k=>JSON.stringify(k)+":"+canonical(v[k])).join(",")+"}"}
 async function hash(text){if(!globalThis.crypto?.subtle)throw new Error("SHA-256 needs a secure browser context.");let digest=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(text));return [...new Uint8Array(digest)].map(x=>x.toString(16).padStart(2,"0")).join("")}
 function snapshot(){
  const g=$("glyph").cloneNode(true);g.removeAttribute("id");g.setAttribute("xmlns",S);g.setAttribute("width","640");g.setAttribute("height","640");
  g.querySelectorAll("[tabindex]").forEach(el=>{el.removeAttribute("tabindex");el.removeAttribute("role");const halo=el.querySelector(".focus-halo");if(halo)halo.setAttribute("opacity",el.getAttribute("aria-pressed")==="true"?"1":"0")});
  const bg=E("rect",{x:0,y:0,width:640,height:640,fill:"#080808"});g.insertBefore(bg,g.firstChild);
  return new XMLSerializer().serializeToString(g)
 }
 function formatReview(v){return {"unreviewed":"UNREVIEWED · proposed only","reviewed-preserved":"Reviewed · invariant preserved (human-declared)","reviewed-revised":"Reviewed · correction required","abstain":"ABSTAIN · insufficient evidence"}[v]||"Unrecognized review"}
 async function makeReceipt(payload,previous=null){return {payload,sha256:await hash(canonical(payload)),history:previous?[...(previous.history||[]),{payload:previous.payload,sha256:previous.sha256}]:[]}}
 function displayReceipt(r,imported=false){
  activeReceipt=r;const p=r.payload;
  $("witness").hidden=false;$("receipt-summary").hidden=false;$("witness-draft").hidden=imported;
  $("receipt-op").textContent=p.operation;$("receipt-relation").textContent=p.relation;$("receipt-integrity").textContent=p.source_sha256===p.candidate_sha256?"Exact byte match":"Distinct bytes · meaning not implied";$("receipt-verdict").textContent=formatReview(p.review.verdict);$("receipt-hash").textContent=r.sha256;$("receipt-parents").textContent=String(r.history?.length||0);$("receipt-source").textContent=p.source;$("receipt-candidate").textContent=p.candidate;$("witness-expressions").open=imported;
  $("witness-status").textContent=imported?"Imported witness · byte integrity verified":p.review.verdict==="unreviewed"?"Draft witness · no semantic acceptance asserted":"Sealed local witness · review recorded, not independently verified";
  $("export-svg").disabled=imported;$("receipt-message").textContent=imported?"The payload, text digests and included parent chain match. This does not authenticate the author, visible SVG geometry or meaning.":"";
  $("witness").scrollIntoView({behavior:"smooth",block:"nearest"});
 }
 function showError(text){$("error").textContent=text;$("error").hidden=false}
 $("generate").addEventListener("click",async()=>{
  if(busy)return;const revision=editRevision;
  const source=$("source").value,candidate=$("candidate").value;if(!source.trim()||!candidate.trim()){showError("Both the source and candidate must contain an expression.");return}
  busy=true;$("generate").disabled=true;$("error").hidden=true;
  try{
   const node=nodes[relation],exactSource=source===node.source, exactCandidate=candidate===(operation==="transmission"?source:node[operation]);
   const draft={changed:operation==="transmission"?"Transport container; content should be identical.":node.changed,survives:operation==="transmission"?"Exact source bytes (when digests match).":node.survives,relinquished:operation==="transmission"?"Any claim of exact transmission if the carried bytes differ.":node.relinquished};
   if(!exactSource||!exactCandidate){draft.changed="";draft.survives="";draft.relinquished=""}
   const payload={schema:SCHEMA,portal:"Chiaroscuro Solstice Palimpsest",portal_time_utc:PORTAL,created_utc:new Date().toISOString(),operation,relation,raee_stage:phase,origin:exactSource?{kind:"portal-curated expression",description:node.origin,reference:node.link}:{kind:"visitor-edited expression",description:"Visitor input; external provenance not established",reference:null},candidate_origin:exactCandidate?"portal-curated proposal":"visitor-edited proposal",source,candidate,source_sha256:await hash(source),candidate_sha256:await hash(candidate),review:{verdict:"unreviewed",...draft},parent_sha256:null,integrity_scope:"SHA-256 of UTF-8 text and recursively key-sorted JSON payload. Unsigned; not a proof of semantic equivalence."};
   const receipt=await makeReceipt(payload);if(revision!==editRevision)return;
   svgSnapshot=snapshot();$("changed").value=draft.changed;$("survives").value=draft.survives;$("relinquished").value=draft.relinquished;$("verdict").value="unreviewed";displayReceipt(receipt);
   if(operation==="transmission"&&payload.source_sha256!==payload.candidate_sha256)$("receipt-message").textContent="Exact transmission failed: the carried bytes differ. Preserve the defect or correct the candidate.";
  }catch(e){showError(e.message)}finally{busy=false;$("generate").disabled=false}
 });
 $("seal").addEventListener("click",async()=>{
  if(!activeReceipt||busy)return;
  const revision=editRevision,old=activeReceipt;
  const verdict=$("verdict").value,changed=$("changed").value,survives=$("survives").value,relinquished=$("relinquished").value;
  if(old.payload.operation==="transmission"&&old.payload.source_sha256!==old.payload.candidate_sha256&&verdict==="reviewed-preserved"){$("receipt-message").textContent="Cannot certify exact preservation for differing transmission bytes. Record correction or abstention.";return}
  if(verdict==="reviewed-preserved"&&(!changed.trim()||!survives.trim()||!relinquished.trim())){$("receipt-message").textContent="State what changed, survived, and was relinquished before recording preservation. If none, state that explicitly.";return}
  busy=true;$("seal").disabled=true;
  try{const next=await makeReceipt({...old.payload,created_utc:new Date().toISOString(),parent_sha256:old.sha256,review:{verdict,changed,survives,relinquished}},old);if(revision!==editRevision)return;displayReceipt(next);$("receipt-message").textContent="Witness sealed with a new digest and embedded parent record. Export to preserve the chain."}catch(e){$("receipt-message").textContent=e.message}finally{busy=false;$("seal").disabled=false}
 });
 function download(content,filename,mime){const u=URL.createObjectURL(new Blob([content],{type:mime}));const a=document.createElement("a");a.href=u;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)}
 $("export-json").addEventListener("click",()=>{if(activeReceipt){download(JSON.stringify(activeReceipt,null,2),"MASL-witness-"+activeReceipt.sha256.slice(0,12)+".json","application/json");$("receipt-message").textContent="JSON witness export requested."}});
 $("export-svg").addEventListener("click",()=>{
  if(!activeReceipt||!svgSnapshot)return;
  const doc=new DOMParser().parseFromString(svgSnapshot,"image/svg+xml"),root=doc.documentElement,p=activeReceipt.payload;
  const metadata=doc.createElementNS(S,"metadata");metadata.setAttribute("id","masl-witness");metadata.textContent=JSON.stringify(activeReceipt);
  const title=doc.createElementNS(S,"title");title.textContent="Chiaroscuro Solstice Palimpsest — "+p.relation;
  const desc=doc.createElementNS(S,"desc");desc.textContent="Source: "+p.source+"\nCandidate: "+p.candidate+"\nReview: "+formatReview(p.review.verdict)+"\nSHA-256: "+activeReceipt.sha256;
  root.insertBefore(desc,root.firstChild);root.insertBefore(title,root.firstChild);root.insertBefore(metadata,root.firstChild);
  download(new XMLSerializer().serializeToString(root),"MASL-NVG-"+activeReceipt.sha256.slice(0,12)+".svg","image/svg+xml");$("receipt-message").textContent="NVG/SVG export requested · portable glyph with embedded witness metadata."
 });
 $("copy-hash").addEventListener("click",async()=>{if(!activeReceipt)return;try{await navigator.clipboard.writeText(activeReceipt.sha256);$("receipt-message").textContent="Digest copied."}catch{$("receipt-message").textContent="Clipboard unavailable. Select and copy the receipt digest."}});
 $("close-witness").addEventListener("click",()=>{$("witness").hidden=true});
 $("import-receipt").addEventListener("change",async e=>{
  const file=e.target.files?.[0];if(!file)return;
  try{
   if(file.size>1024*1024)throw new Error("Witness must be smaller than 1 MB.");
   const raw=await file.text();let receiptText=raw;
   if(raw.trimStart().startsWith("<")){const doc=new DOMParser().parseFromString(raw,"image/svg+xml");const md=doc.querySelector("metadata[id='masl-witness']");if(doc.querySelector("parsererror")||!md)throw new Error("SVG has no valid MASL witness metadata.");receiptText=md.textContent}
   const r=JSON.parse(receiptText),p=r?.payload;
   if(!p||p.schema!==SCHEMA||typeof p.source!=="string"||typeof p.candidate!=="string"||typeof r.sha256!=="string"||!["transmutation","transmission","translation"].includes(p.operation)||!nodes[p.relation]||!p.review||!["unreviewed","reviewed-preserved","reviewed-revised","abstain"].includes(p.review.verdict))throw new Error("Unrecognized MASL portal witness schema.");
   if(r.history!==undefined&&!Array.isArray(r.history))throw new Error("Invalid witness history.");
   const chain=[...(r.history||[]),r];let parent=null;for(const entry of chain){const q=entry?.payload;if(!q||q.schema!==SCHEMA||typeof q.source!=="string"||typeof q.candidate!=="string"||await hash(canonical(q))!==entry.sha256||await hash(q.source)!==q.source_sha256||await hash(q.candidate)!==q.candidate_sha256)throw new Error("Verification failed: a payload or text digest does not match.");
    if(q.parent_sha256!==parent)throw new Error("Verification failed: a parent record is missing or does not match.");parent=entry.sha256;
   }
   svgSnapshot=null;displayReceipt(r,true);$("error").hidden=true;
  }catch(err){showError(err.message)}finally{e.target.value=""}
 });
 document.querySelectorAll("[data-dialog]").forEach(b=>b.addEventListener("click",()=>{const d=$(b.dataset.dialog);d.showModal();if(d.id==="threshold")updateClock()}));
 document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>b.closest("dialog").close()));
 document.querySelectorAll("dialog").forEach(d=>d.addEventListener("click",e=>{if(e.target===d){let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}));
 function updateClock(){
  const delta=new Date(PORTAL).getTime()-Date.now(),n=Math.floor(Math.abs(delta)/1000),vals=[Math.floor(n/86400),Math.floor(n/3600)%24,Math.floor(n/60)%60,n%60];
  $("clock-label").textContent=delta>0?"Time to the designated threshold":"Time since the designated threshold";$("clock").replaceChildren();
  ["days","hours","minutes","seconds"].forEach((label,i)=>{const item=document.createElement("div");item.className="clock-item";const strong=document.createElement("strong"),span=document.createElement("span");strong.textContent=String(vals[i]).padStart(2,"0");span.textContent=label;item.append(strong,span);$("clock").append(item)});
 }
 setInterval(()=>{if($("threshold").open)updateClock()},1000);
 buildGlyph();loadDraft();updateClock();
})();
