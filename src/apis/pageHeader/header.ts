import type { RouteRecordNormalized } from 'vue-router';
import { useRouter } from "vue-router"
// 获取面包屑的路由名称数组
export function getNames(name: string, routes:RouteRecordNormalized[]): string[]{
    const router = useRouter()
    const route  = router.currentRoute.value
    let names: string[] = []
    // 使用while循环进行递归操作，直至遍历到最顶级的父辈路由，然后退出循环
    while(true){
        // 添加当前路径
        names.push(route.path)
        // 寻找上一级Router
        
        let route1 = getRouteByName(name, routes) as RouteRecordNormalized
        let parentRoute = getRouteByName(route.meta?.parentRouteName as string, routes)
        if(parentRoute){
            name = parentRoute.name as string
            continue
        } 
        else{
            break
        }
    }
    return names.reverse() //倒序输出
}

export function getRouteByName(name:string,route:any) {
    const parentRoute = route.getRouteRecordByName(name); 
    return parentRoute;
}
