(() => {
  "use strict";
  const paths = {
    search:'<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.6 4.6"/>',
    bookmark:'<path d="M6 4h12v17l-6-3.8L6 21z"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
    moon:'<path d="M20.5 14A8.6 8.6 0 0 1 10 3.5 8.7 8.7 0 1 0 20.5 14z"/>',
    compass:'<circle cx="12" cy="12" r="9"/><path d="m16 8-2.4 5.6L8 16l2.4-5.6z"/>',
    spark:'<path d="m12 2 2.4 6.9L21 12l-6.6 2.7L12 22l-2.7-7.3L3 12l6.3-3.1zM20 2v4m-2-2h4"/>',
    grid:'<rect x="3.5" y="3.5" width="7" height="7" rx="1.2"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.2"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.2"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.2"/>',
    gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8H8a2.5 2.5 0 1 1 2.2-3.8zm0 0h4a2.5 2.5 0 1 0-2.2-3.8z"/>',
    people:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2m1-15a3 3 0 0 1 0 6m1 3a5 5 0 0 1 4 5"/>',
    web:'<rect x="2.5" y="4" width="19" height="16" rx="2"/><path d="M3 9h18M6 6.5h.1m2.6 0h.1"/>',
    terminal:'<rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m6.5 9 3 3-3 3m6.5 0h4"/>',
    code:'<path d="m7 6-5 6 5 6m10-12 5 6-5 6M14.5 3l-5 18"/>',
    flow:'<rect x="3" y="3" width="6" height="6" rx="1.3"/><rect x="15" y="15" width="6" height="6" rx="1.3"/><path d="M9 6h5a4 4 0 0 1 4 4v5M6 9v9h5"/>',
    pencil:'<path d="m4 16 11.5-12a2.5 2.5 0 0 1 4 4L8 20l-5 1zM14 6l4 4"/>',
    close:'<path d="m6 6 12 12M18 6 6 18"/>',check:'<path d="m4 12 5 5L20 6"/>',
    book:'<path d="M3 5c4-1 6 0 9 2 3-2 5-3 9-2v14c-4-1-6 0-9 2-3-2-5-3-9-2zM12 7v14"/>',
    notebook:'<rect x="5" y="3" width="15" height="18" rx="2"/><path d="M9 3v18M3 7h4m-4 5h4m-4 5h4m5-9h5"/>',
    copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3"/>',
    external:'<path d="M14 4h6v6m0-6L10 14m10 0v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5"/>',
    sort:'<path d="M4 6h15M4 12h11M4 18h7"/>',down:'<path d="m6 9 6 6 6-6"/>',
    chevron:'<path d="m9 5 7 7-7 7"/>',plus:'<path d="M12 4v16M4 12h16"/>',
    trash:'<path d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/>',
    folder:'<path d="M3 6a2 2 0 0 1 2-2h5l2.5 3H20a1 1 0 0 1 1 1v11H3z"/>',
    file:'<path d="M5 2h9l5 5v15H5zM14 2v6h5M8 13h8m-8 4h6"/>',
    layers:'<path d="m12 3 10 5-10 5L2 8zm-9 9 9 5 9-5m-18 5 9 5 9-5"/>',
    back:'<path d="m15 5-7 7 7 7"/>'
  };
  paths.edit=paths.pencil;
  function icon(name,size=20) {
    return `<svg class="ico" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]||paths.file}</svg>`;
  }
  const escapes={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};
  const escape=value=>String(value??"").replace(/[&<>"']/g,ch=>escapes[ch]);
  let timer;
  function notify(text) {
    const toast=document.getElementById("toast");
    const parent=dialog.open?dialog:document.body;
    if(toast.parentElement!==parent) parent.append(toast);
    toast.textContent=text;
    toast.classList.add("show");
    clearTimeout(timer);
    timer=setTimeout(()=>toast.classList.remove("show"),2300);
  }
  window.AIUI={icon,escape,notify};
  const db=window.DISCOVERY_RESOURCES;
  const byId=new Map(db.map(r=>[r.id,r]));
  const categories={
    all:["全部","grid"],deals:["AI 羊毛","gift"],voices:["AI 博主","people"],
    tools:["趣味网站","web"],prompts:["提示词","terminal"],open:["开源项目","code"],flows:["工作流","flow"]
  };
  const features=db.filter(r=>r.featured).map(r=>({id:r.id,...r.featured}));
  const main=document.getElementById("main");
  const dialog=document.getElementById("detail");
  const detailInner=document.getElementById("detail-inner");
  const themeButton=document.getElementById("theme");
  const storageKey="ai-discovery.saved.v1";
  function readSaved() {
    try {
      const list=JSON.parse(localStorage.getItem(storageKey)||"[]");
      return new Set(Array.isArray(list)?list:[]);
    } catch { return new Set(); }
  }
  let saved=readSaved();
  let view="home",category="all",query="",order="curated",picksOnly=false;
  let activeId=null, modalOrigin=null, previousTrigger=null;
  function applyTheme(dark) {
    document.documentElement.dataset.theme=dark?"dark":"light";
    themeButton.innerHTML=icon(dark?"sun":"moon",19);
    themeButton.setAttribute("aria-label",dark?"切换浅色模式":"切换深色模式");
  }
  try {applyTheme(localStorage.getItem("ai-discovery.theme")==="dark");} catch {applyTheme(false);}
  themeButton.onclick=()=>{
    const dark=document.documentElement.dataset.theme!=="dark";
    applyTheme(dark);
    try { localStorage.setItem("ai-discovery.theme",dark?"dark":"light"); } catch { /* Current page retains selection. */ }
  };
  document.querySelectorAll("[data-icon]").forEach(el=>el.innerHTML=icon(el.dataset.icon,18));
  const featureSet=new Set(features.map(f=>f.id));
  function categoryLabel(r) {return categories[r.category]?.[0]||"资源";}
  function tags(r) {return `<div class="tag-row">${r.tags.map(t=>`<span class="tag">${escape(t)}</span>`).join("")}</div>`;}
  function saveLabel(r) {return `${saved.has(r.id)?"取消收藏":"收藏"} ${r.title}`;}
  function saveButton(r) {
    return `<button type="button" data-save="${escape(r.id)}" class="card-save" aria-pressed="${saved.has(r.id)}" aria-label="${escape(saveLabel(r))}" title="${escape(saveLabel(r))}">${icon("bookmark",18)}</button>`;
  }
  function titleLink(r) {
    return `<h3><a class="stretch" href="#/r/${encodeURIComponent(r.id)}" data-resource="${escape(r.id)}">${escape(r.title)}</a></h3>`;
  }
  function mark(r,cssClass) {
    const color=/^#[0-9a-f]{6}$/i.test(r.color)?r.color:"#415b4a";
    return `<span class="${cssClass}" style="--mark:${color}">${escape(r.mark)}</span>`;
  }
  function card(r) {
    return `<article class="resource-card"><div class="resource-top">${mark(r,"resource-mark")}<span class="resource-category">${escape(categoryLabel(r))}</span></div>
    ${titleLink(r)}${saveButton(r)}<p class="summary">${escape(r.summary)}</p>${tags(r)}
    <div class="resource-meta"><span>${escape(r.source)}</span><time datetime="${escape(r.added)}">${escape(r.added.replaceAll("-","."))}</time></div></article>`;
  }
  function featureCard(f) {
    const r=byId.get(f.id);
    if(!r) return "";
    return `<article class="feature-card"><div class="cover ${escape(f.cover)}"><img src="./assets/${escape(f.cover)}.webp" alt="" width="850" height="328"><span class="cover-badge">${icon(categories[r.category][1],14)}${escape(f.label)}</span></div>
    <div class="card-copy">${titleLink(r)}${saveButton(r)}<p>${escape(r.summary)}</p></div></article>`;
  }
  function sectionHeading(name,en,glyph,extra="") {
    return `<div class="section-head"><span class="head-glyph">${icon(glyph,26)}</span><h2>${name}</h2><span class="english" lang="en">${en}</span>${extra}</div>`;
  }
  function home() {
    return `<section class="hero"><div class="hero-copy"><span class="kicker" lang="en">AI DISCOVERY FIELD GUIDE</span>
    <h1>少一点噪音，<br>多一点 <em>AI 好东西。</em></h1><p>搜罗值得一试的 AI 工具、福利和创作灵感。</p>
    <form class="hero-search" id="hero-search" role="search">${icon("search",19)}<input type="search" name="q" aria-label="搜索全站资源" placeholder="搜索工具、博主、提示词…" autocomplete="off"><button type="submit">搜索</button></form></div>
    <div class="hero-figure"><img src="./assets/observatory.webp" width="1050" height="700" alt="复古望远镜和环形行星的手绘插画" fetchpriority="high"></div><i class="corner one"></i><i class="corner two"></i></section>
    <section class="section">${sectionHeading("编辑精选","EDITOR’S PICKS","spark",'<a class="section-link" href="#/library?picks=1">查看精选</a>')}<div class="feature-grid">${features.map(featureCard).join("")}</div></section>
    <section class="section library">${sectionHeading("探索资源","RESOURCE INDEX","compass")}<div id="listing"></div></section>`;
  }
  function collectionPage() {
    const isSaved=view==="saved";
    const title=isSaved?"我的收藏":picksOnly?"编辑精选":"资源库";
    const desc=isSaved?"保存在这个浏览器里的资源。":picksOnly?"本期值得花时间上手的发现。":"按类别浏览，或搜索你想解决的问题。";
    return `<section class="library"><div class="browse-head"><span class="kicker" lang="en">${isSaved?"SAVED RESOURCES":picksOnly?"EDITOR’S PICKS":"RESOURCE INDEX"}</span><h1>${title}</h1><p>${desc}</p>${!isSaved?'<nav class="scope-switch" aria-label="查看范围"><a href="#/library" class="'+(!picksOnly?'active':'')+'">全部资源</a><a href="#/library?picks=1" class="'+(picksOnly?'active':'')+'">编辑精选</a></nav>':''}
    <label class="library-search">${icon("search",19)}<input id="library-query" type="search" value="${escape(query)}" placeholder="搜索名称、用途或标签" aria-label="搜索名称、用途或标签" autocomplete="off"></label></div><div id="listing"></div></section>`;
  }
  function browseUrl() {
    const p=new URLSearchParams();
    if(query) p.set("q",query);
    if(category!=="all") p.set("category",category);
    if(picksOnly) p.set("picks","1");
    if(order!=="curated") p.set("sort",order);
    return (view==="home"?"#/":"#/"+view)+(p.size?"?"+p:"");
  }
  function rememberFilters() {
    history.replaceState(history.state,"",browseUrl());
  }
  function matching() {
    const terms=query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
    const rows=db.filter(r=>{
      if(view==="saved"&&!saved.has(r.id) || picksOnly&&!featureSet.has(r.id) || category!=="all"&&r.category!==category) return false;
      const haystack=[r.title,r.summary,r.reason,...r.tags,r.source,categoryLabel(r)].join(" ").toLocaleLowerCase();
      return terms.every(t=>haystack.includes(t));
    });
    if(order==="name") rows.sort((a,b)=>a.title.localeCompare(b.title,"zh-CN"));
    if(order==="recent") rows.sort((a,b)=>b.added.localeCompare(a.added));
    return rows;
  }
  function resourceGroups(rows) {
    const grid=items=>`<div class="resource-grid">${items.map(card).join("")}</div>`;
    if(order!=="recent") return grid(rows);
    const dates=new Map();
    for(const r of rows) {
      if(!dates.has(r.added)) dates.set(r.added,[]);
      dates.get(r.added).push(r);
    }
    return [...dates].map(([date,items])=>`<section class="date-group"><h3><time datetime="${escape(date)}">${escape(date.replaceAll("-","."))}</time><span>${items.length} 条收录</span></h3>${grid(items)}</section>`).join("");
  }
  function renderList() {
    const target=main.querySelector("#listing");
    if(!target) return;
    const rows=matching();
    const filters=Object.entries(categories).map(([id,[label,glyph]])=>`<button type="button" class="filter ${id===category?"active":""}" data-category="${id}" aria-pressed="${id===category}">${icon(glyph,16)}${label}</button>`).join("");
    let empty="";
    if(!rows.length) {
      const nothingSaved=view==="saved"&&saved.size===0;
      empty=`<div class="empty">${icon(nothingSaved?"bookmark":"search",29)}<h3>${nothingSaved?"收藏夹还是空的":"没有找到匹配的资源"}</h3><p>${nothingSaved?"看到想留着的资源，点卡片上的书签就能在这里找到。":"试试更短的关键词，或切换分类。"}</p>${nothingSaved?'<a class="solid" href="#/library">浏览资源库</a>':'<button class="outline" type="button" data-reset>重置筛选</button>'}</div>`;
    }
    target.innerHTML=`<div class="filters" aria-label="资源分类">${filters}</div><div class="library-tools"><span role="status">共 ${rows.length} 条资源</span>
    <label class="order">${icon("sort",16)}<select id="sort" aria-label="资源排序"><option value="curated">编辑推荐</option><option value="recent">最近收录</option><option value="name">按名称排序</option></select>${icon("down",13)}</label></div>
    ${rows.length?resourceGroups(rows):empty}`;
    target.querySelector("#sort").value=order;
  }
  function drawDetail(r) {
    const isSaved=saved.has(r.id);
    const noted=window.Notebook.has(r.id);
    let external="";
    if(/^https?:\/\//i.test(r.url)) external=`<a href="${escape(r.url)}" class="solid" target="_blank" rel="noopener noreferrer">${icon("external",15)}打开来源</a>`;
    const prompt=r.prompt?`<h3>完整提示词</h3><pre class="prompt-block">${escape(r.prompt)}</pre>`:"";
    detailInner.innerHTML=`<article class="detail-body"><div class="detail-top">${mark(r,"detail-mark")}<span>${escape(categoryLabel(r))}</span><button type="button" class="icon-btn" data-dismiss aria-label="关闭详情">${icon("close",20)}</button></div>
    <h2 id="detail-title">${escape(r.title)}</h2><p class="detail-intro">${escape(r.summary)}</p>${tags(r)}
    <h3>推荐理由</h3><p>${escape(r.reason)}</p><h3>从这里开始</h3><p>${escape(r.how)}</p>${r.conditions?`<h3>适用条件与期限</h3><p>${escape(r.conditions)}</p>`:""}${prompt}
    <div class="detail-source"><span>来源 · ${escape(r.source)}</span><span>收录于 ${escape(r.added)}</span></div><div class="detail-actions">${external}
    ${r.prompt?`<button class="solid" data-copy type="button">${icon("copy",15)}复制提示词</button>`:""}
    <button class="outline" data-save="${escape(r.id)}" type="button" aria-pressed="${isSaved}">${icon("bookmark",15)}${isSaved?"已收藏":"收藏"}</button>
    ${noted?`<a href="#/notebook" class="outline">${icon("notebook",16)}查看选题</a>`:`<button class="outline" type="button" data-note>${icon("notebook",16)}加入选题夹</button>`}</div></article>`;
  }
  function goBackFromDetail() {
    if(modalOrigin) history.back(); else location.replace("#/library");
  }
  function route() {
    const [path, ...queryParts]=location.hash.slice(1).split("?");
    const qs=queryParts.join("?");
    if(path?.startsWith("/r/")) {
      const r=byId.get(path.slice(3));
      if(!r) { location.replace("#/library"); return; }
      activeId=r.id;
      if(!main.childElementCount) {view="library";main.innerHTML=collectionPage();renderList();}
      document.title=`${r.title} · AI 发现局`;
      drawDetail(r);
      if(!dialog.open) dialog.showModal();
      return;
    }
    const wasModal=dialog.open;
    if(wasModal) dialog.close();
    activeId=null;modalOrigin=null;
    const names={"/library":"library","/notebook":"notebook","/saved":"saved","/about":"about"};
    const oldView=view;
    view=names[path]||"home";
    const params=new URLSearchParams(qs);
    category=Object.hasOwn(categories,params.get("category"))?params.get("category"):"all";
    query=params.get("q")||"";
    order=["name","recent"].includes(params.get("sort"))?params.get("sort"):"curated";
    picksOnly=view==="library"&&params.get("picks")==="1";
    document.querySelectorAll("[data-view]").forEach(a=>{
      if(a.dataset.view===view) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current");
    });
    const namesZh={home:"精选资源与创作手册",library:"资源库",notebook:"选题夹",saved:"我的收藏",about:"关于本站"};
    document.title=`AI 发现局 · ${namesZh[view]}`;
    if(view==="notebook") window.Notebook.render(main);
    else if(view==="about") window.Notebook.about(main);
    else { main.innerHTML=view==="home"?home():collectionPage(); renderList(); }
    if(wasModal&&oldView===view) {
      if(previousTrigger) main.querySelector(`[data-resource="${CSS.escape(previousTrigger)}"]`)?.focus({preventScroll:true});
    } else {window.scrollTo({top:0,behavior:"instant"});}
    previousTrigger=null;
  }
  function toggleSaved(id) {
    const r=byId.get(id);
    if(!r) return;
    let message;
    if(saved.has(id)) {saved.delete(id);message="已取消收藏";} else {saved.add(id);message="已加入我的收藏";}
    try {localStorage.setItem(storageKey,JSON.stringify([...saved]));} catch {message+="，仅在当前页面有效";}
    for(const b of main.querySelectorAll("[data-save]")) {
      if(b.dataset.save!==id) continue;
      b.setAttribute("aria-pressed",saved.has(id));
      b.setAttribute("aria-label",saveLabel(r));
      b.title=saveLabel(r);
    }
    if(view==="saved") renderList();
    if(activeId===id) {drawDetail(r);detailInner.querySelector("[data-save]")?.focus({preventScroll:true});}
    notify(message);
  }
  async function copyPrompt(r) {
    let copied=false;
    try {
      if(navigator.clipboard?.writeText) {await navigator.clipboard.writeText(r.prompt);copied=true;}
    } catch { /* Fall back for file URLs and browsers without clipboard permissions. */ }
    if(!copied) {
      const box=document.createElement("textarea");
      box.value=r.prompt;box.style.position="fixed";box.style.opacity="0";dialog.append(box);
      box.select();
      try {copied=document.execCommand("copy");} catch { /* Leave text selectable. */ }
      box.remove();
      detailInner.querySelector("[data-copy]")?.focus();
    }
    notify(copied?"已复制完整提示词":"请选中提示词正文并复制");
  }
  document.addEventListener("click",e=>{
    const button=e.target.closest("button,a");
    if(button?.matches("[data-save]")) toggleSaved(button.dataset.save);
    else if(button?.matches("[data-category]")) {
      category=button.dataset.category;rememberFilters();renderList();
      main.querySelector(`[data-category="${category}"]`)?.focus({preventScroll:true});
    } else if(button?.hasAttribute("data-reset")) {
      category="all";query="";const input=main.querySelector("#library-query");if(input) input.value="";
      rememberFilters();renderList();
    } else if(button?.matches("[data-resource]")&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey) {
      previousTrigger=button.dataset.resource;modalOrigin=location.hash||"#/";
    } else if(button?.matches("[data-dismiss]")) goBackFromDetail();
    else if(button?.matches("[data-note]")&&activeId) {
      window.Notebook.add(activeId);drawDetail(byId.get(activeId));detailInner.querySelector('a[href="#/notebook"]')?.focus();
    } else if(button?.matches("[data-copy]")&&activeId) copyPrompt(byId.get(activeId));
    else if(button?.matches(".skip")) {e.preventDefault();main.focus();}
  });
  document.addEventListener("submit",e=>{
    if(e.target.id!=="hero-search") return;
    e.preventDefault();const q=new FormData(e.target).get("q").trim();
    location.hash="/library"+(q?"?q="+encodeURIComponent(q):"");
  });
  document.addEventListener("input",e=>{
    if(e.target.id!=="library-query") return;
    query=e.target.value;rememberFilters();renderList();
  });
  document.addEventListener("change",e=>{
    if(e.target.id!=="sort") return;
    order=e.target.value;rememberFilters();renderList();main.querySelector("#sort").focus();
  });
  document.addEventListener("keydown",e=>{
    if(e.key==="/"&&!dialog.open&&!e.target.matches("input,textarea,select,[contenteditable=true]")) {
      const input=main.querySelector("#hero-search input,#library-query");
      if(input) {e.preventDefault();input.focus();}
    }
  });
  dialog.addEventListener("cancel",e=>{e.preventDefault();goBackFromDetail();});
  dialog.addEventListener("click",e=>{if(e.target===dialog) goBackFromDetail();});
  window.addEventListener("storage",e=>{
    if(e.key!==storageKey&&e.key!==null) return;
    saved=readSaved();if(activeId) drawDetail(byId.get(activeId));else route();
  });
  window.addEventListener("hashchange",route);
  route();
})();
