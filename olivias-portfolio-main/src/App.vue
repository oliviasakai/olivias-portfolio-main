<template>
  <main class="portfolio-app" :class="{ 'is-intro-active': introActive }">
    <div ref="scrollShellRef" class="scroll-shell">
      <div ref="scrollHeightRef" class="scroll-height" :style="{ height: `${scrollHeight}px` }">
        <div class="horizontal-viewport">
          <div ref="scrollContainerRef" class="scroll-container">
            <GallerySpread />

            <section class="services-spread" aria-label="創作服務">
              <div class="services-copy">
                <p>平面設計</p>
                <p>介面體驗設計</p>
                <p>攝影</p>
              </div>
            </section>

            <section class="project-index" aria-label="作品索引">
              <div class="index-copy">
                <p class="folio">作品索引</p>
                <h2>作品一覽</h2>
                <p>
                  六個作品切面，分別呈現網站、互動介面、遊戲、工具、會員卡與展覽敘事。
                  點選圖卡可先進入作品詳細頁，再由大圖前往網站。
                </p>
              </div>

              <div class="polaroid-grid">
                <button
                  v-for="project in detailProjects"
                  :key="project.id"
                  class="project-polaroid"
                  type="button"
                  @click="scrollToSection(project.id)"
                >
                  <span class="card-image">
                    <img :src="project.image" :alt="project.title" />
                  </span>
                  <span class="card-copy">
                    <span>{{ project.folio }}</span>
                    <strong>{{ project.title }}</strong>
                    <em>{{ project.indexLine }}</em>
                  </span>
                </button>
              </div>
            </section>

            <section
              v-for="project in detailProjects"
              :id="project.id"
              :key="project.id"
              class="detail-spread"
            >
              <aside class="poem-panel">
                <p class="folio">{{ project.folio }}</p>
                <h2>{{ project.title }}</h2>
                <p class="detail-line">{{ project.shortLine }}</p>
                <p class="type-note">{{ project.typeNote }}</p>
              </aside>

              <div class="artifact-panel">
                <figure class="artifact-card">
                  <a
                    class="detail-image"
                    :href="project.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    :aria-label="`開啟 ${project.title}`"
                  >
                    <img :src="project.image" :alt="project.title" />
                  </a>

                  <figcaption class="detail-caption">
                    <span>{{ project.category }}</span>
                    <strong>{{ project.year }}</strong>
                    <a :href="project.url" target="_blank" rel="noopener noreferrer">前往作品</a>
                  </figcaption>
                </figure>
              </div>
            </section>

            <section class="thanks-spread" aria-label="聯絡資訊">
              <div class="thanks-copy">
                <h2>謝謝觀看</h2>
                <p>歡迎聯繫</p>
                <p>電話：+886973569932</p>
                <p>信箱：olivia@oliviasakai.com</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>

    <IntroOverlay @intro-complete="handleIntroComplete" />
  </main>
</template>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import ScrollToPlugin from 'gsap/ScrollToPlugin'

import IntroOverlay from './components/IntroOverlay.vue'
import GallerySpread from './components/GallerySpread.vue'
import workBmiCalculator from './assets/work-bmi-calculator.png'
import workCasioCalculator from './assets/work-casio-calculator.png'
import workCityTourismExhibition from './assets/work-city-tourism-exhibition.png'
import workKinmenFishers from './assets/work-kinmen-fishers.png'
import workMembershipCard from './assets/work-membership-card.png'
import workRockPaperScissors from './assets/work-rock-paper-scissors.png'

const scrollShellRef = ref(null)
const scrollHeightRef = ref(null)
const scrollContainerRef = ref(null)
const scrollHeight = ref(window.innerHeight)
const introActive = ref(true)

let horizontalTween = null
let horizontalTrigger = null

const detailProjects = [
  {
    id: 'detail-kinmen-fishers',
    folio: '作品 01',
    title: '金門水產試驗所',
    shortLine: '以地方水域與記憶為核心的文化網站。',
    indexLine: '文化敘事與網頁版面。',
    typeNote: '以金門漁業與海洋文化為主題，整理地域紋理、故事脈絡與導覽動線，形成清楚的數位參觀體驗。',
    category: '網頁設計',
    year: '2026',
    url: 'https://nchu-11503-kinmen-fishers.dev-hub.io/',
    image: workKinmenFishers,
  },
  {
    id: 'detail-casio-calculator',
    folio: '作品 02',
    title: 'CASIO 計算機',
    shortLine: '將熟悉物件重建為精準的操作介面。',
    indexLine: '功能介面互動練習。',
    typeNote: '以計算機為題的介面練習，聚焦按鍵層級、即時回饋與熟悉的操作節奏。',
    category: '介面開發',
    year: '2026',
    url: 'https://casio-calculator.oliviasakai.com',
    image: workCasioCalculator,
  },
  {
    id: 'detail-rock-paper-scissors',
    folio: '作品 03',
    title: '剪刀石頭布',
    shortLine: '圍繞即時選擇與回饋的小型遊戲。',
    indexLine: '遊戲邏輯與互動回饋。',
    typeNote: '以簡潔流程探索選擇狀態、視覺回饋與基礎遊戲互動。',
    category: '互動遊戲',
    year: '2026',
    url: 'https://rock-paper-scissors.oliviasakai.com/',
    image: workRockPaperScissors,
  },
  {
    id: 'detail-bmi-calculator',
    folio: '作品 04',
    title: 'BMI 計算機',
    shortLine: '讓健康工具更清楚、快速且易讀。',
    indexLine: '表單輸入與結果呈現。',
    typeNote: '將身高與體重輸入轉換為即時可讀的健康指標，強調清楚的結果回饋。',
    category: '介面開發',
    year: '2026',
    url: 'https://bmi-calculator.oliviasakai.com/',
    image: workBmiCalculator,
  },
  {
    id: 'detail-membership-card',
    folio: '作品 05',
    title: '會員卡',
    shortLine: '關於身分、通行與歸屬感的數位卡片。',
    indexLine: '卡片介面與視覺識別。',
    typeNote: '以會員卡為主題，探索精簡資訊、視覺層級與精緻呈現方式。',
    category: '介面設計',
    year: '2026',
    url: 'https://membership-card.oliviasakai.com/',
    image: workMembershipCard,
  },
  {
    id: 'detail-city-tourism-exhibition',
    folio: '作品 06',
    title: '城市旅遊展覽',
    shortLine: '將城市旅遊整理成一段被引導的參觀經驗。',
    indexLine: '展覽敘事與地方感。',
    typeNote: '以城市旅遊為題，透過編排節奏、導覽邏輯與氛圍敘事形塑展覽體驗。',
    category: '展覽設計',
    year: '2026',
    url: 'https://city-tourism-exhibition.oliviasakai.com/',
    image: workCityTourismExhibition,
  },
]

const scrollToSection = (targetId) => {
  const shell = scrollShellRef.value
  const target = document.getElementById(targetId)

  if (!shell || !target || !horizontalTrigger) return

  const maxHorizontalScroll = getMaxHorizontalScroll()
  const progress = maxHorizontalScroll === 0 ? 0 : target.offsetLeft / maxHorizontalScroll
  const targetScrollTop =
    horizontalTrigger.start + progress * (horizontalTrigger.end - horizontalTrigger.start)

  gsap.to(shell, {
    scrollTo: {
      y: targetScrollTop,
      autoKill: false,
    },
    duration: 0.72,
    ease: 'power3.inOut',
  })
}

const getMaxHorizontalScroll = () => {
  const container = scrollContainerRef.value
  if (!container) return 0

  return Math.max(0, container.scrollWidth - window.innerWidth)
}

const updateScrollHeight = () => {
  scrollHeight.value = getMaxHorizontalScroll() + window.innerHeight
}

const handleIntroComplete = async () => {
  introActive.value = false
  await nextTick()
  scrollShellRef.value?.focus?.()
}

onMounted(async () => {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

  await nextTick()
  updateScrollHeight()

  const shell = scrollShellRef.value
  const heightProxy = scrollHeightRef.value
  const container = scrollContainerRef.value

  if (!shell || !heightProxy || !container) return

  horizontalTween = gsap.to(container, {
    x: () => -getMaxHorizontalScroll(),
    ease: 'none',
    scrollTrigger: {
      trigger: heightProxy,
      scroller: shell,
      start: 'top top',
      end: () => `+=${getMaxHorizontalScroll()}`,
      scrub: 1,
      invalidateOnRefresh: true,
    },
  })

  horizontalTrigger = horizontalTween.scrollTrigger

  window.addEventListener('resize', updateScrollHeight)
  ScrollTrigger.refresh()
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateScrollHeight)
  horizontalTrigger?.kill()
  horizontalTween?.kill()
})
</script>

<style>
:root {
  --plum: #3b1e29;
  --plum-deep: #2d1420;
  --cream: #ede8d0;
  --olive: #636b2f;
  --dot-color: rgba(99, 107, 47, 0.45);
  --ink-shadow: 1px 1px 1px rgba(0, 0, 0, 0.15);
  --paper-shadow: rgba(18, 6, 12, 0.42);

  font-family: var(--portfolio-font);
  color: var(--cream);
  background: var(--plum);
}

html,
body,
#app {
  width: 100%;
  height: 100%;
  margin: 0;
  overflow: hidden;
  background: var(--plum);
}

* {
  box-sizing: border-box;
}

body,
button,
input,
textarea,
select {
  font-family: var(--portfolio-font);
}

button,
input,
textarea,
select {
  font: inherit;
}
</style>

<style scoped>
.portfolio-app {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  color: var(--cream);
  font-family: var(--portfolio-font);
  text-shadow: var(--ink-shadow);
  background:
    radial-gradient(circle, var(--dot-color) 0 6px, transparent 6.5px),
    linear-gradient(135deg, rgba(237, 232, 208, 0.035), transparent 34%),
    var(--plum);
  background-size:
    54px 54px,
    auto;
}

.scroll-shell {
  position: fixed;
  inset: 0;
  z-index: 1;
  height: 100vh;
  overflow-x: hidden;
  overflow-y: auto;
  scrollbar-width: none;
  overscroll-behavior: none;
}

.scroll-shell::-webkit-scrollbar {
  display: none;
}

.scroll-height {
  position: relative;
  min-height: 100vh;
}

.horizontal-viewport {
  position: sticky;
  top: 0;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}

.scroll-container {
  display: flex;
  width: max-content;
  height: 100vh;
  will-change: transform;
}

.is-intro-active .scroll-shell {
  pointer-events: none;
}

.services-spread,
.project-index,
.detail-spread,
.thanks-spread {
  position: relative;
  flex: 0 0 100vw;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background:
    radial-gradient(circle, var(--dot-color) 0 6px, transparent 6.5px),
    linear-gradient(90deg, rgba(237, 232, 208, 0.045), transparent 34%),
    var(--plum);
  background-size:
    54px 54px,
    auto;
}

.services-spread {
  display: block;
  padding: 0;
  background:
    linear-gradient(90deg, rgba(59, 30, 41, 0.46), rgba(59, 30, 41, 0.08)),
    url("./assets/olive-platter-2.png");
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}

.services-copy {
  position: relative;
  z-index: 2;
  display: grid;
  gap: clamp(18px, 3vh, 34px);
  width: min(52vw, 760px);
  max-width: min(52vw, 760px);
  color: var(--cream);
  text-align: center;
  text-shadow: 0 1px 1px rgba(0, 0, 0, 0.12);
}

.services-copy p {
  margin: 0;
  font-family: var(--portfolio-font);
  font-size: clamp(42px, 5.4vw, 88px);
  font-weight: 400;
  line-height: 1.28;
  letter-spacing: 0;
}

.services-spread .services-copy {
  position: absolute;
  top: 51%;
  left: 45%;
  transform: translate(-50%, -50%);
}

.services-spread::before,
.project-index::before,
.detail-spread::before,
.thanks-spread::before {
  position: absolute;
  top: 0;
  bottom: 0;
  right: 0;
  z-index: 3;
  width: 80px;
  content: "";
  background-image: url("./assets/lace.png");
  background-repeat: repeat-y;
  background-position: center top;
  background-size: cover;
  filter: brightness(1.08) drop-shadow(0 0 18px rgba(237, 232, 208, 0.14));
  opacity: 0.9;
  pointer-events: none;
}

.project-index {
  display: grid;
  grid-template-columns: minmax(240px, 28vw) minmax(0, 1fr);
  gap: clamp(28px, 3vw, 54px);
  align-items: center;
  padding: 7vh 124px 7vh 7vw;
}

.index-copy {
  max-width: 410px;
}

.folio {
  margin: 0 0 clamp(26px, 5vh, 58px);
  font-size: 28px;
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: 0;
  color: rgba(237, 232, 208, 0.72);
}

.index-copy h2,
.poem-panel h2 {
  max-width: 100%;
  margin: 0;
  font-family: var(--portfolio-font);
  font-size: clamp(42px, 5.2vw, 86px);
  font-weight: bold;
  line-height: 0.98;
  letter-spacing: 0;
  color: var(--cream);
}

.index-copy p,
.type-note {
  max-width: 540px;
  margin: clamp(24px, 4vh, 46px) 0 0;
  font-size: clamp(19px, 1.48vw, 24px);
  font-weight: 500;
  line-height: 1.75;
  color: rgba(237, 232, 208, 0.94);
}

.polaroid-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(150px, 1fr));
  gap: clamp(16px, 2vw, 28px);
  align-items: center;
  max-width: 960px;
}

.project-polaroid {
  display: grid;
  grid-template-rows: minmax(0, 1fr) auto;
  gap: 12px;
  min-width: 0;
  min-height: 0;
  padding: clamp(10px, 1.2vw, 16px) clamp(10px, 1.2vw, 16px) clamp(18px, 2vw, 28px);
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  background: #ede8d0;
  border: 0;
  box-shadow:
    0 20px 54px rgba(18, 6, 12, 0.36),
    inset 0 0 22px rgba(59, 30, 41, 0.08);
  transform: rotate(var(--tilt, -2deg));
  transition:
    transform 280ms cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 280ms cubic-bezier(0.2, 0.8, 0.2, 1),
    filter 280ms cubic-bezier(0.2, 0.8, 0.2, 1);
}

.project-polaroid:nth-child(2n) {
  --tilt: 1.8deg;
}

.project-polaroid:nth-child(3n) {
  --tilt: -0.8deg;
}

.project-polaroid:hover {
  box-shadow:
    0 28px 68px rgba(18, 6, 12, 0.46),
    inset 0 0 22px rgba(59, 30, 41, 0.08);
  transform: rotate(0deg) translateY(-8px);
}

.card-image {
  display: grid;
  place-items: center;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: var(--plum);
}

.card-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(100%) sepia(0.12) saturate(0.72) contrast(1.08);
  transition:
    filter 360ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 360ms cubic-bezier(0.2, 0.8, 0.2, 1);
}

.project-polaroid:hover .card-image img {
  filter: grayscale(0%) sepia(0.08) saturate(0.94) contrast(1.05);
  transform: scale(1.035);
}

.card-copy {
  display: grid;
  gap: 5px;
  color: #3b1e29;
  text-shadow: var(--ink-shadow);
}

.card-copy span,
.card-copy strong,
.card-copy em {
  font-family: var(--portfolio-font);
  letter-spacing: 0;
}

.card-copy span {
  font-size: 28px;
  font-weight: 600;
  color: rgba(59, 30, 41, 0.7);
}

.card-copy strong {
  font-size: clamp(18px, 1.6vw, 25px);
  font-weight: 600;
  line-height: 1.12;
}

.card-copy em {
  font-size: clamp(15px, 1.12vw, 18px);
  font-weight: 500;
  font-style: normal;
  line-height: 1.45;
  color: rgba(59, 30, 41, 0.78);
}

.detail-spread {
  display: grid;
  grid-template-columns: minmax(0, 37vw) minmax(0, 63vw);
  gap: clamp(36px, 4.5vw, 76px);
  align-items: center;
  padding: 7vh 176px 7vh 7vw;
}

.poem-panel {
  min-width: 0;
  max-width: 520px;
}

.detail-line {
  max-width: 100%;
  margin: clamp(28px, 5vh, 50px) 0 0;
  font-size: clamp(24px, 2.45vw, 38px);
  font-weight: 600;
  line-height: 1.35;
  color: var(--cream);
}

.artifact-panel {
  display: grid;
  place-items: center;
  min-width: 0;
}

.artifact-card {
  display: grid;
  grid-template-rows: minmax(0, 1fr) auto;
  gap: clamp(16px, 2vw, 28px);
  width: min(47vw, 800px);
  aspect-ratio: 4 / 3;
  margin: 0;
  padding: clamp(22px, 2.7vw, 42px);
  background: #ede8d0;
  border-radius: 24px;
  box-shadow:
    0 34px 90px var(--paper-shadow),
    inset 0 0 34px rgba(59, 30, 41, 0.08);
  transform: translateX(-40px);
}

.detail-image {
  display: grid;
  place-items: center;
  width: 100%;
  aspect-ratio: 4 / 3;
  min-height: 0;
  overflow: hidden;
  cursor: pointer;
  text-decoration: none;
}

.detail-image img {
  display: block;
  width: 100%;
  max-width: 100%;
  height: 100%;
  max-height: 100%;
  aspect-ratio: 4 / 3;
  object-fit: contain;
  filter: grayscale(100%) sepia(0.12) saturate(0.72) contrast(1.08);
  box-shadow: 0 24px 58px rgba(18, 6, 12, 0.28);
  transition:
    filter 320ms cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 320ms cubic-bezier(0.2, 0.8, 0.2, 1);
}

.detail-image:hover img {
  filter: grayscale(0%) sepia(0.04) saturate(0.96) contrast(1.04);
  transform: scale(1.012);
}

.detail-caption {
  display: flex;
  gap: 18px;
  align-items: center;
  justify-content: flex-end;
  min-width: 0;
  color: rgba(59, 30, 41, 0.82);
  text-shadow: var(--ink-shadow);
}

.detail-caption span,
.detail-caption strong,
.detail-caption a {
  font-family: var(--portfolio-font);
  font-size: 20px;
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: 0;
}

.detail-caption a {
  color: rgba(59, 30, 41, 0.82);
  text-decoration: none;
}

.detail-caption a:hover {
  text-decoration: underline;
}

.thanks-spread {
  display: grid;
  place-items: center start;
  padding: 9vh 124px 9vh 8vw;
}

.thanks-copy {
  position: relative;
  z-index: 2;
  display: grid;
  gap: clamp(10px, 1.8vh, 18px);
  max-width: min(82vw, 1040px);
  color: var(--cream);
  text-shadow: var(--ink-shadow);
}

.thanks-copy h2 {
  max-width: 980px;
  margin: 0 0 clamp(18px, 4vh, 42px);
  font-family: var(--portfolio-font);
  font-size: clamp(52px, 8vw, 132px);
  font-weight: bold;
  line-height: 0.96;
  letter-spacing: 0;
}

.thanks-copy p {
  margin: 0;
  font-family: var(--portfolio-font);
  font-size: clamp(28px, 3.25vw, 48px);
  font-weight: 500;
  line-height: 1.38;
  letter-spacing: 0;
}

@media (max-width: 768px) {
  .services-spread::before,
  .project-index::before,
  .detail-spread::before,
  .thanks-spread::before {
    width: 28px;
  }

  .services-spread {
    padding: 72px 28px 58px 28px;
    background-position: center;
  }

  .services-spread .services-copy {
    top: 50%;
    left: 47%;
    width: min(72vw, 360px);
    max-width: min(72vw, 360px);
  }

  .services-copy p {
    font-size: clamp(30px, 9.5vw, 48px);
    line-height: 1.32;
  }

  .project-index,
  .detail-spread,
  .thanks-spread {
    height: 100vh;
    padding: 72px 46px 58px 22px;
  }

  .project-index {
    grid-template-columns: 1fr;
    gap: 26px;
    align-content: center;
  }

  .index-copy {
    max-width: 100%;
  }

  .folio {
    margin-bottom: 18px;
    font-size: 20px;
  }

  .index-copy h2,
  .poem-panel h2 {
    max-width: 100%;
    font-size: clamp(30px, 10vw, 48px);
  }

  .index-copy p,
  .type-note {
    max-width: 100%;
    margin-top: 16px;
    font-size: 17px;
    line-height: 1.7;
  }

  .polaroid-grid {
    grid-template-columns: repeat(3, minmax(78px, 1fr));
    gap: 10px;
  }

  .project-polaroid {
    gap: 6px;
    padding: 7px 7px 12px;
  }

  .card-copy strong {
    font-size: 14px;
    line-height: 1.12;
  }

  .card-copy em {
    display: none;
  }

  .detail-spread {
    grid-template-columns: 1fr;
    gap: 26px;
    align-content: center;
    padding-right: 58px;
  }

  .poem-panel {
    max-width: 100%;
  }

  .detail-line {
    max-width: 100%;
    margin-top: 18px;
    font-size: clamp(20px, 5.6vw, 28px);
  }

  .artifact-card {
    width: 100%;
    max-width: 500px;
    aspect-ratio: 4 / 3;
    padding: clamp(14px, 5vw, 22px);
    border-radius: 20px;
  }

  .detail-caption {
    gap: 12px;
    justify-content: flex-start;
  }

  .detail-caption span,
  .detail-caption strong,
  .detail-caption a {
    font-size: 17px;
  }

  .thanks-copy {
    max-width: 100%;
    gap: 10px;
  }

  .thanks-copy h2 {
    font-size: clamp(34px, 12vw, 58px);
  }

  .thanks-copy p {
    font-size: clamp(20px, 5.8vw, 28px);
  }
}
</style>
