/**
 * 深度事件系统
 * 支持问心系统、隐藏数值、哲学剧情
 */

import type { 
  GameEvent as NewGameEvent, 
  Choice as NewChoice,
  HiddenEffects
} from '../../types/game'

// 为了兼容性，导出旧类型
export type GameEvent = any
export type Choice = any
export type EventEffect = any

// ==================== 
// 深度事件数据
// 新版本：包含哲学思辨和道德困境
// ==================== 

export const DEEP_EVENTS: Record<string, NewGameEvent> = {
  // 这里将填充新的深度事件
  // 暂时为空，后续逐步添加
}

// ==================== 
// 工具函数
// ==================== 

export function getDeepEvent(eventId: string): NewGameEvent | null {
  return DEEP_EVENTS[eventId] || null
}

export function getInitialDeepEvent(): NewGameEvent {
  // 返回第一个事件
  const events = Object.values(DEEP_EVENTS)
  return events.length > 0 ? events[0] : createPlaceholderEvent()
}

function createPlaceholderEvent(): NewGameEvent {
  return {
    id: 'placeholder',
    title: '正在建设中',
    description: '深度事件系统正在开发中...',
    background: '虚空',
    choices: [
      {
        id: 'wait',
        text: '耐心等待',
        description: '等待开发者完成更新',
        consequences: {
          immediate: '你决定耐心等待',
          longTerm: '希望不会等太久',
          mindImpact: '保持平常心',
          karmaChange: '无特别影响'
        },
        hiddenEffects: {}
      }
    ],
    weight: 100
  }
}
