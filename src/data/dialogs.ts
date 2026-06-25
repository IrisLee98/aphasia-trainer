import type { DialogScenario } from '../types';

export const dialogs: DialogScenario[] = [
  // ========== 现有场景 ==========
  {
    id: 'dialog-grocery',
    title: '超市购物',
    scene: '超市蔬果区',
    context: '你（顾客）去超市买水果，和售货员对话。你需要说出想买的水果名称。',
    targetRole: 'A',
    lines: [
      { speaker: 'B', text: '您好！请问想买点什么水果？' },
      { speaker: 'A', text: '我想买一些苹果和香蕉。', hint: '说出你想买的水果' },
      { speaker: 'B', text: '好的，苹果要几个？我们今天的苹果很新鲜。' },
      { speaker: 'A', text: '要四个苹果，再来一把香蕉。' },
      { speaker: 'B', text: '好的，还需要别的吗？今天橙子和葡萄也在促销。' },
      { speaker: 'A', text: '那就再来一些葡萄吧。' },
      { speaker: 'B', text: '好的，一共是二十五元。请到那边付款。' },
      { speaker: 'A', text: '谢谢！' },
    ],
  },
  {
    id: 'dialog-restaurant',
    title: '餐厅点餐',
    scene: '中餐馆',
    context: '你（顾客）去餐厅吃饭，和服务员对话。你需要说出你想吃的菜名。',
    targetRole: 'A',
    lines: [
      { speaker: 'B', text: '欢迎光临！这是菜单，请看看想吃什么？' },
      { speaker: 'A', text: '我想来一碗面条，再加一个西红柿炒鸡蛋。', hint: '说出你想吃的菜' },
      { speaker: 'B', text: '好的，面条和西红柿炒鸡蛋。要喝点什么吗？' },
      { speaker: 'A', text: '来一杯茶吧。' },
      { speaker: 'B', text: '好的，请稍等，马上就来。' },
    ],
  },
  {
    id: 'dialog-hospital',
    title: '看医生',
    scene: '医院诊室',
    context: '你（病人）去医院看病，和医生对话。你需要描述自己哪里不舒服。',
    targetRole: 'A',
    lines: [
      { speaker: 'B', text: '您好，请坐。哪里不舒服？' },
      { speaker: 'A', text: '我头疼，嗓子也疼。', hint: '说出你不舒服的部位' },
      { speaker: 'B', text: '头疼多久了？有没有发烧？' },
      { speaker: 'A', text: '从昨天开始的，好像有一点发烧。' },
      { speaker: 'B', text: '让我看看您的喉咙。请张开嘴巴。' },
      { speaker: 'A', text: '好的...啊...' },
      { speaker: 'B', text: '嗯，喉咙有点红肿。我先开点药，多喝水，好好休息。' },
      { speaker: 'A', text: '好的，谢谢医生。' },
    ],
  },
  {
    id: 'dialog-family',
    title: '家庭晚餐',
    scene: '家中餐厅',
    context: '你和家人一起吃晚饭，你需要帮忙摆放餐具并说出它们的名称。',
    targetRole: 'A',
    lines: [
      { speaker: 'B', text: '晚饭快好了，能帮忙摆一下桌子吗？' },
      { speaker: 'A', text: '好的，我来拿碗和筷子。', hint: '说出你要拿的餐具' },
      { speaker: 'B', text: '谢谢你！还有盘子和勺子也拿过来吧。' },
      { speaker: 'A', text: '盘子放在哪里？' },
      { speaker: 'B', text: '放在每个人面前就好。今天的菜是红烧鱼和炒青菜，还有汤。' },
      { speaker: 'A', text: '闻起来真香！我喜欢吃鱼。' },
      { speaker: 'B', text: '那就多吃点。小心鱼刺。' },
    ],
  },
  {
    id: 'dialog-park',
    title: '公园散步',
    scene: '公园',
    context: '你和朋友在公园散步，看到各种景物。你们在聊公园里的所见。',
    targetRole: 'A',
    lines: [
      { speaker: 'B', text: '今天的天气真好，阳光很暖和。你看那边有什么？' },
      { speaker: 'A', text: '我看到很多树和花，还有小狗在草地上跑。', hint: '描述你看到的东西' },
      { speaker: 'B', text: '是啊，春天到了，各种花都开了。那些红色的花是什么花？' },
      { speaker: 'A', text: '那个是月季花吧，开得很漂亮。' },
      { speaker: 'B', text: '天上还有小鸟在飞呢。我们去湖边走走吧。' },
      { speaker: 'A', text: '好啊，湖边可能还能看到鱼。' },
    ],
  },
  {
    id: 'dialog-phone',
    title: '打电话',
    scene: '家中客厅',
    context: '你给朋友打电话约见面。你需要清楚地表达时间和地点。',
    targetRole: 'A',
    lines: [
      { speaker: 'A', text: '喂，你好！是李阿姨吗？', hint: '打电话的开场白' },
      { speaker: 'B', text: '是的，你好呀！好久不见了，最近怎么样？' },
      { speaker: 'A', text: '挺好的。我想约你明天一起出去走走。' },
      { speaker: 'B', text: '好啊，去哪里呢？' },
      { speaker: 'A', text: '我们去公园吧，明天下午三点在公园门口见面。', hint: '说出时间和地点' },
      { speaker: 'B', text: '好的，明天下午三点，公园门口，不见不散！' },
      { speaker: 'A', text: '好的，明天见！' },
    ],
  },
  {
    id: 'dialog-transport',
    title: '坐公交车',
    scene: '公交车站',
    context: '你在公交车站等车，向旁边的人询问路线。',
    targetRole: 'A',
    lines: [
      { speaker: 'A', text: '请问，这趟车到市中心医院吗？', hint: '询问路线' },
      { speaker: 'B', text: '到的，坐三站就到了。你也是去医院的？' },
      { speaker: 'A', text: '是的，我要去医院看一个朋友。' },
      { speaker: 'B', text: '那正好，车来了，我们一起上车吧。' },
      { speaker: 'A', text: '好的，谢谢你的帮助。' },
    ],
  },
  {
    id: 'dialog-clothing',
    title: '买衣服',
    scene: '服装店',
    context: '你去服装店买衣服，和店员对话。你需要描述你想要的衣服类型和尺寸。',
    targetRole: 'A',
    lines: [
      { speaker: 'B', text: '欢迎光临！想看看什么款式的衣服？' },
      { speaker: 'A', text: '我想买一件T恤和一条裤子。', hint: '说出你想买的衣物' },
      { speaker: 'B', text: 'T恤喜欢什么颜色的？我们有白色、蓝色和灰色的。' },
      { speaker: 'A', text: '蓝色的吧，要中号的。' },
      { speaker: 'B', text: '好的，这条裤子米色的配蓝T恤很好看，要试试吗？' },
      { speaker: 'A', text: '好，试衣间在哪里？' },
      { speaker: 'B', text: '在那边右转。请随意试穿。' },
    ],
  },

  // ========== 新增场景 ==========

  // --- 看病取药 ---
  {
    id: 'dialog-pharmacy',
    title: '医院取药',
    scene: '医院药房窗口',
    context: '你看完医生后拿着处方去药房取药。你需要把处方递给药剂师并确认用药方法。',
    targetRole: 'A',
    lines: [
      { speaker: 'A', text: '你好，我来拿药。这是处方。', hint: '说明来意并递出处方' },
      { speaker: 'B', text: '好的，请稍等。您是王阿姨吧？医生开了三种药。' },
      { speaker: 'A', text: '是的，请问这些药怎么吃？' },
      { speaker: 'B', text: '这个白色药片一天吃三次，每次一片，饭后吃。这个药水一天两次，每次十毫升。还有这个胶囊睡前吃一粒。' },
      { speaker: 'A', text: '一天三次，饭后吃一片。一天两次药水。睡前吃一粒胶囊。这样对吗？', hint: '复述用药方法确认' },
      { speaker: 'B', text: '没错，记得多喝温水，按时吃药。有不清楚的随时来问。' },
      { speaker: 'A', text: '好的，我都记住了，谢谢您。' },
    ],
  },

  // --- 问路指路 ---
  {
    id: 'dialog-directions',
    title: '问路',
    scene: '街道路口',
    context: '你出门办事找不到地方，向路人问路。你需要清楚地说明你要去的地方。',
    targetRole: 'A',
    lines: [
      { speaker: 'A', text: '不好意思，打扰一下。请问最近的邮局怎么走？', hint: '礼貌地询问路线' },
      { speaker: 'B', text: '邮局啊，你顺着这条路一直往前走，到第二个红绿灯右转就能看到了。' },
      { speaker: 'A', text: '一直往前走，第二个红绿灯右转。要走多久？' },
      { speaker: 'B', text: '走路大概十分钟左右。就在一家大超市的旁边，很好认的。' },
      { speaker: 'A', text: '好的，超市旁边，我记住了。谢谢你。' },
      { speaker: 'B', text: '不用谢，慢走。' },
    ],
  },

  // --- 寄快递 ---
  {
    id: 'dialog-post',
    title: '寄快递',
    scene: '快递驿站',
    context: '你去快递驿站寄一个包裹给外地的亲戚。你需要填单并说明寄送要求。',
    targetRole: 'A',
    lines: [
      { speaker: 'B', text: '您好，是来寄快递还是取快递？' },
      { speaker: 'A', text: '我来寄快递，想把这个包裹寄到北京。', hint: '说明你要寄到哪里' },
      { speaker: 'B', text: '好的，请先填一下寄件单。里面是什么物品？' },
      { speaker: 'A', text: '是一些衣服和零食。大概几天能到？' },
      { speaker: 'B', text: '普通快递三天左右到，加急的话明天就能到但贵一些。' },
      { speaker: 'A', text: '就普通的吧，不急。一共多少钱？', hint: '确认费用' },
      { speaker: 'B', text: '运费是十五元。我用这个袋子帮您装好。' },
      { speaker: 'A', text: '好的，扫微信付款可以吗？' },
    ],
  },

  // --- 理发店 ---
  {
    id: 'dialog-barber',
    title: '理发店',
    scene: '小区理发店',
    context: '你去楼下的理发店剪头发。你需要告诉理发师你想要什么样的发型。',
    targetRole: 'A',
    lines: [
      { speaker: 'B', text: '您好，请坐。今天想怎么剪？' },
      { speaker: 'A', text: '帮我剪短一点就行了，不要太短。', hint: '描述你想要的效果' },
      { speaker: 'B', text: '好的，两边稍微修一下，后面打薄一点可以吗？' },
      { speaker: 'A', text: '可以。刘海也要修一下，有点遮眼睛了。' },
      { speaker: 'B', text: '没问题。这样的长度可以吗？（拿镜子照后面）' },
      { speaker: 'A', text: '嗯，挺好的，就这个长度。' },
      { speaker: 'B', text: '好的，给您洗一下头，再吹干就好了。总共三十元。' },
      { speaker: 'A', text: '好的，谢谢你，剪得很好。' },
    ],
  },

  // --- 图书馆借书 ---
  {
    id: 'dialog-library',
    title: '图书馆借书',
    scene: '社区图书馆',
    context: '你去社区图书馆借书，和管理员沟通。你需要说出你想借什么类型的书。',
    targetRole: 'A',
    lines: [
      { speaker: 'B', text: '您好，要借书还是还书？' },
      { speaker: 'A', text: '我想借几本书，请问养生类的书在哪个区域？', hint: '说出你想找的书' },
      { speaker: 'B', text: '养生保健类的在二楼左手边第三个书架。一本借书证最多借五本。' },
      { speaker: 'A', text: '好的，我还想找一些烹饪和菜谱方面的书。' },
      { speaker: 'B', text: '烹饪的在一楼生活类区域。你找到后拿过来我帮你登记就行。' },
      { speaker: 'A', text: '我选好了，这三本。借多久？', hint: '确认借阅时长' },
      { speaker: 'B', text: '借期一个月，到期前可以续借。请在这里签个名。' },
      { speaker: 'A', text: '好的，谢谢你的帮助。' },
    ],
  },

  // --- 银行办业务 ---
  {
    id: 'dialog-bank',
    title: '银行取钱',
    scene: '银行柜台',
    context: '你去银行取退休金。你需要和柜员沟通取款金额和办理手续。',
    targetRole: 'A',
    lines: [
      { speaker: 'B', text: '您好，请问办理什么业务？' },
      { speaker: 'A', text: '我想取退休金，顺便查一下卡里还有多少钱。', hint: '说明你要办的业务' },
      { speaker: 'B', text: '好的，请把银行卡和身份证给我。稍等，我帮您查一下。' },
      { speaker: 'A', text: '给。（递出银行卡和身份证）' },
      { speaker: 'B', text: '您的卡里现在有六千八百五十元。要取多少？' },
      { speaker: 'A', text: '取三千块吧。', hint: '说出取款金额' },
      { speaker: 'B', text: '好的，请输入密码。', speakerNote: '等待患者输入密码' },
      { speaker: 'A', text: '好了，输完了。' },
      { speaker: 'B', text: '这是您的三千元现金、银行卡和身份证，请收好。' },
      { speaker: 'A', text: '谢谢，都收到了。' },
    ],
  },

  // --- 菜市场买菜 ---
  {
    id: 'dialog-market',
    title: '菜市场买菜',
    scene: '菜市场摊位前',
    context: '你去菜市场买菜，和摊主讨价还价。你需要说出想买的菜和数量。',
    targetRole: 'A',
    lines: [
      { speaker: 'B', text: '阿姨，今天想买点什么菜？都是早上刚到的，新鲜得很！' },
      { speaker: 'A', text: '青菜怎么卖？给我来两把。西红柿呢？', hint: '询问价格并说出数量' },
      { speaker: 'B', text: '青菜三块钱一把，西红柿五块钱一斤，都是自家种的。' },
      { speaker: 'A', text: '那青菜拿两把，西红柿称四个。再要一棵大白菜。' },
      { speaker: 'B', text: '好嘞！青菜两把六块，西红柿刚好两斤十块，大白菜八块，一共二十四。' },
      { speaker: 'A', text: '给二十五，不用找了，下次我还来你这买。' },
      { speaker: 'B', text: '谢谢阿姨，给您多塞一把葱，回去做菜用！慢走啊！' },
    ],
  },

  // --- 坐地铁 ---
  {
    id: 'dialog-subway',
    title: '坐地铁',
    scene: '地铁站',
    context: '你第一次坐地铁去医院，需要在售票机买票并询问换乘方法。',
    targetRole: 'A',
    lines: [
      { speaker: 'A', text: '你好，请问去市人民医院坐地铁怎么走？', hint: '询问目的地怎么去' },
      { speaker: 'B', text: '您坐二号线，往南方向，坐四站到中山路站下。需要我帮您在售票机上买票吗？' },
      { speaker: 'A', text: '好的，麻烦你帮我买一张票。我眼睛不太好使，看不清屏幕。' },
      { speaker: 'B', text: '没问题。选中山路站，投纸币或扫码都行。四块钱一张。您投这张十块，找您六块。' },
      { speaker: 'A', text: '谢谢。刷卡进站之后往哪边走？' },
      { speaker: 'B', text: '下去后看路牌找"二号线往南"的方向。站台在地下一层，电梯下去就是。' },
      { speaker: 'A', text: '二号线往南，地下一层。记住了，谢谢你帮我。', hint: '复述关键信息确认' },
    ],
  },

  // --- 小区邻居 ---
  {
    id: 'dialog-neighbor',
    title: '小区遇到邻居',
    scene: '小区楼下花园',
    context: '你在小区楼下遇到邻居张阿姨，互相打招呼聊天。你需要自然地寒暄和回应。',
    targetRole: 'A',
    lines: [
      { speaker: 'B', text: '哎哟，这不是李阿姨吗？好久没见你了，最近身体还好吧？' },
      { speaker: 'A', text: '还行还行。张阿姨你也出来散步啊？', hint: '寒暄回应并反问对方' },
      { speaker: 'B', text: '是啊，吃完饭出来遛遛弯。你家孙子呢？上次听说他考上好中学了？' },
      { speaker: 'A', text: '考上了，在市一中读初一。孩子挺用功的。' },
      { speaker: 'B', text: '那真不错。对了，明天社区有免费的体检活动，你去了没？' },
      { speaker: 'A', text: '还没呢。在哪里体检？几点开始？', hint: '询问具体信息' },
      { speaker: 'B', text: '就在社区服务中心二楼，早上八点开始，带身份证就行。咱们一起去吧？' },
      { speaker: 'A', text: '好啊，明天早上八点我在楼下等你。' },
    ],
  },

  // --- 去朋友家做客 ---
  {
    id: 'dialog-visit',
    title: '去朋友家做客',
    scene: '朋友家门口和客厅',
    context: '你去老朋友家做客，带了水果做伴手礼。你需要自然地进门寒暄和交流。',
    targetRole: 'A',
    lines: [
      { speaker: 'A', text: '叮咚！老刘，是我！', hint: '按门铃招呼' },
      { speaker: 'B', text: '来了来了！哎呀，快进来快进来。你还带什么东西呀，太客气了！' },
      { speaker: 'A', text: '带了点水果，不成敬意。你家收拾得真干净。' },
      { speaker: 'B', text: '哪里哪里，随便坐。喝点什么？有茶、有咖啡、还有橙汁。' },
      { speaker: 'A', text: '来杯茶吧，你泡的茶最香了。', hint: '选择想喝的' },
      { speaker: 'B', text: '好嘞，这是我新买的龙井，正好给你尝尝。最近在忙什么呢？' },
      { speaker: 'A', text: '也没忙什么，退休了就在家带带孙子，偶尔出来走走。你身体怎么样？' },
      { speaker: 'B', text: '挺好的，天天早上打太极。你也要多动动啊。' },
      { speaker: 'A', text: '是啊，我也该多锻炼。下次你带我去打太极吧。' },
    ],
  },

  // --- 在公园锻炼 ---
  {
    id: 'dialog-exercise',
    title: '公园晨练',
    scene: '公园健身区',
    context: '你早上在公园锻炼，遇到一起晨练的朋友。你们交流锻炼心得和健康话题。',
    targetRole: 'A',
    lines: [
      { speaker: 'B', text: '早啊！你今天来得真早，都练了多久了？' },
      { speaker: 'A', text: '来了有半小时了。刚才慢跑了两圈，现在活动活动筋骨。', hint: '说说你做了什么运动' },
      { speaker: 'B', text: '怪不得看你气色这么好。我最近腰不太好，医生让我多拉伸。' },
      { speaker: 'A', text: '你来试试这个健身器材，对腰有好处。我以前腰疼就是用这个慢慢好的。' },
      { speaker: 'B', text: '真的吗？怎么做你教教我。' },
      { speaker: 'A', text: '两只手扶着这里，慢慢地往后仰，不要用太大力。坚持每天做五分钟就有效果。', hint: '教对方动作要领' },
      { speaker: 'B', text: '好的，我试试。嗯，确实舒服多了！谢谢你教我。' },
      { speaker: 'A', text: '不用谢。锻炼完了一起去吃早饭吧，门口那家包子不错。' },
      { speaker: 'B', text: '好啊，我请你。等我再做两组就出发。' },
    ],
  },

  // --- 订餐外卖 ---
  {
    id: 'dialog-food-delivery',
    title: '电话订外卖',
    scene: '家中客厅',
    context: '你不想做饭了，打电话给附近的面馆叫一份外卖。你需要清楚地报出地址和订单。',
    targetRole: 'A',
    lines: [
      { speaker: 'A', text: '喂，是老张面馆吗？我想点一份外卖。', hint: '说出餐馆名并说明要订餐' },
      { speaker: 'B', text: '是的，您说。要吃什么面？' },
      { speaker: 'A', text: '来一份牛肉拉面，少放辣椒。再要一份凉拌黄瓜。' },
      { speaker: 'B', text: '好的，牛肉拉面少辣，凉拌黄瓜。还需要别的吗？' },
      { speaker: 'A', text: '够了，就这些。送到和平路二十三号，幸福小区三栋五零二。', hint: '报出完整地址' },
      { speaker: 'B', text: '和平路幸福小区三栋五零二，记下了。大概三十分钟送到。面加黄瓜一共三十二元。' },
      { speaker: 'A', text: '好的，现金付还是扫码？' },
      { speaker: 'B', text: '都可以，到时候送货员会联系您的，请保持电话畅通。' },
      { speaker: 'A', text: '好的，谢谢，再见。' },
    ],
  },

  // --- 药店买药 ---
  {
    id: 'dialog-drugstore',
    title: '药店买药',
    scene: '小区药店',
    context: '你感冒了去药店买药，咨询药师应该买什么药。你需要描述症状。',
    targetRole: 'A',
    lines: [
      { speaker: 'B', text: '您好，需要买什么药？' },
      { speaker: 'A', text: '我感冒了，流鼻涕、打喷嚏，还一直咳嗽。该买什么药？', hint: '描述感冒症状' },
      { speaker: 'B', text: '听起来是风寒感冒。有发烧吗？嗓子疼不疼？' },
      { speaker: 'A', text: '不发烧，就是嗓子有点干。咳嗽挺厉害的。' },
      { speaker: 'B', text: '那我推荐这个感冒清热颗粒，再加一盒止咳糖浆。感冒药一天两次，一次一袋冲水喝。止咳糖浆一次十毫升，一天三次。' },
      { speaker: 'A', text: '感冒药一天两次冲水喝，止咳糖浆一天三次十毫升。好的。一共多少钱？', hint: '复述用法并问价' },
      { speaker: 'B', text: '两个加起来四十五块。扫码还是付现金？' },
      { speaker: 'A', text: '微信扫码。谢谢，祝你工作顺利。' },
    ],
  },

  // --- 小区物业报修 ---
  {
    id: 'dialog-repair',
    title: '物业报修',
    scene: '物业办公室',
    context: '你家厨房水龙头漏水，去物业办公室报修。你需要清楚描述故障情况。',
    targetRole: 'A',
    lines: [
      { speaker: 'A', text: '你好，我来报修。我家厨房的水龙头一直在滴水。', hint: '说明来意和故障' },
      { speaker: 'B', text: '一直在滴水啊？漏水厉害吗？厨房地上有没有积水？' },
      { speaker: 'A', text: '不算太厉害，我用盆在下面接着，但晚上滴答滴答的声音很烦人。' },
      { speaker: 'B', text: '好的，您住哪栋楼哪个单元？我登记一下，安排师傅上门。' },
      { speaker: 'A', text: '三栋二单元五零一。师傅什么时候能来？', hint: '报出房号并询问时间' },
      { speaker: 'B', text: '今天下午三点左右可以吗？到时候师傅会打您电话。' },
      { speaker: 'A', text: '可以，下午三点，我在家等着。谢谢你们。' },
    ],
  },

  // --- 接孙子放学 ---
  {
    id: 'dialog-pickup',
    title: '接孙子放学',
    scene: '小学校门口',
    context: '你去小学接孙子放学，在校门口和其他家长聊天等待。',
    targetRole: 'A',
    lines: [
      { speaker: 'B', text: '您也是来接孩子的吧？孩子上几年级了？' },
      { speaker: 'A', text: '是啊，接我孙子。他上小学二年级了。你家孩子呢？', hint: '回答并反问对方' },
      { speaker: 'B', text: '我家女儿也上二年级，在二班。你孙子在几班？' },
      { speaker: 'A', text: '真巧，也在二班，他们还是同班同学呢。' },
      { speaker: 'B', text: '那可太巧了！以后可以约着一起接送。对了，今天的数学作业您知道是什么吗？' },
      { speaker: 'A', text: '我听说是练习册第三十页，不过我孙子说他已经在学校做完了。', hint: '告知作业信息' },
      { speaker: 'B', text: '您孙子真自觉。我女儿就不行，回家就想着看电视。' },
      { speaker: 'A', text: '小孩子都这样，慢慢来。放学了，孩子们出来了。' },
    ],
  },
];

export function getDialogById(id: string): DialogScenario | undefined {
  return dialogs.find(d => d.id === id);
}
