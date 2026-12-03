export default function currency (num) {
  const n = Number(num)
  if (!num) {
    return ''
  }
  return `$${n.toFixed(0).replace(/./g, (c, i, a) => {
    const formatted = (i && c !== '.' && ((a.length - i) % 3 === 0) ? `, ${c}`.replace(/\s/g, '') : c)
    return formatted
  })}`
}
