<template>
    <div class="all">
      <div class="page-header">
        <div class="title">
          <div class="title-block" style="font-size: large;"><span class="aaa">车辆预定管理</span></div>
        </div>
        <div class="input">
          <div class="" style="font-weight:lighter;">搜索</div>
          <el-input v-model="search" style="width: 30%;height: 35px;" size="small" placeholder="Title to search"/>
        </div>
      </div> 
      <!-- Book Table -->
      <div class="page-body">
        <div class="title-block" style="font-size: large;">车辆预定列表</div>
        <el-table :data="filterTableData" style="width: 100%">
          <el-table-column label="预约看车时间" prop="bookTime" width="200" align ="center"/>
          <el-table-column label="预约看车地点" prop="bookPlace" width="250" align ="center"/>
          <el-table-column label="是否审核通过" prop="" width="150" align ="center">
            <template #default="scope">
              <el-tooltip :content="'状态：' + scope.row.bookStatus" placement="top" >
              <el-switch 
                v-model="scope.row.bookStatus" 
                disabled 
                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"
                :active-value="1"  
                :inactive-value="0" 
              /></el-tooltip>
            </template>
          </el-table-column>
          <el-table-column label="预约是否完成" prop="" width="150" align ="center">
            <template #default="scope">
              <el-tooltip :content="'状态：' + scope.row.isEnd" placement="top">
              <el-switch 
                v-model="scope.row.isEnd" 
                disabled 
                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"
                :active-value="1"  
                :inactive-value="0" 
              /></el-tooltip>
            </template>
          </el-table-column>
          <el-table-column align ="right"> 
            <template #default="scope">
              <el-button size="small" @click="getCarInfo(scope.row)">预约车辆信息</el-button>
              <el-button size="small" @click="getUserInfo(scope.row)">预约人信息</el-button>
              <el-button size="small" type="danger" @click="openEditBook(scope.$index, scope.row)">预定编辑</el-button>    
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

      <!-- 预约车辆信息弹框 -->
      <el-dialog v-model="isOpenCarInfo" title="上架车辆">
        <el-form-item label="行驶证照片" :label-width="formLabelWidth">
          <el-avatar shape="square" :size="100" fit = "cover" :src="CarInfo.licensePic" />
        </el-form-item>
        <el-form-item label="车架码" :label-width="formLabelWidth">
          <el-input v-model="CarInfo.carCode" autocomplete="off" />
        </el-form-item>
        <el-form-item label="变速箱类型" :label-width="formLabelWidth">
          <el-input v-model="CarInfo.carGear" autocomplete="off" />
        </el-form-item>
        <el-form-item label="车身颜色" :label-width="formLabelWidth">
          <el-input v-model="CarInfo.carColor" autocomplete="off" />
        </el-form-item>
        <el-form-item label="过户次数" :label-width="formLabelWidth">
          <el-input v-model="CarInfo.registrationTimes" autocomplete="off" />
        </el-form-item>
        <el-form-item label="行驶公里数" :label-width="formLabelWidth">
          <el-input v-model="CarInfo.kilometre" autocomplete="off" />
        </el-form-item>
        <template #footer>
          <span class="dialog-footer">
            <el-button @click="isOpenCarInfo = false">关闭</el-button>
          </span>
        </template>
      </el-dialog>

      <!-- 预约人信息 -->
      <el-dialog v-model="isOpenUserInfo" title="预约人信息" class="editCarInfo">
          <el-form-item label="用户昵称" :label-width="formLabelWidth">
            <el-input v-model="UserInfo.nickname" autocomplete="off" />
          </el-form-item>
          <el-form-item label="用户简介" :label-width="formLabelWidth">
            <el-input v-model="UserInfo.intro" autocomplete="off" />
          </el-form-item>
          <el-form-item label="用户头像" :label-width="formLabelWidth">
            <el-avatar shape="square" :size="100" fit = "cover" :src="UserInfo.avatar" />
          </el-form-item>
          <el-form-item label="用户邮箱" :label-width="formLabelWidth">
            <el-input v-model="UserInfo.email" autocomplete="off" />
          </el-form-item>
          <el-form-item label="用户手机号" :label-width="formLabelWidth">
            <el-input v-model="UserInfo.phone" autocomplete="off" />
          </el-form-item>
          <el-form-item label="用户状态" :label-width="formLabelWidth">
            <el-tooltip :content="'状态：' + UserInfo.isDisable" placement="top">
            <el-switch 
              v-model="UserInfo.isDisable" 
              style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"
              disabled
              :active-value="0"  
              :inactive-value="1" 
            /></el-tooltip>
          </el-form-item>
        <template #footer>
          <span class="dialog-footer">
            <el-button @click="isOpenUserInfo = false">关闭</el-button>
          </span>
        </template>
      </el-dialog>
       
      <!-- 编辑预约信息 -->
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
    </div>
</template>
<script lang="ts" setup>

</script>