<template>
  <Layout>
    <el-card title="失物拾物信息审核管理">
      <el-tabs v-model="activeTab">
        <!-- 失物信息审核 -->
        <el-tab-pane label="失物信息" name="lost">
          <el-table :data="lostList" border style="margin-top:10px">
            <el-table-column label="ID" prop="id" width="60"/>
            <el-table-column label="物品名称" prop="title"/>
            <el-table-column label="分类" prop="category"/>
            <el-table-column label="丢失地点" prop="lostLocation"/>
            <el-table-column label="描述" prop="descr"/>
            <el-table-column label="联系方式" prop="contact"/>
            <el-table-column label="状态" width="100">
              <template #default="scope">
                <el-tag v-if="scope.row.status === 0" type="warning">未找回</el-tag>
                <el-tag v-if="scope.row.status === 1" type="success">已找回</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="180">
              <template #default="scope">
                <el-button type="success" @click="updateLostStatus(scope.row.id,1)">标记已找回</el-button>
                <el-button danger @click="delLost(scope.row.id)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
          <el-pagination
            v-model:current-page="lostPage"
            page-size="10"
            :total="lostTotal"
            @change="getLostData"
          />
        </el-tab-pane>

        <!-- 拾物信息审核 -->
        <el-tab-pane label="拾物信息" name="found">
          <el-table :data="foundList" border style="margin-top:10px">
            <el-table-column label="ID" prop="id" width="60"/>
            <el-table-column label="物品名称" prop="title"/>
            <el-table-column label="分类" prop="category"/>
            <el-table-column label="拾取地点" prop="foundLocation"/>
            <el-table-column label="描述" prop="descr"/>
            <el-table-column label="联系方式" prop="contact"/>
            <el-table-column label="状态" width="100">
              <template #default="scope">
                <el-tag v-if="scope.row.status === 0" type="warning">未认领</el-tag>
                <el-tag v-if="scope.row.status === 1" type="success">已认领</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="180">
              <template #default="scope">
                <el-button type="success" @click="updateFoundStatus(scope.row.id,1)">标记已认领</el-button>
                <el-button danger @click="delFound(scope.row.id)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
          <el-pagination
            v-model:current-page="foundPage"
            page-size="10"
            :total="foundTotal"
            @change="getFoundData"
          />
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </Layout>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import Layout from '../../components/Layout.vue'
import { getLostPageApi, delLostApi } from '../../api/lost'
import { getFoundPageApi, delFoundApi } from '../../api/found'
import { ElMessage } from 'element-plus'
import request from '../../utils/request'

// 切换标签
const activeTab = ref('lost')

// 失物分页
const lostList = ref([])
const lostTotal = ref(0)
const lostPage = ref(1)

// 拾物分页
const foundList = ref([])
const foundTotal = ref(0)
const foundPage = ref(1)

// 获取失物列表
const getLostData = async () => {
  const res = await getLostPageApi(lostPage.value, 10)
  lostList.value = res.data.records
  lostTotal.value = res.data.total
}

// 获取拾物列表
const getFoundData = async () => {
  const res = await getFoundPageApi(foundPage.value, 10)
  foundList.value = res.data.records
  foundTotal.value = res.data.total
}

// 修改失物状态
const updateLostStatus = async (id, status) => {
  await request({
    url: '/lost/update',
    method: 'put',
    data: { id, status }
  })
  ElMessage.success('状态修改成功')
  getLostData()
}

// 修改拾物状态
const updateFoundStatus = async (id, status) => {
  await request({
    url: '/found/update',
    method: 'put',
    data: { id, status }
  })
  ElMessage.success('状态修改成功')
  getFoundData()
}

// 删除失物
const delLost = async (id) => {
  await delLostApi(id)
  ElMessage.success('删除成功')
  getLostData()
}

// 删除拾物
const delFound = async (id) => {
  await delFoundApi(id)
  ElMessage.success('删除成功')
  getFoundData()
}

// 切换标签自动刷新数据
watch(activeTab, () => {
  if (activeTab.value === 'lost') getLostData()
  if (activeTab.value === 'found') getFoundData()
})

onMounted(() => {
  getLostData()
})
</script>