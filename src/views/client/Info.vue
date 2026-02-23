<!-- 处理预定请求页面 -->
<template>
    <div class="all">
      <div class="page-header">
        <div class="title">
          <div class="title-block" style="font-size: large;"><span class="aaa">个人中心</span></div>
        </div>
      </div> 
      <div class="page-body">
        <div class="title-block" style="font-size: large;">修改个人信息</div>
        <div class = "form">
          <el-form :model="UserInfo" label-width="auto" style="max-width: 600px">
            <el-form-item label="用户昵称">
              <el-input v-model="UserInfo.nickname" />
            </el-form-item>
            <el-form-item label="用户简介">
              <el-input v-model="UserInfo.intro" type="textarea" />
            </el-form-item>
            <el-form-item label="用户头像" style="">
              <el-avatar shape="square" :size="150" fit = "cover" :src="UserInfo.avatar" /> &nbsp;&nbsp;&nbsp;
              <el-upload
                class="avatar-uploader"
                :http-request="httpRequest"
                multiple
                :show-file-list="false"
                list-type="picture-card"
                ><el-icon><Plus /></el-icon>
              </el-upload>
            </el-form-item>
            <el-form-item label="用户邮箱">
              <el-input v-model="UserInfo.email" />
            </el-form-item>
            <el-form-item label="用户手机号">
              <el-input v-model="UserInfo.phone" />
            </el-form-item>
            <el-form-item label="用户状态">
              <el-switch v-model="UserInfo.isDisable" />
            </el-form-item>
            <el-form-item label="创建时间">
              <el-col :span="11">
                <el-date-picker
                  v-model="UserInfo.createTime"
                  type="date"
                  placeholder="Pick a date"
                  style="width: 100%"
                  disabled
                />
              </el-col>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="openSureDialog()">提交修改</el-button>
              <el-button type="primary" @click="openEditAccountDialog()">修改密码</el-button>
            </el-form-item>
          </el-form>
        </div>
 
      </div>
    </div>

    <el-dialog v-model="isOpenSureToSave" title="Warning" width="500" align-center >
      <span>
        是否提交修改
      </span>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="isOpenSureToSave = false">取消</el-button>
          <el-button type="primary" @click="saveUserInfo()">提交</el-button>
        </div>
      </template>
    </el-dialog>

    <el-dialog v-model="isOpenEditAccountDialog" title="Warning" width="500" align-center >
      <el-form-item label="用户账号" :label-width="formLabelWidth">
      <el-input v-model="UserAuth.username" autocomplete="off" disabled/>
      </el-form-item>
      <el-form-item label="用户密码" :label-width="formLabelWidth">
      <el-input v-model="UserAuth.password" autocomplete="off" />
      </el-form-item>
      <el-form-item label="创建时间" :label-width="formLabelWidth">
        <el-date-picker
          v-model="UserAuth.createTime"
          type="date"
          disabled
        />
      </el-form-item>
      <el-form-item label="更新时间" :label-width="formLabelWidth">
        <el-date-picker
          v-model="UserAuth.updateTime"
          type="date"
          disabled
        />
      </el-form-item>
      <el-form-item label="最后一次登录时间" :label-width="formLabelWidth">
        <el-date-picker
          v-model="UserAuth.lastLoginTime"
          type="date"
          disabled
        />
      </el-form-item>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="isOpenEditAccountDialog = false">取消</el-button>
          <el-button type="primary" @click="openSaveUserAccount()">提交</el-button>
        </div>
      </template>
    </el-dialog>

    <el-dialog v-model="isOpenSureToAccount" title="Warning" width="250" hight="100" align-center >
      <span>
        是否提交修改
      </span>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="isOpenSureToAccount = false">取消</el-button>
          <el-button type="primary" @click="saveUserAccount()">提交</el-button>
        </div>
      </template>
    </el-dialog>
</template>



<script lang="ts" setup>
  import { useRouter } from "vue-router"
  import { ref, computed, reactive} from "vue"
  import { getUserInfoByNull,updateAccount,getUserAuthByNull } from '@/apis/client/Client';
  import { changeAvatra } from '@/apis/user/user';
  import { UpdateUserInfo } from '@/apis/user/userInfo';
  const formLabelWidth = '140px'
  interface UserInfoType { 
    id: number,
    email: string,
    phone: string,
    nickname: string,
    avatar: string,
    intro: string,
    isDisable: number,
    createTime: string,
    updateTime: string
  }
  let UserInfo = ref<UserInfoType>({} as UserInfoType)
  const getUserInfo = () => {
    getUserInfoByNull().then(res=>{
      UserInfo.value = res.data
      // console.log(res.data)
      // console.log(UserInfo.value)
    })
  }
  getUserInfo()
  const httpRequest = async (file:any) => {
    const formData = new FormData();
    formData.append('file', file.file);
    // api返回图片链接
    changeAvatra(formData).then(res=>{
      UserInfo.value.avatar = res.data.url
      console.log(UserInfo.value.avatar)  
    })
  }
  let isOpenSureToSave = ref(false)
  const openSureDialog = () => {
    isOpenSureToSave.value = true
  }
  const saveUserInfo = () => {
    UpdateUserInfo(UserInfo).then(res=>{
      console.log(res.data)
      isOpenSureToSave.value = false
    })
  }

  interface UserAuthType { 
    id: number,
    password: string,
    username: string,
    createTime: string,
    updateTime: string,
    lastLoginTime: string,
  }
  let UserAuth = ref<UserAuthType>({} as UserAuthType)
  let isOpenEditAccountDialog = ref(false)
  const openEditAccountDialog = () => {
    getUserAuthByNull().then(res=>{
      UserAuth.value = res.data
    })
    isOpenEditAccountDialog.value =  true
  }
  const router = useRouter(); 
  let isOpenSureToAccount = ref(false)
  const openSaveUserAccount =() => {
    isOpenSureToAccount.value = true
  }
  const saveUserAccount = () => {
    updateAccount(UserAuth.value).then(res=>{
      router.push({ name: 'login'});  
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
    margin-top: 20px;
}
.select {
    padding: 10px;
}
.editCarInfo {
    height: 200px;
}
.form {
  margin-top: 20px;
}
</style>
<!-- <template>
  <el-form :model="form" label-width="auto" style="max-width: 600px">
    <el-form-item label="Activity name">
      <el-input v-model="form.name" />
    </el-form-item>
    <el-form-item label="Activity time">
      <el-col :span="11">
        <el-date-picker
          v-model="form.date1"
          type="date"
          placeholder="Pick a date"
          style="width: 100%"
        />
      </el-col>
    </el-form-item>
    <el-form-item label="Instant delivery">
      <el-switch v-model="form.delivery" />
    </el-form-item>
    <el-form-item label="Activity form">
      <el-input v-model="form.desc" type="textarea" />
    </el-form-item>
    <el-form-item>
      <el-button type="primary" @click="onSubmit">Create</el-button>
      <el-button>Cancel</el-button>
    </el-form-item>
  </el-form>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
const form = reactive({
  name: '',
  region: '',
  date1: '',
  date2: '',
  delivery: false,
  type: [],
  resource: '',
  desc: '',
})

const onSubmit = () => {
  console.log('submit!')
}
</script> -->

    
    