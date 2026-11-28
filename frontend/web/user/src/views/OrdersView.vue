<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { cancelOrder, confirmOrder, getOrders } from '@/api/order'
import { formatPrice } from '@/types'

const router = useRouter()
const status = ref('')
const list = ref([])

const tabs = [
  { value: '', label: '全部订单' },
  { value: 0, label: '待面交' },
  { value: 1, label: '交易中' },
  { value: 2, label: '已完成' },
  { value: 3, label: '已取消' },
]

async function load() {
  try {
    const data = await getOrders({ status: status.value || undefined, pageNum: 1, pageSize: 20 })
    list.value = data.list
  } catch (error) {
    ElMessage.error('订单加载失败')
  }
}

async function confirm(id) {
  await confirmOrder(id)
  ElMessage.success('已确认收货')
  await load()
}

async function cancel(id) {
  await ElMessageBox.confirm('确认取消这笔订单吗？', '提示', { type: 'warning' })
  await cancelOrder(id)
  ElMessage.success('订单已取消')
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
      <el-button @click="router.push('/')">返回首页</el-button>
    </header>

    <main class="content">
      <h1 class="page-title">我的订单</h1>
      <p class="page-subtitle">同校面交与快递订单统一管理</p>

      <div class="tabs">
        <button v-for="tab in tabs" :key="tab.label" :class="['tab', { active: status === tab.value }]" @click="status = tab.value; load()">
          {{ tab.label }}
        </button>
      </div>

      <div v-if="list.length" class="list">
        <div v-for="item in list" :key="item.id" class="order">
          <div class="order-head">
            <span>订单号 {{ item.orderNo }}</span>
            <span class="time">{{ item.createTime }}</span>
            <el-tag :type="item.status === 2 ? 'success' : item.status === 3 ? 'info' : 'warning'">{{ item.statusText }}</el-tag>
          </div>
          <div class="order-body">
            <div class="title">{{ item.productTitle }}</div>
            <div class="detail">交易方式：{{ item.dealType === 1 ? '校内自提' : '快递' }} · {{ item.meetLocation }}</div>
          </div>
          <div class="order-foot">
            <span class="price">{{ formatPrice(item.priceFen) }}</span>
            <div>
              <el-button v-if="item.status === 0" type="primary" size="small" @click="confirm(item.id)">确认收货</el-button>
              <el-button v-if="item.status < 2" size="small" @click="cancel(item.id)">取消订单</el-button>
              <el-button size="small" @click="router.push(`/product/${item.productId}`)">查看商品</el-button>
            </div>
          </div>
        </div>
      </div>
      <el-empty v-else description="暂无订单" />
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
.tabs { display: flex; gap: 8px; margin-bottom: 20px; }
.tab { border: 1px solid #e6f0f7; background: #f7fafd; color: #455a6e; border-radius: 16px; padding: 8px 18px; cursor: pointer; font-size: 13px; }
.tab.active { background: #1b8a80; border-color: #1b8a80; color: #fff; }
.list { display: flex; flex-direction: column; gap: 16px; }
.order { border: 1px solid #e6f0f7; border-radius: 16px; overflow: hidden; }
.order-head { display: flex; align-items: center; gap: 16px; padding: 12px 16px; background: #f7fafd; color: #5e7183; font-size: 12px; }
.order-head .time { flex: 1; }
.order-body { padding: 16px; }
.title { font-size: 16px; font-weight: 600; color: #1b2a3b; }
.detail { margin-top: 8px; color: #8a9bab; font-size: 13px; }
.order-foot { display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; }
.price { color: #e05d3a; font-size: 20px; font-weight: 700; }
</style>
