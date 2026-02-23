<template>
<!-- 侧边栏 -->
<header class="header js-header">
  <div class="header__inner">
    <div class="header__onbg">
      <div class="headerNavWrap">
        <div class="headerNavWrap__in">
          <nav class="headerNav">
            <ul class="headerNavLists">
              <li class="headerNavLists__item nav-ani">
                <a href="./" class="headerNavLists__link is-current" data-menu="1">
                  <span class="headerNavLists__text u-font-futura">TOP</span>
                </a>
              </li>
              <li class="headerNavLists__item nav-ani">
                <a href="./news/" class="headerNavLists__link" data-menu="2">
                  <span class="headerNavLists__text u-font-futura">NEWS</span>
                </a>
              </li>
              <li class="headerNavLists__item nav-ani">
                <a href="./theater/" class="headerNavLists__link" data-menu="3">
                  <span class="headerNavLists__text u-font-futura">THEATER</span>
                </a>
              </li>
              <li class="headerNavLists__item nav-ani">
                <a href="./event/" class="headerNavLists__link" data-menu="4">
                  <span class="headerNavLists__text u-font-futura">EVENT</span>
                </a>
              </li>
              <li class="headerNavLists__item nav-ani">
                <a href="./staffcast/" class="headerNavLists__link" data-menu="5">
                  <span class="headerNavLists__text u-font-futura">STAFF&CAST</span>
                </a>
              </li>
              <li class="headerNavLists__item nav-ani">
                <a href="./story/" class="headerNavLists__link" data-menu="6">
                  <span class="headerNavLists__text u-font-futura">STORY</span>
                </a>
              </li>
              <li class="headerNavLists__item nav-ani">
                <a href="./character/" class="headerNavLists__link" data-menu="7">
                  <span class="headerNavLists__text u-font-futura">CHARACTER</span>
                </a>
              </li>
              <li class="headerNavLists__item nav-ani">
                <a href="./mecha/" class="headerNavLists__link" data-menu="8">
                  <span class="headerNavLists__text u-font-futura">MECHA</span>
                </a>
              </li>
              <li class="headerNavLists__item nav-ani">
                <a href="./keywords/" class="headerNavLists__link" data-menu="9">
                  <span class="headerNavLists__text u-font-futura">KEYWORDS</span>
                </a>
              </li>
              <li class="headerNavLists__item nav-ani">
                <a href="./music/" class="headerNavLists__link" data-menu="10">
                  <span class="headerNavLists__text u-font-futura">MUSIC</span>
                </a>
              </li>
              <li class="headerNavLists__item nav-ani">
                <a href="./gallery/" class="headerNavLists__link" data-menu="11">
                  <span class="headerNavLists__text u-font-futura">GALLERY</span>
                </a>
              </li>
            </ul>
  <div class="headerShare">
    <dl class="header__shareDl">
      <dt class="header__shareDl--dt u-font-futura">SHARE</dt>
      <dd class="header__shareDl--dd">
        <ul class="header__shareLists">
          <li class="header__shareLists--item is-twitter"><a href="https://twitter.com/share?url=https://gundam-seed.net/freedom/&text=ガンダムSEEDシリーズ最新作！【2024.1.26公開】劇場版『機動戦士ガンダムSEED%20FREEDOM』公式サイト！最新情報はここでチェック！&hashtags=SEEDFREEDOM,ガンダムSEED,g_seed" onclick="window.open(encodeURI(decodeURI(this.href)), 'tweetwindow', 'width=650, height=470, personalbar=0, toolbar=0, scrollbars=1, sizable=1'); return false;" rel="nofollow" class="is-fade-skip"><span class="hd">Twitter share</span></a></li>
          <li class="header__shareLists--item is-facebook"><a href="https://www.facebook.com/share.php?u=https://gundam-seed.net/freedom/" onclick="window.open(this.href, 'FBwindow', 'width=650, height=450, menubar=no, toolbar=no, scrollbars=yes'); return false;" class="is-fade-skip"><span class="hd">Facebook share</span></a></li>
          <li class="header__shareLists--item is-line"><a href="https://line.me/R/msg/text/?ガンダムSEEDシリーズ最新作！【2024.1.26公開】劇場版『機動戦士ガンダムSEED%20FREEDOM』公式サイト！最新情報はここでチェック！ https://gundam-seed.net/freedom/" onclick="window.open(encodeURI(decodeURI(this.href)), 'linewindow', 'width=550, height=520,personalbar=0,toolbar=0,scrollbars=1,resizable=1'); return false;" target="_blank" class="is-fade-skip"><span class="hd">LINE share</span></a></li>
        </ul>
      </dd>
    </dl>
  </div>
</nav>
</div>
</div>
<!-- /.headerNavWrap -->

<div class="header__triangle"></div>
<!-- 选项白色背景 -->
</div>
</div><!-- /.header__inner -->

  <!-- 右侧菜单栏 -->
  <div class="header__openInner">
    <div class="header__navBtnWrap">
      <!-- Menu -->
      <a href="javascript:;" class="header__navBtn js-menu" onclick="toggleMenu()">
        <div class="header__navBtn__lineWrap">
          <span class="header__navBtn--line"></span>
          <span class="header__navBtn--line"></span>
        </div>
      </a>
    </div><!-- /.header__navBtn -->
    <div class="header__sns">
      <p class="header__sns--title"><span class="u-font-futura">OFFICIAL</span></p>
      <ul class="header__sns--list">
        <li class="header__sns--item"><a href="https://twitter.com/SEED_HDRP" class="icon-tw" target="_blank"><span class="hd">Twitter</span></a></li>
        <li class="header__sns--item"><a href="https://www.tiktok.com/@seed_freedom_official" class="icon-tik" target="_blank"><span class="hd">TIKTOK</span></a></li>
      </ul>
    </div>
    <!--./header__sns-->
    <div class="header__link pc">
      <div class="header__link--item"><a href="./theater/"><span class="u-font-futura">THEATER</span><span class="icon-arrow"></span></a></div>
    </div>
    <!--./header__link-->
  </div>
</header>

<!-- Main show -->
<section>
    <!-- top -->
    <div class="top-show">
        <!-- <img class="top-img" src="http://149.88.95.15:9000/image/lovelive1.jpg" alt=""> -->
        <img class="top-img" :src="car.carCover">
        <div class="top-text">
            <h1>品牌: {{ car.carTitle }}</h1>
            <p class="">
                <span>{{ car.carAbstract }}</span> ·
                <span>售价: {{car.sellingPrice}} 元</span>
            </p>
        </div>
    </div>
    
    <!-- bottom -->
    <div class="bottom-show">
      <!-- carInfo -->
      <!-- <div class="carInfo">
        <span class="Info_title_typeface">车辆参数配置</span>
        <div class="carInfoTable">
          <div><span class="tableName">发动机</span> <span class="carInfo_typeface"> {{ carInfo.engine }} </span></div>
          <div><span class="tableName">功率</span> <span class="carInfo_typeface"> {{ carInfo.power }} </span></div>
          <div><span class="tableName">扭矩</span> <span class="carInfo_typeface"> {{ carInfo.torque }} </span></div>
          <div><span class="tableName">百公里加速</span> <span class="carInfo_typeface">{{ carInfo.accelerated }} </span></div>

          <div><span class="tableName">能源类型</span> <span class="carInfo_typeface"> {{ carInfo.energy }} </span></div>
          <div><span class="tableName">变速箱</span> <span class="carInfo_typeface"> {{ carInfo.gearbox }} </span></div>
          <div><span class="tableName">百公里油耗</span> <span class="carInfo_typeface"> {{ carInfo.fuel }} </span></div>
          <div><span class="tableName">驱动方式</span> <span class="carInfo_typeface"> {{ carInfo.driveMode }} </span></div>

          <div><span class="tableName">前悬架形式</span> <span class="carInfo_typeface"> {{ carInfo.frontSuspension }} </span></div>
          <div><span class="tableName">后悬架形式</span> <span class="carInfo_typeface"> {{ carInfo.rearSuspension }} </span></div>
          <div><span class="tableName">空调控制方式</span> <span class="carInfo_typeface"> {{ carInfo.airConditioning }} </span></div>
          <div><span class="tableName">座椅材质</span> <span class="carInfo_typeface"> {{ carInfo.seatMaterial }} </span></div>

          <div><span class="tableName">排量</span> <span class="carInfo_typeface"> {{ carInfo.displacement }} </span></div>
          <div><span class="tableName">整备质量</span> <span class="carInfo_typeface"> {{ carInfo.quality }} </span></div>
          <div><span class="tableName">油箱容积</span> <span class="carInfo_typeface"> {{ carInfo.oilTankCapacity }} </span></div>
          <div><span class="tableName">最高时速</span> <span class="carInfo_typeface"> {{ carInfo.maxSpeed }} </span></div>
          
          <div><span class="tableName">行驶公里数</span> <span class="carInfo_typeface"> {{ carInfo.mileage }} </span></div>
          <div><span class="tableName">车身颜色</span> <span class="carInfo_typeface"> {{ carInfo.colors }} </span></div>
        </div>
      </div> -->

      <!-- <div class="carInfo">
        <span class="Info_title_typeface">车辆注册过户与保险</span>
        <div class="carInfoTable1">
          <div><span class="tableName">首次上牌时间</span> <span class="carInfo_typeface">{{ carInfo.registrationDate }}</span></div>
          <div><span class="tableName">首次上牌地点</span> <span class="carInfo_typeface">{{ carInfo.registrationPlace }}</span></div>
          <div><span class="tableName">过户次数</span> <span class="carInfo_typeface">{{ carInfo.transferTimes }}</span></div>          
          <div><span class="tableName">注册时间</span> <span class="carInfo_typeface">{{ carInfo.registrationDate }}</span></div>
          <div><span class="tableName">保险类型</span> <span class="carInfo_typeface">{{ carInfo.insurance }}</span></div>
          <div><span class="tableName">保险到期时间</span> <span class="carInfo_typeface">{{ carInfo.insurancePeriod }}</span></div>
        </div>
      </div> -->
      
      <!-- 文章主体 -->
      <MdPreview :editorId="state.id" :modelValue="state.text" @onGetCatalog="onGetCatalog"/>

      <!-- maintain list -->
      <!-- <div class="carInfo">
        <span class="Info_title_typeface">车辆维修记录</span>
        <div class="list_background">
          <el-table :data="carMaintain" style="width: 100%">
            <el-table-column prop="gaLoss" label="定损" width="180" />
            <el-table-column prop="gaModule" label="维修项目" width="180" />
            <el-table-column prop="gaTime" label="维修日期" />
          </el-table>
        </div>
      </div> -->
      <!-- deposit list -->
      <!-- <div class="carInfo">
        <span class="Info_title_typeface">车辆出险记录</span>
        <div class="list_background">
          <el-table :data="carDeposit" style="width: 100%">
            <el-table-column prop="gdPlace" label="出险地点" width="180" />
            <el-table-column prop="gdReason" label="出险原因" width="180" />
            <el-table-column prop="gdLoss" label="损失情况" />
            <el-table-column prop="gdResult" label="保险处理结果" />
          </el-table> 
        </div>
      </div> -->
      
    </div>
    
    <!-- 目录 -->
    <div class="nav-column" :class="{ fixedNav: isFixed }" :style="{ transform: `translateX(${isFixed ? '0' : '-100%'})` }"><MdCatalog :editorId="state.id" :scrollElement="scrollElement" /></div>

</section>

<footer class="footer js-footer js-obs">
  <div class="footer__in">

  <!--./footer__bnrList-->
  <div class="footer__bnr--bottom"><a href="https://www.sunrise-inc.co.jp/" class="ah" target="_blank"><span class = "ah_style">协信｜XieXin</span></a></div>
  </div>
  <div class="footer__caution">
    <p class="footer__caution--text">
      注意：谢绝转载内容及图片。<br>咨询地址请看这里。
    </p>
    <div class="footer__caution--bottom">
      <p class="footer__caution--copy">© 二手车展示主页</p>
      <ul class="footer__caution--link">
        <li><a href="https://www.sunrise-inc.co.jp/corporate/faq.php" target="_blank">车辆情報</a></li>
        <li><a href="https://www.bnfw.co.jp/corporate/profile/" target="_blank">后台入口</a></li>
      </ul>
    </div>
  </div>
</footer>
<!--./footer-->

<!-- Background -->
<div class="fixbg" :id="pageid">  
  <div class="cmn__triangle">
      <div class="cmn__triangle--item -blue -top"></div>
      <div class="cmn__triangle--item -gray -bottom"></div>
  </div>
</div>
</template>
<script lang="ts" setup>
import { ref, reactive, onMounted, onUpdated, onUnmounted } from 'vue'
import type { CarInfo } from '@/apis/car/carInfo'
import type { Car } from '@/apis/car/car'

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
const toggleMenu = () => {
  const menuElement = document.querySelector('.js-menu') as HTMLElement;
  const headerElement = document.querySelector('.js-header') as HTMLElement;
  
  menuElement.classList.toggle('is-active');
  
  if (menuElement.classList.contains('is-active')) {
    headerElement.classList.add('is-active');
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
      navAniAppear();
    }, 100);
  } else {
    navAniLeave();
    headerElement.classList.add('is-close');
    document.body.style.overflow = '';
    
    setTimeout(() => {
      headerElement.classList.remove('is-active');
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
};

// 获取路由传递的id
import { useRoute } from 'vue-router';
const route = useRoute()

import { MdPreview, MdCatalog } from 'md-editor-v3';
import 'md-editor-v3/lib/preview.css';
import { selCarByCarId,getCarInfoByCarId,getMaintainListByCarId,getDepositListByCarId } from '../../show/api/api'
import { getArticlesByArticleId } from '../../apis/article/article.ts'
const state = reactive({
  theme: 'dark',
  text: '',
  id: 'my-editor',
  catalogList: []
});
let car = ref({
  carTitle: '',
  carAbstract: '',
  sellingPrice: '',
}); 
let carInfo = ref({  
  id: 0,
  infoId: 0,
  engine: "",
  power: "",
  torque: "",
  accelerated: "",
  energy: "",
  gearbox: "",
  fuel: "",
  driveMode: "",
  maxSpeed: "",
  oilTankCapacity: "",
  seatMaterial: "",
  quality: "",
  frontSuspension: "",
  rearSuspension: "",
  airConditioning: "",
  displacement: "",
  colors: "",
  transferTimes: "",
  mileage: "",
  registrationPlace: "",
  registrationDate: "",
  insurance: "",
  insurancePeriod: "",
  createTime: "",
  updateTime: "",
}); 
let article = ref({
  id:0,
  articleCover: "",
  articleAbstract: "",
  articleTitle: "",
  articleContent:"",
  isTop: 0,
  isFeatured: 0,
  categoryName: "",
  status: 0,
  createTime: "",
  updateTime: "",
});
let carMaintain = ref({});
let carDeposit = ref({});

let carCover = ref('')
let id = route.params.articleId



const showArticle = () => {
  console.log(id)
  // // 查询car表
  // selCarByCarId(id).then(res=>{
  //   state.text = res.data.carContent
  //   car.value = res.data
  // })
  // // 查询carinfo表 
  // getCarInfoByCarId(id).then(res=>{
  //   carInfo.value = res.data
  //   console.log(carInfo.value)
  // })
  // // 查询miantain表
  // getMaintainListByCarId(id).then(res=>{
  //   carMaintain.value = res.data
  // })
  // // 查询deposit表
  // getDepositListByCarId(id).then(res=>{
  //   carDeposit.value = res.data
  // })

  // 查询Article
  getArticlesByArticleId(id).then(res=>{
    article.value = res.data
    state.text = res.data.articleContent
    console.log(article.value)
    console.log("state.text = "+state.text)
  })
}
showArticle() 



const onGetCatalog = (list:any) => {
  state.catalogList = list;
};
const scrollElement = document.documentElement;


const isFixed = ref(false); // 是否固定导航栏  
    const threshold = 250; // 滚动阈值  
  
    // 处理滚动事件  
    const handleScroll = () => {  
      const scrollTop = window.scrollY || window.pageYOffset;  
      isFixed.value = scrollTop >= threshold;  
    };  
    onMounted(() => {  
      window.addEventListener('scroll', handleScroll);  
    });  
  
    // 组件卸载时移除滚动事件监听器  
    onUnmounted(() => {  
      window.removeEventListener('scroll', handleScroll);  
    });  
</script>

<style scoped>
 @import '/src/assets/css/display_css/articleShow.css';
 @import '/src/assets/css/display_css/common.css';
 @import '/src/assets/css/display_css/articleList.css';
 .top-img {
   display: block; /* 确保图片是块级元素 */  
  margin-left: auto;  
  margin-right: auto;  
  width: 50%; /* 或者其他你想要的宽度 */  
  opacity: 0.6;
 }
 .ah_style {
  display: block; 
  text-align: center;
 }

 .Info_title_typeface{
  margin: 20px;  
  text-align: center; 
  transform: translate(-50%, -50%); /* 将文字自身宽高的50%进行反向偏移，实现居中 */  
  color: white; /* 文字颜色设为白色，以便在图片上清晰可见 */  
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5); /* 文字阴影，增强可读性 */  
  font-size: 2em; /* 使用相对单位设置字体大小，以适应不同分辨率 */  
 }
 .carInfo {
  width: 100%;
  background-color: white;
 }
 .carInfoTable {  
  margin: 20px;
  display: grid;  
  grid-template-columns: repeat(4, 1fr); /* 3 列，每列等宽 */  
  grid-gap: 10px; /* 列和行之间的间距 */  
  background-color: rgba(247, 248, 252);
  box-shadow:
    10px 10px 5px 0px rgba(181, 183, 181, 0.36);
}  
.carInfoTable > div {  
  padding: 10px; /* 可选，用于在内容周围添加间距 */  
}
.carInfoTable1 {
  margin: 20px;
  display: grid;  
  grid-template-columns: repeat(4, 1fr); /* 3 列，每列等宽 */  
  grid-gap: 10px; /* 列和行之间的间距 */  
  background-color: rgba(247, 248, 252);
  box-shadow:
    10px 10px 5px 0px rgba(181, 183, 181, 0.36);
} 
.carInfoTable1 > div {  
  padding: 10px; /* 可选，用于在内容周围添加间距 */  
}
.tableName {
  color: rgba(151, 154, 168);
  margin-right: 6px;
}
.carInfo_typeface {
  position: absolute;  
  color: rgb(0, 0, 0); /* 文字颜色设为白色，以便在图片上清晰可见 */  
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5); /* 文字阴影，增强可读性 */  
  font-size: 1em; /* 使用相对单位设置字体大小，以适应不同分辨率 */  
  text-align: center; /* 文字居中显示 */  
}

.list_background {
  margin: 20px;
  background-color: rgba(247, 248, 252);
  box-shadow:
    10px 10px 5px 0px rgba(181, 183, 181, 0.36);
} 
</style>