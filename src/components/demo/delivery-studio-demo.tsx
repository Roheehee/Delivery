"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  ChartColumn,
  CheckCircle2,
  ChevronRight,
  CircleDashed,
  ClipboardList,
  Code2,
  Database,
  Layers3,
  Network,
  Palette,
  Plus,
  Rocket,
  ShieldCheck,
  Sparkles,
  TimerReset,
  Workflow,
  X,
} from "lucide-react";
import { defaultPrompt, examplePrompts, experts, proposal, tasks } from "@/data/mock";
import { Expert, ExpertStatus, Proposal, StudioStage, Task, TaskOutputSection, TaskStatus } from "@/types/demo";

const iconMap = {
  Briefcase,
  Network,
  Palette,
  Code2,
  Database,
  ShieldCheck,
  Rocket,
} as const;

const stageLabels: Record<StudioStage, string> = {
  intake: "需求输入",
  proposal: "方案生成",
  delivery: "任务交付",
};

const statusTone: Record<TaskStatus, string> = {
  待开始: "bg-slate-500/10 text-slate-300 ring-1 ring-inset ring-white/10",
  进行中: "bg-cyan-400/15 text-cyan-200 ring-1 ring-inset ring-cyan-300/30",
  待确认: "bg-amber-400/15 text-amber-200 ring-1 ring-inset ring-amber-300/30",
  已完成: "bg-emerald-400/15 text-emerald-200 ring-1 ring-inset ring-emerald-300/30",
};

const expertTone: Record<ExpertStatus, string> = {
  在线协作: "text-cyan-200",
  生成中: "text-emerald-200",
  等待确认: "text-amber-200",
  已交付: "text-slate-300",
};

const taskStatusOptions: TaskStatus[] = ["待开始", "进行中", "待确认", "已完成"];

const taskOwners = [
  "AI 产品经理",
  "AI 架构师",
  "AI UI/UX 设计师",
  "AI 前端工程师",
  "AI 后端工程师",
  "AI 测试工程师",
  "AI 部署工程师",
];

function getProgress(taskList: Task[]) {
  const weighted = taskList.reduce((acc, task) => {
    const map: Record<TaskStatus, number> = {
      待开始: 0,
      进行中: 0.6,
      待确认: 0.85,
      已完成: 1,
    };

    return acc + map[task.status];
  }, 0);

  return Math.round((weighted / Math.max(taskList.length, 1)) * 100);
}

function cleanItems(items: string[]) {
  return items.map((item) => item.trim()).filter(Boolean);
}

function metricValue(base: number, offset: number) {
  return String(Math.max(base, base + offset));
}

function generateTasksFromProposal(input: Proposal) {
  const projectName = input.projectName.trim() || "企业级 AI 应用";
  const targetUsers = cleanItems(input.targetUsers);
  const modules = cleanItems(input.coreModules);
  const stacks = cleanItems(input.techStack);
  const primaryUser = targetUsers[0] ?? "业务团队";
  const secondaryUser = targetUsers[1] ?? "管理者";
  const firstModule = modules[0] ?? "核心业务模块";
  const secondModule = modules[1] ?? "协同工作模块";
  const thirdModule = modules[2] ?? "分析看板";
  const stackPreview = stacks.slice(0, 3).join(" + ") || "Next.js + TypeScript + Tailwind CSS";

  const baseStatuses = tasks.map((task) => task.status);

  return [
    {
      id: "analysis",
      name: "需求分析",
      owner: "AI 产品经理",
      status: baseStatuses[0],
      description: `围绕 ${projectName} 梳理目标用户、业务流程、MVP 范围与面试演示重点。`,
      deliverables: ["用户角色地图", "核心流程图", "MVP 需求清单"],
      outputSections: [
        {
          title: "用户角色",
          items: [
            `${primaryUser}：使用 ${firstModule} 完成日常业务操作`,
            `${secondaryUser}：关注 ${thirdModule} 与交付进度`,
            "平台管理员：配置权限、维护交付规则与环境设置",
          ],
        },
        {
          title: "核心流程",
          items: [
            `需求输入 -> AI 生成 ${projectName} 交付方案`,
            `确认方案 -> 任务拆解 -> 专家协同推进 ${modules.slice(0, 3).join(" / ") || "核心模块"}`,
            "测试验收 -> 部署上线 -> 形成可交付演示资产",
          ],
        },
        {
          title: "MVP 功能",
          items: modules.length ? modules : ["方案编辑", "任务看板", "专家协同", "代码预览", "交付结果"],
        },
      ],
      codeSnippet: `export const projectBrief = {\n  name: "${projectName}",\n  users: ${JSON.stringify(targetUsers.length ? targetUsers : ["业务团队"], null, 2)},\n  modules: ${JSON.stringify(modules.length ? modules : ["交付工作台"], null, 2)},\n};`,
      previewTitle: "Requirement Blueprint",
      previewDescription: `AI 产品经理已根据 ${projectName} 汇总需求与演示范围。`,
      previewMetrics: [
        { label: "目标角色", value: String(targetUsers.length || 1) },
        { label: "核心模块", value: String(modules.length || 1) },
        { label: "技术选型", value: String(stacks.length || 1) },
      ],
    },
    {
      id: "modules",
      name: "功能模块设计",
      owner: "AI 架构师",
      status: baseStatuses[1],
      description: `根据 ${projectName} 的业务目标，定义模块边界、页面入口和协作关系。`,
      deliverables: ["模块拆解图", "能力边界说明", "页面映射清单"],
      outputSections: [
        {
          title: "模块结构",
          items: modules.length ? modules : ["交付总览", "任务协同", "预览看板"],
        },
        {
          title: "设计原则",
          items: [
            `${firstModule} 优先满足 ${primaryUser} 的高频操作`,
            `${secondModule} 兼顾信息密度与流程可读性`,
            `${thirdModule} 服务于管理层的结果查看与确认`,
          ],
        },
      ],
      codeSnippet: `const modules = ${JSON.stringify(
        (modules.length ? modules : ["交付总览", "任务协同", "预览看板"]).map((item, index) => ({
          key: `module_${index + 1}`,
          name: item,
        })),
        null,
        2,
      )};`,
      previewTitle: "Module Planning",
      previewDescription: `模块规划已按 ${projectName} 的目标用户与功能范围进行映射。`,
      previewMetrics: [
        { label: "模块数", value: String(modules.length || 3) },
        { label: "入口页", value: metricValue(3, modules.length - 2) },
        { label: "协作链路", value: "4" },
      ],
    },
    {
      id: "database",
      name: "数据库设计",
      owner: "AI 后端工程师",
      status: baseStatuses[2],
      description: `为 ${projectName} 设计核心数据模型，支持 ${firstModule} 与 ${thirdModule} 的后续实现。`,
      deliverables: ["ER 关系说明", "核心表定义", "索引建议"],
      outputSections: [
        {
          title: "核心表",
          items: [
            `${firstModule.toLowerCase().replace(/\s+/g, "_") || "project_entities"}：承载主业务数据`,
            `${secondModule.toLowerCase().replace(/\s+/g, "_") || "workflow_records"}：记录过程协同信息`,
            "users：管理成员、角色与权限",
            "delivery_runs：记录方案生成、确认与交付状态",
          ],
        },
        {
          title: "设计要点",
          items: [
            `围绕 ${projectName} 的核心流程设计实体关系`,
            `为 ${thirdModule} 预留统计与聚合字段`,
            "关键检索字段建立联合索引以支持 B 端看板查询",
          ],
        },
      ],
      codeSnippet: `model DeliveryProject {\n  id          String   @id @default(cuid())\n  name        String   @default("${projectName}")\n  primaryUser String   @default("${primaryUser}")\n  stack       String   @default("${stackPreview}")\n  createdAt   DateTime @default(now())\n}`,
      previewTitle: "Schema Draft",
      previewDescription: `数据模型围绕 ${modules.slice(0, 2).join(" / ") || "核心模块"} 生成中。`,
      previewMetrics: [
        { label: "核心表", value: "4" },
        { label: "字段组", value: metricValue(12, modules.length) },
        { label: "索引建议", value: "5" },
      ],
    },
    {
      id: "prototype",
      name: "页面原型设计",
      owner: "AI UI/UX 设计师",
      status: baseStatuses[3],
      description: `输出 ${projectName} 的核心页面原型，覆盖 ${modules.slice(0, 3).join(" / ") || "主流程"}。`,
      deliverables: ["主列表页", "详情页", "分析页"],
      outputSections: [
        {
          title: "页面设计",
          items: [
            `${firstModule}：作为首页主视图承载关键操作`,
            `${secondModule}：用抽屉或侧栏补充协同细节`,
            `${thirdModule}：以卡片与图表展示阶段性结果`,
          ],
        },
        {
          title: "交互原则",
          items: [
            `${primaryUser} 的关键路径优先前置`,
            "支持演示时逐步展开任务、产出和预览内容",
            "在移动端保留核心录入和确认动作",
          ],
        },
      ],
      codeSnippet: `const screens = ["工作台", "${firstModule}", "${thirdModule}"].map((name) => ({\n  name,\n  mode: "desktop-first",\n}));`,
      previewTitle: "Wireframe Review",
      previewDescription: `原型聚焦 ${projectName} 的主要业务链路与展示价值。`,
      previewMetrics: [
        { label: "核心页面", value: "3" },
        { label: "信息区块", value: metricValue(6, modules.length) },
        { label: "待确认项", value: "2" },
      ],
    },
    {
      id: "frontend",
      name: "前端开发",
      owner: "AI 前端工程师",
      status: baseStatuses[4],
      description: `基于 ${stackPreview} 搭建 ${projectName} 的工作台、任务面板和实时预览。`,
      deliverables: ["页面骨架", "组件封装", "交互联调方案"],
      outputSections: [
        {
          title: "开发重点",
          items: [
            `${firstModule} 的主视图组件`,
            `${thirdModule} 的统计卡片与趋势区域`,
            "任务详情、状态切换与方案联动编辑能力",
          ],
        },
        {
          title: "实现方式",
          items: [
            stackPreview,
            "使用前端状态管理模拟 AI 协同生成流程",
            "保持组件化结构，便于后续接真实 API",
          ],
        },
      ],
      codeSnippet: `function buildWorkspace() {\n  return {\n    projectName: "${projectName}",\n    stack: "${stackPreview}",\n    modules: ${JSON.stringify(modules.slice(0, 4), null, 2)},\n  };\n}`,
      previewTitle: "Live UI Preview",
      previewDescription: `前端工作台正在根据 ${projectName} 的方案内容实时更新。`,
      previewMetrics: [
        { label: "组件数", value: metricValue(10, modules.length) },
        { label: "页面联动", value: "7" },
        { label: "完成度", value: "78%" },
      ],
    },
    {
      id: "backend",
      name: "后端开发",
      owner: "AI 后端工程师",
      status: baseStatuses[5],
      description: `为 ${projectName} 生成服务接口，覆盖 ${modules.slice(0, 3).join(" / ") || "核心能力"}。`,
      deliverables: ["REST API 清单", "服务层设计", "权限校验逻辑"],
      outputSections: [
        {
          title: "接口范围",
          items: [
            `${firstModule} CRUD`,
            `${secondModule} 状态流转与协同记录`,
            `${thirdModule} 统计聚合与管理看板`,
          ],
        },
      ],
      codeSnippet: `export async function GET() {\n  return Response.json({\n    project: "${projectName}",\n    modules: ${JSON.stringify(modules.slice(0, 3), null, 2)},\n  });\n}`,
      previewTitle: "API Plan",
      previewDescription: `接口设计与 ${projectName} 当前方案保持同步。`,
      previewMetrics: [
        { label: "API 数量", value: metricValue(8, modules.length) },
        { label: "服务层", value: "4" },
        { label: "依赖项", value: "2" },
      ],
    },
    {
      id: "permissions",
      name: "权限配置",
      owner: "AI 架构师",
      status: baseStatuses[6],
      description: `基于 ${targetUsers.join(" / ") || "业务角色"} 设计 ${projectName} 的菜单与数据权限策略。`,
      deliverables: ["角色矩阵", "菜单权限", "数据范围规则"],
      outputSections: [
        {
          title: "权限矩阵",
          items: targetUsers.length
            ? targetUsers.map((user, index) =>
                `${user}：${index === 0 ? `使用 ${firstModule}` : index === 1 ? `查看 ${thirdModule}` : "负责审批与配置"}`,
              )
            : ["业务角色：执行主流程", "管理角色：查看结果数据"],
        },
      ],
      codeSnippet: `const rolePolicy = ${JSON.stringify(
        Object.fromEntries(
          (targetUsers.length ? targetUsers : ["业务角色", "管理角色"]).map((user, index) => [
            `role_${index + 1}`,
            index === 0 ? [`${firstModule}:write`] : [`${thirdModule}:read`],
          ]),
        ),
        null,
        2,
      )};`,
      previewTitle: "RBAC Setup",
      previewDescription: `角色权限围绕 ${projectName} 的目标用户分层配置。`,
      previewMetrics: [
        { label: "角色", value: String(targetUsers.length || 2) },
        { label: "权限点", value: metricValue(10, modules.length * 2) },
        { label: "菜单组", value: metricValue(3, modules.length - 1) },
      ],
    },
    {
      id: "qa",
      name: "测试验收",
      owner: "AI 测试工程师",
      status: baseStatuses[7],
      description: `围绕 ${projectName} 输出测试用例和 UAT 标准，确保方案、任务与预览一致。`,
      deliverables: ["测试用例清单", "回归场景", "UAT 验收模板"],
      outputSections: [
        {
          title: "测试用例",
          items: [
            `${firstModule} 新增与编辑`,
            `${secondModule} 协同状态切换`,
            `${thirdModule} 数据展示与指标准确性`,
            "角色权限隔离与交付结果下载说明",
          ],
        },
        {
          title: "验收重点",
          items: [
            "方案修改后任务板内容同步更新",
            "任务详情编辑后右侧预览和进度即时反馈",
            `${projectName} 的核心演示路径无阻塞`,
          ],
        },
      ],
      codeSnippet: `describe("${projectName} workflow", () => {\n  it("keeps proposal and delivery board in sync", () => {\n    expect(true).toBe(true);\n  });\n});`,
      previewTitle: "QA Checklist",
      previewDescription: `测试侧重点已经切换到方案同步和任务可操作性。`,
      previewMetrics: [
        { label: "测试用例", value: metricValue(16, modules.length * 2) },
        { label: "回归场景", value: "8" },
        { label: "阻塞项", value: "0" },
      ],
    },
    {
      id: "deploy",
      name: "部署上线",
      owner: "AI 部署工程师",
      status: baseStatuses[8],
      description: `整理 ${projectName} 的部署说明、访问路径与后续迭代建议。`,
      deliverables: ["交付文档", "访问链接", "部署说明"],
      outputSections: [
        {
          title: "交付内容",
          items: [
            `${projectName} 项目源码与运行说明`,
            `${stackPreview} 环境依赖与变量清单`,
            "演示地址、账号说明与灰度发布建议",
          ],
        },
      ],
      codeSnippet: `deployment:\n  app: ${projectName.toLowerCase().replace(/\s+/g, "-")}\n  stack: "${stackPreview}"\n  cycle: "${input.deliveryCycle}"\n  modules: ${modules.length || 3}`,
      previewTitle: "Delivery Pack",
      previewDescription: `部署材料与后续迭代建议已按 ${projectName} 当前方案组织。`,
      previewMetrics: [
        { label: "交付件", value: "6" },
        { label: "环境", value: "2" },
        { label: "上线步骤", value: "7" },
      ],
    },
  ] satisfies Task[];
}

function generateExpertsFromTasks(taskList: Task[]) {
  const taskMap = Object.fromEntries(taskList.map((task) => [task.owner, task]));
  const statusMap: Record<TaskStatus, ExpertStatus> = {
    待开始: "在线协作",
    进行中: "生成中",
    待确认: "等待确认",
    已完成: "已交付",
  };

  return experts.map((expert) => {
    const currentTask =
      taskMap[expert.name]?.name || taskList.find((task) => task.owner === expert.name)?.name || expert.currentTask;
    const taskStatus =
      taskMap[expert.name]?.status || taskList.find((task) => task.owner === expert.name)?.status || "待开始";
    const outputs = taskMap[expert.name]?.deliverables || expert.outputs;

    return {
      ...expert,
      currentTask,
      status: statusMap[taskStatus],
      outputs,
    };
  });
}

function buildDeliveryResults(input: Proposal, taskList: Task[]) {
  const modules = cleanItems(input.coreModules);
  const stacks = cleanItems(input.techStack);

  return [
    ["项目源码", `${input.projectName || "当前项目"} 的前端 Demo、交互工作台和任务协同逻辑。`, taskList[4]?.status],
    ["数据库文档", `围绕 ${modules.slice(0, 2).join(" / ") || "核心模块"} 的数据模型说明与索引建议。`, taskList[2]?.status],
    ["接口文档", `${stacks.slice(0, 3).join(" + ") || "推荐技术栈"} 对应的接口规划与服务拆分。`, taskList[5]?.status],
    ["测试报告", "覆盖方案同步、任务联动、状态切换和关键演示路径的测试清单。", taskList[7]?.status],
    ["部署说明", `${input.deliveryCycle || "当前周期"} 内的部署步骤、环境变量和访问方式。`, taskList[8]?.status],
    ["后续迭代建议", `可继续扩展 ${modules.slice(2).join(" / ") || "自动化分析、权限与提醒"} 等能力。`, "进行中" as TaskStatus],
  ];
}

function SectionCard({
  title,
  eyebrow,
  children,
  className = "",
}: {
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`rounded-[28px] border border-white/10 bg-white/[0.04] p-6 shadow-[0_24px_80px_rgba(4,8,20,0.24)] backdrop-blur-xl ${className}`}
    >
      <div className="mb-5">
        {eyebrow ? <p className="text-xs uppercase tracking-[0.24em] text-cyan-200/70">{eyebrow}</p> : null}
        <h2 className="mt-2 text-xl font-semibold text-white">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function EditableTextField({
  label,
  value,
  onChange,
  multiline = false,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  placeholder?: string;
}) {
  const sharedClassName =
    "w-full rounded-2xl border border-white/10 bg-[#08101f]/75 px-4 py-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-300/40";

  return (
    <label className="block">
      <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-500">{label}</span>
      {multiline ? (
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className={`${sharedClassName} min-h-[112px] resize-none leading-7`}
        />
      ) : (
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className={sharedClassName}
        />
      )}
    </label>
  );
}

function EditableTagGroup({
  title,
  icon: Icon,
  items,
  onChange,
  addLabel,
}: {
  title: string;
  icon: typeof Briefcase;
  items: string[];
  onChange: (items: string[]) => void;
  addLabel: string;
}) {
  function updateItem(index: number, value: string) {
    onChange(items.map((item, itemIndex) => (itemIndex === index ? value : item)));
  }

  function removeItem(index: number) {
    onChange(items.filter((_, itemIndex) => itemIndex !== index));
  }

  function addItem() {
    onChange([...items, ""]);
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-[#08101f]/78 p-4">
      <div className="flex items-center gap-2 text-sm text-white">
        <Icon className="h-4 w-4 text-cyan-200" />
        {title}
      </div>
      <div className="mt-4 space-y-3">
        {items.map((item, index) => (
          <div key={`${title}-${index}`} className="flex items-center gap-2">
            <input
              value={item}
              onChange={(event) => updateItem(index, event.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-white/[0.05] px-3 py-2.5 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-300/40"
              placeholder={`输入${addLabel}`}
            />
            <button
              type="button"
              onClick={() => removeItem(index)}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-slate-400 transition hover:text-white"
              aria-label={`删除${title}条目`}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={addItem}
          className="inline-flex items-center gap-2 rounded-full border border-dashed border-cyan-300/30 bg-cyan-300/10 px-3.5 py-2 text-xs font-medium text-cyan-100 transition hover:bg-cyan-300/15"
        >
          <Plus className="h-4 w-4" />
          新增{addLabel}
        </button>
      </div>
    </div>
  );
}

function EditableStringList({
  label,
  items,
  onChange,
  addLabel,
}: {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
  addLabel: string;
}) {
  function updateItem(index: number, value: string) {
    onChange(items.map((item, itemIndex) => (itemIndex === index ? value : item)));
  }

  function removeItem(index: number) {
    onChange(items.filter((_, itemIndex) => itemIndex !== index));
  }

  return (
    <div>
      <p className="mb-3 text-xs uppercase tracking-[0.2em] text-slate-500">{label}</p>
      <div className="space-y-2">
        {items.map((item, index) => (
          <div key={`${label}-${index}`} className="flex items-center gap-2">
            <input
              value={item}
              onChange={(event) => updateItem(index, event.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-sm text-slate-100 outline-none transition focus:border-cyan-300/40"
              placeholder={`输入${addLabel}`}
            />
            <button
              type="button"
              onClick={() => removeItem(index)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-slate-400 transition hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => onChange([...items, ""])}
          className="inline-flex items-center gap-2 rounded-full border border-dashed border-cyan-300/30 bg-cyan-300/10 px-3.5 py-2 text-xs font-medium text-cyan-100"
        >
          <Plus className="h-4 w-4" />
          新增{addLabel}
        </button>
      </div>
    </div>
  );
}

function EditableOutputSections({
  sections,
  onChange,
}: {
  sections: TaskOutputSection[];
  onChange: (sections: TaskOutputSection[]) => void;
}) {
  function updateSectionTitle(index: number, value: string) {
    onChange(sections.map((section, sectionIndex) => (sectionIndex === index ? { ...section, title: value } : section)));
  }

  function updateSectionItems(index: number, items: string[]) {
    onChange(sections.map((section, sectionIndex) => (sectionIndex === index ? { ...section, items } : section)));
  }

  function removeSection(index: number) {
    onChange(sections.filter((_, sectionIndex) => sectionIndex !== index));
  }

  function addSection() {
    onChange([...sections, { title: "新增产出区块", items: [""] }]);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">产出内容</p>
        <button
          type="button"
          onClick={addSection}
          className="inline-flex items-center gap-2 rounded-full border border-dashed border-cyan-300/30 bg-cyan-300/10 px-3 py-2 text-xs font-medium text-cyan-100"
        >
          <Plus className="h-4 w-4" />
          新增区块
        </button>
      </div>
      {sections.map((section, index) => (
        <div key={`${section.title}-${index}`} className="rounded-3xl border border-white/10 bg-white/[0.03] p-4">
          <div className="mb-3 flex items-center gap-2">
            <input
              value={section.title}
              onChange={(event) => updateSectionTitle(index, event.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-sm font-medium text-white outline-none transition focus:border-cyan-300/40"
              placeholder="区块标题"
            />
            <button
              type="button"
              onClick={() => removeSection(index)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-slate-400 transition hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <EditableStringList
            label="区块条目"
            items={section.items}
            onChange={(items) => updateSectionItems(index, items)}
            addLabel="条目"
          />
        </div>
      ))}
    </div>
  );
}

function ExpertCard({ expert, isActive }: { expert: Expert; isActive: boolean }) {
  const Icon = iconMap[expert.icon as keyof typeof iconMap] ?? Sparkles;

  return (
    <div
      className={`rounded-3xl border p-4 transition ${
        isActive
          ? "border-cyan-300/40 bg-cyan-300/10 shadow-[0_0_0_1px_rgba(103,232,249,0.1)]"
          : "border-white/10 bg-white/[0.03]"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/8 text-cyan-100">
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-medium text-white">{expert.name}</p>
            <p className={`text-xs ${expertTone[expert.status]}`}>{expert.status}</p>
          </div>
        </div>
        <span className={`mt-1 h-2.5 w-2.5 rounded-full ${isActive ? "bg-emerald-300" : "bg-slate-500"}`} />
      </div>
      <p className="mt-4 text-sm text-slate-300">{expert.currentTask}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {expert.outputs.map((output) => (
          <span key={output} className="rounded-full bg-white/6 px-2.5 py-1 text-xs text-slate-200">
            {output}
          </span>
        ))}
      </div>
    </div>
  );
}

function ApplicationSnapshot({ proposalDraft, selectedTask }: { proposalDraft: Proposal; selectedTask: Task }) {
  const modules = cleanItems(proposalDraft.coreModules);
  const users = cleanItems(proposalDraft.targetUsers);
  const stageBars = (modules.length ? modules : ["核心模块", "协同模块", "分析看板", "部署交付"]).slice(0, 4);

  return (
    <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#08101f]">
      <div className="flex items-center justify-between border-b border-white/8 px-5 py-4">
        <div>
          <p className="text-sm font-medium text-white">{proposalDraft.projectName || "Project Preview"}</p>
          <p className="text-xs text-slate-400">{selectedTask.previewDescription}</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-emerald-200">
          <span className="h-2 w-2 rounded-full bg-emerald-300" />
          Live Render
        </div>
      </div>
      <div className="grid gap-4 p-5 lg:grid-cols-[1.3fr_0.9fr]">
        <div className="rounded-3xl border border-white/8 bg-white/[0.03] p-4">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white">{modules[0] || "主业务工作台"}</p>
              <p className="text-xs text-slate-400">{users[0] || "业务团队"} 的高频操作视图</p>
            </div>
            <div className="rounded-full bg-cyan-400/15 px-3 py-1 text-xs text-cyan-100">{proposalDraft.deliveryCycle || "当前周期"}</div>
          </div>
          <div className="space-y-3">
            {(modules.length ? modules : ["任务协同", "数据看板", "交付管理"]).slice(0, 3).map((module, index) => (
              <div key={module} className="grid grid-cols-[1.4fr_1fr_1fr_auto] items-center gap-3 rounded-2xl bg-[#0d1729] px-4 py-3">
                <div>
                  <p className="text-sm text-white">{module}</p>
                  <p className="text-xs text-slate-400">{index === 0 ? "作为首页主流程" : index === 1 ? "支持详情联动" : "用于结果展示"}</p>
                </div>
                <span className="text-xs text-slate-200">{users[index] || "AI 专家"}</span>
                <span className="text-xs text-slate-400">{selectedTask.status}</span>
                <span className="rounded-full bg-white/8 px-2.5 py-1 text-xs text-slate-200">MVP</span>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <div className="rounded-3xl border border-white/8 bg-white/[0.03] p-4">
            <p className="text-sm font-medium text-white">模块交付进度</p>
            <div className="mt-4 space-y-3">
              {stageBars.map((item, index) => (
                <div key={item}>
                  <div className="mb-1 flex items-center justify-between text-xs text-slate-300">
                    <span>{item}</span>
                    <span>{88 - index * 18}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/8">
                    <div
                      className="h-2 rounded-full bg-gradient-to-r from-cyan-300 to-emerald-300"
                      style={{ width: `${Math.max(22, 88 - index * 18)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-white/8 bg-white/[0.03] p-4">
            <p className="text-sm font-medium text-white">实时任务时间线</p>
            <div className="mt-4 space-y-3">
              {selectedTask.deliverables.slice(0, 3).map((item, index) => (
                <div key={item} className="flex gap-3">
                  <div className="mt-1 h-2.5 w-2.5 rounded-full bg-cyan-300" />
                  <div>
                    <p className="text-sm text-slate-100">{item}</p>
                    <p className="text-xs text-slate-400">{index === 0 ? "刚刚同步" : index === 1 ? "2 分钟前" : "等待确认"}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DeliveryStudioDemo() {
  const [stage, setStage] = useState<StudioStage>("intake");
  const [prompt, setPrompt] = useState(defaultPrompt);
  const [proposalDraft, setProposalDraft] = useState<Proposal>(proposal);
  const [tasksDraft, setTasksDraft] = useState<Task[]>(() => generateTasksFromProposal(proposal));
  const [selectedTaskId, setSelectedTaskId] = useState(tasks[0].id);
  const [activeExpertIndex, setActiveExpertIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveExpertIndex((current) => (current + 1) % experts.length);
    }, 2200);

    return () => window.clearInterval(timer);
  }, []);

  const selectedTask = useMemo(
    () => tasksDraft.find((task) => task.id === selectedTaskId) ?? tasksDraft[0],
    [selectedTaskId, tasksDraft],
  );

  const progress = getProgress(tasksDraft);
  const expertDraft = useMemo(() => generateExpertsFromTasks(tasksDraft), [tasksDraft]);
  const deliveryResults = useMemo(() => buildDeliveryResults(proposalDraft, tasksDraft), [proposalDraft, tasksDraft]);

  function updateTask(taskId: string, updater: (task: Task) => Task) {
    setTasksDraft((current) => current.map((task) => (task.id === taskId ? updater(task) : task)));
  }

  function updateProposal(updater: (current: Proposal) => Proposal) {
    setProposalDraft((current) => {
      const nextProposal = updater(current);

      setTasksDraft((currentTasks) => {
        const nextTasks = generateTasksFromProposal(nextProposal);

        return nextTasks.map((task) => {
          const previous = currentTasks.find((item) => item.id === task.id);
          return previous ? { ...task, status: previous.status } : task;
        });
      });

      return nextProposal;
    });
  }

  function syncTasksFromProposal() {
    setTasksDraft((current) => {
      const nextTasks = generateTasksFromProposal(proposalDraft);
      return nextTasks.map((task) => {
        const previous = current.find((item) => item.id === task.id);
        return previous ? { ...task, status: previous.status } : task;
      });
    });
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.18),_transparent_28%),radial-gradient(circle_at_top_right,_rgba(45,212,191,0.14),_transparent_22%),linear-gradient(180deg,_#07111f_0%,_#091425_52%,_#060c16_100%)] text-white">
      <div className="mx-auto flex min-h-screen max-w-[1440px] flex-col px-4 py-6 sm:px-6 lg:px-8">
        <header className="rounded-[32px] border border-white/10 bg-white/[0.05] px-5 py-4 backdrop-blur-xl sm:px-7">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-cyan-100">
                <Sparkles className="h-3.5 w-3.5" />
                AI Delivery Studio
              </div>
              <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">企业级 AI 应用交付平台</h1>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
                通过任务驱动 + AI 专家团，把业务需求从分析、拆解、开发、测试到部署完整跑通，适合用于展示产品规划与交付协作能力。
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { label: "交付模式", value: "Vibe Coding Workflow", icon: Workflow },
                { label: "专家协同", value: `${expertDraft.length} 个 AI 角色`, icon: Layers3 },
                { label: "当前进度", value: `${progress}%`, icon: ChartColumn },
              ].map((item) => (
                <div key={item.label} className="rounded-3xl border border-white/10 bg-[#08101f]/80 px-4 py-3">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <item.icon className="h-4 w-4 text-cyan-200" />
                    {item.label}
                  </div>
                  <p className="mt-2 text-sm font-medium text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </header>

        <div className="mt-6 flex flex-wrap items-center gap-3 rounded-3xl border border-white/8 bg-white/[0.04] px-4 py-3 text-sm text-slate-300">
          {(["intake", "proposal", "delivery"] as StudioStage[]).map((item, index) => (
            <div key={item} className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  if (item === "proposal" && !prompt.trim()) return;
                  if (item === "delivery") {
                    syncTasksFromProposal();
                  }
                  setStage(item);
                }}
                className={`rounded-full px-3 py-1.5 transition ${
                  item === stage ? "bg-cyan-300/15 text-cyan-100" : "bg-white/5 text-slate-400 hover:text-slate-200"
                }`}
              >
                {stageLabels[item]}
              </button>
              {index < 2 ? <ChevronRight className="h-4 w-4 text-slate-600" /> : null}
            </div>
          ))}
        </div>

        {stage === "intake" ? (
          <section className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <SectionCard title="输入企业需求" eyebrow="Project Intake">
              <div className="rounded-[26px] border border-white/10 bg-[#08101f]/90 p-4">
                <textarea
                  value={prompt}
                  onChange={(event) => setPrompt(event.target.value)}
                  className="min-h-[210px] w-full resize-none bg-transparent text-base leading-7 text-slate-100 outline-none placeholder:text-slate-500"
                  placeholder="输入一句企业业务需求，AI 将自动生成交付方案、任务拆解和专家协作流程。"
                />
              </div>
              <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="text-sm text-slate-400">支持将一句需求快速扩展为方案、任务流、产出物和交付结果演示。</div>
                <button
                  type="button"
                  onClick={() => setStage("proposal")}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-300 to-emerald-300 px-5 py-3 text-sm font-medium text-slate-950 transition hover:brightness-110"
                >
                  生成交付方案
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </SectionCard>

            <SectionCard title="示例需求" eyebrow="Example Prompts">
              <div className="space-y-4">
                {examplePrompts.map((example) => (
                  <button
                    key={example.id}
                    type="button"
                    onClick={() => setPrompt(example.prompt)}
                    className="w-full rounded-[26px] border border-white/10 bg-[#08101f]/75 p-4 text-left transition hover:border-cyan-300/30 hover:bg-white/[0.06]"
                  >
                    <p className="text-sm font-medium text-white">{example.title}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-400">{example.prompt}</p>
                  </button>
                ))}
              </div>
            </SectionCard>
          </section>
        ) : null}

        {stage === "proposal" ? (
          <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_0.92fr]">
            <SectionCard title="可编辑交付方案" eyebrow="AI Generated Proposal">
              <div className="grid gap-4">
                <EditableTextField
                  label="项目名称"
                  value={proposalDraft.projectName}
                  onChange={(value) => updateProposal((current) => ({ ...current, projectName: value }))}
                  placeholder="输入项目名称"
                />
                <EditableTextField
                  label="方案简介"
                  value={proposalDraft.summary}
                  onChange={(value) => updateProposal((current) => ({ ...current, summary: value }))}
                  multiline
                  placeholder="输入项目简介"
                />
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <EditableTagGroup
                  title="目标用户"
                  icon={Briefcase}
                  items={proposalDraft.targetUsers}
                  onChange={(items) => updateProposal((current) => ({ ...current, targetUsers: items }))}
                  addLabel="目标用户"
                />
                <EditableTagGroup
                  title="核心功能模块"
                  icon={Layers3}
                  items={proposalDraft.coreModules}
                  onChange={(items) => updateProposal((current) => ({ ...current, coreModules: items }))}
                  addLabel="功能模块"
                />
                <EditableTagGroup
                  title="推荐技术栈"
                  icon={Code2}
                  items={proposalDraft.techStack}
                  onChange={(items) => updateProposal((current) => ({ ...current, techStack: items }))}
                  addLabel="技术栈"
                />
                <div className="grid gap-4">
                  <div className="rounded-3xl border border-white/10 bg-[#08101f]/78 p-4">
                    <div className="flex items-center gap-2 text-sm text-white">
                      <ClipboardList className="h-4 w-4 text-cyan-200" />
                      预计任务数
                    </div>
                    <div className="mt-4">
                      <input
                        value={proposalDraft.taskEstimate}
                        onChange={(event) => updateProposal((current) => ({ ...current, taskEstimate: event.target.value }))}
                        className="w-full rounded-2xl border border-white/10 bg-white/[0.05] px-3 py-3 text-base font-semibold text-white outline-none transition focus:border-cyan-300/40"
                        placeholder="输入任务数"
                      />
                    </div>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-[#08101f]/78 p-4">
                    <div className="flex items-center gap-2 text-sm text-white">
                      <TimerReset className="h-4 w-4 text-cyan-200" />
                      预计交付周期
                    </div>
                    <div className="mt-4">
                      <input
                        value={proposalDraft.deliveryCycle}
                        onChange={(event) => updateProposal((current) => ({ ...current, deliveryCycle: event.target.value }))}
                        className="w-full rounded-2xl border border-white/10 bg-white/[0.05] px-3 py-3 text-base font-semibold text-white outline-none transition focus:border-cyan-300/40"
                        placeholder="输入交付周期"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <button
                  type="button"
                  onClick={() => updateProposal(() => proposal)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/5 px-5 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/8"
                >
                  恢复 AI 默认方案
                </button>
                <button
                  type="button"
                  onClick={() => setStage("intake")}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/5 px-5 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/8"
                >
                  <ArrowLeft className="h-4 w-4" />
                  返回修改需求
                </button>
                <button
                  type="button"
                  onClick={() => {
                    syncTasksFromProposal();
                    setStage("delivery");
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-300 to-emerald-300 px-5 py-3 text-sm font-medium text-slate-950 transition hover:brightness-110"
                >
                  确认方案并生成任务
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </SectionCard>

            <SectionCard title="方案摘要" eyebrow="Scope Snapshot">
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { label: "业务场景", value: proposalDraft.coreModules[0] || "待补充" },
                  { label: "交付目标", value: proposalDraft.deliveryCycle || "待补充" },
                  { label: "数据重点", value: cleanItems(proposalDraft.coreModules).slice(0, 3).join(" / ") || "待补充" },
                  { label: "演示价值", value: proposalDraft.summary || "待补充" },
                ].map((item) => (
                  <div key={item.label} className="rounded-3xl border border-white/10 bg-[#08101f]/75 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{item.label}</p>
                    <p className="mt-3 text-sm leading-6 text-slate-200">{item.value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-3xl border border-white/10 bg-[#08101f]/75 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">当前方案内容</p>
                <div className="mt-3 space-y-3 text-sm text-slate-300">
                  <p className="text-base font-medium text-white">{proposalDraft.projectName || "未命名项目"}</p>
                  <p className="leading-7">{proposalDraft.summary || "可在左侧补充方案简介。"}</p>
                  <p>目标用户：{cleanItems(proposalDraft.targetUsers).join(" / ") || "待补充"}</p>
                  <p>核心模块：{cleanItems(proposalDraft.coreModules).join(" / ") || "待补充"}</p>
                  <p>技术栈：{cleanItems(proposalDraft.techStack).join(" / ") || "待补充"}</p>
                  <p>任务与周期：{proposalDraft.taskEstimate || "待补充"} · {proposalDraft.deliveryCycle || "待补充"}</p>
                </div>
              </div>
              <div className="mt-4 rounded-3xl border border-cyan-300/20 bg-cyan-300/10 p-4 text-sm leading-7 text-cyan-50">
                这个阶段强调“从一句需求到结构化交付方案”的能力，适合在面试中讲解产品如何帮助企业缩短从需求到交付的链路。
              </div>
            </SectionCard>
          </section>
        ) : null}

        {stage === "delivery" && selectedTask ? (
          <div className="mt-6 space-y-6">
            <SectionCard title="任务驱动看板" eyebrow="Task Orchestration">
              <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-sm text-slate-300">任务板已和方案页联动，修改方案后会自动同步到任务描述、产出与预览内容。</p>
                  <div className="mt-3 h-2.5 w-full max-w-xl rounded-full bg-white/8">
                    <div
                      className="h-2.5 rounded-full bg-gradient-to-r from-cyan-300 via-sky-300 to-emerald-300 transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={syncTasksFromProposal}
                    className="rounded-full border border-white/12 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/8"
                  >
                    用当前方案重新同步任务
                  </button>
                  <div className="rounded-3xl border border-white/10 bg-[#08101f]/75 px-4 py-3 text-right">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Project Progress</p>
                    <p className="mt-2 text-3xl font-semibold text-white">{progress}%</p>
                  </div>
                </div>
              </div>
              <div className="grid gap-6 xl:grid-cols-[0.86fr_1.14fr]">
                <div className="space-y-3">
                  {tasksDraft.map((task) => (
                    <button
                      key={task.id}
                      type="button"
                      onClick={() => setSelectedTaskId(task.id)}
                      className={`w-full rounded-[26px] border p-4 text-left transition ${
                        task.id === selectedTask.id ? "border-cyan-300/30 bg-cyan-300/10" : "border-white/10 bg-[#08101f]/72 hover:border-white/18"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-sm font-medium text-white">{task.name}</p>
                          <p className="mt-2 text-xs text-slate-400">{task.owner}</p>
                        </div>
                        <span className={`rounded-full px-3 py-1 text-xs ${statusTone[task.status]}`}>{task.status}</span>
                      </div>
                      <p className="mt-4 text-sm leading-6 text-slate-300">{task.description}</p>
                    </button>
                  ))}
                </div>

                <div className="rounded-[28px] border border-white/10 bg-[#08101f]/82 p-5">
                  <div className="grid gap-4 border-b border-white/8 pb-5 md:grid-cols-2">
                    <EditableTextField
                      label="任务名称"
                      value={selectedTask.name}
                      onChange={(value) => updateTask(selectedTask.id, (task) => ({ ...task, name: value }))}
                      placeholder="输入任务名称"
                    />
                    <label className="block">
                      <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-500">任务状态</span>
                      <select
                        value={selectedTask.status}
                        onChange={(event) =>
                          updateTask(selectedTask.id, (task) => ({ ...task, status: event.target.value as TaskStatus }))
                        }
                        className="w-full rounded-2xl border border-white/10 bg-[#08101f]/75 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-300/40"
                      >
                        {taskStatusOptions.map((status) => (
                          <option key={status} value={status} className="bg-slate-900">
                            {status}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="block">
                      <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-500">负责人</span>
                      <select
                        value={selectedTask.owner}
                        onChange={(event) => updateTask(selectedTask.id, (task) => ({ ...task, owner: event.target.value }))}
                        className="w-full rounded-2xl border border-white/10 bg-[#08101f]/75 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-300/40"
                      >
                        {taskOwners.map((owner) => (
                          <option key={owner} value={owner} className="bg-slate-900">
                            {owner}
                          </option>
                        ))}
                      </select>
                    </label>
                    <div className="rounded-3xl border border-white/10 bg-white/[0.03] px-4 py-3">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">预览标签</p>
                      <p className="mt-3 text-sm font-medium text-cyan-100">{selectedTask.previewTitle}</p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-5">
                    <EditableTextField
                      label="任务说明"
                      value={selectedTask.description}
                      onChange={(value) => updateTask(selectedTask.id, (task) => ({ ...task, description: value }))}
                      multiline
                      placeholder="输入任务说明"
                    />

                    <EditableStringList
                      label="交付物标签"
                      items={selectedTask.deliverables}
                      onChange={(items) => updateTask(selectedTask.id, (task) => ({ ...task, deliverables: items }))}
                      addLabel="交付物"
                    />

                    <EditableOutputSections
                      sections={selectedTask.outputSections}
                      onChange={(sections) => updateTask(selectedTask.id, (task) => ({ ...task, outputSections: sections }))}
                    />
                  </div>
                </div>
              </div>
            </SectionCard>

            <SectionCard title="任务详情 / 实时产出" eyebrow="Dynamic Output">
              <div className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
                <div className="space-y-4">
                  {selectedTask.outputSections.map((section) => (
                    <div key={section.title} className="rounded-3xl border border-white/10 bg-white/[0.03] p-4">
                      <p className="text-sm font-medium text-white">{section.title}</p>
                      <div className="mt-3 space-y-2">
                        {section.items.map((item) => (
                          <div key={item} className="flex gap-3 text-sm text-slate-300">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-200" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-3xl border border-white/10 bg-[#09111f] p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-white">{selectedTask.previewTitle}</p>
                      <p className="mt-1 text-xs text-slate-400">{selectedTask.previewDescription}</p>
                    </div>
                    <CircleDashed className="h-5 w-5 animate-spin text-cyan-200" />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {selectedTask.previewMetrics.map((metric) => (
                      <div key={metric.label} className="rounded-2xl bg-white/[0.04] px-3 py-3">
                        <p className="text-xs text-slate-500">{metric.label}</p>
                        <p className="mt-2 text-lg font-semibold text-white">{metric.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </SectionCard>

            <SectionCard title="AI 专家团" eyebrow="Expert Collaboration">
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {expertDraft.map((expert, index) => (
                  <ExpertCard key={expert.id} expert={expert} isActive={index === activeExpertIndex} />
                ))}
              </div>
            </SectionCard>

            <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
              <SectionCard title="代码生成模拟区" eyebrow="Code Composer">
                <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#08101f]">
                  <div className="flex items-center justify-between border-b border-white/8 px-4 py-3">
                    <div className="flex items-center gap-2 text-sm text-white">
                      <Code2 className="h-4 w-4 text-cyan-200" />
                      {selectedTask.name} · output.ts
                    </div>
                    <div className="text-xs text-slate-500">Mock Generation</div>
                  </div>
                  <pre className="overflow-x-auto px-4 py-5 text-sm leading-7 text-slate-200">
                    <code>{selectedTask.codeSnippet}</code>
                  </pre>
                </div>
              </SectionCard>

              <SectionCard title="实时预览模拟区" eyebrow="Live Preview">
                <ApplicationSnapshot proposalDraft={proposalDraft} selectedTask={selectedTask} />
              </SectionCard>
            </section>

            <SectionCard title="底部交付结果区" eyebrow="Final Delivery">
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {deliveryResults.map(([title, desc, status]) => (
                  <div key={title} className="rounded-3xl border border-white/10 bg-[#08101f]/78 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-medium text-white">{title}</p>
                      <span className={`rounded-full px-3 py-1 text-xs ${statusTone[status as TaskStatus]}`}>{status}</span>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-slate-400">{desc}</p>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>
        ) : null}
      </div>
    </main>
  );
}
