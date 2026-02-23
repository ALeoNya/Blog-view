<!-- 车辆-整备列表 -->
<template>
    <div class="all">
      <div class="page-header">
        <div class="title">
          <div class="title-block" style="font-size: large;"><span class="aaa">售后单管理</span></div>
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
        <div class="title-block" style="font-size: large;">售后单列表</div>
        <el-table :data="filterTableData" style="width: 100%"> 
          <el-table-column label="客户描述故障" prop="asIssue" width="200"/>
          <el-table-column label="故障分析" prop="asAnalyse" width="200"/>
          <el-table-column label="问题解决情况反馈" prop="asFeedback" width="200"/>
          <el-table-column label="车辆信息" prop="createTime" width="200">
            <template #default="scope">
              <el-button size="small" @click="openCarInfoPage(scope.$index, scope.row)">查看车辆信息</el-button>  
            </template>
          </el-table-column>
          <el-table-column label="编辑售后信息" prop="" width="250">
            <template #default="scope">
              <el-button size="small" @click="openEditAftersale(scope.$index, scope.row)">编辑售后信息</el-button>  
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

      <!-- 打开编辑售后单页面 -->
      <el-dialog v-model="isOpenEditAftersale" title="编辑选中售后单" width="1000" center>
        <el-form-item label="故障描述" :label-width="formLabelWidth">
          <el-input v-model="afterSale.asIssue" autocomplete="off" />
        </el-form-item>
        <el-form-item label="故障分析" :label-width="formLabelWidth">
          <el-input v-model="afterSale.asAnalyse" autocomplete="off" />
        </el-form-item>
        <el-form-item label="故障反馈" :label-width="formLabelWidth">
          <el-input v-model="afterSale.asFeedback" autocomplete="off" />
        </el-form-item>
        <el-form-item label="状态" :label-width="formLabelWidth">
          <el-input v-model="afterSale.asStatus" autocomplete="off" />
        </el-form-item>
        <template #footer>
          <span class="dialog-footer">
            <el-button @click="isOpenEditAftersale = false">取消</el-button>
            <el-button type="primary" @click="SaveAftersale()">  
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
    
    </template>
    
    <script lang="ts" setup>
    import { getInfoById } from '@/apis/car/carInfo';
    import { getAllAftersaleList,updAftersale } from '@/apis/car/car';
    import { useRouter } from "vue-router"
    import { ref, computed, reactive} from "vue"
    import type { Article } from '@/pojo/article'
    const formLabelWidth = '140px'
    let afterSale = ref()
    let index1 = ref()
    let isOpenEditAftersale = ref(false)
    const openEditAftersale = (index:any,row:any) => {
      afterSale.value = row
      index1.value = index
      isOpenEditAftersale.value = true
    }
    const SaveAftersale = () => {
      updAftersale(afterSale.value).then(res=>{
        console.log(res.data)
      })
      isOpenEditAftersale.value = false
    }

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
      getAllAftersaleList().then(res=>{
        tableData.value = Object.values(res.data)
        console.log(tableData.value)
        paginationProps.total = tableData.value.length
        handlePagination(1);
      })
    }
    a()
    
    const router = useRouter()
    
    

    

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