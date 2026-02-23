import request from "@/util/request";

// 获取车辆列表
export const getDepositCarList = function() {
    return request({
        url: "/Deposit/getDepositCarList",
        method: 'get'
    })
}


// 查询deposit表
export const getDepositListByCarId = function(carId:number) {
    return request({
        method: 'post',
        url: `/deposit/getDepositListById/${carId}`,
    })
}

// 新增出险记录
// export const addDeposit = function(carId:any) {
//     return request({
//         method: 'post',
//         url: "/deposit/addDeposit",
//         data: {
//             carId: carId
//         }
//     })
// }

export const addDeposit = function(carId:any) {
    return request({
        url: '/deposit/addDeposit',
        method: 'post',
        data: {
            carId: carId
        }
    })  
}

// 根据Id删除记录
export const delDepositById = function(id:number) {
    return request({
        method: 'post',
        url: `/deposit/delDepositById/${id}`,
    })
}

// 更新维修记录
export const udpDeposit = function(deposit:any,id:any) {
    console.log(id)
    return request({
        method: 'post',
        url: '/deposit/udpDeposit',
        data: {
            id: id,
            gdPlace: deposit.gdPlace,
            gdReason: deposit.gdReason,
            gdLoss: deposit.gdLoss,
            gdResult: deposit.gdResult,
            gdTime: deposit.gdTime,
        }
    })
}


export const lastInsertId = function() {
    return request({
        method: 'post',
        url: '/deposit/lastInsertId',
    })
}