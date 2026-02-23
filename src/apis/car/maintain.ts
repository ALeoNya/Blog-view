import request from "@/util/request";

// 获取车辆列表
export const getDepositCarList = function() {
    return request({
        url: "/Deposit/getDepositCarList",
        method: 'get'
    })
}

// 新增维修记录
export const addMaintain = function(carId:any) {
    return request({
        method: 'post',
        url: '/maintain/addMaintain',
        data: {
            carId: carId
        }
    })
}

export const delMaintainById = function(id:number) {
    return request({
        method: 'post',
        url: `/maintain/delMaintainById/${id}`,
    })
}

export const getMaintainListById = function(carId:number) {
    return request({
        method: 'post',
        url: `/maintain/getMaintainListById/${carId}`,
    })
}

export const udpMaintain = function(maintain:any,id:any) {
    return request({
        method: 'post',
        url: '/maintain/udpMaintain',
        data: {
            id: id,
            gaLoss: maintain.gaLoss,
            gaModule: maintain.gaModule,
            gaTime: maintain.gaTime
        }
    })
}

