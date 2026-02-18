<template>
  <div class="birth-view pixel-container" v-if="birthInfo">
    <!-- 内容警告 -->
    <ContentWarning />
    
    <div v-if="store.hasAcceptedWarning" class="birth-content">
      <!-- 标题 -->
      <div class="title-section">
        <h1 class="pixel-title">天命降生</h1>
        <p class="subtitle">天地不仁，以万物为刍狗</p>
      </div>

      <!-- 出身信息卡片 - 无数值显示 -->
      <div class="birth-card pixel-card mt-3">
        <div class="birth-header">
          <span class="pixel-tag pixel-tag-primary">{{ birthInfo.birthDesc }}</span>
          <span class="pixel-tag">{{ birthInfo.spiritRootDesc }}</span>
        </div>

        <div class="character-name mt-2">
          <h2 class="pixel-title-small">{{ store.character?.name }}</h2>
          <p class="gender-tag">{{ store.character?.gender === 'male' ? '♂ 男' : '♀ 女' }}</p>
        </div>

        <!-- 天赋描述 - 无数值 -->
        <div class="talent-section mt-3">
          <h3 class="pixel-title-small">天命所示</h3>
          
          <div class="talent-item">
            <span class="talent-label">悟性</span>
            <span class="talent-value">{{ aptitudeDesc }}</span>
          </div>

          <div class="talent-item">
            <span class="talent-label">气运</span>
            <span class="talent-value">{{ luckDesc }}</span>
          </div>

          <div class="talent-item">
            <span class="talent-label">执念</span>
            <span class="talent-value">{{ obsessionDesc }}</span>
          </div>

          <div class="talent-item">
            <span class="talent-label">寿元</span>
            <span class="talent-value">{{ lifespanDesc }}</span>
          </div>
        </div>

        <!-- 出身故事 -->
        <div class="birth-story mt-3">
          <p>{{ birthStory }}</p>
        </div>
      </div>

      <!-- 操作按钮 -->
      <div class="action-section mt-3">
        <button class="pixel-btn" @click="regenerate">
          重随出身
        </button>
        <button class="pixel-btn pixel-btn-primary" @click="startJourney">
          踏上仙途
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useGameStore } from '../stores/game'
import type { BirthType } from '../types/game'
import ContentWarning from '../components/ContentWarning.vue'

const router = useRouter()
const store = useGameStore()

const birthInfo = ref<{
  name: string
  birthDesc: string
  spiritRootDesc: string
  aptitude: number
  luck: number
  charm: number
  lifespan: number
  obsession: string
} | null>(null)

// 描述性文字（无数值）
const aptitudeDesc = computed(() => {
  if (!birthInfo.value) return ''
  const val = birthInfo.value.aptitude
  if (val >= 80) return '天资聪颖，一点即通'
  if (val >= 60) return '悟性尚可，勤能补拙'
  if (val >= 40) return '资质平平，需下苦功'
  return '愚钝之才，唯坚不破'
})

const luckDesc = computed(() => {
  if (!birthInfo.value) return ''
  const val = birthInfo.value.luck
  if (val >= 80) return '鸿运当头，贵人相助'
  if (val >= 60) return '运道尚可，吉凶参半'
  if (val >= 40) return '时运不济，多舛多难'
  return '命途多舛，逆境求生'
})

const obsessionDesc = computed(() => {
  if (!birthInfo.value) return ''
  const map: Record<string, string> = {
    '家人': '心系至亲，孝义两全',
    '大道': '追求真理，矢志不渝',
    '正义': '嫉恶如仇，胸怀天下',
    '力量': '渴求力量，不甘平庸',
    '自由': '向往自在，不受束缚',
    '复仇': '执念深重，誓要雪恨'
  }
  return map[birthInfo.value.obsession] || birthInfo.value.obsession
})

const lifespanDesc = computed(() => {
  if (!birthInfo.value) return ''
  const val = birthInfo.value.lifespan
  if (val >= 100) return '长命百岁，福寿双全'
  if (val >= 80) return '寿元充足，无忧无虑'
  if (val >= 60) return '寿命尚可，需惜光阴'
  return '命薄如纸，时不我待'
})

const birthStory = computed(() => {
  if (!store.character || !birthInfo.value) return ''
  
  const { birthType, spiritRoot, gender } = store.character
  const name = store.character.name
  const genderText = gender === 'male' ? '少年' : '少女'
  
  const stories: Record<BirthType, string> = {
    royal: `${name}生于皇族，自幼锦衣玉食。十岁那年，仙师路过皇宫，发现这位${genderText}竟有${birthInfo.value.spiritRootDesc}，遂收为弟子。从此${genderText}踏上修仙之路，背负皇家荣辱。`,
    noble: `${name}出身修仙世家，家族世代有修士。${genderText}自幼便显露出不凡的灵根，族人皆言此子必成大器。然而世家子弟，往往身不由己...`,
    merchant: `${name}生于商贾之家，家中虽无修仙传统，但富甲一方。十岁那年，一位仙人看出${genderText}身具${birthInfo.value.spiritRootDesc}，愿收为徒。商贾之家出身的${genderText}，对世间冷暖有着独特的理解。`,
    commoner: `${name}生于寻常百姓家，家境普通。然而${genderText}十岁那年，仙人路过村庄，发现${genderText}竟有${birthInfo.value.spiritRootDesc}，从此改变了命运。泥腿子出身的${genderText}，更知民间疾苦。`,
    orphan: `${name}自幼父母双亡，流落街头。幸得一位仙人怜悯，发现${genderText}身具${birthInfo.value.spiritRootDesc}，收为弟子，传授仙法。孤儿的经历让${genderText}比常人更懂得珍惜。`,
    demon: `${name}生于魔道世家，家族世代修习魔功。${genderText}自幼便显露出不凡的天赋，身具${birthInfo.value.spiritRootDesc}。然而魔道出身，注定了${genderText}的人生充满争议...`
  }
  
  return stories[birthType] || stories.commoner
})

const generateBirthInfo = () => {
  const gender = store.character?.gender || 'male'
  const info = store.startNewGame(gender)
  birthInfo.value = info as any
}

const regenerate = () => {
  generateBirthInfo()
}

const startJourney = () => {
  router.push('/event')
}

onMounted(() => {
  if (!store.character) {
    router.push('/')
    return
  }
  
  generateBirthInfo()
})
</script>

<style scoped>
@import '../assets/pixel-style.css';

.birth-view {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 20px;
}

.birth-content {
  animation: fadeIn 0.5s ease-out;
}

.title-section {
  text-align: center;
  margin-bottom: 30px;
}

.subtitle {
  font-family: 'VT323', monospace;
  font-size: 20px;
  color: var(--pixel-text-muted);
  margin-top: 10px;
}

.birth-card {
  animation: fadeIn 0.5s ease-out;
}

.birth-header {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  justify-content: center;
}

.character-name {
  text-align: center;
}

.gender-tag {
  font-family: 'VT323', monospace;
  font-size: 24px;
  color: var(--pixel-accent);
  margin-top: 5px;
}

/* 天赋描述 */
.talent-section {
  background-color: rgba(0, 0, 0, 0.3);
  padding: 15px;
  border: 2px solid var(--pixel-secondary);
}

.talent-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid var(--pixel-secondary);
}

.talent-item:last-child {
  border-bottom: none;
}

.talent-label {
  font-family: 'Press Start 2P', cursive;
  font-size: 8px;
  color: var(--pixel-text-muted);
}

.talent-value {
  font-family: 'VT323', monospace;
  font-size: 16px;
  color: var(--pixel-accent);
}

.birth-story {
  background-color: rgba(0, 0, 0, 0.2);
  padding: 15px;
}

.birth-story p {
  font-family: 'VT323', monospace;
  font-size: 17px;
  line-height: 1.8;
  color: var(--pixel-text);
}

.action-section {
  display: flex;
  gap: 20px;
  justify-content: center;
}

.action-section .pixel-btn {
  flex: 1;
  max-width: 200px;
}

/* 动画 */
@keyframes fadeIn {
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
  .talent-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
  
  .action-section {
    flex-direction: column;
  }
  
  .action-section .pixel-btn {
    max-width: none;
  }
}
</style>
