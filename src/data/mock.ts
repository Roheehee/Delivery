import { ExamplePrompt, Expert, Proposal, Task } from "@/types/demo";

export const defaultPrompt =
  "我想做一个销售线索管理 CRM，销售可以录入客户、记录跟进、修改销售阶段，老板可以查看销售漏斗和转化数据。";

export const examplePrompts: ExamplePrompt[] = [
  {
    id: "crm",
    title: "销售 CRM",
    prompt: defaultPrompt,
  },
  {
    id: "hr",
    title: "招聘协同系统",
    prompt:
      "我想做一个招聘流程协同平台，HR 可以发布岗位、安排面试、管理候选人状态，业务负责人可以查看招聘漏斗和 Offer 转化率。",
  },
  {
    id: "ops",
    title: "巡检工单平台",
    prompt:
      "我想做一个设备巡检工单系统，现场人员可以上报巡检结果、拍照留痕、创建维修工单，管理者可以查看 SLA 和异常分布。",
  },
];

export const proposal: Proposal = {
  projectName: "SalesPilot CRM",
  summary:
    "面向中小型销售团队的线索管理与销售漏斗分析系统，通过 AI 专家协作完成从需求到部署的全链路交付。",
  targetUsers: ["销售代表", "销售主管", "企业老板/运营负责人"],
  coreModules: [
    "客户与线索管理",
    "跟进记录时间线",
    "销售阶段推进",
    "漏斗与转化分析看板",
    "权限与角色配置",
  ],
  techStack: [
    "Next.js",
    "TypeScript",
    "Node.js API",
    "PostgreSQL",
    "Prisma",
    "Tailwind CSS",
  ],
  taskEstimate: "18 个核心任务",
  deliveryCycle: "10 个工作日 MVP",
};

export const tasks: Task[] = [
  {
    id: "analysis",
    name: "需求分析",
    owner: "AI 产品经理",
    status: "已完成",
    description: "梳理销售 CRM 的角色、业务流程、MVP 范围与验收目标。",
    deliverables: ["用户角色地图", "核心流程图", "MVP 需求清单"],
    outputSections: [
      {
        title: "用户角色",
        items: ["销售代表：录入客户、更新阶段、记录跟进", "销售主管：查看团队转化、识别卡点", "老板：关注漏斗走势与业绩预测"],
      },
      {
        title: "核心流程",
        items: ["线索录入 -> 客户分配 -> 跟进记录", "销售阶段推进 -> 商机赢单/流失", "老板查看漏斗、转化率与销售排行"],
      },
      {
        title: "MVP 功能",
        items: ["客户台账", "跟进记录", "销售漏斗", "基础权限", "数据看板"],
      },
    ],
    codeSnippet: `export const mvpScope = {\n  roles: ["sales", "manager", "owner"],\n  modules: ["customers", "followRecords", "funnel"],\n  successMetric: "lead_to_deal_rate >= 18%"\n};`,
    previewTitle: "MVP Blueprint",
    previewDescription: "AI 产品经理完成需求归纳，产出角色视图与核心业务流程。",
    previewMetrics: [
      { label: "角色数", value: "3" },
      { label: "核心流程", value: "4" },
      { label: "MVP 功能", value: "5" },
    ],
  },
  {
    id: "modules",
    name: "功能模块设计",
    owner: "AI 架构师",
    status: "已完成",
    description: "定义业务模块边界、交互关系及系统分层。",
    deliverables: ["模块拆解图", "能力边界说明", "系统分层建议"],
    outputSections: [
      {
        title: "模块结构",
        items: ["销售工作台", "客户管理", "跟进中心", "漏斗分析", "系统设置"],
      },
      {
        title: "协作方式",
        items: ["前端按业务域拆页面", "后端按资源模型拆接口", "BI 指标通过聚合服务输出"],
      },
    ],
    codeSnippet: `const modules = [\n  { key: "customerHub", pages: ["/customers", "/customers/[id]"] },\n  { key: "pipelineBoard", pages: ["/pipeline"] },\n  { key: "analytics", pages: ["/dashboard"] },\n];`,
    previewTitle: "Module Map",
    previewDescription: "模块边界清晰，便于前后端并行开发与后续扩展。",
    previewMetrics: [
      { label: "模块数", value: "5" },
      { label: "页面数", value: "9" },
      { label: "接口域", value: "4" },
    ],
  },
  {
    id: "database",
    name: "数据库设计",
    owner: "AI 后端工程师",
    status: "进行中",
    description: "设计 CRM 核心表结构、字段与关系，保障后续数据分析可扩展。",
    deliverables: ["ER 关系说明", "核心表定义", "索引建议"],
    outputSections: [
      {
        title: "核心表",
        items: [
          "customers：客户主数据与当前销售阶段",
          "follow_records：跟进记录、下次跟进时间、沟通摘要",
          "users：销售、主管、管理员账户信息",
          "sales_stages：销售阶段配置与排序",
        ],
      },
      {
        title: "设计要点",
        items: ["客户与跟进记录一对多", "阶段表支持自定义排序", "关键查询字段建立联合索引"],
      },
    ],
    codeSnippet: `model Customer {\n  id            String   @id @default(cuid())\n  name          String\n  ownerId       String\n  salesStageId  String\n  nextFollowAt  DateTime?\n  followRecords FollowRecord[]\n}`,
    previewTitle: "Schema Draft",
    previewDescription: "数据库模型正在生成中，重点保证 CRM 业务字段与分析维度兼容。",
    previewMetrics: [
      { label: "核心表", value: "4" },
      { label: "关系数", value: "6" },
      { label: "索引建议", value: "5" },
    ],
  },
  {
    id: "prototype",
    name: "页面原型设计",
    owner: "AI UI/UX 设计师",
    status: "待确认",
    description: "输出 CRM 核心页面的信息架构、布局草图与视觉基调。",
    deliverables: ["客户列表页", "客户详情页", "销售漏斗页"],
    outputSections: [
      {
        title: "页面设计",
        items: ["客户列表页：支持筛选、批量分配、阶段标签", "客户详情页：时间线式跟进记录", "销售漏斗页：阶段转化与赢单预测"],
      },
      {
        title: "交互原则",
        items: ["高频录入操作前置", "数据看板突出趋势变化", "移动端保留关键跟进能力"],
      },
    ],
    codeSnippet: `const layout = {\n  header: ["search", "quickAdd", "ownerFilter"],\n  sidebar: ["pipeline", "dashboard", "settings"],\n  content: ["table", "detailDrawer", "analyticsCards"],\n};`,
    previewTitle: "Wireframe Review",
    previewDescription: "页面原型已产出，等待产品确认字段层级与视觉稿方向。",
    previewMetrics: [
      { label: "核心页面", value: "3" },
      { label: "表单区块", value: "8" },
      { label: "待确认项", value: "2" },
    ],
  },
  {
    id: "frontend",
    name: "前端开发",
    owner: "AI 前端工程师",
    status: "进行中",
    description: "搭建 SaaS 控制台、表格、漏斗图与跟进详情交互。",
    deliverables: ["页面骨架", "组件库封装", "交互联调方案"],
    outputSections: [
      {
        title: "开发重点",
        items: ["客户列表表格组件", "漏斗页卡片布局", "详情抽屉和状态切换交互"],
      },
      {
        title: "实现方式",
        items: ["Next.js App Router", "Tailwind 原子样式", "Mock 数据驱动可视化演示"],
      },
    ],
    codeSnippet: `function CustomerTable() {\n  return customers.map((customer) => ({\n    ...customer,\n    stageTone: stageColorMap[customer.stage],\n    health: customer.nextFollowAt ? "normal" : "risk",\n  }));\n}`,
    previewTitle: "Live UI Preview",
    previewDescription: "AI 正在组装 CRM 工作台界面，重点打磨 B 端信息密度和可读性。",
    previewMetrics: [
      { label: "组件数", value: "14" },
      { label: "页面联动", value: "6" },
      { label: "完成度", value: "72%" },
    ],
  },
  {
    id: "backend",
    name: "后端开发",
    owner: "AI 后端工程师",
    status: "待开始",
    description: "生成客户、跟进、漏斗统计等核心接口。",
    deliverables: ["REST API 清单", "服务层设计", "权限校验逻辑"],
    outputSections: [
      {
        title: "接口范围",
        items: ["客户 CRUD", "跟进记录写入", "漏斗统计聚合", "团队权限校验"],
      },
    ],
    codeSnippet: `export async function GET() {\n  return Response.json({ customers, funnelSummary, ownerRanking });\n}`,
    previewTitle: "API Plan",
    previewDescription: "接口任务尚未启动，等待数据库结构和前端字段冻结。",
    previewMetrics: [
      { label: "API 数量", value: "12" },
      { label: "服务层", value: "4" },
      { label: "依赖项", value: "2" },
    ],
  },
  {
    id: "permissions",
    name: "权限配置",
    owner: "AI 架构师",
    status: "待开始",
    description: "设计销售、主管、老板等角色的菜单与数据权限策略。",
    deliverables: ["角色矩阵", "菜单权限", "数据范围规则"],
    outputSections: [
      {
        title: "权限矩阵",
        items: ["销售：仅看本人客户", "主管：查看团队客户与漏斗", "老板：查看全局经营数据"],
      },
    ],
    codeSnippet: `const rolePolicy = {\n  sales: ["customer:self", "follow:create"],\n  manager: ["customer:team", "dashboard:team"],\n  owner: ["dashboard:all", "settings:manage"],\n};`,
    previewTitle: "RBAC Setup",
    previewDescription: "权限设计待排期，准备在接口层与前端菜单同步收口。",
    previewMetrics: [
      { label: "角色", value: "3" },
      { label: "权限点", value: "18" },
      { label: "菜单组", value: "5" },
    ],
  },
  {
    id: "qa",
    name: "测试验收",
    owner: "AI 测试工程师",
    status: "待确认",
    description: "围绕核心业务流程生成测试清单与 UAT 验收标准。",
    deliverables: ["测试用例清单", "回归场景", "UAT 验收模板"],
    outputSections: [
      {
        title: "测试用例",
        items: ["客户新增与编辑", "销售阶段推进", "跟进记录时间线", "漏斗统计准确性", "角色权限隔离"],
      },
      {
        title: "验收重点",
        items: ["关键路径无阻塞", "指标口径一致", "移动端录入流程可用"],
      },
    ],
    codeSnippet: `describe("pipeline conversion", () => {\n  it("calculates win rate by stage", async () => {\n    expect(summary.winRate).toBeGreaterThan(0.15);\n  });\n});`,
    previewTitle: "QA Checklist",
    previewDescription: "测试场景已生成，等待结合真实页面进行最终确认。",
    previewMetrics: [
      { label: "测试用例", value: "26" },
      { label: "回归场景", value: "8" },
      { label: "阻塞项", value: "1" },
    ],
  },
  {
    id: "deploy",
    name: "部署上线",
    owner: "AI 部署工程师",
    status: "待开始",
    description: "准备交付文档、访问地址、部署步骤和后续运维建议。",
    deliverables: ["交付文档", "访问链接", "部署说明"],
    outputSections: [
      {
        title: "交付内容",
        items: ["前后端部署步骤", "环境变量清单", "访问域名与管理员初始账号", "灰度上线建议"],
      },
    ],
    codeSnippet: `deployment:\n  app: salespilot-crm\n  env: staging\n  domain: crm-demo.enterprise.ai\n  checks:\n    - healthz\n    - db:migrate\n    - seed:demo`,
    previewTitle: "Delivery Pack",
    previewDescription: "部署任务待启动，当前先汇总上线所需交付材料。",
    previewMetrics: [
      { label: "交付件", value: "6" },
      { label: "环境", value: "2" },
      { label: "上线步骤", value: "7" },
    ],
  },
];

export const experts: Expert[] = [
  {
    id: "pm",
    name: "AI 产品经理",
    icon: "Briefcase",
    currentTask: "梳理角色与 MVP 范围",
    status: "已交付",
    outputs: ["需求说明", "流程图", "MVP 清单"],
  },
  {
    id: "architect",
    name: "AI 架构师",
    icon: "Network",
    currentTask: "模块拆解与权限策略",
    status: "在线协作",
    outputs: ["模块图", "系统边界", "权限矩阵"],
  },
  {
    id: "designer",
    name: "AI UI/UX 设计师",
    icon: "Palette",
    currentTask: "客户详情与漏斗页原型",
    status: "等待确认",
    outputs: ["线框稿", "布局规范", "视觉基调"],
  },
  {
    id: "frontend",
    name: "AI 前端工程师",
    icon: "Code2",
    currentTask: "搭建 CRM 控制台与实时预览",
    status: "生成中",
    outputs: ["页面组件", "数据 mock", "交互逻辑"],
  },
  {
    id: "backend",
    name: "AI 后端工程师",
    icon: "Database",
    currentTask: "生成数据库模型与接口草案",
    status: "生成中",
    outputs: ["ER 模型", "接口清单", "服务设计"],
  },
  {
    id: "qa",
    name: "AI 测试工程师",
    icon: "ShieldCheck",
    currentTask: "输出 UAT 与自动化测试清单",
    status: "在线协作",
    outputs: ["测试用例", "验收模板", "回归场景"],
  },
  {
    id: "ops",
    name: "AI 部署工程师",
    icon: "Rocket",
    currentTask: "整理环境变量与发布步骤",
    status: "在线协作",
    outputs: ["部署文档", "环境清单", "发布说明"],
  },
];
