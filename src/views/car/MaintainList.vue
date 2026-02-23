<template>
    <div class="all">
      <div class="page-header">
        <div class="title">
          <div class="title-block" style="font-size: large;"><span class="aaa">车辆搜索</span></div>
        </div>
        <div class="input">
          按车型筛选：
          <el-input v-model="search" style="width: 30%;height: 35px;" size="small" placeholder="Title to search"/><br>
        </div>
      </div> 
      <!-- Article Table -->
      <div class="page-body">
        <div class="title-block" style="font-size: large;">上架在售车辆列表</div>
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
          <el-table-column align ="center"> 
            <template #default="scope">
              <!-- scope 它是一个对象，包含了当前行的数据和索引等信息 -->
              <el-button size="small" @click="openDepositList(scope.row)">维修记录管理</el-button>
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
    <el-dialog v-model="isOpenMaintainList" title="车辆维修记录管理" width = "1000px">
        <el-button type="primary" @click="handleAdd">
            新增
        </el-button>
        <el-table :data="MaintainList">
        <el-table-column label="定损">
            <template #default="scope">
            <span v-show="scope.$index !== editIndex">{{ scope.row.gaLoss }}</span>
            <el-input
                v-show="scope.$index === editIndex"
                v-model="scope.row.gaLoss"
            ></el-input>
            </template>
        </el-table-column>
        <el-table-column label="维修项目">
            <template #default="scope">
            <span v-show="scope.$index !== editIndex">{{ scope.row.gaModule }}</span>
            <el-input
                v-show="scope.$index === editIndex"
                v-model="scope.row.gaModule"
            ></el-input>
            </template>
        </el-table-column>
        <el-table-column label="维修日期">
            <template #default="scope">
            <span v-show="scope.$index !== editIndex">{{ scope.row.gaTime }}</span>
            <el-input
                v-show="scope.$index === editIndex"
                v-model="scope.row.gaTime"
            ></el-input>
            </template>
        </el-table-column>
        <el-table-column label="Operate">
            <template #default="{ row }">
            <el-button link @click="handleEdit(row)">Edit</el-button>
            <el-button type="primary" link @click="handleSave(row)">Save</el-button>
            <el-button type="danger" link @click="handleDelete(row)">Delete</el-button>
            </template>
        </el-table-column>
        </el-table>
    </el-dialog>
    </template>
    
    <script lang="ts" setup>
    import { getDepositCarList,addMaintain,delMaintainById,getMaintainListById,udpMaintain} from '@/apis/car/maintain';
    import { useRouter } from "vue-router"
    import { ref, computed, reactive} from "vue"
    import type { Article } from '@/pojo/article'
    const formLabelWidth = '100px'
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
    const searchIsSell = ref("")
    // let filterTableData= ref()
    let filterTableData:any;
    // 分页方法
    const handlePagination = function (val:any) {
      // 根据当前页码和每页显示的数据条数，计算出当前页的数据范围
      let start = (val - 1) * paginationProps.pageSize
      let end = val * paginationProps.pageSize
      currentPageData.value = tableData.value.slice(start, end)
    
      filterTableData = computed(() =>
        currentPageData.value.filter(
          (data) => {
            if (!search.value && !searchIsSell.value) return true;  
            // console.log(searchIsSell.value)
                const titleMatches = !search.value || (data.carTitle !== null && data.carTitle !== undefined && data.carTitle.toLowerCase().includes(search.value.toLowerCase()));
                const IsSellMatches = !searchIsSell.value || (data.isSell !== undefined && data.isSell !== undefined &&String(data.isSell).toLowerCase().includes(searchIsSell.value.toLowerCase()));
                return titleMatches && IsSellMatches;}
        )
      )
      console.log(filterTableData)
    }
    
    const a = () => {
      getDepositCarList().then(res=>{
        tableData.value = Object.values(res.data)
        console.log(tableData.value)
        paginationProps.total = tableData.value.length
        handlePagination(1);
      })
    }
    a()
    
    const router = useRouter()
    let car = ref({
      carTitle: '',
      carCover: '',
      carAbstract: '',
      price: 0,
      sellingPrice: 0,
      userId: '' 
    })



    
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
    
    // 打开出险记录表格
    let isOpenMaintainList = ref(false)
    let MaintainList = ref()
    let carId = ref()
    const openDepositList = (row:any) => {
        carId.value = row.id
        isOpenMaintainList.value = true
        getMaintainListById(row.id).then(res=>{
          MaintainList.value = res.data
        })
    }

    const editIndex = ref(-1)
    // 编辑
    const handleEdit = (row:any) => {
        editIndex.value = MaintainList.value.indexOf(row)
    }
    // 保存
    let id = ref()
    const handleSave = (row:any) => {
        editIndex.value = -1
        udpMaintain(row,row.id).then(res=>{
            console.log(res.data)
        })
    }
    // 删除
    const handleDelete = (row:any) => {
      MaintainList.value.splice(tableData.value.indexOf(row), 1)      
      delMaintainById(row.id).then(res=>{
        console.log(res.data)
      })
    }
    // 增加
    const handleAdd = () => {
      MaintainList.value.unshift({
        gaLoss: '',
        gaModule: '',
        gaTime: ''
      });
      addMaintain(carId.value).then(res=>{
          console.log(res.data)
      })
      // 关闭弹窗
      isOpenMaintainList.value = false
    }
    
    import { changeAvatra } from '@/apis/user/user';
        const httpRequest = async (file:any) => {
          const formData = new FormData();
          formData.append('file', file.file);
          // api返回图片链接
          changeAvatra(formData).then(res=>{
            // carInfo.value.licensePic = res.data.url
            car.value.carCover = res.data.url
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
    
    .carInfoTable {  
      display: grid;  
      grid-template-columns: repeat(3, 1fr); /* 2 列，每列等宽 */  
      grid-gap: 10px; /* 列和行之间的间距 */  
      /* background-color: rgba(247, 248, 252);
      box-shadow:
        10px 10px 5px 0px rgba(181, 183, 181, 0.36); */
    }  
    </style>
    
    