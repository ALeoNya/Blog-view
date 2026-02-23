<template>
    <div class="all">
      <div class="page-header">
        <div class="title">
          <div class="title-block" style="font-size: large;"><span class="aaa">车辆一览</span></div>
        </div>
        <div class="button">
          <div style="font-weight:lighter;">功能</div>
          <!-- <el-button style="height: 35px;" size="big" type="danger" plain width="250" @click="openAddModel()"> + 添加车辆</el-button> -->
        </div>
        <div class="input">
          <div class="" style="font-weight:lighter;">搜索</div>
          <div class="search"> 
            <span>车辆型号： 
              <el-input v-model="search" style="width: 30%;height: 35px; " size="small" placeholder="Title to search"/>
            </span>
            <br>
            <span>价格： 
              <el-input v-model="searchPrice" style="width: 30%;height: 35px; margin-top: 10px" size="small" placeholder="Abstract to search"/>
            </span>
          </div>
        </div>
      </div> 
      <!-- Article Table -->
      <div class="page-body">
        <div class="title-block" style="font-size: large;">正在热销</div>
        <div class="button">
          <div style="font-weight:lighter;">筛选</div>
          <div class="select">
            售价：
            <!-- <el-input v-model="sellingPrice" style="width: 200px;height: 35px;margin-left: 0px;" size="small" placeholder="Title to search"/> -->
          </div>
          <div class="select">
            日期范围：
            <el-date-picker
            style="width: 150px;"
              v-model="startTime"
              format="YYYY-MM-DD"
              value-format="YYYY-MM-DD"
              type="date"
              placeholder="From Day"
            />
            -
            <el-date-picker
              style="width: 150px;margin-right: 90px;"
              v-model="endTime"
              format="YYYY-MM-DD"
              value-format="YYYY-MM-DD"
              type="date"
              placeholder="To Day"
            />
            <el-button style="height: 35px;" size="big" type="danger" plain width="250" @click="rollBack()"> > 清除</el-button>
            <el-button style="height: 35px;" size="big" type="danger" plain width="250" @click="select()"> > 查询</el-button>
          </div>
        </div>
        <el-table :data="filterTableData" style="width: 100%">

          <el-table-column label="车辆型号" prop="carTitle" width="150"/>
          <el-table-column label="车辆简介" prop="carAbstract" width="200"/>
          <el-table-column label="车辆封面" prop="carCover" width="250">
            <template #default="scope">
              <el-avatar shape="square" :size="150" fit = "cover" :src="scope.row.carCover" /> &nbsp;&nbsp;&nbsp;
            </template>
          </el-table-column>
          <el-table-column label="车辆内容" prop="createTime" width="100">
            <template #default="scope">
              <!-- MarkDowm展示页 -->
              <el-button size="small" @click="toEditPage(scope.$index, scope.row)">查看</el-button>  
            </template>
          </el-table-column>
          <el-table-column label="销售价" prop="sellingPrice" width="100" align ="center"/>
          <!-- <el-table-column label="车辆详细信息" align ="center"> 
            <template #default="scope">
              <el-button size="small" @click="getCarInfo(scope.row)">详细信息</el-button>
            </template>
          </el-table-column> -->
          <el-table-column label="点击看车" align ="center"> 
            <template #default="scope">
              <!-- 查看car_info页 -->
              <el-button size="small" @click="openBookCarDialog(scope.row)">看车意向</el-button>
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
    </div>
    
    <el-dialog v-model="isOpenBookCarDialog" title="提示" width="500" center>
      <span>
        是否生成意向记录
      </span>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="isOpenBookCarDialog = false">取消</el-button>
          <el-button type="primary" @click="bookCar()">
            提交
          </el-button>
        </div>
      </template>
    </el-dialog>    
    
    <!-- 查询参数为空提示 -->
    <el-dialog v-model="centerDialogVisible" title="警告" width="500" center>
      <span>
        请填入有效参数
      </span>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="centerDialogVisible = false">Cancel</el-button>
          <el-button type="primary" @click="centerDialogVisible = false">
            Confirm
          </el-button>
        </div>
      </template>
    </el-dialog>    
</template>
    
    <script lang="ts" setup>
    // import { getCarByUserId,getCarByMerchantId } from '@/apis/car/car';
    
    import { getCarListByNull,newReseByCarId } from '@/apis/client/Client';
    import { useRouter } from "vue-router"
    import { ref, computed, reactive} from "vue"
    import type { Article } from '@/pojo/article'
    import { ElMessage } from 'element-plus'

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
    let tableData = ref([] as Article[])
    let currentPageData = ref([] as Article[])
    let filterTableData= ref()
    
    const search = ref('')
    const searchPrice = ref('')
    
    // 分页方法
    const handlePagination = function (val:any) {
      // 根据当前页码和每页显示的数据条数，计算出当前页的数据范围
      let start = (val - 1) * paginationProps.pageSize
      let end = val * paginationProps.pageSize
      currentPageData.value = tableData.value.slice(start, end)
      filterTableData = computed(() =>
        currentPageData.value.filter(
          (data) => {
            if (!search.value && !searchPrice.value) return true;  
            const titleMatches = !search.value || (data.carTitle !== null && data.carTitle !== undefined && data.carTitle.toLowerCase().includes(search.value.toLowerCase()));
            const priceMatches = !searchPrice.value || (data.sellingPrice !== undefined && data.sellingPrice !== undefined &&String(data.sellingPrice).toLowerCase().includes(searchPrice.value.toLowerCase()));
            return titleMatches && priceMatches;
          }
        )
      )
    }
    
    const a = () => {
        getCarListByNull().then(res=>{
        tableData.value = Object.values(res.data)
        console.log(tableData.value)
        paginationProps.total = tableData.value.length
        handlePagination(1);
      })
    }
    a()
    
    const router = useRouter()
    
    import { addCar,selectTable,updateCar,falseDelete } from '@/apis/car/car'
    
    let car = ref({
      carTitle: '',
      carAbstract: '',
      price: 0,
      sellingPrice: 0,
      userId: '' 
    })
    
    // 查询筛选功能
    let startTime = ref()
    let endTime = ref()
    let price = ref()
    let sellingPrice = ref()
    const centerDialogVisible = ref(false)
    const select = () => {
      const userId:any = localStorage.getItem("userId")
      if(startTime.value!=null||endTime.value!=null||price.value!=null||sellingPrice.value!=null) {
        selectTable(startTime.value,endTime.value,price.value,sellingPrice.value,userId).then(res=>{
          console.log(res.data)
          currentPageData.value = []
          currentPageData.value = (res.data) 
        })
      } else {
        console.log("请填入有效参数")
        centerDialogVisible.value = true
      }
    }
    const rollBack = () => {
      a()
    }
    
    // 编辑MarkDown
    const toEditPage = (index: number, row: any) => {
      router.push({ name: 'articleShow', params: { id:row.id } });  
    }
    
    // 获取Info
    import { getInfoById } from '@/apis/car/carInfo';
    const carInfo_isOpen = ref(false)
    
    interface CarInfo {  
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
    
    // 响应式对象会造成输入卡顿
    let carInfo = ref<CarInfo>({  
      id: 0,
      licensePic: "",
      carCode: "",
      carBrand: "",
      carSeries: "",
      carModel: "",
      carGear: 0,
      carDisplacement: "",
      carColor: "",
      registrationTimes: 0,
      insureTimes: 0,
      kilometre: 0,
      firstRegistration: "",
      sellingPrice: 0,
      createTime: "",
      updateTime: "",
    }); 
    const getCarInfo  = async (row:any) => {
      try {  
        // 等待异步操作完成  
        const res = await getInfoById(row.id);  
        // 更新响应式变量  
        carInfo.value = res.data;  
      } catch (error) {  
        // 处理错误  
        console.error('Error fetching info:', error);  
      } finally {  
        // 最后打开小窗口  
        carInfo_isOpen.value = true;  
      } 
    }
    let isOpenBookCarDialog =ref(false)
    let carId = ref()
    const openBookCarDialog  = (row:any) => {
      console.log(row);  
      carId.value = row.id 
      isOpenBookCarDialog.value = true
    }
    const bookCar = () => {
      newReseByCarId(carId.value).then(res=>{
        ElMessage({
          message: '成功预定，请在`我的预约`中查看预约状态',
          type: 'success',
        })
        isOpenBookCarDialog.value = false
      })
    }
    </script>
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
    .search{
      margin: 20px
    }
    </style>
    
    