<template>
  <div class="menu-container">
    <div class="menu-option-viewport" @wheel.prevent="handleWheel">
      <div
        class="menu-option-wrapper"
        :style="wrapperStyle"
        @transitionend="handleTransitionEnd"
      >
        <div
          v-for="(item, index) in displayOptions"
          :key="`${item.id}-${index}`"
          :class="['nav-item', { active: activeView === item.id }]"
          @click="switchTab(item, index)"
        >
          <span class="dot"></span>
          <span class="label">{{ item.label }}</span>
        </div>
      </div>
    </div>

    <div class="menu-show">
      <transition name="endfield-fade" mode="out-in">
        <component :is="currentComp" :key="activeView" />
      </transition>
    </div>
  </div>
</template>

<script setup>
import { shallowRef, ref, computed } from "vue";

const props = defineProps({
  options: {
    type: Array,
    required: true,
  },
});

// --- 常量与配置 ---
const ITEM_HEIGHT = 44; // 高度(24) + 间隔(20)
const BASE_LEN = props.options.length;

// 1. 构造循环数组
const displayOptions = computed(() => {
  return [...props.options, ...props.options, ...props.options];
});

// 2. 状态管理
const activeView = ref(props.options[0]?.id);
const currentComp = shallowRef(props.options[0]?.component);
// 初始指向中间组的第一个元素，且因为我们要固定在第二行，初始索引保持在真实数据的起点
const activeIndex = ref(BASE_LEN);
const isTransitioning = ref(true);

// 3. 计算位移：关键点在于 (activeIndex - 1)
const wrapperStyle = computed(() => {
  // 减1确保当前激活项上方留出一个位置，即当前项占据第二行
  const offset = -((activeIndex.value - 1) * ITEM_HEIGHT);
  return {
    transform: `translateY(${offset}px)`,
    transition: isTransitioning.value
      ? "transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)"
      : "none",
  };
});

// 4. 切换逻辑
const switchTab = (item, index) => {
  activeView.value = item.id;
  activeIndex.value = index;
  currentComp.value = item.component;
};

// 5. 无缝衔接处理
const handleTransitionEnd = () => {
  if (activeIndex.value < BASE_LEN) {
    isTransitioning.value = false;
    activeIndex.value += BASE_LEN;
  } else if (activeIndex.value >= BASE_LEN * 2) {
    isTransitioning.value = false;
    activeIndex.value -= BASE_LEN;
  }

  setTimeout(() => {
    isTransitioning.value = true;
  }, 20);
};

// 6. 滚轮支持
const handleWheel = (e) => {
  const direction = e.deltaY > 0 ? 1 : -1;
  const nextIdx = activeIndex.value + direction;
  // 边界保护：防止滚动过快超出三倍数组范围
  if (nextIdx >= 0 && nextIdx < displayOptions.value.length) {
    const targetItem = displayOptions.value[nextIdx];
    switchTab(targetItem, nextIdx);
  }
};
</script>

<style scoped>
.menu-container {
  display: flex;
  margin-top: 100px;
  width: 800px;
  height: 500px;
  /* background-color: rgba(255, 255, 255, 0.7); */
  background-color: rgba(0, 0, 0, 0.7);
  color: #fff;
  align-items: center;
  overflow: hidden;
}

/* 侧边导航视口 */
.menu-option-viewport {
  width: 300px;
  /* 精确高度：44px * 4 = 176px */
  height: 176px;
  overflow: hidden;
  position: relative;
  /* 增加边缘遮罩深度，突出第二行的中心感 */
  -webkit-mask-image: linear-gradient(
    to bottom,
    transparent 0%,
    black 25%,
    black 50%,
    black 75%,
    transparent 100%
  );
  mask-image: linear-gradient(
    to bottom,
    transparent 0%,
    black 25%,
    black 50%,
    black 75%,
    transparent 100%
  );
}

.menu-option-wrapper {
  display: flex;
  flex-direction: column;
  gap: 20px;
  will-change: transform;
}

/* .nav-item {
  height: 24px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 20px;
  opacity: 0.2;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  padding-left: 10px;
} */
.nav-item {
  /* 尺寸设置 */
  width: 200px;
  height: 40px;

  /* 布局与间距 */
  display: flex;
  align-items: center;
  justify-content: center; /* 让文字居中 */
  gap: 10px; /* 缩小间隙以适应宽度 */
  padding: 0 10px;

  /* 视觉样式 */
  background-color: #ffffff; /* 必须有背景色阴影才明显 */
  border-radius: 6px; /* 轻微圆角让矩形更现代 */
  opacity: 1; /* 恢复不透明度，按钮通常需要清晰可见 */
  cursor: pointer;

  /* 阴影效果：水平 垂直 模糊 颜色 */
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);

  /* 动画过渡 */
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* 交互效果：鼠标悬停时阴影加深或上移 */
.nav-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
  opacity: 0.9;
}

/* 选中项样式优化 */
.nav-item.active {
  opacity: 1;
  transform: translateX(25px) scale(1.1); /* 选中的项向右弹射更多 */
  color: #ffcf00;
}

.dot {
  width: 4px;
  height: 4px;
  background: #000000;
  transform: rotate(45deg);
  transition: background 0.3s;
}

.nav-item.active .dot {
  background: #ffcf00;
  box-shadow: 0 0 15px #ffcf00;
  transform: rotate(45deg) scale(1.6);
}

.label {
  font-size: 18px;
  letter-spacing: 1px;
  font-weight: 500;
  color: #000;
}

/* 右侧内容 */
.menu-show {
  flex: 1;
  width: 500px;
  height: 100%;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.05) 0%,
    transparent 100%
  );
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(10px);
}

/* 切换动画 */
.endfield-fade-enter-active,
.endfield-fade-leave-active {
  transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1); /* 带有弹性效果 */
}

.endfield-fade-enter-from {
  opacity: 0;
  transform: translateY(20px); /* 改为上下滑入，更有纵向滚动的连贯感 */
  filter: blur(10px);
}

.endfield-fade-leave-to {
  opacity: 0;
  transform: translateY(-20px);
  filter: blur(10px);
}
</style>
