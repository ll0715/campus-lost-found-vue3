<template>
  <Layout>
    <el-card title="个人信息">
      <p>账号：{{ user.userInfo?.username }}</p>
      <p>姓名：{{ user.userInfo?.name }}</p>
      <p>角色：{{ user.userInfo?.role === 'admin' ? '管理员' : '学生' }}</p>
      <p>手机号：{{ user.userInfo?.phone }}</p>
    </el-card>
  </Layout>
</template>

<script setup>
import Layout from '../components/Layout.vue'
import { useUserStore } from '../store/user'

const user = useUserStore()
</script>
