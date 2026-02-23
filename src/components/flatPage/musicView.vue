<template>
  <div class="steam-dashboard" @click="triggerAnimation">
    <div class="shadow-overlay"></div>

    <div :class="['ring-emitter', { 'ring-active': isClicking }]"></div>

    <div class="content-container"></div>
  </div>
</template>

<style scoped>
/* 核心容器 */
.steam-dashboard {
  position: relative;
  width: 100%;
  height: 100%;
  background-color: #0b0e14;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
  /* 设置透视点，让扩散具有近大远小的深度感 */
  perspective: 1200px;
}

/* 扩散环带基础样式 */
.ring-emitter {
  position: absolute;
  /* 起点定位在右下角 */
  bottom: -10%;
  right: -10%;
  width: 100px;
  height: 100px;
  border-radius: 50%;
  border: 12px solid #ffcf00; /* 初始厚度 */
  opacity: 0;
  pointer-events: none;
  z-index: 1;
  /* 重点：设置变换原点在右下，产生向左扩散的拉伸感 */
  transform-origin: bottom right;
  /* 添加阴影增强厚度感 */
  filter: drop-shadow(-15px 10px 20px rgba(255, 207, 0, 0.4));
  will-change: transform, opacity, border-width;
}

/* 触发动画：模拟点击后的扩散 */
.ring-active {
  animation: endfieldExpand 2.5s cubic-bezier(0.15, 0.85, 0.35, 1) forwards;
}

@keyframes endfieldExpand {
  0% {
    transform: scale(1) rotateX(60deg) rotateZ(0deg);
    border-width: 2px;
    opacity: 0;
  }
  10% {
    opacity: 1;
    border-width: 8px;
  }
  50% {
    /* 中段加厚，产生视觉冲击 */
    border-width: 25px;
  }
  100% {
    /* 向左侧扩散拉伸，但不触碰边缘 */
    /* 通过 scale 的非对称缩放 (X大Y小) 模拟椭圆轨迹 */
    transform: scale(12, 4) rotateX(70deg) rotateZ(-15deg) translateX(-50px);
    /* 远点厚度感：边框变细但投影加深 */
    border-width: 2px;
    opacity: 0;
  }
}

/* 增加背景的深度阴影层 */
.shadow-overlay {
  position: absolute;
  inset: 0;
  /* 营造一种左侧深邃、右侧有光的氛围 */
  background: radial-gradient(
    circle at 80% 80%,
    transparent 0%,
    rgba(0, 0, 0, 0.6) 100%
  );
  pointer-events: none;
  z-index: 0;
}
</style>

<script></script>
