<template>  
<section id="update" class="update js-section">
  <div class="update__inner js-obs">
    <div class="update__titleWrap ani-fadeup">
      <h2 class="update__title"><span class="u-font-futura">欢迎光临</span></h2>
      <p class="update__title--sub">
        <span class="u-font-futura">
          这是一个<br>
          关于汽车 贸易的<br class="sp"><br>
          网站 & <br class="sp">系统
        </span>
      </p>
    </div>
    <div class="update__contents">
      <div class="update__box update__news">
        <div class="update__subtitle js-obs ani-fadeup">
          <!-- <h3 class="update__subtitle--heading"><span class="u-font-futura">news</span></h3> -->
          <div class="toPage">
            <div class="update__subtitle--link toPage_left">
              <a  @click="prevPage"><span class="u-font-futura">PREV</span><span class="icon-arrow"></span></a>
            </div>
            <div class="update__subtitle--link toPage_right">
              <a @click="nextPage"><span class="u-font-futura">NEXT</span><span class="icon-arrow"></span></a>
            </div>
          </div>
        </div>
      <div class="left_right">    
        <ul class="update__news--list">  
        <p class="update__title--sub">
          <span class="u-font-futura">
            这是<br>
            正在热销 的车辆<br class="sp"><br>
          </span>
          <el-input v-model="search" style="width: 30%;height: 35px;" size="small" placeholder="Title to search"/><br>
        </p>
        <li class="update__news--item js-obs "
            v-for="(item, id) in showList"   
            :key="item.id"> 
            <a class="update__news--link">
              <!-- 文章标题 -->
              <p class="update__news--title">{{ item.carTitle }}</p> 
              <p class="update__news--title">热销价格：{{ item.sellingPrice }}</p> 
              <!-- 内容介绍 -->
              <p class="update__news--title">{{ item.carAbstract }}</p> 
              <!-- 创建时间 -->
              <p class="update__news--date"> 
                {{ item.createTime }}       <span class="update__news--arrow icon-arrow"></span>
              </p>
            </a>
            <div class="updata__news--pic">
                <img class="lazyLoad" loading="lazy" :src="item.carCover" id="post-th-4603"  onerror="imgError(this,3)">
            </div>
        </li>  
      </ul>
        </div>
      </div>          
      </div>
    </div>
</section> 
</template>  
    
<script lang="ts" setup>  
import { ref, onMounted, onUpdated, computed } from 'vue'

// 刷新如何清空状态重新刷新？执行dom操作都需要执行一遍checkAndAddClass  
const pageid = ref('top');  
// 定义一个函数来检查 pageid 并添加类  
const checkAndAddClass = () => {
  setTimeout(()=>{
    const elements = document.querySelectorAll('.js-obs') as NodeListOf<HTMLElement>;  
    if (pageid.value === 'top') {
      document.body.classList.add('-loaded');
      elements.forEach((element) => {  
      if (!element.classList.contains('-inview')) {  
        element.classList.add('-inview');  
      }   
    })
  }  
  },0)  
};  
// 在组件挂载后执行该函数  
onMounted(checkAndAddClass);

// Menu options to Appear
function navAniAppear() {  
 // 获取所有的.nav-ani元素  
 const menuItems = document.querySelectorAll('.nav-ani');  
  // let menuTimer: number | null = null;  
  // 设置外层定时器，延迟100ms后执行  
  let menuTimer = window.setTimeout(() => {  
    // 遍历每个元素设置内部定时器
    Array.from(menuItems).forEach((($menuItem, i) => {  
      let menuItemTimer = window.setTimeout(() => {  
        $menuItem.classList.add('is-ani');  
      }, 50 * i);  
    }))
  })

}    
    
// Menu options to Leave
function navAniLeave() {  
  const menuItems = document.querySelectorAll('.nav-ani')
}  
// Menu 
document.addEventListener('DOMContentLoaded', () => {  
  const menuElement = document.querySelector('.js-menu') as HTMLElement;  
  const headerElement = document.querySelector('.js-header') as HTMLElement;  
  const logoElement = document.querySelector('.header__logo') as HTMLElement;  
  
  menuElement.addEventListener('click', () => {  
    menuElement.classList.toggle('is-active');  
  
    if (menuElement.classList.contains('is-active')) {  
      // 打开菜单  
      headerElement.classList.add('is-active');  
      // logoElement.classList.add('is-active');  
      document.body.style.overflow = 'hidden';  
  
      setTimeout(() => {  
        navAniAppear(); // 假设这是你的动画函数  
      }, 100);  
    } else {  
      // 关闭菜单  
      navAniLeave(); // 假设这是你的动画函数  
      headerElement.classList.add('is-close');  
      document.body.style.overflow = '';  
      document.documentElement.style.overflow = '';  
  
      setTimeout(() => {  
        headerElement.classList.remove('is-active');  
        // logoElement.classList.remove('is-active');  
  
        setTimeout(() => {  
          headerElement.classList.remove('is-close');  
          const navAniElements = document.querySelectorAll('.nav-ani') as NodeListOf<HTMLElement>;  
          navAniElements.forEach(el => {  
            el.classList.remove('is-leave');  
            el.classList.remove('is-ani');  
          });  
        }, 500);  
      }, 250);  
    }  
  });  
});

// Car list 
// interface Car {
//   car:number
// }

const beforeShowList = ref<any[]>([]);  
// let showList = ref();  
let showList:any;
let search = ref('');
// Page 还需要数据库总长度进行判断or查询为null判断
import { sendPageNum } from '@/apis/api'
let pageNum = ref(1)
const sendPageInfo = () => {
  sendPageNum(pageNum.value).then(res=> {
    // 不为null    
    if(res.data==null) {
      pageNum.value = pageNum.value - 1
      // console.log(pageNum.value)
    } else {
      // showList.value = res.data
      checkAndAddClass()
      // console.log(showList.value)

      // 现场前端筛选
      beforeShowList.value = res.data
      // console.log(beforeShowList.value)
      showList = computed(() => beforeShowList.value.filter((
        (data) => {
          if (!search.value) return true; 
          // console.log(data.carTitle)
          const afterShowList = !search.value || (data.carTitle !== null && data.carTitle !== undefined && data.carTitle.toLowerCase().includes(search.value.toLowerCase()))
          // console.log(afterShowList,data)
          return afterShowList;
        }
      )))
      console.log(showList.value)
    }
  })
}
// 初始化列表：first page
sendPageInfo()

// NEXT
const nextPage = () => {
  pageNum.value = pageNum.value+1
  // reset showList
  sendPageInfo()
}
// PREV
const prevPage = () => {
  pageNum.value = pageNum.value-1 //0=>-1
  if(pageNum.value < 1) {
    pageNum.value = 1
    sendPageInfo()
  } else {
    console.log(pageNum.value)
    // reset showList
    sendPageInfo()
  }
}

//Image
const getBaseImageUrl = (imgName:string) => {
  const baseUrl = "http://149.88.95.15:9000/image/"
  return baseUrl+imgName;
}

// to login 
const toLogin =() => {
  router.push({ name:'login' });
}

// to show page
import type { dataType } from 'element-plus/es/components/table-v2/src/common.mjs';
import { useRouter } from 'vue-router';
const router = useRouter(); 
const toNextPage = (id:number) => {
  // console.log(id)
  router.push({ name:'CarInfoShow', params: { carId:id } });  
  // router.push({ name:'login' });  

  // var baseUrl = 'http://localhost:4000/CarInfoShow/27'
  // window.location.href = baseUrl+id
}
</script>
<style>
 /* @import '../show/assest/css/common.css'; */
 @import '/src/show/assest/css/common.css';
 @import '/src/show/assest/css/articleList.css';
 .Myli {

 }
</style>