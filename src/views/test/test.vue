<template>
  <div class="option-wrapper">
    <div class="sidebar-container">
      <div 
        v-for="(item, index) in options" 
        :key="index"
        class="menu-option"
      >
        <span class="label">{{ item }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
// 这里可以根据需要定义选项内容
const options = ['选项一', '选项二', '选项三'];
</script>

<style scoped>
/* 基础变量 */
:root {
  --primary-color: #3498db;
  --extend-dist: 15px; /* 越过线的距离 */
}

.option-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
}

/* 右侧垂直分界线 */
.sidebar-container {
  display: flex;
  flex-direction: column;
  gap: 12px;
  border-right: 2px solid #e0e0e0; 
  padding-right: 2px; /* 给生长留出微小缝隙感，或设为0贴合 */
}

.menu-option {
  position: relative;
  width: 100px;
  height: 36px;
  background-color: #3498db;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 14px;
  /* 确保文字不会因为右侧变化而抖动 */
  transition: background-color 0.3s;
}

/* 核心：负责延伸的矩形部分 */
.menu-option::before {
  content: '';
  position: absolute;
  top: 0;
  left: 100%; /* 从主体的右侧边缘开始 */
  height: 100%;
  width: 0;
  background-color: #3498db;
  transition: width 0.3s ease;
}

/* 核心：右侧淡入的小三角形 */
.menu-option::after {
  content: '';
  position: absolute;
  /* 初始位置：在更靠右的地方，配合 opacity 实现从右往左划入 */
  right: -20px; 
  top: 50%;
  transform: translateY(-50%);
  border-top: 4px solid transparent;
  border-bottom: 4px solid transparent;
  border-left: 5px solid rgba(255, 255, 255, 0.9);
  opacity: 0;
  transition: all 0.3s ease;
  pointer-events: none;
}

/* 悬停逻辑 */
.menu-option:hover::before {
  width: 18px; /* 越过分界线的长度 */
}

.menu-option:hover::after {
  opacity: 1;
  right: -12px; /* 最终停留在延伸后的位置 */
}

.menu-option:hover {
  background-color: #2980b9; /* 稍微深一点的悬停色 */
}

.label {
  position: relative;
  z-index: 2; /* 确保文字始终在最上层 */
}
</style>