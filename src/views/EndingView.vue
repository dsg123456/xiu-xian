<template>
  <div class="ending-view pixel-container">
    <!-- 结局标题 -->
    <div class="ending-header">
      <h1 class="pixel-title glitch" :data-text="endingTitle">{{ endingTitle }}</h1>
      <div class="ending-type">
        <span class="pixel-tag" :class="endingTagClass">{{ endingTypeText }}</span>
      </div>
    </div>

    <!-- 结局描述 -->
    <div class="ending-description pixel-card mt-3">
      <p>{{ endingDescription }}</p>
    </div>

    <!-- 问心评价 -->
    <div class="evaluation-section pixel-card mt-3">
      <h2 class="pixel-title-small">问心录</h2>
      
      <div class="evaluation-list">
        <div class="evaluation-item">
          <span class="eval-label">修为</span>
          <span class="eval-value">{{ endingEvaluations.cultivation }}</span>
        </div>
        <div class="evaluation-item">
          <span class="eval-label">心境</span>
          <span class="eval-value">{{ endingEvaluations.mind }}</span>
        </div>
        <div class="evaluation-item">
          <span class="eval-label">因果</span>
          <span class="eval-value">{{ endingEvaluations.karma }}</span>
        </div>
        <div class="evaluation-item">
          <span class="eval-label">遗泽</span>
          <span class="eval-value">{{ endingEvaluations.legacy }}</span>
        </div>
        <div class="evaluation-item">
          <span class="eval-label">后世</span>
          <span class="eval-value">{{ endingEvaluations.reputation }}</span>
        </div>
      </div>
    </div>

    <!-- 人生回顾 -->
    <div class="life-summary pixel-card mt-3">
      <h2 class="pixel-title-small">一生行迹</h2>

      <div class="summary-grid">
        <div class="summary-box">
          <span class="summary-label">姓名</span>
          <span class="summary-value">{{ store.character?.name }}</span>
        </div>

        <div class="summary-box">
          <span class="summary-label">享年</span>
          <span class="summary-value">{{ store.ending?.finalAge }}岁</span>
        </div>

        <div class="summary-box">
          <span class="summary-label">修行</span>
          <span class="summary-value">{{ store.ending?.finalYear }}年</span>
        </div>

        <div class="summary-box">
          <span class="summary-label">最终境界</span>
          <span class="summary-value">{{ store.realmDescription }}</span>
        </div>
      </div>

      <!-- 因果统计 -->
      <div class="karma-summary">
        <div class="karma-stat">
          <span class="karma-label">善因</span>
          <span class="karma-value good">{{ store.ending?.goodKarmaCount || 0 }}</span>
        </div>
        <div class="karma-stat">
          <span class="karma-label">恶因</span>
          <span class="karma-value evil">{{ store.ending?.evilKarmaCount || 0 }}</span>
        </div>
        <div class="karma-stat">
          <span class="karma-label">经历</span>
          <span class="karma-value">{{ store.ending?.totalEvents || 0 }}事</span>
        </div>
      </div>
    </div>

    <!-- 开放式结局提示 -->
    <div class="open-ending pixel-card mt-3">
      <h2 class="pixel-title-small">故事未完</h2>
      <p class="open-text">
        {{ openEndingText }}
      </p>
      <p class="open-hint">
        每一个选择都塑造了今天的你，
        <br>
        若重来一次，你又会如何选择？
      </p>
    </div>

    <!-- 操作按钮 -->
    <div class="action-section mt-3">
      <button class="pixel-btn pixel-btn-primary" @click="restartGame">
        再世为人
      </button>

      <button class="pixel-btn" @click="shareResult">
        分享结局
      </button>
    </div>

    <!-- 分享弹窗 -->
    <div v-if="showShare" class="modal-overlay" @click="showShare = false">
      <div class="modal-content pixel-dialog" @click.stop>
        <h2 class="pixel-title-small text-center">分享你的修仙人生</h2>

        <div class="share-content">
          <textarea readonly v-model="shareText" rows="8"></textarea>
        </div>

        <div class="modal-actions mt-3">
          <button class="pixel-btn" @click="showShare = false">关闭</button>
          <button class="pixel-btn pixel-btn-success" @click="copyShare">复制</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useGameStore } from '../stores/game'
import type { EndingType } from '../types/game'

const router = useRouter()
const store = useGameStore()

const showShare = ref(false)

const endingTitle = computed(() => {
  return store.ending?.title || '未知结局'
})

const endingDescription = computed(() => {
  return store.ending?.description || '这是一个未知的故事...'
})

const endingTypeText = computed(() => {
  const typeMap: Record<EndingType, string> = {
    ascension: '飞升成仙',
    demon_lord: '魔道至尊',
    hidden: '隐居避世',
    fallen: '道消身陨',
    enlightenment: '顿悟坐化',
    dynasty: '王朝之主',
    betrayal: '身死道消',
    unknown: '无名之辈',
    saint: '人间圣人',
    monster: '人间恶魔'
  }
  return typeMap[store.ending?.type || 'unknown']
})

const endingTagClass = computed(() => {
  const type = store.ending?.type
  switch (type) {
    case 'ascension':
    case 'saint':
      return 'pixel-tag-success'
    case 'demon_lord':
    case 'monster':
      return 'pixel-tag-danger'
    case 'hidden':
      return 'pixel-tag-primary'
    case 'dynasty':
      return 'pixel-tag-warning'
    case 'fallen':
    case 'betrayal':
      return 'pixel-tag-danger'
    default:
      return ''
  }
})

const endingEvaluations = computed(() => {
  return store.ending?.evaluations || {
    cultivation: '修为平平',
    mind: '心境普通',
    karma: '无善无恶',
    legacy: '未留痕迹',
    reputation: '后世无人记得'
  }
})

const openEndingText = computed(() => {
  const texts = [
    '你的故事已经成为传说，在后人口中流传。有人说你是英雄，有人说你是恶魔，还有人说你只是个普通人。真相如何，或许只有你自己知道。',
    '千年之后，你的故事仍在世间流传。有人为你立庙，有人为你唾骂，但无论如何，你确实在这个世界上留下了痕迹。',
    '时光流转，岁月如梭。你的故事或许会被遗忘，或许会被铭记，但这都不重要了。重要的是，你活过，你选择过，你存在过。',
    '这个世界很大，你的故事只是其中的一粒尘埃。但正是无数这样的尘埃，构成了这方天地的历史。',
    '若世间真有轮回，下一世你又会在何方？是继续修仙，还是做个凡人？是坚守本心，还是随波逐流？'
  ]
  return texts[Math.floor(Math.random() * texts.length)]
})

const shareText = computed(() => {
  if (!store.ending || !store.character) return ''

  return `【像素修仙 - 问心篇】

${store.character.name}的修仙人生

结局：${endingTitle.value}
${endingTypeText.value}

问心录：
• 修为：${endingEvaluations.value.cultivation}
• 心境：${endingEvaluations.value.mind}
• 因果：${endingEvaluations.value.karma}
• 遗泽：${endingEvaluations.value.legacy}
• 后世：${endingEvaluations.value.reputation}

一生行迹：
享年：${store.ending.finalAge}岁
修行：${store.ending.finalYear}年
善因：${store.ending.goodKarmaCount}
恶因：${store.ending.evilKarmaCount}

${endingDescription.value}

"${openEndingText.value.substring(0, 50)}..."

你也来体验一段修仙人生吧！`
})

const restartGame = () => {
  store.resetGame()
  router.push('/')
}

const shareResult = () => {
  showShare.value = true
}

const copyShare = () => {
  navigator.clipboard.writeText(shareText.value)
    .then(() => {
      alert('已复制到剪贴板！')
    })
    .catch(() => {
      alert('复制失败，请手动复制')
    })
}

onMounted(() => {
  if (!store.ending) {
    router.push('/')
  }
})
</script>

<style scoped>
@import '../assets/pixel-style.css';

.ending-view {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 20px;
  animation: fadeIn 0.5s ease-out;
}

.ending-header {
  text-align: center;
  margin-bottom: 30px;
}

.ending-type {
  margin-top: 16px;
}

.ending-description {
  text-align: center;
}

.ending-description p {
  font-family: 'VT323', monospace;
  font-size: 20px;
  line-height: 1.8;
  color: var(--pixel-text);
}

/* 问心评价 */
.evaluation-section {
  padding: 16px;
}

.evaluation-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 12px;
}

.evaluation-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  background-color: rgba(0, 0, 0, 0.3);
}

.eval-label {
  font-family: 'Press Start 2P', cursive;
  font-size: 8px;
  color: var(--pixel-text-muted);
}

.eval-value {
  font-family: 'VT323', monospace;
  font-size: 16px;
  color: var(--pixel-accent);
}

/* 人生回顾 */
.life-summary {
  padding: 16px;
}

.summary-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-top: 12px;
}

.summary-box {
  background-color: rgba(0, 0, 0, 0.3);
  padding: 12px;
  border: 2px solid var(--pixel-secondary);
  text-align: center;
}

.summary-label {
  display: block;
  font-family: 'Press Start 2P', cursive;
  font-size: 8px;
  color: var(--pixel-text-muted);
  margin-bottom: 6px;
}

.summary-value {
  font-family: 'VT323', monospace;
  font-size: 18px;
  color: var(--pixel-accent);
}

/* 因果统计 */
.karma-summary {
  display: flex;
  justify-content: space-around;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 2px solid var(--pixel-secondary);
}

.karma-stat {
  text-align: center;
}

.karma-label {
  display: block;
  font-family: 'Press Start 2P', cursive;
  font-size: 8px;
  color: var(--pixel-text-muted);
  margin-bottom: 4px;
}

.karma-value {
  font-family: 'VT323', monospace;
  font-size: 24px;
  font-weight: bold;
}

.karma-value.good {
  color: var(--pixel-success);
}

.karma-value.evil {
  color: var(--pixel-danger);
}

/* 开放式结局 */
.open-ending {
  padding: 16px;
  text-align: center;
}

.open-text {
  font-family: 'VT323', monospace;
  font-size: 17px;
  line-height: 1.7;
  color: var(--pixel-text);
  margin: 12px 0;
  font-style: italic;
}

.open-hint {
  font-family: 'VT323', monospace;
  font-size: 15px;
  color: var(--pixel-text-muted);
  margin-top: 12px;
}

/* 操作按钮 */
.action-section {
  display: flex;
  gap: 20px;
  justify-content: center;
}

.action-section .pixel-btn {
  flex: 1;
  max-width: 200px;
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
  max-width: 500px;
  animation: slideInUp 0.3s ease-out;
}

.share-content textarea {
  width: 100%;
  background-color: var(--pixel-bg);
  border: 2px solid var(--pixel-secondary);
  color: var(--pixel-text);
  font-family: 'VT323', monospace;
  font-size: 14px;
  padding: 12px;
  resize: none;
  margin-top: 16px;
}

.modal-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
}

.modal-actions .pixel-btn {
  flex: 1;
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

/* 响应式 */
@media (max-width: 600px) {
  .summary-grid {
    grid-template-columns: 1fr;
  }

  .action-section {
    flex-direction: column;
  }

  .action-section .pixel-btn {
    max-width: none;
  }
  
  .karma-summary {
    flex-direction: column;
    gap: 10px;
  }
}
</style>
