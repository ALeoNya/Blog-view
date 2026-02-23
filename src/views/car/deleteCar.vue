<!-- 下架车辆页面 -->
<template>
    <div class="all">
      <div class="page-header">
        <div class="title">
          <div class="title-block" style="font-size: large;"><span class="aaa">下架车辆管理</span></div>
        </div>
        <div class="input">
          <div class="" style="font-weight:lighter;">搜索</div>
          <el-input v-model="search" style="width: 30%;height: 35px;" size="small" placeholder="Type to search"/>
        </div>
      </div>
      <!-- Tag List -->
      <div class="page-body">
        <div class="title-block" style="font-size: large;">下架车辆列表</div>
        <el-table :data="filterTableData" style="width: 100%">
          <el-table-column label="车辆品牌" prop="carTitle" width="100"/>
          <el-table-column label="车辆封面" prop="carCover" width="150">
            <template #default="scope">  
              <el-avatar shape="square" :size="100" fit = "cover" :src="scope.row.carCover" />
            </template>
          </el-table-column>
          <el-table-column label="车辆简介" prop="carAbstract" width="150"/>
          <el-table-column label="超文本内容" prop="carContent" width="100">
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
          <el-table-column label="首次上架时间" prop="createTime" width="150"/>
          <el-table-column align = "right">
            <template #default="scope">
              <!-- 上架 -->
              <el-button size="small" @click="openToOnSale(scope.$index, scope.row)">上架</el-button>  
              <!-- 彻底删除 -->
              <el-button
                size="small"
                type="danger"
                @click="handleDelete(scope.$index, scope.row)"  
                >删除记录</el-button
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
    </div>

    <!-- 权限不足提示 -->
    <el-dialog v-model="hasAuthority" title="警告" width="400" center>
        <span>
            你的用户权限不足，请联系后台管理员
        </span>
        <template #footer>
            <div class="dialog-footer">
                <el-button @click="hasAuthority = false">ok</el-button>
            </div>
        </template>
    </el-dialog>
    <!-- 成功上架提示 -->
    <el-dialog v-model="toOnSale" title="提示" width="400" center>
        <span>
            已将车辆重新上架
        </span>
        <template #footer>
            <div class="dialog-footer">
                <el-button @click="toOnSale = false">确认</el-button>
            </div>
        </template>
    </el-dialog>
    <!-- 是否删除提示 -->
    <el-dialog v-model="isDelete" title="警告" width="400" center>
      <span>
          是否将该条记录彻底删除
      </span>
      <template #footer>
          <div class="dialog-footer">
              <el-button @click="isDelete = false">取消</el-button>
              <el-button type="primary" @click="trueDelete()">确认</el-button>
          </div>
      </template>
  </el-dialog>
</template>
    
<script lang="ts" setup>
    import { useRouter } from "vue-router"
    import { ref, computed ,} from "vue"
    import type { Article } from '@/pojo/article'
    import { getDeleteCarByMerchantId,changeToOnSale,deleteCar } from '@/apis/car/car';

    let hasAuthority = ref(false)
    let isDelete = ref(false)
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
        getDeleteCarByMerchantId().then(res=>{
            tableData.value = Object.values(res.data)
            console.log(tableData.value)
            paginationProps.total = tableData.value.length
            handlePagination(1);
        })
    }
    a()
    
    const router = useRouter()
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
    //重新上架
    let toOnSale = ref(false)
    const openToOnSale = (index: number, row: any) => {
      if(localStorage.getItem('status')=='admin') {
        toOnSale.value = true
        changeToOnSale(row.id).then(res=>{
          currentPageData.value.splice(index, 1);
        })
      } else { 
        hasAuthority.value = true
      }
    }
    // 真删除
    let carId = ref()
    let index1 = ref()
    const handleDelete = (index: number, row: any) => {
      if(localStorage.getItem('status')=='admin') {
        carId.value = row.id
        index1.value = index
        isDelete.value = true
        
      } else { 
        hasAuthority.value = true
      }
    }
    const trueDelete = () => {
      deleteCar(carId.value).then(res=>{
        currentPageData.value.splice(index1.value, 1);
      })
      isDelete.value = false
    }
    </script>
    <style scoped>
    @import '/src/assets/css/list.css';
  
    .example-pagination-block + .example-pagination-block {
      margin-top: 10px;
    }
    .example-pagination-block .example-demonstration {
      margin-bottom: 16px;
    }
    .pagination {
      display: flex;
      justify-content: center;
      /* align-items: center; */
      margin-top: 20px;
    }
    </style>
    
    