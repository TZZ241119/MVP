export const ErrorCode = Object.freeze({
  SUCCESS: 0,
  BAD_REQUEST: 40000,
  UNAUTHORIZED: 40100,
  TOKEN_EXPIRED: 40101,
  TOKEN_INVALID: 40102,
  FORBIDDEN: 40300,
  NOT_FOUND: 40400,
  CONFLICT: 40900,
  SERVER_ERROR: 50000,
})

export function formatPrice(fen) {
  if (fen === undefined || fen === null) return '¥0.00'
  return `¥${(Number(fen) / 100).toFixed(2)}`
}

export function formatTime(value) {
  if (!value) return ''
  return String(value).replace('T', ' ').slice(0, 19)
}

/**
 * @typedef {Object} Result
 * @property {number} code
 * @property {string} message
 * @property {*} data
 */
