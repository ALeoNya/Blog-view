<template>
  <div class="steam-dashboard">
    <div class="content-container">
      <header class="profile-header">
        <div class="steam-avatar-wrapper">
          <img :src="user.avatar" class="steam-avatar" alt="Avatar" />
          <img :src="user.frame" class="steam-frame" alt="Frame" />
        </div>
        <div class="user-info">
          <h1 class="username">{{ user.name }}</h1>
          <p class="status">在线 <span class="dot"></span></p>
        </div>
      </header>

      <section class="games-section">
        <h3 class="section-title">最近游玩 (前3)</h3>
        <div class="games-grid">
          <div
            v-for="(game, index) in recentGames"
            :key="index"
            class="game-card"
          >
            <div class="game-img-wrapper">
              <img :src="game.image" :alt="game.name" />
              <div class="play-overlay">
                <span>{{ game.playtime }} 小时</span>
              </div>
            </div>
            <div class="game-details">
              <h4>{{ game.name }}</h4>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

// 模拟数据（实际开发中通过 API 获取）
const user = ref({
  name: "Gamer_Explorer",
  avatar:
    "https://shared.fastly.steamstatic.com/community_assets/images/items/2459330/11bbadea5154c316c883df0f3f1944395b3715b8.gif",
  frame:
    "https://shared.fastly.steamstatic.com/community_assets/images/items/1546790/558efce86af3043bda6ac5078e1801dc7b587de7.png",
});

const recentGames = ref([
  {
    name: "艾尔登法环",
    playtime: "128",
    image:
      "https://shared.cloudflare.steamstatic.com/store_apps/1245620/header.jpg",
  },
  {
    name: "赛博朋克 2077",
    playtime: "85",
    image:
      "https://shared.cloudflare.steamstatic.com/store_apps/1091500/header.jpg",
  },
  {
    name: "反恐精英 2",
    playtime: "1250",
    image:
      "https://shared.cloudflare.steamstatic.com/store_apps/730/header.jpg",
  },
]);
</script>

<style scoped>
/* 核心色彩与布局 */
.steam-dashboard {
  position: relative;
  width: 100%;
  height: 100%;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* 背景弧线设计 */
.bg-curves {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}

.curve {
  position: absolute;
  border-radius: 50%;
  background: #009dbd;
  opacity: 0.1;
  filter: blur(50px);
}

/* 内容容器 */
.content-container {
  position: relative;
  z-index: 1;
  width: 90%;
  max-width: 800px;
  background-color: rgba(255, 255, 255, 0.7);
  padding: 40px;
  border-radius: 20px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.05);
}

/* 头像部分优化 */
.profile-header {
  display: flex;
  align-items: center;
  gap: 25px;
  margin-bottom: 40px;
}

.steam-avatar-wrapper {
  position: relative;
  width: 120px;
  height: 120px;
  flex-shrink: 0;
}

.steam-avatar {
  width: 80%;
  height: 80%;
  position: absolute;
  top: 10%;
  left: 10%;
  object-fit: cover;
  border: 2px solid #009dbd;
}

.steam-frame {
  position: absolute;
  width: 100%;
  height: 100%;
  z-index: 2;
  pointer-events: none;
}

.username {
  font-size: 2rem;
  color: #009dbd;
  margin: 0;
}

.status {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #666;
}

.dot {
  width: 10px;
  height: 10px;
  background-color: #57cbde;
  border-radius: 50%;
  display: inline-block;
  box-shadow: 0 0 8px #57cbde;
}

/* 游戏卡片动画 */
.section-title {
  border-left: 4px solid #009dbd;
  padding-left: 15px;
  margin-bottom: 20px;
  color: #444;
}

.games-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.game-card {
  cursor: pointer;
  transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.game-img-wrapper {
  position: relative;
  overflow: hidden;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

.game-img-wrapper img {
  width: 100%;
  display: block;
}

.play-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 157, 189, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  opacity: 0;
  transition: opacity 0.3s;
}

.game-card:hover {
  transform: translateY(-8px) scale(1.05);
}

.game-card:hover .play-overlay {
  opacity: 1;
}

.game-details h4 {
  /* margin-top: 10px; */
  font-size: 0.9rem;
  text-align: center;
  color: #555;
}
</style>
