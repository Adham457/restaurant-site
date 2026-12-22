import * as Dialog from '@radix-ui/react-dialog'
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { RESTAURANT, buildOrderMessage, formatPrice, waLink, type CartLine } from '../lib/order'
import { cn } from '../lib/cn'

type CartSheetProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  lines: CartLine[]
  onQty: (id: string, delta: number) => void
  onRemove: (id: string) => void
  onClear: () => void
}

export function CartSheet({ open, onOpenChange, lines, onQty, onRemove, onClear }: CartSheetProps) {
  const [name, setName] = useState('')
  const [branchIndex, setBranchIndex] = useState(0)
  const [notes, setNotes] = useState('')

  const count = lines.reduce((sum, line) => sum + line.qty, 0)
  const total = lines.reduce((sum, line) => sum + line.price * line.qty, 0)

  const orderLink = useMemo(
    () =>
      waLink(
        buildOrderMessage(lines, {
          name,
          branch: `${RESTAURANT.branches[branchIndex].label} — ${RESTAURANT.branches[branchIndex].area}`,
          notes,
        }),
      ),
    [lines, name, branchIndex, notes],
  )

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/55" />
        <Dialog.Content className="fixed inset-y-0 end-0 z-50 flex w-full max-w-md flex-col border-s border-line bg-paper shadow-2xl focus:outline-none">
          <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
            <div>
              <Dialog.Title className="text-lg font-black text-ink">سلة الطلب</Dialog.Title>
              <Dialog.Description className="text-xs font-semibold text-ink-soft">
                {count > 0 ? `${count} صنف — ${formatPrice(total)} ج.م` : 'لسه فاضية'}
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="إغلاق السلة"
                className="grid size-9 shrink-0 place-items-center rounded-full border border-line bg-card text-ink hover:bg-paper-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-4">
            {lines.length === 0 ? (
              <div className="grid h-full place-items-center text-center">
                <div>
                  <ShoppingBag className="mx-auto size-10 text-line" aria-hidden="true" />
                  <p className="mt-3 text-base font-extrabold text-ink">السلة فاضية</p>
                  <p className="mt-1 text-sm text-ink-soft">اختار أي صنف من المنيو ودوس على سعره.</p>
                  <Dialog.Close asChild>
                    <a
                      href="#menu"
                      className="mt-4 inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-extrabold text-ink hover:bg-[#ffc42e]"
                    >
                      روح للمنيو
                    </a>
                  </Dialog.Close>
                </div>
              </div>
            ) : (
              <>
                <ul className="space-y-3">
                  {lines.map((line) => (
                    <li
                      key={line.id}
                      className="flex items-start justify-between gap-3 rounded-2xl border border-line bg-card p-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-bold leading-snug text-ink">
                          {line.name}
                          {line.variant ? (
                            <span className="ms-1 text-xs font-normal text-ink-soft">({line.variant})</span>
                          ) : null}
                        </p>
                        <p className="mt-1 text-xs text-ink-soft">
                          {formatPrice(line.price)} ج.م × {line.qty} ={' '}
                          <span className="font-bold text-ink">{formatPrice(line.price * line.qty)}</span>
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onQty(line.id, -1)}
                          aria-label={`قلل عدد ${line.name}`}
                          className="grid size-8 place-items-center rounded-full border border-line bg-paper text-ink hover:bg-paper-deep"
                        >
                          <Minus className="size-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-6 text-center text-sm font-extrabold text-ink">{line.qty}</span>
                        <button
                          type="button"
                          onClick={() => onQty(line.id, 1)}
                          aria-label={`زيد عدد ${line.name}`}
                          className="grid size-8 place-items-center rounded-full border border-line bg-paper text-ink hover:bg-paper-deep"
                        >
                          <Plus className="size-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemove(line.id)}
                          aria-label={`احذف ${line.name} من السلة`}
                          className="ms-1 grid size-8 place-items-center rounded-full text-hot hover:bg-hot/10"
                        >
                          <Trash2 className="size-4" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 space-y-4">
                  <label className="block">
                    <span className="text-xs font-bold text-ink-soft">الاسم (اختياري)</span>
                    <input
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="اسمك عشان ننده عليك"
                      className="mt-1 min-h-11 w-full rounded-xl border border-line bg-card px-3 text-sm text-ink outline-none placeholder:text-ink-soft focus:border-brand focus:ring-2 focus:ring-brand/20"
                    />
                  </label>

                  <fieldset>
                    <legend className="text-xs font-bold text-ink-soft">الفرع</legend>
                    <div className="mt-1 grid grid-cols-2 gap-2">
                      {RESTAURANT.branches.map((branch, index) => (
                        <button
                          key={branch.label}
                          type="button"
                          aria-pressed={branchIndex === index}
                          onClick={() => setBranchIndex(index)}
                          className={cn(
                            'min-h-11 rounded-xl border px-3 py-1.5 text-start text-xs font-bold leading-tight transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
                            branchIndex === index
                              ? 'border-brand bg-brand text-white'
                              : 'border-line bg-card text-ink hover:bg-paper-deep',
                          )}
                        >
                          <span className="block text-sm">{branch.label}</span>
                          <span className={cn('block font-semibold', branchIndex === index ? 'text-white/80' : 'text-ink-soft')}>
                            {branch.area}
                          </span>
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <label className="block">
                    <span className="text-xs font-bold text-ink-soft">ملاحظات (اختياري)</span>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(event) => setNotes(event.target.value)}
                      placeholder="مثال: من غير شطة، عيش سخن..."
                      className="mt-1 w-full rounded-xl border border-line bg-card px-3 py-2 text-sm text-ink outline-none placeholder:text-ink-soft focus:border-brand focus:ring-2 focus:ring-brand/20"
                    />
                  </label>
                </div>
              </>
            )}
          </div>

          {lines.length > 0 ? (
            <div className="border-t border-line bg-card px-5 py-4">
              <div className="mb-3 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onClear}
                  className="text-xs font-bold text-hot underline-offset-2 hover:underline"
                >
                  فضّي السلة
                </button>
                <p className="text-base font-black text-ink">
                  الإجمالي: <span className="text-brand">{formatPrice(total)} ج.م</span>
                </p>
              </div>
              <a
                href={orderLink}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-wa px-5 text-base font-extrabold text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <MessageCircle className="size-5" aria-hidden="true" />
                ابعت الطلب على واتساب
              </a>
              <p className="mt-2 text-center text-[11px] text-ink-soft">
                هيفتح واتساب برسالة الطلب جاهزة — راجعها واضغط إرسال.
              </p>
            </div>
          ) : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
