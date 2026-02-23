<!-- 寄售列表 -->
<template>
    <div class="all">
      <div class="page-header">
        <div class="title">
          <div class="title-block" style="font-size: large;"><span class="aaa">寄售车辆管理</span></div>
        </div>
        <div class="button">
          <div style="font-weight:lighter;">功能</div>
          <el-button style="height: 35px;" size="big" type="danger" plain width="250" @click="openAddModel()"> + 我要卖车</el-button>
        </div>
        <div class="input">
          <div class="" style="font-weight:lighter;">搜索</div>
          <el-input v-model="search" style="width: 30%;height: 35px;" size="small" placeholder="Title to search"/>
        </div>
      </div> 
      <!-- Article Table -->
      <div class="page-body">
        <div class="title-block" style="font-size: large;">我的寄售车辆</div>
        <el-table :data="filterTableData" style="width: 100%">
          <el-table-column label="车辆品牌" prop="carTitle" width="100"/>
          <el-table-column label="车辆封面" prop="carCover" width="150">
            <template #default="scope">  
              <el-avatar shape="square" :size="100" fit = "cover" :src="scope.row.carCover" />
            </template>
          </el-table-column>
          <el-table-column label="车辆介绍" prop="carAbstract" width="100"/>
          <el-table-column label="超文本内容" prop="createTime" width="100">
            <template #default="scope">
              <!-- 编辑MarkDowm展示页 -->
              <el-button size="small" @click="toEditPage(scope.$index, scope.row)">查看</el-button>  
            </template>
          </el-table-column>
          <el-table-column label="售价" prop="sellingPrice" width="100"/>
          <el-table-column label="销售状态" prop="isSell" width="100">
            <template #default="scope">  
              <!-- 使用三元运算符根据 is_sell 的值显示不同的文本 -->  
              {{ scope.row.isSell === 0 ? '在售' : scope.row.isSell === 1 ? '已售' : scope.row.isSell === 2 ? '审核中' : '未知状态' }} 
            </template>
          </el-table-column>
          <el-table-column label="上架时间" prop="createTime" width="100"/>
          <el-table-column align ="right"> 
            <template #default="scope">
              <!-- scope 它是一个对象，包含了当前行的数据和索引等信息 -->
              <!-- 查看car_info页 -->
              <el-button size="small" @click="getInfo(scope.row)">车辆参数信息</el-button>
              <!-- 编辑当前行 -->
              <el-button size="small" @click="openCarEdit(scope.$index,scope.row)">编辑</el-button>  
              <el-button
                size="small"
                type="danger"
                @click="handleDelete(scope.$index, scope.row)"
                >下架</el-button
              >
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
        <!-- 新增车辆弹框 -->
      <el-dialog v-model="isOpenAddModel" title="上架车辆">
        <el-form :model="car">
          <el-form-item label="车辆品牌" :label-width="formLabelWidth">
            <el-input v-model="car.carTitle" autocomplete="off" />
          </el-form-item>
          <el-form-item label="车辆封面照片" :label-width="formLabelWidth">
            <el-avatar shape="square" :size="100" fit = "cover" :src="car.carCover" />
            <el-upload
              class="avatar-uploader"
              :http-request="httpRequest"
              multiple
              :show-file-list="false"
              list-type="picture-card"
              ><el-icon><Plus /></el-icon>
            </el-upload>
          </el-form-item>
          <el-form-item label="车辆简述" :label-width="formLabelWidth">
            <el-input v-model="car.carAbstract" type="textarea" />
          </el-form-item>
          <el-form-item label="销售价" :label-width="formLabelWidth">
            <el-input v-model="car.sellingPrice" autocomplete="off" />
          </el-form-item>
        </el-form>
        <template #footer>
          <span class="dialog-footer">
            <el-button @click="isOpenAddModel = false">Cancel</el-button>
            <el-button type="primary" @click="addModel()">  
              Confirm
            </el-button>
          </span>
        </template>
      </el-dialog>
       
      <!-- 编辑CarInfo -->
      <el-dialog v-model="carInfo_isOpen" title="编辑车辆信息" class="editCarInfo" width="1000px">
          <div class="carInfoTable">
            <el-form-item label="发动机" :label-width="formLabelWidth">
              <el-input v-model="carInfo.engine" autocomplete="off" />
            </el-form-item>
            <el-form-item label="功率" :label-width="formLabelWidth">
              <el-input v-model="carInfo.power" autocomplete="off" />
            </el-form-item>
            <el-form-item label="扭矩" :label-width="formLabelWidth">
              <el-input v-model="carInfo.torque" autocomplete="off" />
            </el-form-item>
            <el-form-item label="百公里加速" :label-width="formLabelWidth">
              <el-input v-model="carInfo.accelerated" autocomplete="off" />
            </el-form-item>
            <el-form-item label="能源类型" :label-width="formLabelWidth">
              <el-input v-model="carInfo.energy" autocomplete="off" />
            </el-form-item>
            <el-form-item label="变速箱" :label-width="formLabelWidth">
              <el-input v-model="carInfo.gearbox" autocomplete="off" />
            </el-form-item>
            <el-form-item label="百公里油耗" :label-width="formLabelWidth">
              <el-input v-model="carInfo.fuel" autocomplete="off" />
            </el-form-item>
            <el-form-item label="驱动方式" :label-width="formLabelWidth">
              <el-input v-model="carInfo.driveMode" autocomplete="off" />
            </el-form-item>
            <el-form-item label="前悬架形式" :label-width="formLabelWidth">
              <el-input v-model="carInfo.frontSuspension" autocomplete="off" />
            </el-form-item>
            <el-form-item label="后悬架形式" :label-width="formLabelWidth">
              <el-input v-model="carInfo.rearSuspension" autocomplete="off" />
            </el-form-item>
            <el-form-item label="空调控制方式" :label-width="formLabelWidth">
              <el-input v-model="carInfo.airConditioning" autocomplete="off" />
            </el-form-item>
            <el-form-item label="座椅材质" :label-width="formLabelWidth">
              <el-input v-model="carInfo.seatMaterial" autocomplete="off" />
            </el-form-item>
            <el-form-item label="排量" :label-width="formLabelWidth">
              <el-input v-model="carInfo.displacement" autocomplete="off" />
            </el-form-item>
            <el-form-item label="整备质量" :label-width="formLabelWidth">
              <el-input v-model="carInfo.quality" autocomplete="off" />
            </el-form-item>
            <el-form-item label="油箱容积" :label-width="formLabelWidth">
              <el-input v-model="carInfo.oilTankCapacity" autocomplete="off" />
            </el-form-item>
            <el-form-item label="最高时速" :label-width="formLabelWidth">
              <el-input v-model="carInfo.maxSpeed" autocomplete="off" />
            </el-form-item>
            <el-form-item label="行驶公里数" :label-width="formLabelWidth">
              <el-input v-model="carInfo.mileage" autocomplete="off" />
            </el-form-item>
            <el-form-item label="车身颜色" :label-width="formLabelWidth">
              <el-input v-model="carInfo.colors" autocomplete="off" />
            </el-form-item>
            <el-form-item label="首次上牌时间" :label-width="formLabelWidth">
                <el-date-picker
                  v-model="carInfo.registrationDate"
                  type="date"
                />
            </el-form-item>
            <el-form-item label="首次上牌地点" :label-width="formLabelWidth">
              <el-input v-model="carInfo.registrationPlace" autocomplete="off" />
            </el-form-item>
            <el-form-item label="过户次数" :label-width="formLabelWidth">
              <el-input v-model="carInfo.transferTimes" autocomplete="off" />
            </el-form-item>
            <el-form-item label="注册时间" :label-width="formLabelWidth">
                <el-date-picker
                  v-model="carInfo.updateTime"
                  type="date"
                />
            </el-form-item>
            <el-form-item label="保险类型" :label-width="formLabelWidth">
              <el-input v-model="carInfo.insurance" autocomplete="off" />
            </el-form-item>
            <el-form-item label="保险到期时间" :label-width="formLabelWidth">
                <el-date-picker
                  v-model="carInfo.insurancePeriod"
                  type="date"
                />
            </el-form-item>
          </div>
        <template #footer>
          <span class="dialog-footer">
            <el-button @click="carInfo_isOpen = false">Cancel</el-button>
            <el-button type="primary" @click="editCarInfo()">  
              Confirm
            </el-button>
          </span>
        </template>
      </el-dialog>

            <!-- 查看个人信息userInfo -->
        <el-dialog v-model="userInfoPage" title="查看个人信息" class="editCarInfo">
          <el-form-item label="用户姓名" :label-width="formLabelWidth">
            <el-input v-model="userInfo.nickname" autocomplete="off" />
          </el-form-item>
          <el-form-item label="用户头像" :label-width="formLabelWidth">
            <el-input v-model="userInfo.avatar" autocomplete="off" />
          </el-form-item>
          <el-form-item label="用户简介" :label-width="formLabelWidth">
            <el-input v-model="userInfo.intro" autocomplete="off" />
          </el-form-item>
          <el-form-item label="邮箱号" :label-width="formLabelWidth">
            <el-input v-model="userInfo.email" autocomplete="off" />
          </el-form-item>
          <el-form-item label="手机号" :label-width="formLabelWidth">
            <el-input v-model="userInfo.phone" autocomplete="off" />
          </el-form-item>
          <el-form-item label="是否禁用" :label-width="formLabelWidth">
            <el-tooltip :content="'状态：' + userInfo.isDisable" placement="top">
              <el-switch 
                v-model="userInfo.isDisable" 
                disabled 
                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"
                :active-value="0"  
                :inactive-value="1" 
              />
            </el-tooltip>
          </el-form-item>
        <template #footer>
          <span class="dialog-footer">
            <el-button @click="userInfoPage = false">Cancel</el-button>
          </span>
        </template>
      </el-dialog>
    
      <!-- 编辑上架内容 -->
      <el-dialog v-model="car_isOpen" title="编辑上架内容" class="editCarInfo">
        <el-form-item label="标题" :label-width="formLabelWidth">
          <el-input v-model="carRow.carTitle" autocomplete="off" />
        </el-form-item>
        <el-form-item label="封面车辆照片" :label-width="formLabelWidth">
          <el-avatar shape="square" :size="100" fit = "cover" :src="carRow.carCover" />
          <el-upload
            class="avatar-uploader"
            :http-request="httpRequest"
            multiple
            :show-file-list="false"
            list-type="picture-card"
            ><el-icon><Plus /></el-icon>
          </el-upload>
        </el-form-item>
        <el-form-item label="简介" :label-width="formLabelWidth">
          <el-input v-model="carRow.carAbstract" autocomplete="off" />
        </el-form-item>
        <el-form-item label="销售价" :label-width="formLabelWidth">
          <el-input v-model="carRow.sellingPrice" autocomplete="off" />
        </el-form-item>
        <template #footer>
          <span class="dialog-footer">
            <el-button @click="car_isOpen = false">取消</el-button>
            <el-button type="primary" @click="handleEdit()">  
              提交修改
            </el-button>
          </span>
        </template>
      </el-dialog>
    </div>
    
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
    
    <!-- 车辆下架错误提示 -->
    <el-dialog v-model="openFalseDeleteError" title="错误" width="500" center>
      <span>
        无法将已售出或在售车辆下架，请联系管理员操作
      </span>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="openFalseDeleteError = false">关闭</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 车辆编辑错误提示 -->
    <el-dialog v-model="openFalseEditError" title="错误" width="500" center>
      <span>
        无法对已售出或在售车辆进行编辑，请联系管理员操作
      </span>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="openFalseEditError = false">关闭</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 车辆下架成功提示 -->
    <el-dialog v-model="openFalseDeleteSuccess" title="提示" width="500" center>
      <span>
        已成功将车辆下架
      </span>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="openFalseDeleteSuccess = false">关闭</el-button>
        </div>
      </template>
    </el-dialog>
    
    </template>
    
    <script lang="ts" setup>
    // API接口
    import { getConsignmentCarListByNull,addConsignmentCarByUser } from '@/apis/client/Client';

    import { getCarByUserId,getCarByMerchantId,GetConsignmentCarList,AddConsignmentCar,deleteCar } from '@/apis/car/car';
    import { GetUserInfo } from '@/apis/user/userInfo';
    
    import { useRouter } from "vue-router"
    import { ref, computed, reactive} from "vue"
    import type { Article } from '@/pojo/article'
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
            data.carTitle.toLowerCase().includes(search.value.toLowerCase())
        )
      )
    }
    
    const a = () => {
        getConsignmentCarListByNull().then(res=>{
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
      carCover: '',
      carTitle: '',
      carAbstract: '',
      price: 0,
      sellingPrice: 0,
      userId: '' 
    })
    // 打开模块
    let isOpenAddModel = ref(false)
    const openAddModel = () => {
      isOpenAddModel.value = true
    }
    // 新增
    const addModel = () => {
      if(localStorage.getItem('status')=='user') {
        const uid:any = localStorage.getItem("userId")
        car.value.userId = uid

        addConsignmentCarByUser(car.value).then(res=>{
          console.log(res)
          currentPageData.value.push(res.data) 
        })
        isOpenAddModel.value = false
      }
    }  
    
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
    //   console.log(row)
    // router.push({ name: 'articleShow', params: { id:row.id } });  
    //   if(localStorage.getItem('status')=='admin') {
        // 使用router.push将数据推送到
        console.log(row)
        router.push({
          path:'/edit',
          query: row  //query只接受对象
        })
    //   } else { console.log('权限不足，请联系管理员') }
    }
    
    // 获取Info
    import { getInfoById } from '@/apis/car/carInfo';
    import type { CarInfo } from '@/apis/car/carInfo';
    const carInfo_isOpen = ref(false)
    
    
    // 响应式对象会造成输入卡顿
    let carInfo = ref<CarInfo>({  
      id: 0,
      infoId: 0,
      engine: "",
      power: "",
      torque: "",
      accelerated: "",
      energy: "",
      gearbox: "",
      fuel: "",
      driveMode: "",
      maxSpeed: "",
      oilTankCapacity: "",
      seatMaterial: "",
      quality: "",
      frontSuspension: "",
      rearSuspension: "",
      airConditioning: "",
      displacement: "",
      colors: "",
      transferTimes: "",
      mileage: "",
      registrationPlace: "",
      registrationDate: "",
      insurance: "",
      insurancePeriod: "",
      createTime: "",
      updateTime: "",
    }); 
    let isSell = ref()
    const getInfo  = async (row:any) => {
      try {  
        isSell.value = row.isSell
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
    // 更新carInfo
    import { updateInfoById } from '@/apis/car/carInfo';
    const editCarInfo = () => {
      if(isSell.value == 2) {
        updateInfoById(carInfo.value).then(res=>{
          console.log(res)
        })
        carInfo_isOpen.value = false
      } else {
        openFalseEditError.value = true
        console.log("当前在售或已售数据无法进行编辑")
      }
    }
    // 打开编辑当前行页面
    let car_isOpen = ref(false)
    let carRow = ref()
    const openCarEdit = (index: number,row: any) => {
      carRow.value = row
      console.log(carRow.value.isSell)
      // console.log(carRow.value)
      car_isOpen.value = true
    }
    let openFalseEditError = ref(false)
    const handleEdit = () => {
      // 只能编辑待审核的
      if(carRow.value.isSell == 2) {
        updateCar(carRow.value).then(res=>{
          console.log(res.data)
        })
        car_isOpen.value = false
        console.log("修改成功")
      } else {
        openFalseEditError.value = true
        console.log("当前在售或已售数据无法进行编辑")
      }

    }
    // 删除记录
    let openFalseDeleteError = ref(false)
    let openFalseDeleteSuccess = ref(false)
    const handleDelete = (index: number,row: any) => {
      if(row.isSell == 1 || row.isSell == 0) {
        openFalseDeleteError.value = true
        console.log("Delete Error")
      } else {
        openFalseDeleteSuccess.value = true
        deleteCar(row.id).then(res=>{
          currentPageData.value.splice(index, 1);
        })
        // currentPageData.value.splice(index, 1);
      }
    }

    interface UserInfo {
      id: number,
      email: string,
      phone: string,
      nickname: string,
      avatar: string,
      intro: string,
      isSubscribe: boolean,
      isDisable: boolean,
      create_time: string,
    }
    let userInfoPage = ref(false)
    let userInfo = ref()
    const openUserInfoPage =  (row: any) => {
      GetUserInfo(row.id).then(res=>{
        userInfo.value = res.data
        console.log(userInfo.value)
        userInfoPage.value = true 
      })
    } 
    import { changeAvatra } from '@/apis/user/user';
    const httpRequest = async (file:any) => {
      const formData = new FormData();
      formData.append('file', file.file);
      // api返回图片链接
      changeAvatra(formData).then(res=>{
        car.value.carCover = res.data.url
        console.log(car.value.carCover)  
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
    .carInfoTable {  
      display: grid;  
      grid-template-columns: repeat(3, 1fr); 
      grid-gap: 10px;
    }  
    </style>
    
    