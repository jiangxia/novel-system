'use client';

import { useState } from 'react';
import { WorkspaceLayout } from '@/components/workspace/workspace-layout';
import { NavigationSidebar } from '@/components/workspace/navigation-sidebar';
import { MainWorkArea } from '@/components/workspace/main-work-area';
import { AgentPanel } from '@/components/workspace/agent-panel';
import { WorkflowProgress } from '@/components/workspace/workflow-progress';
import { useWorkspaceStore } from '@/lib/stores/workspace-store';

export default function Home() {
  const { currentStage, currentDocument, currentAgent } = useWorkspaceStore();

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* 顶部工作流进度条 */}
      <WorkflowProgress />
      
      {/* 主工作区 */}
      <div className="flex-1 flex overflow-hidden">
        {/* 左侧导航 */}
        <NavigationSidebar />
        
        {/* 中间主工作区 */}
        <MainWorkArea />
        
        {/* 右侧智能体面板 */}
        <AgentPanel />
      </div>
    </div>
  );
}