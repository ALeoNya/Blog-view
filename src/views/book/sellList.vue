<!-- 处理预定请求页面 -->
<template>
    <div class="all">
      <div class="page-header">
        <div class="title">
          <div class="title-block" style="font-size: large;"><span class="aaa">车辆销售管理</span></div>
        </div>
        <div class="input">
          <div class="" style="font-weight:lighter;">搜索</div>
          <el-input v-model="search" style="width: 30%;height: 35px;" size="small" placeholder="Title to search"/>
        </div>
      </div> 
      <!-- Book Table -->
      <div class="page-body">
        <div class="title-block" style="font-size: large;">车辆销售列表</div>
        <el-table :data="filterTableData" style="width: 100%">
          <el-table-column label="定金金额" prop="deposit" width="100" align ="center"/>

          <el-table-column label="定金截图" prop="depositPic" width="250" align ="center">
            <template #default="scope">
              <el-avatar shape="square" :size="100" fit = "cover" :src="scope.row.depositPic" />
            </template>
          </el-table-column>

          <el-table-column label="销售合同截图" prop="contractPic" width="250" align ="center">
            <template #default="scope">
              <el-avatar shape="square" :size="100" fit = "cover" :src="scope.row.contractPic" />
            </template>
          </el-table-column>

          <el-table-column label="过户地点" prop="transferPlace" width="100" align ="center"/>
          <el-table-column label="过户时间" prop="transferTime" width="100" align ="center"/>
          <el-table-column label="是否过户" prop="isTransfer" width="100" align ="center">
            <template #default="scope">
              <el-tooltip :content="'状态：' + scope.row.isEnd" placement="top">
              <el-switch 
                v-model="scope.row.isTransfer" 
                disabled 
                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"
                :active-value="1"  
                :inactive-value="0" 
              /></el-tooltip>
            </template>
          </el-table-column>
          <!-- <el-table-column label="预约是否完成" prop="" width="150" align ="center">
            <template #default="scope">
              <el-tooltip :content="'状态：' + scope.row.isEnd" placement="top">
              <el-switch 
                v-model="scope.row.isEnd" 
                disabled 
                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"
                :active-value="1"  
                :inactive-value="0" 
              /></el-tooltip>
            </template>
          </el-table-column> -->
          <el-table-column align ="right"> 
            <template #default="scope">
              <el-button size="small" @click="getCarInfo(scope.row)">购买车辆信息</el-button>
              <el-button size="small" @click="getUserInfo(scope.row)">买家信息</el-button>
              <el-button size="small" type="danger" @click="openEditBook(scope.$index, scope.row)">销售编辑</el-button>    
            </template>
          </el-table-column>
        </el-table>
        <!-- 分页器 -->
        <div class="example-pagination-block">
          <div class="pagination">
            <el-pagination
              @size-change="handlePagination"
              @current-change="handlePagination"
              v-model:current-page="paginationProps.currentPage"
              layout="prev, pager, next"
              :total= tableData.length >
            </el-pagination>
          </div>
        </div>
      </div>

      <!-- 购买的车辆信息弹框 -->
      <el-dialog v-model="isOpenCarInfo" title="上架车辆">
        <el-form-item label="品牌" :label-width="formLabelWidth">
          <el-input v-model="CarInfo.carBrand" autocomplete="off" />
        </el-form-item>
        <el-form-item label="车系" :label-width="formLabelWidth">
          <el-input v-model="CarInfo.carModel" autocomplete="off" />
        </el-form-item>

        <el-form-item label="行驶证照片" :label-width="formLabelWidth">
          <el-avatar shape="square" :size="100" fit = "cover" :src="CarInfo.licensePic" />
        </el-form-item>
        <el-form-item label="车架码" :label-width="formLabelWidth">
          <el-input v-model="CarInfo.carCode" autocomplete="off" />
        </el-form-item>
        <el-form-item label="变速箱类型" :label-width="formLabelWidth">
          <el-input v-model="CarInfo.carGear" autocomplete="off" />
        </el-form-item>
        <el-form-item label="车身颜色" :label-width="formLabelWidth">
          <el-input v-model="CarInfo.carColor" autocomplete="off" />
        </el-form-item>
        <el-form-item label="过户次数" :label-width="formLabelWidth">
          <el-input v-model="CarInfo.registrationTimes" autocomplete="off" />
        </el-form-item>
        <el-form-item label="行驶公里数" :label-width="formLabelWidth">
          <el-input v-model="CarInfo.kilometre" autocomplete="off" />
        </el-form-item>
        <template #footer>
          <span class="dialog-footer">
            <el-button @click="isOpenCarInfo = false">关闭</el-button>
          </span>
        </template>
      </el-dialog>

      <!-- 购买人信息 -->
      <el-dialog v-model="isOpenUserInfo" title="预约人信息" class="editCarInfo">
          <el-form-item label="用户昵称" :label-width="formLabelWidth">
            <el-input v-model="UserInfo.nickname" autocomplete="off" />
          </el-form-item>
          <el-form-item label="用户简介" :label-width="formLabelWidth">
            <el-input v-model="UserInfo.intro" autocomplete="off" />
          </el-form-item>
          <el-form-item label="用户头像" :label-width="formLabelWidth">
            <el-avatar shape="square" :size="100" fit = "cover" :src="UserInfo.avatar" />
          </el-form-item>
          <el-form-item label="用户邮箱" :label-width="formLabelWidth">
            <el-input v-model="UserInfo.email" autocomplete="off" />
          </el-form-item>
          <el-form-item label="用户手机号" :label-width="formLabelWidth">
            <el-input v-model="UserInfo.phone" autocomplete="off" />
          </el-form-item>
          <el-form-item label="用户状态" :label-width="formLabelWidth">
            <el-tooltip :content="'状态：' + UserInfo.isDisable" placement="top">
            <el-switch 
              v-model="UserInfo.isDisable" 
              style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"
              disabled
              :active-value="0"  
              :inactive-value="1" 
            /></el-tooltip>
          </el-form-item>
        <template #footer>
          <span class="dialog-footer">
            <el-button @click="isOpenUserInfo = false">关闭</el-button>
          </span>
        </template>
      </el-dialog>
       
      <!-- 编辑销售流程信息 -->
      <el-dialog v-model="isOpenBook" title="编辑预定信息" class="editCarInfo">
          <el-form-item label="定金金额" :label-width="formLabelWidth">
            <el-input v-model="Book.deposit" autocomplete="off" />
          </el-form-item>
          <el-form-item label="定金截图" :label-width="formLabelWidth">
            <!-- <el-input v-model="Book.depositPic" autocomplete="off" /> -->
            <!-- 只看不编辑 -->
            <el-avatar shape="square" :size="100" fit = "cover" :src="Book.depositPic" />
          </el-form-item>
          <el-form-item label="销售合同截图" :label-width="formLabelWidth">
            <!-- <el-input v-model="Book.contractPic" autocomplete="off" /> -->
            <el-avatar shape="square" :size="100" fit = "cover" :src="Book.contractPic" />
            <el-upload
              class="avatar-uploader"
              :http-request="httpRequest"
              multiple
              :show-file-list="false"
              list-type="picture-card"
              ><el-icon><Plus /></el-icon>
            </el-upload>
          </el-form-item>
          <el-form-item label="预定过户地点" :label-width="formLabelWidth">
            <el-input v-model="Book.transferPlace" autocomplete="off" />
          </el-form-item>
          <el-form-item label="预约过户日期" :label-width="formLabelWidth">
            <el-date-picker
              v-model="Book.transferTime"
              type="date"
            />
          </el-form-item>
          <el-form-item label="是否过户" :label-width="formLabelWidth">
            <el-tooltip :content="'状态：' + Book.isTransfer" placement="top">
            <el-switch 
              v-model="Book.isTransfer" 
              style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"
              :active-value="1"  
              :inactive-value="0" 
            /></el-tooltip>
          </el-form-item>
        <template #footer>
          <span class="dialog-footer">
            <el-button @click="isOpenBook = false">取消</el-button>
            <el-button type="primary" @click="editBook()">  
              保存
            </el-button>
          </span>
        </template>
      </el-dialog>
    </div>
</template>
    
<script lang="ts" setup>
    // API接口
    import type { BookType } from '@/apis/book/Book'
    import { GetAllReseByAdminId,UpdateReseById,getReseListByIsDeposit,udpSell } from '@/apis/book/Book'
    import { GetUserInfoByUserId, } from '@/apis/user/userInfo';
    import { getInfoById, } from '@/apis/car/carInfo';
    
    import { useRouter } from "vue-router"
    import { ref, computed, reactive} from "vue"
    import type { Article } from '@/pojo/article'
    // 列表
    const formLabelWidth = '140px'
    let paginationProps = {
        pageSize: 10,
        currentPage: 1,
        total: 0,
    };
    let tableData = ref([] as Article[])
    let currentPageData = ref([] as Article[])
    const search = ref('')
    let filterTableData= ref()
    // 分页方法
    const handlePagination = function (val:any) {
        // 根据当前页码和每页显示的数据条数，计算出当前页的数据范围
        let start = (val - 1) * paginationProps.pageSize
        let end = val * paginationProps.pageSize
        currentPageData.value = tableData.value.slice(start, end)
        filterTableData = computed(() =>
        currentPageData.value.filter(
            (data) =>
            !search.value ||
            data.bookPlace.toLowerCase().includes(search.value.toLowerCase())
        )
        )
    }

    const a = () => {
      getReseListByIsDeposit().then(res=>{
        tableData.value = Object.values(res.data)
        console.log(tableData.value)
        paginationProps.total = tableData.value.length
        handlePagination(1);
        })
    }
    a()

    const router = useRouter()

    // 查询筛选功能
    // let startTime = ref()
    // let endTime = ref()
    // let price = ref()
    // let sellingPrice = ref()
    // const centerDialogVisible = ref(false)
    // const select = () => {
    //     const userId:any = localStorage.getItem("userId")
    //     if(startTime.value!=null||endTime.value!=null||price.value!=null||sellingPrice.value!=null) {
    //     selectTable(startTime.value,endTime.value,price.value,sellingPrice.value,userId).then(res=>{
    //         console.log(res.data)
    //         currentPageData.value = []
    //         currentPageData.value = (res.data) 
    //     })
    //     } else {
    //     console.log("请填入有效参数")
    //     centerDialogVisible.value = true
    //     }
    // }
    // const rollBack = () => {
    //     a()
    // }
    interface CarInfoType { 
      id: number,
      licensePic: string,
      carCode: string,
      carBrand: string,
      carSeries: string,
      carModel: string,
      carGear: number,
      carDisplacement: string,
      carColor: string,
      registrationTimes: number,
      insureTimes: number,
      kilometre: number,
      firstRegistration: string,
      sellingPrice: number,
      createTime: string,
      updateTime: string
    }
    let isOpenCarInfo = ref()
    let CarInfo = ref<CarInfoType>({} as CarInfoType)
    const getCarInfo = (row:any) => {
      getInfoById(row.carId).then(res=>{
        console.log(res.data)
        CarInfo.value = res.data
        isOpenCarInfo.value = true

      })
    }

    interface UserInfoType { 
      id: number,
      email: string,
      phone: string,
      nickname: string,
      avatar: string,
      intro: string,
      isDisable: number,
      createTime: string,
      updateTime: string
    }
    let isOpenUserInfo = ref()
    let UserInfo = ref<UserInfoType>({} as UserInfoType)
    const getUserInfo = (row:any) => {
      GetUserInfoByUserId(row.userId).then(res=>{
        UserInfo.value = res.data
        isOpenUserInfo.value = true
      })
    }
    let isOpenBook = ref()
    let Book = ref<BookType>({} as BookType)
    const openEditBook = (index:any, row:any) => {
      Book.value = row
      isOpenBook.value = true
      console.log(Book.value)
    }
    const editBook = () => {
      console.log(Book.value)
      udpSell(Book.value).then(res=>{
        isOpenBook.value = false
        if(Book.value.isTransfer == 1) {
          console.log("完成售出")
        } else {
          console.log("修改完成")
        }
      })
    }

    import { changeAvatra } from '@/apis/user/user';
    const httpRequest = async (file:any) => {
      const formData = new FormData();
      formData.append('file', file.file);
      // api返回图片链接
      changeAvatra(formData).then(res=>{
        Book.value.contractPic = res.data.url
        console.log(Book.value.contractPic)  
      })
    }
</script>

<!-- 样式 -->
<style scoped>
@import '/src/assets/css/list.css';
.example-pagination-block + .example-pagination-block {
    margin-top: 10px;
}
.example-pagination-bl ock .example-demonstration {
    margin-bottom: 16px;
}
.pagination {
    display: flex;
    justify-content: center;
    /* align-items: center; */
    margin-top: 20px;
}
.select {
    padding: 10px;
}
.editCarInfo {
    /* max-height: 300px; */
    height: 200px;
}
</style>
    
    