import { Link } from 'react-router-dom';
import { LOOKS } from '../config/looks';
import { img } from '../config/brand';
import { useStore } from '../lib/store';
import { Countdown, Img, Newsletter, ProductCard, useTitle } from '../components/Ui';
const CRAFTS = [['pichwai', 'Pichwai', 'Nathdwara', 'Temple cloths of lotus ponds, cows and full moons, painted to change with the seasons.'], ['bagru', 'Bagru dabu', 'near Jaipur', 'Clay-resist block printing in madder red and iron black, dried on the ground in open sun.'], ['fresco', 'Fresco', 'Shekhawati', 'Merchant houses painted from floor to eave, in colour laid into wet lime plaster.']];
export default function Home() {
  useTitle(''); const { live, products } = useStore();
  return <>
    <section className="relative overflow-hidden bg-[#DCC296] xl:min-h-[min(860px,calc(100svh-116px))] xl:flex xl:items-center">
      <div className="hidden xl:block absolute inset-0 overflow-hidden"><img src={img('looks/hero.webp')} alt="Model in a green palm-embroidered jacket, floral kurta and wide trousers beside red fort walls" width={2000} height={1125} loading="lazy" className="heroimg w-full h-full object-cover object-[100%_60%]" /><div className="absolute inset-0 bg-gradient-to-r from-[#EAD7B4] from-5% via-[#E6D0A8]/75 via-[26%] to-transparent to-[42%]" /></div>
      <div className="wrap relative py-10 md:py-16"><div className="xl:max-w-[34%]">
        <h1 className="rise"><span className="block text-[3.35rem] sm:text-7xl lg:text-[5.4rem] leading-[.92] tracking-[-.02em]">THAR ATELIER</span><span className="sr-only"> — </span><span className="block font-sans text-[15px] sm:text-lg tracking-[.08em] mt-5 leading-snug">SPRING/SUMMER '27 GLOBAL CAPSULE</span></h1>
        <p className="mt-5 text-lg max-w-[36ch] rise" style={{ animationDelay: '.12s' }}>Bombers, trench coats and streetwear that carry the painted walls and printed cloth of Rajasthan.</p>
        <div className="mt-8 rise" style={{ animationDelay: '.24s' }}>{live ? <p className="font-serif text-3xl">The drop is live.</p> : <><p className="mb-3">Drops 1 January 2027, 00:00 IST</p><Countdown /></>}</div>
        <div className="mt-9 flex flex-wrap gap-3 rise" style={{ animationDelay: '.36s' }}><Link to="/shop" className="btn-dark">{live ? 'Shop the drop' : 'Pre-order now'}</Link><Link to="/lookbook" className="btn-line">See the lookbook</Link></div></div></div>
      <picture className="xl:hidden"><source media="(min-width: 768px)" srcSet={img('looks/hero.webp')} /><img src={img('looks/hero-m.webp')} alt="Model in a marigold kurta and floral dupatta before a carved plum door" width={900} height={1029} loading="lazy" className="w-full aspect-[7/8] md:aspect-video object-cover" /></picture>
    </section>

    <section className="wrap pt-20 md:pt-32"><div className="flex flex-wrap items-end justify-between gap-4 mb-10"><h2 className="text-4xl md:text-6xl max-w-[14ch]">Six pieces, one desert</h2><Link to="/shop" className="link text-lg">View all pieces</Link></div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-12">{['bomber', 'trench', 'silk', 'overshirt'].map(i => products.find(p => p.id === i)!).map(p => <ProductCard key={p.id} p={p} />)}</div></section>

    <section className="wrap pt-24 md:pt-36"><div className="grid md:grid-cols-12 gap-4 md:gap-6">
      <Link to="/lookbook" className="md:col-span-7 md:row-span-2 relative group overflow-hidden"><Img src={LOOKS[1].img} alt={`${LOOKS[1].title}: ${LOOKS[1].text}`} w={1080} className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.02]" /></Link>
      <div className="md:col-span-5 py-8 md:pl-8 self-center"><h2 className="text-4xl md:text-6xl">The lookbook</h2><p className="mt-4 text-lg text-ink-soft max-w-[40ch]">Four outfits, photographed among red walls, carved doors and arches.</p><Link to="/lookbook" className="btn-line mt-7">Open the lookbook</Link></div>
      <div className="md:col-span-5 grid grid-cols-2 gap-4 md:gap-6">{[LOOKS[3], LOOKS[4]].map(l => <Link key={l.img} to="/lookbook" className="overflow-hidden group"><Img src={l.img} alt={`${l.title}: ${l.text}`} w={1080} className="w-full aspect-[3/4] object-cover transition-transform duration-[1200ms] group-hover:scale-[1.02]" /></Link>)}</div>
    </div></section>

    <section className="bg-ink text-sand-100 mt-24 md:mt-36 py-20 md:py-32"><div className="wrap"><div className="grid md:grid-cols-2 gap-6 md:gap-16 mb-14"><h2 className="text-4xl md:text-6xl">Three towns, centuries of practice</h2><p className="text-lg text-sand-200 max-w-[52ch] self-end">Every surface in this capsule begins with a living Rajasthani tradition. We draw from it carefully, name where it comes from, and cut it into clothes made for a cold platform or a late dinner.</p></div>
      <div className="grid md:grid-cols-3 gap-10 md:gap-6">{CRAFTS.map(([k, t, place, d]) => <article key={k}><Img src={`art/${k}.webp`} alt={`Original ${t} inspired artwork`} className="w-full aspect-[4/5] object-cover" /><h3 className="text-3xl mt-5">{t}</h3><p className="text-gold-light">{place}</p><p className="mt-2 text-sand-200 max-w-[38ch]">{d}</p></article>)}</div>
      <Link to="/craft" className="btn mt-12 border border-gold-light text-gold-light hover:bg-gold-light hover:text-ink">Read about our craft</Link></div></section>

    <section className="wrap pt-24 md:pt-36 grid md:grid-cols-2 gap-10 md:gap-20 items-center"><div><h2 className="text-4xl md:text-6xl">Tell us where you are going</h2><p className="mt-4 text-lg text-ink-soft max-w-[46ch]">A gallery in Soho, a rooftop in Dubai, a cold week in Paris. Our Cultural Stylist builds the look, explains the story and suggests your size.</p><Link to="/stylist" className="btn-dark mt-7">Ask the stylist</Link></div>
      <div className="bg-sand-200 p-7 md:p-12"><h2 className="text-3xl md:text-4xl">Join the list</h2><p className="mt-3 mb-6 text-ink-soft">{live ? 'One letter before the next drop, and one when it opens.' : 'One letter before the drop, and one when it opens.'}</p><Newsletter /></div></section>
  </>;
}
