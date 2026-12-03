/* =========================================================
   通用原型引擎 app.js（不要修改本文件，项目内容全部写在 config.js）
   1. 读取 window.PROTO_CONFIG，生成 PC 后台布局 / 手机框布局 / 无框架页面
   2. 主题色、菜单高亮、面包屑、移动端导航栏与标签栏
   3. 通用交互：弹窗、抽屉、页签、步骤向导、状态切换、单选卡片、提示、批注开关
   页面写法：<body data-page="编号"> + <div id="app-content">…</div>
   ========================================================= */
(function () {
  "use strict";
  var C = window.PROTO_CONFIG;
  if (!C) { document.body.insertAdjacentHTML("afterbegin", '<div style="padding:24px;color:#f53f3f">未找到 config.js：请在 app.js 之前引入 js/config.js</div>'); return; }
  var PAGES = C.pages || [], MENUS = C.menus || {}, ENDS = C.ends || {}, PRODUCT = C.product || {};

  /* ---------- 主题预设 ---------- */
  var THEMES = {
    blue:   { primary: "#2f54eb", hover: "#1d39c4", bg: "#f0f5ff", border: "#adc6ff", sider: "#0f1c3f" },
    indigo: { primary: "#5b4ee6", hover: "#4335c9", bg: "#f2f0ff", border: "#c4bdff", sider: "#1c1640" },
    cyan:   { primary: "#0e9f9a", hover: "#0a7f7b", bg: "#e6fffb", border: "#87e8de", sider: "#0b2b2e" },
    green:  { primary: "#1f9d55", hover: "#147a40", bg: "#ebfaf1", border: "#9be3b7", sider: "#10291b" },
    orange: { primary: "#e8620c", hover: "#c44f05", bg: "#fff4eb", border: "#ffc69a", sider: "#2b1a10" },
    red:    { primary: "#d93a3a", hover: "#b52626", bg: "#fff0f0", border: "#ffb3b3", sider: "#2e1212" },
    purple: { primary: "#722ed1", hover: "#531dab", bg: "#f9f0ff", border: "#d3adf7", sider: "#1f1033" },
    gray:   { primary: "#3a4a63", hover: "#26334a", bg: "#f0f2f5", border: "#c3cad6", sider: "#161c26" }
  };
  function themeOf(endKey) { var e = ENDS[endKey] || {}; return THEMES[e.theme] || THEMES.blue; }
  function applyTheme(el, endKey) {
    var t = themeOf(endKey);
    el.style.setProperty("--primary", t.primary); el.style.setProperty("--primary-hover", t.hover);
    el.style.setProperty("--primary-bg", t.bg); el.style.setProperty("--primary-border", t.border);
    el.style.setProperty("--sider-bg", t.sider); el.style.setProperty("--sider-active", t.primary);
  }

  /* ---------- 图标 ---------- */
  var ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
    dashboard: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    "check-square": '<path d="m9 11 3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
    branch: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="8" r="3"/><path d="M6 9v6M18 11a6 6 0 0 1-6 6H9"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a7 7 0 0 1 16 0v1"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
    scroll: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
    inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1z"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    refresh: '<path d="M21 12a9 9 0 0 1-15 6.7L3 16M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M3 21v-5h5"/>',
    "arrow-right": '<path d="M5 12h14M13 6l6 6-6 6"/>',
    "chevron-right": '<path d="m9 6 6 6-6 6"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    "check-circle": '<path d="M22 11.1V12a10 10 0 1 1-5.9-9.1"/><path d="m22 4-10 10-3-3"/>',
    "x-circle": '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>',
    pause: '<circle cx="12" cy="12" r="10"/><path d="M10 15V9M14 15V9"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    chart: '<path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/>',
    cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
    tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
    scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10"/>',
    camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
    phone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
    map: '<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
    money: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 12h.01M18 12h.01"/>',
    cart: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>',
    filter: '<path d="M22 3H2l8 9.5V19l4 2v-8.5z"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>'
  };
  function icon(name, cls) {
    return '<svg' + (cls ? ' class="' + cls + '"' : "") + ' viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[name] || ICONS.info) + "</svg>";
  }

  /* ---------- 路径工具 ---------- */
  var inPages = /\/pages\//.test(location.pathname);
  var PREFIX = inPages ? "" : "pages/";
  var INDEX = inPages ? "../index.html" : "index.html";
  function byId(id) { for (var i = 0; i < PAGES.length; i++) if (PAGES[i].id === id) return PAGES[i]; return null; }
  function href(id, extraQuery) {
    var p = byId(id); if (!p) return "#";
    var url = PREFIX + p.file;
    if (extraQuery) url += (url.indexOf("?") > -1 ? "&" : "?") + extraQuery;
    return url;
  }
  function query(name) { var m = new RegExp("[?&]" + name + "=([^&#]*)").exec(location.search); return m ? decodeURIComponent(m[1]) : null; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ---------- 菜单项 ---------- */
  function menuLink(m, activeId, cls) {
    var p = m.page ? byId(m.page) : null;
    var label = m.label || (p ? p.name : "");
    var link = p ? href(m.page) : (m.href || "#");
    var attrs = m.toast ? ' data-toast="' + esc(m.toast) + '"' : "";
    return '<a href="' + link + '"' + attrs + ' class="' + (cls || "") + (m.page && m.page === activeId ? " active" : "") + '">' +
      icon(m.icon || "file") + "<span>" + esc(label) + "</span>" + (m.badge ? '<span class="badge">' + m.badge + "</span>" : "") + "</a>";
  }

  /* ---------- PC 后台布局 ---------- */
  function renderAdmin(page, endKey, content) {
    var info = ENDS[endKey] || {};
    var body = document.body;
    var user = body.getAttribute("data-user"), uName = info.user || "用户", uRole = info.role || "";
    if (user) { uName = user.split("|")[0]; uRole = user.split("|")[1] || uRole; }
    var activeMenu = page.menu || page.id;
    var menuHtml = "";
    (MENUS[endKey] || []).forEach(function (m) {
      if (m.group) { menuHtml += '<li class="menu-group">' + esc(m.group) + "</li>"; return; }
      menuHtml += "<li>" + menuLink(m, activeMenu, m.sub ? "sub" : "") + "</li>";
    });
    var crumbs = [];
    if (info.home) crumbs.push('<a href="' + href(info.home) + '">' + esc(info.name) + "</a>");
    if (page.parent) { var pp = byId(page.parent); if (pp) crumbs.push('<a href="' + href(page.parent) + '">' + esc(pp.name) + "</a>"); }
    crumbs.push('<span class="current">' + esc(body.getAttribute("data-crumb") || page.name || "") + "</span>");

    var layout = document.createElement("div");
    layout.className = "layout";
    layout.innerHTML =
      '<aside class="sider"><div class="sider-logo"><span class="logo-mark">' + icon(PRODUCT.logoIcon || "dashboard") + "</span>" + esc(PRODUCT.shortName || PRODUCT.name) + "</div>" +
      '<div class="sider-end">' + esc(info.name) + '</div><ul class="menu">' + menuHtml + "</ul></aside>" +
      '<div class="main"><header class="topbar">' +
        '<div class="tenant"><span class="tag plain tag-blue">' + esc(info.name) + "</span>" + esc(info.tenant || "") + "</div>" +
        '<div class="search"><input class="input" placeholder="' + esc(info.searchPlaceholder || "全局搜索") + '"></div>' +
        '<a class="btn btn-sm" href="' + INDEX + '">原型导航</a>' +
        '<span class="btn btn-sm" data-toggle-notes>批注：<b data-notes-label>开</b></span>' +
        '<span class="icon-btn" title="消息" data-toast="消息中心（示意）">' + icon("bell") + '<span class="dot">3</span></span>' +
        '<div class="user-box"><span class="avatar">' + esc(uName.charAt(0)) + "</span><div><div>" + esc(uName) + '</div><div class="role">' + esc(uRole) + "</div></div></div>" +
      '</header><main class="content"><div class="breadcrumb">' + crumbs.join('<span class="sep">/</span>') + "</div></main></div>";
    content.parentNode.insertBefore(layout, content);
    layout.querySelector(".content").appendChild(content);
    // 标签颜色跟随主题
    var tag = layout.querySelector(".topbar .tag"); tag.style.color = "var(--primary)"; tag.style.background = "var(--primary-bg)";
  }

  /* ---------- 手机框布局 ---------- */
  function renderMobile(page, endKey, content) {
    var body = document.body;
    body.classList.add("mobile-mode");
    var menu = MENUS[endKey] || [];
    var inTab = menu.some(function (m) { return m.page === page.id; });
    var showTab = body.getAttribute("data-tabbar") ? body.getAttribute("data-tabbar") !== "false" : inTab;
    var title = body.getAttribute("data-nav-title") || page.name || "";
    var right = body.getAttribute("data-nav-right"); // "文字|链接"
    var backHref = page.parent ? href(page.parent) : "javascript:history.back()";
    var navbar = body.hasAttribute("data-no-navbar") ? "" :
      '<div class="m-navbar">' + (inTab ? "" : '<a class="m-back" href="' + backHref + '">‹</a>') + esc(title) +
      (right ? '<a class="m-nav-right" href="' + esc(right.split("|")[1] || "#") + '">' + esc(right.split("|")[0]) + "</a>" : "") + "</div>";
    var tabbar = "";
    if (showTab && menu.length) {
      tabbar = '<nav class="m-tabbar">' + menu.map(function (m) { return menuLink(m, page.menu || page.id, ""); }).join("") + "</nav>";
    }
    var asideExtra = Array.prototype.slice.call(document.querySelectorAll("[data-aside]"));
    var stage = document.createElement("div");
    stage.className = "m-stage";
    stage.innerHTML =
      '<div class="m-aside"><div class="card">' +
        '<div class="m-page-id">' + esc((ENDS[endKey] || {}).name) + " · " + esc(page.id) + "</div><h2>" + esc(page.name) + '</h2><div class="m-page-desc">' + esc(page.desc || "") + "</div>" +
        '<div class="m-aside-slot"></div>' +
        '<div class="m-links"><a href="' + INDEX + '">← 返回原型导航</a><span class="btn btn-sm" data-toggle-notes>批注：<b data-notes-label>开</b></span></div>' +
      "</div></div>" +
      '<div class="phone"><div class="m-statusbar"><span>9:41</span><span class="island"></span><span>5G ▮</span></div>' + navbar +
        '<div class="m-body"></div>' + tabbar + '<div class="m-home-indicator"></div></div>';
    content.parentNode.insertBefore(stage, content);
    stage.querySelector(".m-body").appendChild(content);
    var slot = stage.querySelector(".m-aside-slot");
    asideExtra.forEach(function (el) { slot.appendChild(el); });
    // 页面底部固定操作栏移到手机底部
    var phoneEl = stage.querySelector(".phone");
    content.querySelectorAll(".m-bottom-bar").forEach(function (bottom) {
      phoneEl.insertBefore(bottom, stage.querySelector(".m-tabbar") || stage.querySelector(".m-home-indicator"));
    });
    // 弹层移入手机框内
    var phone = stage.querySelector(".phone");
    document.querySelectorAll(".mask, .drawer-mask").forEach(function (m) { phone.appendChild(m); });
  }

  function renderLayout() {
    var body = document.body;
    var pageId = body.getAttribute("data-page");
    var page = byId(pageId) || { id: pageId || "", name: "" };
    var endKey = body.getAttribute("data-end") || page.end || Object.keys(ENDS)[0];
    applyTheme(body, endKey);
    if (pageId) document.title = pageId + " " + (page.name || "") + " - " + (PRODUCT.name || "原型");
    var content = document.getElementById("app-content");
    var layout = page.layout || (ENDS[endKey] || {}).layout || "admin";
    if (body.hasAttribute("data-no-layout") || layout === "none" || !content) return;
    if (layout === "mobile") renderMobile(page, endKey, content); else renderAdmin(page, endKey, content);
  }

  /* ---------- 交互 ---------- */
  function toast(msg) {
    var t = document.createElement("div"); t.className = "toast"; t.textContent = msg;
    var phone = document.querySelector(".phone");
    (phone || document.body).appendChild(t); setTimeout(function () { t.remove(); }, 1800);
  }
  function openLayer(id) { var el = document.getElementById(id); if (el) el.classList.add("open"); }
  function closeLayer(el) { var m = el.closest(".mask, .drawer-mask"); if (m) m.classList.remove("open"); }

  function setState(group, value) {
    document.body.setAttribute("data-st-" + group, value);
    function match(attr, el) { var parts = el.getAttribute(attr).split("="); return parts[0] === group ? parts[1].split(",").indexOf(value) > -1 : null; }
    document.querySelectorAll("[data-show]").forEach(function (el) { var r = match("data-show", el); if (r !== null) el.classList.toggle("hidden", !r); });
    document.querySelectorAll("[data-hide]").forEach(function (el) { var r = match("data-hide", el); if (r !== null) el.classList.toggle("hidden", r); });
    document.querySelectorAll("[data-enable-when]").forEach(function (el) { var r = match("data-enable-when", el); if (r !== null) el.classList.toggle("disabled", !r); });
    document.querySelectorAll("[data-lock-when]").forEach(function (el) { var r = match("data-lock-when", el); if (r !== null) el.classList.toggle("is-locked", r); });
    document.querySelectorAll('[data-set-state^="' + group + '="]').forEach(function (el) {
      var v = el.getAttribute("data-set-state").split("=")[1];
      if (el.matches(".ss-btn, .seg, .tab, .m-tab")) el.classList.toggle("active", v === value);
    });
  }
  function gotoStep(w, n) {
    document.querySelectorAll('[data-wizard="' + w + '"] .step').forEach(function (s, i) {
      s.classList.toggle("done", i + 1 < n); s.classList.toggle("active", i + 1 === n);
      var c = s.querySelector(".circle"); if (c) c.textContent = i + 1 < n ? "✓" : String(i + 1);
    });
    document.querySelectorAll('[data-wizard-panel="' + w + '"]').forEach(function (p) { p.classList.toggle("hidden", Number(p.getAttribute("data-step")) !== n); });
    document.body.setAttribute("data-step-" + w, n);
    var scroller = document.querySelector(".m-body"); if (scroller) scroller.scrollTop = 0; else window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function curStep(w) { return Number(document.body.getAttribute("data-step-" + w) || 1); }

  function bindEvents() {
    document.addEventListener("click", function (e) {
      var t;
      if (e.target.closest(".disabled")) { e.preventDefault(); return; }
      if ((t = e.target.closest("[data-open]"))) { e.preventDefault(); openLayer(t.getAttribute("data-open")); }
      if ((t = e.target.closest("[data-close]"))) { e.preventDefault(); closeLayer(t); }
      if (e.target.classList.contains("mask") || e.target.classList.contains("drawer-mask")) e.target.classList.remove("open");
      if ((t = e.target.closest("[data-set-state]"))) { var kv = t.getAttribute("data-set-state").split("="); setState(kv[0], kv[1]); }
      if ((t = e.target.closest(".radio-card, .service-card"))) {
        t.parentElement.querySelectorAll(".radio-card, .service-card").forEach(function (c) { c.classList.remove("selected"); });
        t.classList.add("selected");
      }
      if ((t = e.target.closest(".tabs [data-tab], .m-tabs [data-tab]"))) {
        var tabs = t.closest(".tabs, .m-tabs"); var g = tabs.getAttribute("data-tabs");
        tabs.querySelectorAll("[data-tab]").forEach(function (x) { x.classList.toggle("active", x === t); });
        document.querySelectorAll('[data-tab-panel^="' + g + ':"]').forEach(function (p) { p.classList.toggle("hidden", p.getAttribute("data-tab-panel") !== g + ":" + t.getAttribute("data-tab")); });
      }
      if ((t = e.target.closest(".segmented .seg"))) t.parentElement.querySelectorAll(".seg").forEach(function (x) { x.classList.toggle("active", x === t); });
      if ((t = e.target.closest("[data-wizard-next]"))) { var w1 = t.getAttribute("data-wizard-next"); gotoStep(w1, curStep(w1) + 1); }
      if ((t = e.target.closest("[data-wizard-prev]"))) { var w2 = t.getAttribute("data-wizard-prev"); gotoStep(w2, curStep(w2) - 1); }
      if ((t = e.target.closest("[data-wizard-goto]"))) { var kv2 = t.getAttribute("data-wizard-goto").split(":"); gotoStep(kv2[0], Number(kv2[1])); }
      if ((t = e.target.closest("[data-toast]"))) { e.preventDefault(); toast(t.getAttribute("data-toast")); }
      if ((t = e.target.closest("[data-go]"))) { var url = t.getAttribute("data-go"); setTimeout(function () { location.href = url; }, t.hasAttribute("data-toast") ? 700 : 0); }
      if ((t = e.target.closest("[data-toggle-notes]"))) {
        var hide = !document.body.classList.contains("hide-notes");
        document.body.classList.toggle("hide-notes", hide);
        try { localStorage.setItem("proto-hide-notes", hide ? "1" : "0"); } catch (err) {}
        syncNotesLabel();
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") document.querySelectorAll(".mask.open, .drawer-mask.open").forEach(function (m) { m.classList.remove("open"); });
    });
  }
  function syncNotesLabel() {
    document.querySelectorAll("[data-notes-label]").forEach(function (l) { l.textContent = document.body.classList.contains("hide-notes") ? "关" : "开"; });
  }

  function init() {
    renderLayout();
    bindEvents();
    document.querySelectorAll("[data-icon]").forEach(function (el) { el.outerHTML = icon(el.getAttribute("data-icon"), el.getAttribute("class")); });
    try { if (localStorage.getItem("proto-hide-notes") === "1") document.body.classList.add("hide-notes"); } catch (err) {}
    syncNotesLabel();
    var ds = document.body.getAttribute("data-default-state");
    if (ds) ds.split(";").forEach(function (kv) { kv = kv.split("="); if (kv[0] && kv[1]) setState(kv[0].trim(), kv[1].trim()); });
    var qs = query("state"); if (qs) qs.split(";").forEach(function (kv) { kv = kv.split("="); if (kv[1]) setState(kv[0], kv[1]); });
    document.querySelectorAll("[data-wizard]").forEach(function (w) { gotoStep(w.getAttribute("data-wizard"), Number(query("step")) || 1); });
    document.querySelectorAll(".tabs[data-tabs], .m-tabs[data-tabs]").forEach(function (tabs) {
      var a = tabs.querySelector("[data-tab].active") || tabs.querySelector("[data-tab]"); if (a) a.click();
    });
    var op = query("open"); if (op) openLayer(op);
  }

  window.Proto = { config: C, PAGES: PAGES, ENDS: ENDS, THEMES: THEMES, icon: icon, href: href, byId: byId, esc: esc, applyTheme: applyTheme, themeOf: themeOf, toast: toast, setState: setState, gotoStep: gotoStep, open: openLayer };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
