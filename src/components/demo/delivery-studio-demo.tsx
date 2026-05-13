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
  Rocket,
  ShieldCheck,
  Sparkles,
  TimerReset,
  Workflow,
} from "lucide-react";
import { defaultPrompt, examplePrompts, experts, proposal, tasks } from "@/data/mock";
import { Expert, ExpertStatus, StudioStage, Task, TaskStatus } from "@/types/demo";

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

  return Math.round((weighted / taskList.length) * 100);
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

function CRMSnapshot() {
  const stageBars = [
    { label: "Leads", value: "86", width: "82%" },
    { label: "Qualified", value: "54", width: "68%" },
    { label: "Proposal", value: "23", width: "44%" },
    { label: "Won", value: "8", width: "22%" },
  ];

  return (
    <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#08101f]">
      <div className="flex items-center justify-between border-b border-white/8 px-5 py-4">
        <div>
          <p className="text-sm font-medium text-white">CRM Dashboard Preview</p>
          <p className="text-xs text-slate-400">模拟 AI 正在生成企业应用界面</p>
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
              <p className="text-sm font-medium text-white">客户列表</p>
              <p className="text-xs text-slate-400">本周新增线索 17 个</p>
            </div>
            <div className="rounded-full bg-cyan-400/15 px-3 py-1 text-xs text-cyan-100">Sales Team A</div>
          </div>
          <div className="space-y-3">
            {[
              ["深圳华睿科技", "方案评估", "今天 15:00 跟进", "A 级"],
              ["杭州启源商贸", "商务谈判", "明天 10:30 演示", "A 级"],
              ["上海北辰工业", "初步接触", "缺少联系人", "B 级"],
            ].map(([name, stage, nextStep, level]) => (
              <div key={name} className="grid grid-cols-[1.4fr_1fr_1fr_auto] items-center gap-3 rounded-2xl bg-[#0d1729] px-4 py-3">
                <div>
                  <p className="text-sm text-white">{name}</p>
                  <p className="text-xs text-slate-400">{nextStep}</p>
                </div>
                <span className="text-xs text-slate-200">{stage}</span>
                <span className="text-xs text-slate-400">Owner: Zoe</span>
                <span className="rounded-full bg-white/8 px-2.5 py-1 text-xs text-slate-200">{level}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <div className="rounded-3xl border border-white/8 bg-white/[0.03] p-4">
            <p className="text-sm font-medium text-white">销售漏斗</p>
            <div className="mt-4 space-y-3">
              {stageBars.map((item) => (
                <div key={item.label}>
                  <div className="mb-1 flex items-center justify-between text-xs text-slate-300">
                    <span>{item.label}</span>
                    <span>{item.value}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/8">
                    <div className="h-2 rounded-full bg-gradient-to-r from-cyan-300 to-emerald-300" style={{ width: item.width }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-white/8 bg-white/[0.03] p-4">
            <p className="text-sm font-medium text-white">跟进时间线</p>
            <div className="mt-4 space-y-3">
              {["客户新增预算信息", "发送报价单 V2", "安排下周产品演示"].map((item, index) => (
                <div key={item} className="flex gap-3">
                  <div className="mt-1 h-2.5 w-2.5 rounded-full bg-cyan-300" />
                  <div>
                    <p className="text-sm text-slate-100">{item}</p>
                    <p className="text-xs text-slate-400">{index === 0 ? "5 分钟前" : index === 1 ? "昨天" : "周一"}</p>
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
  const [selectedTaskId, setSelectedTaskId] = useState(tasks[0].id);
  const [activeExpertIndex, setActiveExpertIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveExpertIndex((current) => (current + 1) % experts.length);
    }, 2200);

    return () => window.clearInterval(timer);
  }, []);

  const selectedTask = useMemo(
    () => tasks.find((task) => task.id === selectedTaskId) ?? tasks[0],
    [selectedTaskId],
  );

  const progress = getProgress(tasks);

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
              <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                企业级 AI 应用交付平台
              </h1>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
                通过任务驱动 + AI 专家团，把业务需求从分析、拆解、开发、测试到部署完整跑通，适合用于展示产品规划与交付协作能力。
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { label: "交付模式", value: "Vibe Coding Workflow", icon: Workflow },
                { label: "专家协同", value: "7 个 AI 角色", icon: Layers3 },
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
                <div className="text-sm text-slate-400">
                  支持将一句需求快速扩展为方案、任务流、产出物和交付结果演示。
                </div>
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
            <SectionCard title={proposal.projectName} eyebrow="AI Generated Proposal">
              <p className="text-sm leading-7 text-slate-300">{proposal.summary}</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  { title: "目标用户", items: proposal.targetUsers, icon: Briefcase },
                  { title: "核心功能模块", items: proposal.coreModules, icon: Layers3 },
                  { title: "推荐技术栈", items: proposal.techStack, icon: Code2 },
                ].map((group) => (
                  <div key={group.title} className="rounded-3xl border border-white/10 bg-[#08101f]/78 p-4">
                    <div className="flex items-center gap-2 text-sm text-white">
                      <group.icon className="h-4 w-4 text-cyan-200" />
                      {group.title}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span key={item} className="rounded-full bg-white/7 px-3 py-1.5 text-xs text-slate-200">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="rounded-3xl border border-white/10 bg-[#08101f]/78 p-4">
                  <div className="flex items-center gap-2 text-sm text-white">
                    <ClipboardList className="h-4 w-4 text-cyan-200" />
                    预计任务数
                  </div>
                  <p className="mt-4 text-2xl font-semibold text-white">{proposal.taskEstimate}</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-[#08101f]/78 p-4">
                  <div className="flex items-center gap-2 text-sm text-white">
                    <TimerReset className="h-4 w-4 text-cyan-200" />
                    预计交付周期
                  </div>
                  <p className="mt-4 text-2xl font-semibold text-white">{proposal.deliveryCycle}</p>
                </div>
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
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
                  onClick={() => setStage("delivery")}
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
                  { label: "业务场景", value: "销售线索管理与转化分析" },
                  { label: "交付目标", value: "10 天内产出可演示 MVP" },
                  { label: "数据重点", value: "客户、跟进、阶段、漏斗统计" },
                  { label: "演示价值", value: "体现任务驱动协同交付能力" },
                ].map((item) => (
                  <div key={item.label} className="rounded-3xl border border-white/10 bg-[#08101f]/75 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{item.label}</p>
                    <p className="mt-3 text-sm leading-6 text-slate-200">{item.value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-3xl border border-cyan-300/20 bg-cyan-300/10 p-4 text-sm leading-7 text-cyan-50">
                这个阶段强调“从一句需求到结构化交付方案”的能力，适合在面试中讲解产品如何帮助企业缩短从需求到交付的链路。
              </div>
            </SectionCard>
          </section>
        ) : null}

        {stage === "delivery" ? (
          <div className="mt-6 space-y-6">
            <SectionCard title="任务驱动看板" eyebrow="Task Orchestration">
              <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-sm text-slate-300">AI 正在并行推进需求分析、结构设计、前端生成与测试准备。</p>
                  <div className="mt-3 h-2.5 w-full max-w-xl rounded-full bg-white/8">
                    <div
                      className="h-2.5 rounded-full bg-gradient-to-r from-cyan-300 via-sky-300 to-emerald-300 transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
                <div className="rounded-3xl border border-white/10 bg-[#08101f]/75 px-4 py-3 text-right">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Project Progress</p>
                  <p className="mt-2 text-3xl font-semibold text-white">{progress}%</p>
                </div>
              </div>
              <div className="grid gap-6 xl:grid-cols-[0.86fr_1.14fr]">
                <div className="space-y-3">
                  {tasks.map((task) => (
                    <button
                      key={task.id}
                      type="button"
                      onClick={() => setSelectedTaskId(task.id)}
                      className={`w-full rounded-[26px] border p-4 text-left transition ${
                        task.id === selectedTask.id
                          ? "border-cyan-300/30 bg-cyan-300/10"
                          : "border-white/10 bg-[#08101f]/72 hover:border-white/18"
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
                  <div className="flex flex-col gap-4 border-b border-white/8 pb-5 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-sm text-cyan-200">{selectedTask.owner}</p>
                      <h3 className="mt-2 text-2xl font-semibold text-white">{selectedTask.name}</h3>
                      <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">{selectedTask.description}</p>
                    </div>
                    <span className={`rounded-full px-3 py-1.5 text-xs ${statusTone[selectedTask.status]}`}>{selectedTask.status}</span>
                  </div>

                  <div className="mt-5 grid gap-4 md:grid-cols-3">
                    {selectedTask.deliverables.map((deliverable) => (
                      <div key={deliverable} className="rounded-3xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-200">
                        {deliverable}
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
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
                </div>
              </div>
            </SectionCard>

            <SectionCard title="AI 专家团" eyebrow="Expert Collaboration">
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {experts.map((expert, index) => (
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
                <CRMSnapshot />
              </SectionCard>
            </section>

            <SectionCard title="底部交付结果区" eyebrow="Final Delivery">
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {[
                  ["项目源码", "可继续接入真实接口与权限系统"],
                  ["数据库文档", "核心表结构、关系与索引建议"],
                  ["接口文档", "客户、跟进、漏斗统计 API"],
                  ["测试报告", "核心流程与验收用例清单"],
                  ["部署说明", "环境变量、上线步骤、健康检查"],
                  ["后续迭代建议", "自动提醒、AI 跟进建议、商机预测"],
                ].map(([title, desc]) => (
                  <div key={title} className="rounded-3xl border border-white/10 bg-[#08101f]/78 p-5">
                    <p className="text-sm font-medium text-white">{title}</p>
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
