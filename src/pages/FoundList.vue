<template>
  <Layout>
    <div class="found-container">
      <div class="found-main">
        <div class="search-bar">
          <el-input v-model="searchForm.title" placeholder="物品名称" clearable style="width:180px" />
          <el-input v-model="searchForm.foundLocation" placeholder="拾取地点" clearable style="width:180px" />
          <el-input v-model="searchForm.contact" placeholder="联系方式" clearable style="width:180px" />
          <el-select v-model="searchForm.category" placeholder="物品类型" clearable style="width:140px">
            <el-option label="电子产品" value="电子产品"></el-option>
            <el-option label="学习用品" value="学习用品"></el-option>
            <el-option label="生活用品" value="生活用品"></el-option>
            <el-option label="其他" value="其他"></el-option>
          </el-select>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </div>

        <el-table :data="list" style="width:100%" @row-click="handleRowClick" highlight-current-row>
          <el-table-column width="50">
            <template #default="{ row }">
              <el-radio v-model="selectedId" :value="row.id" @click.stop></el-radio>
            </template>
          </el-table-column>
          <el-table-column label="物品名称" min-width="160">
            <template #default="{ row }">
              <div class="item-name-cell">
                <img v-if="row.imgUrl" :src="row.imgUrl" class="item-thumb" />
                <span>{{ row.title }}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="foundLocation" label="拾取地点" min-width="120" />
          <el-table-column prop="foundTime" label="拾取时间" min-width="140" />
          <el-table-column prop="contact" label="联系方式" min-width="120" />
          <el-table-column label="操作" width="160">
            <template #default="{ row }">
              <el-button type="primary" link size="small" @click.stop="handleDetail(row)">详情</el-button>
              <el-button type="danger" link size="small" @click.stop="handleDel(row.id)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>

        <el-pagination
          v-model:current-page="pageNum"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50]"
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          @change="getList"
          style="margin-top:16px;justify-content:flex-end"
        />
      </div>

      <div class="detail-panel" v-if="selectedItem">
        <h3>拾物详情</h3>
        <img v-if="selectedItem.imgUrl" :src="selectedItem.imgUrl" class="detail-image" />
        <div class="detail-info">
          <p><strong>物品名称：</strong>{{ selectedItem.title }}</p>
          <p><strong>物品分类：</strong>{{ selectedItem.category }}</p>
          <p><strong>拾取地点：</strong>{{ selectedItem.foundLocation }}</p>
          <p><strong>拾取时间：</strong>{{ selectedItem.foundTime }}</p>
          <p><strong>联系方式：</strong>{{ selectedItem.contact }}</p>
          <p><strong>物品描述：</strong>{{ selectedItem.descr }}</p>
        </div>
      </div>
    </div>
  </Layout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Layout from '../components/Layout.vue'
import { searchFoundApi, delFoundApi } from '../api/found'
import { ElMessage, ElMessageBox } from 'element-plus'

const list = ref([])
const total = ref(0)
const pageNum = ref(1)
const pageSize = ref(10)
const selectedId = ref(null)
const selectedItem = ref(null)
const searchForm = ref({ title: '', foundLocation: '', contact: '', category: '' })

const getList = async () => {
  const res = await searchFoundApi({ pageNum: pageNum.value, pageSize: pageSize.value, ...searchForm.value })
  list.value = res.data.records
  total.value = res.data.total
}

const handleSearch = () => { pageNum.value = 1; getList() }
const handleReset = () => { searchForm.value = { title: '', foundLocation: '', contact: '', category: '' }; pageNum.value = 1; getList() }
const handleRowClick = (row) => { selectedId.value = row.id; selectedItem.value = row }
const handleDetail = (row) => { selectedId.value = row.id; selectedItem.value = row }
const handleDel = async (id) => {
  await ElMessageBox.confirm('确定删除？', '提示', { type: 'warning' })
  await delFoundApi(id)
  ElMessage.success('删除成功')
  selectedItem.value = null
  getList()
}

onMounted(getList)
</script>

<style scoped>
.found-container { display: flex; gap: 20px; }
.found-main { flex: 1; }
.search-bar { display: flex; gap: 12px; margin-bottom: 16px; flex-wrap: wrap; align-items: center; }
.item-name-cell { display: flex; align-items: center; gap: 10px; }
.item-thumb { width: 50px; height: 50px; object-fit: cover; border-radius: 6px; }
.detail-panel {
  width: 320px; background: #fff; border-radius: 8px; padding: 20px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08); height: fit-content; position: sticky; top: 20px;
}
.detail-panel h3 { margin: 0 0 16px; color: #333; font-size: 18px; text-align: center; }
.detail-image { width: 100%; max-height: 240px; object-fit: contain; border-radius: 8px; margin-bottom: 16px; }
.detail-info p { margin: 10px 0; color: #555; font-size: 14px; line-height: 1.6; }
.detail-info strong { color: #333; }
</style>
