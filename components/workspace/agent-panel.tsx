'use client';

import { useWorkspaceStore } from '@/lib/stores/workspace-store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  Bot, 
  Wrench, 
  FileText, 
  Lightbulb,
  MessageSquare,
  Sparkles,
  History
} from 'lucide-react';

export function AgentPanel() {
  const { currentAgent, currentEnvironment } = useWorkspaceStore();

  const getAgentIcon = (agentRole?: string) => {
    switch (agentRole) {
      case 'director':
        return '👔';
      case 'architect':
        return '🏗️';
      case 'planner':
        return '📋';
      case 'writer':
        return '✍️';
      default:
        return '🤖';
    }
  };

  const getAgentName = (agentRole?: string) => {
    switch (agentRole) {
      case 'director':
        return '总监';
      case 'architect':
        return '架构师';
      case 'planner':
        return '规划师';
      case 'writer':
        return '写手';
      default:
        return 'AI助手';
    }
  };

  return (
    <div className="w-80 border-l bg-muted/20 flex flex-col">
      {/* 智能体信息 */}
      <Card className="m-4 border-0 shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center space-x-3">
            <Avatar className="h-12 w-12">
              <AvatarFallback className="text-2xl">
                {getAgentIcon(currentAgent?.role)}
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-lg">
                {getAgentName(currentAgent?.role)}智能体
              </CardTitle>
              <Badge variant="secondary" className="mt-1">
                {currentAgent?.active ? '已激活' : '未激活'}
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <div className="flex items-center text-muted-foreground">
              <Bot className="w-4 h-4 mr-2" />
              <span>角色: {currentAgent?.role || '未选择'}</span>
            </div>
            <div className="flex items-center text-muted-foreground">
              <FileText className="w-4 h-4 mr-2" />
              <span>当前任务: {currentAgent?.currentTask || '待分配'}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 可用工具 */}
      <div className="px-4 mb-4">
        <h3 className="text-sm font-semibold mb-2 flex items-center">
          <Wrench className="w-4 h-4 mr-2" />
          可用工具
        </h3>
        <div className="flex flex-wrap gap-2">
          {currentEnvironment?.tools?.map(tool => (
            <Badge key={tool} variant="outline" className="text-xs">
              {tool}
            </Badge>
          )) || (
            <span className="text-xs text-muted-foreground">无可用工具</span>
          )}
        </div>
      </div>

      <Separator />

      {/* AI建议 */}
      <div className="flex-1 px-4 py-4">
        <h3 className="text-sm font-semibold mb-3 flex items-center">
          <Lightbulb className="w-4 h-4 mr-2" />
          AI建议
        </h3>
        <ScrollArea className="h-48">
          <div className="space-y-3">
            <Card className="border-0 bg-accent/50">
              <CardContent className="p-3">
                <p className="text-sm">
                  <Sparkles className="w-3 h-3 inline mr-1" />
                  考虑为这个世界添加独特的地理特征，比如浮空岛屿或地下城市。
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-0 bg-accent/50">
              <CardContent className="p-3">
                <p className="text-sm">
                  <Sparkles className="w-3 h-3 inline mr-1" />
                  魔法体系可以与社会阶层挂钩，创造更多的冲突点。
                </p>
              </CardContent>
            </Card>
          </div>
        </ScrollArea>
      </div>

      <Separator />

      {/* 对话历史 */}
      <div className="px-4 py-4">
        <h3 className="text-sm font-semibold mb-3 flex items-center">
          <History className="w-4 h-4 mr-2" />
          工作记录
        </h3>
        <div className="space-y-2 text-xs">
          <div className="flex items-start space-x-2">
            <span className="text-muted-foreground">14:30</span>
            <span>创建了魔法体系框架</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-muted-foreground">14:25</span>
            <span>更新了世界地图</span>
          </div>
          <div className="flex items-start space-x-2">
            <span className="text-muted-foreground">14:20</span>
            <span>开始世界观构建</span>
          </div>
        </div>
      </div>

      {/* 操作按钮 */}
      <div className="p-4 border-t space-y-2">
        <Button className="w-full" size="sm">
          <MessageSquare className="w-4 h-4 mr-2" />
          与智能体对话
        </Button>
        <Button variant="outline" className="w-full" size="sm">
          切换智能体
        </Button>
      </div>
    </div>
  );
}