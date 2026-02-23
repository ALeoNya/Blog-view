<!-- Live远征记录 -->
<template>
  <header class="header js-header">
  <div class="header__inner" style="background: url('/src/assets/img/common/nav/2.壱雫空（晴）.png') no-repeat center top 50% / cover;">
    <div class="header__onbg">
      <div class="headerNavWrap">
        <div class="headerNavWrap__in">
          <nav class="headerNav">
            <ul class="headerNavLists">
              <li class="headerNavLists__item nav-ani">
                <a href="/" class="headerNavLists__link is-current" data-menu="1">
                  <span class="headerNavLists__text u-font-futura">TOP</span>
                </a>
              </li>
              <li class="headerNavLists__item nav-ani">
                <a href="./lives/" class="headerNavLists__link" data-menu="2">
                  <span class="headerNavLists__text u-font-futura">演出</span>
                </a>
              </li>
              <li class="headerNavLists__item nav-ani">
                <a href="./theater/" class="headerNavLists__link" data-menu="3">
                  <span class="headerNavLists__text u-font-futura">追番</span>
                </a>
              </li>
              <li class="headerNavLists__item nav-ani">
                <a href="./event/" class="headerNavLists__link" data-menu="4">
                  <span class="headerNavLists__text u-font-futura">游戏</span>
                </a>
              </li>
              <li class="headerNavLists__item nav-ani">
                <a href="./staffcast/" class="headerNavLists__link" data-menu="5">
                  <span class="headerNavLists__text u-font-futura">收藏</span>
                </a>
              </li>
              <li class="headerNavLists__item nav-ani">
                <a href="./character/" class="headerNavLists__link" data-menu="7">
                  <span class="headerNavLists__text u-font-futura">音乐</span>
                </a>
              </li>
              <li class="headerNavLists__item nav-ani">
                <a href="./story/" class="headerNavLists__link" data-menu="6">
                  <span class="headerNavLists__text u-font-futura">时光轴</span>
                </a>
              </li>
              <li class="headerNavLists__item nav-ani">
                <a href="./mecha/" class="headerNavLists__link" data-menu="8">
                  <span class="headerNavLists__text u-font-futura">友链列表</span>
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

  <!-- Main show -->
<section id="update" class="update js-section">
        <div class="update__inner js-obs" style="display: flex; flex-direction: column; align-items: center; text-align: center;">
          <div class="update__titleWrap ani-fadeup">
            <h2 class="update__title"><span class="u-font-futura">演出</span></h2>
            <p class="update__title--sub">
              <span class="u-font-futura">
                这是一个<br>
                关于我与她们 的<br class="sp"><br>
                故事 & <br class="sp">记录
              </span>
            </p>
          </div>
          <div class="update__contents" style="display: flex; flex-direction: column; align-items: center; text-align: center;">
            <div class="update__box update__news">
              <div class="left_right">
                <ul class="update__news--list">
                  <div style="text-align: center; margin: 30px 0;">
                    <span style="
                        font-size: 34px; 
                    ">
                        与你们的相遇，始于一次意外的悸动，无论未来在何方如何，这双手都不会放开！
                    </span>
                  </div>
                  <p class="update__title--sub">
                    <span class="u-font-futura">
                      LIVE<br>
                      时间线<br class="sp"><br>
                    </span>
                  </p>
                  <li class="ticket-box--item"
                    v-for="(item, id) in lives"  
                    :key="item.id"
                  >
                    <div class="ticket-box">
                      <div class="ticket-partA"><img class="ticket-img" src="https://blog.imzy.ink/wp-content/themes/screenplan/img/live/Live-203922.jpg" width="134px" height="200px"></div>
                      <div class="ticket-dashed"></div>
                      <div class="ticket-content">
                        <div class="ticket-title">
                          <span class="ticket-name">{{item.liveName}}</span>
                          <span class="ticket-time">{{ item.liveTime.split('T')[1].slice(0, 5) }}</span>
                        </div>
                        <span class="ticket-date">{{item.liveTime.split('T')[0]}}</span>
                        <span class="ticket-info">{{item.liveDescription}}</span>
                        <div class="ticket-hr"></div>
                        <div class="ticket-supp">
                          <svg t="1749017857842" class="icon" viewBox="0 0 5188 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="11428" width="140" height="40">
                            <path d="M762.9824 0v1024H559.5136V0h203.4688z m203.451733 0v1024h-152.576V0h152.576zM305.186133 0v1024h-50.858666V0h50.858666z m101.7344 0v1024h-50.858666V0h50.858666zM1169.92 0v1024h-50.858667V0h50.858667z m3611.4432 0v1024h-50.858667V0h50.858667zM1424.213333 0v1024h-50.858666V0h50.858666z m3611.4432 0v1024h-50.858666V0h50.858666zM1983.744 0v1024h-50.858667V0h50.858667z m254.327467 0v1024h-50.858667V0h50.858667z m559.530666 0v1024h-50.858666V0h50.858666z m-457.796266 0v1024h-50.858667V0h50.858667zM1322.496 0v1024h-101.717333V0h101.717333z m3611.4432 0v1024h-101.717333V0h101.717333zM2136.337067 0v1024h-101.717334V0h101.717334zM1576.823467 0v1024h-101.717334V0h101.717334zM5188.266667 0v1024h-101.717334V0H5188.266667zM3102.788267 0v1024h-152.593067V0h152.576z m712.106666 0v1024h-152.576V0h152.576z m254.327467 0v1024H3865.770667V0h203.451733z m-813.841067 0v1024h-101.717333V0h101.717333z m254.327467 0v1024h-101.717333V0h101.717333z m-152.593067 0v1024h-50.858666V0h50.858666z m254.327467 0v1024h-50.858667V0h50.858667z m559.5136 0v1024h-50.858667V0h50.858667z m254.327467 0v1024h-50.858667V0h50.858667z m-101.717334 0v1024h-101.7344V0h101.717334z m254.3104 0v1024h-101.717333V0h101.717333z m-2695.850666 0v1024h-152.610134V0h152.610134z m813.841066 0v1024h-305.2032V0h305.2032zM50.858667 0v1024H0V0h50.858667z m152.576 0v1024h-101.717334V0h101.717334z" fill="#2b2b2b" p-id="11429"></path>
                          </svg>
                          <span class="ticket-venue">{{item.liveVenue}}</span>
                        </div>
                      </div>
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
import { ref, onMounted, onUpdated } from 'vue'
import MyIcon from '@/assest/img/common/icon/icon-arrow-large.svg'; 
import { getAllLives } from '@/apis/lives'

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
document.querySelector('.js-menu')?.addEventListener('click', () => {
  console.log('直接绑定工作');
}); 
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

// 从后端获取演出场次列表
let lives = ref();
let hours = ref()
async function getAlllLives() {
  try {
    const response = await getAllLives();  // 假设这是实际的请求函数
    // const lives: Live[] = response.data;  
    lives.value = response.data;
    console.log('所有演出数据:', lives.value);
  } catch(error) {
    console.log(error);
  }
} 
getAlllLives();

</script>

<style scoped>
 @import '/src/assets/css/display_css/common.css';
 @import '/src/assets/css/display_css/articleList.css';
 @import '/src/assets/css/display_css/livesTicket.css';
 .ah_style {
  display: block; 
  text-align: center;
 }
</style>