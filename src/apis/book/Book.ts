import request from "@/util/request";
export interface BookType {
    id: number,
    carId: number,
    userId: number,
    bookTime: number,
    bookPlace: string,
    bookStatus: number,
    createTime: string,
    isEnd: number,
    clientFeedback: string,
    isDeposit: number,
    deposit: number,
    depositPic: string,
    contractPic: string,
    transferPlace: string,
    transferTime: number,
    isTransfer: number,
}
// 根据用户id查询所拥有的车辆所对应的预定
export const GetAllReseByAdminId = function() {
    return request({
        url: '/Book/getAllReseByAdminId',
        method: 'get'
    })
}
// 根据id更新
export const UpdateReseById = function(book:any) {
    return request({
        url: '/Book/updateReseById',
        method: 'post',
        data: {
            id: book.id,
            carId: book.carId,
            userId: book.userId,
            bookTime: book.bookTime,
            bookPlace: book.bookPlace,
            bookStatus: book.bookStatus,
            isEnd: book.isEnd,
            isDeposit: book.isDeposit
        }
    })
}

// 根据是否下定金获取所有的预定单（按时间排序,无参
export const getReseListByIsDeposit = function() {
    return request({
        url: '/Book/getReseListByIsDeposit',
        method: 'get'
    })
}


// 更新销售单,当isTransfer为1时，将车辆用户转为购买人
export const udpSell = function(book:any) {
    return request({
        url: '/Book/udpSell',
        method: 'post',
        data: {
            id: book.id,
            carId: book.carId,
            userId: book.userId,
            bookTime: book.bookTime,
            bookPlace: book.bookPlace,
            bookStatus: book.bookStatus,
            isEnd: book.isEnd,
            clientFeedback: book.clientFeedback,
            isDeposit: book.isDeposit,
            deposit: book.deposit,
            depositPic: book.depositPic,
            contractPic: book.contractPic,
            transferPlace: book.transferPlace,
            transferTime: book.transferTime,
            isTransfer: book.isTransfer,
            createTime: book.createTime,
        }
    })
}
// 根据是否下定金获取所有的预定单（按时间排序,无参
export const getReseListByDepositAndUser = function() {
    return request({
        url: '/Book/getReseListByDepositAndUser',
        method: 'get'
    })
}

// 获取所有的记录按时间排列
export const getReseListByNull = function() {
    return request({
        url: '/Book/getReseListByNull',
        method: 'post'
    })
}



export const updReseList = function(book:any) {
    return request({
        url: '/Book/updReseList',
        method: 'post',
        data: {
            id: book.id,
            clientPrice: book.clientPrice,
            clientFeelback: book.clientFeelback,
            clientIntention: book.clientIntention,
        }
    })
}