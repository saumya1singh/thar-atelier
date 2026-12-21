import { useState } from 'react';
import { SIZES, type Size } from '../config/sizes';
import { useStore } from '../lib/store';
import { PageHead, ProductCard, useTitle } from '../components/Ui';
const Sel = ({ l, v, set, o }: { l: string; v: string; set: (s: string) => void; o: [string, string][] }) => <label className="flex-1 min-w-[140px] sm:flex-none"><span className="lbl">{l}</span><select className="field sm:w-44 cursor-pointer" value={v} onChange={e => set(e.target.value)}>{o.map(([a, b]) => <option key={a} value={a}>{b}</option>)}</select></label>;
export default function Shop() {
  useTitle('Shop'); const { products } = useStore(); const [cat, setCat] = useState(''), [craft, setCraft] = useState(''), [size, setSize] = useState(''), [sort, setSort] = useState('featured');
  const list = products.filter(p => (!cat || p.category === cat) && (!craft || p.craft === craft) && (!size || p.stock[size as Size] > 0)).sort((a, b) => sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : sort === 'name' ? a.name.localeCompare(b.name) : a.rank - b.rank);
  const active = cat || craft || size, reset = () => { setCat(''); setCraft(''); setSize(''); }, u = (k: 'category' | 'craft'): [string, string][] => [...new Set(products.map(p => p[k]))].map(x => [x, x]);
  return <><PageHead title="The capsule">Six pieces in small numbered editions. Prices exclude duties, which you will see in your bag before you order.</PageHead>
    <div className="wrap"><div className="flex flex-wrap gap-4 items-end border-y border-sand-300 py-5"><Sel l="Category" v={cat} set={setCat} o={[['', 'All'], ...u('category')]} /><Sel l="Craft" v={craft} set={setCraft} o={[['', 'All'], ...u('craft')]} /><Sel l="Size in stock" v={size} set={setSize} o={[['', 'Any'], ...SIZES.map(s => [s, s] as [string, string])]} /><div className="hidden lg:block flex-1" /><Sel l="Sort by" v={sort} set={setSort} o={[['featured', 'Featured'], ['low', 'Price, low to high'], ['high', 'Price, high to low'], ['name', 'Name']]} /></div>
      <p className="py-5 text-ink-mute" role="status">{list.length} {list.length === 1 ? 'piece' : 'pieces'}{active && <button onClick={reset} className="link ml-4 text-ink">Clear filters</button>}</p>
      {list.length ? <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 md:gap-x-8 gap-y-12 md:gap-y-16">{list.map((p, i) => <ProductCard key={p.id} p={p} eager={i < 3} />)}</div> : <div className="py-20 text-center"><h2 className="text-3xl mb-3">Nothing matches those filters</h2><p className="mb-6 text-ink-soft">Try another craft or size.</p><button className="btn-dark" onClick={reset}>Clear filters</button></div>}</div></>;
}
