import request from "@/util/request";

export interface Car {
    id: number,
    carId: number,
    userId: number,
    merchantId: number,
    merchantStatus: number,
    saleType: number,
} 

export const getCarByUserId = function(userId:number) {
    return request({
        url: `/car/getCarByUserId/${userId}`,
        method: 'post'
    })
}

export const addCarByUserId = function(userId:number) {
    return request({
        url: `/car/getCarByUserId/${userId}`,
        method: 'post'
    })
}
