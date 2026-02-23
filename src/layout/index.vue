<script lang="ts" setup>
  import Menu from '@/components/menu.vue'
  import PageHeader from '@/components/pageHeader.vue'
</script>
<template> 
    <div class="blogs-admin">
      <el-container class="container">
        <!-- 左侧菜单 -->
        <el-aside class="Aside">
          <div class="Aside-header">
            <div class="system-name">
              <span class="font">汽贸后台管理系统</span>
            </div>
            <div class="to-home-page">
              <el-icon><House /></el-icon>
              <span class="font">Home Page</span>
            </div>
          </div>
          <Menu style="width: 180px;"></Menu>
        </el-aside>
        <el-container>
          <!-- 页头 -->
          <el-header class="Header">
            <PageHeader></PageHeader>
          </el-header>
          <!-- 内容 -->
          <el-main class="Main">
            <router-view style="margin: 0%;padding: 0%;"></router-view>
          </el-main>
        </el-container>
      </el-container>
    </div>
</template>

<style scoped>
  .blogs-admin {
    height: 100%;
    width: 100%;
  }

  .container {
    height: 100%;
    width: 100%;
  }
  .Aside {
    background-color: #8A7AE8;
    width: 225px;
  }
  .Header {
    /* background-color: deeppink; */
    margin: 10px;
    padding: 0%;
    height: 40px;
  }
  .Main {
    background-color: rgb(237, 242, 247);
  }
  .Aside-header {
    height: 15%;
    width: 205px;
    background-color: rgb(237, 242, 247)
  }
  .system-name {
    height: 50%;
    width: 100%;
    background-color: #ffffff;
    margin-bottom: 10px;
    display: flex;  
    justify-content: center; /* 水平居中 */  
    align-items: center; /* 垂直居中 */ 
  }
  .to-home-page {
    height: 50%;
    width: 100%;
    background-color: #ffffff;
    display: flex;  
    justify-content: center; /* 水平居中 */  
    align-items: center; /* 垂直居中 */ 
  }
  .font {
    font-size: medium;
    font-family: 
      Inter, -apple-system,
      BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
  }
</style>