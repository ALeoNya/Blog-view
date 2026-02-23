<!-- 车辆-整备列表 -->
<template>
    <div class="all">
      <div class="page-header">
        <div class="title">
          <div class="title-block" style="font-size: large;"><span class="aaa">整备单管理</span></div>
        </div>
        <!-- <div class="button">
          <div style="font-weight:lighter;">功能</div>
          <el-button style="height: 35px;" size="big" type="danger" plain width="250" @click="openAddModel()"> + 添加车辆</el-button>
        </div> -->
        <div class="input">
          <div class="" style="font-weight:lighter;">搜索</div>
          <el-input v-model="search" style="width: 30%;height: 35px;" size="small" placeholder="Title to search"/>
        </div>
      </div> 
      <!-- Article Table -->
      <div class="page-body">
        <div class="title-block" style="font-size: large;">整备单列表</div>
        <div class="button">
          <div style="font-weight:lighter;">筛选</div>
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
          <el-table-column label="车辆标题" prop="carTitle" width="100"/>
          <el-table-column label="车辆简介" prop="carAbstract" width="150"/>
          <el-table-column label="车辆内容" prop="createTime" width="100">
            <template #default="scope">
              <el-button size="small" @click="toEditPage(scope.$index, scope.row)">查看</el-button>  
            </template>
          </el-table-column>
          <el-table-column label="购入成本" prop="price" width="100"/>
          <el-table-column label="成交价" prop="sellingPrice" width="100"/>
          <el-table-column label="销售状态" prop="isSell" width="100">
            <template #default="scope">  
              <!-- 使用三元运算符根据 is_sell 的值显示不同的文本 -->  
              {{ scope.row.isSell === 0 ? '在售' : scope.row.isSell === 1 ? '已售' : scope.row.isSell === 2 ? '审核中' : '未知状态' }} 
            </template>
          </el-table-column>
          <el-table-column label="创建时间" prop="createTime" width="100"/>
          <el-table-column align ="right"> 
            <template #default="scope">
              <el-button size="small" @click="openCarServiceList(scope.row)">车辆整备历史</el-button>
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
    <!-- 整备历史 -->
    <el-dialog v-model="isOpenCarServiceList" title="当前车辆整备单" class="editCarInfo">
      <el-table :data="newTable" style="width: 100%"> 
        <el-table-column label="故障描述" prop="asIssue" width="100"/>
        <el-table-column label="故障分析" prop="asAnalyse" width="150"/>
        <el-table-column label="故障反馈" prop="asFeedback" width="100"/>
        <el-table-column label="状态" prop="asStatus" width="100">
          <template #default="scope">  
            {{ scope.row.asStatus === 0 ? '待处理' : '已处理' }}  
          </template>
        </el-table-column>  
        <el-table-column label="创建时间" prop="createTime" width="100"/>
        <el-table-column align ="right">
          <template #default="scope">
            <el-button size="small" @click="OpServicePage(scope.row)" :disabled="scope.row.asStatus === 1" >编辑</el-button>
          </template>
        </el-table-column> 
      </el-table>
      </el-dialog>

      <!-- 打开编辑整备单页面 -->
      <el-dialog v-model="opServicePage" title="编辑选中整备单" width="1000" center>
        <el-form-item label="故障描述" :label-width="formLabelWidth">
          <el-input v-model="serviceRow.asIssue" autocomplete="off" />
        </el-form-item>
        <el-form-item label="故障分析" :label-width="formLabelWidth">
          <el-input v-model="serviceRow.asAnalyse" autocomplete="off" />
        </el-form-item>
        <el-form-item label="故障反馈" :label-width="formLabelWidth">
          <el-input v-model="serviceRow.asFeedback" autocomplete="off" />
        </el-form-item>
        <el-form-item label="故障描述" :label-width="formLabelWidth">
          <el-input v-model="serviceRow.asIssue" autocomplete="off" />
        </el-form-item>
        <el-form-item label="状态" :label-width="formLabelWidth">
          <el-input v-model="serviceRow.asStatus" autocomplete="off" />
        </el-form-item>
        <template #footer>
          <span class="dialog-footer">
            <el-button @click="opServicePage = false">取消</el-button>
            <el-button type="primary" @click="SaveService()">  
              保存
            </el-button>
          </span>
        </template>
      </el-dialog>
      

    <!-- 查询参数为空提示 -->
    <!-- <el-dialog v-model="centerDialogVisible" title="警告" width="500" center>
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
    </el-dialog> -->
    
    <!-- 车辆下架错误提示 -->
    <!-- <el-dialog v-model="openFalseDeleteError" title="错误" width="500" center>
      <span>
        无法将已售出车辆下架
      </span>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="openFalseDeleteError = false">关闭</el-button>
        </div>
      </template>
    </el-dialog> -->
    <!-- 车辆下架成功提示 -->
    <!-- <el-dialog v-model="openFalseDeleteSuccess" title="提示" width="500" center>
      <span>
        已成功将车辆下架
      </span>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="openFalseDeleteSuccess = false">关闭</el-button>
        </div>
      </template>
    </el-dialog> -->
    
    </template>
    
    <script lang="ts" setup>
    import { GetCarServiceList } from '@/apis/car/car';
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
      GetCarServiceList().then(res=>{
        tableData.value = Object.values(res.data)
        console.log(tableData.value)
        paginationProps.total = tableData.value.length
        handlePagination(1);
      })
    }
    a()
    
    const router = useRouter()
    
    import { selectTable,GetServiceList } from '@/apis/car/car'
    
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
      console.log(row)
      if(localStorage.getItem('status')=='admin') {
        // 使用router.push将数据推送到
        router.push({
          path:'/edit',
          query: row  //query只接受对象
        })
      } else { console.log('权限不足，请联系管理员') }
    }

    //GetServiceList
    let isOpenCarServiceList = ref(false)
    interface Service {
      id: number,
      asIssue: string,
      asAnalyse: string,
      asFeedback: string,
      asStatus: number,
      createTime: string,
    }
    let newTable = ref<Service[]>([]);  

    const openCarServiceList = (row:any) => {
      GetServiceList(row.id).then(res=>{
        console.log(res.data)
        newTable.value = res.data
        isOpenCarServiceList.value = true
      })
    }

    // 打开编辑整备单页面
    let opServicePage = ref(false)
    let serviceRow = ref()
    const OpServicePage = (row:any) => {
      // console.log(row)
      serviceRow.value = row
      opServicePage.value = true
    }
    // 未完成的保存表单修改
    const SaveService = () => {
      opServicePage.value = false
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
    </style>