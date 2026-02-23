<template>
  <!-- <el-icon><ArrowRight /></el-icon> -->
  <div class="container">
    <el-icon class="icon-menu"><Menu /></el-icon>
    <!-- 跳转 -->
    <span class="click" @click="">主页</span> 
    <el-breadcrumb separator-icon="ArrowRight"
    style="cursor: pointer; margin: 10px 0; display:inline-block;margin-left: 10px; ">
      <el-breadcrumb-item :to="item.path" v-for="item in pathList" :key="item.id">{{ item.meta.title }}</el-breadcrumb-item>
    </el-breadcrumb>
    <!-- 退出登录 -->
    <el-button type="primary" @click="logout()">退出登录</el-button>
  </div>
  <!-- 面包屑 -->

</template>
<script lang="ts" setup>
import { getNames } from '@/apis/pageHeader/header';
import { useRouter,useRoute } from 'vue-router';
import { ref,onMounted,watch } from 'vue';

const route = useRoute();
const router = useRouter();
const pathList = ref();

const logout = () => {
  router.push("/login")
}

const getCurrentPath = () => {
    console.log(route.matched);
    pathList.value = route.matched.filter(item => item.meta && item.meta.title);
}
 
onMounted(() => {
    getCurrentPath();
})
 
watch(route, (to, from) => {
    pathList.value = to.matched.filter(item => item.meta && item.meta.title);
    console.log(to);
    console.log(from);
}, { immediate: true });

</script>
<style>
.logout {
  margin-left: auto;
}
.header {
  height: 100%;
  width: 100%;
}
.container {
  display: flex;  
  align-items: stretch; /* 确保子元素高度一致 */ 
  justify-self: space-between;
}
.click {
  margin-top: 4px;
}
.icon-menu {
  margin-top: 9px;
}
</style>