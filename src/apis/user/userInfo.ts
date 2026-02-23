import request from "@/util/request";
// 获取寄售列表中的个人信息
export const GetUserInfo = function(carId:number) {
    return request({
        url: `/userInfo/getUserInfo/${carId}`,
        method: 'post',
    })  
}

export const GetUserInfoByUserId = function(userId:number) {
    return request({
        url: `/userInfo/getUserInfoByUserId/${userId}`,
        method: 'post',
    })  
}
// 获取userInfo列表
export const GetUserInfoList = function() {
    return request({
        url: "/userInfo/getUserInfoList",
        method: 'post',
    })  
}
// 更新userInfo
export const UpdateUserInfo = function(UserInfo:any) {
    console.log(UserInfo.value.avatar)
    return request({
        url: "/userInfo/updateUserInfo",
        method: 'post',
        data: {
            id: UserInfo.value.id,
            email: UserInfo.value.email,
            phone: UserInfo.value.phone,
            nickname: UserInfo.value.nickname,
            avatar: UserInfo.value.avatar,
            intro: UserInfo.value.intro,
            isDisable: UserInfo.value.isDisable,
        }
    })  
}
