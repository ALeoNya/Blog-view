import request from "@/util/request";

export interface Car {
value(value: any): unknown;
[x: string]: any;
    // [x: string]: any;
        id: number,
        infoId: number,
        carCover: number,
        carTitle: string,
        carAbstract: string,
        carContent: string,
        price: number,
        sellingPrice: number,
        isTop: number,
        isFeatured: number,
        isDelete: number,
        sellingType: number,
        createTime: string,
        updateTime: string
    } 
export interface CarUserCarDto {
    carTitle: string,
    carAbstract: string,
    price: number,
    sellingPrice: number,
    userId: string,
    } 
export const getCarByUserId = function(userId:number) {
    return request({
        url: `/car/getCarByUserId/${userId}`,
        method: 'post'
    })
}

export const getCarByMerchantId = function() {
    return request({
        url: "/car/getCarListByUserId",
        method: 'post'
    })
}

export const addCar = function(dto:CarUserCarDto) {
    return request({
        url: "/car/addCar",
        method: 'post',
        data: {
            carTitle: dto.carTitle,
            carAbstract: dto.carAbstract,
            price: dto.price,
            sellingPrice: dto.sellingPrice,
            userId: dto.userId
        }
    })
}

export const selectTable = function(startTime:string,endTime:string,price:number,sellingPrice:number,userId:number) {
    return request({
        url: "/car/getCarByCondition",
        method: 'post',
        data: {
            price: price,
            sellingPrice: sellingPrice,
            startTime: startTime,
            endTime: endTime,
            userId: userId
        }
    })
}

// 更新content信息
export const save = function(car:Car) {
    return request({
        url: '/car/updateCarContent',
        method: 'post',
        data: {
            id: car.id, 
            carContent: car.carContent,
        }
    })  
}

// 更新Car信息
export const updateCar = function(car:Car) {
    return request({
        url: '/car/updateCarContent',
        method: 'post',
        data: {
            id: car.id, 
            carCover: car.carCover,
            carTitle: car.carTitle,
            carAbstract: car.carAbstract,
            price: car.price,
            sellingPrice: car.sellingPrice,
            isSell: car.isSell
        }
    })  
}

// 假删除
export const falseDelete = function(carId:number) {
    return request({
        url: `/car/falseDeleteCar/${carId}`,
        method: 'post',
    })  
}
// 根据商家ID查询所有被下架的车辆
export const getDeleteCarByMerchantId = function() {
    return request({
        url: "/car/getDeleteCarByMerchantId",
        method: 'post',
    })  
}
// 重新上架
export const changeToOnSale = function(carId:number) {
    return request({
        url: `/car/toOnSale/${carId}`,
        method: 'post',
    })  
}
// 真删除
export const deleteCar = function(carId:number) {
    return request({
        url: `/car/deleteCar/${carId}`,
        method: 'post',
    })  
}
// 获取寄售列表
export const GetConsignmentCarList = function() {
    return request({
        url: '/car/getConsignmentCarList',
        method: 'post',
    })  
}
// 获取整备过的车辆的列表
export const GetCarServiceList = function() {
    return request({
        url: '/car/getCarServiceList',
        method: 'post',
    })  
}
// 获取当前车辆的对应整备信息
export const GetServiceList = function(carId:number) {
    return request({
        url: `/car/getServiceList/${carId}`,
        method: 'post',
    })  
}

// 添加寄售类型的车辆
export const AddConsignmentCar = function(car:any) {
    return request({
        url: '/car/addConsignmentCar',
        method: 'post',
        data: {
            carTitle: car.carTitle,
            carAbstract: car.carAbstract,
            price: car.price,
            sellingPrice: car.sellingPrice,
        }
    })  
}


// 用户买到的车，无参
export const getbuyDataList = function() {
    return request({
        url: '/car/getbuyDataList',
        method: 'get',
    })  
}


// 用户买到的车，无参
export const addAftersale = function(carId:number) {
    return request({
        url: '/carAftersaleService/AddAftersale',
        method: 'post',
        data: {
            carId: carId
        }
    })  
}

// 管理员获取所有售后单
export const getAllAftersaleList = function() {
    return request({
        url: '/carAftersaleService/getAllAftersaleList',
        method: 'get',
    })  
}

// 管理员更新售后单
export const updAftersale = function(carAbstract:any) {
    return request({
        url: '/carAftersaleService/updAftersale',
        method: 'post',
        data: {
            id:carAbstract.id,
            userId:carAbstract.userId,
            carId:carAbstract.carId,
            asIssue:carAbstract.asIssue,
            asAnalyse:carAbstract.asAnalyse,
            asFeedback:carAbstract.asFeedback,
            asStatus:carAbstract.asStatus,
        }
    })  
}

export const getCarById = function(carId:number) {
    return request({
        url: `/car/getCarById/${carId}`,
        method: 'post',
    })  
}