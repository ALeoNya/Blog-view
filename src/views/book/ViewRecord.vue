<!-- 处理预定请求页面 -->
<template>
    <div class="all">
      <div class="page-header">
        <div class="title">
          <div class="title-block" style="font-size: large;"><span class="aaa">看车记录管理</span></div>
        </div>
        <div class="input">
          <div class="" style="font-weight:lighter;">搜索</div>
          <el-input v-model="search" style="width: 30%;height: 35px;" size="small" placeholder="Title to search"/>
        </div>
      </div> 
      <!-- Book Table -->
      <div class="page-body">
        <div class="title-block" style="font-size: large;">看车记录列表</div>
        <el-table :data="filterTableData" style="width: 100%">
          <el-table-column label="客户意向购买价格" prop="clientPrice" width="200" align ="center"/>
          <el-table-column label="客户反馈" prop="clientFeelback" width="250" align ="center"/>
          <el-table-column label="客户后续意向" prop="clientIntention" width="250" align ="center"/>
          <el-table-column align ="right"> 
            <template #default="scope">
              <el-button size="small" @click="getCarInfo(scope.row)">车辆信息</el-button>
              <el-button size="small" @click="getUserInfo(scope.row)">看车用户信息</el-button>
              <el-button size="small" type="danger" @click="openEditBook(scope.$index, scope.row)">预定编辑</el-button>    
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

      <!-- 意向的车辆信息弹框 -->
      <el-dialog v-model="isOpenCarInfo" title="上架车辆">
        <el-form-item label="标题" :label-width="formLabelWidth">
          <el-input v-model="car.carTitle" autocomplete="off" />
        </el-form-item>
        <el-form-item label="封面车辆照片" :label-width="formLabelWidth">
          <el-avatar shape="square" :size="100" fit = "cover" :src="car.carCover" />
        </el-form-item>
        <el-form-item label="简介" :label-width="formLabelWidth">
          <el-input v-model="car.carAbstract" autocomplete="off" />
        </el-form-item>
        <el-form-item label="销售价" :label-width="formLabelWidth">
          <el-input v-model="car.sellingPrice" autocomplete="off" />
        </el-form-item>
        <el-form-item label="商城链接" :label-width="formLabelWidth">
          <el-button type="primary" @click="goToCarInfo()">跳转车辆商城链接</el-button>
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
      <el-dialog v-model="isOpenBook" title="编辑看车记录" class="editCarInfo">
          <el-form-item label="客户意向金额金额" :label-width="formLabelWidth">
            <el-input v-model="Book.clientPrice" autocomplete="off" />
          </el-form-item>
          <el-form-item label="客户反馈" :label-width="formLabelWidth">
            <el-input v-model="Book.clientFeelback" autocomplete="off" />
          </el-form-item>
          <el-form-item label="客户后续意向" :label-width="formLabelWidth">
            <el-input v-model="Book.clientIntention" autocomplete="off" />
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
    import { GetAllReseByAdminId,UpdateReseById,getReseListByIsDeposit,udpSell,getReseListByNull,updReseList } from '@/apis/book/Book'
    import { GetUserInfoByUserId, } from '@/apis/user/userInfo';
    import { getInfoById } from '@/apis/car/carInfo';
    import { getCarById } from '@/apis/car/car';

    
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
      
      // getReseListByIsDeposit().then(res=>{
      //   tableData.value = Object.values(res.data)
      //   console.log(tableData.value)
      //   paginationProps.total = tableData.value.length
      //   handlePagination(1);
      //   })
      getReseListByNull().then(res=>{
        tableData.value = Object.values(res.data)
        console.log(tableData.value)
        paginationProps.total = tableData.value.length
        handlePagination(1);
        })
    }
    a()
   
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
    let car = ref()
    const getCarInfo = (row:any) => {
      // getInfoById(row.carId).then(res=>{
      //   console.log(res.data)
      //   CarInfo.value = res.data
      //   isOpenCarInfo.value = true
      // })
      getCarById(row.carId).then(res=>{
        console.log(res.data)
        car.value = res.data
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
    // let Book = ref<BookType>({} as BookType)
      let Book = ref()

    const openEditBook = (index:any, row:any) => {
      Book.value = row
      isOpenBook.value = true
      console.log(Book.value)
    }
    const editBook = () => {
      console.log(Book.value)
      updReseList(Book.value).then(res=>{
        console.log("修改完成")
        isOpenBook.value = false
      })
      // udpSell(Book.value).then(res=>{
      //   isOpenBook.value = false
      //   if(Book.value.isTransfer == 1) {
      //     console.log("完成售出")
      //   } else {
      //     console.log("修改完成")
      //   }
      // })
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
    const goToCarInfo = () => {
      window.location.href = `http://localhost:4000/CarInfoShow/${car.value.id}`;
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
    
    