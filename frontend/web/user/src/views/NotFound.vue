<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <div class="not-found">
    <div class="code">404</div>
    <h1>页面走丢了</h1>
    <p>你访问的页面不存在或已被移除。</p>
    <el-button type="primary" @click="router.push('/')">返回闲置首页</el-button>
  </div>
</template>

<style scoped>
.not-found {
  width: 1440px;
  height: 1024px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #fff;
}
.code {
  font-size: 96px;
  font-weight: 700;
  color: #1b8a80;
  line-height: 1;
}
h1 {
  margin: 16px 0 8px;
  color: #1b2a3b;
}
p {
  margin: 0 0 24px;
  color: #5e7183;
}
</style>
