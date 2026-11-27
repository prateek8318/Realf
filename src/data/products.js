// Product catalogue. Photos live in /public/products (see CREDITS.md for sources & licences).
// Prices are placeholders — edit freely.
export const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'condoms', label: 'Condoms' },
  { id: 'flavoured', label: 'Flavoured' },
  { id: 'lubes', label: 'Lubes & Gels' },
  { id: 'play', label: 'Play' },
]

export const PRODUCTS = [
  // ---- condoms
  { id: 'thin-feel', cat: 'condoms', name: 'Durex Thin Feel', tag: 'Bestseller', desc: 'Thinner latex for a closer, more natural feel.', size: '10 condoms', price: 299, mrp: 345, img: '/products/thin-feel-box.jpg', rating: 4.8 },
  { id: 'fetherlite', cat: 'condoms', name: 'Durex Fetherlite Ultra', tag: 'Ultra thin', desc: 'Our thinnest classic — easy-on shape, ultra fine.', size: '12 condoms', price: 349, mrp: 399, img: '/products/fetherlite-box.jpg', rating: 4.7 },
  { id: 'performa', cat: 'condoms', name: 'Durex Performa', tag: 'Extra time', desc: 'Climax-delay lubricant for longer-lasting pleasure.', size: '10 condoms', price: 399, mrp: 449, img: '/products/performa-packet.jpg', rating: 4.6 },
  { id: 'extra-safe', cat: 'condoms', name: 'Durex Extra Safe', tag: 'Reassurance', desc: 'Slightly thicker with extra lubricant for peace of mind.', size: '6 condoms', price: 229, mrp: 260, img: '/products/extra-safe-box.jpg', rating: 4.5 },
  { id: 'love', cat: 'condoms', name: 'Durex Love', tag: 'Easy-on', desc: 'Anatomic easy-on shape. Playful, comfortable fit.', size: '6 condoms', price: 199, mrp: 230, img: '/products/love-box.jpg', rating: 4.5 },
  { id: 'classic', cat: 'condoms', name: 'Durex Classic Natural', tag: 'Everyday', desc: 'Natural rubber latex, silicone lubricated.', size: '3 condoms', price: 99, mrp: 120, img: '/products/classic-packet.jpg', rating: 4.4 },

  // ---- flavoured
  { id: 'flavour-grape', cat: 'flavoured', name: 'Durex Flavoured · Wild Grape', tag: 'Flavoured', desc: 'Sweet grape aroma, sugar-free. Dotted texture.', size: '10 condoms', price: 279, mrp: 320, img: '/products/flavour-grape.jpg', rating: 4.6 },
  { id: 'flavour-mint', cat: 'flavoured', name: 'Durex Flavoured · Cool Mint', tag: 'Flavoured', desc: 'Fresh mint with a subtle tingling finish.', size: '10 condoms', price: 279, mrp: 320, img: '/products/flavour-mint.jpg', rating: 4.5 },
  { id: 'flavour-blueberry', cat: 'flavoured', name: 'Durex Flavoured · Blueberry', tag: 'New', desc: 'Juicy blueberry, ribbed for extra sensation.', size: '10 condoms', price: 279, mrp: 320, img: '/products/flavour-blue.jpg', rating: 4.6 },

  // ---- lubes
  { id: 'massage-2in1', cat: 'lubes', name: 'Durex Play Massage 2-in-1', tag: 'Lube + massage', desc: 'Silky body-massage gel and intimate lubricant with Vitamin E.', size: '200 ml', price: 549, mrp: 625, img: '/products/massage-lube.jpg', rating: 4.8 },
  { id: 'caramel-lube', cat: 'lubes', name: 'Flavoured Lube · Salted Caramel', tag: 'Flavoured', desc: 'Water-based, edible-safe, condom compatible.', size: '100 ml', price: 449, mrp: 499, img: '/products/caramel-lube.jpg', rating: 4.6 },

  // ---- play
  { id: 'hands-off', cat: 'play', name: 'Hands Off — Play Cuffs', tag: 'Play', desc: 'Polished metal cuffs with quick-release key.', size: '1 pair', price: 699, mrp: 799, img: '/products/play-cuffs.jpg', rating: 4.5 },
  { id: 'eyes-off', cat: 'play', name: 'Eyes Off — Masquerade Mask', tag: 'Play', desc: 'Lace-trimmed eye mask for a little mystery.', size: '1 piece', price: 499, mrp: 599, img: '/products/play-mask.jpg', rating: 4.4 },
  { id: 'after-dark-kit', cat: 'play', name: 'After Dark Kit', tag: 'Gift set', desc: 'Soft wrist cuffs, a feather-light flogger & surprises.', size: '3-piece set', price: 1299, mrp: 1599, img: '/products/play-kit.jpg', rating: 4.7 },
]
