<template>
  <div class="event-view">
    <!-- 内容警告 -->
    <ContentWarning />
    
    <div v-if="store.hasAcceptedWarning" class="event-content pixel-container">
      <!-- 问心状态栏 - 无具体数值 -->
      <div class="mind-status-bar">
        <div class="mind-item">
          <span class="pixel-tag">{{ store.character?.name }}</span>
        </div>
        <div class="mind-item">
          <span class="pixel-tag pixel-tag-primary">{{ store.realmDescription }}</span>
        </div>
        <div class="mind-item">
          <span class="pixel-tag" :class="mindStateClass">{{ store.mindStateText }}</span>
        </div>
        <div class="mind-item">
          <span class="pixel-tag">{{ store.lifespanText }}</span>
        </div>
      </div>

      <!-- 执念显示 -->
      <div class="obsession-bar">
        <span class="obsession-label">执念：</span>
        <span class="obsession-value">{{ store.obsessionText }}</span>
      </div>

      <!-- 因果记录 -->
      <div v-if="hasKarma" class="karma-section pixel-card mt-2">
        <h3 class="karma-title">因果录</h3>
        <div class="karma-list">
          <div v-for="(item, index) in recentKarma" :key="index" class="karma-item" :class="item.type">
            {{ item.text }}
          </div>
        </div>
      </div>

      <!-- 事件场景 -->
      <div v-if="currentEvent" class="event-section pixel-card mt-2">
        <div class="event-year">
          <span class="pixel-title-small">第 {{ store.character?.year }} 年</span>
        </div>

        <h2 class="event-title">{{ currentEvent.title }}</h2>
        
        <div class="event-description">
          <p>{{ currentEvent.description }}</p>
        </div>

        <!-- 选择列表 - 无数值预览 -->
        <div class="choices-section">
          <div 
            v-for="choice in currentEvent.choices" 
            :key="choice.id"
            class="choice-card"
            @click="selectChoice(choice)"
          >
            <h3 class="choice-title">{{ choice.text }}</h3>
            <p class="choice-desc">{{ choice.description }}</p>
          </div>
        </div>
      </div>

      <!-- 选择确认弹窗 -->
      <div v-if="selectedChoice" class="modal-overlay" @click="cancelChoice">
        <div class="modal-content pixel-dialog" @click.stop>
          <h2 class="pixel-title-small text-center">问心</h2>
          <p class="text-center mt-2">你确定要"{{ selectedChoice.text }}"吗？</p>
          <p class="text-center text-muted">此选择将影响你的道心</p>
          
          <div class="modal-actions mt-3">
            <button class="pixel-btn" @click="cancelChoice">再思量</button>
            <button class="pixel-btn pixel-btn-primary" @click="confirmChoice">问心无愧</button>
          </div>
        </div>
      </div>

      <!-- 结果展示 - 文字描述而非数值 -->
      <div v-if="showResult" class="modal-overlay">
        <div class="modal-content pixel-dialog result-dialog">
          <h2 class="pixel-title-small text-center">{{ resultTitle }}</h2>
          
          <div class="result-content">
            <p class="result-immediate">{{ resultConsequences.immediate }}</p>
            <p class="result-mind">{{ resultConsequences.mindImpact }}</p>
            <p v-if="resultConsequences.karmaChange" class="result-karma">
              {{ resultConsequences.karmaChange }}
            </p>
          </div>

          <div v-if="showBreakthrough" class="breakthrough-notice">
            <p class="text-glow">🎉 境界突破！</p>
            <p>{{ store.realmDescription }}</p>
          </div>

          <button class="pixel-btn pixel-btn-primary mt-3" @click="continueGame">
            继续
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useGameStore } from '../stores/game'
import type { GameEvent, Choice, ChoiceConsequences } from '../types/game'
import ContentWarning from '../components/ContentWarning.vue'
import { 
  PHILOSOPHICAL_EVENTS
} from '../stores/events/philosophical'
import {
  DARK_EVENTS
} from '../stores/events/dark'
import {
  getNextEvent as getOldNextEvent
} from '../stores/events/index'

const router = useRouter()
const store = useGameStore()

const currentEvent = ref<GameEvent | null>(null)
const selectedChoice = ref<Choice | null>(null)
const showResult = ref(false)
const resultConsequences = ref<ChoiceConsequences>({
  immediate: '',
  longTerm: '',
  mindImpact: '',
  karmaChange: ''
})
const resultTitle = ref('')
const showBreakthrough = ref(false)

// 计算属性
const mindStateClass = computed(() => {
  if (!store.character) return ''
  const state = store.character.mindState
  if (state === '清明') return 'pixel-tag-success'
  if (state === '破碎') return 'pixel-tag-danger'
  return ''
})

const hasKarma = computed(() => {
  if (!store.character) return false
  const k = store.character.karma
  return k.good.length > 0 || k.evil.length > 0 || k.pending.length > 0
})

const recentKarma = computed(() => {
  if (!store.character) return []
  const k = store.character.karma
  const items: { type: string; text: string }[] = []
  
  k.good.slice(-3).forEach(item => items.push({ type: 'good', text: '善因：' + item }))
  k.evil.slice(-3).forEach(item => items.push({ type: 'evil', text: '恶因：' + item }))
  k.pending.slice(-2).forEach(item => items.push({ type: 'pending', text: '未了：' + item }))
  
  return items.slice(-5) // 只显示最近5条
})

const selectChoice = (choice: Choice) => {
  selectedChoice.value = choice
}

const cancelChoice = () => {
  selectedChoice.value = null
}

const confirmChoice = () => {
  if (!selectedChoice.value || !currentEvent.value) return
  
  const choice = selectedChoice.value
  
  // 应用选择效果
  store.applyChoice(choice)
  
  // 显示结果
  resultConsequences.value = choice.consequences
  resultTitle.value = '心境变化'
  showBreakthrough.value = store.checkBreakthrough()
  showResult.value = true
  selectedChoice.value = null
}

const continueGame = () => {
  showResult.value = false
  resultConsequences.value = { immediate: '', longTerm: '', mindImpact: '', karmaChange: '' }
  showBreakthrough.value = false
  
  // 检查游戏是否结束
  if (store.checkGameOver()) {
    store.calculateEnding()
    router.push('/ending')
    return
  }
  
  // 获取下一个事件
  const nextEvent = getNextRealEvent(currentEvent.value?.id || '')
  currentEvent.value = nextEvent || createPlaceholderEvent()
}

// 获取下一个真实事件
const getNextRealEvent = (currentEventId: string): GameEvent | null => {
  // 检查哲学事件
  const philosophicalEvents = Object.values(PHILOSOPHICAL_EVENTS)
  const philosophicalIds = Object.keys(PHILOSOPHICAL_EVENTS)
  
  // 如果上一个事件是哲学事件，有概率继续哲学事件
  if (philosophicalIds.includes(currentEventId)) {
    const random = Math.random()
    if (random < 0.6) {
      const philEvents = Object.values(PHILOSOPHICAL_EVENTS)
      return philEvents[Math.floor(Math.random() * philEvents.length)]
    }
  }
  
  // 检查道德值决定事件类型
  if (!store.character || !store.hiddenStats) return null
  
  const morality = store.hiddenStats.morality
  
  // 根据道德值决定下一事件类型
  // 道德高：哲学事件概率高
  // 道德中：随机事件
  // 道德低：黑暗事件概率高
  
  let eventsToUse: GameEvent[]
  
  if (morality >= 60) {
    // 正道：哲学事件为主
    const philosophicalProb = 0.6
    const random = Math.random()
    if (random < philosophicalProb) {
      eventsToUse = philosophicalEvents
    } else {
      eventsToUse = [...philosophicalEvents]
      // 添加一些黑暗事件
      const darkEvents = Object.values(DARK_EVENTS)
      eventsToUse = [...eventsToUse, ...darkEvents.slice(0, 2)]
    }
  } else if (morality >= 20) {
    // 中立：随机平衡
    const philEvents = Object.values(PHILOSOPHICAL_EVENTS)
    const darkEvents = Object.values(DARK_EVENTS)
    eventsToUse = [...philEvents, ...darkEvents.slice(0, 1)]
  } else {
    // 邪道：黑暗事件为主
    const philosophicalProb = 0.2
    const darkProb = 0.6
    const random = Math.random()
    if (random < philosophicalProb) {
      eventsToUse = philosophicalEvents
    } else if (random < philosophicalProb + darkProb) {
      eventsToUse = [...philosophicalEvents.slice(0, 2), ...Object.values(DARK_EVENTS)]
    } else {
      eventsToUse = Object.values(DARK_EVENTS).slice(0, 3)
    }
  }
  
  if (eventsToUse.length === 0) return null
  
  // 排除已完成的事件
  const availableEvents = eventsToUse.filter(event => 
    !store.character?.eventHistory.includes(event.id)
  )
  
  if (availableEvents.length === 0) return null
  
  // 随机选择一个
  const random = Math.random() * availableEvents.length
  return availableEvents[Math.floor(random)]
}

const createPlaceholderEvent = (): GameEvent => {
  // 如果没有可用事件，返回一个通用事件
  return {
    id: 'universal_' + Date.now(),
    title: '岁月流逝',
    description: '时光荏苒，又是一年过去了。你在修炼、游历、感悟中度过了...',
    background: '时光流转',
    choices: [
      {
        id: 'continue_cultivate',
        text: '继续修炼',
        description: '专注修炼，不问外事',
        consequences: {
          immediate: '你感到体内灵力稳步提升',
          longTerm: '岁月不饶人，你的修为在稳步前进',
          mindImpact: '道心愈加坚定',
          karmaChange: '积累修行'
        },
        hiddenEffects: { cultivation: 40 }
      },
      {
        id: 'continue_wander',
        text: '继续游历',
        description: '走出洞府，看看外面的世界',
        consequences: {
          immediate: '你走在凡间，感受红尘',
          longTerm: '红尘中的种种让你对修行有了新的理解',
          mindImpact: '你的心境愈加平和',
          karmaChange: '结下尘缘'
        },
        hiddenEffects: { cultivation: 30, charm: 5, luck: 3, morality: 2 }
      },
      {
        id: 'continue_ponder',
        text: '静坐感悟',
        description: '停下来思考人生与大道',
        consequences: {
          immediate: '你静坐良久，思绪万千',
          longTerm: '偶尔的停顿反而让你有了新的感悟',
          mindImpact: '心境变得更加通透',
          karmaChange: '顿悟天机'
        },
        hiddenEffects: { cultivation: 20, morality: 5, aptitude: 3 }
      }
    ],
    weight: 100
  }
}

onMounted(() => {
  if (!store.character) {
    router.push('/')
    return
  }
  
  // 加载初始事件
  // 检查是否有未完成的历史事件
  const availablePhilosophical = Object.values(PHILOSOPHICAL_EVENTS).filter(e => 
    !store.character?.eventHistory.includes(e.id)
  )
  
  const availableDark = Object.values(DARK_EVENTS).filter(e => 
    !store.character?.eventHistory.includes(e.id)
  )
  
  // 如果有可用事件，选择一个
  if (availablePhilosophical.length > 0 || availableDark.length > 0) {
    currentEvent.value = getNextRealEvent('start')
  } else {
    // 所有事件都已完成
    currentEvent.value = createPlaceholderEvent()
  }
})

onMounted(() => {
  if (!store.character) {
    router.push('/')
    return
  }
  
  // 加载初始事件
  currentEvent.value = createPlaceholderEvent()
})
</script>

<style scoped>
@import '../assets/pixel-style.css';

.event-view {
  min-height: 100vh;
}

.event-content {
  padding: 10px 8px;
}

/* 问心状态栏 */
.mind-status-bar {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
  justify-content: center;
  margin-bottom: 8px;
}

.mind-item {
  margin: 1px;
}

/* 执念显示 */
.obsession-bar {
  text-align: center;
  padding: 8px;
  background-color: rgba(236, 72, 153, 0.1);
  border: 2px solid rgba(236, 72, 153, 0.3);
  margin-bottom: 8px;
}

.obsession-label {
  font-family: 'Press Start 2P', cursive;
  font-size: 8px;
  color: var(--pixel-text-muted);
}

.obsession-value {
  font-family: 'VT323', monospace;
  font-size: 18px;
  color: var(--pixel-accent);
  margin-left: 8px;
}

/* 因果录 */
.karma-section {
  padding: 10px;
}

.karma-title {
  font-family: 'Press Start 2P', cursive;
  font-size: 10px;
  color: var(--pixel-accent);
  text-align: center;
  margin-bottom: 8px;
}

.karma-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.karma-item {
  font-family: 'VT323', monospace;
  font-size: 14px;
  padding: 4px 8px;
}

.karma-item.good {
  background-color: rgba(34, 197, 94, 0.1);
  color: var(--pixel-success);
}

.karma-item.evil {
  background-color: rgba(239, 68, 68, 0.1);
  color: var(--pixel-danger);
}

.karma-item.pending {
  background-color: rgba(245, 158, 11, 0.1);
  color: var(--pixel-warning);
}

/* 事件区 */
.event-section {
  padding: 12px;
}

.event-year {
  text-align: center;
  margin-bottom: 8px;
}

.event-title {
  font-family: 'Press Start 2P', cursive;
  font-size: 12px;
  text-align: center;
  color: var(--pixel-accent);
  margin-bottom: 12px;
  line-height: 1.5;
}

.event-description {
  background-color: rgba(0, 0, 0, 0.3);
  padding: 12px;
  margin-bottom: 16px;
}

.event-description p {
  font-family: 'VT323', monospace;
  font-size: 17px;
  line-height: 1.7;
}

/* 选择卡片 */
.choices-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.choice-card {
  background-color: var(--pixel-bg-light);
  border: 2px solid var(--pixel-secondary);
  padding: 12px;
  cursor: pointer;
  transition: all 0.2s;
  position: relative;
}

.choice-card:hover {
  transform: translate(-2px, -2px);
  box-shadow: 4px 4px 0 var(--pixel-accent);
  border-color: var(--pixel-accent);
}

.choice-title {
  font-family: 'Press Start 2P', cursive;
  font-size: 9px;
  color: var(--pixel-text);
  margin-bottom: 8px;
  line-height: 1.4;
}

.choice-desc {
  font-family: 'VT323', monospace;
  font-size: 16px;
  color: var(--pixel-text-muted);
  line-height: 1.5;
}

/* 弹窗 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.9);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  animation: fadeIn 0.3s ease-out;
}

.modal-content {
  width: 90%;
  max-width: 400px;
  animation: slideInUp 0.3s ease-out;
}

.modal-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
}

.modal-actions .pixel-btn {
  flex: 1;
}

/* 结果展示 */
.result-dialog {
  text-align: center;
}

.result-content {
  margin: 16px 0;
}

.result-content p {
  font-family: 'VT323', monospace;
  font-size: 17px;
  line-height: 1.6;
  margin-bottom: 10px;
  padding: 8px;
  background-color: rgba(0, 0, 0, 0.2);
}

.result-immediate {
  color: var(--pixel-text);
}

.result-mind {
  color: var(--pixel-accent);
}

.result-karma {
  color: var(--pixel-warning);
}

.breakthrough-notice {
  margin: 16px 0;
  padding: 12px;
  background-color: rgba(236, 72, 153, 0.2);
  border: 2px solid var(--pixel-accent);
}

.breakthrough-notice p {
  font-family: 'VT323', monospace;
  font-size: 16px;
  color: var(--pixel-accent);
}

.text-muted {
  color: var(--pixel-text-muted);
  font-size: 14px;
  margin-top: 6px;
}

/* 动画 */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
