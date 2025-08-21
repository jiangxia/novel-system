'use client';

import { useWorkspaceStore } from '@/lib/stores/workspace-store';
import { WorldbuildingEditor } from '@/components/editors/worldbuilding-editor';
import { OutlineEditor } from '@/components/editors/outline-editor';
import { WritingEditor } from '@/components/editors/writing-editor';
import { RequirementsEditor } from '@/components/editors/requirements-editor';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function MainWorkArea() {
  const { currentDocumentType, currentEnvironment } = useWorkspaceStore();

  const renderEditor = () => {
    switch (currentDocumentType) {
      case 'worldbuilding':
        return <WorldbuildingEditor />;
      case 'outline':
        return <OutlineEditor />;
      case 'writing':
        return <WritingEditor />;
      case 'requirements':
        return <RequirementsEditor />;
      default:
        return (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            <p>选择一个文档开始编辑</p>
          </div>
        );
    }
  };

  return (
    <div className="flex-1 flex flex-col p-6 overflow-hidden">
      {/* 工作区标题栏 */}
      <div className="mb-4">
        <h2 className="text-2xl font-bold">
          {currentEnvironment ? currentEnvironment.name : '工作区'}
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          {currentEnvironment?.description}
        </p>
      </div>

      {/* 主编辑区 */}
      <Card className="flex-1 overflow-hidden">
        {renderEditor()}
      </Card>

      {/* 底部工具栏 */}
      <div className="mt-4 flex items-center justify-between">
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90">
            保存草稿
          </button>
          <button className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/90">
            AI辅助
          </button>
          <button className="px-4 py-2 border rounded-md hover:bg-accent">
            预览
          </button>
        </div>
        
        <div className="text-sm text-muted-foreground">
          字数: 0 | 自动保存于 5分钟前
        </div>
      </div>
    </div>
  );
}