<template>
    <el-form
      ref="ruleFormRef"
      :model="car"
      status-icon
      :rules="rules"
      label-width="120px"
      class="demo-ruleForm"
    >

    <el-form-item label="文章内容" prop="文章内容">
        <mavon-editor
            ref=md 
            v-model="data.carContent"
            style="height: 100%;width: 100%"
            @imgAdd="imgAdd"
            @imgDel="imgDel">
        </mavon-editor>  <!-- 增删图片的两个方法：imgAdd&imgDel -->    
    </el-form-item>
    </el-form>
    
    <el-button type="primary" @click="handler(ruleFormRef)">Submit</el-button><!-- 提交按钮 -->
  </template>
  
<script lang="ts" setup>
    import { reactive, ref, } from 'vue'
    import type { FormInstance, FormRules } from 'element-plus'
    import { useRoute } from "vue-router"
    import { uploadFile } from '@/apis/article'
    import { save } from '@/apis/car/car'
    import type { Car } from '@/apis/car/car'
    import router from '@/router';
import type { CarouselInstance } from 'element-plus/lib/components/index.js'

    // 获取是一个页面从router传过来的值
    const route = useRoute()
    let car = route.query
    console.log("编辑页面接收的数据为：")
    console.log(car)
    let data = ref({
        id: car.id,
        carContent: car.carContent,
    }) as unknown as Car

    const ruleFormRef = ref<FormInstance>()

    // 
    const checkTitle = (rule: any, value: any, callback: any) => {
    if (value === '') {
        return callback(new Error('Please input the title'))
    } else {
        callback()
    }
    }

    const checkDigest = (rule: any, value: any, callback: any) => {
    if (value === '') {
        callback(new Error('Please input the digese'))
    } else {
        callback()
    }
    }

    const ruleForm = reactive({
        title: '',
        date: '',
        digest: '',
    })

    const rules = reactive<FormRules<typeof ruleForm>>({
    title: [{ validator: checkTitle, trigger: 'blur' }],
    date: [{type: 'date',required: true,message: 'Please pick a date',trigger: 'change',}],
    digest: [{ validator: checkDigest, trigger: 'blur' }],
    })

    const toolbar = {
        center: {
        title: '居中',
        icon: 'v-md-icon-tip',
        action(editor: any) {
          editor.insert(function (selected: any) {
            const prefix = '::: align-center';
            const suffix = ':::';
            const placeholder = '请输入文本';
            const content = selected || placeholder;

            return {
              text: `${prefix}${content}${suffix}`,
              selected: content,
            };
          });
        },
      },
    };

    //上传本地图片
    const md = ref();
    const imgAdd = async (pos:any, file:any) => {
        const formData = new FormData();
        formData.append('file', file);
        uploadFile(formData).then((res) => {
            md.value.$img2Url(pos, res.data.url);
        })
    }
    //删除本地图片
    const imgDel = () => {

    }

    //表单提交
    const handler = (formEl: FormInstance | undefined) => {
    if (!formEl) return  //表单不存在直接返回
    formEl.validate((valid) => {
        if (valid) {
            // save()保存
            let car:Car = data.value
            console.log(car)
            save(car).then(res=>{
                if(res.data) {
                    console.log('更新成功，正在跳转...')
                    console.log(res.data)  
                    router.push('/carList')
                } else {
                    console.log(res.data)
                    console.log('更新失败，请重试')
                    router.push('/carList')
                }
                // router.push('/carList')
            })
            // console.log('submit!')
            router.push('/carList')
        } 
        else {
            console.log('error submit!')
            return false
        }
    })
    }

    const resetForm = (formEl: FormInstance | undefined) => {
    if (!formEl) return
    formEl.resetFields()
    }
</script>
  