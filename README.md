# Novel Workshop - 小说创作工作流平台

基于 Next.js 14 + shadcn/ui + Radix UI 构建的智能小说创作平台。

## 核心特性

### 🎯 智能体与环境绑定
- **自动切换**: 切换文档时自动激活对应的智能体
- **环境隔离**: 每个工作环境有独立的工具集和约束
- **状态保持**: 智能体切换时自动保存和恢复状态

### 📚 四阶段工作流
1. **需求分析** - 总监智能体理解创作需求
2. **世界构建** - 架构师智能体设计世界观
3. **故事规划** - 规划师智能体制定大纲
4. **内容创作** - 写手智能体撰写内容

### 🎨 界面设计
- 左侧项目导航 - 文档树形结构
- 中央工作区 - 根据环境动态切换编辑器
- 右侧智能体面板 - 显示当前智能体和工具

## 快速开始

```bash
# 安装依赖
npm install

# 运行开发服务器
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm start
```

访问 http://localhost:3000 查看应用。

## 技术栈

- **框架**: Next.js 14 (App Router)
- **UI组件**: shadcn/ui + Radix UI
- **样式**: Tailwind CSS
- **状态管理**: Zustand
- **类型**: TypeScript
- **动画**: Framer Motion

## 项目结构

```
novel-workshop-frontend/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # 根布局
│   └── page.tsx           # 主页
├── components/            # React组件
│   ├── workspace/         # 工作空间组件
│   │   ├── navigation-sidebar.tsx   # 左侧导航
│   │   ├── main-work-area.tsx      # 主工作区
│   │   ├── agent-panel.tsx         # 智能体面板
│   │   └── workflow-progress.tsx   # 工作流进度
│   ├── editors/           # 编辑器组件
│   │   ├── worldbuilding-editor.tsx
│   │   ├── outline-editor.tsx
│   │   ├── writing-editor.tsx
│   │   └── requirements-editor.tsx
│   └── ui/                # shadcn/ui组件
├── lib/                   # 工具函数和状态
│   ├── stores/           # Zustand状态管理
│   │   └── workspace-store.ts
│   └── utils.ts          # 工具函数
└── public/               # 静态资源
```

## 环境与智能体绑定机制

```typescript
// 文档类型自动映射到环境和智能体
const mapping = {
  'worldbuilding': {
    environment: '世界观构建环境',
    agent: '架构师',
    tools: ['地图生成器', '文化设计器', '历史时间线']
  },
  'writing': {
    environment: '内容创作环境',
    agent: '写手',
    tools: ['风格检查器', '对话增强器', '情感分析器']
  }
  // ...
}
```

## 开发指南

### 添加新的编辑器
1. 在 `components/editors/` 创建新编辑器组件
2. 在 `main-work-area.tsx` 注册编辑器
3. 在 `workspace-store.ts` 添加环境配置

### 添加新的智能体
1. 在 `workspace-store.ts` 定义智能体角色
2. 配置智能体的工具集和约束
3. 更新文档类型到智能体的映射

## License

MIT