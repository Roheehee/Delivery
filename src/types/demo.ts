export type StudioStage = "intake" | "proposal" | "delivery";

export type TaskStatus = "待开始" | "进行中" | "待确认" | "已完成";

export type ExpertStatus = "在线协作" | "生成中" | "等待确认" | "已交付";

export interface ExamplePrompt {
  id: string;
  title: string;
  prompt: string;
}

export interface Proposal {
  projectName: string;
  summary: string;
  targetUsers: string[];
  coreModules: string[];
  techStack: string[];
  taskEstimate: string;
  deliveryCycle: string;
}

export interface TaskOutputSection {
  title: string;
  items: string[];
}

export interface Task {
  id: string;
  name: string;
  owner: string;
  status: TaskStatus;
  description: string;
  deliverables: string[];
  outputSections: TaskOutputSection[];
  codeSnippet: string;
  previewTitle: string;
  previewDescription: string;
  previewMetrics: Array<{
    label: string;
    value: string;
  }>;
}

export interface Expert {
  id: string;
  name: string;
  icon: string;
  currentTask: string;
  status: ExpertStatus;
  outputs: string[];
}
