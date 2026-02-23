<!-- 这是一个只包含背景与侧边栏的模板页面 -->
<template>
  <header class="header js-header">
  <div class="header__inner">
    <div class="header__onbg">
      <div class="headerNavWrap">
        <div class="headerNavWrap__in">
          <nav class="headerNav">
            <ul class="headerNavLists">
              <li class="headerNavLists__item nav-ani">
                <a href="./" class="headerNavLists__link" data-menu="1">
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
      <a href="javascript:;" class="header__navBtn js-menu" @click="toggleMenu">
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
  </div>
</header>

  <!-- 背景x1 -->
  <div class="fixbg" :id="pageid">  
    <div class="cmn__triangle">
        <div class="cmn__triangle--item -blue -top"></div>
        <div class="cmn__triangle--item -gray -bottom"></div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, onUpdated } from 'vue'
import MyIcon from '@/assest/img/common/icon/icon-arrow-large.svg'; 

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
// onMounted(checkAndAddClass);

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
onMounted(() => {
  // 确保 DOM 已经渲染完成
  const menuElement = document.querySelector('.js-menu');
  if (menuElement) {
    menuElement.addEventListener('click', () => {
      console.log('完成DOM绑定');
    });
    console.log('事件监听器绑定成功');
  } else {
    console.log('未找到 .js-menu 元素');
  } 
  checkAndAddClass();
});
</script>

<style scoped>
 @import '/src/assets/css/display_css/common.css';
 @import '/src/assets/css/display_css/articleList.css';
 /* .ah_style {
  display: block; 
  text-align: center;
 } */
</style>