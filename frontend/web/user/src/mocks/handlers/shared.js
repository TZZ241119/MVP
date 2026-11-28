export const ok = (data, message = 'success') => ({ code: 0, message, data })

export const fail = (code, message, data = null) => ({ code, message, data })

export const page = (list, pageNum = 1, pageSize = 10) => {
  const start = (pageNum - 1) * pageSize
  return ok({
    list: list.slice(start, start + pageSize),
    total: list.length,
    pageNum,
    pageSize,
  })
}
