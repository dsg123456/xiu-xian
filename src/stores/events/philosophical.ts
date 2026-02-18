/**
 * 深度事件系统 - 儒释道哲学与道德困境
 */

import type { 
  GameEvent as NewGameEvent, 
  Choice, 
  ChoiceConsequences, 
  HiddenEffects 
} from '../../types/game'

// ==================== 儒家事件 ====================

/**
 * 儒家思想核心：
 * - 修身齐家
 * - 仁义礼智
 * - 忠恕之道
 * - 义利之辨
 * - 君子小人之辨
 */

// 事件1：义利之辨
export const confucian_justice = {
  id: 'confucian_justice',
  title: '义利之辨',
  description: '你发现宗门藏经阁中有一本失传的顶级功法《太上忘情录》。修炼此功可直通大道，但功法要求断绝七情六欲。你陷入了深深的思考...',
  background: '藏经阁深处',
  choices: [
    {
      id: 'justice_choose_righteousness',
      text: '舍利取义',
      description: '"君子喻于义，小人喻于利。"你选择了道义，放弃了这部功法。',
      consequences: {
        immediate: '你转身离去，心中却异常平静',
        longTerm: '多年后，掌门得知此事，对你的品德更为欣赏',
        mindImpact: '道心更加坚定，本心愈发明亮',
        karmaChange: '结下一段善缘'
      },
      hiddenEffects: {
        morality: 15,
        karmicDebt: 20,
        addKarma: { type: 'good' as const, description: '舍利取义' }
      }
    },
    {
      id: 'justice_choose_both',
      text: '暗中记录',
      description: '你默记功法内容，想在修炼其他功法时借鉴其中精华',
      consequences: {
        immediate: '你悄悄将功法内容记在心中',
        longTerm: '这种取巧的行为，在日后成为了你的心结',
        mindImpact: '心中有了一丝杂质',
        karmaChange: '种下了一颗犹豫的种子'
      },
      hiddenEffects: {
        cultivation: 30,
        morality: -5,
        addKarma: { type: 'pending' as const, description: '暗记功法' }
      }
    },
    {
      id: 'justice_choose_profit',
      text: '取利弃义',
      description: '"天下熙熙，皆为利来。"你选择了功法，放弃了所谓的道义',
      consequences: {
        immediate: '你欣喜若狂，这部功法将改变你的一生',
        longTerm: '修为突飞猛进，但你发现七情六欲正在逐渐离你远去',
        mindImpact: '为了大道，你愿意牺牲一切',
        karmaChange: '斩断一段尘缘'
      },
      hiddenEffects: {
        cultivation: 80,
        morality: -20,
        karmicDebt: -15,
        addKarma: { type: 'evil' as const, description: '舍义取利' }
      }
    }
  ],
  weight: 60
}

// 事件2：忠恕之道
export const confucian_loyalty: NewGameEvent = {
  id: 'confucian_loyalty',
  title: '忠恕之道',
  description: '你最好的同门好友被发现私通魔道，掌门下令让你亲自处决他。你们曾一起出生入死，情同手足。面对命令，你该如何抉择？',
  background: '执法堂',
  choices: [
    {
      id: 'loyalty_execute',
      text: '大义灭亲',
      description: '"王子犯法，与庶民同罪。"你举起了手中的剑',
      consequences: {
        immediate: '剑起头落，鲜血染红了执法堂的地面',
        longTerm: '宗门上下都称赞你的公正，但你却失去了最好的朋友',
        mindImpact: '道心蒙上了一层阴影',
        karmaChange: '结下一段仇怨'
      },
      hiddenEffects: {
        cultivation: 20,
        morality: 10,
        karmicDebt: 10,
        addKarma: { type: 'evil', description: '手刃好友' }
      }
    },
    {
      id: 'loyalty_forgive',
      text: '私下放走',
      description: '"仁者爱人。"你选择放走好友，自己承担后果',
      consequences: {
        immediate: '你打晕了执法弟子，放走了好友',
        longTerm: '你被责罚面壁十年，但好友的感激成为了你最大的安慰',
        mindImpact: '问心无愧，道心反而更加通明',
        karmaChange: '结下一段善缘'
      },
      hiddenEffects: {
        cultivation: 10,
        morality: 25,
        karmicDebt: 25,
        addKarma: { type: 'good', description: '义释好友' }
      }
    },
    {
      id: 'loyalty_persuade',
      text: '劝其自首',
      description: '"己所不欲，勿施于人。"你决定劝好友主动认罪',
      consequences: {
        immediate: '你找到好友，晓之以理，动之以情',
        longTerm: '好友选择了自首，最终被废去修为逐出师门',
        mindImpact: '你尽了自己最大的努力',
        karmaChange: '了结一段因果'
      },
      hiddenEffects: {
        cultivation: 15,
        morality: 15,
        addKarma: { type: 'pending', description: '劝好友自首' }
      }
    }
  ],
  weight: 55
}

// 事件3：修身齐家
export const confucian_self_cultivation: NewGameEvent = {
  id: 'confucian_self_cultivation',
  title: '修身齐家',
  description: '你修为有成，掌门有意将你立为圣子。但你的家族传来消息：祖宅被仇家焚烧，父母双亡。你陷入了两难之地。',
  background: '洞府',
  choices: [
    {
      id: 'selfcultivation_avenge',
      text: '回去复仇',
      description: '"杀父之仇，不共戴天。"你立即赶回家族',
      consequences: {
        immediate: '你血洗仇家满门，鸡犬不留',
        longTerm: '你为父母报了仇，但也因此惹下了大麻烦',
        mindImpact: '杀心渐起',
        karmaChange: '种下无边杀业'
      },
      hiddenEffects: {
        cultivation: 40,
        morality: -30,
        karmicDebt: -30,
        addKarma: { type: 'evil', description: '屠人满门' }
      }
    },
    {
      id: 'selfcultivation_endure',
      text: '忍辱负重',
      description: '"小不忍则乱大谋。"你决定先稳定宗门地位，日后再报',
      consequences: {
        immediate: '你将仇恨埋在心里，继续在宗门修炼',
        longTerm: '你的修为日益精进，但每当夜深人静，仇恨就涌上心头',
        mindImpact: '执念渐生',
        karmaChange: '仇恨的种子'
      },
      hiddenEffects: {
        cultivation: 60,
        morality: -5,
        addKarma: { type: 'pending', description: '忍辱负重' }
      }
    },
    {
      id: 'selfcultivation_transcend',
      text: '放下执念',
      description: '"冤冤相报何时了。"你选择放下仇恨，专注于大道',
      consequences: {
        immediate: '你来到父母坟前，最后磕了三个头',
        longTerm: '你将仇恨化为修炼的动力，修为突飞猛进',
        mindImpact: '放下执念，道心圆满',
        karmaChange: '了断一段因果'
      },
      hiddenEffects: {
        cultivation: 80,
        morality: 20,
        karmicDebt: 20,
        addKarma: { type: 'good', description: '放下仇恨' }
      }
    }
  ],
  weight: 50
}

// ==================== 道家事件 ====================

/**
 * 道家思想核心：
 * - 无为而治
 * - 逍遥自在
 * - 道法自然
 * - 上善若水
 * - 齐物论
 */

// 事件4：无为之治
export const taoist_wuwei: NewGameEvent = {
  id: 'taoist_wuwei',
  title: '无为之治',
  description: '你成为了一宗之主，面临一个抉择：宗门弟子之间争斗不断，有人建议你立下严刑峻法来约束他们。',
  background: '宗主大殿',
  choices: [
    {
      id: 'wuwei_dissolve_rules',
      text: '无为而治',
      description: '"我无为，而民自化。"你决定不立过多规矩，让弟子自行领悟',
      consequences: {
        immediate: '弟子们起初有些混乱，但慢慢开始自律',
        longTerm: '宗门虽然发展缓慢，但弟子们对你心服口服',
        mindImpact: '心境更加超然',
        karmaChange: '无形中积累功德'
      },
      hiddenEffects: {
        cultivation: 30,
        morality: 15,
        addKarma: { type: 'good', description: '无为而治' }
      }
    },
    {
      id: 'wuwei_strict_rules',
      text: '严刑峻法',
      description: '"乱世用重典。"你制定了严格的门规',
      consequences: {
        immediate: '宗门秩序立刻好转，弟子们不敢造次',
        longTerm: '虽然宗门强盛，但弟子们对你又敬又怕',
        mindImpact: '道心多了一分威严',
        karmaChange: '赏罚分明的因果'
      },
      hiddenEffects: {
        cultivation: 20,
        morality: 5,
        addKarma: { type: 'pending', description: '立下严规' }
      }
    },
    {
      id: 'wuwei_natural',
      text: '顺其自然',
      description: '"道法自然。"你选择因材施教，让弟子自己选择道路',
      consequences: {
        immediate: '有的弟子选择留下，有的选择离开',
        longTerm: '你的宗门虽然人数不多，但各个都是精英',
        mindImpact: '领悟了道的真谛',
        karmaChange: '与弟子们结下善缘'
      },
      hiddenEffects: {
        cultivation: 50,
        morality: 20,
        karmicDebt: 15,
        addKarma: { type: 'good', description: '因材施教' }
      }
    }
  ],
  weight: 45
}

// 事件5：逍遥游
export const taoist_freedom: NewGameEvent = {
  id: 'taoist_freedom',
  title: '逍遥游',
  description: '你收到仙界的邀请，可以提前飞升。但你在下界还有未了之事：一个是深爱的道侣，一个是未完成的大道之约。',
  background: '飞升台',
  choices: [
    {
      id: 'freedom_fly_alone',
      text: '独自飞升',
      description: '"天地不仁，以万物为刍狗。"大道面前，情感只是羁绊',
      consequences: {
        immediate: '你转身离去，留下道侣独自神伤',
        longTerm: '你成功飞升，但在仙界始终孤独',
        mindImpact: '斩断情丝，道心无垢',
        karmaChange: '欠下一段情债'
      },
      hiddenEffects: {
        cultivation: 100,
        morality: -15,
        karmicDebt: -10,
        addKarma: { type: 'evil', description: '舍弃道侣' }
      }
    },
    {
      id: 'freedom_stay_together',
      text: '留在下界',
      description: '"执子之手，与子偕老。"你选择了陪伴',
      consequences: {
        immediate: '你放弃了飞升的机会',
        longTerm: '你和道侣在下界度过了幸福的时光',
        mindImpact: '虽然修为停滞，但内心满足',
        karmaChange: '结下一段美满姻缘'
      },
      hiddenEffects: {
        cultivation: 20,
        charm: 10,
        karmicDebt: 15,
        addKarma: { type: 'good', description: '相伴终老' }
      }
    },
    {
      id: 'freedom_wait',
      text: '等待时机',
      description: '"事缓则圆。"你决定再等一段时间',
      consequences: {
        immediate: '你开始寻找两全其美的方法',
        longTerm: '你最终找到了带道侣一起飞升的方法',
        mindImpact: '道心更加圆润',
        karmaChange: '圆满解决'
      },
      hiddenEffects: {
        cultivation: 50,
        luck: 10,
        addKarma: { type: 'good', description: '寻得两全法' }
      }
    }
  ],
  weight: 40
}

// 事件6：道法自然
export const taoist_natural: NewGameEvent = {
  id: 'taoist_natural',
  title: '道法自然',
  description: '你发现一处遗迹，据说是上古仙人所留。遗迹中有两件宝物：一件可以瞬间提升修为，但会损害根基；一件可以夯实根基，但需要漫长时间修炼。',
  background: '上古遗迹',
  choices: [
    {
      id: 'natural_risky',
      text: '选择速成',
      description: '"有欲以观其徼。"你选择了速成之法',
      consequences: {
        immediate: '你的修为瞬间暴涨',
        longTerm: '根基受损，日后突破困难重重',
        mindImpact: '急于求成',
        karmaChange: '埋下隐患'
      },
      hiddenEffects: {
        cultivation: 150,
        morality: -10,
        addKarma: { type: 'pending', description: '根基受损' }
      }
    },
    {
      id: 'natural_steady',
      text: '选择稳扎稳打',
      description: '"无欲以观其妙。"你选择了夯实根基',
      consequences: {
        immediate: '你耐心地修炼，根基日益稳固',
        longTerm: '虽然起步慢，但后期突破如有神助',
        mindImpact: '道心稳固',
        karmaChange: '奠定了坚实的基础'
      },
      hiddenEffects: {
        cultivation: 50,
        morality: 10,
        addKarma: { type: 'good', description: '夯实根基' }
      }
    },
    {
      id: 'natural_observe',
      text: '只看不取',
      description: '"塞其兑，闭其门。"你选择只观看，不贪图',
      consequences: {
        immediate: '你细细体悟遗迹中的道韵',
        longTerm: '虽然没有宝物，但你领悟了道的真意',
        mindImpact: '悟性大增',
        karmaChange: '与道结缘'
      },
      hiddenEffects: {
        cultivation: 30,
        aptitude: 15,
        addKarma: { type: 'good', description: '悟道' }
      }
    }
  ],
  weight: 45
}

// ==================== 佛家事件 ====================

/**
 * 佛家思想核心：
 * - 因果报应
 * - 慈悲为怀
 * - 放下执着
 * - 缘起性空
 * - 众生平等
 */

// 事件7：慈悲为怀
export const buddhism_compassion: NewGameEvent = {
  id: 'buddhism_compassion',
  title: '慈悲为怀',
  description: '你遇到一只受伤的万年树妖。它曾杀过无数修士，但现在它愿意皈依佛门，求你饶它一命。杀掉它可以获取它的妖丹，大幅提升修为。',
  background: '山林深处',
  choices: [
    {
      id: 'compassion_kill',
      text: '除魔卫道',
      description: '"除恶务尽。"你举起了手中的剑',
      consequences: {
        immediate: '剑光闪过，树妖灰飞烟灭',
        longTerm: '你获得了妖丹，修为大涨',
        mindImpact: '道心更加坚定',
        karmaChange: '结下杀业'
      },
      hiddenEffects: {
        cultivation: 100,
        morality: 5,
        karmicDebt: -10,
        addKarma: { type: 'evil', description: '斩妖' }
      }
    },
    {
      id: 'compassion_spare',
      text: '慈悲为怀',
      description: '"放下屠刀，立地成佛。"你选择饶它一命',
      consequences: {
        immediate: '树妖感激涕零，发誓永不再杀生',
        longTerm: '树妖成为了你的护法',
        mindImpact: '慈悲之心大盛',
        karmaChange: '结下善缘'
      },
      hiddenEffects: {
        cultivation: 30,
        morality: 20,
        karmicDebt: 20,
        addKarma: { type: 'good', description: '放生树妖' }
      }
    },
    {
      id: 'compassion_subjugate',
      text: '收服为宠',
      description: '"众生皆可度化。"你决定收服它作为灵宠',
      consequences: {
        immediate: '你在树妖体内种下了禁制',
        longTerm: '树妖成为了你的助力',
        mindImpact: '多了一个羁绊',
        karmaChange: '收服妖宠'
      },
      hiddenEffects: {
        cultivation: 50,
        charm: 5,
        addKarma: { type: 'pending', description: '收服树妖' }
      }
    }
  ],
  weight: 45
}

// 事件8：放下执着
export const buddhism_let_go: NewGameEvent = {
  id: 'buddhism_let_go',
  title: '放下执着',
  description: '你修炼遇到了瓶颈，无论如何都无法突破。你知道问题所在：你心中有一个执念——找回转世的前世道侣。但这谈何容易？',
  background: '修炼洞府',
  choices: [
    {
      id: 'letgo_persist',
      text: '坚持寻找',
      description: '"只要功夫深，铁杵磨成针。"你决定继续寻找',
      consequences: {
        immediate: '你踏上了寻找之旅',
        longTerm: '你找到了转世的道侣，但因此错过了最佳修炼时机',
        mindImpact: '虽然修为不高，但问心无愧',
        karmaChange: '了结一段宿缘'
      },
      hiddenEffects: {
        cultivation: 30,
        charm: 15,
        addKarma: { type: 'good', description: '寻找转世恋人' }
      }
    },
    {
      id: 'letgo_give_up',
      text: '选择放下',
      description: '"缘聚缘散，皆是定数。"你决定放下这段感情',
      consequences: {
        immediate: '你长叹一声，将执念深深埋藏',
        longTerm: '你突破了瓶颈，修为大增',
        mindImpact: '放下执念，道心圆满',
        karmaChange: '斩断情丝'
      },
      hiddenEffects: {
        cultivation: 80,
        morality: 10,
        karmicDebt: 5,
        addKarma: { type: 'pending', description: '放下执念' }
      }
    },
    {
      id: 'letgo_middle',
      text: '随缘而定',
      description: '"谋事在人，成事在天。"你决定顺其自然',
      consequences: {
        immediate: '你不再刻意寻找，但也不会刻意忘记',
        longTerm: '某一天，道侣意外出现在你面前',
        mindImpact: '心境平和',
        karmaChange: '缘分天定'
      },
      hiddenEffects: {
        cultivation: 50,
        luck: 20,
        addKarma: { type: 'good', description: '随缘自在' }
      }
    }
  ],
  weight: 40
}

// 事件9：因果循环
export const buddhism_karma: NewGameEvent = {
  id: 'buddhism_karma',
  title: '因果循环',
  description: '你曾经杀过一个人，那人临死前诅咒你"终有一日，你也会尝到失去一切的滋味"。如今，那人的转世找到了你，要求你血债血偿。',
  background: '轮回台',
  choices: [
    {
      id: 'karma_atone',
      text: '偿命了债',
      description: '"杀人偿命，欠债还钱。"你决定以死谢罪',
      consequences: {
        immediate: '你束手就擒，任由对方处置',
        longTerm: '对方最终没有杀你，而是选择了原谅',
        mindImpact: '放下屠刀',
        karmaChange: '了断一段因果'
      },
      hiddenEffects: {
        lifespan: -20,
        morality: 30,
        karmicDebt: 30,
        addKarma: { type: 'good', description: '偿命了债' }
      }
    },
    {
      id: 'karma_resist',
      text: '奋力反抗',
      description: '"人为刀俎，我为鱼肉。"你选择了反抗',
      consequences: {
        immediate: '一场大战爆发',
        longTerm: '虽然你赢了，但结下了更深的仇怨',
        mindImpact: '杀心越来越重',
        karmaChange: '冤冤相报'
      },
      hiddenEffects: {
        cultivation: 50,
        morality: -20,
        karmicDebt: -20,
        addKarma: { type: 'evil', description: '再次杀人' }
      }
    },
    {
      id: 'karma_compensate',
      text: '补偿了事',
      description: '"冤家宜解不宜结。"你决定用其他方式补偿',
      consequences: {
        immediate: '你许诺保护对方一生',
        longTerm: '你们成为了最好的朋友',
        mindImpact: '化解仇怨',
        karmaChange: '化敌为友'
      },
      hiddenEffects: {
        cultivation: 20,
        morality: 15,
        karmicDebt: 15,
        addKarma: { type: 'good', description: '化解仇怨' }
      }
    }
  ],
  weight: 35
}

// ==================== 导出所有事件 ====================

export const PHILOSOPHICAL_EVENTS: Record<string, NewGameEvent> = {
  // 儒家
  confucian_justice,
  confucian_loyalty,
  confucian_self_cultivation,
  // 道家
  taoist_wuwei,
  taoist_freedom,
  taoist_natural,
  // 佛家
  buddhism_compassion,
  buddhism_let_go,
  buddhism_karma
}

// ==================== 工具函数 ====================

export function getPhilosophicalEvent(eventId: string): NewGameEvent | null {
  return PHILOSOPHICAL_EVENTS[eventId] || null
}

export function getRandomPhilosophicalEvent(): NewGameEvent {
  const events = Object.values(PHILOSOPHICAL_EVENTS)
  const totalWeight = events.reduce((sum, e) => sum + e.weight, 0)
  let random = Math.random() * totalWeight
  
  for (const event of events) {
    random -= event.weight
    if (random <= 0) return event
  }
  
  return events[0]
}
