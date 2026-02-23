import request from "@/util/request";
// 获取所有的用户信息
export const GetUserList = function() {
    return request({
        url: "/user/getUserList",
        method: 'post',
    })  
}
// 根据ID获取账户信息
export const GetUserAuthById = function(userInfoId:number) {
    return request({
        url: `/user/getUserAuth/${userInfoId}`,
        method: 'post',
    })  
}
// 新增账户
export const AddNewUser = function(UserAuth:any) {
    return request({
        url: "/user/addNewUser",
        method: 'post',
        data: {
            username: UserAuth.username,
            password: UserAuth.password,
        }
    })  
}
// 更换头像
export const changeAvatra = function(formData:FormData) {
    return request({
        url: '/minio/uploadFile',
        method: 'post',
        headers: {
            "Content-Type": "multipart/form-data" 
        },
        data: formData,
    })
}
