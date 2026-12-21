import SizeQuiz, { SizeTable } from '../components/SizeQuiz';
import { REGIONS } from '../config/sizes';
import type { SizeRegion } from '../config/duties';
import { useStore } from '../lib/store';
import { PageHead, useTitle } from '../components/Ui';
export default function SizeGuide() { useTitle('Size guide'); const { region, setRegion } = useStore(); return <><PageHead title="Size guide">Measurements are of the body, not the garment. If you are between sizes, choose the larger for outerwear.</PageHead><div className="wrap grid lg:grid-cols-[1.7fr_1fr] gap-12 lg:gap-16 items-start"><div className="min-w-0"><label className="inline-block mb-6"><span className="lbl">Your region</span><select className="field w-48" value={region} onChange={e => setRegion(e.target.value as SizeRegion)}>{REGIONS.map(r => <option key={r}>{r}</option>)}</select></label><SizeTable />
  <div className="prose-lux"><h2>How to measure</h2><h3>Chest</h3><p>Pass the tape under your arms and across the fullest part of your chest. Breathe out and keep it level.</p><h3>Waist</h3><p>Measure where you naturally bend to the side, usually just above the navel.</p><h3>Hip</h3><p>Stand with your feet together and measure around the widest point.</p><h3>Inseam</h3><p>Measure from the top of the inner thigh to the ankle bone.</p></div></div>
  <aside className="bg-sand-50 border border-sand-300 p-6 md:p-8 lg:sticky lg:top-28"><h2 className="text-3xl mb-5">Find my size</h2><SizeQuiz /></aside></div></>; }
