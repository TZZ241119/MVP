<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { deleteProduct, getProducts, offlineProduct } from '@/api/product'
import { formatPrice } from '@/types'

const router = useRouter()
const list = ref([])

async function load() {
  try {
    const data = await getProducts({ mine: 1, pageNum: 1, pageSize: 20 })
    list.value = data.list
  } catch (error) {
    ElMessage.error('我的闲置加载失败')
  }
}

async function offline(id) {
  await ElMessageBox.confirm('确认下架这件闲置吗？', '提示', { type: 'warning' })
  await offlineProduct(id)
  ElMessage.success('已下架')
  await load()
}

async function remove(id) {
  await ElMessageBox.confirm('删除后不可恢复，确认删除吗？', '提示', { type: 'warning' })
  await deleteProduct(id)
  ElMessage.success('已删除')
  await load()
}

onMounted(load)
</script>

<template>
  <div class="page">
    <header class="topbar">
      <div class="brand" @click="router.push('/')">
        <span class="logo">青</span>
        <span class="brand-text">青蓝二手<small>校园闲置 · 同校交易</small></span>
      </div>
      <el-button type="primary" @click="router.push('/publish')">发布闲置</el-button>
    </header>

    <main class="content">
      <h1 class="page-title">我的闲置</h1>
      <p class="page-subtitle">当前 {{ list.length }} 件在售，可随时查看详情、下架或删除</p>

      <div v-if="list.length" class="list">
        <div v-for="item in list" :key="item.id" class="row">
          <img :src="item.cover" class="cover" :alt="item.title" />
          <div class="info">
            <div class="title">{{ item.title }}</div>
            <div class="stats">
              {{ item.condition }} · 浏览 {{ item.viewCount }} · 收藏 {{ item.favoriteCount }} · {{ item.timeText }}
            </div>
          </div>
          <div class="price">{{ formatPrice(item.priceFen) }}</div>
          <el-tag :type="item.status === 1 ? 'success' : 'info'">
            {{ item.status === 1 ? '在售' : '已下架' }}
          </el-tag>
          <div class="ops">
            <el-button link type="primary" @click="router.push(`/product/${item.id}`)">查看详情</el-button>
            <el-button link type="warning" :disabled="item.status !== 1" @click="offline(item.id)">下架</el-button>
            <el-button link type="danger" @click="remove(item.id)">删除</el-button>
          </div>
        </div>
      </div>
      <el-empty v-else description="还没有发布闲置" />
    </main>
  </div>
</template>

<style scoped>
.page { width: 1440px; min-height: 1024px; background: #fff; }
.topbar { height: 72px; display: flex; align-items: center; justify-content: space-between; padding: 0 48px; border-bottom: 1px solid #e6f0f7; }
.brand { display: flex; align-items: center; gap: 10px; cursor: pointer; }
.logo { width: 36px; height: 36px; border-radius: 10px; background: #1b8a80; color: #fff; display: grid; place-items: center; font-weight: 700; }
.brand-text { display: flex; flex-direction: column; font-weight: 700; color: #1b2a3b; line-height: 1.1; }
.brand-text small { font-size: 10px; font-weight: 400; color: #5e7183; margin-top: 3px; }
.content { width: 1344px; margin: 0 auto; padding: 32px 0 48px; }
.list { display: flex; flex-direction: column; gap: 14px; }
.row { display: flex; align-items: center; gap: 20px; padding: 14px; border: 1px solid #e6f0f7; border-radius: 16px; }
.cover { width: 120px; height: 92px; object-fit: cover; border-radius: 10px; background: #f4f9fc; }
.info { flex: 1; }
.title { font-size: 15px; font-weight: 600; color: #1b2a3b; }
.stats { margin-top: 8px; color: #8a9bab; font-size: 12px; }
.price { width: 120px; color: #e05d3a; font-size: 18px; font-weight: 700; }
.ops { display: flex; gap: 4px; }
</style>
