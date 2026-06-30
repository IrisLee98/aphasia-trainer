// ========== 物品分类 ==========
// Synced with data/items.ts (auto-generated from ABA card collection)
export type Category =
  | 'fruit'        // 水果
  | 'vegetable'    // 蔬菜
  | 'animal'       // 动物
  | 'transport'    // 交通工具
  | 'furniture'    // 家具
  | 'appliance'    // 家用电器
  | 'clothing'     // 衣物服饰
  | 'bodypart'     // 身体部位
  | 'nature'       // 自然+天气
  | 'food'         // 食物+饮品
  | 'toys'         // 玩具
  | 'household';   // 生活用品

export const CATEGORY_LABELS: Record<Category, string> = {
  fruit: '水果', vegetable: '蔬菜', animal: '动物', transport: '交通工具',
  furniture: '家具', appliance: '家用电器', clothing: '衣物服饰', bodypart: '身体部位',
  nature: '自然', food: '食物', toys: '玩具', household: '生活用品',
};

export const CATEGORY_ICONS: Record<Category, string> = {
  fruit: '🍎', vegetable: '🥬', animal: '🐕', transport: '🚗',
  furniture: '🪑', appliance: '🔌', clothing: '👔', bodypart: '🖐️',
  nature: '🌳', food: '🍜', toys: '🧸', household: '🏠',
};

// ========== 物品 ==========
export interface Item {
  id: string;
  name: string;
  description: string;
  category: Category;
  difficulty: 1 | 2 | 3;
  imageUrl?: string;
  imageFiles?: string[];  // Multiple real images: ["苹果1.jpg", "苹果2.jpg"]
  cues: {
    phonemic: string;   // 音素提示（首字）
    semantic: string;   // 语义提示
  };
}

// ========== 场景卡片（场景中的单个物品/活动） ==========
export interface SceneCard {
  id: string;
  label: string;         // 要命名的事物："苹果"、"跑步的人"
  emoji: string;         // 对应的 emoji
  isAction: boolean;     // 是动作描述还是物品
  itemHint?: string;     // 可选提示词
}

// ========== 场景 ==========
export interface Scene {
  id: string;
  name: string;           // 场景名称
  category: string;       // 场景类别
  description: string;    // 整体场景描述（用于场景描述训练）
  cards: SceneCard[];     // 场景中包含的独立卡片
}

// 保留 Hotspot 类型以向后兼容（SceneIdentify 重构后不再使用）
export interface Hotspot {
  id: string;
  itemId: string;
  label: string;
  bounds: { x: number; y: number; w: number; h: number };
  isAction?: boolean;
}

// ========== 对话 ==========
export interface DialogLine {
  speaker: 'A' | 'B';
  text: string;
  hint?: string;
  speakerNote?: string;
}

export interface DialogScenario {
  id: string;
  title: string;
  scene: string;         // 场景描述
  context: string;       // 情景说明
  lines: DialogLine[];
  targetRole: 'A' | 'B'; // 患者扮演的角色
}

// ========== 训练模式 ==========
export type TrainingMode =
  | 'picture-naming'
  | 'word-match'
  | 'category-sort'
  | 'scene'
  | 'dialog'
  | 'sentence-order'
  | 'sentence-expand'
  | 'math';

export const TRAINING_MODE_LABELS: Record<TrainingMode, string> = {
  'picture-naming': '图片命名',
  'word-match': '图文匹配',
  'category-sort': '分类排序',
  'scene': '场景训练',
  'dialog': '对话训练',
  'sentence-order': '语序排列',
  'sentence-expand': '句子扩展',
  'math': '数学计算',
};

// ========== 训练记录 ==========
export interface TrainingRecord {
  id?: number;
  itemId?: string;
  date: string;           // YYYY-MM-DD
  correct: boolean;
  responseTime: number;   // 毫秒
  cuesUsed: number;       // 提示使用次数
  mode: TrainingMode;
  // Optional fields for different modes
  sceneId?: string;
  cardId?: string;
  dialogId?: string;
  sentenceId?: string;
  problemId?: string;
  pickedCategory?: Category;
  keywordsMatched?: string[];
  textContent?: string;
  selfScore?: number;
  roundsCompleted?: number;
  attempts?: number;
  problemType?: string;
}

// ========== 复习调度 ==========
export type ReviewStatus = 'learning' | 'reviewing' | 'mastered';

export interface ReviewSchedule {
  itemId: string;
  contentType: 'item' | 'scene' | 'dialog' | 'sentence' | 'math';
  nextReviewDate: string;
  interval: number;
  consecutiveCorrect: number;
  consecutiveWrong: number;
  status: ReviewStatus;
  lastReviewDate?: string;
}

// ========== 训练会话 ==========
export interface TrainingSession {
  id?: number;
  date: string;
  mode: TrainingMode;
  totalItems: number;
  correctCount: number;
  avgResponseTime: number;
  avgCuesUsed: number;
  completedAt: string;   // ISO timestamp
}

// ========== 每日统计 ==========
export interface DailyStats {
  date: string;
  totalTrainings: number;
  totalCorrect: number;
  totalItems: number;
  accuracy: number;
  reviewsCompleted: number;
  reviewsTotal: number;
  modes: Record<TrainingMode, { total: number; correct: number }>;
}

// ========== 用户设置 ==========
export interface UserSettings {
  key?: string;              // Dexie primary key
  // User profile
  nickname: string;
  ageGroup: 'child' | 'adult' | 'elderly';
  difficultyLevel: 'easy' | 'medium' | 'hard' | 'all';
  trainingGoals: string[];
  dailyTarget: number;
  showPinyin: boolean;
  // Training preferences
  ttsEnabled: boolean;
  ttsRate: number;          // 0.5 - 2.0
  autoAdvance: boolean;     // 答对自动下一题
  maxCuesPerItem: number;   // 每题最多提示次数
  itemsPerSession: number;  // 每次训练题目数
  difficulty: 1 | 2 | 3 | 0; // 0 = 全部 (legacy, kept for compatibility)
}
