import layout from '@/layout/index.vue'
const menuList = [
    {
        name: '主页',
        meta:{ icon: 'User', status: ['admin'], title: '欢迎来到我的主页'},  
        path: '/user',
        component: layout,
        redirect: '/user/userInfo',
        children:  [
            {   
                name: '个人中心',
                meta:{ icon: 'Location',title: '个人中心'},  
                path: '/userInfo',
                component: () => import('../views/client/Info.vue')
            },
        ]
    },
    {       
        name: '车辆管理',
        meta:{ icon: 'Notebook', status: ['admin','manager'], title: '上架车辆管理单元'},  
        path: '/CarManage',  //可以在其他地方用这个名字来引用这个路由，而不用写出完整的路径。1
        component: layout,
        redirect: '/CarManage/CarList',
        children:  [
            {   
                name: '上架车辆',
                meta:{ icon: 'Document',  title: '上架车辆', parentRoute:'/CarList'},  
                path: '/CarList',
                component: () => import('../views/car/carList.vue')
            },
            {
                name: '寄售车辆',
                meta:{ icon: 'DocumentAdd',title: '寄售车辆', parentRoute:'/CarList'},  
                path: '/Consignment',
                component: () => import('../views/car/carAgency.vue')
            },
            {
                name: '下架车辆',
                meta:{ icon: 'MilkTea',title: '下架车辆', parentRoute:'/CarList'},  
                path: '/recycle',
                component: () => import('../views/car/deleteCar.vue')
            },
        ]
    },
    {
        name: '出险-维修记录',
        meta:{ icon: 'DocumentChecked', status: ['admin','manager'], title: '出险-维修记录'},  
        path: '/maintainDeposit',
        component: layout,
        redirect: '',
        children:  [
            {
                name: '出险记录',
                meta:{ icon: 'Bell', title: '出险记录', parentRoute:'/maintainDeposit'},  
                path: '/Maintain',
                component: () => import('../views/car/DepositList.vue')
            },
            {
                name: '维修记录',
                meta:{ icon: 'Position', title: '维修记录', parentRoute:'/maintainDeposit'},  
                path: '/Deposit',
                component: () => import('../views/car/MaintainList.vue')
            },
        ]
    },
    {
        name: '看车记录管理',
        meta:{ icon: 'DocumentChecked', status: ['admin','manager'], title: '看车记录管理'},  
        path: '/Book',
        component: layout,
        redirect: '',
        children:  [
            {
                meta:{ icon: 'Position', title: '看车记录', parentRoute:'/Book'},  
                path: '/ViewRecord', 
                component: () => import('../views/book/ViewRecord.vue')
            },
        ]
    },
    {
        name: '权限管理',
        meta:{ icon: 'Operation', status: ['admin'], title: '权限管理'},  
        path: '/authority',
        component: layout,
        redirect: '/authority/roleList',
        children:  [
            {
                name: '系统角色管理',
                meta:{ icon: 'View', title: '系统角色管理'},  
                path: '/roleList',
                component: () => import('../views/role/NewRoleList.vue')
            },
            {   
                name: '系统资源管理',
                meta:{ icon: 'Connection', title: '系统资源管理' },  
                path: '/resourceList',
                component: () => import('../views/resource/NewResourceList.vue')
            },
        ]
    },
    {
        name: '用户管理',
        meta:{ icon: 'User', status: ['admin'], title: '用户管理'},  
        path: '/allUser',
        component: layout,
        redirect: '/allUser/userList',
        children:  [
            {   
                name: '用户列表',
                meta:{ icon: 'Location',title: '用户列表'},  
                path: '/userList',
                component: () => import('../views/user/userList.vue')
            },
        ]
    },

    // 以下为普通用户
    {
        name: '主页',
        meta:{ icon: 'User', status: ['user'], title: '欢迎来到我的主页'},  
        path: '/user',
        component: layout,
        redirect: '/user/userInfo',
        children:  [
            {   
                name: '个人中心',
                meta:{ icon: 'Location',title: '个人中心'},  
                path: '/userInfo',
                component: () => import('../views/client/Info.vue')
            },
            {   
                name: '购买记录',
                meta:{ icon: 'Document',title: '我买到的'},  
                path: '/BuyData',
                component: () => import('../views/client/BuyData.vue')
            },
        ]
    },
    {
        name: '看车记录',
        meta:{ icon: 'Notebook', status: ['user'], title: '看车记录'},  
        path: '/BookCar',
        component: layout,
        redirect: '/BookCar/carList',
        children:  [
            {   
                name: '车辆列表',
                meta:{ icon: 'Document',title: '车辆一览'},  
                path: '/CarBookList',
                component: () => import('../views/client/CarList.vue')
            },
            {   
                name: '我的看车',
                meta:{ icon: '',title: '我的看车'},  
                path: '/clientBook',
                component: () => import('../views/client/BookList.vue')
            },
        ]
    },

    {
        name: '我要卖车',
        meta:{ icon: 'Notebook', status: ['user'], title: '我要卖车'},  
        path: '/Consignment',
        component: layout,
        redirect: '/Consignment/OnSale',
        children:  [
            {   
                name: '上架寄售车辆',
                meta:{ icon: 'Document',title: '我的寄售'},  
                path: '/OnSale',
                component: () => import('../views/client/CarAgency.vue')
            },
        ]
    },
]
export default menuList;