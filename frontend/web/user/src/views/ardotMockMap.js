export const priceText = (fen) => `¥${Number(fen || 0) / 100}`

export const HOME_TITLES = [
  '高等数学 同济第七版 教材',
  'iPad Air 5 64G 深空灰',
  '米家护眼台灯 Pro',
  '优衣库摇粒绒外套 M 码',
  '迪卡侬羽毛球拍一对',
  '罗技 M590 静音鼠标',
  '桌面双层收纳架 免安装',
  '26 寸通勤自行车 带车锁',
]

export const TITLES = [
  '考研英语真题解析 全新未拆封',
  'iPad Air 5 64G 深空灰 含笔',
  '米家护眼台灯 Pro 宿舍必备',
  '优衣库摇粒绒外套 M 码 米白',
  '迪卡侬羽毛球拍一对 送球三个',
  '罗技 M590 静音无线鼠标',
  '桌面双层收纳架 免安装',
  '26 寸通勤自行车 带车锁',
]

export const PRICES = ['¥32', '¥2680', '¥65', '¥89', '¥55', '¥59', '¥35', '¥260']

export const TIME_META = [
  '9 成新 · 陈同学 · 2 小时前',
  '95 新 · 王同学 · 1 小时前',
  '8 成新 · 李同学 · 3 小时前',
  '9 成新 · 周同学 · 5 小时前',
  '7 成新 · 郑同学 · 6 小时前',
  '9 成新 · 冯同学 · 8 小时前',
  '8 成新 · 苏同学 · 昨天',
  '8 成新 · 何同学 · 昨天',
]

export const PICKUP_META = [
  '9 成新 · 陈同学 · 宿舍自提',
  '95 新 · 王同学 · 图书馆面交',
  '8 成新 · 李同学 · 宿舍自提',
  '9 成新 · 周同学 · 可快递',
  '7 成新 · 郑同学 · 体育馆面交',
  '9 成新 · 冯同学 · 可快递',
  '8 成新 · 苏同学 · 宿舍自提',
  '8 成新 · 何同学 · 南门自提',
]

export const PROFILE_STATS = [
  '9 成新 · 浏览 126 · 收藏 8 · 2 小时前发布',
  '95 新 · 浏览 203 · 收藏 12 · 1 小时前发布',
  '8 成新 · 浏览 88 · 收藏 5 · 3 小时前发布',
  '8 成新 · 浏览 42 · 收藏 3 · 昨天发布',
]

export const PROFILE_TITLES = [TITLES[0], TITLES[1], TITLES[2], TITLES[6]]

export function buildProductMaps(list, titles = TITLES, prices = PRICES, metas = TIME_META) {
  const map = {}
  list.forEach((product, index) => {
    if (titles[index]) map[titles[index]] = product.title
    if (prices[index]) map[prices[index]] = priceText(product.priceFen)
    const meta = metas[index]
    if (meta) {
      map[meta] = `${product.condition || '9 成新'} · ${product.sellerName || '同学'} · ${product.timeText || product.location || ''}`
    }
  })
  return map
}
