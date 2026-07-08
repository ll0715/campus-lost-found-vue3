<template>
  <Layout>
    <el-card title="公告管理">
      <el-button type="primary" @click="dialogVisible = true">发布公告</el-button>
      <el-table :data="list" border style="margin-top:20px">
        <el-table-column label="ID" prop="id" />
        <el-table-column label="标题" prop="title" />
        <el-table-column label="内容" prop="content" />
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
      <el-dialog v-model="dialogVisible" title="发布公告">
        <el-form :model="form">
          <el-form-item label="标题">
            <el-input v-model="form.title"></el-input>
          </el-form-item>
          <el-form-item label="内容">
            <el-input v-model="form.content" type="textarea"></el-input>
          </el-form-item>
        </el-form>
        <template #footer>
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="addNotice">发布</el-button>
        </template>
      </el-dialog>
    </el-card>
  </Layout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Layout from '../../components/Layout.vue'
import { getNoticePageApi, delNoticeApi, addNoticeApi } from '../../api/notice'
import { ElMessage } from 'element-plus'

const list = ref([])
const total = ref(0)
const pageNum = ref(1)
const dialogVisible = ref(false)
const form = ref({ title: '', content: '' })

const getList = async () => {
  const res = await getNoticePageApi(pageNum.value, 10)
  list.value = res.data.records
  total.value = res.data.total
}

const del = async (id) => {
  await delNoticeApi(id)
  ElMessage.success('删除成功')
  getList()
}

const addNotice = async () => {
  await addNoticeApi(form.value)
  ElMessage.success('发布成功')
  dialogVisible.value = false
  getList()
}

onMounted(getList)
</script>