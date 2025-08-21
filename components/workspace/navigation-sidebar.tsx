'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { 
  ChevronRight, 
  ChevronDown, 
  FileText, 
  Globe, 
  BookOpen, 
  PenTool,
  Map,
  Sparkles,
  Clock,
  Users
} from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { useWorkspaceStore } from '@/lib/stores/workspace-store';

type DocumentType = 'requirements' | 'worldbuilding' | 'outline' | 'writing';
type Document = {
  id: string;
  name: string;
  type: DocumentType;
  icon?: React.ReactNode;
  children?: Document[];
};

const documents: Document[] = [
  {
    id: 'requirements',
    name: '需求文档',
    type: 'requirements',
    icon: <FileText className="w-4 h-4" />,
    children: [
      { id: 'brief', name: 'brief.md', type: 'requirements' },
      { id: 'references', name: '参考资料.md', type: 'requirements' }
    ]
  },
  {
    id: 'worldbuilding',
    name: '世界观',
    type: 'worldbuilding',
    icon: <Globe className="w-4 h-4" />,
    children: [
      { id: 'map', name: '地图.map', type: 'worldbuilding', icon: <Map className="w-3 h-3" /> },
      { id: 'magic', name: '魔法体系.md', type: 'worldbuilding', icon: <Sparkles className="w-3 h-3" /> },
      { id: 'history', name: '历史.md', type: 'worldbuilding', icon: <Clock className="w-3 h-3" /> },
      { id: 'society', name: '社会.md', type: 'worldbuilding', icon: <Users className="w-3 h-3" /> }
    ]
  },
  {
    id: 'outline',
    name: '故事大纲',
    type: 'outline',
    icon: <BookOpen className="w-4 h-4" />,
    children: [
      { id: 'chapters', name: '章节列表', type: 'outline' },
      { id: 'character-arcs', name: '人物弧线', type: 'outline' },
      { id: 'timeline', name: '时间线', type: 'outline' }
    ]
  },
  {
    id: 'writing',
    name: '章节内容',
    type: 'writing',
    icon: <PenTool className="w-4 h-4" />,
    children: [
      { id: 'chapter-1', name: '第1章', type: 'writing' },
      { id: 'chapter-2', name: '第2章', type: 'writing' },
      { id: 'chapter-3', name: '第3章', type: 'writing' }
    ]
  }
];

export function NavigationSidebar() {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(
    new Set(['worldbuilding'])
  );
  const { currentDocument, switchDocument } = useWorkspaceStore();

  const toggleExpand = (id: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  const handleDocumentClick = (doc: Document) => {
    if (doc.children) {
      toggleExpand(doc.id);
    } else {
      switchDocument(doc.id, doc.type);
    }
  };

  const renderDocument = (doc: Document, level = 0) => {
    const isExpanded = expandedItems.has(doc.id);
    const isActive = currentDocument === doc.id;
    const hasChildren = doc.children && doc.children.length > 0;

    return (
      <div key={doc.id}>
        <Button
          variant="ghost"
          className={cn(
            "w-full justify-start px-2 py-1.5 h-auto font-normal",
            "hover:bg-accent hover:text-accent-foreground",
            isActive && "bg-accent text-accent-foreground",
            level > 0 && "pl-6"
          )}
          onClick={() => handleDocumentClick(doc)}
        >
          {hasChildren && (
            <span className="mr-1">
              {isExpanded ? (
                <ChevronDown className="w-3 h-3" />
              ) : (
                <ChevronRight className="w-3 h-3" />
              )}
            </span>
          )}
          {!hasChildren && <span className="mr-1 w-3" />}
          {doc.icon && <span className="mr-2">{doc.icon}</span>}
          <span className="truncate text-sm">{doc.name}</span>
        </Button>
        
        {hasChildren && isExpanded && (
          <div className="ml-2">
            {doc.children!.map(child => renderDocument(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="w-64 border-r bg-muted/30 flex flex-col">
      <div className="p-4 border-b">
        <h2 className="font-semibold text-sm text-muted-foreground">项目导航</h2>
      </div>
      
      <ScrollArea className="flex-1">
        <div className="p-2">
          {documents.map(doc => renderDocument(doc))}
        </div>
      </ScrollArea>
      
      <div className="p-4 border-t space-y-2">
        <Button variant="outline" size="sm" className="w-full">
          💾 自动保存
        </Button>
        <Button variant="outline" size="sm" className="w-full">
          📤 导出
        </Button>
        <Button variant="outline" size="sm" className="w-full">
          🔄 同步
        </Button>
      </div>
    </div>
  );
}