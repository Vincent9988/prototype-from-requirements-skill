# prototype-from-requirements-skill

一个给 AI 使用的 Skill：**根据任意需求文档（PRD、需求说明书、功能清单），制作可点击的 HTML 高保真原型**，支持 PC 管理后台和移动端 H5 / App。

## 在线预览

模板自带一个“企业设备报修工单系统”示例项目，可以直接在浏览器里点击体验：

| 预览 | 链接 |
| --- | --- |
| **原型导航首页**（从这里开始） | https://vincent9988.github.io/prototype-from-requirements-skill/ |
| PC：登录页 | [cm-01-login](https://vincent9988.github.io/prototype-from-requirements-skill/pages/cm-01-login.html) |
| PC：工作台 | [ad-01-dashboard](https://vincent9988.github.io/prototype-from-requirements-skill/pages/ad-01-dashboard.html) |
| PC：列表页 | [ad-02-ticket-list](https://vincent9988.github.io/prototype-from-requirements-skill/pages/ad-02-ticket-list.html) |
| PC：详情页（可切换 5 种状态） | [ad-03-ticket-detail](https://vincent9988.github.io/prototype-from-requirements-skill/pages/ad-03-ticket-detail.html) |
| PC：步骤向导 | [ad-05-ticket-create](https://vincent9988.github.io/prototype-from-requirements-skill/pages/ad-05-ticket-create.html) |
| 移动端：首页 | [mb-01-home](https://vincent9988.github.io/prototype-from-requirements-skill/pages/mb-01-home.html) |
| 移动端：报修表单 | [mb-02-report](https://vincent9988.github.io/prototype-from-requirements-skill/pages/mb-02-report.html) |
| 移动端：我的工单 | [mb-03-my-tickets](https://vincent9988.github.io/prototype-from-requirements-skill/pages/mb-03-my-tickets.html) |
| 移动端：工单进度 | [mb-04-ticket-progress](https://vincent9988.github.io/prototype-from-requirements-skill/pages/mb-04-ticket-progress.html) |

预览内容来自 `gh-pages` 分支，它是 `prototype-from-requirements/assets/prototype-kit/` 的静态副本，由 GitHub Pages 直接发布。修改模板后需要同步一次 `gh-pages` 分支才会更新预览。

## 它做什么

1. **先分析需求、写原型规划**：提取端、角色、业务对象、状态流转、页面清单、核心流程、示例数据和待确认问题。
2. **写一个配置文件** `js/config.js`：产品信息、端、页面注册表、菜单、流程。侧边栏、顶栏、面包屑、手机外框、导航首页由引擎自动生成。
3. **逐页制作**：每类页面都有“必须包含的内容和状态”清单，配有 32 个可直接复制的组件片段。
4. **串联验收**：流程可从导航首页逐步点击，附自检清单和汇报讲稿模板。

页面很多时，导航首页支持搜索、按端和优先级筛选、分组折叠。

## 目录

```
prototype-from-requirements/
├── SKILL.md                  主说明（工作流程、铁律、美观与流程规则）
├── references/               需求分析方法、页面配方、config 指南、组件库、设计规范、验收清单
└── assets/prototype-kit/     脚手架：设计系统、布局引擎、导航首页、9 个示例页
```

## 如何使用

- **支持 Agent Skills 的工具**（如 Claude Code、Kiro）：把 `prototype-from-requirements` 文件夹放进对应的 skills 目录，然后发送需求文档并说“用这个 skill 做原型”。
- **其他 AI**：上传整个文件夹和需求文档，并告诉它：“先阅读 SKILL.md，严格按其中流程执行，从第一阶段开始。”
- 建议每次只做一个批次的页面，做完按 `references/06-review-checklist.md` 自检一次。

## 本地预览

模板是纯静态文件，没有依赖，直接用浏览器打开 `prototype-from-requirements/assets/prototype-kit/index.html` 即可。
