import request from "@/util/request";
export const allArticle = function() {
    return request({
        url: '/article/allArticleDTO',
        method: 'post',
    })
}

export const sendPageNum = function(pageNum:number) {
    return request({    
        method: 'get',     
        url: `/articles/pageId/${pageNum}` 
    });    
}

export const selCarInfoByCarId = function(id:number) {
    return request({
        method: 'post',
        url: `/car/getCarById/${id}`,
    })
}