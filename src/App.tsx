import { useEffect, useState } from 'react'
import { MapPin, MessageCircle, Phone, ShoppingBag } from 'lucide-react'
import { toast } from 'sonner'
import { CartSheet } from './components/cart-sheet'
import { LogoMark } from './components/logo'
import { MenuSection } from './components/menu-section'
import { MENU, TOTAL_ITEMS, type MenuItem, type PriceOption } from './data/menu'
import { RESTAURANT, formatPrice, telLink, waLink, type CartLine } from './lib/order'
import falafelImg from './assets/falafel.jpg'
import foulImg from './assets/foul.jpg'
import heroImg from './assets/hero-foul.jpg'
import sandwichImg from './assets/sandwich.jpg'

const STORAGE_KEY = 'aboyousef-cart'
const HELLO_LINK = waLink('السلام عليكم، عايز أطلب من أبو يوسف')

const gallery = [
  { src: foulImg, label: 'فول مدمس' },
  { src: falafelImg, label: 'طعمية بلدي' },
  { src: sandwichImg, label: 'سندوتشات طعمية' },
]

function readCart(): CartLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (line): line is CartLine =>
        typeof line === 'object' &&
        line !== null &&
        typeof (line as CartLine).id === 'string' &&
        typeof (line as CartLine).name === 'string' &&
        typeof (line as CartLine).price === 'number' &&
        typeof (line as CartLine).qty === 'number',
    )
  } catch {
    return []
  }
}

export default function App() {
  const [cart, setCart] = useState<CartLine[]>(readCart)
  const [cartOpen, setCartOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
    } catch {
      // private mode: the cart still works for this visit
    }
  }, [cart])

  const count = cart.reduce((sum, line) => sum + line.qty, 0)
  const total = cart.reduce((sum, line) => sum + line.qty * line.price, 0)

  const addItem = (item: MenuItem, option: PriceOption) => {
    const id = `${item.name}::${option.label}`
    setCart((prev) => {
      const existing = prev.find((line) => line.id === id)
      if (existing) return prev.map((line) => (line.id === id ? { ...line, qty: line.qty + 1 } : line))
      return [...prev, { id, name: item.name, variant: option.label, price: option.price, qty: 1 }]
    })
    toast.success(`اتضاف للسلة: ${item.name}${option.label ? ` (${option.label})` : ''}`)
  }

  const changeQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((line) => (line.id === id ? { ...line, qty: line.qty + delta } : line))
        .filter((line) => line.qty > 0),
    )
  }

  const removeLine = (id: string) => setCart((prev) => prev.filter((line) => line.id !== id))
  const clearCart = () => setCart([])

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4">
          <a href="#top" className="flex items-center gap-2.5">
            <LogoMark className="size-9 shrink-0" />
            <span className="leading-tight">
              <span className="block text-base font-black text-ink">أبو يوسف</span>
              <span className="block text-[11px] font-semibold text-ink-soft">فول وفلافل · منذ 2005</span>
            </span>
          </a>

          <nav aria-label="روابط الصفحة" className="hidden items-center gap-1 text-sm font-bold text-ink md:flex">
            <a href="#menu" className="rounded-full px-3 py-2 hover:bg-paper-deep">
              المنيو
            </a>
            <a href="#branches" className="rounded-full px-3 py-2 hover:bg-paper-deep">
              الفروع
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-ink bg-card px-3.5 text-sm font-extrabold text-ink transition hover:bg-paper-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <ShoppingBag className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">السلة</span>
              {count > 0 ? (
                <span className="grid size-5 place-items-center rounded-full bg-hot text-[11px] font-bold text-white">
                  {count}
                </span>
              ) : null}
            </button>
            <a
              href={HELLO_LINK}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-wa px-3.5 text-sm font-extrabold text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              واتساب
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-5xl gap-8 px-4 pb-14 pt-10 md:grid-cols-[1.05fr_1fr] md:items-center md:pb-16 md:pt-14">
          <div>
            <p className="inline-flex items-center gap-1.5 rounded-full border border-brand/20 bg-brand-soft px-3 py-1 text-xs font-bold text-brand">
              <MapPin className="size-3.5" aria-hidden="true" />
              فرعين في العبور
            </p>
            <h1 className="mt-4 text-4xl font-black leading-[1.15] tracking-tight text-ink sm:text-5xl">
              فول وفلافل <span className="text-brand">أبو يوسف</span>
            </h1>
            <p className="mt-4 max-w-lg text-base text-ink-soft">
              فول بالزيت الحار، طعمية بلدي مقرمشة، وعيش سخن — نفس الوصفة اللي بدأت سنة 2005.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#menu"
                className="inline-flex min-h-12 items-center rounded-full bg-accent px-6 text-base font-extrabold text-ink transition hover:bg-[#ffc42e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                شوف المنيو
              </a>
              <a
                href={HELLO_LINK}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-brand bg-card px-6 text-base font-extrabold text-brand transition hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <MessageCircle className="size-5" aria-hidden="true" />
                اطلب على واتساب
              </a>
            </div>
            <dl className="mt-8 grid max-w-md grid-cols-3 gap-3 border-t border-line pt-5 text-center">
              <div>
                <dt className="text-2xl font-black text-ink">{MENU.length}</dt>
                <dd className="text-xs font-semibold text-ink-soft">قسم في المنيو</dd>
              </div>
              <div>
                <dt className="text-2xl font-black text-ink">{TOTAL_ITEMS}</dt>
                <dd className="text-xs font-semibold text-ink-soft">صنف وسعر</dd>
              </div>
              <div>
                <dt className="text-2xl font-black text-ink">2</dt>
                <dd className="text-xs font-semibold text-ink-soft">فروع في العبور</dd>
              </div>
            </dl>
          </div>

          <div className="relative pb-5">
            <div className="overflow-hidden rounded-[28px] border-4 border-card shadow-xl">
              <img
                src={heroImg}
                alt="سفرة فطار مصري فيها طبق فول وطبق طعمية وعيش بلدي"
                className="aspect-[4/3] w-full object-cover"
                width={1376}
                height={768}
              />
            </div>
            <div className="absolute -bottom-1 start-4 rotate-[-6deg] rounded-2xl border-2 border-dashed border-accent-strong bg-paper px-4 py-2 text-center shadow-md">
              <span className="block text-[11px] font-bold text-ink-soft">منذ</span>
              <span className="block text-2xl font-black leading-none text-brand">2005</span>
            </div>
          </div>
        </section>

        <section aria-label="صور من المطبخ" className="border-y border-line bg-paper-deep/60 py-6">
          <div className="mx-auto grid max-w-5xl grid-cols-3 gap-3 px-4 sm:gap-4">
            {gallery.map((shot) => (
              <figure key={shot.label} className="overflow-hidden rounded-2xl border border-line bg-card">
                <img
                  src={shot.src}
                  alt={shot.label}
                  loading="lazy"
                  width={1376}
                  height={768}
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="px-2 py-2 text-center text-xs font-bold text-ink-soft">
                  {shot.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <MenuSection onAdd={addItem} />

        <section id="branches" className="scroll-mt-20 bg-brand py-14 text-white">
          <div className="mx-auto max-w-5xl px-4">
            <h2 className="text-3xl font-black">فرعينا في العبور</h2>
            <p className="mt-2 text-sm text-white/85">اتصل بنا على أرقام الفروع، أو ابعت طلبك على واتساب.</p>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {RESTAURANT.branches.map((branch) => (
                <article key={branch.label} className="rounded-3xl bg-paper p-6 text-ink">
                  <p className="text-xs font-bold text-brand">{branch.label}</p>
                  <h3 className="mt-1 text-xl font-extrabold">{branch.area}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{branch.address}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {branch.phones.map((phone) => (
                      <li key={phone}>
                        <a
                          href={telLink(phone)}
                          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line bg-card px-3.5 text-sm font-bold text-ink transition hover:bg-paper-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                        >
                          <Phone className="size-4" aria-hidden="true" />
                          <span dir="ltr">{phone}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-ink py-10 text-paper">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <LogoMark className="size-10 shrink-0" />
            <div>
              <p className="text-base font-black">أبو يوسف — فول وفلافل</p>
              <p className="text-xs text-paper/70">منذ 2005 · العبور، الشرقية</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm font-bold">
            <a href="#menu" className="hover:text-accent">
              المنيو
            </a>
            <a href="#branches" className="hover:text-accent">
              الفروع
            </a>
            <a
              href={HELLO_LINK}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-wa px-4 text-white hover:brightness-110"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              واتساب
            </a>
          </div>
        </div>
        <p className="mx-auto mt-6 max-w-5xl px-4 text-[11px] text-paper/60">
          الأسعار بالجنيه المصري. للاستعلام: <span dir="ltr">{RESTAURANT.branches[0].phones[0]}</span>
        </p>
      </footer>

      {count > 0 ? (
        <div className="fixed inset-x-3 bottom-3 z-30 mx-auto max-w-md">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="flex min-h-13 w-full items-center justify-between gap-3 rounded-full bg-ink px-5 py-3 text-white shadow-xl transition hover:bg-ink/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span className="inline-flex items-center gap-2 text-sm font-extrabold">
              <ShoppingBag className="size-4" aria-hidden="true" />
              {count} صنف في السلة
            </span>
            <span className="text-base font-black text-accent">{formatPrice(total)} ج.م</span>
          </button>
        </div>
      ) : null}

      <CartSheet
        open={cartOpen}
        onOpenChange={setCartOpen}
        lines={cart}
        onQty={changeQty}
        onRemove={removeLine}
        onClear={clearCart}
      />
    </div>
  )
}
