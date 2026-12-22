import { useMemo, useState } from 'react'
import { Flame, Plus, Search } from 'lucide-react'
import { MENU, type MenuCategory, type MenuItem, type PriceOption } from '../data/menu'
import { formatPrice } from '../lib/order'
import { cn } from '../lib/cn'

type AddHandler = (item: MenuItem, option: PriceOption) => void

function normalize(text: string) {
  return text
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .trim()
}

function ItemRow({ item, onAdd }: { item: MenuItem; onAdd: AddHandler }) {
  return (
    <li className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-dashed border-line py-2.5 last:border-b-0">
      <span className="flex items-center gap-2 text-[15px] font-semibold leading-snug text-ink">
        {item.name}
        {item.hot ? (
          <span className="inline-flex items-center gap-0.5 rounded-full bg-hot/10 px-1.5 py-0.5 text-[11px] font-bold text-hot">
            <Flame className="size-3" aria-hidden="true" />
            حار
          </span>
        ) : null}
      </span>
      <span className="flex flex-wrap items-center gap-1.5">
        {item.options.map((option) => (
          <button
            key={option.label}
            type="button"
            onClick={() => onAdd(item, option)}
            aria-label={`أضف ${item.name}${option.label ? ` ${option.label}` : ''} بسعر ${formatPrice(option.price)} جنيه`}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-accent-strong/70 bg-card px-3 py-1 text-sm font-extrabold text-ink transition hover:bg-accent active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            {option.label ? <span className="text-[11px] font-semibold text-ink-soft">{option.label}</span> : null}
            <span>{formatPrice(option.price)}</span>
            <Plus className="size-3.5" aria-hidden="true" />
          </button>
        ))}
      </span>
    </li>
  )
}

function CategoryBlock({ category, onAdd }: { category: MenuCategory; onAdd: AddHandler }) {
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="text-2xl font-extrabold text-ink">{category.title}</h3>
        {category.hint ? (
          <span className="rounded-full bg-brand-soft px-2.5 py-1 text-xs font-bold text-brand">{category.hint}</span>
        ) : null}
      </div>
      <ul className="grid gap-x-10 md:grid-cols-2">
        {category.items.map((item, index) => (
          <ItemRow key={`${item.name}-${index}`} item={item} onAdd={onAdd} />
        ))}
      </ul>
    </div>
  )
}

export function MenuSection({ onAdd }: { onAdd: AddHandler }) {
  const [activeId, setActiveId] = useState(MENU[0].id)
  const [query, setQuery] = useState('')
  const normalizedQuery = normalize(query)

  const searchResults = useMemo(() => {
    if (!normalizedQuery) return null
    return MENU.map((category) => ({
      ...category,
      items: category.items.filter((item) => normalize(item.name).includes(normalizedQuery)),
    })).filter((category) => category.items.length > 0)
  }, [normalizedQuery])

  const activeCategory = MENU.find((category) => category.id === activeId) ?? MENU[0]
  const matchCount = searchResults?.reduce((sum, category) => sum + category.items.length, 0) ?? 0

  return (
    <section id="menu" className="scroll-mt-24 border-t border-line pb-16 pt-10">
      <div className="mx-auto max-w-5xl px-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">المنيو</h2>
            <p className="mt-2 max-w-lg text-sm text-ink-soft">
              كل الأصناف والأسعار زي ما هي في المنيو. دوس على السعر ويدخل السلة على طول، وبعدين ابعت الطلب على واتساب.
            </p>
          </div>
          <label className="relative block w-full md:w-72">
            <span className="sr-only">ابحث في المنيو</span>
            <Search
              className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-ink-soft"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="دور على صنف... مثلًا: فول"
              className="min-h-11 w-full rounded-full border border-line bg-card pe-4 ps-9 text-sm text-ink outline-none placeholder:text-ink-soft focus:border-brand focus:ring-2 focus:ring-brand/20"
            />
          </label>
        </div>

        <div className="sticky top-16 z-20 -mx-4 mt-5 border-y border-line bg-paper/95 px-4 py-2 backdrop-blur">
          <div
            role="tablist"
            aria-label="أقسام المنيو"
            className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {MENU.map((category) => {
              const isActive = category.id === activeId && !normalizedQuery
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setQuery('')
                    setActiveId(category.id)
                  }}
                  className={cn(
                    'shrink-0 rounded-full border px-3.5 py-2 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
                    isActive
                      ? 'border-brand bg-brand text-white'
                      : 'border-line bg-card text-ink hover:bg-paper-deep',
                  )}
                >
                  {category.title}
                  <span className="ms-1.5 text-[11px] font-semibold opacity-70">{category.items.length}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-6">
          {searchResults ? (
            searchResults.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-line bg-card p-10 text-center">
                <p className="text-lg font-extrabold text-ink">مفيش صنف بالاسم ده</p>
                <p className="mt-1 text-sm text-ink-soft">جرّب كلمة تانية، أو اختار قسم من الشريط اللي فوق.</p>
              </div>
            ) : (
              <div className="space-y-10">
                <p className="text-sm font-semibold text-ink-soft">
                  لقينا {matchCount} صنف لـ «{query.trim()}»
                </p>
                {searchResults.map((category) => (
                  <CategoryBlock key={category.id} category={category} onAdd={onAdd} />
                ))}
              </div>
            )
          ) : (
            <CategoryBlock category={activeCategory} onAdd={onAdd} />
          )}
        </div>
      </div>
    </section>
  )
}
