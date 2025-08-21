'use client';

import { useWorkspaceStore } from '@/lib/stores/workspace-store';
import { cn } from '@/lib/utils';
import { Check, Circle } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

const stages = [
  { id: 'requirements', name: '需求分析', icon: '📝' },
  { id: 'worldbuilding', name: '世界构建', icon: '🌍' },
  { id: 'outline', name: '故事规划', icon: '📚' },
  { id: 'writing', name: '内容创作', icon: '✍️' }
];

export function WorkflowProgress() {
  const { currentStage } = useWorkspaceStore();
  
  const currentStageIndex = stages.findIndex(s => s.id === currentStage);
  const progress = ((currentStageIndex + 1) / stages.length) * 100;

  return (
    <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="px-6 py-4">
        {/* 阶段指示器 */}
        <div className="flex items-center justify-between mb-3">
          {stages.map((stage, index) => {
            const isCompleted = index < currentStageIndex;
            const isCurrent = stage.id === currentStage;
            const isUpcoming = index > currentStageIndex;

            return (
              <div
                key={stage.id}
                className="flex items-center"
              >
                <div className="flex flex-col items-center">
                  <div
                    className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center transition-all",
                      isCompleted && "bg-primary text-primary-foreground",
                      isCurrent && "bg-primary text-primary-foreground ring-4 ring-primary/20",
                      isUpcoming && "bg-muted text-muted-foreground"
                    )}
                  >
                    {isCompleted ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <span className="text-lg">{stage.icon}</span>
                    )}
                  </div>
                  <span
                    className={cn(
                      "text-xs mt-2 font-medium",
                      isCurrent && "text-primary",
                      isUpcoming && "text-muted-foreground"
                    )}
                  >
                    {stage.name}
                  </span>
                </div>
                
                {index < stages.length - 1 && (
                  <div
                    className={cn(
                      "h-0.5 w-full mx-2 transition-all",
                      index < currentStageIndex ? "bg-primary" : "bg-muted"
                    )}
                    style={{
                      width: 'calc((100vw - 24rem - 16rem) / 4)'
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* 进度条 */}
        <div className="flex items-center gap-3">
          <Progress value={progress} className="flex-1 h-2" />
          <span className="text-sm font-medium text-muted-foreground">
            {Math.round(progress)}%
          </span>
        </div>

        {/* 当前阶段描述 */}
        <div className="mt-2 text-sm text-muted-foreground">
          当前阶段: <span className="font-medium text-foreground">
            {stages[currentStageIndex]?.name || '未开始'}
          </span>
        </div>
      </div>
    </div>
  );
}