<template>
  <section class="detail-spread">
    <div class="content">
      <h2>作品研究</h2>
      <p>這裡保留給未來更完整的作品紀錄。</p>
    </div>
  </section>
</template>

<script setup>
</script>

<style scoped>
.detail-spread {
  display: grid;
  place-items: center;
  width: 100%;
  min-height: 100vh;
  color: #ede8d0;
  font-family: var(--portfolio-font);
  text-shadow: 1px 1px 1px rgba(0, 0, 0, 0.15);
  background:
    radial-gradient(circle, rgba(99, 107, 47, 0.45) 0 6px, transparent 6.5px),
    #3b1e29;
  background-size: 54px 54px;
}

.content {
  width: min(100% - 48px, 620px);
  text-align: center;
}

.content h2 {
  margin: 0 0 18px;
  font-family: var(--portfolio-font);
  font-size: clamp(34px, 6vw, 72px);
  font-weight: bold;
  line-height: 1;
}

.content p {
  margin: 0;
  font-size: clamp(21px, 2.7vw, 30px);
  font-weight: 500;
  line-height: 1.8;
}
</style>
