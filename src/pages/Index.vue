<template>
  <div class="home-page">
    <!-- 顶部导航栏 -->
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
              <el-dropdown-item @click="router.push('/my')">个人中心</el-dropdown-item>
              <el-dropdown-item divided @click="logout">退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>

    <!-- 左侧菜单 + 右侧内容 -->
    <div class="main-container">
      <div class="sidebar">
        <el-menu :default-active="'/index'" router class="sidebar-menu">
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

      <div class="page-content">
        <!-- 欢迎横幅 -->
        <div class="hero-banner">
          <div class="hero-text">
            <h1>欢迎使用校园失物招领平台</h1>
            <p>快速发布、智能匹配、高效找回</p>
            <div class="hero-buttons">
              <el-button type="primary" size="large" @click="router.push('/publishLost')">发布失物</el-button>
              <el-button size="large" @click="router.push('/publishFound')">发布拾物</el-button>
            </div>
          </div>
          <div class="hero-image">
            <div class="hero-circle"></div>
          </div>
        </div>

        <!-- 统计卡片 -->
        <div class="stats-row">
          <div class="stat-card" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%)">
            <div class="stat-icon"><el-icon :size="32"><Warning /></el-icon></div>
            <div class="stat-info">
              <div class="stat-num">{{ lostTotal }}</div>
              <div class="stat-label">失物总数</div>
            </div>
          </div>
          <div class="stat-card" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%)">
            <div class="stat-icon"><el-icon :size="32"><CircleCheck /></el-icon></div>
            <div class="stat-info">
              <div class="stat-num">{{ foundTotal }}</div>
              <div class="stat-label">拾物总数</div>
            </div>
          </div>
          <div class="stat-card" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)">
            <div class="stat-icon"><el-icon :size="32"><User /></el-icon></div>
            <div class="stat-info">
              <div class="stat-num">{{ userTotal }}</div>
              <div class="stat-label">注册用户</div>
            </div>
          </div>
        </div>

        <!-- 公告通知 -->
        <div class="section" v-if="noticeList.length > 0">
          <div class="section-header">
            <h2>系统公告</h2>
          </div>
          <div class="notice-list">
            <div class="notice-item" v-for="item in noticeList" :key="item.id">
              <div class="notice-icon"><el-icon :size="20"><Bell /></el-icon></div>
              <div class="notice-content">
                <div class="notice-title">{{ item.title }}</div>
                <div class="notice-text">{{ item.content }}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- 失物信息 -->
        <div class="section">
          <div class="section-header">
            <h2>失物信息</h2>
            <el-button type="primary" link @click="router.push('/lostList')">查看更多</el-button>
          </div>
          <div class="item-grid">
            <div class="item-card" v-for="item in lostList" :key="item.id" @click="router.push('/lostList')">
              <div class="item-image">
                <img v-if="item.imgUrl" :src="item.imgUrl" />
                <div v-else class="no-image">暂无图片</div>
              </div>
              <div class="item-body">
                <h4>{{ item.title }}</h4>
                <div class="item-meta">
                  <el-tag size="small" type="warning">{{ item.category }}</el-tag>
                  <span class="item-location">{{ item.lostLocation }}</span>
                </div>
                <div class="item-contact">联系方式：{{ item.contact }}</div>
              </div>
            </div>
          </div>
          <div class="empty-tip" v-if="lostList.length === 0">暂无失物信息</div>
        </div>

        <!-- 拾物信息 -->
        <div class="section">
          <div class="section-header">
            <h2>拾物信息</h2>
            <el-button type="primary" link @click="router.push('/foundList')">查看更多</el-button>
          </div>
          <div class="item-grid">
            <div class="item-card" v-for="item in foundList" :key="item.id" @click="router.push('/foundList')">
              <div class="item-image">
                <img v-if="item.imgUrl" :src="item.imgUrl" />
                <div v-else class="no-image">暂无图片</div>
              </div>
              <div class="item-body">
                <h4>{{ item.title }}</h4>
                <div class="item-meta">
                  <el-tag size="small" type="success">{{ item.category }}</el-tag>
                  <span class="item-location">{{ item.foundLocation }}</span>
                </div>
                <div class="item-contact">联系方式：{{ item.contact }}</div>
              </div>
            </div>
          </div>
          <div class="empty-tip" v-if="foundList.length === 0">暂无拾物信息</div>
        </div>

        <!-- 底部 -->
        <div class="footer">
          <p>校园失物招领系统 © 2026</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getLostPageApi } from '@/api/lost'
import { getFoundPageApi } from '@/api/found'
import { getUserPageApi } from '@/api/user'
import { getNoticePageApi } from '@/api/notice'
import { useUserStore } from '@/store/user'
import { ElMessage } from 'element-plus'
import { Bell, ChatDotRound, ArrowDown, Edit, EditPen, Search, User, Setting, Warning, CircleCheck, HomeFilled } from '@element-plus/icons-vue'

const router = useRouter()
const userStore = useUserStore()

const lostList = ref([])
const foundList = ref([])
const noticeList = ref([])
const lostTotal = ref(0)
const foundTotal = ref(0)
const userTotal = ref(0)

const loadData = async () => {
  try {
    const lostRes = await getLostPageApi(1, 6)
    if (lostRes.code === 200) {
      lostList.value = lostRes.data.records
      lostTotal.value = lostRes.data.total
    }
    const foundRes = await getFoundPageApi(1, 6)
    if (foundRes.code === 200) {
      foundList.value = foundRes.data.records
      foundTotal.value = foundRes.data.total
    }
    const userRes = await getUserPageApi(1, 1)
    if (userRes.code === 200) {
      userTotal.value = userRes.data.total
    }
    const noticeRes = await getNoticePageApi(1, 5)
    if (noticeRes.code === 200) {
      noticeList.value = noticeRes.data.records
    }
  } catch (err) {
    console.error(err)
  }
}

const logout = () => {
  userStore.logout()
  ElMessage.success('已退出登录')
  router.push('/login')
}

onMounted(loadData)
</script>

<style scoped>
.home-page { min-height: 100vh; background: #f0f2f5; }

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
.page-content { flex: 1; margin-left: 200px; padding: 20px; }

/* 横幅 */
.hero-banner {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16px; padding: 40px; display: flex; align-items: center;
  justify-content: space-between; margin-bottom: 24px; color: #fff;
  position: relative; overflow: hidden;
}
.hero-text h1 { font-size: 28px; margin-bottom: 12px; }
.hero-text p { font-size: 16px; opacity: 0.9; margin-bottom: 24px; }
.hero-buttons { display: flex; gap: 12px; }
.hero-buttons .el-button--primary { background: #fff; color: #667eea; border: none; }
.hero-buttons .el-button--primary:hover { background: #f0f0f0; }
.hero-buttons .el-button:not(.el-button--primary) {
  background: transparent; color: #fff; border: 2px solid rgba(255,255,255,0.6);
}
.hero-circle {
  width: 200px; height: 200px; border-radius: 50%;
  background: rgba(255,255,255,0.15); position: relative;
}

/* 统计卡片 */
.stats-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-bottom: 24px; }
.stat-card {
  border-radius: 12px; padding: 24px; color: #fff;
  display: flex; align-items: center; gap: 20px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}
.stat-icon {
  width: 56px; height: 56px; background: rgba(255,255,255,0.25);
  border-radius: 12px; display: flex; align-items: center; justify-content: center;
}
.stat-num { font-size: 28px; font-weight: 700; }
.stat-label { font-size: 14px; opacity: 0.9; }

/* 区块 */
.section { margin-bottom: 24px; }
.section-header {
  display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;
}
.section-header h2 { margin: 0; font-size: 20px; color: #333; }

/* 卡片网格 */
.item-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px; }
.item-card {
  background: #fff; border-radius: 12px; overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06); cursor: pointer;
  transition: all 0.3s;
}
.item-card:hover { transform: translateY(-4px); box-shadow: 0 8px 24px rgba(0,0,0,0.12); }
.item-image { height: 160px; background: #f5f7fa; display: flex; align-items: center; justify-content: center; }
.item-image img { width: 100%; height: 100%; object-fit: cover; }
.no-image { color: #c0c4cc; font-size: 14px; }
.item-body { padding: 16px; }
.item-body h4 { margin: 0 0 8px; font-size: 16px; color: #333; }
.item-meta { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
.item-location { color: #909399; font-size: 13px; }
.item-contact { color: #606266; font-size: 13px; }
.empty-tip { text-align: center; color: #909399; padding: 40px; background: #fff; border-radius: 12px; }

/* 公告 */
.notice-list { display: flex; flex-direction: column; gap: 12px; }
.notice-item {
  display: flex; align-items: flex-start; gap: 12px; padding: 16px;
  background: #fff; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  border-left: 4px solid #409eff;
}
.notice-icon {
  width: 40px; height: 40px; background: #ecf5ff; color: #409eff;
  border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.notice-title { font-size: 15px; font-weight: 600; color: #333; margin-bottom: 4px; }
.notice-text { font-size: 13px; color: #606266; line-height: 1.6; }

/* 底部 */
.footer { text-align: center; color: #909399; padding: 20px; font-size: 13px; }
</style>
