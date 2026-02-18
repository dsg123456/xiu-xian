// 旧版事件系统 - 临时保留以维持兼容性
// 新版事件系统请使用 deep.ts

export type GameEvent = any
export type Choice = any  
export type EventEffect = any

// ==================== 
// 事件树数据
// 每个事件包含多个选择，选择影响属性和下一事件
// ==================== 

export const EVENTS: Record<string, GameEvent> = {
  // ========== 第一章：初入修仙 ==========
  
  // 事件1：检测灵根
  'spirit_root_test': {
    id: 'spirit_root_test',
    title: '仙缘初现',
    description: '十岁那年，一位仙人路过村庄，发现你有灵根。',
    background: '测试灵根的场景',
    choices: [
      {
        id: 'test_accept',
        text: '跟随仙人',
        description: '接受仙人的邀请，前往宗门修炼',
        effects: { cultivation: 10, luck: 5 },
        nextEventId: 'sect_arrival'
      },
      {
        id: 'test_refuse',
        text: '留在村中',
        description: '拒绝修仙，陪伴家人',
        effects: { lifespan: -10, luck: -10 },
        nextEventId: 'village_life'
      },
      {
        id: 'test_bargain',
        text: '索要好处',
        description: '要求仙人先给些好处',
        effects: { cultivation: 5, reputation: -5 },
        nextEventId: 'sect_arrival'
      }
    ],
    weight: 100
  },
  
  // 事件2：抵达宗门
  'sect_arrival': {
    id: 'sect_arrival',
    title: '初入宗门',
    description: '你来到了青云宗，这里是修仙的起点。',
    background: '宗门山门',
    choices: [
      {
        id: 'arrival_humble',
        text: '虚心求学',
        description: '谦虚地向师兄师姐请教',
        effects: { cultivation: 15, aptitude: 2 },
        nextEventId: 'first_task'
      },
      {
        id: 'arrival_confident',
        text: '展示天赋',
        description: '主动展示自己的灵根资质',
        effects: { cultivation: 10, reputation: 5 },
        nextEventId: 'first_task'
      },
      {
        id: 'arrival_cautious',
        text: '观察学习',
        description: '先观察宗门规矩，不急于表现',
        effects: { cultivation: 8, luck: 3 },
        nextEventId: 'first_task'
      }
    ],
    weight: 90
  },
  
  // 事件3：第一个任务
  'first_task': {
    id: 'first_task',
    title: '初出茅庐',
    description: '师父让你去后山采集灵草。',
    background: '后山灵草园',
    choices: [
      {
        id: 'task_complete',
        text: '认真完成',
        description: '专心采集，不多拿也不少拿',
        effects: { cultivation: 20, reputation: 3 },
        nextEventId: 'fellow_disciple'
      },
      {
        id: 'task_extra',
        text: '多采一些',
        description: '偷偷多采集一些留作己用',
        effects: { cultivation: 30, reputation: -5 },
        nextEventId: 'fellow_disciple'
      },
      {
        id: 'task_lucky',
        text: '探索深处',
        description: '冒险进入后山深处寻找更好的灵草',
        effects: { cultivation: 40, luck: -5 },
        nextEventId: 'ancient_ruin'
      }
    ],
    weight: 85
  },
  
  // 事件4：同门之争
  'fellow_disciple': {
    id: 'fellow_disciple',
    title: '同门之争',
    description: '你的表现引起了同门的嫉妒，有人来找你麻烦。',
    background: '宗门练武场',
    choices: [
      {
        id: 'conflict_peace',
        text: '化解恩怨',
        description: '主动示好，化解矛盾',
        effects: { reputation: 10, charm: 3 },
        nextEventId: 'inner_sect_competition'
      },
      {
        id: 'conflict_fight',
        text: '武力解决',
        description: '用实力让对方闭嘴',
        effects: { cultivation: 15, reputation: -5 },
        nextEventId: 'inner_sect_competition'
      },
      {
        id: 'conflict_ignore',
        text: '置之不理',
        description: '专心修炼，不理会这些纷争',
        effects: { cultivation: 25, luck: -3 },
        nextEventId: 'inner_sect_competition'
      }
    ],
    weight: 80
  },
  
  // 事件5：宗门大比
  'inner_sect_competition': {
    id: 'inner_sect_competition',
    title: '宗门大比',
    description: '一年一度的宗门大比即将开始。',
    background: '宗门比武台',
    choices: [
      {
        id: 'competition_hidden',
        text: '隐藏实力',
        description: '不展露全部实力，保持低调',
        effects: { cultivation: 20, luck: 5 },
        nextEventId: 'secret_realm'
      },
      {
        id: 'competition_show',
        text: '全力以赴',
        description: '展现全部实力，争取名次',
        effects: { cultivation: 35, reputation: 10 },
        nextEventId: 'master_attention'
      },
      {
        id: 'competition_betray',
        text: '暗中使绊',
        description: '暗中给对手使绊子',
        effects: { cultivation: 30, reputation: -10 },
        nextEventId: 'secret_realm'
      }
    ],
    weight: 75
  },
  
  // ========== 第二章：江湖历练 ==========
  
  // 事件6：师尊关注
  'master_attention': {
    id: 'master_attention',
    title: '师尊青睐',
    description: '你的出色表现引起了师尊的注意。',
    background: '师尊洞府',
    choices: [
      {
        id: 'master_accept',
        text: '接受指导',
        description: '虚心接受师尊的亲自指导',
        effects: { cultivation: 50, aptitude: 5 },
        nextEventId: 'secret_realm'
      },
      {
        id: 'master_decline',
        text: '婉拒好意',
        description: '感谢师尊，但想靠自己修炼',
        effects: { cultivation: 30, luck: 10 },
        nextEventId: 'wandering_cultivator'
      },
      {
        id: 'master_scheme',
        text: '心怀戒备',
        description: '怀疑师尊另有目的，暗中调查',
        effects: { cultivation: 25, luck: -5 },
        nextEventId: 'sect_secret'
      }
    ],
    weight: 70
  },
  
  // 事件7：神秘秘境
  'secret_realm': {
    id: 'secret_realm',
    title: '神秘秘境',
    description: '宗门发现了一处上古秘境，决定派遣弟子探索。',
    background: '秘境入口',
    choices: [
      {
        id: 'realm_join',
        text: '主动请缨',
        description: '主动申请加入探索队伍',
        effects: { cultivation: 60, luck: -10 },
        nextEventId: 'ancient_treasure'
      },
      {
        id: 'realm_avoid',
        text: '避而远之',
        description: '这种危险的地方还是不去为妙',
        effects: { cultivation: 30, lifespan: 5 },
        nextEventId: 'peaceful_cultivation'
      },
      {
        id: 'realm_sneak',
        text: '暗中潜入',
        description: '悄悄跟随大部队潜入秘境',
        effects: { cultivation: 80, reputation: -15 },
        nextEventId: 'ancient_treasure'
      }
    ],
    weight: 65
  },
  
  // 事件8：上古遗迹（特殊分支）
  'ancient_ruin': {
    id: 'ancient_ruin',
    title: '上古遗迹',
    description: '你在后山深处意外发现了一处上古遗迹！',
    background: '古老遗迹',
    choices: [
      {
        id: 'ruin_explore',
        text: '深入探索',
        description: '冒险进入遗迹深处',
        effects: { cultivation: 100, luck: 10, lifespan: -5 },
        nextEventId: 'ancient_inheritance'
      },
      {
        id: 'ruin_report',
        text: '上报宗门',
        description: '立即上报宗门，寻求支援',
        effects: { cultivation: 50, reputation: 15 },
        nextEventId: 'master_attention'
      },
      {
        id: 'ruin_loot',
        text: '搜刮外围',
        description: '只在外围搜刮一些宝物就离开',
        effects: { cultivation: 40, luck: 5 },
        nextEventId: 'fellow_disciple'
      }
    ],
    weight: 40
  },
  
  // 事件9：上古传承
  'ancient_inheritance': {
    id: 'ancient_inheritance',
    title: '上古传承',
    description: '你在遗迹深处获得了一位上古大能的传承！',
    background: '传承之地',
    choices: [
      {
        id: 'inheritance_accept',
        text: '全盘接受',
        description: '接受完整的传承',
        effects: { cultivation: 200, aptitude: 10 },
        nextEventId: 'revenge_sect'
      },
      {
        id: 'inheritance_select',
        text: '选择性接受',
        description: '只接受适合自己的部分',
        effects: { cultivation: 120, luck: 5 },
        nextEventId: 'inner_demon'
      },
      {
        id: 'inheritance_share',
        text: '分享传承',
        description: '将传承分享给宗门',
        effects: { cultivation: 80, reputation: 30 },
        nextEventId: 'peaceful_cultivation'
      }
    ],
    weight: 30
  },
  
  // 事件10：平静修炼（正道分支）
  'peaceful_cultivation': {
    id: 'peaceful_cultivation',
    title: '静心修炼',
    description: '你选择了一条稳健的修炼之路。',
    background: '静室修炼',
    choices: [
      {
        id: 'peace_closed',
        text: '闭关苦修',
        description: '长期闭关，专注突破',
        effects: { cultivation: 80, lifespan: -5 },
        nextEventId: 'realm_breakthrough'
      },
      {
        id: 'peace_dual',
        text: '寻找道侣',
        description: '寻找一位道侣共同修炼',
        effects: { cultivation: 50, charm: 5, lifespan: 10 },
        nextEventId: 'dual_cultivation'
      },
      {
        id: 'peace_worldly',
        text: '入世修行',
        description: '下山历练，体验红尘',
        effects: { cultivation: 40, charm: 8, luck: 5 },
        nextEventId: 'worldly_tribulation'
      }
    ],
    weight: 60
  },
  
  // 事件11：流浪散修（独立分支）
  'wandering_cultivator': {
    id: 'wandering_cultivator',
    title: '独立修行',
    description: '你离开宗门，成为一名流浪散修。',
    background: '江湖路远',
    choices: [
      {
        id: 'wander_mercenary',
        text: '猎妖赚钱',
        description: '以猎杀妖兽换取修炼资源',
        effects: { cultivation: 60, luck: -5 },
        nextEventId: 'demon_encounter'
      },
      {
        id: 'wander_trade',
        text: '行商赚钱',
        description: '游走各地，经商赚钱',
        effects: { cultivation: 30, charm: 10, luck: 8 },
        nextEventId: 'merchant_opportunity'
      },
      {
        id: 'wander_secluded',
        text: '隐世苦修',
        description: '找一处僻静之地苦修',
        effects: { cultivation: 70, lifespan: -8 },
        nextEventId: 'reclusive_master'
      }
    ],
    weight: 50
  },
  
  // 事件12：心魔考验
  'inner_demon': {
    id: 'inner_demon',
    title: '心魔考验',
    description: '修为精进之际，心魔来袭！',
    background: '内心世界',
    choices: [
      {
        id: 'demon_fight',
        text: '正面迎战',
        description: '以道心对抗心魔',
        effects: { cultivation: 100, aptitude: 5 },
        nextEventId: 'realm_breakthrough'
      },
      {
        id: 'demon_suppress',
        text: '暂时压制',
        description: '暂时压制心魔，日后再战',
        effects: { cultivation: 40, luck: -5 },
        nextEventId: 'demon_cultivation'
      },
      {
        id: 'demon_embrace',
        text: '接纳心魔',
        description: '接纳心魔作为自己的力量',
        effects: { cultivation: 80, reputation: -20 },
        nextEventId: 'demon_lord_path'
      }
    ],
    weight: 55
  },
  
  // 事件13：突破瓶颈
  'realm_breakthrough': {
    id: 'realm_breakthrough',
    title: '突破瓶颈',
    description: '你感觉到突破的契机已到！',
    background: '突破之地',
    choices: [
      {
        id: 'breakthrough_force',
        text: '强行突破',
        description: '不顾一切强行突破',
        effects: { cultivation: 50 },
        nextEventId: 'higher_realm'
      },
      {
        id: 'breakthrough_pill',
        text: '服用丹药',
        description: '服用辅助突破的丹药',
        effects: { cultivation: 30, lifespan: -5 },
        nextEventId: 'higher_realm'
      },
      {
        id: 'breakthrough_wait',
        text: '等待时机',
        description: '继续积蓄，等待最佳时机',
        effects: { cultivation: 20, lifespan: 5 },
        nextEventId: 'peaceful_cultivation'
      }
    ],
    weight: 70
  },
  
  // 事件14：魔道诱惑
  'demon_cultivation': {
    id: 'demon_cultivation',
    title: '魔道诱惑',
    description: '有人向你推荐更快的修炼方法...',
    background: '神秘洞府',
    choices: [
      {
        id: 'demon_resist',
        text: '坚决拒绝',
        description: '坚守正道，拒绝魔道功法',
        effects: { cultivation: 20, reputation: 10 },
        nextEventId: 'realm_breakthrough'
      },
      {
        id: 'demon_learn',
        text: '借鉴参考',
        description: '只借鉴其中有益的部分',
        effects: { cultivation: 60, reputation: -5 },
        nextEventId: 'higher_realm'
      },
      {
        id: 'demon_practice',
        text: '修炼魔功',
        description: '直接修炼魔道功法',
        effects: { cultivation: 100, reputation: -30 },
        nextEventId: 'demon_lord_path'
      }
    ],
    weight: 45
  },
  
  // 事件15：高境界之路
  'higher_realm': {
    id: 'higher_realm',
    title: '更上层楼',
    description: '你的修为达到了新的境界，面临新的选择。',
    background: '高山之巅',
    choices: [
      {
        id: 'higher_sect',
        text: '建立宗门',
        description: '开宗立派，广收门徒',
        effects: { reputation: 20, charm: 5 },
        nextEventId: 'sect_management'
      },
      {
        id: 'higher_explore',
        text: '探索未知',
        description: '前往未知之地探险',
        effects: { cultivation: 80, luck: 10 },
        nextEventId: 'mystic_treasure'
      },
      {
        id: 'higher_ascend',
        text: '准备飞升',
        description: '全力准备飞升上界',
        effects: { cultivation: 150 },
        nextEventId: 'ascension_tribulation'
      }
    ],
    weight: 50
  },
  
  // 事件16：魔道之路
  'demon_lord_path': {
    id: 'demon_lord_path',
    title: '魔道之路',
    description: '你已踏上魔道，与正道势不两立。',
    background: '魔道圣地',
    choices: [
      {
        id: 'demon_unify',
        text: '统一魔道',
        description: '统一各方魔道势力',
        effects: { reputation: -30, cultivation: 100 },
        nextEventId: 'demon_battle'
      },
      {
        id: 'demon_destroy',
        text: '屠戮正道',
        description: '四处屠杀正道修士',
        effects: { reputation: -50, cultivation: 120 },
        nextEventId: 'heavenly_punishment'
      },
      {
        id: 'demon_redeem',
        text: '暗中救赎',
        description: '虽修魔道，但暗中行善',
        effects: { reputation: 10, luck: 5 },
        nextEventId: 'redemption_path'
      }
    ],
    weight: 35
  },
  
  // 事件17：飞升大劫
  'ascension_tribulation': {
    id: 'ascension_tribulation',
    title: '飞升大劫',
    description: '天劫降临，这是飞升前的最后一关！',
    background: '九天雷劫',
    choices: [
      {
        id: 'tribulation_face',
        text: '直面天劫',
        description: '以修为硬抗天劫',
        effects: { cultivation: 200 },
        nextEventId: 'ascension'
      },
      {
        id: 'tribulation_treasure',
        text: '借助法宝',
        description: '使用各种法宝抵挡',
        effects: { cultivation: 150, luck: 10 },
        nextEventId: 'ascension'
      },
      {
        id: 'tribulation_flee',
        text: '暂避锋芒',
        description: '暂时躲避，日后再渡',
        effects: { cultivation: 50, lifespan: -20 },
        nextEventId: 'higher_realm'
      }
    ],
    weight: 25
  },
  
  // 事件18：村庄生活（凡人分支）
  'village_life': {
    id: 'village_life',
    title: '平淡生活',
    description: '你选择了平凡人的生活，在村中安家。',
    background: '村庄田野',
    choices: [
      {
        id: 'village_farmer',
        text: '务农为生',
        description: '过着朴实的农家生活',
        effects: { lifespan: 20 },
        nextEventId: 'village_elder'
      },
      {
        id: 'village_regret',
        text: '后悔不已',
        description: '时常后悔当初的选择',
        effects: { luck: -10 },
        nextEventId: 'late_cultivation'
      },
      {
        id: 'village_enlighten',
        text: '悟道于凡',
        description: '在平凡生活中悟道',
        effects: { aptitude: 15 },
        nextEventId: 'enlightenment_death'
      }
    ],
    weight: 30
  },
  
  // 事件19：晚年修仙
  'late_cultivation': {
    id: 'late_cultivation',
    title: '暮年求道',
    description: '年过半百，你决定重新踏上修仙之路。',
    background: '破旧道观',
    choices: [
      {
        id: 'late_persist',
        text: '矢志不渝',
        description: '即便起步已晚，也要坚持到底',
        effects: { cultivation: 30, lifespan: -10 },
        nextEventId: 'late_breakthrough'
      },
      {
        id: 'late_accept',
        text: '接受命运',
        description: '修仙之路已断，接受凡人命运',
        effects: { lifespan: 10 },
        nextEventId: 'village_elder'
      },
      {
        id: 'late_dark',
        text: '邪道速成',
        description: '修炼邪道功法，速成功法',
        effects: { cultivation: 80, reputation: -40, lifespan: -30 },
        nextEventId: 'demon_lord_path'
      }
    ],
    weight: 20
  },
  
  // 事件20：双修道侣
  'dual_cultivation': {
    id: 'dual_cultivation',
    title: '双修道侣',
    description: '你找到了一位志同道合的道侣。',
    background: '月下花前',
    choices: [
      {
        id: 'dual_love',
        text: '真心相爱',
        description: '与道侣真心相爱，共同进步',
        effects: { cultivation: 60, charm: 5, lifespan: 20 },
        nextEventId: 'family_cultivation'
      },
      {
        id: 'dual_benefit',
        text: '互利互惠',
        description: '只是修炼上的合作伙伴',
        effects: { cultivation: 40, luck: 5 },
        nextEventId: 'betrayal_risk'
      },
      {
        id: 'dual_sacrifice',
        text: '牺牲伴侣',
        description: '利用道侣突破瓶颈',
        effects: { cultivation: 100, reputation: -25 },
        nextEventId: 'inner_demon'
      }
    ],
    weight: 40
  },
  
  // 事件21：家族修仙
  'family_cultivation': {
    id: 'family_cultivation',
    title: '修仙家族',
    description: '你和道侣建立了修仙家族，子孙满堂。',
    background: '家族庄园',
    choices: [
      {
        id: 'family_expand',
        text: '开枝散叶',
        description: '大力发展家族势力',
        effects: { reputation: 15, charm: 5 },
        nextEventId: 'dynasty_establish'
      },
      {
        id: 'family_focus',
        text: '专注修炼',
        description: '让子孙打理事务，自己专心修炼',
        effects: { cultivation: 80 },
        nextEventId: 'higher_realm'
      },
      {
        id: 'family_seclude',
        text: '隐世避尘',
        description: '带领家族隐世避尘',
        effects: { cultivation: 50, lifespan: 10 },
        nextEventId: 'reclusive_master'
      }
    ],
    weight: 35
  },
  
  // 事件22：建立王朝
  'dynasty_establish': {
    id: 'dynasty_establish',
    title: '王朝之主',
    description: '你的家族势力庞大，可以建立王朝了。',
    background: '皇宫大殿',
    choices: [
      {
        id: 'dynasty_immortal',
        text: '修仙皇朝',
        description: '建立修仙皇朝，统御万民',
        effects: { reputation: 30, cultivation: 50 },
        nextEventId: 'immortal_emperor'
      },
      {
        id: 'dynasty_mortal',
        text: '凡间王朝',
        description: '只建立凡间王朝，不干涉修仙界',
        effects: { reputation: 10, lifespan: 30 },
        nextEventId: 'village_elder'
      },
      {
        id: 'dynasty_abdicate',
        text: '禅让退位',
        description: '将王位传给子孙，自己继续修仙',
        effects: { cultivation: 60, reputation: 5 },
        nextEventId: 'higher_realm'
      }
    ],
    weight: 25
  }
}

// ==================== 
// 特殊结局事件
// ==================== 

// 飞升
export const ASCENSION_EVENT: GameEvent = {
  id: 'ascension',
  title: '飞升仙界',
  description: '你成功渡过天劫，羽化登仙！',
  background: '仙界之门',
  choices: [],
  weight: 0
}

// 获取下一个事件
export function getNextEvent(currentEventId: string, choiceId: string): GameEvent | null {
  const currentEvent = EVENTS[currentEventId]
  if (!currentEvent) return null
  
  const choice = currentEvent.choices.find((c: any) => c.id === choiceId)
  if (!choice || !choice.nextEventId) return null
  
  const nextEvent = EVENTS[choice.nextEventId]
  return nextEvent || null
}

// 获取初始事件
export function getInitialEvent(): GameEvent {
  return EVENTS['spirit_root_test']
}

// 获取随机事件（用于补充）
export function getRandomEvent(excludeIds: string[]): GameEvent | null {
  const availableEvents = Object.values(EVENTS).filter(
    event => !excludeIds.includes(event.id) && event.weight > 0
  )
  
  if (availableEvents.length === 0) return null
  
  const totalWeight = availableEvents.reduce((sum, event) => sum + event.weight, 0)
  let random = Math.random() * totalWeight
  
  for (const event of availableEvents) {
    random -= event.weight
    if (random <= 0) return event
  }
  
  return availableEvents[0]
}
