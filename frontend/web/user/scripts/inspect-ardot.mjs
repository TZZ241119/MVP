import fs from 'node:fs'

const html = fs.readFileSync(new URL('../ardot-export/index.html', import.meta.url), 'utf8')
const ids = ['2:1', '2:165', '2:229', '2:301', '2:411', '2:503', '2:590', '2:694']

function extractFrame(id) {
  const start = html.indexOf(`<div class="layer0" id="${id}"`)
  let depth = 0
  for (let i = start; i < html.length; ) {
    const nextOpen = html.indexOf('<div', i)
    const nextClose = html.indexOf('</div>', i)
    if (nextClose === -1) break
    if (nextOpen !== -1 && nextOpen < nextClose) {
      depth++
      i = nextOpen + 4
    } else {
      depth--
      i = nextClose + 6
      if (depth === 0) return html.slice(start, i)
    }
  }
  return ''
}

const wanted = /按钮|链接|提交|登录|注册|收藏|搜索|上传|导航|菜单|重置|下架|删除|查看详情|立即联系|留言|编辑资料|发布闲置/
for (const id of ids) {
  const frame = extractFrame(id)
  console.log(`\n=== ${id} ===`)
  const nodes = [...frame.matchAll(/<div[^>]*id="([^"]+)"[^>]*data-name="([^"]+)"/g)]
  for (const [, nodeId, name] of nodes) {
    if (wanted.test(name)) console.log(`${nodeId}  ${name}`)
  }
}
