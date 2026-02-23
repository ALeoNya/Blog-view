import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

/* Element-Plus */
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue' //icon

/* mavon Editor */
import mavonEditor from 'mavon-editor'
import 'mavon-editor/dist/css/index.css'

/* Icon Font图标 */
import '@/assets/iconfont/iconfont.css'
/* Icon Font图标组件 */
import Icon from "@/components/Icon.vue";

import { library } from '@fortawesome/fontawesome-svg-core'

/* 2. 引入 Vue 组件 */
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

/* 3. 引入你需要的具体图标 (按需引入) */
import { faUser, faHouse, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { faGithub, faTwitter } from '@fortawesome/free-brands-svg-icons'

/* 4. 将图标添加到库中 */
library.add(faUser, faHouse, faMagnifyingGlass, faGithub, faTwitter)

const app = createApp(App)

app.component('icon',Icon) //注册组件
app.component('font-awesome-icon', FontAwesomeIcon)

app.use(createPinia())
app.use(router)
    .use(ElementPlus)
    // .use(VueMarkdownEditor)
    .use(mavonEditor)
// 全局注册element-plus icon图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
    }  

app.mount('#app')
