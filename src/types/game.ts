/**
 * 完整的模块化类型定义
 * 这些类型独立于UI，方便后续接入AI生成
 */

// ==================== 基础类型 ====================

export type Gender = 'male' | 'female'

export type SpiritRoot = 
  | 'gold'      // 金
  | 'wood'      // 木  
  | 'water'     // 水
  | 'fire'      // 火
  | 'earth'     // 土
  | 'mutant'    // 变异
  | 'none'      // 无/伪灵根

export type BirthType = 
  | 'royal'     // 皇族
  | 'noble'     // 世家
  | 'merchant'  // 商贾
  | 'commoner'  // 百姓
  | 'orphan'    // 孤儿
  | 'demon'     // 魔裔

// 修炼境界
export type Realm = 
  | 'mortal'        // 凡人
  | 'qi_refining'   // 炼气
  | 'foundation'    // 筑基
  | 'golden_core'   // 金丹
  | 'nascent_soul'  // 元婴
  | 'spirit_sever'  // 化神
  | 'void_return'   // 合体
  | 'mahayana'      // 大乘
  | 'immortal'      // 真仙

// 心境状态（对玩家可见的描述）
export type MindState = 
  | '清明'   // 道德纯净
  | '动摇'   // 道心微颤
  | '蒙尘'   // 道德模糊
  | '破碎'   // 道心崩溃

// ==================== 角色类型 ====================

export interface Character {
  id: string
  name: string
  gender: Gender
  birthType: BirthType
  spiritRoot: SpiritRoot
  realm: Realm
  realmDescription: string      // "金丹初成，法力初显"
  
  // 寿命状态
  lifespanState: '充裕' | '尚可' | '紧迫' | '危急'
  
  // 问心系统（对玩家可见）
  mindState: MindState
  obsession: string         // 执念："家人"、"大道"、"正义"等
  
  // 因果记录
  karma: {
    good: string[]      // 积累的善行
    evil: string[]      // 犯下的恶行
    pending: string[]   // 悬而未决的因果
  }
  
  // 经历
  age: number
  year: number
  eventHistory: string[]
  achievements: string[]
}

// 隐藏数值（仅内部计算用）
export interface HiddenStats {
  cultivation: number      // 修为值
  maxCultivation: number   // 当前境界上限
  lifespan: number         // 剩余寿命
  maxLifespan: number      // 最大寿命
  
  // 天赋（1-100）
  aptitude: number   // 悟性
  luck: number       // 气运
  charm: number      // 魅力
  
  // 道德（-100到100）
  morality: number
  
  // 因果债（正数=善业，负数=恶业）
  karmicDebt: number
}

// ==================== 事件类型 ====================

/**
 * 事件后果（对玩家显示的文字）
 */
export interface ChoiceConsequences {
  immediate: string      // 立即发生的："你感到体内灵力涌动"
  longTerm: string       // 长期伏笔："多年后回想..."
  mindImpact: string     // 对本心的影响："你的道心更加坚定"
  karmaChange: string    // 因果变化："结下一段善缘"
}

/**
 * 隐藏效果（仅内部计算）
 */
export interface HiddenEffects {
  cultivation?: number
  lifespan?: number
  aptitude?: number
  luck?: number
  charm?: number
  morality?: number
  karmicDebt?: number
  
  // 特殊效果
  changeMindState?: MindState
  addKarma?: {
    type: 'good' | 'evil' | 'pending'
    description: string
  }
  unlockEvent?: string
  addAchievement?: string
}

/**
 * 前置条件（基于历史选择，而非数值）
 */
export interface TriggerCondition {
  minYear?: number
  maxYear?: number
  mindState?: MindState[]
  requiredKarma?: string[]        // 需要拥有某因果
  notHasKarma?: string[]     // 不能拥有某因果
  completedEvents?: string[] // 需要完成的事件
}

/**
 * 选择选项
 */
export interface Choice {
  id: string
  text: string                    // 选项标题："随仙人而去"
  description: string             // 详细描述
  consequences: ChoiceConsequences // 玩家感受
  hiddenEffects: HiddenEffects   // 隐藏的数值效果
  
  // 前置条件（基于历史选择）
  requires?: {
    mindState?: MindState[]
    obsession?: string[]
    hasKarma?: string[]
    notHasKarma?: string[]
    completedEvents?: string[]
  }
}

/**
 * 游戏事件
 */
export interface GameEvent {
  id: string
  title: string
  description: string
  background: string        // 场景描述
  
  choices: Choice[]
  
  // 触发条件
  triggerCondition?: TriggerCondition
  
  // 权重（用于随机选择）
  weight: number
  
  // 是否一次性事件
  oneTime?: boolean
}

// ==================== 结局类型 ====================

export type EndingType = 
  | 'ascension'      // 飞升成仙
  | 'demon_lord'     // 魔道至尊
  | 'hidden'         // 隐居避世
  | 'fallen'         // 道消身陨
  | 'enlightenment'  // 顿悟坐化
  | 'dynasty'        // 王朝之主
  | 'betrayal'       // 被背叛而死
  | 'unknown'        // 默默无闻
  | 'saint'          // 人间圣人
  | 'monster'        // 人间恶魔

/**
 * 结局评价维度
 */
export interface EndingEvaluation {
  type: EndingType
  title: string
  description: string
  
  // 各维度评价
  evaluations: {
    cultivation: string    // 修为评价
    mind: string           // 心境评价
    karma: string          // 因果评价
    legacy: string         // 遗泽评价
    reputation: string     // 后世评价
  }
  
  // 最终状态
  finalAge: number
  finalYear: number
  finalRealm: Realm
  finalMindState: MindState
  
  // 统计数据
  totalEvents: number
  goodKarmaCount: number
  evilKarmaCount: number
}

// ==================== 模块接口 ====================

/**
 * 事件生成器接口
 * 方便后续替换为AI实现
 */
export interface IEventGenerator {
  generateEvent(context: {
    character: Character
    hiddenStats: HiddenStats
    history: string[]
  }): GameEvent | null
  
  generateEnding(context: {
    character: Character
    hiddenStats: HiddenStats
    karma: Character['karma']
  }): EndingEvaluation
}

/**
 * 预设事件生成器（当前实现）
 */
export class PresetEventGenerator implements IEventGenerator {
  generateEvent(context: any): GameEvent | null {
    // 从预设库中选择合适的事件
    // 后续可替换为AI实现
    return null
  }
  
  generateEnding(context: any): EndingEvaluation {
    // 计算结局
    return {} as EndingEvaluation
  }
}

// ==================== 工具函数 ====================

/**
 * 根据隐藏数值计算心境状态
 */
export function calculateMindState(stats: HiddenStats): MindState {
  if (stats.morality >= 50) return '清明'
  if (stats.morality >= 20) return '动摇'
  if (stats.morality >= -20) return '蒙尘'
  return '破碎'
}

/**
 * 根据隐藏数值计算寿命状态
 */
export function calculateLifespanState(stats: HiddenStats): Character['lifespanState'] {
  const ratio = stats.lifespan / stats.maxLifespan
  if (ratio >= 0.7) return '充裕'
  if (ratio >= 0.4) return '尚可'
  if (ratio >= 0.2) return '紧迫'
  return '危急'
}

/**
 * 生成境界描述
 */
export function generateRealmDescription(realm: Realm, stats: HiddenStats): string {
  const descriptions: Record<Realm, string[]> = {
    mortal: ['凡人之躯，尚未踏入仙途'],
    qi_refining: ['炼气初成，可吐纳天地灵气'],
    foundation: ['筑基成功，奠定大道根基'],
    golden_core: ['金丹初凝，法力浑厚'],
    nascent_soul: ['元婴已成，可神游物外'],
    spirit_sever: ['化神境界，触摸天地法则'],
    void_return: ['合体大乘，身与道合'],
    mahayana: ['大乘圆满，半步飞升'],
    immortal: ['真仙之体，与天地同寿']
  }
  
  const realmDesc = descriptions[realm]
  // 根据修为进度选择不同描述
  const progress = stats.cultivation / stats.maxCultivation
  if (progress < 0.3) return realmDesc[0] || realmDesc[realmDesc.length - 1]
  if (progress < 0.7) return realmDesc[1] || realmDesc[realmDesc.length - 1]
  return realmDesc[realmDesc.length - 1]
}
