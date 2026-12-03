# config.js 编写指南

`prototype/js/config.js` 定义整个原型的结构。引擎（app.js）和导航首页（index.html）全部读取它。示例文件中是“设备报修”项目，开工时**整体替换**为你的项目内容，结构保持不变。

写完后打开 `index.html` 检查：没有报错、各端卡片、流程、页面目录都正确。

---

## 1. product：产品信息

```js
product: {
  name: "企业设备报修工单系统",      // 完整名称：导航首页标题、浏览器标题
  shortName: "设备报修平台",          // 侧边栏 Logo 文字，不超过 8 个汉字
  logoIcon: "tool",                  // 可选，Logo 图标名，默认 dashboard
  version: "v1.0",
  date: "2026-11-30",
  basis: "《设备报修系统需求说明书 v1.0》",
  canvas: "PC Web 1440px · 移动端 H5 390px",
  description: "2–3 句话的产品定位，显示在导航首页"
}
```

## 2. ends：端

```js
ends: {
  admin:  { name: "管理后台", theme: "blue", layout: "admin", tenant: "星海制造集团", user: "林涛", role: "运维主管",
            users: "运维主管、维修工程师", home: "AD-01", searchPlaceholder: "搜索工单号 / 设备" },
  mobile: { name: "员工端 H5", theme: "cyan", layout: "mobile", user: "周婷", role: "生产部员工", users: "全体员工", home: "MB-01" },
  public: { name: "公共页面", theme: "purple", layout: "none", users: "所有用户", home: "CM-01" }
}
```

| 字段 | 说明 |
| --- | --- |
| key（如 admin） | 端标识，只用小写英文，页面的 `end` 字段引用它 |
| name | 端名称，显示在顶栏、面包屑、导航首页 |
| theme | 主题色：`blue` `indigo` `cyan` `green` `orange` `red` `purple` `gray`。多个端用不同颜色 |
| layout | `admin`（PC 侧边栏布局）/ `mobile`（手机外框 + 底部标签栏）/ `none`（无框架，登录、公开页） |
| tenant | PC 顶栏左侧显示的组织名称（可选） |
| user / role | 默认登录用户姓名和角色，取自示例数据表 |
| users | 导航首页端卡片上的“使用角色”说明 |
| home | 该端首页的页面编号，面包屑第一级链接到它 |
| searchPlaceholder | PC 顶栏搜索框提示（可选） |

## 3. pages：页面注册表（最重要）

```js
pages: [
  { id: "AD-02", end: "admin", name: "工单列表", file: "ad-02-ticket-list.html", p: "P0", desc: "筛选、查看、派单、导出工单" },
  { id: "AD-03", end: "admin", name: "工单详情", file: "ad-03-ticket-detail.html", p: "P0", menu: "AD-02", parent: "AD-02", desc: "…" },
  { id: "AD-04", end: "admin", name: "派单（弹窗）", file: "ad-03-ticket-detail.html?open=modal-dispatch", p: "P0", alias: true, menu: "AD-02", desc: "…" }
]
```

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| id | 是 | 页面编号，与页面 `<body data-page>` 一致 |
| end | 是 | 所属端 key |
| name | 是 | 页面名称（菜单、标题、面包屑、移动端导航栏） |
| file | 是 | 文件名（不含 `pages/`）。弹窗或状态别名写成 `所属页面.html?open=弹窗ID` 或 `?state=组=值` |
| p | 是 | 优先级 P0 / P1 / P2 |
| desc | 建议 | 一句话说明，显示在导航首页目录和移动端左侧说明栏 |
| menu | 否 | 访问本页时高亮哪个菜单（填菜单对应的页面编号）。详情页、编辑页填所属列表页 |
| parent | 否 | 面包屑上级 / 移动端返回按钮目标 |
| layout | 否 | 覆盖端的 layout，如某个 admin 端页面需要无框架时写 `none` |
| alias | 否 | `true` 表示不单独建文件（弹窗、状态入口），只在目录和流程中出现 |

规则：
- 页面顺序 = 导航首页目录顺序，建议按端、再按编号排列。
- 规划中的每个页面都要登记；登记了的非 alias 页面都必须创建文件。

## 4. menus：菜单

**PC 端（侧边菜单）**：
```js
admin: [
  { page: "AD-01", icon: "dashboard" },                 // label 省略时用页面名称
  { page: "AD-02", icon: "list", label: "工单管理", badge: 12 },
  { group: "系统设置" },                                 // 分组标题
  { page: "AD-08", icon: "users" },
  { page: "AD-09", icon: "shield", sub: true },          // 二级缩进样式
  { label: "设备档案", icon: "cpu", toast: "本期原型未包含此页面" }  // 占位菜单
]
```

**移动端（底部标签栏，3–5 项）**：
```js
mobile: [
  { page: "MB-01", icon: "home", label: "首页" },
  { page: "MB-03", icon: "file", label: "订单", badge: 1 },
  { page: "MB-06", icon: "user", label: "我的" }
]
```
移动端规则：在标签栏中的页面显示标签栏、不显示返回按钮；其他页面显示返回按钮、不显示标签栏。

图标名称见 `04-component-patterns.md` 第 1 节。

## 5. flows：核心流程

```js
flows: [
  { title: "员工报修到验收（主流程）", steps: [
    ["MB-02", "员工扫码报修"],
    ["AD-04", "派单给工程师"],
    ["AD-03", "工程师处理", "state=status=processing"],   // 第三项：附加到 URL 的参数
    ["MB-04", "员工验收确认", "state=status=accept"]
  ]}
]
```
- 每条流程 3–9 个节点；节点文字 4–10 个字，写“谁做什么”。
- 第三项可写 `state=组=值`（定位状态）、`step=2`（向导第几步）、`open=弹窗ID`（自动打开弹窗）；多个参数用 `&` 连接。
- 被引用的页面必须已在 pages 中登记。

## 6. legend：状态色图例

```js
legend: [ ["gray", "待派单 / 已关闭"], ["blue", "处理中"], ["orange", "待验收"], ["red", "已驳回"], ["green", "已完成"] ]
```
颜色可选：`gray` `blue` `orange` `red` `green` `purple` `cyan`。与 `05-design-system.md` 的状态颜色保持一致。不需要图例时写空数组。

## 7. 常见错误

| 错误 | 后果 | 修正 |
| --- | --- | --- |
| 字符串缺引号、末尾多逗号后又少括号 | 整个原型白屏或只显示错误提示 | 用浏览器打开 index.html，有问题时逐段检查语法 |
| page 的 end 写错 | 页面主题和菜单不对 | end 必须是 ends 中的 key |
| menu / parent 写成页面名称 | 菜单不高亮、面包屑缺失 | 必须写页面编号 |
| 页面文件里没有引入 config.js | 页面无布局 | 先 `../js/config.js`，后 `../js/app.js` |
