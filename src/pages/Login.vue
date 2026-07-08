<template>
  <div class="login-container">
    <div class="login-card">
      <h2 class="title">校园失物招领系统</h2>
      <div class="form-item">
        <label>账号</label>
        <el-input v-model="username" placeholder="请输入账号"></el-input>
      </div>
      <div class="form-item">
        <label>密码</label>
        <el-input v-model="password" type="password" placeholder="请输入密码"></el-input>
      </div>
      <el-button class="login-btn" type="primary" @click="handleLogin">登录</el-button>
      <div class="register-link">
        还没有账号？<a @click="showRegister = true">立即注册</a>
      </div>
    </div>

    <el-dialog v-model="showRegister" title="用户注册" width="400px" :close-on-click-modal="false">
      <el-form :model="registerForm" label-width="80px">
        <el-form-item label="账号">
          <el-input v-model="registerForm.username" placeholder="请输入账号"></el-input>
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="registerForm.password" type="password" placeholder="请输入密码"></el-input>
        </el-form-item>
        <el-form-item label="姓名">
          <el-input v-model="registerForm.name" placeholder="请输入姓名"></el-input>
        </el-form-item>
        <el-form-item label="手机">
          <el-input v-model="registerForm.phone" placeholder="请输入手机号"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showRegister = false">取消</el-button>
        <el-button type="primary" @click="handleRegister">注册</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { loginApi, registerApi } from '@/api/user'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/store/user'

const router = useRouter()
const userStore = useUserStore()

const username = ref('')
const password = ref('')
const showRegister = ref(false)
const registerForm = reactive({
  username: '',
  password: '',
  name: '',
  phone: ''
})

const handleLogin = async () => {
  if (!username.value || !password.value) {
    return ElMessage.warning('账号密码不能为空')
  }
  const res = await loginApi({
    username: username.value,
    password: password.value
  })
  if (res.code === 200) {
    userStore.setUser(res.data)
    ElMessage.success('登录成功')
    router.push('/')
  } else {
    ElMessage.error(res.msg || '账号或密码错误')
  }
}

const handleRegister = async () => {
  if (!registerForm.username || !registerForm.password) {
    return ElMessage.warning('账号和密码不能为空')
  }
  const res = await registerApi(registerForm)
  if (res.code === 200) {
    ElMessage.success('注册成功，请登录')
    showRegister.value = false
    registerForm.username = ''
    registerForm.password = ''
    registerForm.name = ''
    registerForm.phone = ''
  } else {
    ElMessage.error(res.msg || '注册失败')
  }
}
</script>

<style scoped>
.login-container {
  width: 100vw;
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0;
}
.login-card {
  width: 380px;
  padding: 40px 35px;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
}
.title {
  text-align: center;
  color: #333;
  margin: 0 0 30px;
  font-size: 24px;
  font-weight: 600;
}
.form-item { margin-bottom: 22px; }
.form-item label { display: block; color: #555; margin-bottom: 8px; font-size: 15px; }
:deep(.el-input__wrapper) { box-shadow: none !important; padding: 0 !important; }
:deep(.el-input__inner) {
  height: 42px; border-radius: 8px; border: 1px solid #ddd;
  transition: all 0.3s ease; padding: 0 14px;
}
:deep(.el-input__inner:focus) {
  border-color: #667eea; box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.2);
}
.login-btn {
  width: 100%; height: 44px; border-radius: 8px;
  background: linear-gradient(90deg, #667eea, #764ba2);
  border: none; font-size: 16px; font-weight: 500;
  transition: all 0.3s ease; margin-top: 10px;
}
.login-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(102, 126, 234, 0.35);
}
.register-link { text-align: center; margin-top: 16px; font-size: 14px; color: #888; }
.register-link a { color: #667eea; cursor: pointer; text-decoration: none; }
.register-link a:hover { text-decoration: underline; }
</style>
