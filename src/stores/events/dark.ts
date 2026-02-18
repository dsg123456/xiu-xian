/**
 * 黑暗剧情系统 - 极端道德困境
 * 警告：以下内容可能引起不适
 */

import type { GameEvent as NewGameEvent } from '../../types/game'

// ==================== 弑师证道 ====================

export const dark_kill_master: NewGameEvent = {
  id: 'dark_kill_master',
  title: '弑师证道',
  description: '你的师父走火入魔，正在痛苦地挣扎。他还有最后一口气，而你已经得到了他的全部真传。只要你现在补上一刀，就能获得他毕生积累的修为。你知道这是大逆不道，但修为的诱惑实在太大...',
  background: '师父闭关处',
  choices: [
    {
      id: 'kill_master_strike',
      text: '痛下杀手',
      description: '"成大事者，不拘小节。"你举起了手中的剑',
      consequences: {
        immediate: '剑光闪过，师父的眼神中充满了不可置信',
        longTerm: '你获得了师父的毕生修为，修为大涨',
        mindImpact: '你的道心从此蒙上了一层阴影',
        karmaChange: '弑师大罪'
      },
      hiddenEffects: {
        cultivation: 200,
        morality: -50,
        karmicDebt: -50,
        addKarma: { type: 'evil', description: '弑师夺功' }
      }
    },
    {
      id: 'kill_master_save',
      text: '施以援手',
      description: '"一日为师，终身为父。"你决定救师父',
      consequences: {
        immediate: '你倾尽全力为师父疗伤',
        longTerm: '师父最终伤愈，对你更加器重',
        mindImpact: '问心无愧',
        karmaChange: '救师之功'
      },
      hiddenEffects: {
        cultivation: 50,
        morality: 30,
        karmicDebt: 30,
        addKarma: { type: 'good', description: '救师脱困' }
      }
    },
    {
      id: 'kill_master_watch',
      text: '袖手旁观',
      description: '"天意难违。"你选择转身离去',
      consequences: {
        immediate: '你转身离开，身后传来师父最后的呼唤',
        longTerm: '师父陨落，你继承了部分遗泽',
        mindImpact: '心中有了一丝愧疚',
        karmaChange: '见死不救'
      },
      hiddenEffects: {
        cultivation: 80,
        morality: -15,
        karmicDebt: -10,
        addKarma: { type: 'evil', description: '见师蒙难而不救' }
      }
    }
  ],
  weight: 30
}

// ==================== 献祭道侣 ====================

export const dark_sacrifice_lover: NewGameEvent = {
  id: 'dark_sacrifice_lover',
  title: '献祭道侣',
  description: '你修炼遇到了生死瓶颈，只有渡过一次天劫才能活下去。而天劫的力量，可以转移给最亲近的人。你有一位深爱的道侣，TA愿意为你承受这一切...',
  background: '渡劫之地',
  choices: [
    {
      id: 'sacrifice_accept',
      text: '接受献祭',
      description: '"对不起，来世我一定偿还你。"你抱住了道侣',
      consequences: {
        immediate: '天劫的力量全部转移到道侣身上',
        longTerm: '你成功渡劫，但道侣魂飞魄散',
        mindImpact: '你获得了力量，却失去了最爱的人',
        karmaChange: '永失所爱'
      },
      hiddenEffects: {
        cultivation: 150,
        morality: -40,
        karmicDebt: -40,
        addKarma: { type: 'evil', description: '献祭道侣' }
      }
    },
    {
      id: 'sacrifice_refuse',
      text: '拒绝牺牲',
      description: '"不，我不能这样做！"你选择了拒绝',
      consequences: {
        immediate: '天劫降临，你选择独自承受',
        longTerm: '你在天劫中九死一生，虽然重伤但活了下来',
        mindImpact: '道心更加坚韧',
        karmaChange: '与道侣情义更深'
      },
      hiddenEffects: {
        cultivation: 100,
        lifespan: -30,
        morality: 25,
        karmicDebt: 25,
        addKarma: { type: 'good', description: '共渡天劫' }
      }
    },
    {
      id: 'sacrifice_share',
      text: '共同承受',
      description: '"要死一起死，要活一起活。"你选择了共同面对',
      consequences: {
        immediate: '你将天劫的力量分散，两人共同承受',
        longTerm: '你们都活了下来，但都身受重伤',
        mindImpact: '患难见真情',
        karmaChange: '生死与共'
      },
      hiddenEffects: {
        cultivation: 80,
        lifespan: -20,
        charm: 10,
        karmicDebt: 15,
        addKarma: { type: 'good', description: '同甘共苦' }
      }
    }
  ],
  weight: 25
}

// ==================== 屠城炼魂 ====================

export const dark_slaughter: NewGameEvent = {
  id: 'dark_slaughter',
  title: '屠城炼魂',
  description: '你获得了一本禁忌功法《万魂大法》，需要十万生魂才能炼成最后一件法宝。附近正好有一座城池，里面住了十万凡人。杀了他们，你可以获得无上力量；不杀他们，你将永远停留在当前境界。',
  background: '城池之外',
  choices: [
    {
      id: 'slaughter_execute',
      text: '执行屠杀',
      description: '"天地不仁，以万物为刍狗。"你举起了屠刀',
      consequences: {
        immediate: '十万冤魂的哀嚎响彻天地',
        longTerm: '你炼成了无上法宝，修为通天',
        mindImpact: '你已经彻底堕落',
        karmaChange: '滔天杀业'
      },
      hiddenEffects: {
        cultivation: 300,
        morality: -80,
        karmicDebt: -80,
        addKarma: { type: 'evil', description: '屠城十万' }
      }
    },
    {
      id: 'slaughter_give_up',
      text: '放弃功法',
      description: '"有所为，有所不为。"你选择了放弃',
      consequences: {
        immediate: '你将禁忌功法毁去',
        longTerm: '你的修为停滞，但问心无愧',
        mindImpact: '道心圆满',
        karmaChange: '放下屠刀'
      },
      hiddenEffects: {
        cultivation: 0,
        morality: 30,
        karmicDebt: 30,
        addKarma: { type: 'good', description: '不杀生' }
      }
    },
    {
      id: 'slaughter_enemies',
      text: '只杀恶人',
      description: '"杀该杀之人。"你决定只杀城中恶人',
      consequences: {
        immediate: '你只在城中杀死了那些恶贯满盈之人',
        longTerm: '你获得了部分魂魄，修为有所提升',
        mindImpact: '你觉得自己做了正确的事',
        karmaChange: '替天行道'
      },
      hiddenEffects: {
        cultivation: 100,
        morality: -10,
        karmicDebt: -5,
        addKarma: { type: 'pending', description: '诛杀恶人' }
      }
    }
  ],
  weight: 20
}

// ==================== 其他黑暗事件 ====================

// 血脉觉醒
export const dark_bloodline: NewGameEvent = {
  id: 'dark_bloodline',
  title: '血脉觉醒',
  description: '你体内流淌着上古魔王的血脉。觉醒它，你可以获得毁天灭地的力量，但觉醒后你将失去人性，成为只知道杀戮的怪物。不觉醒，你将永远是个普通人。',
  background: '血脉觉醒之地',
  choices: [
    {
      id: 'bloodline_awaken',
      text: '觉醒血脉',
      description: '"力量，才是一切！"你觉醒了血脉',
      consequences: {
        immediate: '你的身体开始变化，力量涌入',
        longTerm: '你成为了新的魔王',
        mindImpact: '人性尽失',
        karmaChange: '入魔'
      },
      hiddenEffects: {
        cultivation: 500,
        morality: -100,
        karmicDebt: -100,
        addKarma: { type: 'evil', description: '觉醒魔血' }
      }
    },
    {
      id: 'bloodline_suppress',
      text: '压制血脉',
      description: '"不，我不要成为怪物。"你选择了压制',
      consequences: {
        immediate: '你用尽全身力气压制血脉',
        longTerm: '你保住了人性，但修为停滞',
        mindImpact: '道心坚定',
        karmaChange: '保持本心'
      },
      hiddenEffects: {
        cultivation: 20,
        morality: 40,
        karmicDebt: 40,
        addKarma: { type: 'good', description: '压制心魔' }
      }
    },
    {
      id: 'bloodline_balance',
      text: '尝试平衡',
      description: '"或许有第三条路。"你尝试控制血脉',
      consequences: {
        immediate: '你小心翼翼地引导血脉力量',
        longTerm: '你获得了一部分力量，但时刻被心魔困扰',
        mindImpact: '在正邪之间挣扎',
        karmaChange: '半魔半仙'
      },
      hiddenEffects: {
        cultivation: 200,
        morality: -30,
        addKarma: { type: 'pending', description: '平衡血脉' }
      }
    }
  ],
  weight: 25
}

// ==================== 导出 ====================

export const DARK_EVENTS: Record<string, NewGameEvent> = {
  dark_kill_master,
  dark_sacrifice_lover,
  dark_slaughter,
  dark_bloodline
}

export function getDarkEvent(eventId: string): NewGameEvent | null {
  return DARK_EVENTS[eventId] || null
}

export function getRandomDarkEvent(): NewGameEvent {
  const events = Object.values(DARK_EVENTS)
  const totalWeight = events.reduce((sum, e) => sum + e.weight, 0)
  let random = Math.random() * totalWeight
  
  for (const event of events) {
    random -= event.weight
    if (random <= 0) return event
  }
  
  return events[0]
}
