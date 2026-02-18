import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { useRouter } from 'vue-router'
import type { 
  Character, 
  HiddenStats, 
  GameEvent, 
  Choice,
  EndingEvaluation,
  MindState,
  BirthType,
  SpiritRoot,
  Realm,
  Gender
} from '../types/game'
import { 
  calculateMindState, 
  calculateLifespanState, 
  generateRealmDescription 
} from '../types/game'

// ==================== 随机名字生成 ====================
const SURNAMES = ['李', '王', '张', '刘', '陈', '杨', '赵', '黄', '周', '吴', '徐', '孙', '胡', '朱', '高', '林', '何', '郭', '马', '罗']
const MALE_NAMES = ['子轩', '浩然', '天宇', '俊杰', '睿渊', '弘文', '哲瀚', '雨泽', '楷瑞', '建辉', '晋鹏', '天磊', '绍辉', '泽洋', '鑫磊', '鹏煊', '昊强', '伟宸', '博超', '君浩']
const FEMALE_NAMES = ['语嫣', '诗涵', '婉清', '若曦', '雨婷', '思涵', '梦琪', '忆柳', '之桃', '慕青', '问兰', '尔岚', '元香', '初夏', '沛菡', '傲珊', '曼文', '乐菱', '痴珊', '恨玉']

// ==================== 境界配置 ====================
const REALM_CONFIG: Record<Realm, { name: string; maxCultivation: number; lifespanBonus: number }> = {
  mortal: { name: '凡人', maxCultivation: 0, lifespanBonus: 0 },
  qi_refining: { name: '炼气', maxCultivation: 100, lifespanBonus: 20 },
  foundation: { name: '筑基', maxCultivation: 300, lifespanBonus: 50 },
  golden_core: { name: '金丹', maxCultivation: 800, lifespanBonus: 150 },
  nascent_soul: { name: '元婴', maxCultivation: 2000, lifespanBonus: 300 },
  spirit_sever: { name: '化神', maxCultivation: 5000, lifespanBonus: 500 },
  void_return: { name: '合体', maxCultivation: 12000, lifespanBonus: 800 },
  mahayana: { name: '大乘', maxCultivation: 30000, lifespanBonus: 1200 },
  immortal: { name: '真仙', maxCultivation: 99999, lifespanBonus: 9999 }
}

export const useGameStore = defineStore('game', () => {
  const router = useRouter()
  
  // ============ 状态 ============
  const character = ref<Character | null>(null)
  const hiddenStats = ref<HiddenStats | null>(null)
  const currentEvent = ref<GameEvent | null>(null)
  const ending = ref<EndingEvaluation | null>(null)
  const isGameOver = ref(false)
  const hasAcceptedWarning = ref(false) // 是否已接受内容警告
  
  // ============ 计算属性 ============
  const mindStateText = computed(() => {
    if (!character.value) return '未知'
    const states: Record<MindState, string> = {
      '清明': '心如明镜',
      '动摇': '道心微颤', 
      '蒙尘': '执念渐生',
      '破碎': '道心崩溃'
    }
    return states[character.value.mindState]
  })
  
  const realmDescription = computed(() => {
    if (!character.value || !hiddenStats.value) return ''
    return generateRealmDescription(character.value.realm, hiddenStats.value)
  })
  
  const lifespanText = computed(() => {
    if (!character.value) return ''
    const texts: Record<Character['lifespanState'], string> = {
      '充裕': '寿元充裕',
      '尚可': '寿元尚可',
      '紧迫': '寿元紧迫',
      '危急': '寿元将尽'
    }
    return texts[character.value.lifespanState]
  })
  
  const obsessionText = computed(() => {
    if (!character.value) return ''
    const obsessionMap: Record<string, string> = {
      '家人': '心系家人',
      '大道': '追求大道',
      '正义': '坚守正义',
      '力量': '渴求力量',
      '自由': '向往自由',
      '复仇': '执念复仇'
    }
    return obsessionMap[character.value.obsession] || character.value.obsession
  })
  
  // ============ 游戏初始化 ============
  
  const generateName = (gender: Gender) => {
    const surname = SURNAMES[Math.floor(Math.random() * SURNAMES.length)]
    const names = gender === 'male' ? MALE_NAMES : FEMALE_NAMES
    const name = names[Math.floor(Math.random() * names.length)]
    return surname + name
  }
  
  const generateBirth = (): { type: BirthType; desc: string } => {
    const rand = Math.random()
    if (rand < 0.05) return { type: 'royal', desc: '皇族后裔' }
    if (rand < 0.10) return { type: 'demon', desc: '魔道遗孤' }
    if (rand < 0.25) return { type: 'noble', desc: '修仙世家' }
    if (rand < 0.45) return { type: 'merchant', desc: '商贾之家' }
    if (rand < 0.70) return { type: 'commoner', desc: '寻常百姓' }
    return { type: 'orphan', desc: '流浪孤儿' }
  }
  
  const generateSpiritRoot = (): { type: SpiritRoot; desc: string; quality: number } => {
    const rand = Math.random()
    let type: SpiritRoot
    let desc: string
    let quality: number
    
    if (rand < 0.01) {
      type = 'mutant'
      desc = '变异灵根'
      quality = 100
    } else if (rand < 0.05) {
      const roots: SpiritRoot[] = ['gold', 'wood', 'water', 'fire', 'earth']
      type = roots[Math.floor(Math.random() * roots.length)]
      desc = '天灵根'
      quality = 90
    } else if (rand < 0.20) {
      const roots: SpiritRoot[] = ['gold', 'wood', 'water', 'fire', 'earth']
      type = roots[Math.floor(Math.random() * roots.length)]
      desc = '地灵根'
      quality = 70
    } else if (rand < 0.50) {
      type = 'none'
      desc = '伪灵根'
      quality = 40
    } else {
      type = 'none'
      desc = '杂灵根'
      quality = 25
    }
    
    return { type, desc, quality }
  }
  
  const generateInitialStats = (birthType: BirthType, spiritRootQuality: number) => {
    let aptitude = Math.floor(Math.random() * 30) + 20
    let luck = Math.floor(Math.random() * 30) + 20
    let charm = Math.floor(Math.random() * 30) + 20
    let lifespan = 80
    let morality = 0
    
    switch (birthType) {
      case 'royal':
        aptitude += 20
        luck += 10
        charm += 15
        lifespan += 20
        break
      case 'noble':
        aptitude += 15
        luck += 5
        lifespan += 10
        break
      case 'merchant':
        luck += 15
        charm += 10
        break
      case 'commoner':
        break
      case 'orphan':
        aptitude += 5
        luck -= 5
        lifespan -= 10
        break
      case 'demon':
        aptitude += 10
        luck -= 10
        morality = -30
        break
    }
    
    aptitude += Math.floor(spiritRootQuality / 5)
    lifespan += Math.floor(spiritRootQuality / 2)
    
    // 随机执念
    const obsessions = ['家人', '大道', '正义', '力量', '自由']
    const obsession = obsessions[Math.floor(Math.random() * obsessions.length)]
    
    return {
      aptitude: Math.min(100, aptitude),
      luck: Math.min(100, Math.max(1, luck)),
      charm: Math.min(100, Math.max(1, charm)),
      lifespan: Math.max(50, lifespan),
      morality,
      obsession
    }
  }
  
  const startNewGame = (gender: Gender) => {
    const name = generateName(gender)
    const birth = generateBirth()
    const spiritRoot = generateSpiritRoot()
    const stats = generateInitialStats(birth.type, spiritRoot.quality)
    
    const lifespan = stats.lifespan
    
    hiddenStats.value = {
      cultivation: 0,
      maxCultivation: 100,
      lifespan: lifespan,
      maxLifespan: lifespan,
      aptitude: stats.aptitude,
      luck: stats.luck,
      charm: stats.charm,
      morality: stats.morality,
      karmicDebt: 0
    }
    
    character.value = {
      id: Date.now().toString(),
      name,
      gender,
      birthType: birth.type,
      spiritRoot: spiritRoot.type,
      realm: 'mortal',
      realmDescription: '凡人之躯，尚未踏入仙途',
      lifespanState: '充裕',
      mindState: calculateMindState(hiddenStats.value),
      obsession: stats.obsession,
      karma: {
        good: [],
        evil: [],
        pending: []
      },
      age: 0,
      year: 1,
      eventHistory: [],
      achievements: []
    }
    
    isGameOver.value = false
    ending.value = null
    
    return {
      name,
      birthDesc: birth.desc,
      spiritRootDesc: spiritRoot.desc,
      ...stats
    }
  }
  
  // ============ 游戏逻辑 ============
  
  const applyChoice = (choice: Choice) => {
    if (!character.value || !hiddenStats.value) return
    
    const effects = choice.hiddenEffects
    
    // 应用数值效果
    if (effects.cultivation) {
      hiddenStats.value.cultivation = Math.max(0, 
        hiddenStats.value.cultivation + effects.cultivation
      )
    }
    if (effects.lifespan) {
      hiddenStats.value.lifespan += effects.lifespan
    }
    if (effects.aptitude) {
      hiddenStats.value.aptitude = Math.min(100, 
        Math.max(1, hiddenStats.value.aptitude + effects.aptitude)
      )
    }
    if (effects.luck) {
      hiddenStats.value.luck = Math.min(100, 
        Math.max(1, hiddenStats.value.luck + effects.luck)
      )
    }
    if (effects.charm) {
      hiddenStats.value.charm = Math.min(100, 
        Math.max(1, hiddenStats.value.charm + effects.charm)
      )
    }
    if (effects.morality) {
      hiddenStats.value.morality = Math.min(100, 
        Math.max(-100, hiddenStats.value.morality + effects.morality)
      )
    }
    if (effects.karmicDebt) {
      hiddenStats.value.karmicDebt += effects.karmicDebt
    }
    
    // 添加因果
    if (effects.addKarma) {
      const { type, description } = effects.addKarma
      character.value.karma[type].push(description)
    }
    
    // 检查突破
    checkBreakthrough()
    
    // 更新心境
    character.value.mindState = calculateMindState(hiddenStats.value)
    character.value.lifespanState = calculateLifespanState(hiddenStats.value)
    character.value.realmDescription = generateRealmDescription(
      character.value.realm, 
      hiddenStats.value
    )
    
    // 记录事件
    character.value.eventHistory.push(currentEvent.value?.id || '')
    
    // 推进时间
    advanceTime()
  }
  
  const checkBreakthrough = () => {
    if (!character.value || !hiddenStats.value) return false
    
    const currentRealm = character.value.realm
    const realms: Realm[] = ['mortal', 'qi_refining', 'foundation', 'golden_core', 'nascent_soul', 'spirit_sever', 'void_return', 'mahayana', 'immortal']
    const currentIndex = realms.indexOf(currentRealm)
    
    if (currentIndex === -1 || currentIndex === realms.length - 1) return false
    
    if (hiddenStats.value.cultivation >= hiddenStats.value.maxCultivation) {
      const nextRealm = realms[currentIndex + 1]
      const config = REALM_CONFIG[nextRealm]
      
      character.value.realm = nextRealm
      hiddenStats.value.maxCultivation = config.maxCultivation
      hiddenStats.value.maxLifespan += config.lifespanBonus
      hiddenStats.value.lifespan += config.lifespanBonus
      hiddenStats.value.cultivation = 0
      
      return true
    }
    
    return false
  }
  
  const advanceTime = (years: number = 1) => {
    if (!character.value || !hiddenStats.value) return
    
    character.value.year += years
    character.value.age += years
    hiddenStats.value.lifespan -= years
    
    // 自动修炼
    const cultivationGain = Math.floor(
      (hiddenStats.value.aptitude * 0.5 + Math.random() * 10) * years
    )
    hiddenStats.value.cultivation += cultivationGain
  }
  
  const checkGameOver = (): boolean => {
    if (!character.value || !hiddenStats.value) return false
    
    // 寿命耗尽
    if (hiddenStats.value.lifespan <= 0) {
      return true
    }
    
    // 飞升成仙
    if (character.value.realm === 'immortal') {
      return true
    }
    
    return false
  }
  
  const calculateEnding = (): EndingEvaluation => {
    if (!character.value || !hiddenStats.value) {
      return {
        type: 'unknown',
        title: '无名之辈',
        description: '你默默无闻地度过了这一生。',
        evaluations: {
          cultivation: '修为平平',
          mind: '心境普通',
          karma: '无善无恶',
          legacy: '未留痕迹',
          reputation: '后世无人记得'
        },
        finalAge: 0,
        finalYear: 0,
        finalRealm: 'mortal',
        finalMindState: '清明'
      } as EndingEvaluation
    }
    
    const c = character.value
    const h = hiddenStats.value
    
    // 基础评价
    let type: EndingEvaluation['type']
    let title: string
    let description: string
    
    // 根据多重维度决定结局
    const isImmortal = c.realm === 'immortal'
    const isEvil = h.morality <= -50
    const isGood = h.morality >= 50
    const hasLegacy = c.achievements.length > 0 || c.karma.good.length > 3
    
    if (isImmortal && isGood) {
      type = 'ascension'
      title = '飞升成仙'
      description = '你历尽千辛万苦，终于飞升成仙，证道长生！'
    } else if (isImmortal && isEvil) {
      type = 'demon_lord'
      title = '魔道至尊'
      description = '你以魔道之身突破桎梏，成为一代魔尊，威震三界！'
    } else if (c.mindState === '清明' && h.morality >= 80) {
      type = 'saint'
      title = '人间圣人'
      description = '你虽未飞升，但德行圆满，被后世尊为圣人，香火永传。'
    } else if (c.mindState === '破碎' && h.morality <= -80) {
      type = 'monster'
      title = '人间恶魔'
      description = '你堕入魔道，成为人间至恶，后世以你为戒。'
    } else if (c.karma.evil.length > c.karma.good.length && c.realm === 'mahayana') {
      type = 'demon_lord'
      title = '魔道至尊'
      description = '你统一魔道，成为一代魔尊，威震八方！'
    } else if (c.obsession === '家人' && hasLegacy) {
      type = 'dynasty'
      title = '修仙世家'
      description = '你建立了传承千年的修仙世家，子孙遍布天下。'
    } else if (c.mindState === '清明' && c.karma.good.length > 5) {
      type = 'hidden'
      title = '隐世高人'
      description = '你看破红尘，选择隐居山林，不问世事，但后世仍传颂你的传说。'
    } else if (c.age > 100 && c.realm === 'mortal' && h.aptitude >= 90) {
      type = 'enlightenment'
      title = '顿悟坐化'
      description = '虽未修仙，但你顿悟大道，含笑九泉，灵魂超脱。'
    } else {
      type = 'fallen'
      title = '道消身陨'
      description = '你的修为停留在' + REALM_CONFIG[c.realm].name + '期，终究未能突破，寿元耗尽。'
    }
    
    // 生成各维度评价
    const cultivationEval = h.cultivation > 5000 ? '修为通天' : 
                           h.cultivation > 1000 ? '修为高深' :
                           h.cultivation > 100 ? '修为有成' : '修为平平'
    
    const mindEval = c.mindState === '清明' ? '心如明镜' :
                    c.mindState === '动摇' ? '道心微颤' :
                    c.mindState === '蒙尘' ? '执念渐生' : '道心崩溃'
    
    const karmaEval = h.karmicDebt > 50 ? '善果累累' :
                     h.karmicDebt > 0 ? '善缘广结' :
                     h.karmicDebt > -50 ? '善恶参半' : '恶贯满盈'
    
    const legacyEval = hasLegacy ? '遗泽绵长' : '未留痕迹'
    
    const reputationEval = isGood ? '后世称颂' :
                          isEvil ? '后世唾骂' : '后世无人记得'
    
    ending.value = {
      type,
      title,
      description,
      evaluations: {
        cultivation: cultivationEval,
        mind: mindEval,
        karma: karmaEval,
        legacy: legacyEval,
        reputation: reputationEval
      },
      finalAge: c.age,
      finalYear: c.year,
      finalRealm: c.realm,
      finalMindState: c.mindState,
      totalEvents: c.eventHistory.length,
      goodKarmaCount: c.karma.good.length,
      evilKarmaCount: c.karma.evil.length
    }
    
    isGameOver.value = true
    return ending.value
  }
  
  const resetGame = () => {
    character.value = null
    hiddenStats.value = null
    currentEvent.value = null
    ending.value = null
    isGameOver.value = false
    hasAcceptedWarning.value = false
  }
  
  const acceptWarning = () => {
    hasAcceptedWarning.value = true
  }
  
  return {
    // 状态
    character,
    hiddenStats,
    currentEvent,
    ending,
    isGameOver,
    hasAcceptedWarning,
    
    // 计算属性
    mindStateText,
    realmDescription,
    lifespanText,
    obsessionText,
    
    // 方法
    startNewGame,
    applyChoice,
    checkBreakthrough,
    advanceTime,
    checkGameOver,
    calculateEnding,
    resetGame,
    acceptWarning
  }
})
