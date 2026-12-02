import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, CheckCheck, Gift, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { bagCount, bagTotal, changeQuantity, filterProducts, money, numeral, products, type Bag, type Category, type Product } from '@/lib/shop';
import hero from '@/assets/hero.jpg';
import craft from '@/assets/craft.webp';
import panna from '@/assets/panna.jpg';
import tercha from '@/assets/tercha.jpg';
import muslin from '@/assets/muslin.jpg';
import shawl from '@/assets/shawl.jpg';
const images: Record<string, string> = { panna, tercha, muslin, shawl };
const categories: Category[] = ['সব', 'জামদানি', 'মসলিন', 'নকশী ওড়না'];
const motifs = ['পান্না হাজার', 'তেরছা', 'অঙ্গুরলতা', 'দুবলি জাল', 'কলকা পাড়', 'হাজার বুটি'];
function LoomMark() {
  return <svg className="loom-mark" viewBox="0 0 32 40" fill="none" aria-hidden="true"><path d="M5 4v32M12 4v32M20 4v32M27 4v32M2 11h28M2 18h28M2 25h28M2 32h28" stroke="currentColor" strokeWidth="1"/><path d="m5 5 22 29M27 5 5 34" stroke="currentColor" strokeWidth="1"/></svg>;
}
function Brand() { return <a href="#top" className="brand" aria-label="তন্তু — প্রথম পাতা"><LoomMark/><span className="brand-name">তন্তু</span></a>; }
export function Tontu() {
  const [category, setCategory] = useState<Category>('সব');
  const [bag, setBag] = useState<Bag>({});
  const [bagOpen, setBagOpen] = useState(false);
  const [selected, setSelected] = useState<Product | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [email, setEmail] = useState('');
  const photoRef = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } });
    }, { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 100);
        if (photoRef.current && !reducedMotion) photoRef.current.style.transform = `translate3d(${pointerX}px, ${Math.min(window.scrollY * 0.13, 110) + pointerY}px, 0)`;
      });
    };
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      pointerX = (event.clientX / window.innerWidth - 0.5) * 12;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 8;
      update();
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('pointermove', onPointer, { passive: true });
    update();
    return () => { observer.disconnect(); cancelAnimationFrame(frame); window.removeEventListener('scroll', update); window.removeEventListener('pointermove', onPointer); };
  }, []);
  const addToBag = (product: Product) => {
    setBag(current => changeQuantity(current, product.id, 1));
    setConfirmed(false);
    setSelected(null);
    setBagOpen(true);
  };
  const count = bagCount(bag);
  return <>
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <Brand/>
      <nav className="main-nav" aria-label="প্রধান নেভিগেশন"><a href="#collection">সংগ্রহ</a><a href="#craft">তাঁতঘর</a><a href="#story">গল্প</a></nav>
      <Button variant="bag" size="free" onClick={() => setBagOpen(true)}><ShoppingBag size={15}/><span aria-live="polite">ব্যাগ ({numeral(count)})</span></Button>
    </header>
    <main>
      <section className="hero" id="top" aria-label="তন্তু — হাতে বোনা ঐতিহ্য">
        <img ref={photoRef} className="hero-photo" src={hero} alt="রোদে মেলে রাখা সোনালি বুটির হাতিরদাঁত-সাদা ঢাকাই জামদানি" fetchPriority="high"/>
        <div className="hero-copy">
          <div className="hero-badge"><span className="text-gold">✦</span> সোনারগাঁও · হাতে বোনা ঐতিহ্য</div>
          <h1>সুতোয় বোনা<br/>শতাব্দীর <em>কাব্য</em></h1>
          <p className="hero-subtitle">জামদানি ও মসলিনের ভাঁজে ভাঁজে, বাংলার চিরন্তন সৌন্দর্য।</p>
          <div className="hero-actions"><Button variant="editorial" size="free" asChild><a href="#collection">সংগ্রহ দেখুন <ArrowUpRight/></a></Button><Button variant="silk" size="free" asChild><a href="#story">আমাদের গল্প</a></Button></div>
        </div>
        <div className="hero-meta"><span>স্থাপিত ২০১৮ · সোনারগাঁও</span><span>২০০ কাউন্ট খাঁটি মসলিন</span></div>
        <a href="#collection" className="scroll-cue" aria-label="সংগ্রহে যান"><span>আরও দেখুন</span><ArrowDown size={18} strokeWidth={1}/></a>
      </section>
      <section className="page-section" id="collection">
        <div className="collection-heading reveal"><div><div className="eyebrow">মৌসুমি সংগ্রহ · ০১</div><h2 className="section-title">হাতের স্পর্শে গড়া<br/>একেকটি অদ্বিতীয় বুনন</h2></div>
          <div className="filters" aria-label="সংগ্রহের ধরন">{categories.map(item => <Button key={item} variant={category === item ? 'selected' : 'filter'} size="free" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</Button>)}</div>
        </div>
        <div className="product-grid">{filterProducts(category).map(product => <article key={product.id}>
          <Button className="product-photo-button" variant="ghost" size="free" onClick={() => setSelected(product)} aria-label={`${product.name} — বিস্তারিত দেখুন`}>
            <img src={images[product.id]} className="product-photo" alt={product.name} loading="lazy"/>
            <span className="photo-label">হাতে বোনা</span><span className="photo-arrow"><ArrowUpRight size={17}/></span>
          </Button>
          <h3 className="product-title">{product.name}</h3><p className="product-description">{product.description}</p>
          <div className="product-bottom"><span className="product-price">{money(product.price)}</span><Button variant="textile" size="free" onClick={() => addToBag(product)}>ব্যাগে যোগ করুন <Plus size={13}/></Button></div>
        </article>)}</div>
        <p className="collection-note"><span className="text-gold">✦</span> প্রতিটি বুনন স্বতন্ত্র। প্রতিটি শাড়িতে একজন কারিগরের স্বাক্ষর।</p>
      </section>
      <section className="page-section craft-section" id="craft">
        <div className="craft-photo-wrap reveal"><img className="craft-photo" src={craft} alt="কাঠের জামদানি তাঁতে সূক্ষ্ম সুতো বুনছেন একজন মাস্টার তাঁতি" loading="lazy"/><div className="craft-caption"><span>তন্তুর তাঁতঘর · সোনারগাঁও</span><span>ঐতিহ্যের উত্তরাধিকার</span></div></div>
        <div className="reveal" id="story"><div className="eyebrow">বুননের পেছনের গল্প · ০২</div><h2 className="craft-title">যন্ত্রে নয়, প্রতিটি বুটি ওঠে<br/>মাস্টার তাঁতির<br/><span className="text-accent">মনের ছন্দে।</span></h2>
          <p className="craft-copy">সোনারগাঁয়ের নিভৃত তাঁতঘরে, প্রজন্ম থেকে প্রজন্মে বয়ে চলেছে এক নিঃশব্দ শিল্প। হাতে কাটা সুতো আর অগণিত দিনের ধৈর্যে জন্ম নেয় তন্তুর প্রতিটি বুনন।</p>
          <p className="craft-copy">আমরা শুধু শাড়ি বুনি না। বুনে রাখি স্মৃতি, মমতা আর বাংলার হারিয়ে না যাওয়া গল্প।</p>
          <div className="metrics"><div className="metric"><strong>১৬৪০ ঘণ্টা</strong><span>একটি রাজকীয় শাড়ির বুনন</span></div><div className="metric"><strong>৪২ জন</strong><span>মাস্টার কারিগর পরিবার</span></div><div className="metric"><strong>১০০%</strong><span>খাঁটি হাতে কাটা সুতা</span></div></div>
        </div>
      </section>
      <section className="marquee" aria-label="জামদানির ঐতিহ্যবাহী নকশা"><div className="marquee-track">{[0,1].map(copy => <div className="marquee-sequence" key={copy} aria-hidden={copy === 1}>{motifs.map(motif => <span className="inline-flex items-center gap-8" key={motif}>{motif}<i>✦</i></span>)}</div>)}</div></section>
      <section className="page-section gift-section" id="gifting">
        <div className="gift-banner reveal"><div><div className="eyebrow"><Gift size={16}/> মমতায় মোড়ানো</div><h2 className="gift-title">প্রিয়জনকে উপহার দিন</h2><p className="gift-description">তন্তু স্বর্ণালী কাঠের বাক্স — একটি বুনন, আজীবনের স্মৃতি।</p></div>
          <form className="gift-form" onSubmit={event => event.preventDefault()}><label htmlFor="gift-email">নিউজলেটার ও উপহারের খোঁজখবর</label><div className="email-field"><input id="gift-email" type="email" required value={email} onChange={event => setEmail(event.target.value)} placeholder="আপনার ইমেইল ঠিকানা"/><Button type="submit" variant="ghost" size="icon" disabled aria-label="অনুরোধ পাঠান" title="যোগাযোগের ঠিকানা যুক্ত হলে চালু হবে"><ArrowRight/></Button></div><p className="form-note">নিবন্ধন শীঘ্রই শুরু হবে।</p></form>
        </div>
        <footer className="footer"><div className="footer-grid"><div><Brand/><p className="footer-copy mt-3">ঢাকাই তন্তু ও মসলিন ঘর</p></div><div><p className="footer-label">আমাদের ঠিকানা</p><p className="footer-copy">পানাম নগর রোড, সোনারগাঁও<br/>নারায়ণগঞ্জ, বাংলাদেশ</p></div><div><p className="footer-label">যোগাযোগ</p><a className="footer-copy" href="#gifting">উপহার ও বিশেষ অনুরোধ <ArrowUpRight className="inline" size={12}/></a><p className="footer-copy">সোনারগাঁয়ের তাঁতঘরে স্বাগতম</p></div><div><p className="footer-label">সামাজিক মাধ্যম</p><p className="footer-copy">ইনস্টাগ্রাম · ফেসবুক</p><a className="footer-copy" href="#story">আমাদের গল্প <ArrowUpRight className="inline" size={12}/></a></div></div><div className="footer-bottom"><span>© ২০২৬ তন্তু — ঢাকাই তন্তু ও মসলিন ঘর</span><span>সোনারগাঁয়ে বোনা, ভালোবাসায় গড়া। <span className="text-gold">✦</span></span></div></footer>
      </section>
    </main>
    <Dialog open={selected !== null} onOpenChange={open => { if (!open) setSelected(null); }}>
      <DialogContent className="product-dialog">{selected && <><img src={images[selected.id]} className="product-dialog-photo" alt={selected.name}/><div className="pt-5"><div className="eyebrow">হাতে বোনা ঐতিহ্য</div><DialogTitle className="font-display text-3xl leading-relaxed">{selected.name}</DialogTitle><DialogDescription className="mt-3 leading-relaxed">{selected.description}</DialogDescription><p className="text-2xl mt-4">{money(selected.price)}</p><dl className="detail-metrics"><div><dt>বুননের সময়</dt><dd>{selected.time}</dd></div><div><dt>সুতোর সূক্ষ্মতা</dt><dd>{selected.count}</dd></div><div><dt>মাপ ও ব্লাউজ</dt><dd>{selected.size}</dd></div></dl><p className="text-xs text-muted-foreground mb-5">হাতে বোনা কাপড়ে নকশা ও রঙের সামান্য ভিন্নতাই তার স্বকীয়তা।</p><Button variant="editorial" size="free" onClick={() => addToBag(selected)}>ব্যাগে যোগ করুন <Plus/></Button></div></>}</DialogContent>
    </Dialog>
    <Sheet open={bagOpen} onOpenChange={setBagOpen}><SheetContent className="bag-content"><SheetTitle className="font-display text-3xl leading-relaxed">আপনার ব্যাগ <span className="text-muted-foreground text-lg">({numeral(count)})</span></SheetTitle><SheetDescription>যত্নে বেছে নেওয়া আপনার প্রিয় বুনন।</SheetDescription>
      {confirmed ? <div className="flex flex-1 flex-col items-center justify-center text-center gap-5"><CheckCheck className="text-accent" size={45}/><h3 className="text-2xl">আপনার বাছাই সম্পন্ন হয়েছে</h3><p className="text-muted-foreground text-sm">এটি অর্ডার নিশ্চিতকরণের নমুনা।<br/>কোনো অর্ডার পাঠানো বা অর্থ নেওয়া হয়নি।</p><p className="text-xl">{money(bagTotal(bag))}</p><Button variant="editorial" size="free" onClick={() => { setConfirmed(false); setBagOpen(false); }}>সংগ্রহে ফিরে যান <ArrowRight/></Button></div> : count === 0 ? <div className="flex flex-1 flex-col items-center justify-center gap-5"><ShoppingBag size={42} strokeWidth={1}/><h3 className="text-2xl">ব্যাগে এখনও কিছু নেই</h3><p className="text-muted-foreground text-sm">আপনার প্রথম বুননটি বেছে নিন।</p><Button variant="editorial" size="free" onClick={() => setBagOpen(false)} asChild><a href="#collection">সংগ্রহ দেখুন <ArrowUpRight/></a></Button></div> : <>
        <div className="bag-items">{products.filter(product => (bag[product.id] ?? 0) > 0).map(product => <div className="bag-item" key={product.id}><img src={images[product.id]} alt={product.name}/><div><h3 className="text-base leading-relaxed">{product.name}</h3><p className="text-sm text-muted-foreground">{money(product.price)}</p><div className="flex justify-between items-center"><div className="quantity-control"><Button size="icon" variant="ghost" aria-label={`${product.name} — পরিমাণ কমান`} onClick={() => setBag(current => changeQuantity(current, product.id, -1))}><Minus size={13}/></Button><span aria-live="polite">{numeral(bag[product.id] ?? 0)}</span><Button size="icon" variant="ghost" aria-label={`${product.name} — পরিমাণ বাড়ান`} onClick={() => setBag(current => changeQuantity(current, product.id, 1))}><Plus size={13}/></Button></div><Button size="icon" variant="ghost" title="সরিয়ে দিন" aria-label={`${product.name} — সরিয়ে দিন`} onClick={() => setBag(current => { const next = { ...current }; delete next[product.id]; return next; })}><Trash2 size={15}/></Button></div></div></div>)}</div>
        <div><div className="bag-total"><span>সর্বমোট</span><span aria-live="polite">{money(bagTotal(bag))}</span></div><Button className="w-full" variant="editorial" size="free" onClick={() => setConfirmed(true)}>অর্ডার নিশ্চিত করুন <Check/></Button><p className="text-center text-xs text-muted-foreground mt-3">নমুনা অর্ডার · কোনো অর্থ নেওয়া হবে না</p></div>
      </>}
    </SheetContent></Sheet>
  </>;
}
