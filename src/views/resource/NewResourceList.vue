资源列表
<template>
<div class="all">
  <div class="page-header">
    <div class="title">
      <div class="title-block" style="font-size: large;"><span class="aaa">资源管理</span></div>
    </div>
    <div class="button">
      <div style="font-weight:lighter;">功能</div>
      <el-button style="height: 35px;" size="big" type="danger" plain width="250" @click="openAddDialog()"> + 添加资源</el-button>
    </div>
    <div class="input">
      <div class="" style="font-weight:lighter;">搜索</div>
      <el-input v-model="search" style="width: 30%;height: 35px;" size="small" placeholder="Type to search"/>
    </div>
  </div>

  <div class="page-body">
    <div class="title-block" style="font-size: large;">资源列表</div>
    <el-table :data="filterTableData" style="width: 100%">
      <el-table-column label="资源ID" prop="id" width="100" align = "center"/>
      <el-table-column label="资源名称" prop="resourceName" width="200" align = "center"/>
      <el-table-column label="资源地址" prop="url" width="200" align = "center" />
      <el-table-column label="请求方法" prop="requestMethod" width="200" align = "center" />
      <el-table-column label="创建时间" prop="createTime" width="200" align = "center" />
      <el-table-column label="操作" >
        <template #default="scope">
          <el-button size="small" @click="openUdpDialog(scope.$index, scope.row)">编辑</el-button>
          <el-button size="small" type="danger" @click="openDelDoalog(scope.$index, scope.row)">删除</el-button>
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

  <!-- 新增资源弹框 -->
  <el-dialog v-model="isOpenAddDialog" title="新增接口信息">
    <!-- <el-form :model="resource"> -->
      <el-form-item label="接口id" :label-width="formLabelWidth">
        <el-input v-model="addData.id" autocomplete="off" />
      </el-form-item>
      <el-form-item label="接口名称" :label-width="formLabelWidth">
        <el-input v-model="addData.resourceName" autocomplete="off" />
      </el-form-item>
      <el-form-item label="接口URL" :label-width="formLabelWidth">
        <el-input v-model="addData.url" autocomplete="off" />
      </el-form-item>
      <el-form-item label="请求方式" :label-width="formLabelWidth">
        <el-select
          v-model="addData.requestMethod"
          class="m-2"
          placeholder="Select"
          style="width: 240px"
        >
          <el-option
            v-for="item in options"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
    <!-- </el-form> -->
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="isOpenAddDialog = false">Cancel</el-button>
        <el-button type="primary" @click="addResource()">  
          Confirm
        </el-button>
      </span>
    </template>
  </el-dialog>

  <!-- 更新资源弹框 -->
  <el-dialog v-model="isOpenUdpDialog" title="更改接口信息">
    <el-form :model="resource">
      <el-form-item label="接口名称" :label-width="formLabelWidth">
        <el-input v-model="resource.resourceName" autocomplete="off" />
      </el-form-item>
      <el-form-item label="接口URL" :label-width="formLabelWidth">
        <el-input v-model="resource.url" autocomplete="off" />
      </el-form-item>
      <el-form-item label="请求方式" :label-width="formLabelWidth">
        <el-select
          v-model="resource.requestMethod"
          class="m-2"
          placeholder="Select"
          style="width: 240px"
        >
          <el-option
            v-for="item in options"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
    </el-form>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="isOpenUdpDialog = false">Cancel</el-button>
        <el-button type="primary" @click="udpResource()">
          Confirm
        </el-button>
      </span>
    </template>
  </el-dialog>

  <!-- 删除提示 -->
  <el-dialog v-model="isOpenDelDialog" title="错误" width="500" center>
    <span>
      该操作无法恢复被删除的记录,请谨慎操作。
    </span>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="isOpenDelDialog = false">取消</el-button>
        <el-button @click="deleteReesouce()">继续</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script lang="ts" setup>
import { allResource,delResourceById,addResourceById,udpResourceById } from '@/apis/resource';
import { computed, ref } from 'vue';
const formLabelWidth = '120px'
let id = ref()
let index1 = ref() 
let resource = ref()

// update
let isOpenUdpDialog = ref(false)
const openUdpDialog = (index:any,row:any) => {
  resource.value = row
  id.value = index
  isOpenUdpDialog.value = true
}
const udpResource = () => {
  udpResourceById(resource.value).then(res=>{
    console.log(res.data)
    currentPageData.value[id.value] = res.data
  })
  isOpenUdpDialog.value = false
}
// add
let addData = ref({
  id: null,
  resourceName: null,
  url: null,
  requestMethod: null,
})
const options = [
  {
    value: 'POST',
    label: 'POST',
  },
  {
    value: 'GET',
    label: 'GET',
  },
  {
    value: 'DELETE',
    label: 'DELETE',
  },
  {
    value: 'UPDATA',
    label: 'UPDATA',
  },
]
let isOpenAddDialog = ref(false)
const openAddDialog = () => { 
  isOpenAddDialog.value = true
}
const addResource = () =>{
  addResourceById(addData.value).then(res=>{
    console.log(res.data)
    currentPageData.value.push(res.data);
  })
  isOpenAddDialog.value = false
} 

// 删除
let isOpenDelDialog = ref(false)
// const openDelDoalog = (index:any,row:any) =>{
//   id.value = row.id
//   console.log(id.value)
//   index.value = index
//   isOpenDelDialog.value = true
// }
const openDelDoalog = (index:any,row:any) => {
  id.value = row.id
  index1.value = index
  isOpenDelDialog.value = true
}
const deleteReesouce = () =>{
  console.log(id.value)
  delResourceById(id.value).then(res=>{
    currentPageData.value.splice(index1.value, 1);
    console.log(res.data)
  })
  isOpenDelDialog.value = false
} 

export interface Resource {
  id: number,
  resourceName: string,
  url: string,
  requestMethod: string,
  createTime: number,
  updateTime: number
}
let paginationProps = {
  pageSize: 10,
  currentPage: 1,
  total: 0,
};
// 定义一个分页组件的事件处理函数
let tableData = ref([] as Resource[])
let currentPageData = ref([] as Resource[])
const search = ref('')
let filterTableData= ref()
const handlePagination = function (val:any) {
  let start = (val - 1) * paginationProps.pageSize
  let end = val * paginationProps.pageSize
  currentPageData.value = tableData.value.slice(start, end)

  filterTableData = computed(() =>
    currentPageData.value.filter(
      (data) => {
        if (!search.value) return true;  
            const titleMatches = !search.value || (data.resourceName !== null && data.resourceName !== undefined && data.resourceName.toLowerCase().includes(search.value.toLowerCase()));
            return titleMatches;}
    )
  )
}
// 
const a = () => {
    allResource().then(res=>{
    tableData.value = Object.values(res.data.data)
    console.log(tableData.value)
    paginationProps.total = tableData.value.length
    handlePagination(1);
  })
}
a()


</script>

<style scoped>
  .example-pagination-block + .example-pagination-block {
    margin-top: 10px;
  }
  .example-pagination-block .example-demonstration {
    margin-bottom: 16px;
  }
  .pagination {
    display: flex;
    justify-content: center;
    margin-top: 20px;
  }

  .all {
    /* height: 100%;
    width: 100%; */
    /* background-color: whitesmoke; */
  }

  .page-header {
    background-color: white;
    box-shadow:
      1.5px 1px 0.5px rgba(0, 0, 0, 0.035),
      4.1px 2.6px 1.4px rgba(0, 0, 0, 0.05),
      9.9px 6.3px 3.3px rgba(0, 0, 0, 0.065),
      33px 21px 11px rgba(0, 0, 0, 0.1)
    ;
    margin-bottom: 30px;
    padding: 10px;
  }

  .title {
    margin:0px;
  }
  .title-block{
    width: 15%;
    border-left: 6px solid #8A7AE8;
    background: rgb(237, 242, 247);
    padding: 14px;
    font-size: 16px;
    letter-spacing: 1px;
  }
  
  .button {
    /* display: inline; */
    margin:10px;
  }
  
  .input {
    /* display: inline; */
    margin: 10px;
    margin-bottom: 10px;
  }
  
  .page-body {
    height: auto;
    background-color: white;
    padding: 10px;
    margin-top: 20px;
    box-shadow:
      6.7px 6.7px 11px rgba(0, 0, 0, 0.061),
      22.3px 22.3px 36.9px rgba(0, 0, 0, 0.089),
      100px 100px 165px rgba(0, 0, 0, 0.15);
  }
</style>