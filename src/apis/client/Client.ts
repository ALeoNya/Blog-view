import request from "@/util/request";
import { id } from "element-plus/es/locales.mjs";
export const getUserInfoByNull = function() {
    return request({    
        method: 'post', // 指定请求方法为get    
        url: "/userInfo/getUserInfoByNull/"
    });    
}
// 修改密码
export const updateAccount = function(UserAuth:any) {
    return request({    
        method: 'post', // 指定请求方法为get    
        url: "/userAuth/updateAccount",
        data: {
            id: UserAuth.id,
            username: UserAuth.username,
            password: UserAuth.password,
            createTime: UserAuth.createTime,
            updateTime: UserAuth.updateTime,
            lastLoginTime: UserAuth.lastLoginTime,
        }
    });    
}
// 获取UserAuth（无参
export const getUserAuthByNull = function() {
    return request({    
        method: 'get', 
        url: "/userAuth/getUserAuthByNull",
    });    
}

// 获取未售出和未下架的Car List（无参
export const getCarListByNull = function() {
    return request({    
        method: 'post', 
        url: "/car/getCarListByNull"
    });    
}

// carId 新增预定单
export const newReseByCarId = function(carId:number) {
    return request({    
        method: 'post', 
        url: `/Book/newReseByCarId/${carId}`
    });    
}

// 根据用户的id获取所有的预定单（按时间排序,无参
export const getReseListByUserId = function() {
    return request({    
        method: 'post', 
        url: "/Book/getReseListByUserId"
    });    
}

// 根据用户的id获取所有的寄售车辆（按时间排序,无参
export const getConsignmentCarListByNull = function() {
    return request({    
        method: 'post', 
        url: "/car/getConsignmentCarListByNull"
    });    
}

// 无参查询,查询用户所有下架的寄售车辆
export const getConsignmentDelCarListByNull = function() {
    return request({    
        method: 'post', 
        url: "/car/getConsignmentDelCarListByNull"
    });    
}

// 无参查询,查询用户所有买到的车辆
export const getBoughtCarListByNull = function() {
    return request({    
        method: 'post', 
        url: "/car/getBoughtCarListByNull"
    });    
}

//用户寄售
export const addConsignmentCarByUser = function(Car:any) {
    return request({    
        method: 'post', 
        url: "/car/addConsignmentCarByUser",
        data: {
            carTitle: Car.carTitle,
            carAbstract: Car.carAbstract,
            carCover: Car.carCover,
            price: Car.sellingPrice,
            isSell: 2,
            sellingType:1
        }
    });    
}

