import { create } from 'zustand';

type DocumentType = 'requirements' | 'worldbuilding' | 'outline' | 'writing';
type AgentRole = 'director' | 'architect' | 'planner' | 'writer';

interface Environment {
  name: string;
  description: string;
  tools: string[];
  constraints: Record<string, any>;
}

interface Agent {
  role: AgentRole;
  active: boolean;
  currentTask?: string;
  memory: any[];
}

interface WorkspaceState {
  // 当前状态
  currentStage: DocumentType;
  currentDocument: string | null;
  currentDocumentType: DocumentType | null;
  currentEnvironment: Environment | null;
  currentAgent: Agent | null;
  
  // 环境配置
  environments: Record<DocumentType, Environment>;
  
  // 智能体配置
  agents: Record<AgentRole, Agent>;
  
  // 动作
  switchDocument: (documentId: string, documentType: DocumentType) => void;
  switchStage: (stage: DocumentType) => void;
  updateAgentTask: (task: string) => void;
}

// 环境配置
const environments: Record<DocumentType, Environment> = {
  requirements: {
    name: '需求分析环境',
    description: '理解和分析小说创作需求',
    tools: ['genre_analyzer', 'audience_profiler', 'market_research'],
    constraints: {
      scope_definition: true,
      feasibility: true
    }
  },
  worldbuilding: {
    name: '世界观构建环境',
    description: '创建小说的世界观和背景设定',
    tools: ['map_generator', 'timeline_builder', 'culture_designer', 'magic_system_builder'],
    constraints: {
      consistency_check: true,
      physics_validation: true,
      cultural_logic: true
    }
  },
  outline: {
    name: '大纲规划环境',
    description: '规划故事结构和章节大纲',
    tools: ['plot_structure', 'conflict_builder', 'pacing_analyzer', 'arc_designer'],
    constraints: {
      plot_coherence: true,
      character_motivation: true,
      pacing_balance: true
    }
  },
  writing: {
    name: '内容创作环境',
    description: '撰写小说的具体内容',
    tools: ['style_checker', 'dialogue_enhancer', 'description_generator', 'emotion_analyzer'],
    constraints: {
      word_count: { min: 2000, max: 5000 },
      consistency: true,
      style_adherence: true
    }
  }
};

// 智能体配置
const agents: Record<AgentRole, Agent> = {
  director: {
    role: 'director',
    active: false,
    currentTask: '分析需求',
    memory: []
  },
  architect: {
    role: 'architect',
    active: false,
    currentTask: '设计世界观',
    memory: []
  },
  planner: {
    role: 'planner',
    active: false,
    currentTask: '规划大纲',
    memory: []
  },
  writer: {
    role: 'writer',
    active: false,
    currentTask: '创作内容',
    memory: []
  }
};

// 文档类型到智能体的映射
const documentTypeToAgent: Record<DocumentType, AgentRole> = {
  requirements: 'director',
  worldbuilding: 'architect',
  outline: 'planner',
  writing: 'writer'
};

export const useWorkspaceStore = create<WorkspaceState>((set, get) => ({
  // 初始状态
  currentStage: 'worldbuilding',
  currentDocument: null,
  currentDocumentType: null,
  currentEnvironment: environments.worldbuilding,
  currentAgent: { ...agents.architect, active: true },
  
  environments,
  agents,
  
  // 切换文档 - 自动切换环境和智能体
  switchDocument: (documentId: string, documentType: DocumentType) => {
    const targetEnvironment = environments[documentType];
    const targetAgentRole = documentTypeToAgent[documentType];
    const targetAgent = { ...agents[targetAgentRole], active: true };
    
    // 保存当前智能体的状态
    const currentAgent = get().currentAgent;
    if (currentAgent) {
      // 这里可以保存当前智能体的记忆等状态
      console.log(`保存 ${currentAgent.role} 的状态`);
    }
    
    set({
      currentDocument: documentId,
      currentDocumentType: documentType,
      currentEnvironment: targetEnvironment,
      currentAgent: targetAgent,
      currentStage: documentType
    });
    
    console.log(`切换到文档: ${documentId}`);
    console.log(`激活环境: ${targetEnvironment.name}`);
    console.log(`激活智能体: ${targetAgent.role}`);
  },
  
  // 切换工作流阶段
  switchStage: (stage: DocumentType) => {
    const targetEnvironment = environments[stage];
    const targetAgentRole = documentTypeToAgent[stage];
    const targetAgent = { ...agents[targetAgentRole], active: true };
    
    set({
      currentStage: stage,
      currentEnvironment: targetEnvironment,
      currentAgent: targetAgent
    });
  },
  
  // 更新智能体任务
  updateAgentTask: (task: string) => {
    set((state) => ({
      currentAgent: state.currentAgent 
        ? { ...state.currentAgent, currentTask: task }
        : null
    }));
  }
}));