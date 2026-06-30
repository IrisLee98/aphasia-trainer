// ========== 语序排列训练数据 ==========
export interface SentenceOrderItem {
  id: string;
  correct: string;        // 正确句子
  scrambled: string[];    // 打乱的词语
  hint?: string;          // 提示
  difficulty: 1 | 2 | 3;
}

export const sentenceOrders: SentenceOrderItem[] = [
  // === 简单 SVO（主谓宾）难度1 ===
  { id: 'so1', correct: '我吃苹果', scrambled: ['苹果', '吃', '我'], difficulty: 1, hint: '谁 + 做什么 + 什么' },
  { id: 'so2', correct: '妈妈做饭', scrambled: ['做饭', '妈妈'], difficulty: 1, hint: '谁 + 做什么' },
  { id: 'so3', correct: '爸爸看报纸', scrambled: ['报纸', '爸爸', '看'], difficulty: 1, hint: '谁 + 做什么 + 什么' },
  { id: 'so4', correct: '弟弟玩积木', scrambled: ['积木', '弟弟', '玩'], difficulty: 1, hint: '谁 + 做什么 + 什么' },
  { id: 'so5', correct: '我喜欢小狗', scrambled: ['小狗', '我', '喜欢'], difficulty: 1, hint: '谁 + 做什么 + 什么' },

  // === 更多简单 SVO 难度1 ===
  { id: 'so25', correct: '爷爷看电视', scrambled: ['看电视', '爷爷'], difficulty: 1, hint: '谁 + 做什么' },
  { id: 'so26', correct: '姐姐画画', scrambled: ['画画', '姐姐'], difficulty: 1, hint: '谁 + 做什么' },
  { id: 'so27', correct: '老师讲故事', scrambled: ['讲故事', '老师'], difficulty: 1, hint: '谁 + 做什么 + 什么' },
  { id: 'so28', correct: '奶奶买菜', scrambled: ['买菜', '奶奶'], difficulty: 1, hint: '谁 + 做什么' },
  { id: 'so29', correct: '妹妹唱歌', scrambled: ['唱歌', '妹妹'], difficulty: 1, hint: '谁 + 做什么' },
  { id: 'so30', correct: '小明踢足球', scrambled: ['踢足球', '小明'], difficulty: 1, hint: '谁 + 做什么 + 什么' },

  // === 带时间表达的句子 难度1-2 ===
  { id: 'so31', correct: '我今天去公园', scrambled: ['去公园', '我', '今天'], difficulty: 1, hint: '谁 + 什么时候 + 做什么' },
  { id: 'so32', correct: '明天是星期六', scrambled: ['星期六', '是', '明天'], difficulty: 1, hint: '什么时候 + 是什么' },
  { id: 'so33', correct: '昨天我去了超市', scrambled: ['超市', '昨天', '去了', '我'], difficulty: 2, hint: '什么时候 + 谁 + 做什么' },
  { id: 'so34', correct: '早上我喝了一杯牛奶', scrambled: ['一杯牛奶', '我', '喝了', '早上'], difficulty: 2, hint: '什么时候 + 谁 + 做了什么' },
  { id: 'so35', correct: '下午我们要开会', scrambled: ['我们', '开会', '要', '下午'], difficulty: 1, hint: '什么时候 + 谁 + 做什么' },
  { id: 'so36', correct: '晚上妈妈做了红烧鱼', scrambled: ['红烧鱼', '晚上', '妈妈', '做了'], difficulty: 2, hint: '什么时候 + 谁 + 做了什么' },

  // === 带地点表达的句子 难度1-2 ===
  { id: 'so37', correct: '我们在公园里散步', scrambled: ['散步', '公园里', '我们', '在'], difficulty: 1, hint: '谁 + 在哪里 + 做什么' },
  { id: 'so38', correct: '爸爸在书房里看书', scrambled: ['看书', '爸爸', '书房里', '在'], difficulty: 1, hint: '谁 + 在哪里 + 做什么' },
  { id: 'so39', correct: '小朋友在学校上课', scrambled: ['上课', '学校', '小朋友', '在'], difficulty: 1, hint: '谁 + 在哪里 + 做什么' },
  { id: 'so40', correct: '妈妈在阳台上晾衣服', scrambled: ['晾衣服', '妈妈', '阳台上', '在'], difficulty: 2, hint: '谁 + 在哪里 + 做什么' },
  { id: 'so41', correct: '爷爷在小院里种菜', scrambled: ['种菜', '小院里', '爷爷', '在'], difficulty: 2, hint: '谁 + 在哪里 + 做什么' },

  // === 带修饰的句子 难度2 ===
  { id: 'so6', correct: '红红的苹果很好吃', scrambled: ['很好吃的', '苹果', '红红的'], difficulty: 2 },
  { id: 'so7', correct: '妈妈在厨房里做饭', scrambled: ['做饭', '厨房里', '妈妈', '在'], difficulty: 2, hint: '谁 + 在哪里 + 做什么' },
  { id: 'so8', correct: '公园里的花开得很漂亮', scrambled: ['开得很漂亮', '花', '公园里的'], difficulty: 2 },
  { id: 'so9', correct: '小朋友们在操场上跑步', scrambled: ['跑步', '小朋友们', '操场上', '在'], difficulty: 2, hint: '谁 + 在哪里 + 做什么' },
  { id: 'so10', correct: '她买了一件蓝色的裙子', scrambled: ['裙子', '蓝色的', '她', '买了', '一件'], difficulty: 2, hint: '谁 + 做了什么 + 什么' },
  { id: 'so11', correct: '我每天早上喝牛奶', scrambled: ['喝牛奶', '早上', '每天', '我'], difficulty: 2, hint: '谁 + 什么时候 + 做什么' },
  { id: 'so12', correct: '桌子上放着一杯水', scrambled: ['一杯水', '桌子上', '放着'], difficulty: 2, hint: '哪里 + 有 + 什么' },

  // === 更多带修饰的句子 难度2 ===
  { id: 'so42', correct: '白色的猫咪在沙发上睡觉', scrambled: ['猫咪', '沙发上', '睡觉', '白色的', '在'], difficulty: 2, hint: '什么样 + 谁 + 在哪里 + 做什么' },
  { id: 'so43', correct: '她慢慢地走进了教室', scrambled: ['走进了', '慢慢地', '她', '教室'], difficulty: 2, hint: '带"地"字的句子' },
  { id: 'so44', correct: '同学们认真地写作业', scrambled: ['写作业', '同学们', '认真地'], difficulty: 2, hint: '谁 + 怎样地 + 做什么' },
  { id: 'so45', correct: '小明高兴地跳了起来', scrambled: ['跳了起来', '高兴地', '小明'], difficulty: 2, hint: '谁 + 怎样地 + 做什么' },
  { id: 'so46', correct: '奶奶慢慢地走过马路', scrambled: ['走过', '奶奶', '慢慢地', '马路'], difficulty: 2, hint: '谁 + 怎样地 + 做什么' },
  { id: 'so47', correct: '小妹妹开心地笑了', scrambled: ['笑了', '小妹妹', '开心地'], difficulty: 2, hint: '谁 + 怎样地 + 做什么' },

  // === 把字句 难度2-3 ===
  { id: 'so48', correct: '请把门关上', scrambled: ['门', '关上', '把', '请'], difficulty: 2, hint: '把字句' },
  { id: 'so49', correct: '我把作业写完了', scrambled: ['写完了', '作业', '把', '我'], difficulty: 2, hint: '把字句' },
  { id: 'so50', correct: '妈妈把饭菜端上了桌', scrambled: ['端上了桌', '妈妈', '饭菜', '把'], difficulty: 2, hint: '把字句' },
  { id: 'so51', correct: '他把那本书还给我了', scrambled: ['那本书', '给我了', '把', '还', '他'], difficulty: 3, hint: '把字句' },

  // === 被字句 难度2-3 ===
  { id: 'so52', correct: '杯子被小猫打翻了', scrambled: ['小猫', '打翻了', '杯子', '被'], difficulty: 2, hint: '被字句' },
  { id: 'so53', correct: '衣服被雨淋湿了', scrambled: ['淋湿了', '衣服', '被', '雨'], difficulty: 2, hint: '被字句' },
  { id: 'so54', correct: '那个苹果被他吃掉了', scrambled: ['苹果', '吃掉了', '那个', '被', '他'], difficulty: 3, hint: '被字句' },

  // === 比较句 难度2-3 ===
  { id: 'so55', correct: '我比弟弟高', scrambled: ['弟弟', '比', '高', '我'], difficulty: 2, hint: '比较句：谁比谁怎样' },
  { id: 'so56', correct: '今天比昨天热', scrambled: ['昨天', '比', '热', '今天'], difficulty: 2, hint: '比较句：什么比什么怎样' },
  { id: 'so57', correct: '苹果比橘子更甜', scrambled: ['橘子', '更甜', '苹果', '比'], difficulty: 2, hint: '比较句：A比B更...' },
  { id: 'so58', correct: '坐高铁比坐飞机更方便', scrambled: ['坐飞机', '更方便', '坐高铁', '比'], difficulty: 3, hint: '比较句：A比B更...' },
  { id: 'so59', correct: '弟弟跑得比我快多了', scrambled: ['快多了', '比我', '跑得', '弟弟'], difficulty: 3, hint: '比较句：A比B...多了' },

  // === 连动句 难度2-3 ===
  { id: 'so60', correct: '我去超市买东西', scrambled: ['去超市', '我', '买东西'], difficulty: 1, hint: '谁 + 去哪里 + 做什么' },
  { id: 'so61', correct: '妈妈去菜市场买菜', scrambled: ['去菜市场', '妈妈', '买菜'], difficulty: 2, hint: '谁 + 去哪里 + 做什么' },
  { id: 'so62', correct: '爸爸开车送我去学校', scrambled: ['开车', '学校', '送我去', '爸爸'], difficulty: 2, hint: '谁 + 怎样 + 做什么' },

  // === 疑问句 难度1-2 ===
  { id: 'so19', correct: '你今天吃饭了吗', scrambled: ['吃饭了', '你', '吗', '今天'], difficulty: 1, hint: '疑问句' },
  { id: 'so20', correct: '请问超市怎么走', scrambled: ['超市', '走', '怎么', '请问'], difficulty: 2, hint: '问路' },
  { id: 'so21', correct: '这本书多少钱', scrambled: ['多少钱', '书', '这', '本'], difficulty: 2 },
  { id: 'so22', correct: '你想去哪里玩', scrambled: ['玩', '想', '你', '去', '哪里'], difficulty: 1 },
  { id: 'so63', correct: '这道题怎么做呢', scrambled: ['做呢', '怎么', '这道题'], difficulty: 2, hint: '疑问句带"呢"' },
  { id: 'so64', correct: '我们一起去吧', scrambled: ['一起', '去吧', '我们'], difficulty: 1, hint: '提议句带"吧"' },
  { id: 'so65', correct: '他什么时候回来呢', scrambled: ['回来呢', '他', '什么时候'], difficulty: 2, hint: '疑问句带"呢"' },
  { id: 'so66', correct: '你能帮我一下吗', scrambled: ['一下吗', '我', '帮', '你', '能'], difficulty: 2, hint: '请求句带"吗"' },

  // === 否定句 难度2 ===
  { id: 'so23', correct: '我不喜欢吃辣椒', scrambled: ['吃', '不', '辣椒', '我', '喜欢'], difficulty: 2 },
  { id: 'so24', correct: '他没有来过这里', scrambled: ['来过', '没有', '他', '这里'], difficulty: 2 },
  { id: 'so67', correct: '我今天不想出门', scrambled: ['出门', '不', '想', '今天', '我'], difficulty: 2, hint: '否定句' },
  { id: 'so68', correct: '她还没有吃饭', scrambled: ['吃饭', '没有', '她', '还'], difficulty: 2, hint: '否定句' },

  // === 复杂句 难度3 ===
  { id: 'so13', correct: '因为下雨了所以我没有出门', scrambled: ['下雨了', '所以', '没有出门', '因为', '我'], difficulty: 3, hint: '因为...所以...' },
  { id: 'so14', correct: '虽然很累但是他还是很开心', scrambled: ['很开心', '很累', '他', '但是', '虽然', '还是'], difficulty: 3, hint: '虽然...但是...' },
  { id: 'so15', correct: '医生告诉我要多喝水多休息', scrambled: ['多喝水', '告诉', '要', '医生', '我', '多休息'], difficulty: 3 },
  { id: 'so16', correct: '我把衣服放进衣柜里了', scrambled: ['衣服', '放进', '我', '衣柜里', '把', '了'], difficulty: 3, hint: '把字句' },
  { id: 'so17', correct: '窗户被风吹开了', scrambled: ['窗户', '吹开了', '风', '被'], difficulty: 3, hint: '被字句' },
  { id: 'so18', correct: '如果明天天气好我们就去公园', scrambled: ['天气好', '就', '明天', '去公园', '如果', '我们'], difficulty: 3, hint: '如果...就...' },

  // === 更多复杂句 难度3 ===
  { id: 'so69', correct: '我们先去银行然后再去超市', scrambled: ['然后', '银行', '先去', '我们', '再去', '超市'], difficulty: 3, hint: '先...然后...' },
  { id: 'so70', correct: '他不仅会唱歌还会跳舞', scrambled: ['还会跳舞', '不仅', '唱歌', '会', '他'], difficulty: 3, hint: '不仅...还...' },
  { id: 'so71', correct: '吃完饭以后我们去看电影', scrambled: ['以后', '去', '吃饭', '看电影', '我们', '完'], difficulty: 3, hint: '...以后...' },
  { id: 'so72', correct: '妈妈一边听音乐一边做饭', scrambled: ['听音乐', '做饭', '一边', '妈妈', '一边'], difficulty: 3, hint: '一边...一边...' },
  { id: 'so73', correct: '只要认真练习就一定能学会', scrambled: ['一定能学会', '认真练习', '就', '只要'], difficulty: 3, hint: '只要...就...' },
  { id: 'so74', correct: '即使下雨我们也要去', scrambled: ['去', '也', '下雨', '即使', '要', '我们'], difficulty: 3, hint: '即使...也...' },
  { id: 'so75', correct: '他一进门就开始打电话', scrambled: ['打电话', '一进门', '开始', '就', '他'], difficulty: 3, hint: '一...就...' },
];

// ========== 句子扩展训练数据 ==========
export interface SentenceExpandItem {
  id: string;
  base: string;            // 简单句子
  expanded: string;        // 扩展后的复杂句
  hint?: string;           // 扩展提示
  keywords: string[];      // 用户回答应包含的关键词
  difficulty: 1 | 2 | 3;
}

export const sentenceExpands: SentenceExpandItem[] = [
  // === 难度1：日常简单句扩展 ===
  {
    id: 'se1', base: '我吃苹果。',
    expanded: '我今天早上吃了一个又大又红的苹果。',
    keywords: ['苹果', '吃'],
    hint: '什么时候吃的？苹果是什么样的？',
    difficulty: 1,
  },
  {
    id: 'se2', base: '妈妈做饭。',
    expanded: '妈妈正在厨房里做一顿香喷喷的晚饭。',
    keywords: ['妈妈', '做饭'],
    hint: '在哪里做饭？做什么样的饭？',
    difficulty: 1,
  },
  {
    id: 'se4', base: '小朋友在玩。',
    expanded: '几个小朋友正在小区的游乐场里开心地玩滑梯和秋千。',
    keywords: ['小朋友', '玩'],
    hint: '在哪里玩？玩什么？心情怎么样？',
    difficulty: 1,
  },
  {
    id: 'se9', base: '小狗在跑。',
    expanded: '一只棕色的卷毛小狗正在绿绿的草地上快乐地追着蝴蝶跑。',
    keywords: ['小狗', '跑'],
    hint: '小狗长什么样？在哪里跑？在追什么？',
    difficulty: 1,
  },

  // === 更多难度1：日常活动 ===
  {
    id: 'se16', base: '我喝水。',
    expanded: '我跑完步后很渴喝了一大杯凉凉的白开水。',
    keywords: ['喝水'],
    hint: '什么时候喝的？喝了多少？水是什么样的？',
    difficulty: 1,
  },
  {
    id: 'se17', base: '爸爸看手机。',
    expanded: '爸爸下班后坐在沙发上认真地看手机上的新闻。',
    keywords: ['爸爸', '手机'],
    hint: '什么时候看的？在哪里看的？看什么内容？',
    difficulty: 1,
  },
  {
    id: 'se18', base: '弟弟睡觉。',
    expanded: '弟弟洗完澡后很快就躺在床上安静地睡着了。',
    keywords: ['弟弟', '睡觉'],
    hint: '睡觉前做了什么？怎么睡的？',
    difficulty: 1,
  },
  {
    id: 'se19', base: '姐姐跳舞。',
    expanded: '姐姐穿着漂亮的裙子在舞台上优美地跳舞。',
    keywords: ['姐姐', '跳舞'],
    hint: '穿了什么？在哪里跳？跳得怎么样？',
    difficulty: 1,
  },
  {
    id: 'se20', base: '我吃面条。',
    expanded: '我中午在学校食堂吃了一碗热腾腾的牛肉面条。',
    keywords: ['面条', '吃'],
    hint: '什么时候吃的？在哪里吃的？什么面条？',
    difficulty: 1,
  },
  {
    id: 'se21', base: '爷爷看书。',
    expanded: '爷爷戴着老花眼镜在阳台上认真地看一本很厚的历史书。',
    keywords: ['爷爷', '看书'],
    hint: '怎么看的？在哪里看？看什么书？',
    difficulty: 1,
  },

  // === 难度2：带修饰和场景的扩展 ===
  {
    id: 'se3', base: '公园里有花。',
    expanded: '春天的公园里开满了五颜六色的鲜花，非常漂亮。',
    keywords: ['公园', '花'],
    hint: '什么季节？花是什么样子的？',
    difficulty: 2,
  },
  {
    id: 'se5', base: '我看到一只猫。',
    expanded: '我在回家的路上看到一只白色的小猫正躺在墙根下晒太阳。',
    keywords: ['猫', '看到'],
    hint: '在哪里看到的？猫是什么样子的？猫在做什么？',
    difficulty: 2,
  },
  {
    id: 'se6', base: '外面下雨了。',
    expanded: '今天下午外面突然下起了瓢泼大雨，路上的行人都赶紧找地方躲雨。',
    keywords: ['下雨'],
    hint: '什么时候下的？雨大不大？人们怎么样了？',
    difficulty: 2,
  },
  {
    id: 'se7', base: '他去上班了。',
    expanded: '他每天早上七点坐地铁去市中心的大楼里上班。',
    keywords: ['上班'],
    hint: '什么时候去？怎么去的？去哪里上班？',
    difficulty: 2,
  },
  {
    id: 'se8', base: '桌子上有杯子。',
    expanded: '客厅的木头桌子上放着一个装满热茶的白色陶瓷杯子。',
    keywords: ['桌子', '杯子'],
    hint: '什么桌子？杯子是什么样的？里面有什么？',
    difficulty: 2,
  },
  {
    id: 'se12', base: '我喝水。',
    expanded: '我打完篮球后又热又渴一口气喝了满满一大杯冰凉的柠檬水。',
    keywords: ['喝水'],
    hint: '为什么喝水？喝了什么水？喝了多少？',
    difficulty: 2,
  },
  {
    id: 'se14', base: '她笑了。',
    expanded: '她听到这个好消息后眼睛弯成了月牙脸上露出了无比灿烂的笑容。',
    keywords: ['笑'],
    hint: '为什么笑？笑成什么样了？',
    difficulty: 2,
  },
  {
    id: 'se15', base: '公交车来了。',
    expanded: '等了快半小时后那辆蓝色的公交车终于从街角不紧不慢地开过来了。',
    keywords: ['公交车', '来'],
    hint: '等了多久？公交车什么样？怎么来的？',
    difficulty: 2,
  },

  // === 更多难度2：描述人物和地点 ===
  {
    id: 'se22', base: '老师讲课。',
    expanded: '年轻的语文老师站在讲台上用温柔的声音生动地讲故事。',
    keywords: ['老师', '讲课'],
    hint: '什么老师？在哪里讲？怎么讲的？',
    difficulty: 2,
  },
  {
    id: 'se23', base: '城市很热闹。',
    expanded: '夜晚的城市灯火通明街道上人来人往非常热闹。',
    keywords: ['城市', '热闹'],
    hint: '什么时候？什么样的景象？',
    difficulty: 2,
  },
  {
    id: 'se24', base: '小鸟在飞。',
    expanded: '几只灰色的小鸟在蓝蓝的天空中自由自在地飞来飞去。',
    keywords: ['小鸟', '飞'],
    hint: '什么鸟？在哪里飞？怎么飞的？',
    difficulty: 2,
  },
  {
    id: 'se25', base: '我洗衣服。',
    expanded: '我把脏衣服放进洗衣机里倒了洗衣液然后按下开关开始洗衣服。',
    keywords: ['洗衣服'],
    hint: '用了什么？怎么洗的？步骤是什么？',
    difficulty: 2,
  },
  {
    id: 'se26', base: '外面下雪了。',
    expanded: '昨天夜里外面悄悄地下了一场厚厚的白雪整个世界都变成了白色。',
    keywords: ['下雪'],
    hint: '什么时候下的？雪大不大？世界变成什么样了？',
    difficulty: 2,
  },

  // === 更多难度2：情绪表达 ===
  {
    id: 'se27', base: '他很高兴。',
    expanded: '他收到生日礼物后高兴得手舞足蹈脸上笑开了花。',
    keywords: ['高兴'],
    hint: '为什么高兴？高兴成什么样了？',
    difficulty: 2,
  },
  {
    id: 'se28', base: '我着急了。',
    expanded: '眼看公交车就要开走了我急得满头大汗拼命挥手喊司机等一等。',
    keywords: ['着急'],
    hint: '为什么着急？急成什么样了？做了什么？',
    difficulty: 2,
  },
  {
    id: 'se29', base: '妹妹哭了。',
    expanded: '妹妹不小心摔了一跤膝盖蹭破了皮疼得哇哇大哭起来。',
    keywords: ['妹妹', '哭'],
    hint: '为什么哭？哭得怎么样？',
    difficulty: 2,
  },

  // === 更多难度2：食物 ===
  {
    id: 'se30', base: '饺子好吃。',
    expanded: '奶奶亲手包的猪肉白菜馅饺子蘸上香醋和辣椒油简直太好吃了。',
    keywords: ['饺子', '好吃'],
    hint: '谁包的？什么馅的？怎么吃的？',
    difficulty: 2,
  },
  {
    id: 'se31', base: '汤很热。',
    expanded: '妈妈熬的鸡汤又浓又香盛在碗里还冒着热气要慢慢吹凉了才能喝。',
    keywords: ['汤', '热'],
    hint: '谁做的？什么汤？喝的时候要注意什么？',
    difficulty: 2,
  },
  {
    id: 'se32', base: '西瓜很甜。',
    expanded: '夏天从冰箱里拿出来的冰镇西瓜又甜又多汁吃上一口透心凉。',
    keywords: ['西瓜', '甜'],
    hint: '什么时候吃？怎么吃的？口感怎么样？',
    difficulty: 2,
  },

  // === 难度3：复杂场景扩展 ===
  {
    id: 'se10', base: '老人过马路。',
    expanded: '一位头发花白的老爷爷拄着拐杖在交通协管员的帮助下慢慢地过马路。',
    keywords: ['老人', '马路'],
    hint: '老人什么样？怎么过的马路？谁帮忙了？',
    difficulty: 3,
  },
  {
    id: 'se11', base: '花开了。',
    expanded: '阳台上那盆蝴蝶兰经过一个冬天的等待终于在温暖的春风中绽放了。',
    keywords: ['花', '开'],
    hint: '什么花？在哪里？什么时候开的？',
    difficulty: 3,
  },
  {
    id: 'se13', base: '天黑了。',
    expanded: '太阳落山后天渐渐地黑了下来马路两旁的路灯一盏接一盏地亮了起来。',
    keywords: ['天黑'],
    hint: '之后发生了什么变化？',
    difficulty: 3,
  },

  // === 更多难度3：复杂叙述 ===
  {
    id: 'se33', base: '我去买菜。',
    expanded: '我拉着小推车去附近的菜市场先买了青菜和豆腐又在肉摊前排队买了半斤猪肉。',
    keywords: ['买菜'],
    hint: '怎么去的？去了哪里？买了什么？做了什么？',
    difficulty: 3,
  },
  {
    id: 'se34', base: '他去旅行了。',
    expanded: '他背着大大的旅行包坐了一整天的火车终于到达了向往已久的海边城市三亚。',
    keywords: ['旅行'],
    hint: '带了什么？怎么去的？去了哪里？感觉怎么样？',
    difficulty: 3,
  },
  {
    id: 'se35', base: '过年了。',
    expanded: '除夕那天全家人围坐在一起吃年夜饭看春晚窗外不时传来鞭炮声和烟花的光亮。',
    keywords: ['过年'],
    hint: '什么时候？和谁在一起？做了什么？窗外有什么？',
    difficulty: 3,
  },
  {
    id: 'se36', base: '我生病了。',
    expanded: '我感冒发烧浑身没力气妈妈急得不行赶紧带我去了医院医生给我开了三天药。',
    keywords: ['生病'],
    hint: '哪里不舒服？谁做了什么？结果怎么样？',
    difficulty: 3,
  },
  {
    id: 'se37', base: '搬新家了。',
    expanded: '我们全家忙了整整一个星期才把所有的家具和箱子从旧房子搬到了亮堂的新家。',
    keywords: ['搬家'],
    hint: '忙了多久？搬了什么？从哪里搬到哪里？',
    difficulty: 3,
  },
  {
    id: 'se38', base: '放学回家了。',
    expanded: '下午四点半放学的铃声响起我和同学们排着队走到校门口妈妈已经在那里等我了。',
    keywords: ['放学', '回家'],
    hint: '什么时间？和谁一起？谁在校门口等？',
    difficulty: 3,
  },
  {
    id: 'se39', base: '菜做好了。',
    expanded: '这盘红烧排骨在锅里小火炖了整整一个小时打开锅盖的一瞬间香气四溢馋得大家直流口水。',
    keywords: ['菜', '做'],
    hint: '什么菜？怎么做的？味道怎么样？',
    difficulty: 3,
  },
  {
    id: 'se40', base: '春天来了。',
    expanded: '温暖的春风吹绿了柳条吹开了桃花燕子也飞回来了田野里一片生机勃勃的景象。',
    keywords: ['春天', '来'],
    hint: '春天带来了什么变化？能看到什么？',
    difficulty: 3,
  },
  {
    id: 'se41', base: '停电了。',
    expanded: '昨天傍晚突然打雷闪电紧跟着就停电了屋子里一片漆黑奶奶赶紧点上了蜡烛。',
    keywords: ['停电'],
    hint: '什么时候？为什么停电？之后发生了什么？',
    difficulty: 3,
  },
  {
    id: 'se42', base: '我收到礼物了。',
    expanded: '生日那天好朋友送来一个包装精美的盒子我迫不及待地拆开发现里面是一条温暖的围巾。',
    keywords: ['礼物', '收到'],
    hint: '什么时候收到的？谁送的？里面是什么？',
    difficulty: 3,
  },
];

// ========== 朗读段落 ==========
export interface ReadingPassage {
  id: string;
  title: string;
  author?: string;
  text: string;
  difficulty: 1 | 2 | 3;
}

export const readingPassages: ReadingPassage[] = [
  {
    id: 'rp1', title: '荷塘月色（节选）', author: '朱自清',
    text: '荷塘的四面，远远近近，高高低低都是树，而杨柳最多。这些树将一片荷塘重重围住；只在小路一旁，漏着几段空隙，像是特为月光留下的。树色一例是阴阴的，乍看像一团烟雾；但杨柳的丰姿，便在烟雾里也辨得出。树梢上隐隐约约的是一带远山，只有些大意罢了。',
    difficulty: 2,
  },
  {
    id: 'rp2', title: '从百草园到三味书屋（节选）', author: '鲁迅',
    text: '不必说碧绿的菜畦，光滑的石井栏，高大的皂荚树，紫红的桑葚；也不必说鸣蝉在树叶里长吟，肥胖的黄蜂伏在菜花上，轻捷的叫天子忽然从草间直蹿向云霄里去了。单是周围的短短的泥墙根一带，就有无限趣味。油蛉在这里低唱，蟋蟀们在这里弹琴。翻开断砖来，有时会遇见蜈蚣；还有斑蝥，倘若用手指按住它的脊梁，便会"啪"的一声，从后窍喷出一阵烟雾。',
    difficulty: 2,
  },
  {
    id: 'rp3', title: '呼兰河传（节选）', author: '萧红',
    text: '据说这花园，从前是一个果园。祖母喜欢养羊，羊把果树给啃了，果树渐渐地都死了。到我有记忆的时候，园子里还有一棵樱桃树、一棵李子树，因为樱桃和李子都不大结果子，所以觉得它们并不存在。小的时候，只觉得园子里边就有一棵大榆树。这榆树在园子的西北角上，来了风，榆树先呼叫，来了雨，榆树先冒烟。太阳一出来，榆树的叶子就发光了，它们闪烁得和沙滩上的蚌壳一样。',
    difficulty: 2,
  },
  {
    id: 'rp4', title: '昆明的雨（节选）', author: '汪曾祺',
    text: '昆明菌子极多。雨季逛菜市场，随时可以看到各种菌子。最多，也最便宜的是牛肝菌。牛肝菌下来的时候，家家饭馆卖炒牛肝菌，连西南联大食堂的桌子上都可以有一碗。牛肝菌色如牛肝，滑，嫩，鲜，香，很好吃。炒牛肝菌须多放蒜，否则容易使人晕倒。青头菌比牛肝菌略贵。这种菌子炒熟了也还是浅绿色的，格调比牛肝菌高。',
    difficulty: 2,
  },
  {
    id: 'rp5', title: '背影（节选）', author: '朱自清',
    text: '我看见他戴着黑布小帽，穿着黑布大马褂，深青布棉袍，蹒跚地走到铁道边，慢慢探身下去，尚不大难。可是他穿过铁道，要爬上那边月台，就不容易了。他用两手攀着上面，两脚再向上缩；他肥胖的身子向左微倾，显出努力的样子。这时我看见他的背影，我的泪很快地流下来了。我赶紧拭干了泪，怕他看见，也怕别人看见。',
    difficulty: 3,
  },
];

// ========== 诗词抄写 ==========
export interface Poem {
  id: string;
  title: string;
  author: string;
  lines: string[];
  difficulty: 1 | 2 | 3;
}

export const poems: Poem[] = [
  {
    id: 'po1', title: '山村咏怀', author: '邵雍',
    lines: ['一去二三里，', '烟村四五家。', '亭台六七座，', '八九十枝花。'],
    difficulty: 1,
  },
  {
    id: 'po2', title: '江南', author: '汉乐府',
    lines: ['江南可采莲，', '莲叶何田田，', '鱼戏莲叶间。'],
    difficulty: 1,
  },
  {
    id: 'po3', title: '元日', author: '王安石',
    lines: ['爆竹声中一岁除，', '春风送暖入屠苏。', '千门万户曈曈日，', '总把新桃换旧符。'],
    difficulty: 1,
  },
  {
    id: 'po4', title: '春夜喜雨', author: '杜甫',
    lines: ['好雨知时节，', '当春乃发生。', '随风潜入夜，', '润物细无声。'],
    difficulty: 1,
  },
  {
    id: 'po5', title: '绝句', author: '杜甫',
    lines: ['迟日江山丽，', '春风花草香。', '泥融飞燕子，', '沙暖睡鸳鸯。'],
    difficulty: 1,
  },
  {
    id: 'po6', title: '相思', author: '王维',
    lines: ['红豆生南国，', '春来发几枝。', '愿君多采撷，', '此物最相思。'],
    difficulty: 1,
  },
  {
    id: 'po7', title: '赋得古原草送别', author: '白居易',
    lines: ['离离原上草，', '一岁一枯荣。', '野火烧不尽，', '春风吹又生。'],
    difficulty: 2,
  },
  {
    id: 'po8', title: '观刈麦（节选）', author: '白居易',
    lines: ['田家少闲月，', '五月人倍忙。', '夜来南风起，', '小麦覆陇黄。', '妇姑荷箪食，', '童稚携壶浆。'],
    difficulty: 2,
  },
];

// ========== 工具函数 ==========
export function getSentenceOrdersByDifficulty(level: number): SentenceOrderItem[] {
  return sentenceOrders.filter(s => s.difficulty === level);
}

export function getSentenceExpandsByDifficulty(level: number): SentenceExpandItem[] {
  return sentenceExpands.filter(s => s.difficulty === level);
}
