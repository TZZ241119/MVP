import { reactive, ref } from 'vue'

export function useArdot() {
  const root = ref(null)
  const overrides = ref({})
  const form = reactive({})

  function text(key) {
    return overrides.value[key] ?? key
  }

  function setText(map = {}) {
    overrides.value = { ...overrides.value, ...map }
  }

  function onNodeClick(nodeId, handler) {
    const el = root.value?.querySelector(`[id="${nodeId}"]`)
    if (el) el.addEventListener('click', handler)
  }

  function onTextClick(label, handler) {
    const nodes = root.value?.querySelectorAll('[data-pagx-text]') || []
    nodes.forEach((el) => {
      if (el.getAttribute('data-pagx-text') === label) el.addEventListener('click', handler)
    })
  }

  function patchImages(urls = [], selector = '[data-name^="商品图"], [data-name^="收藏图"], [data-name^="主图"]') {
    const nodes = root.value?.querySelectorAll(selector) || []
    nodes.forEach((node, index) => {
      const url = urls[index]
      if (!url) return
      const targets = [node, ...node.querySelectorAll('*')]
      const target = targets.find((el) => getComputedStyle(el).backgroundImage !== 'none')
      if (target) target.style.backgroundImage = `url("${url}")`
    })
  }

  function resetRoot(el) {
    root.value = el
  }

  return { root, form, text, setText, onNodeClick, onTextClick, patchImages, resetRoot }
}
