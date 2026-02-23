<!-- 用户列表 -->
<template>
    <div class="all">
      <div class="page-header">
        <div class="title">
          <div class="title-block" style="font-size: large;"><span class="aaa">用户管理</span></div>
        </div>
        <div class="button">
          <div style="font-weight:lighter;">功能</div>
          <el-button style="height: 35px;" size="big" type="danger" plain width="250" @click="openAddPage()"> + 添加新用户</el-button>
        </div>
        <div class="input">
          <div class="" style="font-weight:lighter;">搜索</div>
          <el-input v-model="search" style="width: 30%;height: 35px;" size="small" placeholder="Title to search"/>
        </div>
      </div> 
      <!-- Article Table -->
      <div class="page-body">
        <div class="title-block" style="font-size: large;">用户列表</div>
        <el-table :data="filterTableData" style="width: 100%">
          <el-table-column label="用户昵称" prop="nickname" width="100"/>
          <el-table-column label="用户头像" prop="avatar" width="150">
            <template #default="scope">
              <el-avatar shape="square" :size="100" fit = "cover" :src="scope.row.avatar" />
            </template>
          </el-table-column>
          <el-table-column label="用户简介" prop="intro" width="150"/>
          <el-table-column label="用户邮箱" prop="email" width="100"/>
          <el-table-column label="用户手机" prop="phone" width="100"/>
          <el-table-column label="创建时间" prop="createTime" width="100"/>
          <el-table-column label="是否禁用" prop="" width="100">
            <template #default="scope">
              <el-tooltip :content="'状态：' + scope.row.isDisable" placement="top">
              <el-switch 
                v-model="scope.row.isDisable" 
                disabled 
                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"
                :active-value="0"  
                :inactive-value="1" 
              /></el-tooltip>
            </template>
          </el-table-column>

          <el-table-column label="账号信息" prop="createTime" width="100">
            <template #default="scope">
              <el-button size="small" @click="openUserAuthPage(scope.row)">查看</el-button>
            </template>
          </el-table-column>
          <el-table-column align ="right"> 
            <template #default="scope">
              <!-- <el-button size="small" @click="getInfo(scope.row)">账号信息</el-button> -->
              <el-button size="small" @click="openUserInfoEdit(scope.$index,scope.row)">编辑</el-button>  
              <el-button size="small" @click="openRolePage(scope.row)">角色</el-button>  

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
    <!-- 新增用户弹框 -->
    <el-dialog v-model="isOpenAddPage" title="新增用户">
    <el-form :model="newUserAuth">
        <el-form-item label="用户账号" :label-width="formLabelWidth">
        <el-input v-model="newUserAuth.username" autocomplete="off" />
        </el-form-item>
        <el-form-item label="用户密码" :label-width="formLabelWidth">
        <el-input v-model="newUserAuth.password" autocomplete="off" />
        </el-form-item>
    </el-form>
    <template #footer>
        <span class="dialog-footer">
        <el-button @click="isOpenAddPage = false">取消</el-button>
        <el-button type="primary" @click="addModel()">提交新增</el-button>
        </span>
    </template>
    </el-dialog>

    <!-- 查看账户信息userInfo -->
    <el-dialog v-model="userAuthPage" title="查看个人账户信息" class="editCarInfo">
        <el-form-item label="用户账号" :label-width="formLabelWidth">
        <el-input v-model="userAuth.username" autocomplete="off" />
        </el-form-item>
        <el-form-item label="用户密码" :label-width="formLabelWidth">
        <el-input v-model="userAuth.password" autocomplete="off" />
        </el-form-item>
        <el-form-item label="创建时间" :label-width="formLabelWidth">
          <el-date-picker
            v-model="userAuth.createTime"
            type="date"
            disabled
          />
        </el-form-item>
        <el-form-item label="更新时间" :label-width="formLabelWidth">
          <el-date-picker
            v-model="userAuth.updateTime"
            type="date"
            disabled
          />
        </el-form-item>
        <el-form-item label="最后一次登录时间" :label-width="formLabelWidth">
          <el-date-picker
            v-model="userAuth.lastLoginTime"
            type="date"
            disabled
          />
        </el-form-item>
    <template #footer>
        <span class="dialog-footer">
        <el-button @click="userAuthPage = false">取消</el-button>
        <el-button @click="saveUserAuth()">保存</el-button>
        </span>
    </template>
    </el-dialog>
    
      <!-- 编辑当前行 -->
      <el-dialog v-model="openUserInfoEditPage" title="编辑用户信息" class="editCarInfo">
          <el-form-item label="用户昵称" :label-width="formLabelWidth">
            <el-input v-model="userInfo.nickname" autocomplete="off" />
          </el-form-item>
          <el-form-item label="用户简介" :label-width="formLabelWidth">
            <el-input v-model="userInfo.intro" autocomplete="off" />
          </el-form-item>
          <el-form-item label="用户头像" :label-width="formLabelWidth">
            <el-avatar shape="square" :size="100" fit = "cover" :src="userInfo.avatar" /> &nbsp;&nbsp;&nbsp;
            <el-upload
              class="avatar-uploader"
              :http-request="httpRequest"
              multiple
              :show-file-list="false"
              list-type="picture-card"
              ><el-icon><Plus /></el-icon>
            </el-upload>
          </el-form-item>
          <el-form-item label="用户邮箱" :label-width="formLabelWidth">
            <el-input v-model="userInfo.email" autocomplete="off" />
          </el-form-item>
          <el-form-item label="用户手机号" :label-width="formLabelWidth">
            <el-input v-model="userInfo.phone" autocomplete="off" />
          </el-form-item>
          <el-form-item label="用户状态" :label-width="formLabelWidth">
            <el-tooltip :content="'状态：' + userInfo.isDisable" placement="top">
            <el-switch 
              v-model="userInfo.isDisable" 
              style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"
              :active-value="0"  
              :inactive-value="1" 
            /></el-tooltip>
          </el-form-item>
        <template #footer>
          <span class="dialog-footer">
            <el-button @click="openUserInfoEditPage = false">取消</el-button>
            <el-button type="primary" @click="saveUserInfo()">保存</el-button>
          </span>
        </template>
      </el-dialog>
    </div>

    <!-- 用户角色编辑 -->
    <el-dialog v-model="isOpenRolePage" title="编辑用户角色" class="editCarInfo">
      <el-select v-model="chosen" placeholder="Select" style="width: 240px">
        <el-option
          v-for="item in RoleNameList"
          :key="item.id"
          :value="item"
          :label="item.roleName"
        />
      </el-select>  
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="isOpenRolePage = false">取消</el-button>
          <el-button type="primary" @click="saveRole()">保存</el-button>
        </div>
      </template>
    </el-dialog>

    <!-- 车辆下架错误提示 -->
    <el-dialog v-model="openAddModelError" title="错误" width="500" center>
      <span>
        添加账户失败,账户名重复,请重新输入
      </span>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="openAddModelError = false">关闭</el-button>
        </div>
      </template>
    </el-dialog>
    
    </template>
    
    <script lang="ts" setup>
    // API接口
    import { GetUserAuthById,AddNewUser,changeAvatra } from '@/apis/user/user';
    import { GetUserInfoList,UpdateUserInfo } from '@/apis/user/userInfo';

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
            data.nickname.toLowerCase().includes(search.value.toLowerCase())
        )
      )
    }
    
    const a = () => {
      GetUserInfoList().then(res=>{
        tableData.value = Object.values(res.data)
        console.log(tableData.value)
        paginationProps.total = tableData.value.length
        handlePagination(1);
      })
    }
    a()
    
    const router = useRouter()    

    let userAuthPage = ref(false)
    let userAuth = ref()
    // 打开个人账户信息页
    const openUserAuthPage = (row:any) => {
      console.log(row.id)
      GetUserAuthById(row.id).then(res=>{
        userAuth.value = res.data
        // console.log(userAuth.value)
        userAuthPage.value = true
      })
    }
    // 更新个人账户信息页
    const saveUserAuth = () => {

    }
    // 打开新增用户页面
    let isOpenAddPage = ref(false)
    const openAddPage = () => {
      isOpenAddPage.value = true
    }
    // 新增用户
    interface UserAuth {  
      username: string,
      password: string,
    }  
    let newUserAuth = ref<UserAuth>({  
      username: "",
      password: "",
    }); 
    let openAddModelError = ref(false)
    const addModel = () => {
      AddNewUser(newUserAuth.value).then(res=>{
        if(res.data == "账户名重复,请重新输入") {
          openAddModelError.value = true
        } else {
          currentPageData.value.push(res.data) 
          isOpenAddPage.value = false
        }
        
      })
    }

    // 编辑UserInfo
    let userInfo = ref()
    let openUserInfoEditPage = ref(false)
    // 打开编辑页面
    const openUserInfoEdit = (index:any,row:any) => {
      userInfo.value = row
      openUserInfoEditPage.value = true
    }
    //上传图片转为URL
    const httpRequest = async (file:any) => {
      const formData = new FormData();
      formData.append('file', file.file);
      // api返回图片链接
      changeAvatra(formData).then(res=>{
        userInfo.value.avatar = res.data.url
        console.log(userInfo.value.avatar)  
      })
    }
    // 保存UserInfo的修改
    const saveUserInfo = () => {
      UpdateUserInfo(userInfo).then(res=>{
        console.log(res.data)
        openUserInfoEditPage.value = false
      })
    }
    
  // 获取所有角色
  import { getAllRole,changeUserRole,getNowRole } from '@/apis/role'
  interface Role {
    id: number,
    roleName: string,
    isDisable: string,
    createTime: number
  } 
  let RoleNameList = ref<Role[]>([])
  let isOpenRolePage = ref(false)
  const chosen = ref()
  const userId = ref()
  // 打开角色选择页面
  const openRolePage = (row:any) => {
    userId.value = row.id
    getAllRole().then(res=>{
      RoleNameList.value = res.data
    })
    getNowRole(row.id).then(res=>{
      chosen.value = res.data
      console.log(chosen.value) 
    })
    isOpenRolePage.value = true
  }
  // 保存角色选择
  const saveRole = () => {
    changeUserRole(userId.value,chosen.value.id).then(res=>{
      console.log(res)
    })
    isOpenRolePage.value = false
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
    
    