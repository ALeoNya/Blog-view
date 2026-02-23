import request from '@/util/request'

export const sendPageNum = function(pageNum:any) {
    return request({    
        method: 'get', // 指定请求方法为get    
        url: `/articles/pageId/${pageNum}` // 直接使用拼接好的URL    
    });    
}

// 查询car表
export const selCarByCarId = function(id:any) {
    return request({
        method: 'post',
        url: `/car/getCarById/${id}`,
    })
}
// 查询carinfo表 
export const getCarInfoByCarId = function(carId:any) {
    return request({
        method: 'post',
        url: `/carInfo/getInfoById/${carId}`,
    })
}
// 查询miantain表
export const getMaintainListByCarId = function(carId:any) {
    return request({
        method: 'post',
        url: `/maintain/getMaintainListById/${carId}`,
    })
}
// 查询deposit表
export const getDepositListByCarId = function(carId:any) {
    return request({
        method: 'post',
        url: `/deposit/getDepositListById/${carId}`,
    })
}