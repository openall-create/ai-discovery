(() => {
  "use strict";

  const storageKey = "ai-discovery.notebook.v1";
  const stages = ["灵感", "撰写中", "已发布"];
  let sessionNotes = [];
  let storageUnavailable = false;

  const ui = () => window.AIUI;
  const escape = value => ui().escape(String(value ?? ""));
  const icon = (name, size = 18) => ui().icon(name, size);
  const resources = () => Array.isArray(window.DISCOVERY_RESOURCES) ? window.DISCOVERY_RESOURCES : [];
  const getResource = id => resources().find(resource => String(resource.id) === String(id));
  const resourceTitle = resource => resource?.title || resource?.name || "";
  const makeId = () => window.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);

  function readNotes() {
    if (storageUnavailable) return sessionNotes;
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) || "[]");
      if (Array.isArray(stored)) {
        sessionNotes = stored.filter(note => note && typeof note.id === "string" && typeof note.title === "string");
      }
    } catch {
      storageUnavailable = true;
    }
    return sessionNotes;
  }

  function storeNotes(notes, message) {
    sessionNotes = notes;
    if (!storageUnavailable) {
      try {
        localStorage.setItem(storageKey, JSON.stringify(notes));
      } catch {
        storageUnavailable = true;
      }
    }
    ui().notify(storageUnavailable ? "浏览器存储不可用，选题仅保留在当前页面。" : message);
  }

  function has(resourceId) {
    return readNotes().some(note => note.resourceId === String(resourceId));
  }

  function add(resourceId) {
    const resource = getResource(resourceId);
    if (!resource) {
      ui().notify("这条资源暂时无法关联。");
      return false;
    }
    if (has(resourceId)) {
      ui().notify("这条资源已在你的选题夹中。");
      return false;
    }
    const notes = readNotes();
    storeNotes([{
      id: makeId(),
      title: resourceTitle(resource),
      resourceId: String(resource.id),
      sourceTitle: resourceTitle(resource),
      body: "",
      stage: stages[0],
      updated: Date.now()
    }, ...notes], "已加入选题夹，可继续补充笔记。");
    return true;
  }

  function stageClass(stage) {
    return ["idea", "writing", "published"][Math.max(0, stages.indexOf(stage))];
  }

  function displayDate(time) {
    const date = new Date(time);
    if (Number.isNaN(date.getTime())) return "";
    return new Intl.DateTimeFormat("zh-CN", {year: "numeric", month: "short", day: "numeric"}).format(date);
  }

  function noteMarkup(note, deleting) {
    const stage = stages.includes(note.stage) ? note.stage : stages[0];
    const source = resourceTitle(getResource(note.resourceId)) || note.sourceTitle;
    const id = escape(note.id);
    return `<article class="nb-note" data-note-id="${id}">
      <div class="nb-note-head"><span class="nb-stage nb-stage-${stageClass(stage)}">${escape(stage)}</span><span class="nb-meta">${escape(displayDate(note.updated))}</span></div>
      <h2>${escape(note.title)}</h2>
      ${source ? `<p class="nb-source">${icon("layers", 15)}<span>关联资源 · ${escape(source)}</span></p>` : ""}
      ${note.body ? `<p class="nb-body">${escape(note.body)}</p>` : ""}
      <div class="nb-actions">
        ${deleting ? `<span class="nb-confirm-copy">删除这个选题和笔记？</span>
          <button type="button" class="nb-btn nb-danger" data-command="remove">删除选题</button>
          <button type="button" class="nb-btn" data-command="cancel-delete">取消</button>` :
          `<button type="button" class="nb-btn" data-command="edit" aria-label="编辑选题 ${escape(note.title)}">${icon("edit", 16)}编辑</button>
          <button type="button" class="nb-icon-btn" data-command="ask-delete" aria-label="删除选题 ${escape(note.title)}" title="删除选题">${icon("trash", 17)}</button>`}
      </div></article>`;
  }

  function editorMarkup(note) {
    let sourceOptions = '<option value="">不关联资源</option>';
    if (note.resourceId && !getResource(note.resourceId)) {
      sourceOptions += `<option value="${escape(note.resourceId)}" selected>${escape(note.sourceTitle || "原关联资源")}</option>`;
    }
    sourceOptions += resources().map(resource =>
      `<option value="${escape(resource.id)}"${note.resourceId === String(resource.id) ? " selected" : ""}>${escape(resourceTitle(resource))}</option>`
    ).join("");
    return `<form class="nb-form" id="nb-editor">
      <h2>${note.id ? "编辑选题" : "新建选题"}</h2>
      <label>选题标题<input type="text" name="title" maxlength="200" value="${escape(note.title)}" required placeholder="你想写什么？"></label>
      <div class="nb-field-pair">
        <label>关联资源<select name="resourceId">${sourceOptions}</select></label>
        <label>写作进度<select name="stage">${stages.map(stage => `<option${stage === note.stage ? " selected" : ""}>${stage}</option>`).join("")}</select></label>
      </div>
      <label>笔记<textarea name="body" rows="6" placeholder="记下切入角度、需要验证的问题，或文章的第一句话。">${escape(note.body)}</textarea></label>
      <p class="nb-form-error" id="nb-error" role="alert" hidden></p>
      <div class="nb-form-actions"><button type="submit" class="nb-btn nb-primary">${icon("check", 17)}保存选题</button><button type="button" class="nb-btn" data-command="cancel">取消</button></div>
    </form>`;
  }

  function render(main) {
    let editing = null;
    let deleting = null;
    let filter = "";
    const el = document.createElement("section");
    el.className = "nb-page";
    main.replaceChildren(el);

    function refresh() {
      const notes = [...readNotes()].sort((a, b) => b.updated - a.updated);
      const visible = notes.filter(note => !filter || note.stage === filter);
      el.innerHTML = `<div class="nb-intro">
        <div><h1>我的选题夹</h1><p>把值得追的线索留下来，慢慢写成自己的作品。</p></div>
        ${editing === null ? `<button type="button" class="nb-btn nb-primary" data-command="new">${icon("plus", 18)}新建选题</button>` : ""}
      </div>
      ${editing !== null ? editorMarkup(notes.find(note => note.id === editing) || {title:"", stage:stages[0], resourceId:"", body:""}) : ""}
      <div class="nb-filters" aria-label="按写作进度筛选">
        ${["", ...stages].map(stage => `<button type="button" data-stage="${escape(stage)}" aria-pressed="${filter === stage}">${stage || "全部"}<span>${stage ? notes.filter(note => note.stage === stage).length : notes.length}</span></button>`).join("")}
      </div>
      ${visible.length ? `<div class="nb-grid">${visible.map(note => noteMarkup(note, deleting === note.id)).join("")}</div>` : `<div class="nb-empty"><div class="nb-empty-icon">${icon("notebook", 30)}</div>
        <h2>${filter ? "还没有处于这个阶段的选题" : "从一条资源，开始一个选题"}</h2>
        <p>${filter ? "编辑选题时可以更新写作进度。" : "逛资源库时把感兴趣的条目加入选题夹，或新建一个自己的想法。"}</p>
        ${filter ? '<button type="button" class="nb-btn" data-stage="">查看全部选题</button>' : '<a class="nb-btn" href="#/library">浏览资源库</a>'}
      </div>`}
      <p class="nb-storage">选题和笔记仅保存在当前浏览器，清除网站数据后会一并移除。</p>`;
    }

    function returnFocus(command, id) {
      const container = id ? [...el.querySelectorAll("[data-note-id]")].find(node => node.dataset.noteId === id) : el;
      const target = container?.querySelector(`[data-command="${command}"]`) || el.querySelector('[data-command="new"]');
      target?.focus();
    }

    el.addEventListener("click", event => {
      const button = event.target.closest("button");
      if (!button) return;
      if (button.hasAttribute("data-stage")) {
        filter = button.dataset.stage;
        deleting = null;
        if (editing !== null) {
          const form = el.querySelector("form");
          const draft = new FormData(form);
          refresh();
          const next = el.querySelector("form");
          for (const [key, value] of draft.entries()) next.elements[key].value = value;
        } else {
          refresh();
        }
        [...el.querySelectorAll("[data-stage]")].find(item => item.dataset.stage === filter)?.focus();
        return;
      }
      const id = button.closest("[data-note-id]")?.dataset.noteId;
      switch (button.dataset.command) {
        case "new":
        case "edit":
          if (editing !== null) {
            if ((id || "") !== editing) ui().notify("请先保存或取消正在编辑的选题。");
            el.querySelector('input[name="title"]')?.focus();
            return;
          }
          editing = id || "";
          deleting = null;
          refresh();
          el.querySelector('input[name="title"]').focus();
          break;
        case "cancel": {
          const previous = editing;
          editing = null;
          refresh();
          returnFocus(previous ? "edit" : "new", previous);
          break;
        }
        case "ask-delete":
          if (editing !== null) {
            ui().notify("请先保存或取消正在编辑的选题。");
            return;
          }
          deleting = id;
          refresh();
          returnFocus("cancel-delete", id);
          break;
        case "cancel-delete":
          deleting = null;
          refresh();
          returnFocus("ask-delete", id);
          break;
        case "remove":
          storeNotes(readNotes().filter(note => note.id !== id), "已删除选题。");
          deleting = null;
          refresh();
          returnFocus("new");
          break;
      }
    });

    el.addEventListener("submit", event => {
      event.preventDefault();
      const form = event.target;
      const title = form.elements.title.value.trim();
      const error = form.querySelector("#nb-error");
      const reject = (message, field) => {
        error.hidden = false;
        error.textContent = message;
        field.focus();
      };
      if (!title) {
        reject("请填写选题标题。", form.elements.title);
        return;
      }
      const resourceId = form.elements.resourceId.value;
      const notes = readNotes();
      const original = notes.find(note => note.id === editing);
      if (editing && !original) {
        reject("原选题已被删除。取消后可新建一个选题。", form.elements.title);
        return;
      }
      const note = {
        id: original?.id || makeId(),
        title, resourceId,
        sourceTitle: resourceId ? resourceTitle(getResource(resourceId)) || original?.sourceTitle || "" : "",
        stage: form.elements.stage.value,
        body: form.elements.body.value.trim(),
        updated: Date.now()
      };
      storeNotes([note, ...notes.filter(item => item.id !== note.id)], "选题已保存。");
      editing = null;
      deleting = null;
      if (filter && filter !== note.stage) filter = note.stage;
      refresh();
      returnFocus("edit", note.id);
    });

    refresh();
  }

  function about(main) {
    main.innerHTML = `<section class="nb-page nb-about">
      <div class="nb-intro"><div><h1>关于 AI 发现局</h1><p>为好奇的人整理 AI 资源，也给创作者留一个记下选题的地方。</p></div></div>
      <article class="nb-about-article">
        <section><h2>${icon("compass", 23)}这里收录什么</h2><p>从 AI 羊毛、值得关注的创作者，到有趣的工具、可复用的提示词与开源项目，每条资源都保留来源或使用说明。首版内容是为展示资源库用法而整理的示例。</p></section>
        <section><h2>${icon("book", 23)}怎样看福利和提示词</h2><p>「AI 羊毛」指官方提供的免费额度、试用和优惠。资格、地区、期限与额度可能调整，使用前请核对资源详情中的官方页面。提示词可以按需改写，引用他人作品时请保留来源并遵守原作者的使用条款。</p></section>
        <section><h2>${icon("notebook", 23)}谁能看到我的记录</h2><p>资源库向网站访客展示同一份精选内容。你的收藏、选题、写作进度与笔记只存于当前设备的浏览器中。换浏览器或设备无法自动同步，清除网站数据会移除这些记录。</p></section>
        <section><h2>${icon("file", 23)}源码与内容许可</h2><p>本网站源码使用 MIT 许可证。站外文章、工具、品牌素材及作者分享的内容归各自权利人所有，并遵循各自的许可条款。</p></section>
      </article>
      <a class="nb-btn nb-primary" href="#/library">浏览资源库</a>
    </section>`;
  }

  window.Notebook = { render, add, has, about };
})();
