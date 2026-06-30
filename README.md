# Aphasia Trainer 命名性失语康复训练

基于 React + TypeScript + Vite 的中文命名性失语康复训练网页应用。针对命名性失语（Anomic Aphasia）患者设计，提供 8 种训练模式和基于艾宾浩斯遗忘曲线的间隔复习系统。

## 功能

- **图片命名** — 看图片说出物品名称，支持多级提示
- **图文匹配** — 根据词语从 4 个选项中选出对应图片
- **分类排序** — 将物品归入正确的语义类别
- **场景训练** — 先逐个指认场景中的物品/动作，再完整描述场景
- **对话训练** — 多轮角色扮演对话，模拟日常生活交流
- **语序排列** — 将打乱词语排列成正确语序的句子
- **句子扩展** — 将简单句扩展为丰富的复杂句
- **数学计算** — 每日算式 + 应用题训练

### 核心特性

- 艾宾浩斯间隔复习（学习 → 复习 → 掌握）
- 6 级渐进式提示系统
- 本地 IndexedDB 存储，完全离线可用
- JSON/CSV 数据导出导入
- 30 天准确率趋势图
- 用户档案管理
- 响应式设计，适配桌面和平板

## 技术栈

| 技术 | 用途 |
|---|---|
| React 18 | UI 框架 |
| TypeScript | 类型安全 |
| Vite 5 | 构建工具 |
| Tailwind CSS 3 | 样式 |
| React Router v6 | 路由（HashRouter） |
| Dexie.js | IndexedDB 封装 |
| Recharts | 统计图表 |

## 本地运行

```bash
npm install
npm run dev
```

打开 http://localhost:5173/

## 构建部署

```bash
# 生产构建
npm run build

# 本地预览构建结果
npm run preview

# 部署到 GitHub Pages
npm install --save-dev gh-pages
npm run build
npx gh-pages -d dist
```

## 项目结构

```
src/
├── types/index.ts          # 全部类型定义
├── data/                   # 训练数据
│   ├── items.ts            # 348 个分类物品
│   ├── scenes.ts           # 场景定义
│   ├── dialogs.ts          # 对话情景
│   ├── sentences.ts        # 语序排列 + 句子扩展
│   └── math.ts             # 算术 + 应用题
├── utils/
│   ├── storage.ts          # Dexie IndexedDB 数据库
│   ├── spaced-repetition.ts # 艾宾浩斯遗忘曲线算法
│   ├── itemImage.ts        # 图片生成 + 提示推导
│   ├── speech.ts           # Web Speech API 语音合成
│   └── export.ts           # JSON/CSV 导出导入
├── hooks/
│   ├── useTraining.ts      # 训练会话状态机
│   ├── useReview.ts        # 复习会话管理
│   └── useStats.ts         # 统计数据加载
├── components/
│   ├── training/           # 8 个训练模式组件
│   ├── review/             # 复习会话
│   ├── stats/              # 统计 + 设置
│   ├── cues/               # 提示系统
│   ├── ui/                 # 通用 UI 组件
│   └── layout/             # 布局组件
└── context/AppContext.tsx   # 全局状态
```

## 数据存储说明

本项目使用浏览器 IndexedDB 保存训练数据。数据仅保存在用户当前浏览器中，不会自动上传服务器。

**更换电脑、清理浏览器数据或更换浏览器后，原数据不会自动保留。请定期导出备份文件。**

在设置页面可以：
- 📦 导出 JSON 备份
- 📥 从备份文件恢复数据

## 间隔复习算法

基于艾宾浩斯遗忘曲线，使用三个状态和两组间隔：

| 状态 | 说明 | 间隔 |
|---|---|---|
| learning (学习中) | 新词或常错词 | 答错: 1→2→4→7→15→30 天 |
| reviewing (复习中) | 正常复习节奏 | 答对: 7→14→30→60→120 天 |
| mastered (已掌握) | 完成所有阶段 | 固定 120 天 |

## 医疗免责声明

本工具仅用于辅助语言康复训练，不能替代专业诊断、治疗或言语治疗师的个性化指导。请在专业言语治疗师指导下使用。
