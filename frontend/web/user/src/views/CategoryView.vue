<script setup>
import { onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getCategories } from '@/api/category'
import { getProducts } from '@/api/product'
import { formatPrice } from '@/types'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()

const categories = ref([])
const products = ref([])
const total = ref(0)
const keyword = ref('')
const categoryId = ref(0)
const sortType = ref(1)
const pageNum = ref(1)
const pageSize = ref(8)

async function loadProducts() {
  try {
    const data = await getProducts({
      keyword: keyword.value,
      categoryId: categoryId.value || undefined,
      sortType: sortType.value,
      pageNum: pageNum.value,
      pageSize: pageSize.value,
    })
    products.value = data.list
    total.value = data.total
  } catch (error) {
    ElMessage.error('商品列表加载失败')
  }
}

async function loadCategories() {
  try {
    categories.value = await getCategories()
  } catch (error) {
    categories.value = []
  }
}

function openProduct(id) {
  router.push(`/product/${id}`)
}

watch([categoryId, sortType, pageNum], loadProducts)

onMounted(async () => {
  await loadCategories()
  await loadProducts()
})
</script>

<template>
  <div class="page">
    <header class="topbar">
      <div class="brand" @click="router.push('/')">
        <span class="logo">青</span>
        <span class="brand-text">青蓝二手<small>校园闲置 · 同校交易</small></span>
      </div>
      <div class="search">
        <el-input v-model="keyword" placeholder="搜索教材、数码、生活好物" clearable @keyup.enter="loadProducts" />
        <el-button type="primary" @click="loadProducts">搜索</el-button>
      </div>
      <div class="actions">
        <el-button type="primary" @click="router.push('/publish')">发布闲置</el-button>
        <span class="user">{{ userStore.nickname }}</span>
      </div>
    </header>

    <main class="content">
      <h1 class="page-title">商品分类</h1>
      <p class="page-subtitle">按分类发现同校同学的好物，当面验货更放心</p>

      <div class="category-bar">
        <button :class="['chip', { active: categoryId === 0 }]" @click="categoryId = 0">全部闲置</button>
        <button
          v-for="item in categories"
          :key="item.id"
          :class="['chip', { active: categoryId === item.id }]"
          @click="categoryId = item.id"
        >
          {{ item.name }}
        </button>
      </div>

      <div class="sort-bar">
        <span>共 {{ total }} 件闲置好物</span>
        <div>
          <button :class="['sort', { active: sortType === 1 }]" @click="sortType = 1">综合推荐</button>
          <button :class="['sort', { active: sortType === 2 }]" @click="sortType = 2">最新发布</button>
          <button :class="['sort', { active: sortType === 3 }]" @click="sortType = 3">价格最低</button>
        </div>
      </div>

      <div v-if="products.length" class="grid">
        <el-card v-for="item in products" :key="item.id" shadow="hover" class="product-card" @click="openProduct(item.id)">
          <img :src="item.cover" class="cover" :alt="item.title" />
          <div class="title">{{ item.title }}</div>
          <div class="price">{{ formatPrice(item.priceFen) }}</div>
          <div class="meta">{{ item.condition }} · {{ item.sellerName }} · {{ item.timeText }}</div>
        </el-card>
      </div>
      <el-empty v-else description="该分类下暂无闲置商品" />

      <div class="pagination">
        <el-pagination
          v-model:current-page="pageNum"
          :page-size="pageSize"
          :total="total"
          layout="prev, pager, next"
          background
        />
      </div>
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
.search { display: flex; gap: 10px; width: 520px; }
.actions { display: flex; align-items: center; gap: 16px; }
.user { color: #455a6e; font-size: 14px; }
.content { width: 1344px; margin: 0 auto; padding: 32px 0 48px; }
.category-bar { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 24px; }
.chip { border: 1px solid #e6f0f7; background: #f7fafd; color: #455a6e; border-radius: 16px; padding: 8px 18px; cursor: pointer; font-size: 13px; }
.chip.active { background: #1b8a80; border-color: #1b8a80; color: #fff; }
.sort-bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; color: #5e7183; font-size: 13px; }
.sort { border: 0; background: transparent; color: #5e7183; margin-left: 16px; cursor: pointer; padding: 6px 12px; }
.sort.active { color: #1b8a80; font-weight: 600; }
.grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
.product-card { cursor: pointer; }
.cover { width: 100%; height: 180px; object-fit: cover; border-radius: 12px; background: #f4f9fc; }
.title { margin-top: 12px; font-size: 14px; color: #1b2a3b; font-weight: 600; line-height: 1.4; }
.price { margin-top: 8px; color: #e05d3a; font-size: 18px; font-weight: 700; }
.meta { margin-top: 6px; color: #8a9bab; font-size: 12px; }
.pagination { display: flex; justify-content: center; margin-top: 32px; }
</style>
