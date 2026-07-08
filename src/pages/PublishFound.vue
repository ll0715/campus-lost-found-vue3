<template>
  <Layout>
    <el-card title="发布拾物招领">
      <el-form :model="form" label-width="100px">
        <el-form-item label="物品名称">
          <el-input v-model="form.title" placeholder="请输入物品名称"></el-input>
        </el-form-item>
        <el-form-item label="物品分类">
          <el-select v-model="form.category" placeholder="请选择分类">
            <el-option label="电子产品" value="电子产品"></el-option>
            <el-option label="学习用品" value="学习用品"></el-option>
            <el-option label="生活用品" value="生活用品"></el-option>
            <el-option label="其他" value="其他"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="拾取地点">
          <el-input v-model="form.foundLocation" placeholder="请输入拾取地点"></el-input>
        </el-form-item>
        <el-form-item label="拾取时间">
          <el-date-picker v-model="form.foundTime" type="datetime" placeholder="请选择拾取时间"></el-date-picker>
        </el-form-item>
        <el-form-item label="物品描述">
          <el-input v-model="form.descr" type="textarea" :rows="4" placeholder="请描述物品特征"></el-input>
        </el-form-item>
        <el-form-item label="联系方式">
          <el-input v-model="form.contact" placeholder="请输入手机号或微信号"></el-input>
        </el-form-item>
        <el-form-item label="物品图片">
          <el-upload
            class="image-uploader"
            :http-request="handleUpload"
            :show-file-list="false"
            :before-upload="beforeUpload"
          >
            <img v-if="form.imgUrl" :src="form.imgUrl" class="uploaded-image" />
            <div v-else class="upload-placeholder">
              <el-icon><Plus /></el-icon>
              <span>点击上传图片</span>
            </div>
          </el-upload>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="submit">提交发布</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </Layout>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import Layout from '../components/Layout.vue'
import { addFoundApi } from '../api/found'
import { uploadApi } from '../api/user'

const router = useRouter()
const form = ref({
  title: '', category: '', foundLocation: '', foundTime: '', descr: '', contact: '', imgUrl: ''
})

const beforeUpload = (file) => {
  if (!file.type.startsWith('image/')) { ElMessage.error('只能上传图片'); return false }
  if (file.size / 1024 / 1024 > 5) { ElMessage.error('图片不能超过5MB'); return false }
  return true
}

const handleUpload = async (options) => {
  const formData = new FormData()
  formData.append('file', options.file)
  try {
    const res = await uploadApi(formData)
    if (res.code === 200) {
      form.value.imgUrl = res.data
      ElMessage.success('上传成功')
    } else {
      ElMessage.error(res.msg || '上传失败')
    }
  } catch (e) {
    ElMessage.error('上传失败')
  }
}

const submit = async () => {
  if (!form.value.title) return ElMessage.warning('请输入物品名称')
  const res = await addFoundApi(form.value)
  if (res.code === 200) { ElMessage.success('发布成功'); router.push('/foundList') }
}
</script>

<style scoped>
.image-uploader { width: 200px; height: 200px; }
.uploaded-image { width: 200px; height: 200px; object-fit: cover; border-radius: 8px; }
.upload-placeholder {
  width: 200px; height: 200px; display: flex; flex-direction: column;
  justify-content: center; align-items: center;
  border: 2px dashed #dcdfe6; border-radius: 8px; cursor: pointer; color: #999;
}
.upload-placeholder:hover { border-color: #409eff; color: #409eff; }
.upload-placeholder .el-icon { font-size: 40px; margin-bottom: 8px; }
</style>
