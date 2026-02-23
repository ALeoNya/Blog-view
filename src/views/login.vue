<template>
    <div class="login-form">
      <h1>登录</h1>
      <form>
        <div class="form-group">
          <label >用户名</label>
          <el-input v-model="username" />
        </div>
        <div class="form-group">
          <label >密码</label>
          <el-input v-model="password" />
        </div>
        <div>
          <button type="button" @click="loginHandle()">登录</button>  
          <button type="button" @click="registerPage()">注册</button>  
        </div>
        <!-- type如果不等于"button"会自动刷新 -->
      </form>
    </div>

    <!-- 注册用户弹框 -->
    <el-dialog v-model="openRegisterPage" title="用户注册">
      <el-form :model="newUserAuth" :rules="rules" ref="ruleFormRef">
          <el-form-item label="用户账号" :label-width="formLabelWidth" prop="username">
          <el-input v-model="newUserAuth.username" autocomplete="off" />
          </el-form-item>
          <el-form-item label="用户密码" :label-width="formLabelWidth" prop="password">
          <el-input v-model="newUserAuth.password" autocomplete="off" />
          </el-form-item>
      </el-form>
      <template #footer>
          <span class="dialog-footer">
            <el-button @click="openRegisterPage = false">取消</el-button>
            <el-button type="primary" @click="addModel(ruleFormRef)">提交新增</el-button>
          </span>
      </template>
    </el-dialog>

    <!-- 提示：用户名字重复 -->
    <el-dialog v-model="openAddModelError" title="错误" width="500" center>
      <span>
        注册账户失败,账户名重复,请重新输入
      </span>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="openAddModelError = false">关闭</el-button>
        </div>
      </template>
    </el-dialog>
  </template>
  
  <script lang="ts" setup>
  import { ref, reactive } from "vue"
  import { login } from "@/apis/user"
  import router from '../router'

  import type { ComponentSize, FormInstance, FormRules } from 'element-plus'
  const ruleFormRef = ref<FormInstance>()

  const formLabelWidth = '140px'
  let username = ref('')
  let password = ref('') 

  let openRegisterPage = ref(false)
  const registerPage = () => {
    openRegisterPage.value = true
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
  import { GetUserAuthById,AddNewUser,changeAvatra } from '@/apis/user/user';
  const addModel = async (formEl: FormInstance | undefined) => {
    if (!formEl) return
      await formEl.validate((valid, fields) => {
      if (valid) {
        AddNewUser(newUserAuth.value).then(res=>{
          if(res.data == "账户名重复,请重新输入") {
            openAddModelError.value = true
          } else {
            openRegisterPage.value = false
          }
        })
        console.log('submit!')
      } else {
        console.log('error submit!', fields)
      }
    })
  }

  const loginHandle = () => {
    // 清除当前登录信息
    localStorage.clear();
    // 登录接口
    login(username.value, password.value).then(res=>{
      // console.log(res)
      console.log(res.data.status)
      if(res.code == 417) {
        localStorage.setItem("status",res.data.status)
        localStorage.setItem("userId",res.data.userId)
        router.push('/')
      }
    }).catch(err=>{
      console.log(err)
    })
  }

  // 表单输入校验规则
  const rules = {
    username: [
        { required: true, message: '用户名不允许为空', trigger: 'blur' },
        { min: 3, max: 5, message: '用户名长度为 3 到 5个字字符', trigger: 'blur' },
      ],
    password: [
      { required: true, message: '密码不允许为空', trigger: 'blur' },
      { min: 3, max: 5, message: '密码长度为 3 到 8个字符', trigger: 'blur' },
    ],
    
  }
  </script>
  
  <style scoped>
  .login-form {
    max-width: 400px;
    margin: 0 auto;
    padding: 20px;
    border: 1px solid #ccc;
  }
  
  .form-group {
    margin-bottom: 10px;
  }
  
  label {
    display: block;
  }
  
  input {
    width: 100%;
    padding: 5px;
  }
  
  button {
    width: 100%;
    padding: 10px;
  }
  
  .error {
    color: red;
  }
  </style>
  