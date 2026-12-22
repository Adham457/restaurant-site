export type CartLine = {
  id: string
  name: string
  variant: string
  price: number
  qty: number
}

export type Branch = {
  label: string
  area: string
  address: string
  phones: string[]
}

export const RESTAURANT = {
  name: 'أبو يوسف',
  tagline: 'فول وفلافل · منذ 2005',
  whatsapp: '201121632568',
  branches: [
    {
      label: 'الفرع الأول',
      area: 'الحي 11 — العبور',
      address: 'الحي 11، سنتر المصطفى، أمام المدرسة الصناعية',
      phones: ['01121632568', '01025310426'],
    },
    {
      label: 'الفرع الثاني',
      area: 'التوسعات الشمالية — العبور',
      address: 'التوسعات الشمالية، طيبة جاردن، خلف مدرسة نقرتاوي، بجوار ماركت بيم',
      phones: ['01027589905', '01103826868'],
    },
  ] satisfies Branch[],
}

export function formatPrice(value: number) {
  return Number.isInteger(value) ? String(value) : value.toFixed(2)
}

export function waLink(message: string) {
  return `https://wa.me/${RESTAURANT.whatsapp}?text=${encodeURIComponent(message)}`
}

export function telLink(phone: string) {
  return `tel:+2${phone}`
}

export function buildOrderMessage(
  lines: CartLine[],
  info: { name: string; branch: string; notes: string },
) {
  const rows = lines.map(
    (line, index) =>
      `${index + 1}) ${line.name}${line.variant ? ` (${line.variant})` : ''} × ${line.qty} = ${formatPrice(
        line.price * line.qty,
      )} ج.م`,
  )
  const total = lines.reduce((sum, line) => sum + line.price * line.qty, 0)
  const parts = [
    'طلب جديد من موقع أبو يوسف',
    '',
    ...rows,
    '',
    `الإجمالي: ${formatPrice(total)} ج.م`,
    `الفرع: ${info.branch}`,
  ]
  if (info.name.trim()) parts.push(`الاسم: ${info.name.trim()}`)
  if (info.notes.trim()) parts.push(`ملاحظات: ${info.notes.trim()}`)
  return parts.join('\n')
}
