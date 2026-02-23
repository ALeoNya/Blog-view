import request from "@/util/request";
import { id } from "element-plus/es/locales.mjs";

export interface CarInfo {
    id: number,
    infoId: number,
    engine: string,
    power: string,
    torque: string,
    accelerated: string,
    energy: string,
    gearbox: string,
    fuel: string,
    driveMode: string,
    maxSpeed: string,
    oilTankCapacity: string,
    seatMaterial: string,
    quality: string,
    frontSuspension: string,
    rearSuspension: string,
    airConditioning: string,
    displacement: string,
    colors: string,
    transferTimes: string,
    mileage: string,
    registrationPlace: string,
    registrationDate: string,
    insurance: string,
    insurancePeriod: string,

    createTime: string,
    updateTime: string
} 

export const getInfoById = function(id:number) {
    return request({
        url: `/carInfo/getInfoById/${id}`,
        method: 'post'
    })
}

export const updateInfoById = function(carInfo:CarInfo) {
    return request({
        url: `/carInfo/updateCarInfo`,
        method: 'post',
        data: {
            id: carInfo.id,
            engine: carInfo.engine,
            power: carInfo.power,
            torque: carInfo.torque,
            accelerated: carInfo.accelerated,
            energy: carInfo.energy,
            gearbox: carInfo.gearbox,
            fuel: carInfo.fuel,
            driveMode: carInfo.driveMode,
            maxSpeed: carInfo.maxSpeed,
            oilTankCapacity: carInfo.oilTankCapacity,
            seatMaterial: carInfo.seatMaterial,
            quality: carInfo.quality,
            frontSuspension: carInfo.frontSuspension,
            rearSuspension: carInfo.rearSuspension,
            airConditioning: carInfo.airConditioning,
            displacement: carInfo.displacement,
            colors: carInfo.colors,
            transferTimes: carInfo.transferTimes,
            mileage: carInfo.mileage,
            registrationPlace: carInfo.registrationPlace,
            registrationDate: carInfo.registrationDate,
            dainsuranceta22: carInfo.insurance,
            insurancePeriod: carInfo.insurancePeriod,
        }
    })
}
