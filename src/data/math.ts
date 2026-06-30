// ========== 数学计算训练数据 ==========

export interface ArithmeticProblem {
  id: string;
  question: string;      // "3 + 5 = ?"
  answer: number;
  difficulty: 1 | 2 | 3;
  type: 'add' | 'subtract' | 'multiply' | 'divide' | 'mixed';
}

export interface WordProblem {
  id: string;
  question: string;      // Full word problem text
  answer: number;
  unit?: string;         // "个", "元", "只" etc
  hint?: string;
  difficulty: 1 | 2 | 3;
}

// ========== 算式题库 (120题) ==========
export const arithmeticProblems: ArithmeticProblem[] = [
  // === 加法 难度1 ===
  { id: 'a1', question: '2 + 3 = ?', answer: 5, difficulty: 1, type: 'add' },
  { id: 'a2', question: '1 + 4 = ?', answer: 5, difficulty: 1, type: 'add' },
  { id: 'a3', question: '3 + 3 = ?', answer: 6, difficulty: 1, type: 'add' },
  { id: 'a4', question: '5 + 2 = ?', answer: 7, difficulty: 1, type: 'add' },
  { id: 'a5', question: '4 + 4 = ?', answer: 8, difficulty: 1, type: 'add' },
  { id: 'a6', question: '6 + 1 = ?', answer: 7, difficulty: 1, type: 'add' },
  { id: 'a7', question: '2 + 6 = ?', answer: 8, difficulty: 1, type: 'add' },
  { id: 'a8', question: '3 + 5 = ?', answer: 8, difficulty: 1, type: 'add' },
  { id: 'a9', question: '7 + 2 = ?', answer: 9, difficulty: 1, type: 'add' },
  { id: 'a10', question: '1 + 8 = ?', answer: 9, difficulty: 1, type: 'add' },

  // === 减法 难度1 ===
  { id: 's1', question: '5 - 2 = ?', answer: 3, difficulty: 1, type: 'subtract' },
  { id: 's2', question: '8 - 3 = ?', answer: 5, difficulty: 1, type: 'subtract' },
  { id: 's3', question: '6 - 1 = ?', answer: 5, difficulty: 1, type: 'subtract' },
  { id: 's4', question: '9 - 4 = ?', answer: 5, difficulty: 1, type: 'subtract' },
  { id: 's5', question: '7 - 3 = ?', answer: 4, difficulty: 1, type: 'subtract' },
  { id: 's6', question: '10 - 6 = ?', answer: 4, difficulty: 1, type: 'subtract' },
  { id: 's7', question: '8 - 5 = ?', answer: 3, difficulty: 1, type: 'subtract' },
  { id: 's8', question: '4 - 1 = ?', answer: 3, difficulty: 1, type: 'subtract' },
  { id: 's9', question: '9 - 7 = ?', answer: 2, difficulty: 1, type: 'subtract' },
  { id: 's10', question: '6 - 4 = ?', answer: 2, difficulty: 1, type: 'subtract' },

  // === 加法 难度2 ===
  { id: 'a11', question: '13 + 5 = ?', answer: 18, difficulty: 2, type: 'add' },
  { id: 'a12', question: '8 + 7 = ?', answer: 15, difficulty: 2, type: 'add' },
  { id: 'a13', question: '9 + 6 = ?', answer: 15, difficulty: 2, type: 'add' },
  { id: 'a14', question: '15 + 8 = ?', answer: 23, difficulty: 2, type: 'add' },
  { id: 'a15', question: '7 + 9 = ?', answer: 16, difficulty: 2, type: 'add' },
  { id: 'a16', question: '12 + 9 = ?', answer: 21, difficulty: 2, type: 'add' },
  { id: 'a17', question: '16 + 7 = ?', answer: 23, difficulty: 2, type: 'add' },
  { id: 'a18', question: '11 + 8 = ?', answer: 19, difficulty: 2, type: 'add' },
  { id: 'a19', question: '14 + 6 = ?', answer: 20, difficulty: 2, type: 'add' },
  { id: 'a20', question: '18 + 5 = ?', answer: 23, difficulty: 2, type: 'add' },
  { id: 'a21', question: '25 + 13 = ?', answer: 38, difficulty: 2, type: 'add' },
  { id: 'a22', question: '17 + 16 = ?', answer: 33, difficulty: 2, type: 'add' },
  { id: 'a23', question: '23 + 9 = ?', answer: 32, difficulty: 2, type: 'add' },
  { id: 'a24', question: '19 + 14 = ?', answer: 33, difficulty: 2, type: 'add' },
  { id: 'a25', question: '28 + 7 = ?', answer: 35, difficulty: 2, type: 'add' },

  // === 减法 难度2 ===
  { id: 's11', question: '15 - 7 = ?', answer: 8, difficulty: 2, type: 'subtract' },
  { id: 's12', question: '20 - 8 = ?', answer: 12, difficulty: 2, type: 'subtract' },
  { id: 's13', question: '13 - 6 = ?', answer: 7, difficulty: 2, type: 'subtract' },
  { id: 's14', question: '18 - 9 = ?', answer: 9, difficulty: 2, type: 'subtract' },
  { id: 's15', question: '25 - 13 = ?', answer: 12, difficulty: 2, type: 'subtract' },
  { id: 's16', question: '30 - 15 = ?', answer: 15, difficulty: 2, type: 'subtract' },
  { id: 's17', question: '22 - 8 = ?', answer: 14, difficulty: 2, type: 'subtract' },
  { id: 's18', question: '17 - 9 = ?', answer: 8, difficulty: 2, type: 'subtract' },
  { id: 's19', question: '35 - 18 = ?', answer: 17, difficulty: 2, type: 'subtract' },
  { id: 's20', question: '28 - 14 = ?', answer: 14, difficulty: 2, type: 'subtract' },
  { id: 's21', question: '40 - 15 = ?', answer: 25, difficulty: 2, type: 'subtract' },
  { id: 's22', question: '32 - 17 = ?', answer: 15, difficulty: 2, type: 'subtract' },
  { id: 's23', question: '50 - 23 = ?', answer: 27, difficulty: 2, type: 'subtract' },
  { id: 's24', question: '45 - 19 = ?', answer: 26, difficulty: 2, type: 'subtract' },
  { id: 's25', question: '38 - 22 = ?', answer: 16, difficulty: 2, type: 'subtract' },

  // === 乘法 难度2 ===
  { id: 'm1', question: '2 × 3 = ?', answer: 6, difficulty: 2, type: 'multiply' },
  { id: 'm2', question: '3 × 4 = ?', answer: 12, difficulty: 2, type: 'multiply' },
  { id: 'm3', question: '5 × 2 = ?', answer: 10, difficulty: 2, type: 'multiply' },
  { id: 'm4', question: '4 × 5 = ?', answer: 20, difficulty: 2, type: 'multiply' },
  { id: 'm5', question: '3 × 3 = ?', answer: 9, difficulty: 2, type: 'multiply' },
  { id: 'm6', question: '6 × 2 = ?', answer: 12, difficulty: 2, type: 'multiply' },
  { id: 'm7', question: '4 × 3 = ?', answer: 12, difficulty: 2, type: 'multiply' },
  { id: 'm8', question: '5 × 5 = ?', answer: 25, difficulty: 2, type: 'multiply' },
  { id: 'm9', question: '2 × 8 = ?', answer: 16, difficulty: 2, type: 'multiply' },
  { id: 'm10', question: '3 × 6 = ?', answer: 18, difficulty: 2, type: 'multiply' },
  { id: 'm11', question: '7 × 3 = ?', answer: 21, difficulty: 2, type: 'multiply' },
  { id: 'm12', question: '6 × 4 = ?', answer: 24, difficulty: 2, type: 'multiply' },
  { id: 'm13', question: '8 × 2 = ?', answer: 16, difficulty: 2, type: 'multiply' },
  { id: 'm14', question: '5 × 6 = ?', answer: 30, difficulty: 2, type: 'multiply' },
  { id: 'm15', question: '9 × 3 = ?', answer: 27, difficulty: 2, type: 'multiply' },

  // === 除法 难度2 ===
  { id: 'd1', question: '6 ÷ 2 = ?', answer: 3, difficulty: 2, type: 'divide' },
  { id: 'd2', question: '8 ÷ 4 = ?', answer: 2, difficulty: 2, type: 'divide' },
  { id: 'd3', question: '10 ÷ 5 = ?', answer: 2, difficulty: 2, type: 'divide' },
  { id: 'd4', question: '12 ÷ 3 = ?', answer: 4, difficulty: 2, type: 'divide' },
  { id: 'd5', question: '15 ÷ 5 = ?', answer: 3, difficulty: 2, type: 'divide' },
  { id: 'd6', question: '20 ÷ 4 = ?', answer: 5, difficulty: 2, type: 'divide' },
  { id: 'd7', question: '18 ÷ 6 = ?', answer: 3, difficulty: 2, type: 'divide' },
  { id: 'd8', question: '24 ÷ 8 = ?', answer: 3, difficulty: 2, type: 'divide' },
  { id: 'd9', question: '30 ÷ 5 = ?', answer: 6, difficulty: 2, type: 'divide' },
  { id: 'd10', question: '16 ÷ 4 = ?', answer: 4, difficulty: 2, type: 'divide' },
  { id: 'd11', question: '21 ÷ 7 = ?', answer: 3, difficulty: 2, type: 'divide' },
  { id: 'd12', question: '36 ÷ 6 = ?', answer: 6, difficulty: 2, type: 'divide' },
  { id: 'd13', question: '28 ÷ 4 = ?', answer: 7, difficulty: 2, type: 'divide' },
  { id: 'd14', question: '45 ÷ 9 = ?', answer: 5, difficulty: 2, type: 'divide' },
  { id: 'd15', question: '32 ÷ 8 = ?', answer: 4, difficulty: 2, type: 'divide' },

  // === 混合运算 难度3 ===
  { id: 'x1', question: '3 + 2 × 4 = ?', answer: 11, difficulty: 3, type: 'mixed' },
  { id: 'x2', question: '15 - 3 × 2 = ?', answer: 9, difficulty: 3, type: 'mixed' },
  { id: 'x3', question: '8 + 12 ÷ 4 = ?', answer: 11, difficulty: 3, type: 'mixed' },
  { id: 'x4', question: '(5 + 3) × 2 = ?', answer: 16, difficulty: 3, type: 'mixed' },
  { id: 'x5', question: '20 - (8 - 3) = ?', answer: 15, difficulty: 3, type: 'mixed' },
  { id: 'x6', question: '6 × 3 - 7 = ?', answer: 11, difficulty: 3, type: 'mixed' },
  { id: 'x7', question: '18 ÷ 3 + 4 = ?', answer: 10, difficulty: 3, type: 'mixed' },
  { id: 'x8', question: '25 - 5 × 2 = ?', answer: 15, difficulty: 3, type: 'mixed' },
  { id: 'x9', question: '(10 - 4) × 3 = ?', answer: 18, difficulty: 3, type: 'mixed' },
  { id: 'x10', question: '7 + 8 ÷ 2 = ?', answer: 11, difficulty: 3, type: 'mixed' },
  { id: 'x11', question: '30 ÷ (2 + 3) = ?', answer: 6, difficulty: 3, type: 'mixed' },
  { id: 'x12', question: '4 × 5 + 6 × 2 = ?', answer: 32, difficulty: 3, type: 'mixed' },
  { id: 'x13', question: '48 ÷ 6 - 3 = ?', answer: 5, difficulty: 3, type: 'mixed' },
  { id: 'x14', question: '100 - 25 × 3 = ?', answer: 25, difficulty: 3, type: 'mixed' },
  { id: 'x15', question: '(12 + 8) ÷ 4 = ?', answer: 5, difficulty: 3, type: 'mixed' },
  { id: 'x16', question: '9 × (7 - 4) = ?', answer: 27, difficulty: 3, type: 'mixed' },
  { id: 'x17', question: '56 ÷ 7 + 13 = ?', answer: 21, difficulty: 3, type: 'mixed' },
  { id: 'x18', question: '3 × 8 - 2 × 5 = ?', answer: 14, difficulty: 3, type: 'mixed' },
  { id: 'x19', question: '72 ÷ 8 + 15 = ?', answer: 24, difficulty: 3, type: 'mixed' },
  { id: 'x20', question: '(25 - 10) × 2 + 3 = ?', answer: 33, difficulty: 3, type: 'mixed' },
];

// ========== 应用题题库 (60题) ==========
export const wordProblems: WordProblem[] = [
  // === 难度1: 一步运算 ===
  { id: 'w1', question: '小明有3个苹果，妈妈又给了他2个。小明现在有几个苹果？', answer: 5, unit: '个', difficulty: 1 },
  { id: 'w2', question: '树上有5只鸟，飞走了2只。树上还剩几只鸟？', answer: 3, unit: '只', difficulty: 1 },
  { id: 'w3', question: '小红买了4支铅笔，小华买了3支铅笔。他们一共买了多少支铅笔？', answer: 7, unit: '支', difficulty: 1 },
  { id: 'w4', question: '冰箱里有8个鸡蛋，用了3个。还剩几个鸡蛋？', answer: 5, unit: '个', difficulty: 1 },
  { id: 'w5', question: '花园里有6朵红花和4朵黄花。一共有多少朵花？', answer: 10, unit: '朵', difficulty: 1 },
  { id: 'w6', question: '书包里有10本书，拿出4本。书包里还有几本书？', answer: 6, unit: '本', difficulty: 1 },
  { id: 'w7', question: '爸爸买了5个橘子，妈妈买了4个橘子。一共买了多少个橘子？', answer: 9, unit: '个', difficulty: 1 },
  { id: 'w8', question: '停车场有9辆车，开走了3辆。还剩几辆车？', answer: 6, unit: '辆', difficulty: 1 },
  { id: 'w9', question: '姐姐有7块糖，给了弟弟2块。姐姐还剩几块糖？', answer: 5, unit: '块', difficulty: 1 },
  { id: 'w10', question: '鱼缸里有4条金鱼，又放进去3条。现在有几条金鱼？', answer: 7, unit: '条', difficulty: 1 },

  // === 难度2: 两步运算 ===
  { id: 'w11', question: '一盒饼干有6块，小明买了2盒。一共有多少块饼干？', answer: 12, unit: '块', difficulty: 2, hint: '每盒6块，有2盒' },
  { id: 'w12', question: '妈妈买了3斤苹果，每斤5元。一共花了多少钱？', answer: 15, unit: '元', difficulty: 2, hint: '单价×数量' },
  { id: 'w13', question: '教室里有4排桌子，每排6张。一共有多少张桌子？', answer: 24, unit: '张', difficulty: 2 },
  { id: 'w14', question: '小明有20元，买了一个8元的文具盒和一支3元的笔。还剩多少钱？', answer: 9, unit: '元', difficulty: 2, hint: '先加再减' },
  { id: 'w15', question: '爷爷今年65岁，小明今年8岁。爷爷比小明大多少岁？', answer: 57, unit: '岁', difficulty: 2 },
  { id: 'w16', question: '一根绳子长30米，剪成5段，每段一样长。每段多少米？', answer: 6, unit: '米', difficulty: 2 },
  { id: 'w17', question: '商店里有36瓶水，每6瓶装一箱。可以装几箱？', answer: 6, unit: '箱', difficulty: 2 },
  { id: 'w18', question: '小红每天存2元，存了7天。她一共有多少元？', answer: 14, unit: '元', difficulty: 2 },
  { id: 'w19', question: '操场上男生有15人，女生有12人。男生比女生多几人？', answer: 3, unit: '人', difficulty: 2 },
  { id: 'w20', question: '一袋米重25千克，吃掉8千克。还剩多少千克？', answer: 17, unit: '千克', difficulty: 2 },
  { id: 'w21', question: '班里有42个同学，每7人一组打扫卫生。可以分成几组？', answer: 6, unit: '组', difficulty: 2 },
  { id: 'w22', question: '一本书有56页，小红每天看8页。几天能看完？', answer: 7, unit: '天', difficulty: 2 },
  { id: 'w23', question: '妈妈买了4盒牛奶，每盒3元，又买了一个5元的面包。一共花了多少钱？', answer: 17, unit: '元', difficulty: 2, hint: '先算牛奶，再加面包' },
  { id: 'w24', question: '公交车上原来有28人，到站下去9人，又上来7人。现在车上有多少人？', answer: 26, unit: '人', difficulty: 2 },
  { id: 'w25', question: '老师把45本练习册平均分给5个小组。每个小组得到几本？', answer: 9, unit: '本', difficulty: 2 },

  // === 难度3: 多步运算 ===
  { id: 'w26', question: '果园里有苹果树15棵，梨树比苹果树少6棵。苹果树和梨树一共有多少棵？', answer: 24, unit: '棵', difficulty: 3, hint: '先求梨树，再求和' },
  { id: 'w27', question: '一根绳子剪掉一半后还剩18米。原来绳子有多长？', answer: 36, unit: '米', difficulty: 3 },
  { id: 'w28', question: '小明今年8岁，爸爸的年龄是小明的4倍还多3岁。爸爸今年多少岁？', answer: 35, unit: '岁', difficulty: 3 },
  { id: 'w29', question: '一个长方形的长是12厘米，宽是8厘米。它的周长是多少厘米？', answer: 40, unit: '厘米', difficulty: 3, hint: '周长=(长+宽)×2' },
  { id: 'w30', question: '商店上午卖出25个面包，下午比上午多卖出8个。一天一共卖出多少个面包？', answer: 58, unit: '个', difficulty: 3 },
  { id: 'w31', question: '妈妈今年36岁，女儿今年9岁。妈妈的年龄是女儿的几倍？', answer: 4, unit: '倍', difficulty: 3 },
  { id: 'w32', question: '一列火车有8节车厢，每节车厢坐118人。这列火车一共能坐多少人？', answer: 944, unit: '人', difficulty: 3 },
  { id: 'w33', question: '水果店有120个苹果，卖了3天后还剩45个。平均每天卖出多少个？', answer: 25, unit: '个', difficulty: 3, hint: '(总数-剩余)÷天数' },
  { id: 'w34', question: '学校买来5箱粉笔，每箱24盒，用去了68盒。还剩多少盒？', answer: 52, unit: '盒', difficulty: 3 },
  { id: 'w35', question: '一个正方形的花坛边长是15米，围着花坛跑3圈一共跑了多少米？', answer: 180, unit: '米', difficulty: 3, hint: '周长×3圈' },
  { id: 'w36', question: '小红存了150元，买书花了38元，买文具花了27元。还剩多少钱？', answer: 85, unit: '元', difficulty: 3 },
  { id: 'w37', question: '饲养场有鸡450只，鸭比鸡少120只。鸡和鸭一共有多少只？', answer: 780, unit: '只', difficulty: 3 },
  { id: 'w38', question: '一本书原价36元，打八折后是多少元？（八折就是原价的十分之八）', answer: 28, unit: '元', difficulty: 3, hint: '36×8÷10' },
  { id: 'w39', question: '工人叔叔修一条长800米的路，已经修了350米，剩下的要5天修完。平均每天修多少米？', answer: 90, unit: '米', difficulty: 3 },
  { id: 'w40', question: '李大爷收了240千克白菜，每30千克装一筐。需要多少个筐？', answer: 8, unit: '个', difficulty: 3 },
  { id: 'w41', question: '一辆大巴限乘45人，三年级有238人去春游，需要几辆这样的大巴？', answer: 6, unit: '辆', difficulty: 3, hint: '238÷45=5余28，需要5+1=6辆' },
  { id: 'w42', question: '某商品原价250元，先涨价40元，再打九折出售。现价是多少元？', answer: 261, unit: '元', difficulty: 3, hint: '(250+40)×0.9' },
  { id: 'w43', question: '一个水池有240升水，开A管进水每小时30升，开B管放水每小时18升。两管同开，几小时能装满400升？', answer: 13, unit: '小时', difficulty: 3, hint: '每小时净进12升，还需160升' },
  { id: 'w44', question: '甲乙两地相距360千米，一辆汽车从甲地出发以每小时60千米的速度行驶。3小时后离乙地还有多远？', answer: 180, unit: '千米', difficulty: 3 },
  { id: 'w45', question: '一件衣服进货价80元，商店加价50%出售。这件衣服卖多少钱？', answer: 120, unit: '元', difficulty: 3, hint: '80+80÷2' },
  { id: 'w46', question: '把一根24米长的绳子剪成几段，每段3米长，需要剪几次？', answer: 7, unit: '次', difficulty: 3, hint: '段数-1=剪的次数' },
  { id: 'w47', question: '时钟在3时整敲了3下，用了6秒。那么9时整敲9下，需要多少秒？', answer: 24, unit: '秒', difficulty: 3, hint: '间隔时间×（敲的次数-1）' },
  { id: 'w48', question: '一个三位数，百位是3，个位是百位的2倍，十位比个位少4。这个数是多少？', answer: 326, unit: '', difficulty: 3, hint: '百位3，个位6，十位2' },
  { id: 'w49', question: '小明和小红共有48张邮票，小明的邮票是小红的3倍。小明有多少张邮票？', answer: 36, unit: '张', difficulty: 3, hint: '48÷4×3' },
  { id: 'w50', question: '某学校图书馆有科技书和故事书共540本，科技书比故事书的2倍还多60本。科技书有多少本？', answer: 380, unit: '本', difficulty: 3, hint: '故事书=(540-60)÷3=160，科技书=540-160=380' },
  { id: 'w51', question: '一杯果汁，第一次喝了半杯，第二次喝了剩下的一半，杯中还剩多少？（用分数表示）', answer: 25, unit: '%', difficulty: 3, hint: '1→1/2→1/4，还剩25%即四分之一' },
  { id: 'w52', question: '一个长方形的长是宽的3倍，周长是64厘米。这个长方形的面积是多少平方厘米？', answer: 192, unit: '平方厘米', difficulty: 3, hint: '宽=64÷8=8，长=24，面积=24×8' },
  { id: 'w53', question: '小红从家到学校要走15分钟，她每天往返两次。一周（5天）她花在路上的时间是多少小时？', answer: 5, unit: '小时', difficulty: 3, hint: '15×4×5÷60=5' },
  { id: 'w54', question: '三箱苹果共重45千克，如果从第一箱拿出3千克放到第二箱，三箱就一样重了。原来第一箱有多少千克？', answer: 18, unit: '千克', difficulty: 3, hint: '一样重时每箱15千克，第一箱原来15+3=18' },
  { id: 'w55', question: '一件工程甲单独做要10天完成，乙单独做要15天完成。两人合作几天能完成？', answer: 6, unit: '天', difficulty: 3, hint: '1÷(1/10+1/15)=6' },
  { id: 'w56', question: '一根木头锯成3段需要6分钟。照这样计算，锯成7段需要多少分钟？', answer: 18, unit: '分钟', difficulty: 3, hint: '锯2次6分钟，每次3分钟，锯6次' },
  { id: 'w57', question: '一个数的5倍减去16等于这个数的3倍加上8。这个数是多少？', answer: 12, unit: '', difficulty: 3, hint: '5x-16=3x+8→2x=24→x=12' },
  { id: 'w58', question: '鸡兔同笼，共有35个头，94只脚。鸡有多少只？', answer: 23, unit: '只', difficulty: 3, hint: '假设全是兔：35×4=140，多46只脚，每换一只鸡少2只脚，需换23只' },
  { id: 'w59', question: '一杯盐水含盐率为15%，重200克。要使含盐率变为10%，需要加水多少克？', answer: 100, unit: '克', difficulty: 3, hint: '盐=30克不变，30÷10%=300，加100克水' },
  { id: 'w60', question: '有一批零件，甲单独做12小时完成，乙单独做8小时完成。两人合作2小时后，剩下的由甲单独完成，还需要几小时？', answer: 7, unit: '小时', difficulty: 3, hint: '合作2小时完成(1/12+1/8)×2=5/12，剩7/12，甲需7小时' },
  // === 桌面练习题新增 ===
  { id: 'w61', question: '20元钱可以买4个笔记本，每个笔记本多少钱？', answer: 5, unit: '元', difficulty: 1 },
  { id: 'w62', question: '小白兔有6只，小灰兔的数量是小白兔的3倍，小灰兔有几只？', answer: 18, unit: '只', difficulty: 1 },
  { id: 'w63', question: '4棵杨树苗36元，3棵松树苗21元，哪种树苗每棵的价钱贵一些？一棵杨树苗多少钱？', answer: 9, unit: '元', difficulty: 2, hint: '杨树36÷4=9元/棵，松树21÷3=7元/棵' },
  { id: 'w64', question: '张大伯家养了9只鸭，养鸡的只数是鸭的2倍，张大伯家养鸡和鸭一共多少只？', answer: 27, unit: '只', difficulty: 1 },
  { id: 'w65', question: '青菜1元1斤，菠菜3元1斤，猪肉12元1斤，刘大妈买了5斤青菜、2斤菠菜和1斤猪肉，一共花了多少钱？', answer: 23, unit: '元', difficulty: 2, hint: '5×1+2×3+12=5+6+12=23' },
  { id: 'w66', question: '李大伯家养了8只鹅，养鸭的只数是鹅的一半，李大伯家养鹅和鸭一共多少只？', answer: 12, unit: '只', difficulty: 1 },
  { id: 'w67', question: '超市苹果3个15元，小李买了1个苹果和2个香蕉付了9元，请问1个香蕉多少钱？', answer: 2, unit: '元', difficulty: 2, hint: '苹果5元/个，2个香蕉4元，每个2元' },
  { id: 'w68', question: '酸奶1瓶5元，超市活动买3瓶10元。现在买6瓶比活动前便宜多少钱？', answer: 10, unit: '元', difficulty: 2, hint: '原价6×5=30元，活动价2×10=20元' },
  { id: 'w69', question: '王阿姨今年35岁，小王今年8岁。十年后王阿姨比小王大几岁？', answer: 27, unit: '岁', difficulty: 1, hint: '年龄差不变：35-8=27' },
  { id: 'w70', question: '幼儿园有51个苹果，分给17个小朋友。每个小朋友分到几个苹果？', answer: 3, unit: '个', difficulty: 1 },
  { id: 'w71', question: '小林看故事书，每天看8页已经看了4天，还有10页没看。这本书一共多少页？', answer: 42, unit: '页', difficulty: 1, hint: '8×4+10=32+10=42' },
  { id: 'w72', question: '小李今年12岁，小王今年14岁，小王比小红小5岁。小红比小李大几岁？', answer: 7, unit: '岁', difficulty: 2, hint: '小红19岁，19-12=7' },
  { id: 'w73', question: '王大伯卖了5只鸡和2只鹅共500元。鹅100元一只。鸡多少钱一只？', answer: 60, unit: '元', difficulty: 2, hint: '(500-2×100)÷5=60' },
  { id: 'w74', question: '一班有21名男生和15名女生，每4人一组去博物馆。一共要分成多少组？', answer: 9, unit: '组', difficulty: 1, hint: '(21+15)÷4=36÷4=9' },
  { id: 'w75', question: '王大伯52岁，刘阿姨比王大伯小4岁。小王和小刘都是22岁。刘阿姨比小刘大几岁？', answer: 26, unit: '岁', difficulty: 2, hint: '刘阿姨48岁，48-22=26' },
];

// ========== 每日调度 ==========
export function getDailyMathProblems(): { arithmetic: ArithmeticProblem[]; word: WordProblem[] } {
  const today = new Date().toISOString().slice(0, 10);

  // Use date as seed to pick problems
  const seed = (d: string) => {
    let h = 0;
    for (let i = 0; i < d.length; i++) { h = ((h << 5) - h) + d.charCodeAt(i); h |= 0; }
    return Math.abs(h);
  };

  const s = seed(today);

  // Pick 2 arithmetic problems (one easy, one medium/hard)
  const easy = arithmeticProblems.filter(p => p.difficulty === 1);
  const hard = arithmeticProblems.filter(p => p.difficulty >= 2);

  const a1 = easy[s % easy.length];
  const a2 = hard[(s * 31) % hard.length];

  // Pick 1 word problem (rotate difficulty by day)
  const dayOfYear = Math.floor((new Date().getTime() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
  let wpPool = wordProblems;
  if (dayOfYear % 3 === 0) wpPool = wordProblems.filter(w => w.difficulty <= 1);
  else if (dayOfYear % 3 === 1) wpPool = wordProblems.filter(w => w.difficulty <= 2);

  const w1 = wpPool[(s * 17) % wpPool.length];

  return { arithmetic: [a1, a2], word: [w1] };
}
