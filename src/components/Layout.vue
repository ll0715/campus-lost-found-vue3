<template>
  <div class="layout">
    <div class="top-nav">
      <div class="nav-left">
        <span class="logo">校园失物招领系统</span>
      </div>
      <div class="nav-right">
        <el-badge :value="3" :max="99" class="nav-badge">
          <el-icon :size="20" class="nav-icon"><Bell /></el-icon>
        </el-badge>
        <el-badge :value="2" :max="99" class="nav-badge">
          <el-icon :size="20" class="nav-icon"><ChatDotRound /></el-icon>
        </el-badge>
        <el-dropdown trigger="click">
          <div class="user-avatar">
            <el-avatar :size="36" src="" />
            <span class="user-name">{{ userStore.userInfo?.name || '用户' }}</span>
            <el-icon><ArrowDown /></el-icon>
          </div>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item @click="goTo('/my')">个人中心</el-dropdown-item>
              <el-dropdown-item divided @click="logout">退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>

    <div class="main-container">
      <div class="sidebar">
        <el-menu :default-active="activeMenu" router class="sidebar-menu">
          <el-menu-item index="/index">
            <el-icon><HomeFilled /></el-icon>
            <span>首页</span>
          </el-menu-item>
          <el-menu-item index="/publishLost">
            <el-icon><Edit /></el-icon>
            <span>发布失物</span>
          </el-menu-item>
          <el-menu-item index="/publishFound">
            <el-icon><EditPen /></el-icon>
            <span>发布拾物</span>
          </el-menu-item>
          <el-sub-menu index="search-group">
            <template #title>
              <el-icon><Search /></el-icon>
              <span>查找物品</span>
            </template>
            <el-menu-item index="/lostList">查找失物</el-menu-item>
            <el-menu-item index="/foundList">查找拾物</el-menu-item>
          </el-sub-menu>
          <el-menu-item index="/my">
            <el-icon><User /></el-icon>
            <span>个人中心</span>
          </el-menu-item>
          <template v-if="userStore.userInfo?.role === 'admin'">
            <el-sub-menu index="admin-group">
              <template #title>
                <el-icon><Setting /></el-icon>
                <span>后台管理</span>
              </template>
              <el-menu-item index="/admin/user">用户管理</el-menu-item>
              <el-menu-item index="/admin/audit">信息审核</el-menu-item>
              <el-menu-item index="/admin/notice">公告管理</el-menu-item>
            </el-sub-menu>
          </template>
        </el-menu>
      </div>
      <div class="page-container">
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '../store/user'
import { ElMessage } from 'element-plus'
import { Bell, ChatDotRound, ArrowDown, Edit, EditPen, Search, User, Setting, HomeFilled } from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()
const activeMenu = computed(() => route.path)

const goTo = (path) => { router.push(path) }
const logout = () => {
  userStore.logout()
  ElMessage.success('已退出登录')
  router.push('/login')
}
</script>

<style scoped>
.layout { min-height: 100vh; background: #f0f2f5; }
.top-nav {
  height: 60px; background: linear-gradient(90deg, #4a90e2, #357abd);
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 24px; color: #fff; position: fixed; top: 0; left: 0; right: 0;
  z-index: 100; box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}
.logo { font-size: 20px; font-weight: 600; letter-spacing: 1px; }
.nav-right { display: flex; align-items: center; gap: 20px; }
.nav-badge { cursor: pointer; }
.nav-icon { color: #fff; cursor: pointer; }
.user-avatar { display: flex; align-items: center; gap: 8px; cursor: pointer; color: #fff; }
.user-name { font-size: 14px; }
.main-container { display: flex; padding-top: 60px; min-height: 100vh; }
.sidebar {
  width: 200px; background: #fff; box-shadow: 2px 0 8px rgba(0,0,0,0.05);
  position: fixed; top: 60px; left: 0; bottom: 0; overflow-y: auto;
}
.sidebar-menu { border-right: none; height: 100%; }
.page-container { flex: 1; margin-left: 200px; padding: 20px; }
</style>
