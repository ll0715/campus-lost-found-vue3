<template>
  <div class="info-card" @click="$emit('click')">
    <div class="card-image">
      <img v-if="item.imgUrl" :src="item.imgUrl" />
      <div v-else class="no-image">暂无图片</div>
    </div>
    <div class="card-body">
      <h3 class="card-title">{{ item.title }}</h3>
      <div class="card-tags">
        <el-tag size="small" :type="tagType">{{ item.category }}</el-tag>
      </div>
      <div class="card-info">
        <p><el-icon><Location /></el-icon>{{ item.lostLocation || item.foundLocation }}</p>
        <p><el-icon><Phone /></el-icon>{{ item.contact }}</p>
      </div>
      <div class="card-desc">{{ item.descr }}</div>
      <div class="card-footer">
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { Location, Phone } from '@element-plus/icons-vue'

const props = defineProps(['item', 'type'])

const tagType = computed(() => {
  if (props.type === 'lost') return 'warning'
  return 'success'
})
</script>

<style scoped>
.info-card {
  background: #fff; border-radius: 12px; overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  transition: all 0.3s; cursor: pointer;
}
.info-card:hover { transform: translateY(-4px); box-shadow: 0 8px 24px rgba(0,0,0,0.12); }
.card-image { height: 160px; background: #f5f7fa; display: flex; align-items: center; justify-content: center; }
.card-image img { width: 100%; height: 100%; object-fit: cover; }
.no-image { color: #c0c4cc; font-size: 14px; }
.card-body { padding: 16px; }
.card-title { margin: 0 0 8px; font-size: 16px; color: #333; }
.card-tags { margin-bottom: 8px; }
.card-info { margin-bottom: 8px; }
.card-info p { margin: 4px 0; font-size: 13px; color: #606266; display: flex; align-items: center; gap: 4px; }
.card-desc {
  font-size: 13px; color: #909399; line-height: 1.5;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.card-footer { margin-top: 12px; display: flex; gap: 8px; }
</style>
