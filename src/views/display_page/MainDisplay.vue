<template>
  <header class="header js-header">
    <!-- 右侧菜单栏展开 -->
    <div
      class="header__inner"
      style="
        background: url(&quot;/src/assets/img/common/nav/2.壱雫空（晴）.png&quot;)
          no-repeat center top 50% / cover;
      "
    >
      <div class="header__onbg">
        <div class="headerNavWrap">
          <div class="headerNavWrap__in">
            <nav class="headerNav">
              <ul class="headerNavLists">
                <li class="headerNavLists__item nav-ani">
                  <a
                    href="./"
                    class="headerNavLists__link is-current"
                    data-menu="1"
                  >
                    <span class="headerNavLists__text u-font-futura">TOP</span>
                  </a>
                </li>
                <li class="headerNavLists__item nav-ani">
                  <a href="./lives/" class="headerNavLists__link" data-menu="2">
                    <span class="headerNavLists__text u-font-futura">演出</span>
                  </a>
                </li>
                <li class="headerNavLists__item nav-ani">
                  <a
                    href="./theater/"
                    class="headerNavLists__link"
                    data-menu="3"
                  >
                    <span class="headerNavLists__text u-font-futura">追番</span>
                  </a>
                </li>
                <li class="headerNavLists__item nav-ani">
                  <a href="./game/" class="headerNavLists__link" data-menu="4">
                    <span class="headerNavLists__text u-font-futura">游戏</span>
                  </a>
                </li>
                <li class="headerNavLists__item nav-ani">
                  <a
                    href="./staffcast/"
                    class="headerNavLists__link"
                    data-menu="5"
                  >
                    <span class="headerNavLists__text u-font-futura">收藏</span>
                  </a>
                </li>
                <li class="headerNavLists__item nav-ani">
                  <a
                    href="./character/"
                    class="headerNavLists__link"
                    data-menu="7"
                  >
                    <span class="headerNavLists__text u-font-futura">音乐</span>
                  </a>
                </li>
                <li class="headerNavLists__item nav-ani">
                  <a href="./story/" class="headerNavLists__link" data-menu="6">
                    <span class="headerNavLists__text u-font-futura"
                      >时光轴</span
                    >
                  </a>
                </li>
                <li class="headerNavLists__item nav-ani">
                  <a href="./mecha/" class="headerNavLists__link" data-menu="8">
                    <span class="headerNavLists__text u-font-futura"
                      >友链列表</span
                    >
                  </a>
                </li>
              </ul>
              <div class="headerShare">
                <dl class="header__shareDl">
                  <dt class="header__shareDl--dt u-font-futura">SHARE</dt>
                  <dd class="header__shareDl--dd">
                    <ul class="header__shareLists">
                      <li class="header__shareLists--item is-twitter">
                        <a
                          href="https://twitter.com/share?url=https://gundam-seed.net/freedom/&text=ガンダムSEEDシリーズ最新作！【2024.1.26公開】劇場版『機動戦士ガンダムSEED%20FREEDOM』公式サイト！最新情報はここでチェック！&hashtags=SEEDFREEDOM,ガンダムSEED,g_seed"
                          onclick="
                            window.open(
                              encodeURI(decodeURI(this.href)),
                              'tweetwindow',
                              'width=650, height=470, personalbar=0, toolbar=0, scrollbars=1, sizable=1',
                            );
                            return false;
                          "
                          rel="nofollow"
                          class="is-fade-skip"
                          ><span class="hd">Twitter share</span></a
                        >
                      </li>
                      <li class="header__shareLists--item is-facebook">
                        <a
                          href="https://www.facebook.com/share.php?u=https://gundam-seed.net/freedom/"
                          onclick="
                            window.open(
                              this.href,
                              'FBwindow',
                              'width=650, height=450, menubar=no, toolbar=no, scrollbars=yes',
                            );
                            return false;
                          "
                          class="is-fade-skip"
                          ><span class="hd">Facebook share</span></a
                        >
                      </li>
                      <li class="header__shareLists--item is-line">
                        <a
                          href="https://line.me/R/msg/text/?ガンダムSEEDシリーズ最新作！【2024.1.26公開】劇場版『機動戦士ガンダムSEED%20FREEDOM』公式サイト！最新情報はここでチェック！ https://gundam-seed.net/freedom/"
                          onclick="
                            window.open(
                              encodeURI(decodeURI(this.href)),
                              'linewindow',
                              'width=550, height=520,personalbar=0,toolbar=0,scrollbars=1,resizable=1',
                            );
                            return false;
                          "
                          target="_blank"
                          class="is-fade-skip"
                          ><span class="hd">LINE share</span></a
                        >
                      </li>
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
    </div>
    <!-- /.header__inner -->

    <!-- 右侧菜单栏 -->
    <div class="header__openInner">
      <div class="header__navBtnWrap">
        <!-- Menu -->
        <a href="javascript:;" class="header__navBtn js-menu">
          <div class="header__navBtn__lineWrap">
            <span class="header__navBtn--line"></span>
            <span class="header__navBtn--line"></span>
          </div>
        </a>
      </div>
      <!-- /.header__navBtn -->
      <div class="header__sns">
        <p class="header__sns--title">
          <span class="u-font-futura">OFFICIAL</span>
        </p>
        <ul class="header__sns--list">
          <li class="header__sns--item">
            <a
              href="https://twitter.com/SEED_HDRP"
              class="icon-tw"
              target="_blank"
              ><span class="hd">Twitter</span></a
            >
          </li>
          <li class="header__sns--item">
            <a
              href="https://www.tiktok.com/@seed_freedom_official"
              class="icon-tik"
              target="_blank"
              ><span class="hd">TIKTOK</span></a
            >
          </li>
        </ul>
      </div>
      <!--./header__sns-->
      <div class="header__link pc">
        <div class="header__link--item">
          <a href="./theater/"
            ><span class="u-font-futura">THEATER</span
            ><span class="icon-arrow"></span
          ></a>
        </div>
      </div>
      <!--./header__link-->
    </div>
  </header>

  <!-- <section id="firstv" class="firstv">
      <div class="firstv__inner">
        <div class="firstv__contents">
          <div class="firstv__catch pc">
            <div class="firstv__catch--item --catch-1"><img src="./assets/img/top/catch2-1.png" alt="私の中にあなたはいます。"></div>
            <div class="firstv__catch--item --catch-2"><img src="./assets/img/top/catch2-2.png" alt="あなたの中に私はいますか？"></div>
          </div>
          <div class="firstv__desc">
            <h1 class="firstv__logo"><span class="hd">劇場版『機動戦士ガンダムSEED FREEDOM』公式サイト</span></h1>
            <div class="firstv__loadshow">
              <p class="firstv__loadshow--text">
                <span class="u-font-futura">2024</span>
                <span class="u-color-blue --accent">1.26</span>
                <span class="u-font-futura --dayweek">[Fri]</span>
                <span class="u-font-futura --loadshow">ROAD SHOW</span>
              </p>
            </div>
          </div>
          <div class="firstv__sliderWrap">
            <div class="firstv__slider swiper">
              <ul class="firstv__slider--in swiper-wrapper">
                <li class="firstv__slider--item swiper-slide"><a href="https://thewonder.it/fes/3000232/description/" target="_blank"><img src="./assets/img/top/bnr/bnr_col.jpg" alt="カラーリングフェスティバル" loading="lazy"></a></li>
                <li class="firstv__slider--item swiper-slide"><a href="https://bandai-hobby.net/site/seed/seed-freedom/" target="_blank"><img src="./assets/img/top/bnr/bnr_pla.jpg" alt="「機動戦士ガンダムSEED」ガンプラ" loading="lazy"></a></li>
                <li class="firstv__slider--item swiper-slide"><a href="../onair/" target="_blank"><img src="./assets/img/top/bnr/bnr_sped2.jpg" alt="『機動戦士ガンダムSEED＆SEED DESTINY スペシャルエディション HDリマスター』TVアニメ特別総集編 各配信サービスにて配信中" loading="lazy"></a></li>
                <li class="firstv__slider--item swiper-slide"><a href="./theater/"><img src="./assets/img/top/bnr/bnr_mvtk.jpg" alt="上映劇場はこちら" loading="lazy"></a></li>
                <li class="firstv__slider--item swiper-slide"><a href="../" target="_blank"><img src="./assets/img/top/bnr/bnr_potal.jpg" alt="機動戦士ガンダムSEEDシリーズ公式サイト" loading="lazy"></a></li>
              </ul>
            </div>
            <div class="firstv__slider--pagination swiper-pagination"></div>
          </div>
        </div>
        <div class="firstv__visual">
          <div class="firstv__visual--pagination swiper-pagination"></div>
          <div class="firstv__visual--progressBar"></div>
          <div class="firstv__visual--img">
            <div class="firstv__visual--swiper swiper">
              <ul class="firstv__visual--swiper-wrapper swiper-wrapper">
                <li class="firstv__visual--swiper-slide swiper-slide">
                  <picture>
                    <source srcset="./assets/img/common/visual/main3_sp.jpg" media="screen and (max-width:768px)">
                    <img src="./assets/img/common/visual/main3.jpg" alt="劇場版『機動戦士ガンダムSEED FREEDOM』公式サイト" loading="lazy">
                  </picture>
                </li>
                <li class="firstv__visual--swiper-slide swiper-slide">
                  <picture>
                    <source srcset="./assets/img/common/visual/main2_sp.jpg" media="screen and (max-width:768px)">
                    <img src="./assets/img/common/visual/main2.jpg" alt="劇場版『機動戦士ガンダムSEED FREEDOM』公式サイト" loading="lazy">
                  </picture>
                </li>
                <li class="firstv__visual--swiper-slide swiper-slide">
                  <picture>
                    <source srcset="./assets/img/common/visual/main_sp.jpg" media="screen and (max-width:768px)">
                    <img src="./assets/img/common/visual/main.jpg" alt="劇場版『機動戦士ガンダムSEED FREEDOM』公式サイト" loading="lazy">
                  </picture>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section> -->

  <section id="movie" class="movie js-section js-obs">
    <div class="movie__titleWrap">
      <h2 class="movie__title"><span class="u-font-futura">WELCOME</span></h2>
      <p class="movie__title--sub">
        <span class="u-font-futura"
          >MOBILE SUIT<br />GUNDAM SEED <br class="sp" />FREEDOM<br />PROMOTION
          VIDEO</span
        >
      </p>
    </div>
    <div class="movie__inner">
      <div class="movie__bg">
        <div id="js-topMovieYt"></div>
      </div>
      <div class="movie__desc">
        <h3 class="u-font-futura js-obs ani-faderight">TRAILER</h3>
        <div class="movie__link js-obs ani-faderight">
          <a href="./gallery/#tab-movie"
            ><span class="u-font-futura">ARCHIVE</span
            ><span class="icon-arrow"></span
          ></a>
        </div>
      </div>
      <div class="movie__triangle">
        <div class="movie__triangle--item -right"></div>
        <div class="movie__triangle--item -left"></div>
      </div>
      <div class="movie__play">
        <video
          width="320"
          height="240"
          autoplay
          muted
          loop
          style="height: 100%; width: 100%; opacity: 0.3"
        >
          <source src="src\assets\video\video.mp4" type="video/mp4" />
          <span class="movie__play--btn">
            <span class="u-font-futura">PLAY</span>
            <span class="icon-arrow-large"></span>
          </span>
        </video>
      </div>
    </div>
  </section>

  <section id="update" class="update js-section">
    <div
      class="update__inner js-obs"
      style="
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
      "
    >
      <div class="update__titleWrap ani-fadeup">
        <h2 class="update__title"><span class="u-font-futura">欢迎</span></h2>
        <p class="update__title--sub">
          <span class="u-font-futura">
            这是一个<br />
            关于我的 故事的<br class="sp" /><br />
            网站 & <br class="sp" />博客
          </span>
        </p>
      </div>
      <!-- 展示页 -->
      <div class="app-wrapper">
        <Flat :options="menuConfig" />
      </div>
      <!-- <div class="menu_page">
        <div class="menu_option">
        </div>
        <div class="menu_show">
        </div>
      </div>   -->

      <div class="update__contents">
        <div class="update__box update__news">
          <div class="update__subtitle js-obs ani-fadeup">
            <div class="toPage">
              <div class="update__subtitle--link toPage_left">
                <a @click="prevPage"
                  ><span class="u-font-futura">PREV</span
                  ><span class="icon-arrow"></span
                ></a>
              </div>
              <div class="update__subtitle--link toPage_right">
                <a @click="nextPage"
                  ><span class="u-font-futura">NEXT</span
                  ><span class="icon-arrow"></span
                ></a>
              </div>
            </div>
          </div>
          <div class="left_right">
            <ul class="update__news--list">
              <p class="update__title--sub">
                <span class="u-font-futura">
                  Articles<br />
                  最新最棒 的文章<br class="sp" /><br />
                </span>
              </p>
              <!-- 文章列表 -->
              <li
                class="update__news--item"
                v-for="(item, id) in showList"
                :key="item.id"
              >
                <div @click="toDisplayPage(item.id)">
                  <a class="update__news--link">
                    <p class="update__news--title">{{ item.articleTitle }}</p>
                    <p class="update__news--title">
                      {{ item.articleAbstract }}
                    </p>
                    <p class="update__news--date">
                      <a href="javascript:;" class="font-line-effect">{{
                        item.createTime.split("T")[0]
                      }}</a>
                      <a href="javascript:;" class="font-line-effect">{{
                        item.categoryName
                      }}</a>
                    </p>
                  </a>
                </div>
                <div class="updata__news--pic">
                  <img
                    class="lazyLoad"
                    loading="lazy"
                    :src="item.carCover"
                    id="post-th-4603"
                    onerror="imgError(this, 3)"
                  />
                </div>
              </li>
            </ul>
            <!-- 右边栏实现移动到文章列表触发位置不随滚动条运动，到底部位置 -->
            <!-- <div class="right_introduce">
              <div class="ri_introduce_content">
                  <div><h2 class="ri_name">欢迎来到我的主页</h2></div>
                  <div>
                    <font-awesome-icon icon="fa-solid fa-house" />
                    
                    <font-awesome-icon icon="fa-solid fa-user" style="color: #42b983; font-size: 2rem;" />
                    
                    <font-awesome-icon icon="fa-brands fa-github" />
                    
                    <font-awesome-icon icon="fa-solid fa-magnifying-glass" spin />
                  </div>
                  <div class="steam-avatar-wrapper">
                    <img src="https://shared.fastly.steamstatic.com/community_assets/images/items/2459330/11bbadea5154c316c883df0f3f1944395b3715b8.gif" class="steam-avatar" alt="Avatar">
                    <img src="https://shared.fastly.steamstatic.com/community_assets/images/items/1546790/558efce86af3043bda6ac5078e1801dc7b587de7.png" class="steam-frame" alt="Frame">
                  </div>
                  <div class="ri_introduce"><p class="rt_type">爱生活，艳阳天</p></div>
                  <div class="ri_icon">
                    <p>请输入你想查询的文章:</p>
                    <el-input v-model="search" style="width: 100%;height: 35px;" size="small" placeholder="Title to search"/><br>
                </div>
              </div>
              <div class="update__subtitle js-obs ani-fadeup right_introduce__title">
                <div class="update__subtitle--link">
                  <a href="./news/"><span class="u-font-futura">未完待续......</span><span class="icon-arrow"></span></a>
                </div>
              </div>
            </div> -->
          </div>
        </div>
      </div>
    </div>
  </section>
  <!--./update-->

  <footer class="footer js-footer js-obs">
    <div class="footer__in">
      <!--./footer__bnrList-->
      <div class="footer__bnr--bottom">
        <a href="https://www.sunrise-inc.co.jp/" class="ah" target="_blank"
          ><span class="ah_style">协信｜XieXin</span></a
        >
      </div>
    </div>
    <div class="footer__caution">
      <p class="footer__caution--text">
        注意：谢绝转载内容及图片。<br />咨询地址请看这里。
      </p>
      <div class="footer__caution--bottom">
        <p class="footer__caution--copy">© 二手车展示主页</p>
        <ul class="footer__caution--link">
          <li><a href="" target="_blank">车辆情報</a></li>
          <li><a href="" target="_blank">控制面板</a></li>
        </ul>
      </div>
    </div>
  </footer>
  <!--./footer-->

  <!-- 背景x1 -->
  <div class="fixbg" :id="pageid">
    <div class="cmn__triangle">
      <div class="cmn__triangle--item -blue -top"></div>
      <div class="cmn__triangle--item -gray -bottom"></div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {
  ref,
  onMounted,
  onUpdated,
  computed,
  onBeforeMount,
  shallowRef,
  markRaw,
} from "vue";

// 刷新如何清空状态重新刷新？执行dom操作都需要执行一遍checkAndAddClass
const pageid = ref("top");
// 定义一个函数来检查 pageid 并添加类
const checkAndAddClass = () => {
  setTimeout(() => {
    const elements = document.querySelectorAll(
      ".js-obs",
    ) as NodeListOf<HTMLElement>;
    if (pageid.value === "top") {
      document.body.classList.add("-loaded");
      elements.forEach((element) => {
        if (!element.classList.contains("-inview")) {
          element.classList.add("-inview");
        }
      });
    }
  }, 0);
};

// Menu options to Appear
function navAniAppear() {
  // 获取所有的.nav-ani元素
  const menuItems = document.querySelectorAll(".nav-ani");
  // let menuTimer: number | null = null;
  // 设置外层定时器，延迟100ms后执行
  let menuTimer = window.setTimeout(() => {
    // 遍历每个元素设置内部定时器
    Array.from(menuItems).forEach(($menuItem, i) => {
      let menuItemTimer = window.setTimeout(() => {
        $menuItem.classList.add("is-ani");
      }, 50 * i);
    });
  });
}

// Menu options to Leave
function navAniLeave() {
  const menuItems = document.querySelectorAll(".nav-ani");
}

// Menu
const toggleMenu = () => {
  const menuElement = document.querySelector(".js-menu") as HTMLElement;
  const headerElement = document.querySelector(".js-header") as HTMLElement;

  menuElement.classList.toggle("is-active");

  if (menuElement.classList.contains("is-active")) {
    headerElement.classList.add("is-active");
    document.body.style.overflow = "hidden";
    setTimeout(() => {
      navAniAppear();
    }, 100);
  } else {
    navAniLeave();
    headerElement.classList.add("is-close");
    document.body.style.overflow = "";

    setTimeout(() => {
      headerElement.classList.remove("is-active");
      setTimeout(() => {
        headerElement.classList.remove("is-close");
        const navAniElements = document.querySelectorAll(
          ".nav-ani",
        ) as NodeListOf<HTMLElement>;
        navAniElements.forEach((el) => {
          el.classList.remove("is-leave");
          el.classList.remove("is-ani");
        });
      }, 500);
    }, 250);
  }
};
// 在组件挂载后执行该函数
onMounted(() => {
  document.querySelector(".js-menu")?.addEventListener("click", () => {
    console.log("Menu点击绑定");
    toggleMenu();
  });
  checkAndAddClass();
});

let beforeShowList = ref<any[]>([]);
let initialList = ref();
let showList = ref();

// 获取后端文章列表;
let search = ref();
import { sendPageNum } from "../../show/api/api";
let pageNum = ref(1);
const sendPageInfo = () => {
  // 先初始化，判断是否为空，若空再初始化上一页
  sendPageNum(pageNum.value).then((res) => {
    checkAndAddClass();
    beforeShowList.value = res.data;
    initialList = computed(() =>
      beforeShowList.value.filter((data) => {
        if (!search.value || search.value.trim() === "") {
          return true;
        }
        const afterShowList =
          !search.value ||
          (data.carTitle !== null &&
            data.carTitle !== undefined &&
            data.carTitle.toLowerCase().includes(search.value.toLowerCase()));
        return afterShowList;
      }),
    );
    if (initialList.value.length === 0) {
      console.log("前方的区域日后再来探索吧，已经是最后一页啦！");
      pageNum.value = pageNum.value - 1;
      sendPageNum(pageNum.value);
    } else {
      showList.value = initialList.value;
    }
  });
};
// 初始化列表：first page
onMounted(() => {
  sendPageInfo();
});

// NEXT
const nextPage = () => {
  pageNum.value = pageNum.value + 1;
  // reset showList
  sendPageInfo();
};
// PREV
const prevPage = () => {
  pageNum.value = pageNum.value - 1; //0=>-1
  if (pageNum.value < 1) {
    pageNum.value = 1;
    sendPageInfo();
  } else {
    sendPageInfo();
  }
};

//Image
const getBaseImageUrl = (imgName: string) => {
  const baseUrl = "http://149.88.95.15:9000/image/";
  return baseUrl + imgName;
};

// to login
const toLogin = () => {
  router.push({ name: "login" });
};

// to show page
// import type { dataType } from 'element-plus/es/components/table-v2/src/common.mjs';
import { useRouter } from "vue-router";
const router = useRouter();
const toDisplayPage = (id: number) => {
  console.log(id);
  router.push({ name: "ArticleDisplay", params: { articleId: id } });
};

// 导入你的子页面组件
import Flat from "@/components/flatPage/flatDisplay.vue";
import Steamview from "@/components/flatPage/steamView.vue";
import Musicview from "@/components/flatPage/musicView.vue";

const menuConfig = [
  {
    id: "steam",
    label: "Steam档案",
    component: markRaw(Steamview),
  },
  {
    id: "equip",
    label: "我的追番",
    component: markRaw(Musicview),
  },
  {
    id: "skill",
    label: "随身听",
    component: markRaw(Steamview),
  },
  {
    id: "skill1",
    label: "友情链接",
    component: markRaw(Steamview),
  },
];
</script>

<style scoped>
@import "/src/assets/css/display_css/common.css";
@import "/src/assets/css/display_css/articleList.css";
@import "/src/assets/css/display_css/menuPage.css";
.ah_style {
  display: block;
  text-align: center;
}
</style>
