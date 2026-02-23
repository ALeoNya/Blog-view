<!-- 给角色添加权限 -->
<!-- 给用户定义角色 -->
<template>
    <div class="all">
      <div class="page-header">
          <div class="title">
          <div class="title-block" style="font-size: large;">角色管理</div>
          </div>
          <div class="button">
          <div style="font-weight:lighter;">功能</div>
          <!-- <el-button style="height: 35px;" size="big" type="danger" plain width="250" @click="openAddModel()"> + 添加模块</el-button> -->
          </div>
          <div class="input">
          <div class="" style="font-weight:lighter;">搜索</div>
          <el-input v-model="search" style="width: 30%;height: 35px;" size="small" placeholder="RoleName to search"/>
          </div>
      </div>
      <div class="page-body">
          <div class="title-block" style="font-size: large;">角色列表</div>
          <el-table :data="filterTableData" style="width: 100%" border="true">
              <el-table-column label="Create time" prop="createTime" width="300" align="center"/>
              <el-table-column label="Role Name" prop="roleName" width="300" align="center"/>
              <el-table-column label="Role Resource" align="center">
              <template #default="scope">
                <div style="text-align: center">
                  <el-button size="small" @click="openResourcePage(scope.$index, scope.row)">添加角色权限</el-button>
                  <el-button size="small"  type="danger" @click="openRoleResourcePage(scope.$index, scope.row)" >删除角色权限</el-button>  
                </div>
              </template>
              </el-table-column>
          </el-table>
      </div>
    </div>
  
    <!-- 编辑 -->
    <el-dialog v-model="isOpenResourcePage" title="添加角色权限">
      <el-table :data="noResource" style="width: 100%" border="true">
        <el-table-column label="Create time" prop="createTime" width="200" align="center"/>
        <el-table-column label="Role Name" prop="resourceName" width="200" align="center"/>
        <el-table-column label="Role Resource" align="center">
        <template #default="scope">
          <div style="text-align: center">
            <el-button size="small" type="danger" @click="newRoleResource(scope.$index, scope.row)">添加权限</el-button>
          </div>
        </template>
        </el-table-column>
      </el-table>
      <div class="dialog-footer">
        <el-button size="small" @click="isOpenResourcePage = false">取消</el-button>
      </div>
    </el-dialog>

    <!-- 查看 -->
    <el-dialog v-model="isOpenRoleResourcePage" title="删除角色权限">
      <el-table :data="hasResource" style="width: 100%" border="true">
        <el-table-column label="Create time" prop="createTime" width="200" align="center"/>
        <el-table-column label="Role Name" prop="resourceName" width="200" align="center"/>
        <el-table-column label="Role Resource" align="center">
        <template #default="scope">
          <div style="text-align: center">
            <el-button size="small" type="danger" @click="killRoleResource(scope.$index, scope.row)">删除权限</el-button>
          </div>
        </template>
        </el-table-column>
      </el-table>
      <div class="dialog-footer">
        <el-button size="small" @click="isOpenRoleResourcePage = false">取消</el-button>
      </div>
    </el-dialog>

  </template>
  
  <script lang="ts" setup>
  // 引用
  import { ref, reactive, computed} from 'vue'
  // import type { Role } from '@/apis/role';
  import { getAllRole,  } from '@/apis/role';
  import { ElTree } from 'element-plus'
  import { allResourceByTree,getResourceByRoleId,getNoResourceByRoleId,addRoleResource,delRoleResource } from '@/apis/resource'
  import { selResourceByRole } from '@/apis/roleResource'

  const search = ref('')
  const formLabelWidth = '100px'



  // 数据传输接口
  interface Role {
    id: number,
    roleName: string,
    isDisable: string,
    createTime: number,
    updateTime: number
  }
  interface Resource {
    id: number,
    resourceName: string,
    url: string,
    requestMethod: string,
    isAnonymous: number,
    parentId: number,
    createTime: number,
    updateTime: number
  }
  // 查看（查询该角色已有权限，进行删除）
  let roleId = ref()
  let isOpenRoleResourcePage = ref(false)
  let hasResource = ref()
  const openRoleResourcePage = (indx:number,row:any) => {
    roleId.value = row.id
    getResourceByRoleId(row.id).then(res=>{
      hasResource.value = res.data
    })
    isOpenRoleResourcePage.value = true
  }
  const killRoleResource = (indx:number,row:any) => {
    delRoleResource(roleId.value,row.id).then(res=>{
      console.log(res.data)
    })
    isOpenRoleResourcePage.value = false
  }

  // 编辑（查询角色未拥有的权限，添加）
  let isOpenResourcePage = ref(false)
  let noResource = ref()

  const openResourcePage = (indx:number,row:any) => {
    getNoResourceByRoleId(row.id).then(res=>{
      noResource.value = res.data
    })
    isOpenResourcePage.value = true
  }
  const newRoleResource = (index:number,row:any) => {
    addRoleResource(roleId.value,row.id).then(res=>{
      console.log(res.data)
    })
    isOpenResourcePage.value = false
  }
  // const noResource = (indx:number,row:any) => {
  //   isOpenResourcePage.value = true
  // }


  // 获取角色列表
  // const getRoleList = () => {
  //     getAllRole().then(res => {
  //         tableData.value = res.data
  //         console.log(tableData.value)
  //     })
  // }

  // 定义一个分页组件的事件处理函数
  let paginationProps = {
    pageSize: 10,
    currentPage: 1,
    total: 0,
  };
  let tableData = ref([] as Role[])
  let currentPageData = ref([] as Role[])
  let filterTableData= ref([] as Role[])
  const handlePagination = function (val:any) {
    let start = (val - 1) * paginationProps.pageSize
    let end = val * paginationProps.pageSize
    currentPageData.value = tableData.value.slice(start, end)
    filterTableData.value = currentPageData.value
    // filterTableData = computed(() =>
    //   currentPageData.value.filter(
    //     (data) => {
    //       if (!search.value) return true;  
    //           const nameMatches = !search.value || (data.roleName !== null && data.roleName !== undefined && data.roleName.toLowerCase().includes(search.value.toLowerCase()));
    //           return nameMatches;}
    //   )
    // )
    console.log(filterTableData.value)
  }
  const a = () => {
    getAllRole().then(res=>{
    tableData.value = Object.values(res.data)
    console.log(tableData.value)
    paginationProps.total = tableData.value.length
    handlePagination(1);
    })
  }
  a();

  // getRoleList()
  const updRoleResource = () => {
  
  }
  
  
  const Save = () => {
    
  }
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
      padding: 20px;
      margin-top: 20px;
      box-shadow:
      6.7px 6.7px 11px rgba(0, 0, 0, 0.061),
      22.3px 22.3px 36.9px rgba(0, 0, 0, 0.089),
      100px 100px 165px rgba(0, 0, 0, 0.15);
  }
  </style>
  