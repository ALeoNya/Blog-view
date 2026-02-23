
/**
 * 根据menuList的meta获取status
 * @param menuList 
 * @param status 
 * @returns 
 */
// const fromatMenu = (menuList: any,status: any) =>{
//     const father = JSON.parse(JSON.stringify(menuList))
//     // console.log(status)
//     if (!status) {
//         status = localStorage.getItem('status')  //刷新后丢失pinia存储的status,改为从本地存储中获取
//     }
//     for (var j = 0; j < father.length; j++) {
//         if (!father[j].meta) {
//             // console.log(father[j])
//             father.splice(j, 1)
//             j--;
//         }
//     }
//     for (var j = 0; j < father.length; j++) {  //如果
//         if (father[j].meta.status != status) {
//             // console.log(father[j])
//             father.splice(j, 1)
//             j--;
//         }
//     }
//     return father
// }  

const fromatMenu = (menuList: any, status: any) => {  
    const father = JSON.parse(JSON.stringify(menuList));  
    if (!status) {  
        status = localStorage.getItem('status'); // 刷新后丢失pinia存储的status,改为从本地存储中获取  
    }  
    // 确保status是一个数组，如果不是，则转换为数组  
    if (!Array.isArray(status)) {  
        status = [status];  
    }  
    // 移除没有meta属性的菜单项  
    for (var j = 0; j < father.length; j++) {  
        if (!father[j].meta) {  
            father.splice(j, 1);  
            j--;  
        }  
    }  
    // 移除meta.status数组与传入的status数组没有交集的菜单项  
    for (var j = 0; j < father.length; j++) {  
        // 假设father[j].meta.status也是一个数组  
        if (!Array.isArray(father[j].meta.status) || !father[j].meta.status.some(s => status.includes(s))) {  
            father.splice(j, 1);  
            j--;  
        }  
    }  
    return father;  
};
export default fromatMenu