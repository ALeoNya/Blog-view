import request from "@/util/request";
export const getArticlesByArticleId = function(articleId:any) {
    return request({    
        method: 'get',
        url: `/articles/ArticleId/${articleId}`
    });    
}