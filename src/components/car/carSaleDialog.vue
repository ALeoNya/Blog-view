<!-- 销售单 -->
<template>
    <!-- 编辑销售信息 -->
    <el-dialog v-model="isOpenBook" title="编辑预定信息" class="editCarInfo">
        <el-form-item label="预定看车地点" :label-width="formLabelWidth">
        <el-input v-model="Book.bookPlace" autocomplete="off" />
        </el-form-item>
        <el-form-item label="预定看车时间" :label-width="formLabelWidth">
        <!-- <el-input v-model="Book.bookTime" autocomplete="off" /> -->
        <el-date-picker
            v-model="Book.bookTime"
            type="date"
        />
        </el-form-item>
        <el-form-item label="审核通过" :label-width="formLabelWidth">
        <el-tooltip :content="'状态：' + Book.bookStatus" placement="top">
        <el-switch 
            v-model="Book.bookStatus" 
            style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"
            :active-value="1"  
            :inactive-value="0" 
        /></el-tooltip>
        </el-form-item>
        <el-form-item label="预约完成" :label-width="formLabelWidth">
        <el-tooltip :content="'状态：' + Book.isEnd" placement="top">
        <el-switch 
            v-model="Book.isEnd" 
            style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"
            :active-value="1"  
            :inactive-value="0" 
        /></el-tooltip>
        </el-form-item>
    <template #footer>
        <span class="dialog-footer">
        <el-button @click="isOpenBook = false">取消</el-button>
        <el-button type="primary" @click="editBook()">  
            保存
        </el-button>
        </span>
    </template>
    </el-dialog>
</template>

<script lang="ts" setup>

</script>