'use client';
import React, { useMemo, useState, useEffect } from "react";
const WHATSAPP_NUMBER = "5521998764982";
const colors = { black:"#0B0B0B", off:"#F8F7F4", gold:"#C6A75E", steel:"#999999" };
const CATEGORIES = ["Novidades","Feminino","Masculino","Acessórios","Calçados","Lifestyle","Personalização"] as const;
const BRANDS = ["Atelier Luna","Urban Tide","Corte Fino","Minimal&Co","VerdeMar"] as const;
type Product = { id:string; name:string; brand: typeof BRANDS[number]; category: typeof CATEGORIES[number]; color:string; size:string; price:number; image:string; discount?:number; };

const DEMO_PRODUCTS: Product[] = [
  { id: 'p1', name: 'Camiseta Algodão Premium', brand: 'Minimal&Co', category: 'Masculino', color: 'Off-white', size: 'P ao GG', price: 89.9, image: 'https://images.unsplash.com/photo-1520974735194-5f99f1f25b48?q=80&w=1600&auto=format&fit=crop', discount: 17 },
  { id: 'p2', name: 'Calça Reta Sarja', brand: 'Urban Tide', category: 'Feminino', color: 'Preto', size: '36 ao 44', price: 159.9, image: 'https://images.unsplash.com/photo-1548359638-8a5f8833b3e3?q=80&w=1600&auto=format&fit=crop', discount: 29 },
  { id: 'p3', name: 'Camiseta Infantil Logo', brand: 'VerdeMar', category: 'Infantil', color: 'Preto', size: '4 ao 12', price: 69.9, image: 'https://images.unsplash.com/photo-1520975661595-6454361c9527?q=80&w=1600&auto=format&fit=crop', discount: 60 },
  { id: 'p4', name: 'Camiseta Logo Bordado', brand: 'Minimal&Co', category: 'Novidades', color: 'Branco', size: 'P ao GG', price: 99.9, image: 'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1600&auto=format&fit=crop', discount: 41 },
  { id: 'p5', name: 'Camisa Linho Slim', brand: 'Corte Fino', category: 'Masculino', color: 'Areia', size: 'P ao GG', price: 199.9, image: 'https://images.unsplash.com/photo-1523380744952-b7d77d2c3258?q=80&w=1600&auto=format&fit=crop' },
  { id: 'p6', name: 'Vestido Midi Liso', brand: 'Atelier Luna', category: 'Feminino', color: 'Terracota', size: 'P ao G', price: 189.9, image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1600&auto=format&fit=crop' },
  { id: 'p7', name: 'Bolsa Tiracolo Couro', brand: 'Urban Tide', category: 'Acessórios', color: 'Caramelo', size: 'Único', price: 219.9, image: 'https://images.unsplash.com/photo-1593030668930-8130abedb5e4?q=80&w=1600&auto=format&fit=crop' },
  { id: 'p8', name: 'Moletom Oversized', brand: 'Minimal&Co', category: 'Novidades', color: 'Cinza mescla', size: 'P ao GG', price: 169.9, image: 'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1600&auto=format&fit=crop' },
];

export default function Page() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | "Todas">("Todas");
  const [brand, setBrand] = useState<string | "Todas">("Todas");
  const [sort, setSort] = useState<"relevance" | "priceAsc" | "priceDesc">("relevance");
  const [openCart, setOpenCart] = useState(false);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [cookiesOk, setCookiesOk] = useState(false);
  const [onlyOffers, setOnlyOffers] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("lionimports_cart");
    const ck = localStorage.getItem("lionimports_cookies");
    if (saved) setCart(JSON.parse(saved));
    if (ck === "ok") setCookiesOk(true);
  }, []);
  useEffect(() => { localStorage.setItem("lionimports_cart", JSON.stringify(cart)); }, [cart]);

  const products = useMemo(() => DEMO_PRODUCTS, []);
  const filtered = useMemo(() => {
    let items = products.filter((p) => {
      const matchesQuery = (p.name + " " + p.brand + " " + p.color + " " + p.category).toLowerCase().includes(query.toLowerCase());
      const matchesOffers = !onlyOffers || !!p.discount;
      const matchesCat = category === "Todas" || category === "Ofertas" ? true : p.category === category;
      const matchesBrand = brand === "Todas" ? true : p.brand === brand;
      return matchesQuery && matchesOffers && matchesCat && matchesBrand;
    });
    if (sort === "priceAsc") items = items.slice().sort((a, b) => a.price - b.price);
    if (sort === "priceDesc") items = items.slice().sort((a, b) => b.price - a.price);
    return items;
  }, [products, query, category, brand, sort, onlyOffers]);

  const cartItems = Object.entries(cart).map(([id, qty]) => {
    const p = products.find((x) => x.id === id);
    return p ? { product: p, qty } : null;
  }).filter(Boolean) as { product: Product; qty: number }[];

  const subtotal = cartItems.reduce((sum, i) => sum + i.product.price * i.qty, 0);

  function addToCart(id: string, delta = 1) { setCart((prev) => ({ ...prev, [id]: Math.max(1, (prev[id] || 0) + delta) })); setOpenCart(true); }
  function setQty(id: string, qty: number) { setCart((prev) => ({ ...prev, [id]: Math.max(1, qty) })); }
  function removeFromCart(id: string) { setCart((prev) => { const c = { ...prev }; delete c[id]; return c; }); }
  function clearCart() { setCart({}); }
  function acceptCookies() { setCookiesOk(true); localStorage.setItem("lionimports_cookies", "ok"); }

  function checkoutWhatsApp() {
    if (!cartItems.length) return;
    const lines = cartItems.map(i => `• ${i.product.name} (${i.product.color}) — ${i.qty}x`);
    const msg = [
      "Olá! Quero finalizar meu pedido:",
      ...lines,
      "",
      `Subtotal: R$ ${subtotal.toFixed(2).replace(".", ",")}`,
      "Forma de entrega: (retirada / Correios)",
      "Endereço: (se precisar de envio)",
      "Nome completo:",
    ].join("\n");
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
  }

  function goToCategory(cat: string) {
    setOnlyOffers(false);
    setCategory(cat as any);
    const el = document.getElementById("catalogo");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function goToOffers() {
    setCategory("Ofertas" as any);
    setOnlyOffers(true);
    const el = document.getElementById("catalogo");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <div className="w-full text-center text-xs" style={{background: colors.black, color: colors.off}}>
        <div className="max-w-6xl mx-auto px-4 py-2">Ganhe <span className="font-semibold" style={{color: colors.gold}}>5% OFF</span> no PIX à vista.</div>
      </div>

      <Header
        onOpenCart={() => setOpenCart(true)}
        cartCount={Object.keys(cart).length}
        onMasculino={() => goToCategory('Masculino')}
        onFeminino={() => goToCategory('Feminino')}
        onInfantil={() => goToCategory('Infantil')}
        onCalcados={() => goToCategory('Calçados')}
        onLifestyle={() => goToCategory('Lifestyle')}
        onPersonalizacao={() => goToCategory('Personalização')}
        onOfertas={goToOffers}
      />

      <section className="sticky top-20 z-30 bg-white/80 backdrop-blur border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-4 py-3 grid md:grid-cols-4 gap-3">
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="O que você procura?"
            className="w-full rounded-full border border-neutral-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900" />
          <Select value={category} onChange={(v)=>{ setCategory(v); setOnlyOffers(v==='Ofertas'); }} label="Categoria" options={["Todas","Ofertas", ...CATEGORIES]} />
          <Select value={brand} onChange={setBrand} label="Marca" options={["Todas", ...BRANDS]} />
          <Select value={sort} onChange={(v) => setSort(v as any)} label="Ordenar" options={[{value:'relevance',label:'Relevância'},{value:'priceAsc',label:'Menor preço'},{value:'priceDesc',label:'Maior preço'}]} />
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-semibold leading-tight tracking-tight" style={{fontFamily:'var(--font-playfair)'}}>Easy Slip</h1>
          <p className="mt-3 text-neutral-600">A praticidade que o verão pede.</p>
          <div className="mt-6 flex gap-3">
            <a href="#catalogo" className="rounded-full px-6 py-3 text-sm font-medium border" style={{background: colors.black, color: colors.off, borderColor: colors.black}}>CONFIRA</a>
            <a href="#contato" className="rounded-full px-6 py-3 text-sm font-medium border" style={{borderColor: colors.black}}>Falar com a loja</a>
          </div>
        </div>
        <div className="rounded-2xl overflow-hidden bg-neutral-200 aspect-[4/3]">
          <img src="https://images.unsplash.com/photo-1503342217505-b0a15cf70489?q=80&w=1600&auto=format&fit=crop" alt="Hero produto" className="w-full h-full object-cover"/>
        </div>
      </section>

      <section id="catalogo" className="max-w-6xl mx-auto px-4 py-4 scroll-mt-24">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-semibold tracking-tight">{onlyOffers ? 'Ofertas' : 'Recomendados para você'}</h2>
          {!onlyOffers && <a href="#" className="text-sm underline underline-offset-4">Continue comprando</a>}
        </div>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((p) => (<ProductCard key={p.id} p={p} onAdd={() => addToCart(p.id,1)} />))}
        </div>
      </section>

      <section id="sobre" className="max-w-6xl mx-auto px-4 py-14 grid md:grid-cols-2 gap-8 items-center">
        <div className="rounded-2xl bg-neutral-200 aspect-[3/2]"></div>
        <div>
          <h3 className="text-2xl font-semibold" style={{fontFamily:'var(--font-playfair)'}}>Sobre a Lion Imports</h3>
          <p className="mt-3 text-neutral-600">Curadoria jovem e atemporal. Do casual ao elegante, priorizamos qualidade, caimento e versatilidade.</p>
          <ul className="mt-5 text-sm text-neutral-700 space-y-2">
            <li>• Envio em até 48h úteis</li>
            <li>• Troca fácil em 7 dias</li>
            <li>• Pix/Cartão e link de pagamento</li>
          </ul>
        </div>
      </section>

      <section id="contato" className="max-w-6xl mx-auto px-4 pb-20">
        <div className="rounded-2xl border border-neutral-200 bg-white p-8">
          <h3 className="text-2xl font-semibold">Contato</h3>
          <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <a href="mailto:contato@lionimports.com.br" className="rounded-full border border-neutral-300 px-5 py-3 text-sm font-medium hover:bg-white">contato@lionimports.com.br</a>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Oi! Vim pelo site e quero tirar uma dúvida.')}`} className="rounded-full px-5 py-3 text-sm font-medium text-white bg-neutral-900">WhatsApp agora</a>
          </div>
        </div>
      </section>

      <Footer />

      {!cookiesOk && <CookiesBar onAccept={() => acceptCookies()} />}

      <CartDrawer open={openCart} onClose={() => setOpenCart(false)} items={cartItems} subtotal={subtotal}
        setQty={setQty} removeItem={removeFromCart} clearCart={clearCart} onCheckout={checkoutWhatsApp} />
    </div>
  );
}

function Header({ onOpenCart, cartCount, onMasculino, onFeminino, onInfantil, onCalcados, onLifestyle, onPersonalizacao, onOfertas }:
  { onOpenCart: () => void; cartCount: number; onMasculino: ()=>void; onFeminino: ()=>void; onInfantil: ()=>void; onCalcados: ()=>void; onLifestyle: ()=>void; onPersonalizacao: ()=>void; onOfertas: ()=>void; }) {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-3">
          <img src="/logo-lion-imports.svg" alt="Lion Imports" className="w-8 h-8" />
          <span className="font-semibold tracking-tight">Lion Imports</span>
        </a>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <button onClick={onMasculino} className="hover:opacity-70">Masculino</button>
          <button onClick={onFeminino} className="hover:opacity-70">Feminino</button>
          <button onClick={onInfantil} className="hover:opacity-70">Infantil</button>
          <button onClick={onCalcados} className="hover:opacity-70">Calçados</button>
          <button onClick={onLifestyle} className="hover:opacity-70">Lifestyle</button>
          <button onClick={onPersonalizacao} className="hover:opacity-70">Personalização</button>
          <button onClick={onOfertas} className="hover:opacity-70" style={{color: '#B00000'}}>Ofertas</button>
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <input placeholder="O que você procura?" className="rounded-full border border-neutral-300 px-4 py-2 text-sm" />
          <button aria-label="Favoritos" className="text-xl">♡</button>
          <button aria-label="Conta" className="text-xl">👤</button>
          <button onClick={onOpenCart} className="relative rounded-full border px-4 py-2 text-sm font-medium border-neutral-900">
            Carrinho
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 text-xs text-white rounded-full w-5 h-5 grid place-items-center bg-neutral-900">{cartCount}</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

function DiscountBadge({ percent }: { percent: number }) {
  return <div className="absolute left-2 top-2 text-xs font-black px-2 py-1 rounded-sm bg-white text-neutral-900">{percent}% OFF</div>;
}

function ProductCard({ p, onAdd }: { p: Product; onAdd: () => void }) {
  return (
    <article className="group rounded-2xl overflow-hidden bg-white border border-neutral-200 hover:shadow-sm transition relative">
      {!!p.discount && <DiscountBadge percent={p.discount} />}
      <button aria-label="favorito" className="absolute right-2 top-2 text-lg opacity-80">♡</button>
      <div className="aspect-[3/4] bg-neutral-100 overflow-hidden">
        <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition" />
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <h3 className="font-medium leading-tight pr-2">{p.name}</h3>
          <span className="text-xs text-neutral-500">{p.brand}</span>
        </div>
        <p className="text-sm text-neutral-600">{p.color} • {p.size}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="font-semibold">R$ {p.price.toFixed(2).replace(".", ",")}</span>
          <button onClick={onAdd} className="text-sm underline underline-offset-4 hover:opacity-70">Adicionar</button>
        </div>
      </div>
    </article>
  );
}

function Select({ value, onChange, label, options }: { value: any; onChange: (v: any) => void; label: string; options: any[] | { value: string; label: string }[]; }) {
  const normalized = Array.isArray(options) && typeof options[0] === "string"
    ? (options as string[]).map((o) => ({ value: o, label: o }))
    : (options as { value: string; label: string }[]);
  return (
    <label className="text-sm">
      <span className="block text-neutral-600 mb-1">{label}</span>
      <select className="w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm bg-white" value={value} onChange={(e) => onChange(e.target.value)}>
        {normalized.map((o) => (<option key={o.value} value={o.value}>{o.label}</option>))}
      </select>
    </label>
  );
}

function CookiesBar({ onAccept }: { onAccept: () => void }) {
  return (
    <div className="fixed left-4 right-4 bottom-4 z-50">
      <div className="rounded-xl shadow-lg border p-4 bg-white flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="text-sm text-neutral-700">Utilizamos cookies para uma melhor experiência. Conheça nossa Política de Privacidade.</p>
        <button onClick={onAccept} className="rounded-full px-5 py-2 text-sm font-medium text-white bg-neutral-900">Aceitar</button>
      </div>
    </div>
  );
}

function CartDrawer({ open, onClose, items, subtotal, setQty, removeItem, clearCart, onCheckout }: {
  open: boolean; onClose: () => void; items: { product: Product; qty: number }[]; subtotal: number;
  setQty: (id: string, qty: number) => void; removeItem: (id: string) => void; clearCart: () => void; onCheckout: () => void; }) {
  return (
    <div className={`fixed inset-0 z-50 ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
      <div className={`absolute inset-0 bg-black/30 transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`} onClick={onClose} />
      <aside className={`absolute right-0 top-0 h-full w-full sm:w-[420px] bg-white border-l border-neutral-200 shadow-xl transform transition-transform ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-4 border-b border-neutral-200 flex items-center justify-between">
          <h4 className="font-semibold">Seu carrinho</h4>
          <button onClick={onClose} className="text-sm underline underline-offset-4">Fechar</button>
        </div>
        <div className="p-4 max-h-[65vh] overflow-auto divide-y divide-neutral-200">
          {items.length === 0 and <p className="text-sm text-neutral-600">Seu carrinho está vazio.</p>}
          {items.map(({ product, qty }) => (
            <div key={product.id} className="py-4 flex items-center gap-3">
              <img src={product.image} alt={product.name} className="w-16 h-20 object-cover rounded-lg border border-neutral-200" />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-medium leading-tight pr-2">{product.name}</p>
                  <button onClick={() => removeItem(product.id)} className="text-xs text-neutral-500 hover:underline">Remover</button>
                </div>
                <p className="text-xs text-neutral-500">{product.brand} • {product.color}</p>
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button onClick={() => setQty(product.id, Math.max(1, qty - 1))} className="w-7 h-7 rounded border border-neutral-300">-</button>
                    <input value={qty} onChange={(e) => setQty(product.id, Math.max(1, parseInt(e.target.value || '1', 10)))} className="w-10 text-center rounded border border-neutral-300 text-sm" />
                    <button onClick={() => setQty(product.id, qty + 1)} className="w-7 h-7 rounded border border-neutral-300">+</button>
                  </div>
                  <span className="font-medium">R$ {(product.price * qty).toFixed(2).replace('.', ',')}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="p-4 border-t border-neutral-200">
          <div className="flex items-center justify-between text-sm"><span>Subtotal</span><span className="font-semibold">R$ {subtotal.toFixed(2).replace('.', ',')}</span></div>
          <p className="text-xs text-neutral-500 mt-1">Frete combinado no WhatsApp.</p>
          <div className="mt-4 flex gap-2">
            <button onClick={clearCart} className="flex-1 rounded-xl border border-neutral-300 px-4 py-3 text-sm font-medium">Limpar</button>
            <button onClick={onCheckout} className="flex-1 rounded-xl text-white px-4 py-3 text-sm font-medium bg-neutral-900">Finalizar no WhatsApp</button>
          </div>
        </div>
      </aside>
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-neutral-200">
      <div className="max-w-6xl mx-auto px-4 py-10 text-sm text-neutral-500">
        © <span>{new Date().getFullYear()}</span> Lion Imports — Todos os direitos reservados.
      </div>
    </footer>
  );
}