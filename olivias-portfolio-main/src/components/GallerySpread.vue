<template>
  <section id="gallery" class="gallery-spread">
    <div class="lace-spine" aria-hidden="true"></div>
    <div class="right-lace" aria-hidden="true"></div>

    <aside class="about-panel">
      <p class="folio">關於我</p>

      <h1>
        謝翊汝
        <span>Olivia</span>
      </h1>

      <div class="about-copy">
        <p>
          我擁有橫跨行政、展覽策劃、表演藝術與零售銷售的多元背景。這段旅程訓練我在不同角色之間快速切換，
          深入理解人的需求，並在有限時間內整合資源、推動專案前進。
        </p>
        <p>
          因為熱愛打造直覺且有溫度的數位體驗，我轉向介面與使用者體驗設計。對我而言，設計是將人的故事與
          可被使用的介面連結起來，把複雜需求轉化為清楚、優雅且具有影響力的解法。
        </p>

        <div class="about-details">
          <section>
            <h2>學歷</h2>
            <p>國立暨南國際大學</p>
            <p>原住民族文化產業學士，文創產業組</p>
            <p>2018 - 2022</p>
            <p>使用者介面與前端開發，職業訓練課程，2026</p>
          </section>

          <section>
            <h2>語言</h2>
            <p>中文，母語</p>
            <p>英文，流利</p>
          </section>

          <section>
            <h2>技能</h2>
            <p>介面體驗設計與線框規劃</p>
            <p>使用者研究與分析</p>
            <p>專案管理</p>
            <p>跨部門溝通</p>
            <p>策展與視覺陳列</p>
          </section>
        </div>
      </div>
    </aside>

    <div class="portrait-panel">
      <figure class="polaroid">
        <span class="photo-frame">
          <img :src="profilePhoto" alt="謝翊汝 Olivia 肖像" />
        </span>
        <figcaption>謝翊汝 / Olivia</figcaption>
      </figure>
    </div>
  </section>
</template>

<script setup>
import profilePhoto from '../assets/profile-p.jpg'
</script>

<style scoped>
.gallery-spread {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 42vw) minmax(0, 58vw);
  flex: 0 0 100vw;
  width: 100vw;
  height: 100vh;
  padding: 9vh 8vw 9vh 104px;
  overflow: hidden;
  scroll-snap-align: start;
  color: #ede8d0;
  font-family: var(--portfolio-font);
  text-shadow: 1px 1px 1px rgba(0, 0, 0, 0.15);
  background:
    radial-gradient(circle, rgba(99, 107, 47, 0.45) 0 6px, transparent 6.5px),
    linear-gradient(90deg, rgba(237, 232, 208, 0.045), transparent 35%),
    #3b1e29;
  background-size:
    54px 54px,
    auto;
}

.lace-spine,
.right-lace {
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: 3;
  width: 80px;
  background-image: url("../assets/lace.png");
  background-repeat: repeat-y;
  background-position: center top;
  background-size: cover;
  filter: brightness(1.08) drop-shadow(0 0 18px rgba(237, 232, 208, 0.14));
  opacity: 0.9;
  pointer-events: none;
}

.lace-spine {
  left: 0;
}

.right-lace {
  right: 0;
}

.about-panel,
.portrait-panel {
  position: relative;
  z-index: 4;
  min-width: 0;
}

.about-panel {
  display: flex;
  flex-direction: column;
  justify-content: center;
  max-width: 760px;
}

.folio {
  margin: 0 0 7vh;
  font-size: 13px;
  font-weight: bold;
  line-height: 1.4;
  letter-spacing: 0;
  color: rgba(237, 232, 208, 0.72);
}

.about-panel h1 {
  max-width: 100%;
  margin: 0;
  font-family: var(--portfolio-font);
  font-size: clamp(38px, 5vw, 78px);
  font-weight: bold;
  line-height: 0.96;
  letter-spacing: 0;
  color: #ede8d0;
}

.about-panel h1 span {
  display: block;
}

.about-copy {
  display: grid;
  gap: 16px;
  max-width: 800px;
  margin: 4.5vh 0 0;
  color: rgba(237, 232, 208, 0.95);
}

.about-copy p {
  margin: 0;
  font-family: var(--portfolio-font);
  font-size: clamp(18px, 1.28vw, 23px);
  font-weight: 500;
  line-height: 1.76;
  letter-spacing: 0;
}

.about-details {
  display: grid;
  grid-template-columns: 1.25fr 0.72fr 1fr;
  gap: clamp(14px, 2vw, 28px);
  margin-top: 8px;
}

.about-details section {
  min-width: 0;
}

.about-details h2 {
  margin: 0 0 8px;
  font-family: var(--portfolio-font);
  font-size: clamp(18px, 1.35vw, 24px);
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: 0;
  color: #ede8d0;
}

.about-details p + p {
  margin-top: 5px;
}

.portrait-panel {
  display: grid;
  place-items: center;
  padding: 2vh 8vw 2vh 2vw;
}

.polaroid {
  display: grid;
  gap: clamp(18px, 2.2vw, 30px);
  width: min(34vw, 480px);
  margin: 0 7vw 0 0;
  padding: clamp(16px, 1.8vw, 24px) clamp(16px, 1.8vw, 24px) clamp(34px, 4vw, 58px);
  background: #ede8d0;
  box-shadow:
    0 34px 90px rgba(18, 6, 12, 0.42),
    inset 0 0 28px rgba(59, 30, 41, 0.08);
  transform: rotate(-4deg);
}

.photo-frame {
  display: grid;
  place-items: center;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  background: #3b1e29;
}

.photo-frame img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.78) sepia(0.08) saturate(0.82) contrast(1.05);
}

.polaroid figcaption {
  margin: 0;
  font-family: var(--portfolio-font);
  font-size: clamp(17px, 1.45vw, 22px);
  font-weight: 600;
  line-height: 1.2;
  text-align: center;
  color: #3b1e29;
  text-shadow: 1px 1px 1px rgba(0, 0, 0, 0.15);
}

@media (max-width: 768px) {
  .gallery-spread {
    grid-template-columns: 1fr;
    gap: 18px;
    height: 100vh;
    padding: 58px 22px 42px 46px;
    overflow: hidden;
    align-content: center;
  }

  .lace-spine {
    width: 28px;
  }

  .right-lace {
    display: none;
  }

  .about-panel {
    max-width: 100%;
  }

  .folio {
    margin-bottom: 18px;
    font-size: 11px;
  }

  .about-panel h1 {
    max-width: 100%;
    font-size: clamp(34px, 12vw, 52px);
  }

  .about-copy {
    max-width: 100%;
    margin-top: 14px;
    gap: 9px;
  }

  .about-copy p {
    max-width: 100%;
    font-size: 14px;
    line-height: 1.55;
  }

  .about-details {
    grid-template-columns: 1fr;
    gap: 6px;
    margin-top: 4px;
  }

  .about-details h2 {
    margin-bottom: 3px;
    font-size: 15px;
  }

  .about-details p + p {
    margin-top: 2px;
  }

  .portrait-panel {
    display: grid;
    place-items: center;
    padding: 0 8vw 0 0;
  }

  .polaroid {
    width: min(62vw, 220px);
    margin: 0 auto;
    padding: 9px 9px 22px;
    transform: rotate(-2.4deg);
  }
}
</style>
