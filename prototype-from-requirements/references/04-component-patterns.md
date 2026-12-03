# 组件片段库

所有类名都已在 `css/styles.css` 中定义。复制片段后只改文字和数据，不改结构。示例页中有每个组件的真实用法。

---

## 1. 交互属性速查（无需写 JS）

| 属性 | 写在哪里 | 效果 |
| --- | --- | --- |
| `data-open="ID"` | 按钮、链接 | 打开弹窗 `.mask#ID` 或抽屉 `.drawer-mask#ID` |
| `data-close` | 弹窗内按钮 | 关闭所在弹窗 |
| `data-toast="文字"` | 按钮、链接 | 弹出成功提示（会阻止链接跳转） |
| `data-go="页面.html"` | 按钮 | 跳转；与 data-toast 同用时延迟 0.7 秒 |
| `data-set-state="组=值"` | 任意可点元素 | 设置状态组的值 |
| `data-show="组=值1,值2"` | 任意元素 | 状态匹配时显示，否则隐藏 |
| `data-hide="组=值1,值2"` | 任意元素 | 状态匹配时隐藏，否则显示 |
| `data-enable-when="组=值1,值2"` | 按钮 | 状态匹配时可用，否则置灰（初始写 `class="… disabled"`） |
| `data-lock-when="组=值1,值2"` | 表单容器 | 状态匹配时内部输入框只读并显示锁图标；内部 `.lock-hide` 元素隐藏 |
| `data-wizard="w"` | `.steps` | 声明步骤向导 |
| `data-wizard-panel="w" data-step="N"` | 每步内容 | 只显示当前步 |
| `data-wizard-next/prev="w"`、`data-wizard-goto="w:N"` | 按钮 | 下一步 / 上一步 / 跳到第 N 步 |
| `.tabs[data-tabs="g"]` 或 `.m-tabs[data-tabs="g"]` + `[data-tab="x"]` | 页签 | 切换 `[data-tab-panel="g:x"]` |
| `data-aside` | 移动端页面中 `#app-content` 外的元素 | 移到手机框左侧说明栏 |
| `<i data-icon="名称" class="可选"></i>` | 任意位置 | 渲染为图标 |
| URL `?state=组=值;组2=值` | 链接 | 打开时进入指定状态 |
| URL `?step=N` / `?open=ID` | 链接 | 向导直接到第 N 步 / 自动打开弹窗 |

`.radio-card`、`.service-card` 点击会自动选中（同一父元素内单选）；`.segmented .seg` 点击自动切换高亮。

**图标名**：home dashboard folder list check-square file edit alert branch link settings building users user shield code scroll bell inbox search plus download upload lock eye refresh arrow-right chevron-right info check-circle x-circle pause copy clock calendar chart cpu tool scan camera phone map message star money cart filter trash logout

---

## PC 端组件

### 2. 页面标题区
```html
<div class="page-header">
  <div><h1>订单管理</h1><div class="desc">一句话说明本页用途。</div></div>
  <div class="actions"><button class="btn"><i data-icon="download"></i>导出</button><a class="btn btn-primary" href="…"><i data-icon="plus"></i>新建订单</a></div>
</div>
```

### 3. 统计卡
```html
<div class="grid-4 mb-16">
  <a class="stat-card" href="列表页.html"><div class="label">待审核<span class="stat-icon"><i data-icon="inbox"></i></span></div><div class="big-num">12</div><div class="foot">最早提交于 2 天前</div></a>
  <a class="stat-card warning" href="…"><div class="label">已超时<span class="stat-icon"><i data-icon="alert"></i></span></div><div class="big-num">3</div><div class="foot">需尽快处理</div></a>
</div>
```

### 4. 筛选区
```html
<div class="card mb-16">
  <div class="filter-bar">
    <div class="field"><label>关键字</label><input class="input" placeholder="订单号 / 客户名称"></div>
    <div class="field"><label>状态</label><select class="select"><option>全部</option></select></div>
    <div class="field"><label>创建时间</label><input class="input" value="2026-11-01 ~ 2026-11-30"></div>
    <div class="filter-actions"><button class="btn">重置</button><button class="btn btn-primary"><i data-icon="search"></i>查询</button></div>
  </div>
</div>
```
每行 4 格；“重置 / 查询”始终占最后一格。

### 5. 表格 + 分页
```html
<div class="card">
  <div class="table-toolbar">
    <div class="segmented"><span class="seg active">全部 128</span><span class="seg">待审核 12</span></div>
    <span class="text-3 fs-13">数据更新于 10:15</span>
  </div>
  <div class="table-wrap">
    <table class="table">
      <thead><tr><th>订单号</th><th>客户</th><th class="col-num">金额（元）</th><th>状态</th><th>创建时间</th><th>操作</th></tr></thead>
      <tbody>
        <tr>
          <td><a class="mono" href="详情.html?state=status=pending">SO-2026-11-0091</a></td>
          <td>华东科技有限公司<div class="sub">联系人：李明</div></td>
          <td class="col-num">28,600.00</td>
          <td><span class="tag tag-orange">待审核</span></td>
          <td class="nowrap">2026-11-30 09:18</td>
          <td><span class="link-actions"><a href="…">查看</a><a data-open="modal-x">审核</a><a class="danger">删除</a></span></td>
        </tr>
        <!-- 异常行：<tr class="row-warning"> -->
      </tbody>
    </table>
  </div>
  <div class="pagination"><span>共 128 条</span><span class="page">‹</span><span class="page active">1</span><span class="page">2</span><span class="page">3</span><span class="page">›</span></div>
</div>
```
单元格两行信息：主信息 + `<div class="sub">次要信息</div>`。

### 6. 标签
```html
<span class="tag tag-green">已完成</span>          <!-- 状态：带圆点 -->
<span class="tag plain tag-red">紧急</span>        <!-- 分类：不带圆点 -->
<span class="tag tag-outline">V2</span>            <!-- 版本、编码 -->
<span class="tag tag-green"><i data-icon="lock"></i>已锁定</span>
<span class="pill-recommend">推荐</span>
<span class="source-tag">手工录入</span><span class="source-tag api"><i data-icon="code"></i>系统接口</span>
<span class="badge">3</span>
```
颜色：`tag-gray` `tag-blue` `tag-orange` `tag-red` `tag-green` `tag-purple` `tag-cyan`。

### 7. 摘要卡 + 描述列表
```html
<div class="summary-card">
  <div class="s-head">
    <h1 class="mono">SO-2026-11-0091</h1>
    <span class="tag tag-orange">待审核</span>
    <div class="actions"><button class="btn btn-danger" data-open="modal-reject">驳回</button><button class="btn btn-primary" data-open="modal-pass">审核通过</button></div>
  </div>
  <div class="desc-list cols-4">
    <div class="desc-item"><span class="k">客户</span><span class="v">华东科技有限公司</span></div>
    <div class="desc-item"><span class="k">金额</span><span class="v">¥ 28,600.00</span></div>
    <div class="desc-item span-all"><span class="k">备注</span><span class="v">占满整行的长文本</span></div>
  </div>
</div>
```
`.desc-list` 默认 3 列，可加 `cols-2` / `cols-4`。

### 8. 横幅
```html
<div class="banner banner-error">
  <i data-icon="x-circle" class="b-icon"></i>
  <div class="b-body"><div class="b-title">审核驳回 · 王芳 · 2026-11-29 15:20</div>驳回原因：发票抬头与合同不一致，请修改后重新提交。</div>
  <span class="b-action"><button class="btn btn-sm btn-primary">去修改</button></span>
</div>
```
类型：`banner-info` 提示、`banner-warning` 待处理 / 即将超时、`banner-error` 驳回 / 失败 / 作废、`banner-success` 完成、`banner-lock` 已锁定。

### 9. 页签
```html
<div class="card">
  <div class="tabs" data-tabs="d">
    <span class="tab active" data-tab="info">基本信息</span>
    <span class="tab" data-tab="log">操作日志</span>
  </div>
  <div data-tab-panel="d:info">…</div>
  <div data-tab-panel="d:log">…</div>
</div>
```

### 10. 进度条（详情页，一个状态一条）
```html
<div class="steps" data-show="status=processing">
  <div class="step done"><span class="circle">✓</span><span class="s-title">提交</span><span class="line"></span></div>
  <div class="step active"><span class="circle">2</span><span class="s-title">审核</span><span class="line"></span></div>
  <div class="step"><span class="circle">3</span><span class="s-title">完成</span></div>
</div>
```
已完成步骤 `done` + ✓，当前步骤 `active`，最后一步不写 `.line`。

### 11. 并行阶段看板（多环节 / 多部门并行处理时）
```html
<div class="stage-board">
  <div class="stage-lane">
    <div class="lane-title"><span>主线</span><span class="text-3">A → B</span></div>
    <div class="stage-row">
      <div class="stage-card s-locked"><div class="st-name">环节 A <span class="tag tag-green">已完成</span></div><div class="st-meta">负责人：王芳<br>2026-11-20 16:10</div><div class="st-foot"><a>查看</a></div></div>
      <div class="stage-arrow"><i data-icon="arrow-right"></i></div>
      <div class="stage-card s-draft">…</div>
    </div>
  </div>
  <div class="stage-lane"><div class="lane-title"><span>并行环节</span></div><div class="stage-row"><div class="stage-card s-review">…</div></div></div>
</div>
```
卡片状态：`s-none` `s-draft` `s-review` `s-return` `s-locked` `s-ref`。列表中可用迷你进度：
`<span class="mini-stages"><i class="locked"></i><i class="draft"></i><i></i></span>`

### 12. 指标并列卡（需要并列展示多个独立结果时）
```html
<div class="result-pair">
  <div class="result-card accent-blue"><div class="rc-label">指标 A</div><div class="rc-value">72.5<small>分</small></div><div class="rc-sub">说明</div></div>
  <div class="result-card accent-purple"><div class="rc-label">指标 B</div><div class="rc-value level-mid">中</div><div class="rc-sub">说明</div></div>
</div>
<div class="result-note"><i data-icon="info"></i>补充说明</div>
```
强调色：`accent-blue` `accent-purple` `accent-green` `accent-orange` `accent-red`；等级文字：`level-low` `level-mid` `level-high`。

### 13. 表单
```html
<div class="form-section">
  <div class="form-section-title">基本信息</div>
  <div class="form-grid">                      <!-- 三列：form-grid cols-3 -->
    <div class="field"><label><span class="req">*</span>客户名称</label><input class="input" value="华东科技有限公司"></div>
    <div class="field"><label>重量</label><div class="input-group"><input class="input" value="24.5"><span class="addon">kg</span></div></div>
    <div class="field"><label>所属部门</label><input class="input" value="自动带出" readonly><div class="help">根据申请人自动带出</div></div>
    <div class="field"><label><span class="req">*</span>手机号</label><input class="input error" value="1381234"><div class="err">请输入 11 位手机号</div></div>
    <div class="field"><label>紧急程度</label><div class="segmented"><span class="seg active">紧急</span><span class="seg">一般</span></div></div>
    <div class="field span-all"><label>备注</label><textarea class="textarea"></textarea></div>
    <div class="field span-all"><label>类型</label><label class="radio"><input type="radio" name="t" checked>选项一</label><label class="checkbox"><input type="checkbox">选项二</label></div>
    <div class="field span-all"><label>附件</label><div class="upload-zone"><i data-icon="upload"></i> 点击或拖拽上传</div></div>
  </div>
</div>
```
锁定只读：外层容器加 `data-lock-when="status=locked"`。可编辑明细行：用 `.table`，单元格里放 `.input`，表格下加“添加一行”按钮。

### 14. 步骤向导
```html
<div class="card">
  <div class="steps" data-wizard="w">
    <div class="step"><span class="circle">1</span><span class="s-title">选择类型</span><span class="line"></span></div>
    <div class="step"><span class="circle">2</span><span class="s-title">填写信息</span><span class="line"></span></div>
    <div class="step"><span class="circle">3</span><span class="s-title">确认提交</span></div>
  </div>
  <div data-wizard-panel="w" data-step="1">…<div class="footer-bar"><button class="btn">取消</button><button class="btn btn-primary" data-wizard-next="w">下一步</button></div></div>
  <div data-wizard-panel="w" data-step="2">…<div class="footer-bar"><button class="btn" data-wizard-prev="w">上一步</button><button class="btn btn-primary" data-wizard-next="w">下一步</button></div></div>
  <div data-wizard-panel="w" data-step="3">…<div class="footer-bar"><button class="btn" data-wizard-prev="w">上一步</button><button class="btn btn-primary" data-wizard-goto="w:4">提交</button></div></div>
  <div data-wizard-panel="w" data-step="4"><!-- 成功页，见第 19 节 --></div>
</div>
```

### 15. 选择卡片
```html
<!-- 大卡片（选择业务类型） -->
<div class="grid-3">
  <div class="service-card selected"><span class="sc-check">✓</span><div class="sc-icon"><i data-icon="file"></i></div><h3>类型 A</h3><ul><li>说明 1</li><li>说明 2</li></ul></div>
</div>
<!-- 单选卡片列表（选择对象、选择处理方式） -->
<div class="radio-cards">
  <div class="radio-card" data-set-state="pick=a"><span class="rc-dot"></span><div class="rc-body"><div class="rc-title">选项 A <span class="tag tag-green">推荐</span></div><div class="rc-desc">说明文字</div></div></div>
  <div class="radio-card dashed" data-set-state="pick=none"><span class="rc-dot"></span><div class="rc-body"><div class="rc-title">都不选</div></div></div>
</div>
<button class="btn btn-primary disabled" data-enable-when="pick=a,none">下一步</button>
```
横排：`radio-cards row`。

### 16. 弹窗 / 确认弹窗 / 抽屉（放在 #app-content 外）
```html
<div class="mask" id="modal-pass">
  <div class="modal">                      <!-- 宽弹窗：modal wide -->
    <div class="modal-header"><h2>审核通过</h2><span class="modal-close" data-close>×</span></div>
    <div class="modal-body">
      <div class="flex gap-12 items-start"><span class="confirm-icon"><i data-icon="alert"></i></span><div><b>通过后订单将进入发货流程。</b><div class="text-2 mt-8">确认通过？</div></div></div>
    </div>
    <div class="modal-footer"><button class="btn" data-close>取消</button><button class="btn btn-primary" data-close data-set-state="status=passed" data-toast="审核已通过">确认通过</button></div>
  </div>
</div>

<div class="drawer-mask" id="drawer-history">
  <div class="drawer">
    <div class="modal-header"><h2>变更历史</h2><span class="modal-close" data-close>×</span></div>
    <div class="modal-body">…</div>
    <div class="modal-footer"><button class="btn" data-close>关闭</button></div>
  </div>
</div>
```
驳回、拒绝、删除、关闭类弹窗必须有必填原因；危险确认按钮用 `btn-danger-solid`。

### 17. 时间线 / 变更对比 / 版本链
```html
<ul class="timeline">
  <li class="green"><div class="t-title">审核通过 · 王芳</div><div class="t-time">2026-11-30 10:20</div><div class="t-body">意见：同意</div></li>
  <li class="red"><div class="t-title">驳回 · 王芳</div><div class="t-time">…</div></li>
  <li><div class="t-title">修改订单 · 李明</div><div class="t-time">…</div><div class="diff">金额：<del>26,000.00</del> → <ins>28,600.00</ins></div></li>
  <li class="gray"><div class="t-title">创建 · 李明</div><div class="t-time">…</div></li>
</ul>
<div class="version-chain"><span class="version-node old">V1 · 已被替代</span><i data-icon="arrow-right"></i><span class="version-node current">V2 · 当前</span></div>
```
圆点颜色：默认主题色、`green` `orange` `red` `gray`；最新记录在最上面。

### 18. 附件 / 文档预览
```html
<ul class="file-list">
  <li><span class="f-icon">PDF</span><div>合同扫描件.pdf<div class="f-meta">1.2 MB · 李明 · 2026-11-28</div></div><span class="f-actions"><a>预览</a><a>下载</a><a class="text-red lock-hide">删除</a></span></li>
  <li><span class="f-icon xls">XLS</span>…</li>
</ul>
<div class="doc-preview"><div class="doc-page"><div class="watermark"></div><h1>文档标题</h1><div class="doc-no">编号：…</div><div class="doc-line"></div><div class="doc-line w80"></div><div class="doc-line w60"></div></div></div>
```
图片占位：`<div class="m-photos"><span class="m-photo"></span><span class="m-photo add">+</span></div>`（PC 端也可用）。

### 19. 空状态 / 结果页
```html
<div class="empty"><div class="e-icon"><i data-icon="inbox"></i></div><div class="e-title">暂无订单</div><div>创建的订单会显示在这里。</div><a class="btn btn-primary mt-16" href="…">新建订单</a></div>

<div class="result-page">
  <div class="r-icon">✓</div>                  <!-- 警告 r-icon warn；失败 r-icon err -->
  <h1>提交成功</h1>
  <div class="text-2">单号 <b class="mono">SO-2026-11-0092</b>，等待审核。</div>
  <div class="flex gap-8 mt-24 justify-center"><a class="btn btn-primary" href="…">查看详情</a><a class="btn" href="…">返回列表</a></div>
</div>
```

### 20. 底部固定操作栏
```html
<div class="footer-bar"><span class="left">提示文字</span><button class="btn">保存草稿</button><button class="btn btn-primary">提交</button></div>
```
放在 `#app-content` 末尾或 `.card` 末尾均可。

### 21. 侧栏审批面板
```html
<div class="grid-side">
  <div class="card">左侧：只读内容</div>
  <div class="card">
    <div class="card-header"><h2>审批意见</h2></div>
    <div class="field"><label>意见（驳回时必填）</label><textarea class="textarea"></textarea></div>
    <div class="flex gap-8 mt-16"><button class="btn btn-danger flex-1" data-open="modal-reject">驳回</button><button class="btn btn-primary flex-1" data-open="modal-pass">通过</button></div>
  </div>
</div>
```

### 22. 权限矩阵
```html
<div class="grid-side-left">
  <div class="card">角色列表</div>
  <div class="card">
    <table class="table">
      <thead><tr><th>功能 \ 操作</th><th class="text-center">查看</th><th class="text-center">新增</th><th class="text-center">编辑</th><th class="text-center">删除</th></tr></thead>
      <tbody><tr><td>订单</td><td class="text-center"><input type="checkbox" checked></td><td class="text-center"><input type="checkbox"></td><td class="text-center"><input type="checkbox"></td><td class="text-center text-3">—</td></tr></tbody>
    </table>
  </div>
</div>
```

### 23. 登录页结构
见示例 `cm-01-login.html`：`.auth-page` > `.auth-visual`（品牌区）+ `.auth-form`（表单区）。公开页：`#app-content` 加 `class="public-page"`，内含 `.public-header` 和 `.public-body`。

---

## 移动端组件（端 layout 为 mobile 时使用）

### 24. 首页色块 + 宫格
```html
<div class="m-hero"><div class="fs-13">组织名</div><div class="fw-600 mt-8 fs-20">你好，周婷</div></div>
<div class="m-section">
  <div class="m-card"><div class="m-grid">
    <a href="…"><div class="g-icon"><i data-icon="scan"></i></div>扫码</a>
    <a href="…"><div class="g-icon"><i data-icon="edit"></i></div>申请</a>
  </div></div>
</div>
```
`.m-hero` 后紧跟的 `.m-section` 会自动上移叠在色块上。首页 `<body>` 加 `data-no-navbar`。

### 25. 分组标题 / 卡片 / 单元格
```html
<div class="m-section">
  <div class="m-section-title">进行中 <a href="…">全部</a></div>
  <div class="m-card">卡片内容</div>
  <div class="m-cells">
    <div class="m-cell"><span class="c-label">订单号</span><span class="c-value mono">SO-2026-11-0091</span></div>
    <div class="m-cell"><span class="c-label"><span class="req">*</span>类型</span><span class="c-value">请选择</span><span class="c-arrow">›</span></div>
    <div class="m-cell"><span class="c-label">数量</span><span class="c-value"><input value="2"></span></div>
    <div class="m-cell vertical"><span class="c-label">备注</span><textarea placeholder="请输入"></textarea></div>
  </div>
</div>
```

### 26. 列表卡片 / 页签 / 搜索
```html
<div class="m-tabs" data-tabs="t"><span class="m-tab active" data-tab="all">全部</span><span class="m-tab" data-tab="doing">进行中</span></div>
<div class="m-search"><i data-icon="search"></i>搜索订单号</div>
<div class="m-section" data-tab-panel="t:all">
  <a class="m-list-item" href="详情.html?state=status=doing">
    <div class="li-head"><span class="li-title">标题</span><span class="tag tag-blue">进行中</span></div>
    <div class="li-meta">次要信息一<br>次要信息二</div>
  </a>
</div>
```

### 27. 底部按钮栏（自动固定在手机底部）
```html
<div class="m-bottom-bar"><button class="m-btn-block ghost">次要</button><button class="m-btn-block" data-open="modal-submit">主要</button></div>
```
写在 `#app-content` 内即可；随状态变化时写多个，各带 `data-show`。

### 28. 移动端弹窗 / 底部弹层
```html
<div class="mask" id="modal-submit">          <!-- 居中确认 -->
  <div class="modal">
    <div class="modal-header"><h2>确认提交？</h2></div>
    <div class="modal-body">提交后不可修改</div>
    <div class="modal-footer"><button class="btn" data-close>取消</button><button class="btn btn-primary" data-close data-set-state="form=success">提交</button></div>
  </div>
</div>
<div class="mask sheet" id="sheet-x">…同结构，从底部弹出…</div>
```
弹层会自动移入手机框内显示。

### 29. 移动端状态切换器（放在手机左侧）
```html
<div class="state-switcher" data-aside>
  <span class="ss-label">原型状态：</span>
  <span class="ss-btn" data-set-state="status=doing">进行中</span>
  <span class="ss-btn" data-set-state="status=done">已完成</span>
</div>
```
写在 `#app-content` **外面**、`<body>` 内。

---

## 原型专用

### 30. 状态切换器（PC）
```html
<div class="state-switcher">
  <span class="ss-label">原型状态演示：</span>
  <span class="ss-btn" data-set-state="status=pending">待审核</span>
  <span class="ss-btn" data-set-state="status=passed">已通过</span>
  <span class="ss-btn" data-set-state="status=rejected">已驳回</span>
</div>
```
放在 `#app-content` 的第一个位置；`<body data-default-state="status=pending">` 设初始值。一个页面可以有多组。

### 31. 批注
```html
<span class="note" data-note="待确认 Q3：驳回后是否需要重新走一级审批。原型暂按直接退回申请人。">Q3</span>
```
“批注：关”时，批注和状态切换器全部隐藏。

### 32. 工具类
间距：`mt-8/16/24` `mb-8/16/24` `ml-8` `mr-8` `gap-8/12/16/24`；布局：`flex` `flex-between` `flex-1` `flex-wrap` `items-start` `justify-center` `grid-2/3/4` `grid-side` `grid-side-left`；文字：`text-2` `text-3` `text-red` `text-green` `text-orange` `fs-12/13/16/18/20` `fw-600` `mono` `num` `big-num` `text-right` `text-center`；其他：`hidden` `max-w-760` `w-100` `w-160` `card outline`。
