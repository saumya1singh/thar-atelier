import type { Size } from './sizes';
export interface Hotspot { title: string; body: string; /** metres, garment space (see art/jobs.js) */ p: [number, number, number] }
export interface Product {
  id: string; slug: string; name: string; category: 'Outerwear' | 'Tops' | 'Trousers'; craft: 'Pichwai' | 'Bagru' | 'Fresco' | 'Zari' | 'Miniature'; colour: string; swatch: string;
  price: number; lines: [string, string, string]; story: string[]; materials: string[]; care: string[]; fit: string; warmth: 1 | 2 | 3; formality: 1 | 2 | 3;
  stock: Record<Size, number>; pairs: string[]; hotspots: Hotspot[]; view: { cy: number; d: number }; edition: number; rank: number;
}
export const PRODUCTS: Product[] = [
  {
    id: 'bomber', slug: 'indigo-pichwai-bomber', name: 'Indigo Pichwai Bomber', category: 'Outerwear', craft: 'Pichwai', colour: 'Indigo', swatch: '#1B2852', price: 38500, edition: 120, rank: 1, warmth: 2, formality: 2,
    lines: ['A structured bomber in deep indigo cotton-silk.', 'Lotus ponds across the front; two cows beneath a full moon on the back.', 'Brushed-gold zip, ribbed collar, cuffs and hem.'],
    story: ['Pichwai cloths are painted to hang behind the image of Shrinathji at Nathdwara, a temple town in the hills north of Udaipur. Each season has its own backdrop: summer brings lotus ponds, and the autumn full moon of Sharad Purnima brings a silver-white disc over a night sky.', 'This bomber borrows both. Rows of lotuses open across the chest and sleeves, while the back panel is a single moonlit scene with two cows turned towards each other, their flanks marked with vermilion handprints as they are for the festival of Gopashtami.', 'We keep the devotional figure itself off the garment. The lotus, the moon and the cows carry the setting; the deity stays in the temple.'],
    materials: ['Shell: 68% cotton, 32% mulberry silk twill', 'Lining: 100% madder cupro', 'Rib: cotton with 4% elastane', 'Brushed-brass two-way zip'],
    care: ['Dry clean only', 'Hang on a wide-shouldered hanger', 'Store away from direct sun to protect the indigo', 'Do not iron directly on the artwork'],
    fit: 'Boxy through the body and cropped at the hip. Take your usual size.', stock: { XS: 6, S: 12, M: 14, L: 11, XL: 5, XXL: 3 }, pairs: ['trousers', 'overshirt'], view: { cy: 1.225, d: 3.55 },
    hotspots: [
      { title: 'Lotus pond', body: 'Lotuses in rows are the classic summer Pichwai ground. Each bloom is outlined in gold, as a temple painter would finish it.', p: [.13, 1.33, .15] },
      { title: 'Full moon and cows', body: 'The back is one uninterrupted scene from Sharad Purnima, the autumn full moon. Turn the garment to see it whole.', p: [0, 1.30, -.17] },
      { title: 'Ribbed hem', body: 'A dense cotton rib holds the blouson shape and stops the hem from lifting when you raise your arms.', p: [-.12, .98, .14] },
      { title: 'Brushed-gold zip', body: 'A two-way brass zip, brushed by hand so that it reads as antique gold instead of bright metal.', p: [0, 1.16, .18] },
    ],
  },
  {
    id: 'trench', slug: 'bagru-dabu-trench-coat', name: 'Bagru Dabu Trench Coat', category: 'Outerwear', craft: 'Bagru', colour: 'Sand', swatch: '#C6A672', price: 52000, edition: 80, rank: 2, warmth: 3, formality: 3,
    lines: ['A belted, double-breasted trench in sand cotton gabardine.', 'Flowers and paisleys printed in the Bagru manner, in madder and iron black.', 'Peaked lapels, gold buttons and a deep border at the hem.'],
    story: ['Bagru, a town about thirty kilometres from Jaipur, is home to the Chhipa community of printers. Their dabu technique uses a paste of clay, lime and gum, pressed on with a carved wooden block. Where the paste sits, the dye cannot reach.', 'The palette comes from the kitchen and the workshop: black from iron fermented with jaggery, red from alum and madder root. The cloth dries on the ground under open sun between every stage.', 'On this coat a small flower and a paisley alternate from shoulder to knee, then grow into a dark border at the hem, the way a traditional length of Bagru cloth is finished.'],
    materials: ['Shell: 100% long-staple cotton gabardine, 260 gsm', 'Lapels and belt: washed cotton twill', 'Lining: 100% viscose', 'Antique-gold buttons and buckle'],
    care: ['Dry clean recommended', 'Cool iron on reverse', 'Small variations in the print are part of the method', 'Brush off dust before storing'],
    fit: 'Tailored at the waist with a full skirt. Size up for heavy knitwear.', stock: { XS: 4, S: 8, M: 10, L: 8, XL: 4, XXL: 2 }, pairs: ['trousers', 'hoodie'], view: { cy: .98, d: 4.7 },
    hotspots: [
      { title: 'Flower and paisley', body: 'Two blocks alternate in offset rows. In Bagru, small motifs like these are called buti.', p: [-.15, 1.22, .13] },
      { title: 'Peaked lapel', body: 'Cut in iron-black twill with a gold edge stitch, so that the face is framed by a plain surface.', p: [.075, 1.38, .16] },
      { title: 'Belt and buckle', body: 'A self-lined belt that cinches the waist and gives the skirt its movement.', p: [0, 1.125, .16] },
      { title: 'The border', body: 'Large paisleys on a dark ground close the design, as on a traditional printed length.', p: [.12, .50, .22] },
    ],
  },
  {
    id: 'overshirt', slug: 'fresco-print-overshirt', name: 'Fresco Print Overshirt', category: 'Tops', craft: 'Fresco', colour: 'Ivory', swatch: '#ECDCBC', price: 21500, edition: 160, rank: 3, warmth: 1, formality: 1,
    lines: ['A boxy overshirt in dry-handle ivory cotton.', 'Painted arches with elephants, peacocks, cows and cypress trees.', 'Two flap pockets and warm gold buttons.'],
    story: ['In Shekhawati, north of Jaipur, merchant families covered their courtyard houses with paintings. The towns of Mandawa, Nawalgarh and Fatehpur are often described as an open-air gallery.', 'The painters worked into wet lime plaster in a method known locally as ala gila, then burnished the wall until it shone. Blues, ochres and brick reds have lasted more than a century of desert weather.', 'Our print sets a small scene inside each arch, row upon row, like the façade of a haveli. Pale flecks run through the colour in memory of worn plaster.'],
    materials: ['100% organic cotton canvas, 210 gsm', 'Garment washed for softness', 'Gold-finish metal buttons'],
    care: ['Machine wash cold, inside out', 'Line dry in shade', 'Warm iron on reverse', 'Do not bleach'],
    fit: 'Relaxed, made to layer over a T-shirt. Size down for a neater shape.', stock: { XS: 8, S: 16, M: 20, L: 18, XL: 10, XXL: 6 }, pairs: ['trousers', 'bomber'], view: { cy: 1.19, d: 3.55 },
    hotspots: [
      { title: 'Haveli arches', body: 'The scalloped arch is drawn from the courtyards of Shekhawati merchant houses.', p: [-.13, 1.10, .15] },
      { title: 'Flap pockets', body: 'Two chest pockets, with the print carried across the flap so the scene is not broken.', p: [.122, 1.30, .15] },
      { title: 'Marigold bands', body: 'Narrow floral bands divide the rows, as painted borders divide a frescoed wall.', p: [.06, .99, .18] },
    ],
  },
  {
    id: 'trousers', slug: 'zari-edge-tailored-trousers', name: 'Zari-Edge Tailored Trousers', category: 'Trousers', craft: 'Zari', colour: 'Obsidian', swatch: '#171412', price: 24500, edition: 200, rank: 4, warmth: 2, formality: 3,
    lines: ['Straight, high-rise trousers in obsidian wool blend.', 'A woven gold zari stripe runs the length of each side seam.', 'Paisley border at the hem and a pressed front crease.'],
    story: ['Zari is thread wrapped in fine metal, long used in Rajasthan to edge turbans, odhnis and wedding dress. The border tells you how the cloth is meant to hang and where the eye should finish.', 'Here it does the work of a tuxedo stripe. A band of rosettes follows the outer seam from waistband to hem, then meets a wide border of paisleys on a gold ground.', 'The rest is left quiet: a fine tonal stripe, a clean waistband, one gold button.'],
    materials: ['Shell: 72% wool, 28% viscose', 'Trim: metallic zari on cotton base', 'Half-lined to the knee in cupro'],
    care: ['Dry clean only', 'Press with a cloth over the zari', 'Hang from the hem', 'Keep perfume away from metallic thread'],
    fit: 'High rise and straight through the leg. True to waist size.', stock: { XS: 9, S: 18, M: 22, L: 20, XL: 12, XXL: 7 }, pairs: ['bomber', 'silk'], view: { cy: .56, d: 4.2 },
    hotspots: [
      { title: 'Side stripe', body: 'Gold zari from waistband to hem, in place of the satin stripe on evening trousers.', p: [.195, .62, 0] },
      { title: 'Paisley hem', body: 'A deep border weights the hem so that the leg falls straight.', p: [-.11, .14, .09] },
      { title: 'Clean waistband', body: 'High rise, narrow loops and a single gold button.', p: [0, 1.05, .13] },
    ],
  },
  {
    id: 'hoodie', slug: 'block-print-relaxed-hoodie', name: 'Block-Print Relaxed Hoodie', category: 'Tops', craft: 'Bagru', colour: 'Neem Green', swatch: '#46523F', price: 16500, edition: 240, rank: 5, warmth: 2, formality: 1,
    lines: ['A heavyweight relaxed hoodie in neem green.', 'Ivory flowers in a hand-block repeat, with a large medallion on the back.', 'Kangaroo pocket and gold-tipped drawcords.'],
    story: ['A printing block starts as a piece of seasoned teak or sheesham. The carver draws the design on whitened wood and cuts away everything that should not touch the cloth. One flower may need three blocks: outline, fill and centre.', 'A printer lines up each impression by eye, using a small registration mark at the corner. The rhythm of hand, block and table is audible from the street in Bagru and Sanganer.', 'We put that repeat on the most everyday garment we could think of, then enlarged one flower to fill the back.'],
    materials: ['100% organic cotton loopback, 420 gsm', 'Cotton rib with elastane', 'Metal-tipped cotton drawcords'],
    care: ['Machine wash cold, inside out', 'Dry flat', 'Do not tumble dry', 'Iron on reverse'],
    fit: 'Dropped shoulder and roomy body. Take your usual size for a relaxed fit.', stock: { XS: 12, S: 24, M: 30, L: 28, XL: 16, XXL: 10 }, pairs: ['trousers', 'trench'], view: { cy: 1.36, d: 3.85 },
    hotspots: [
      { title: 'Block repeat', body: 'Offset rows of flowers and sprigs, in the spacing a printer would use on a six-metre table.', p: [-.14, 1.26, .15] },
      { title: 'Back medallion', body: 'One flower, enlarged. Turn the hoodie to see it.', p: [0, 1.32, -.18] },
      { title: 'Gold-tipped cords', body: 'Flat cotton cords finished with small metal tips.', p: [.047, 1.31, .19] },
    ],
  },
  {
    id: 'silk', slug: 'vermilion-miniature-silk-jacket', name: 'Vermilion Miniature Silk Jacket', category: 'Outerwear', craft: 'Miniature', colour: 'Vermilion', swatch: '#B02C1A', price: 46500, edition: 60, rank: 6, warmth: 1, formality: 3,
    lines: ['A lean, stand-collar jacket in vermilion silk.', 'Peacocks, deer and cypress trees from Rajput miniature painting.', 'Midnight-blue lotus border and eight gold buttons.'],
    story: ['Rajput miniatures were painted for the courts of Mewar, Bundi, Kishangarh and Jaipur, on burnished paper small enough to hold in the hand. Artists worked with brushes made from a few squirrel hairs and pigments ground from stone.', 'Vermilion was the great background colour. It pushes the figures forward and makes a small page feel like a stage.', 'We kept the flat red field and the small, separate incidents: a peacock turning, a deer beside a cypress, a drifting cloud. On the back, one peacock stands before a night sky with the moon above.'],
    materials: ['Shell: 100% mulberry silk satin, 22 momme', 'Lining: 100% midnight silk habotai', 'Gold-finish shank buttons'],
    care: ['Dry clean only', 'Steam from the inside', 'Store in the cotton garment bag supplied', 'Keep away from direct sun'],
    fit: 'Slim through the shoulder and waist. Size up if between sizes.', stock: { XS: 3, S: 6, M: 8, L: 6, XL: 3, XXL: 1 }, pairs: ['trousers', 'overshirt'], view: { cy: 1.20, d: 3.55 },
    hotspots: [
      { title: 'Vermilion field', body: 'The flat red ground of Rajput painting. It brings every small figure forward.', p: [-.11, 1.32, .14] },
      { title: 'Peacock and moon', body: 'A single scene set in a round frame on the back. Turn the jacket to see it.', p: [0, 1.29, -.16] },
      { title: 'Lotus border', body: 'A midnight-blue border with lotuses and buds, like the margin around a painted page.', p: [.12, .90, .15] },
      { title: 'Stand collar', body: 'A short collar in midnight blue, close to the neck and clean over a shirt.', p: [.04, 1.545, .08] },
    ],
  },
];
export const bySlug = (s?: string) => PRODUCTS.find(p => p.slug === s);
export const byId = (id: string) => PRODUCTS.find(p => p.id === id)!;
