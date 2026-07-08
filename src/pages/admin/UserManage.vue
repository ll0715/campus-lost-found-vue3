<template>
  <Layout>
    <el-card title="用户管理">
      <el-button type="primary" @click="dialogVisible = true">新增用户</el-button>
      <el-table :data="list" border style="margin-top:20px">
        <el-table-column label="ID" prop="id" />
        <el-table-column label="账号" prop="username" />
        <el-table-column label="姓名" prop="name" />
        <el-table-column label="角色" prop="role" />
        <el-table-column label="操作">
          <template #default="scope">
            <el-button danger @click="del(scope.row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        v-model:current-page="pageNum"
        page-size="10"
        :total="total"
        @change="getList"
      />
      <!-- 新增弹窗 -->
      <el-dialog v-model="dialogVisible" title="新增用户">
        <el-form :model="form">
          <el-form-item label="账号">
            <el-input v-model="form.username"></el-input>
          </el-form-item>
          <el-form-item label="密码">
            <el-input v-model="form.password"></el-input>
          </el-form-item>
          <el-form-item label="姓名">
            <el-input v-model="form.name"></el-input>
          </el-form-item>
          <el-form-item label="手机号">
            <el-input v-model="form.phone"></el-input>
          </el-form-item>
          <el-form-item label="角色">
            <el-select v-model="form.role">
              <el-option label="学生" value="student"></el-option>
              <el-option label="管理员" value="admin"></el-option>
            </el-select>
          </el-form-item>
        </el-form>
        <template #footer>
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="addUser">确定</el-button>
        </template>
      </el-dialog>
    </el-card>
  </Layout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Layout from '../../components/Layout.vue'
import { getUserPageApi, delUserApi, addUserApi } from '../../api/user'
import { ElMessage } from 'element-plus'

const list = ref([])
const total = ref(0)
const pageNum = ref(1)
const dialogVisible = ref(false)
const form = ref({
  username: '',
  password: '123456',
  name: '',
  phone: '',
  role: 'student'
})

const getList = async () => {
  const res = await getUserPageApi(pageNum.value, 10)
  list.value = res.data.records
  total.value = res.data.total
}

const del = async (id) => {
  await delUserApi(id)
  ElMessage.success('删除成功')
  getList()
}

const addUser = async () => {
  await addUserApi(form.value)
  ElMessage.success('新增成功')
  dialogVisible.value = false
  getList()
}

onMounted(getList)
</script>