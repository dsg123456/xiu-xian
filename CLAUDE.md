# CLAUDE.md

This file provides guidance for working with this repository.

## Project Overview

这是一个 **像素风修仙人生模拟器**，使用 Vue 3 + TypeScript + Vite 构建。

### 游戏特色

- **像素风视觉**: 复古8-bit风格，CRT扫描线效果
- **随机出身**: 每次开局随机生成背景、灵根、属性
- **分支剧情**: 22+ 精心设计的剧情事件，每个选择影响走向
- **多结局系统**: 飞升、入魔、陨落、王朝、隐居等多种结局
- **无存档机制**: 每次选择都不可逆，命运由你选择
- **5-10分钟/局**: 快速体验不同人生

## 技术栈

- Vue 3 (Composition API)
- TypeScript
- Pinia (状态管理)
- Vue Router
- Vite (构建工具)

## Project Structure

```
src/
├── assets/
│   └── pixel-style.css       # 像素风样式系统（包含所有CSS变量、动画、组件样式）
├── stores/
│   ├── game.ts               # 核心游戏状态管理（角色、属性、结局判定）
│   └── events/
│       └── index.ts          # 事件树数据（22个事件，每个含3-4个选择）
├── views/
│   ├── HomeView.vue          # 首页（开始游戏按钮）
│   ├── BirthView.vue         # 出生展示页面（显示随机生成的出身信息）
│   ├── EventView.vue         # 核心游戏页面（事件选择界面）
│   └── EndingView.vue        # 结局页面（展示最终结局和人生回顾）
├── router/
│   └── index.ts              # 路由配置
├── App.vue                   # 根组件
└── main.ts                   # 应用入口
```

## Core Concepts

### 1. 角色系统 (Character)

```typescript
interface Character {
  name: string              // 随机生成的中文名
  gender: 'male' | 'female'
  birthType: BirthType      // 出身: royal/noble/merchant/commoner/orphan/demon
  spiritRoot: SpiritRoot    // 灵根: gold/wood/water/fire/earth/mutant/none
  realm: Realm              // 境界: mortal → immortal
  cultivation: number       // 当前修为
  lifespan: number          // 剩余寿命
  aptitude/luck/charm: number  // 悟性/气运/魅力 (1-100)
  reputation: number        // 名声 (-100到100)
}
```

### 2. 事件系统 (Event Tree)

- **22个主线事件**，形成复杂的分支网络
- 每个事件包含 **3-4个选择**
- 选择影响 **属性、剧情走向、最终结局**
- 部分选择需要满足属性条件才能解锁

### 3. 结局判定

游戏在以下情况结束：
- 寿命耗尽 (lifespan <= 0)
- 飞升成仙 (realm === 'immortal')

结局类型包括：
- ascension (飞升成仙)
- demon_lord (魔道至尊)
- hidden (隐居避世)
- fallen (道消身陨)
- enlightenment (顿悟坐化)
- dynasty (王朝之主)

## Development

### Commands

```bash
# 开发
npm run dev

# 构建
npm run build

# 类型检查
npm run type-check

# 预览
npm run preview
```

### 添加新事件

在 `src/stores/events/index.ts` 中添加：

```typescript
'your_event_id': {
  id: 'your_event_id',
  title: '事件标题',
  description: '事件描述',
  background: '场景描述',
  choices: [
    {
      id: 'choice_1',
      text: '选项文本',
      description: '选项描述',
      effects: { cultivation: 20, lifespan: -5 },
      nextEventId: 'next_event_id'
    }
  ],
  weight: 50  // 事件权重（影响随机选择概率）
}
```

### 样式指南

- **使用 CSS 变量**: 所有颜色定义在 `:root` 中
- **像素按钮**: 使用 `.pixel-btn` 类
- **卡片**: 使用 `.pixel-card` 类
- **动画**: 提供 `fadeIn`, `slideInUp` 等动画类

## Design System

基于 ui-ux-pro-max 技能生成：

- **Style**: Retro-Futurism (复古未来主义)
- **Typography**: Press Start 2P / VT323 (像素字体)
- **Colors**:
  - Primary: #18181B (深灰)
  - Accent: #EC4899 (粉红)
  - Background: #09090B (黑色)
  - Text: #FAFAFA (白色)
- **Effects**: CRT扫描线、霓虹光效、故障效果

## Architecture Decisions

1. **无组件库**: 纯手写CSS，保持像素风格一致性
2. **事件树模式**: 用数据结构驱动游戏流程，便于扩展
3. **无存档设计**: 简化游戏逻辑，强调选择的不可逆性
4. **单一文件样式**: 所有样式集中在一个文件，便于维护
