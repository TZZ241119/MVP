import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const html = fs.readFileSync(path.join(root, 'ardot-export/index.html'), 'utf8')

const frames = [
  { id: '2:1', view: 'HomeView', logic: 'HomeLogic' },
  { id: '2:165', view: 'LoginView', logic: 'LoginLogic' },
  { id: '2:229', view: 'RegisterView', logic: 'RegisterLogic' },
  { id: '2:301', view: 'SquareView', logic: 'SquareLogic' },
  { id: '2:411', view: 'DetailView', logic: 'DetailLogic' },
  { id: '2:503', view: 'PublishView', logic: 'PublishLogic' },
  { id: '2:590', view: 'FavoritesView', logic: 'FavoritesLogic' },
  { id: '2:694', view: 'ProfileView', logic: 'ProfileLogic' },
]

function extractFrame(id) {
  const start = html.indexOf(`<div class="layer0" id="${id}"`)
  if (start < 0) throw new Error(`frame ${id} not found`)
  let depth = 0
  for (let i = start; i < html.length; ) {
    const open = html.indexOf('<div', i)
    const close = html.indexOf('</div>', i)
    if (close < 0) break
    if (open >= 0 && open < close) {
      depth++
      i = open + 4
    } else {
      depth--
      i = close + 6
      if (depth === 0) return html.slice(start, i)
    }
  }
  throw new Error(`frame ${id} is not closed`)
}

const styles = [...html.matchAll(/<style>([\s\S]*?)<\/style>/g)]
  .map((m) => m[1])
  .join('\n')
  .replace(/url\(['"]?assets\/([^'")]+)['"]?\)/g, "url('../assets/ardot/$1')")

const defsMatch = html.match(/<svg style="position:absolute;width:0;height:0;overflow:hidden">[\s\S]*?<\/svg>/)
if (!defsMatch) throw new Error('svg defs not found')

const assetDir = path.join(root, 'src/assets/ardot')
fs.mkdirSync(assetDir, { recursive: true })
for (const file of fs.readdirSync(path.join(root, 'ardot-export/assets'))) {
  const src = path.join(root, 'ardot-export/assets', file)
  if (fs.statSync(src).isDirectory()) {
    fs.mkdirSync(path.join(assetDir, file), { recursive: true })
    for (const inner of fs.readdirSync(src)) {
      fs.copyFileSync(path.join(src, inner), path.join(assetDir, file, inner))
    }
  } else {
    fs.copyFileSync(src, path.join(assetDir, file))
  }
}

fs.mkdirSync(path.join(root, 'src/styles'), { recursive: true })
fs.writeFileSync(
  path.join(root, 'src/styles/ardot.css'),
  `${styles}\n\n/* Ardot 导出的字体子集按 PUA 编码；动态文本改用系统中文字体以保证可读 */\n[data-pagx-text-part] {\n  font-family: 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif !important;\n}\n`,
)

fs.mkdirSync(path.join(root, 'src/components'), { recursive: true })
fs.writeFileSync(
  path.join(root, 'src/components/ArdotDefs.vue'),
  `<template>\n  ${defsMatch[0]}\n</template>\n`,
)

const inputMap = [
  ['请输入学号或昵称', 'text', 'username'],
  ['请输入学号或校园邮箱', 'text', 'username'],
  ['请输入 6-16 位密码', 'password', 'password'],
  ['请再次输入密码', 'password', 'confirmPassword'],
  ['给自己取个昵称，2-12 个字', 'text', 'nickname'],
  ['搜索教材、数码、生活好物', 'text', 'keyword'],
  ['在收藏里搜索', 'text', 'keyword'],
  ['搜索我的闲置或收藏', 'text', 'keyword'],
  ['例如：考研英语真题解析 全新未拆封', 'text', 'title'],
  ['例如：去年 9 月购入，9 成新，答案册和笔记都在，东区宿舍楼下自提。', 'textarea', 'description'],
  ['留下你的问题，例如：可以便宜一点吗？可以约在教学楼当面看货吗？', 'textarea', 'message'],
  ['请选择分类', 'select', 'categoryId'],
  ['0.00', 'number', 'price'],
]

function transformMarkup(markup) {
  let out = markup
  for (const [placeholder, type, field] of inputMap) {
    const pattern = new RegExp(
      `<div class="div1" data-pagx-text="${escapeRegExp(placeholder)}"[\\s\\S]*?<\\/div>`,
      'g',
    )
    let tag
    if (type === 'textarea') {
      tag = `<textarea class="ardot-input ardot-textarea" v-model="logic.form.${field}" placeholder="${placeholder}"></textarea>`
    } else if (type === 'select') {
      tag = `<select class="ardot-input" v-model="logic.form.${field}"><option value="">请选择分类</option><option v-for="category in logic.categories" :key="category.id" :value="category.id">{{ category.name }}</option></select>`
    } else if (type === 'number') {
      tag = `<input class="ardot-input" type="number" min="0" step="0.01" v-model="logic.form.${field}" placeholder="${placeholder}" />`
    } else {
      tag = `<input class="ardot-input" type="${type}" v-model="logic.form.${field}" placeholder="${placeholder}" />`
    }
    out = out.replace(pattern, tag)
  }

  out = out.replace(/<div class="div1" data-pagx-text="([^"]*)"([^>]*)>([\s\S]*?)<\/div>/g, (full, text, attrs, inner) => {
    const jsText = text.replace(/&#10;/g, '\n')
    const expr = JSON.stringify(jsText)
    const firstSpan = inner.match(/<span[^>]*>/)
    if (!firstSpan) return `${full.replace(inner, `{{ text(${expr}) }}`)}`
    return `<div class="div1" data-pagx-text="${text}"${attrs}>${firstSpan[0]}{{
      text(${expr})
    }}</span></div>`
  })
  return out
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

fs.mkdirSync(path.join(root, 'src/views'), { recursive: true })
for (const frame of frames) {
  const markup = transformMarkup(extractFrame(frame.id))
  const sfc = `<script setup>
import { onMounted, ref } from 'vue'
import { use${frame.logic} } from './${frame.logic}.js'

const logic = use${frame.logic}()
const root = ref(null)
const { text } = logic

onMounted(() => logic.mount(root.value))
</script>

<template>
  <div ref="root" class="ardot-page" data-ardot-frame="${frame.id}">
${markup}
  </div>
</template>
`
  fs.writeFileSync(path.join(root, `src/views/${frame.view}.vue`), sfc)
  console.log(`generated src/views/${frame.view}.vue (${sfc.length} chars)`)
}
