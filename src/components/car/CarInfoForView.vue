<template>  
    <el-dialog v-model="isOpenCarInfo" title="上架车辆">  
      <el-form-item label="行驶证照片" :label-width="formLabelWidth">  
        <el-avatar shape="square" :size="100" fit="cover" :src="CarInfo.licensePic" />  
      </el-form-item>  
      <!-- 其他表单项，省略... -->  
    
      <template #footer>  
        <span class="dialog-footer">  
            <el-button @click="closeDialog">关闭</el-button>   
            <el-button @click="isOpenCarInfo = false">关闭</el-button>   
        </span>  
      </template>  
    </el-dialog>  
  </template>  
    
    <script lang="ts" setup>  
    import { ref, watch, defineProps, defineEmits } from 'vue';  
    const formLabelWidth = '120px'
    // 定义props  
    const props = defineProps({  
        isOpenCarInfo: {  
            type: Boolean,  
            default: false  
        },  
        CarInfo: {  
            type: Object as () => { licensePic: string; /* 其他属性 */ },  
            required: true  
        },   
    });  
      
    // 定义响应式数据  
    let isOpenCarInfo = ref(props.isOpenCarInfo);  
      
    // 监听props中的isOpen变化  
    watch(() => props.isOpenCarInfo, (newVal) => {  
      console.log(newVal)
      isOpenCarInfo.value = newVal;  
    });  
    // 定义emits  
    const emit = defineEmits(['update:isOpenCarInfo']);
    // 关闭方法 
    const closeDialog = () => {  
        isOpenCarInfo.value = false;  
      // 如果需要通知父组件，可以发出事件  
      emit('update:isOpenCarInfo', false);  
    };  
  console.log(  isOpenCarInfo)
  
    </script>    
    
  <style scoped>  
  /* 样式代码（如果需要的话） */  
  </style>