<template>
  <div v-if="!store.hasAcceptedWarning" class="warning-overlay">
    <div class="warning-content pixel-dialog">
      <h2 class="warning-title">⚠️ 内容警告</h2>
      
      <div class="warning-text">
        <p>本游戏包含以下可能影响您体验的内容：</p>
        
        <ul class="warning-list">
          <li><strong>道德困境</strong> - 忠孝两难、正邪抉择等复杂情境</li>
          <li><strong>哲学思辨</strong> - 涉及儒释道思想及人生价值观探讨</li>
          <li><strong>黑暗剧情</strong> - 背叛、牺牲、道德模糊地带</li>
          <li><strong>心理暗示</strong> - 选择后果不明确，需自行体会</li>
          <li><strong>开放式叙事</strong> - 无明确对错，结局由心而定</li>
        </ul>
        
        <div class="warning-note">
          <p>⚡ 提示：</p>
          <p>• 本游戏<strong>隐藏所有数值</strong>，您需要通过剧情文本感受选择的影响</p>
          <p>• 某些选择可能导致<strong>极端后果</strong>，请谨慎决定</p>
          <p>• 游戏过程中可能会让您感到<strong>不适或纠结</strong>，这是设计的一部分</p>
          <p>• 每个选择都<strong>不可逆</strong>，请慎重对待</p>
        </div>
        
        <p class="warning-age">建议年龄：16+</p>
      </div>
      
      <div class="warning-actions">
        <button class="pixel-btn" @click="goBack">
          返回首页
        </button>
        <button class="pixel-btn pixel-btn-primary" @click="accept">
          我已了解，开始游戏
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useGameStore } from '../stores/game'

const router = useRouter()
const store = useGameStore()

const accept = () => {
  if (store && typeof store.acceptWarning === 'function') {
    store.acceptWarning()
  } else {
    console.error('acceptWarning method not found in store')
    // 直接修改状态作为后备
    store.hasAcceptedWarning = true
  }
}

const goBack = () => {
  router.push('/')
}
</script>

<style scoped>
.warning-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.95);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10000;
  animation: fadeIn 0.3s ease-out;
}

.warning-content {
  width: 90%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  animation: slideInUp 0.3s ease-out;
}

.warning-title {
  font-family: 'Press Start 2P', cursive;
  font-size: 16px;
  text-align: center;
  color: #EF4444;
  margin-bottom: 20px;
  line-height: 1.6;
}

.warning-text {
  font-family: 'VT323', monospace;
  font-size: 18px;
  line-height: 1.6;
}

.warning-text p {
  margin-bottom: 12px;
}

.warning-list {
  list-style: none;
  padding: 0;
  margin: 16px 0;
  background-color: rgba(0, 0, 0, 0.3);
  padding: 16px;
  border-left: 4px solid #EC4899;
}

.warning-list li {
  margin-bottom: 10px;
  padding-left: 20px;
  position: relative;
}

.warning-list li::before {
  content: '▸';
  position: absolute;
  left: 0;
  color: #EC4899;
}

.warning-list strong {
  color: #EC4899;
}

.warning-note {
  background-color: rgba(236, 72, 153, 0.1);
  border: 2px solid rgba(236, 72, 153, 0.3);
  padding: 12px;
  margin: 16px 0;
  font-size: 16px;
}

.warning-note p {
  margin-bottom: 8px;
}

.warning-age {
  text-align: center;
  font-family: 'Press Start 2P', cursive;
  font-size: 12px;
  color: #F59E0B;
  margin: 20px 0;
}

.warning-actions {
  display: flex;
  gap: 16px;
  justify-content: center;
  margin-top: 24px;
}

.warning-actions .pixel-btn {
  flex: 1;
  max-width: 200px;
}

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
  .warning-content {
    width: 95%;
    padding: 16px;
  }
  
  .warning-title {
    font-size: 12px;
  }
  
  .warning-text {
    font-size: 16px;
  }
  
  .warning-actions {
    flex-direction: column;
  }
  
  .warning-actions .pixel-btn {
    max-width: none;
  }
}
</style>
