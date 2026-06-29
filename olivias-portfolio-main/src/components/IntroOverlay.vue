<template>
  <section
    v-if="isVisible"
    ref="overlayRef"
    class="intro-overlay"
    aria-label="Portfolio opening"
    @click="dismiss"
    @wheel.prevent="dismiss"
  >
    <div ref="paperRef" class="intro-paper">
      <p class="paper-kicker">Olivia Sakai Portfolio</p>
      <h1>
        Olivia Sakai
        <span>Portfolio</span>
      </h1>
      <p class="paper-line">Selected works in stage, identity, and interface design.</p>
      <p class="paper-note">click / scroll</p>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import gsap from 'gsap'

const emit = defineEmits(['intro-complete'])

const overlayRef = ref(null)
const paperRef = ref(null)
const isVisible = ref(true)
const isLeaving = ref(false)

const dismiss = () => {
  if (isLeaving.value) return

  isLeaving.value = true

  gsap
    .timeline({
      defaults: { ease: 'power3.inOut' },
      onComplete: () => {
        isVisible.value = false
        emit('intro-complete')
      },
    })
    .to(paperRef.value, {
      x: '-92vw',
      y: '-82vh',
      rotation: -28,
      opacity: 0,
      duration: 1.25,
    })
    .to(
      overlayRef.value,
      {
        autoAlpha: 0,
        duration: 0.48,
      },
      '<0.62',
    )
}
</script>

<style scoped>
.intro-overlay {
  position: fixed;
  inset: 0;
  z-index: 20;
  display: grid;
  place-items: center;
  overflow: hidden;
  cursor: pointer;
  background:
    radial-gradient(circle, rgba(237, 232, 208, 0.2) 0 0.8px, transparent 0.9px),
    radial-gradient(circle at 48% 42%, rgba(237, 232, 208, 0.1), transparent 32%),
    linear-gradient(135deg, rgba(77, 35, 52, 0.72), rgba(30, 11, 20, 0.94)),
    #3b1e29;
  background-size:
    22px 22px,
    auto,
    auto,
    auto;
}

.intro-paper {
  position: relative;
  z-index: 2;
  display: grid;
  place-items: center;
  width: min(78vw, 820px);
  min-height: min(66vh, 560px);
  padding: 9vh 7vw;
  text-align: center;
  color: #636b2f;
  text-shadow: 1px 1px 1px rgba(0, 0, 0, 0.15);
  background: #ede8d0;
  border: 1px solid rgba(99, 107, 47, 0.16);
  border-radius: 24px;
  box-shadow:
    inset 0 0 28px rgba(59, 30, 41, 0.08),
    inset 0 0 90px rgba(255, 255, 255, 0.18),
    0 42px 120px rgba(18, 6, 12, 0.5);
  transform: rotate(-4.5deg);
}

.intro-overlay::before {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  z-index: 1;
  width: 80px;
  content: "";
  background-image: url("../assets/lace.png");
  background-repeat: repeat-y;
  background-position: center top;
  background-size: cover;
  filter: brightness(1.08) drop-shadow(0 0 18px rgba(237, 232, 208, 0.14));
  opacity: 0.9;
  pointer-events: none;
}

.intro-paper::after {
  position: absolute;
  inset: 20px;
  content: "";
  border: 1px solid rgba(99, 107, 47, 0.18);
  border-radius: 18px;
  pointer-events: none;
}

.paper-kicker,
.paper-note,
.paper-line {
  margin: 0;
  font-family: "Courier New", Courier, monospace;
  color: #636b2f;
  letter-spacing: 0;
}

.paper-kicker {
  align-self: end;
  font-size: clamp(12px, 1.2vw, 15px);
  font-weight: bold;
  text-transform: uppercase;
}

.intro-paper h1 {
  max-width: 650px;
  margin: 18px 0 12px;
  font-family: "Courier New", Courier, monospace;
  font-size: clamp(54px, 8vw, 112px);
  font-weight: bold;
  line-height: 0.92;
  letter-spacing: 0;
  color: #636b2f;
}

.intro-paper h1 span {
  display: block;
}

.paper-line {
  max-width: 430px;
  font-size: clamp(14px, 1.35vw, 18px);
  font-weight: bold;
  line-height: 1.55;
}

.paper-note {
  align-self: start;
  margin-top: 18px;
  font-size: 12px;
  font-weight: bold;
}

@media (max-width: 768px) {
  .intro-overlay::before {
    width: 28px;
  }

  .intro-paper {
    width: calc(100vw - 72px);
    min-height: 56vh;
    margin-left: 28px;
    padding: 8vh 9vw;
    transform: rotate(-3deg);
  }

  .intro-paper h1 {
    font-size: clamp(44px, 13vw, 74px);
  }

  .paper-line {
    font-size: 13px;
  }
}
</style>
