/**
 * 事件管理器
 * 统一管理所有类型的事件：普通、哲学、黑暗
 */

import type { GameEvent } from '../../types/game'
import { PHILOSOPHICAL_EVENTS, getRandomPhilosophicalEvent } from './philosophical'
import { DARK_EVENTS, getRandomDarkEvent } from './dark'

// 占位事件（用于测试）
const placeholderEvent: GameEvent = {
  id: 'placeholder',
  title: '修炼日常',
  description: '你在洞府中修炼，感受天地灵气。这些年来，你的修为稳步提升，但内心似乎有了一丝变化...',
  background: '洞府',
  choices: [
    {
      id: 'cultivate',
      text: '专心修炼',
      description: '闭关苦修，不问外事',
      consequences: {
        immediate: '你感到体内灵力缓缓流转，修为略有精进',
        longTerm: '这种平静或许只是暴风雨前的宁静',
        mindImpact: '你的道心更加坚定',
        karmaChange: '无特别影响'
      },
      hiddenEffects: { cultivation: 50 }
    },
    {
      id: 'wander',
      text: '下山游历',
      description: '出去走走，看看人间百态',
      consequences: {
        immediate: '你走在凡间集市上，听着喧嚣人声',
        longTerm: '红尘中的种种将磨砺你的心境',
        mindImpact: '你对众生有了新的理解',
        karmaChange: '结下一段尘缘'
      },
      hiddenEffects: { cultivation: 30, luck: 5 }
    },
    {
      id: 'ponder',
      text: '静坐悟道',
      description: '不思修炼，只想人生',
      consequences: {
        immediate: '你静坐窗前，看着云卷云舒',
        longTerm: '道法自然，或许答案就在其中',
        mindImpact: '你的心境豁然开朗',
        karmaChange: '悟得一丝天机'
      },
      hiddenEffects: { cultivation: 20, morality: 5 }
    }
  ],
  weight: 100
}

// 事件类别
export type EventCategory = 'philosophical' | 'dark' | 'mixed'

// 获取事件
export function getEvent(eventId: string): GameEvent | null {
  // 先检查哲学事件
  if (PHILOSOPHICAL_EVENTS[eventId]) {
    return PHILOSOPHICAL_EVENTS[eventId]
  }
  // 再检查黑暗事件
  if (DARK_EVENTS[eventId]) {
    return DARK_EVENTS[eventId]
  }
  // 返回占位符
  return placeholderEvent
}

// 随机获取事件
export function getRandomEvent(category: EventCategory = 'mixed'): GameEvent {
  const philosophicalEvents = Object.values(PHILOSOPHICAL_EVENTS)
  const darkEvents = Object.values(DARK_EVENTS)
  
  switch (category) {
    case 'philosophical':
      return getRandomPhilosophicalEvent()
    case 'dark':
      return getRandomDarkEvent()
    case 'mixed':
    default:
      // 根据道德值决定概率
      // 道德越高，遇到黑暗事件的概率越低
      const random = Math.random()
      
      // 30% 黑暗事件，50% 哲学事件，20% 占位事件
      if (random < 0.3) {
        return getRandomDarkEvent()
      } else if (random < 0.8) {
        return getRandomPhilosophicalEvent()
      } else {
        return placeholderEvent
      }
  }
}

// 获取所有事件
export function getAllEvents() {
  return {
    philosophical: PHILOSOPHICAL_EVENTS,
    dark: DARK_EVENTS,
    placeholder: placeholderEvent
  }
}

// 事件数量统计
export function getEventCount() {
  return {
    philosophical: Object.keys(PHILOSOPHICAL_EVENTS).length,
    dark: Object.keys(DARK_EVENTS).length,
    total: Object.keys(PHILOSOPHICAL_EVENTS).length + Object.keys(DARK_EVENTS).length + 1
  }
}
