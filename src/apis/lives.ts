import request from "@/util/request"
export const getAllLives = function() {
    return request({
        url:'/lives/getAllLives',
        method:'get'
    })
}