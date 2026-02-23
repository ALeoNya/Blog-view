import { createRouter, createWebHistory } from 'vue-router'
import  menuList  from '@/router/menuList'
import path from 'path'

let routes1 = [
  {
    name: 'layout',
    path: '/main',
    component: () => import('../layout/index.vue'),
    children:  [
      {
        name: 'edit',
        path: '/edit',
        component: () => import('../views/car/editPage.vue')
      },
      { 
        name: '400',
        path: '/400',
        component: () => import('../views/error/400.vue')
      },
      {
        name: '401',
        path: '/401',
        component: () => import('../views/error/401.vue')
      },
      {
        name: '403',
        path: '/403',
        component: () => import('../views/error/403.vue')
      },
    ]
  },
  {
    name: 'viewtest',
    path: '/viewtest',
    component: () => import('../views/test/test.vue')
  },
  {
    path: '/login',
    component: () => import('../views/login.vue')
  },
  {
    name: '文章内容',
    path: '/display/:articleId',
    component: () => import('../views/display_page/ArticleDisplay.vue')
  },
  {
    name: '文章列表',
    path: '/',
    component: () => import('../views/display_page/MainDisplay.vue')
  },
  {
    name: '演出',
    path: '/lives',
    component: () => import('../views/display_page/LivesDisplay.vue')
  },
  {
    name: '游戏',
    path: '/game',
  }
]

const routes = menuList.concat(routes1)  // 两个路由文件拼接
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes
})

export default router;