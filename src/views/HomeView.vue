<template>
  <div class="home-view pixel-container">
    <!-- 标题区域 -->
    <div class="title-section">
      <h1 class="pixel-title glitch" data-text="像素修仙">像素修仙</h1>
      <p class="subtitle text-glow">一入仙途深似海，从此凡尘是路人</p>
    </div>

    <!-- 游戏介绍 -->
    <div class="intro-section pixel-card mt-3">
      <h2 class="pixel-title-small">问心之旅</h2>
      <div class="features">
        <div class="feature-item">
          <span class="pixel-tag pixel-tag-primary">隐藏数值</span>
          <p>无数值提示，通过剧情感受选择的重量</p>
        </div>
        <div class="feature-item">
          <span class="pixel-tag pixel-tag-success">问心系统</span>
          <p>道德困境、忠孝两难，每个选择都拷问本心</p>
        </div>
        <div class="feature-item">
          <span class="pixel-tag pixel-tag-warning">哲学深度</span>
          <p>儒释道思想融入，探讨人性与大道</p>
        </div>
        <div class="feature-item">
          <span class="pixel-tag">黑暗剧情</span>
          <p>弑师、献祭、屠城...极端道德困境</p>
        </div>
        <div class="feature-item">
          <span class="pixel-tag pixel-tag-primary">因果循环</span>
          <p>今日之因，他日之果，选择不可逆</p>
        </div>
        <div class="feature-item">
          <span class="pixel-tag">开放式结局</span>
          <p>无明确对错，结局由心而定</p>
        </div>
      </div>
      
      <div class="warning-hint mt-3">
        <p class="text-center">
          <span class="text-danger">⚠️ 本游戏包含黑暗剧情和道德困境</span><br>
          <span class="text-muted">建议年龄：16+ | 游戏时长：5-15分钟</span>
        </p>
      </div>
    </div>

    <!-- 开始游戏按钮 -->
    <div class="action-section mt-3 text-center">
      <button class="pixel-btn pixel-btn-primary" @click="showGenderSelect = true">
        开始修仙
      </button>
    </div>

    <!-- 性别选择弹窗 -->
    <div v-if="showGenderSelect" class="modal-overlay" @click="showGenderSelect = false">
      <div class="modal-content pixel-dialog" @click.stop>
        <h2 class="pixel-title-small text-center">选择性别</h2>
        <p class="text-center mt-2">性别将影响部分剧情和可用选项</p>
        <div class="gender-buttons mt-3">
          <button class="pixel-btn pixel-btn-primary" @click="startGame('male')">
            男性
          </button>
          <button class="pixel-btn pixel-btn-success" @click="startGame('female')">
            女性
          </button>
        </div>
        <button class="pixel-btn mt-2" @click="showGenderSelect = false">
          取消
        </button>
      </div>
    </div>

    <!-- 开始游戏后的加载画面 -->
    <div v-if="isStarting" class="loading-overlay">
      <div class="loading-content">
        <p class="pixel-title-small text-blink">正在生成修仙人生...</p>
        <div class="loading-bar">
          <div class="loading-progress" :style="{ width: loadingProgress + '%' }"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useGameStore } from '../stores/game'

const router = useRouter()
const store = useGameStore()

const showGenderSelect = ref(false)
const isStarting = ref(false)
const loadingProgress = ref(0)

const startGame = async (gender: 'male' | 'female') => {
  showGenderSelect.value = false
  isStarting.value = true
  
  // 模拟加载动画
  for (let i = 0; i <= 100; i += 10) {
    loadingProgress.value = i
    await new Promise(resolve => setTimeout(resolve, 100))
  }
  
  // 开始新游戏
  store.startNewGame(gender)
  
  // 跳转到出生页面
  router.push('/birth')
}
</script>

<style scoped>
@import '../assets/pixel-style.css';

.home-view {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 40px 20px;
}

.title-section {
  text-align: center;
  margin-bottom: 40px;
}

.subtitle {
  font-family: 'VT323', monospace;
  font-size: 24px;
  color: var(--pixel-text-muted);
  margin-top: 16px;
}

.intro-section {
  width: 100%;
  max-width: 600px;
}

.features {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-top: 20px;
}

.feature-item {
  text-align: center;
}

.feature-item p {
  font-family: 'VT323', monospace;
  font-size: 16px;
  color: var(--pixel-text-muted);
  margin-top: 8px;
}

.action-section {
  width: 100%;
}

.pixel-btn {
  font-size: 16px;
  padding: 16px 40px;
}

/* 弹窗样式 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.8);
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

.gender-buttons {
  display: flex;
  gap: 16px;
  justify-content: center;
}

.gender-buttons .pixel-btn {
  flex: 1;
}

/* 加载画面 */
.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: var(--pixel-bg);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
}

.loading-content {
  text-align: center;
  width: 80%;
  max-width: 400px;
}

.loading-bar {
  width: 100%;
  height: 20px;
  background-color: var(--pixel-secondary);
  border: 3px solid var(--pixel-text);
  margin-top: 20px;
  overflow: hidden;
}

.loading-progress {
  height: 100%;
  background-color: var(--pixel-accent);
  transition: width 0.1s linear;
}

/* 警告提示 */
.warning-hint {
  background-color: rgba(239, 68, 68, 0.1);
  border: 2px solid rgba(239, 68, 68, 0.3);
  padding: 12px;
  margin-top: 16px;
}

.warning-hint .text-danger {
  color: #EF4444;
  font-family: 'Press Start 2P', cursive;
  font-size: 10px;
}

.warning-hint .text-muted {
  color: var(--pixel-text-muted);
  font-family: 'VT323', monospace;
  font-size: 14px;
}

/* 响应式 */
@media (max-width: 600px) {
  .features {
    grid-template-columns: 1fr;
  }
  
  .subtitle {
    font-size: 18px;
  }
}
</style>
