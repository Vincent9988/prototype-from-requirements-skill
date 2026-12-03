/* =========================================================
   原型配置 config.js  ——  每个项目只需要改这一个 JS 文件
   当前内容是“企业设备报修工单系统”示例，开工时整体替换为你的项目。
   字段说明见 references/03-config-guide.md
   ========================================================= */
window.PROTO_CONFIG = {

  /* 1. 产品信息（显示在原型导航首页、侧边栏 Logo、登录页） */
  product: {
    name: "企业设备报修工单系统",
    shortName: "设备报修平台",           // 侧边栏 Logo 文字，建议不超过 8 个汉字
    version: "v1.0",
    date: "2026-11-30",
    basis: "《设备报修系统需求说明书 v1.0》",
    canvas: "PC Web 1440px · 移动端 H5 390px",
    description: "面向制造企业的设备报修与维修管理系统。员工通过手机提交报修，运维主管在管理后台派单，维修工程师处理并由报修人验收，全过程可追溯。"
  },

  /* 2. 端（角色入口）。layout：admin = PC 后台；mobile = 手机；none = 无框架页面（登录、公开页）
        theme 可选：blue / indigo / cyan / green / orange / red / purple / gray */
  ends: {
    admin:  { name: "管理后台", theme: "blue", layout: "admin", tenant: "星海制造集团", user: "林涛", role: "运维主管", users: "运维主管、维修工程师、系统管理员", home: "AD-01" },
    mobile: { name: "员工端 H5", theme: "cyan", layout: "mobile", user: "周婷", role: "生产部员工", users: "全体员工（报修、验收）", home: "MB-01" },
    public: { name: "公共页面", theme: "purple", layout: "none", users: "所有用户", home: "CM-01" }
  },

  /* 3. 页面注册表：所有页面必须先登记在这里，文件名一经确定不再修改
        id 编号 | end 所属端 | name 页面名 | file 文件名 | p 优先级 | menu 高亮哪个菜单 | parent 面包屑上级 / 移动端返回目标
        desc 页面说明（导航页与移动端侧栏展示）| alias: true 表示指向其他页面的弹窗或状态，不单独建文件 */
  pages: [
    { id: "CM-01", end: "public", name: "登录页", file: "cm-01-login.html", p: "P0", desc: "账号密码登录，按账号角色进入对应端" },

    { id: "AD-01", end: "admin", name: "工作台", file: "ad-01-dashboard.html", p: "P0", desc: "待办统计、超时预警、近期工单" },
    { id: "AD-02", end: "admin", name: "工单列表", file: "ad-02-ticket-list.html", p: "P0", desc: "筛选、查看、派单、导出工单" },
    { id: "AD-03", end: "admin", name: "工单详情", file: "ad-03-ticket-detail.html", p: "P0", menu: "AD-02", parent: "AD-02", desc: "工单信息、处理进度、操作记录；演示待派单 / 处理中 / 已驳回 / 已完成" },
    { id: "AD-04", end: "admin", name: "派单（弹窗）", file: "ad-03-ticket-detail.html?open=modal-dispatch", p: "P0", alias: true, menu: "AD-02", desc: "选择维修工程师与计划完成时间" },
    { id: "AD-05", end: "admin", name: "代员工新建工单", file: "ad-05-ticket-create.html", p: "P1", menu: "AD-02", parent: "AD-02", desc: "三步向导：选择设备 → 描述故障 → 确认提交" },

    { id: "MB-01", end: "mobile", name: "首页", file: "mb-01-home.html", p: "P0", desc: "快捷报修入口、进行中工单、通知" },
    { id: "MB-02", end: "mobile", name: "我要报修", file: "mb-02-report.html", p: "P0", desc: "扫码或选择设备，填写故障并上传照片" },
    { id: "MB-03", end: "mobile", name: "我的工单", file: "mb-03-my-tickets.html", p: "P0", desc: "按状态查看本人提交的工单" },
    { id: "MB-04", end: "mobile", name: "工单进度", file: "mb-04-ticket-progress.html", p: "P0", parent: "MB-03", desc: "处理进度时间线，待验收时可确认或驳回" }
  ],

  /* 4. 菜单。admin 端为侧边菜单（支持 group 分组）；mobile 端为底部标签栏（建议 3–5 项） */
  menus: {
    admin: [
      { page: "AD-01", icon: "dashboard" },
      { page: "AD-02", icon: "list", badge: 12 },
      { group: "系统" },
      { label: "设备档案", icon: "cpu", toast: "示例：此菜单页面未纳入本期原型" }
    ],
    mobile: [
      { page: "MB-01", icon: "home", label: "首页" },
      { page: "MB-02", icon: "plus", label: "报修" },
      { page: "MB-03", icon: "file", label: "我的", badge: 1 }
    ]
  },

  /* 5. 核心业务流程（原型导航首页逐个点击演示）。step：[页面编号, 节点文字, 可选 URL 参数] */
  flows: [
    { title: "员工报修到验收（主流程）", steps: [
      ["MB-02", "员工扫码报修"],
      ["AD-02", "主管查看新工单"],
      ["AD-04", "派单给工程师"],
      ["AD-03", "工程师处理", "state=status=processing"],
      ["MB-04", "员工验收确认", "state=status=accept"],
      ["AD-03", "工单完成", "state=status=done"]
    ]},
    { title: "验收不通过", steps: [
      ["MB-04", "员工驳回并说明原因", "state=status=accept"],
      ["AD-03", "工单退回重新处理", "state=status=rejected"]
    ]}
  ],

  /* 6. 状态色图例（导航首页展示）。颜色：gray / blue / orange / red / green / purple / cyan */
  legend: [
    ["gray", "待派单 / 已关闭"], ["blue", "处理中"], ["orange", "待验收 / 即将超时"],
    ["red", "已驳回 / 已超时"], ["green", "已完成"]
  ]
};
