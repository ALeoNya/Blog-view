处理预定请求页面
<template>
    <div class="all">
      <div class="page-header">
        <div class="title">
          <div class="title-block" style="font-size: large;"><span class="aaa">心动车辆</span></div>
        </div>
        <div class="button">
          <div style="font-weight:lighter;">功能</div>
          <!-- <el-button style="height: 35px;" size="big" type="danger" plain width="250" @click="openAddModel()"> + 添加寄售车辆</el-button> -->
        </div>
        <div class="input">
          <div class="" style="font-weight:lighter;">搜索</div>
          <el-input v-model="search" style="width: 30%;height: 35px;" size="small" placeholder="Book place to search"/>
        </div>
      </div> 
      <!-- Article Table -->
      <div class="page-body">
        <div class="title-block" style="font-size: large;">我的看车记录</div>
        <el-table :data="filterTableData" style="width: 100%">
          <el-table-column label="意向车辆信息" align ="left"> 
            <template #default="scope">
              <el-button size="small" @click="getCarInfo(scope.row)">预约车辆信息</el-button>   
            </template>
          </el-table-column>
          <el-table-column label="我的意向购买价格" prop="clientPrice" width="200" align ="center"/>
          <el-table-column label="我的反馈" prop="clientFeelback" width="250" align ="center"/>
          <el-table-column label="我的后续意向" prop="clientIntention" width="250" align ="center"/>
          <!-- <el-table-column label="" prop="" width="150" align ="center">
            <template #default="scope">
              <el-tooltip :content="'状态：' + scope.row.bookStatus" placement="top" >
              <el-switch 
                v-model="scope.row.bookStatus" 
                disabled 
                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"
                :active-value="1"  
                :inactive-value="0" 
              /></el-tooltip>
            </template>
          </el-table-column> -->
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
    </div>

    <!-- 车辆信息弹框 -->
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
        <el-input v-model="car.sellingPrice" autocomplete="off" />
      </el-form-item>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="isOpenCarInfo = false">关闭</el-button>
        </span>
      </template>
    </el-dialog>
      <!-- <CarInfoDialog :isOpenCarInfo="isOpenCarInfo" :CarInfo="CarInfo" @update:isOpenCarInfo="handleDialogVisibleUpdate"/> -->
</template>
    
<script lang="ts" setup>
  // API接口
  import { getReseListByUserId } from '@/apis/client/Client';
  // 组件接口
  // import CarInfoDialog from '@/components/car/CarInfoForView.vue';

  import type { BookType } from '@/apis/book/Book'
  import { getInfoById, } from '@/apis/car/carInfo';
  import { getCarById } from '@/apis/car/car';
  
  import { useRouter } from "vue-router"
  import { ref, watch, computed, reactive} from "vue"
  import type { Article } from '@/pojo/article'
    
    // 列表
    const formLabelWidth = '140px'
    let paginationProps = {
      // 每页显示的数据条数
      pageSize: 10,
      // 当前页码
      currentPage: 1,
      // 数据总条数
      total: 0,
    };
    // 定义一个分页组件的事件处理函数
    let tableData = ref([] as BookType[])
    let currentPageData = ref([] as BookType[])
    const search = ref('')
    let filterTableData= ref([] as BookType[])
    // 分页方法
    const handlePagination = function (val:any) {
      // 根据当前页码和每页显示的数据条数，计算出当前页的数据范围
      let start = (val - 1) * paginationProps.pageSize
      let end = val * paginationProps.pageSize
      currentPageData.value = tableData.value.slice(start, end)
      filterTableData = computed(() =>
        // currentPageData.value.filter(
        //   (data) =>
        //     !search.value ||
        //     data.bookPlace.toLowerCase().includes(search.value)
        // )
        currentPageData.value.filter(  
          (data) =>  
            !search.value ||  
            (data.bookPlace !== null && data.bookPlace !== undefined &&  
            data.bookPlace.toLowerCase().includes(search.value.toLowerCase()))  
        )  
      )
    }

    const a = () => {
      getReseListByUserId().then(res=>{
        tableData.value = Object.values(res.data)
        console.log(tableData.value)
        paginationProps.total = tableData.value.length
        handlePagination(1);
        })
    }
    a()

    const router = useRouter()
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


    const handleDialogVisibleUpdate = (newValue:any) =>{
      console.log('Dialog visibility updated:', newValue);
      isOpenCarInfo.value = newValue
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
    
    