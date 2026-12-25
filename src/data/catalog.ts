export type ProductCategoryId = 'iems' | 'ear-pads' | 'cables-gear';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  priceIqd: number;
  inStock: boolean;
}

export interface StoreProduct {
  id: string;
  name: string;
  series: string;
  modelGroup: 'kz' | 'hifi' | 'earpads' | 'accessories';
  category: ProductCategoryId;
  categoryLabel: string;
  colorway: string;
  priceIqd: number;
  badge?: string;
  isNewAddition: boolean;
  image: string;
  hoverImage: string;
  cabledImage?: string;
  description: string;
  specs: Array<{ label: string; value: string }>;
  variants: ProductVariant[];
}

export interface StoreCategoryCard {
  id: ProductCategoryId;
  title: string;
  subtitle: string;
  group: 'audio' | 'accessories';
  image: string;
  isCutout?: boolean;
  itemCountLabel: string;
}

export const STORE_CATEGORIES: StoreCategoryCard[] = [
  {
    id: 'iems',
    title: 'In-Ear Monitors',
    subtitle: 'KZ & FiiO Precision Monitors',
    group: 'audio',
    image: '/products/dark/kz-as16-pro.png',
    isCutout: true,
    itemCountLabel: '7 Models',
  },
  {
    id: 'ear-pads',
    title: 'Cooling-Gel Ear Pads',
    subtitle: 'Sony Pulse 3D, Momentum 4, Astro A50 & DT Series',
    group: 'accessories',
    image: '/products/dark/sony-pulse-3d.png',
    isCutout: true,
    itemCountLabel: '4 Fitments',
  },
  {
    id: 'cables-gear',
    title: 'Cables & Audio Gear',
    subtitle: 'USB-C Hi-Res DACs & Sealed Storage Cases',
    group: 'accessories',
    image: '/products/gear/kz-am01-dac_detail.jpg',
    itemCountLabel: '2 Essentials',
  },
];

export const STORE_PRODUCTS: StoreProduct[] = [
  {
    id: 'kz-as16-pro',
    name: 'KZ AS16 PRO',
    series: '8 BA Flagship',
    modelGroup: 'kz',
    category: 'iems',
    categoryLabel: 'In-Ear Monitors',
    colorway: 'Cyan · Metal Inlay',
    priceIqd: 80000,
    isNewAddition: true,
    image: '/products/dark/kz-as16-pro.png',
    hoverImage: '/products/boxes/kz-as16-pro_box.jpg',
    cabledImage: '/products/iems_cabled_alt/kz-as16-pro_cyan_cabled.jpg',
    description:
      '8 Balanced Armature drivers per side (16 BA total) with 3-channel acoustic conduit, electronic frequency division, and detachable silver-plated 0.75mm C-Pin cable in sealed matte-black KZ packaging.',
    specs: [
      { label: 'Drivers', value: '8 BA / Side' },
      { label: 'Impedance', value: '18 Ω' },
      { label: 'Sensitivity', value: '114 dB' },
      { label: 'Cable', value: '0.75mm C-Pin' },
    ],
    variants: [
      {
        id: 'as16-cyan-nomic',
        label: 'Cyan · No Mic',
        colorName: 'Cyan',
        colorHex: '#22d3ee',
        priceIqd: 80000,
        inStock: true,
      },
      {
        id: 'as16-cyan-mic',
        label: 'Cyan · With Mic',
        colorName: 'Cyan',
        colorHex: '#0891b2',
        priceIqd: 82000,
        inStock: true,
      },
    ],
  },
  {
    id: 'fiio-fh3',
    name: 'FiiO FH3',
    series: 'Triple-Driver Hybrid',
    modelGroup: 'hifi',
    category: 'iems',
    categoryLabel: 'In-Ear Monitors',
    colorway: 'Titanium · Aluminum Alloy',
    priceIqd: 145000,
    isNewAddition: true,
    image: '/products/dark/fiio-fh3.png',
    hoverImage: '/products/boxes/fiio-fh3_box.jpg',
    cabledImage: '/products/iems_cabled_alt/fiio-fh3_titanium_cabled.jpg',
    description:
      'CNC aerospace aluminum-magnesium shells housing a 10mm beryllium-plated dynamic driver paired with dual Knowles balanced armatures, S.TURBO acoustic piping, and retail hard case bundle.',
    specs: [
      { label: 'Drivers', value: '1 DD + 2 Knowles BA' },
      { label: 'Impedance', value: '24 Ω' },
      { label: 'Sensitivity', value: '114 dB' },
      { label: 'Connector', value: 'Expanded MMCX' },
    ],
    variants: [
      {
        id: 'fh3-titanium',
        label: 'Titanium Black · 3.5mm',
        colorName: 'Titanium',
        colorHex: '#52525b',
        priceIqd: 145000,
        inStock: true,
      },
    ],
  },
  {
    id: 'kz-dfi',
    name: 'KZ D-Fi',
    series: 'Dual-Magnet Dynamic',
    modelGroup: 'kz',
    category: 'iems',
    categoryLabel: 'In-Ear Monitors',
    colorway: 'Silver · Metal',
    priceIqd: 30000,
    isNewAddition: true,
    image: '/products/dark/kz-dfi.png',
    hoverImage: '/products/boxes/kz-dfi_box_front.jpg',
    cabledImage: '/products/iems_cabled_alt/kz-dfi_silver_cabled.jpg',
    description:
      'Mirror-polished metal faceplate housing a 10mm dual-magnet dual-cavity dynamic driver engineered for smooth natural midrange and tight sub-bass.',
    specs: [
      { label: 'Driver', value: '10mm Dual-Mag' },
      { label: 'Impedance', value: '23.5–48 Ω' },
      { label: 'Response', value: '7Hz–45kHz' },
      { label: 'Cable', value: 'SPC 0.75mm' },
    ],
    variants: [
      {
        id: 'dfi-silver-nomic',
        label: 'Silver · Standard No Mic',
        colorName: 'Silver',
        colorHex: '#9ca3af',
        priceIqd: 30000,
        inStock: true,
      },
      {
        id: 'dfi-silver-tuning',
        label: 'Silver · 4-Switch Tunable',
        colorName: 'Silver',
        colorHex: '#d4d4d8',
        priceIqd: 34000,
        inStock: true,
      },
    ],
  },
  {
    id: 'kz-zvx',
    name: 'KZ ZVX',
    series: 'Die-Cast Zinc Dynamic',
    modelGroup: 'kz',
    category: 'iems',
    categoryLabel: 'In-Ear Monitors',
    colorway: 'Obsidian Black',
    priceIqd: 30000,
    isNewAddition: true,
    image: '/products/dark/kz-zvx.png',
    hoverImage: '/products/boxes/kz-zvx_box.jpg',
    cabledImage: '/products/iems_cabled_alt/kz-zvx_black_cabled.jpg',
    description:
      'Full die-cast metal shell with a 4.8-micron ultra-thin diaphragm dynamic driver (25 Ω, 109 dB), 0.75mm C-Pin connectors, and OFC tangle-resistant flat cable.',
    specs: [
      { label: 'Diaphragm', value: '4.8-Micron DD' },
      { label: 'Impedance', value: '25 ± 3 Ω' },
      { label: 'Sensitivity', value: '109 ± 3 dB' },
      { label: 'Plug', value: '3.5mm Gold' },
    ],
    variants: [
      {
        id: 'zvx-black-nomic',
        label: 'Black · No Mic',
        colorName: 'Black',
        colorHex: '#18181b',
        priceIqd: 30000,
        inStock: true,
      },
    ],
  },
  {
    id: 'kz-castor',
    name: 'KZ Castor',
    series: 'Dual Dynamic · 4-Switch',
    modelGroup: 'kz',
    category: 'iems',
    categoryLabel: 'In-Ear Monitors',
    colorway: 'Improved Bass · Black',
    priceIqd: 35000,
    badge: 'NEW',
    isNewAddition: true,
    image: '/products/dark/kz-castor.png',
    hoverImage: '/products/boxes/kz-castor_box.jpg',
    cabledImage: '/products/iems_cabled_alt/kz-castor_black_cabled.jpg',
    description:
      'Stacked 10mm + 8mm dual dynamic drivers with 4 integrated acoustic tuning switches and pin tool for hardware sub-bass and Harman curve adjustment.',
    specs: [
      { label: 'Drivers', value: '10mm + 8mm DD' },
      { label: 'Tuning', value: '4 Switches' },
      { label: 'Sensitivity', value: '103–105 dB' },
      { label: 'Box Tool', value: 'Tuning Pin Incl.' },
    ],
    variants: [
      {
        id: 'castor-bass-black',
        label: 'Improved Bass · Black',
        colorName: 'Black',
        colorHex: '#18181b',
        priceIqd: 35000,
        inStock: true,
      },
    ],
  },
  {
    id: 'kz-zs10-pro-x',
    name: 'KZ ZS10 Pro X',
    series: '5-Driver Hybrid',
    modelGroup: 'kz',
    category: 'iems',
    categoryLabel: 'In-Ear Monitors',
    colorway: 'Matte Black · Alloy',
    priceIqd: 65000,
    badge: '1DD + 4BA',
    isNewAddition: false,
    image: '/products/dark/kz-zs10-pro-x.png',
    hoverImage: '/products/boxes/kz-zs10-pro-x_box.jpg',
    cabledImage: '/products/iems_cabled_alt/kz-zs10-pro-x_black_cabled.jpg',
    description:
      'Upgraded 10mm dynamic driver paired with 4 black-and-gold custom balanced armatures behind a laser-etched matte zinc alloy faceplate.',
    specs: [
      { label: 'Drivers', value: '1DD + 4BA' },
      { label: 'Impedance', value: '29 Ω' },
      { label: 'Sensitivity', value: '112 dB' },
      { label: 'Cable', value: 'SPC 0.75mm' },
    ],
    variants: [
      {
        id: 'zs10px-black-nomic',
        label: 'Black · No Mic',
        colorName: 'Black',
        colorHex: '#18181b',
        priceIqd: 65000,
        inStock: true,
      },
      {
        id: 'zs10px-black-mic',
        label: 'Black · With Mic',
        colorName: 'Black',
        colorHex: '#27272a',
        priceIqd: 67000,
        inStock: true,
      },
    ],
  },
  {
    id: 'kz-edx-pro',
    name: 'KZ EDX Pro',
    series: 'Entry Dynamic',
    modelGroup: 'kz',
    category: 'iems',
    categoryLabel: 'In-Ear Monitors',
    colorway: 'Black · Gold Inlay',
    priceIqd: 18000,
    isNewAddition: false,
    image: '/products/dark/kz-edx-pro.png',
    hoverImage: '/products/boxes/kz-edx-pro_box.jpg',
    cabledImage: '/products/iems_cabled_alt/kz-edx-pro_black-gold_cabled.jpg',
    description:
      'Smoked translucent resin housing featuring a 10mm dual-magnetic composite dynamic driver (24 Ω, 112 dB) tuned for effortless everyday smartphone and PC monitoring.',
    specs: [
      { label: 'Driver', value: '10mm Dual-Mag' },
      { label: 'Impedance', value: '24 Ω' },
      { label: 'Sensitivity', value: '112 dB' },
      { label: 'Cable', value: 'OFC Flat' },
    ],
    variants: [
      {
        id: 'edxpro-black-gold',
        label: 'Black-Gold · No Mic',
        colorName: 'Black',
        colorHex: '#1f2126',
        priceIqd: 18000,
        inStock: true,
      },
    ],
  },
  {
    id: 'ab-earpads-sony-pulse-3d',
    name: 'AB Cooling Gel Pads',
    series: 'Sony Pulse 3D Fit',
    modelGroup: 'earpads',
    category: 'ear-pads',
    categoryLabel: 'Cooling-Gel Ear Pads',
    colorway: 'Ice-Silk · Memory Foam',
    priceIqd: 22000,
    badge: 'COOLING GEL',
    isNewAddition: true,
    image: '/products/dark/sony-pulse-3d.png',
    hoverImage: '/products/earpads/sony-pulse-3d_cutaway.jpg',
    description:
      'Direct-fit cooling-gel infused replacement cushions engineered for PlayStation Sony Pulse 3D headsets, combining ice-silk fabric and breathable perforated leatherette.',
    specs: [
      { label: 'Fitment', value: 'Sony Pulse 3D' },
      { label: 'Top Layer', value: 'Cooling Gel' },
      { label: 'Surface', value: 'Ice-Silk Fabric' },
      { label: 'Core', value: 'Memory Foam' },
    ],
    variants: [
      {
        id: 'pulse3d-black',
        label: 'Sony Pulse 3D · Black',
        colorName: 'Black',
        colorHex: '#18181b',
        priceIqd: 22000,
        inStock: true,
      },
    ],
  },
  {
    id: 'ab-earpads-momentum-4',
    name: 'AB Cooling Gel Pads',
    series: 'Sennheiser Momentum 4',
    modelGroup: 'earpads',
    category: 'ear-pads',
    categoryLabel: 'Cooling-Gel Ear Pads',
    colorway: 'Ice-Silk · Acoustic Seal',
    priceIqd: 25000,
    badge: 'COOLING GEL',
    isNewAddition: true,
    image: '/products/dark/sennheiser-momentum-4.png',
    hoverImage: '/products/earpads/sennheiser-momentum-4_cutaway.jpg',
    description:
      'Precision-clipped cooling-gel earpads tailored for Sennheiser Momentum 4 Wireless headphones with L/R inner acoustic scrims and high-density memory foam.',
    specs: [
      { label: 'Fitment', value: 'Momentum 4' },
      { label: 'Top Layer', value: 'Cooling Gel' },
      { label: 'Scrims', value: 'Marked L / R' },
      { label: 'Mount', value: 'Snap Ring' },
    ],
    variants: [
      {
        id: 'momentum4-black',
        label: 'Momentum 4 · Black',
        colorName: 'Black',
        colorHex: '#18181b',
        priceIqd: 25000,
        inStock: true,
      },
    ],
  },
  {
    id: 'ab-earpads-astro-a50',
    name: 'AB Cooling Gel Pads',
    series: 'Astro A50 Gen 3 / 4 / X',
    modelGroup: 'earpads',
    category: 'ear-pads',
    categoryLabel: 'Cooling-Gel Ear Pads',
    colorway: 'Magnetic · Ice-Silk',
    priceIqd: 25000,
    badge: 'COOLING GEL',
    isNewAddition: false,
    image: '/products/dark/astro-a50.png',
    hoverImage: '/products/earpads/astro-a50_cutaway.jpg',
    description:
      'Magnetic snap-on replacement cushions built for Astro A50 (Gen 3, Gen 4, and A50 X), featuring cooling gel top layer and deeper bass-isolating seal.',
    specs: [
      { label: 'Fitment', value: 'Astro A50 3/4/X' },
      { label: 'Mount', value: 'Magnetic Frame' },
      { label: 'Top Layer', value: 'Cooling Gel' },
      { label: 'Finish', value: 'Ice-Silk + PU' },
    ],
    variants: [
      {
        id: 'astro-a50-black',
        label: 'Astro A50 Magnetic · Black',
        colorName: 'Black',
        colorHex: '#18181b',
        priceIqd: 25000,
        inStock: true,
      },
    ],
  },
  {
    id: 'ab-earpads-beyerdynamic-dt',
    name: 'AB Cooling Gel Pads',
    series: 'Beyerdynamic DT Series',
    modelGroup: 'earpads',
    category: 'ear-pads',
    categoryLabel: 'Cooling-Gel Ear Pads',
    colorway: 'DT 770 / 880 / 990 Pro',
    priceIqd: 20000,
    badge: 'COOLING GEL',
    isNewAddition: false,
    image: '/products/dark/beyerdynamic-dt.png',
    hoverImage: '/products/earpads/beyerdynamic-dt_cutaway.jpg',
    description:
      'Round studio-spec cooling gel earpads engineered for Beyerdynamic DT 770 Pro, DT 880 Pro, and DT 990 Pro to stay cool during extended studio mixing and gaming sessions.',
    specs: [
      { label: 'Fitment', value: 'DT 770 / 880 / 990' },
      { label: 'Top Layer', value: 'Cooling Gel' },
      { label: 'Shape', value: '100mm Studio' },
      { label: 'Core', value: 'Memory Foam' },
    ],
    variants: [
      {
        id: 'beyer-dt-black',
        label: 'Beyerdynamic DT · Black',
        colorName: 'Black',
        colorHex: '#18181b',
        priceIqd: 20000,
        inStock: true,
      },
    ],
  },
  {
    id: 'kz-am01-dac',
    name: 'KZ AM01 USB-C DAC',
    series: '32-Bit / 384kHz Amp',
    modelGroup: 'accessories',
    category: 'cables-gear',
    categoryLabel: 'Cables & Audio Gear',
    colorway: 'Anodized Gunmetal',
    priceIqd: 25000,
    badge: 'HI-RES DAC',
    isNewAddition: false,
    image: '/products/dark/kz-am01-dac.png',
    hoverImage: '/products/gear/kz-am01-dac_detail.jpg',
    description:
      'Dual-chip USB-C to 3.5mm portable Hi-Fi DAC & amplifier delivering clean, noise-free output for multi-driver IEMs on smartphones, tablets, and laptops.',
    specs: [
      { label: 'Decode', value: '32-Bit / 384kHz' },
      { label: 'Input', value: 'USB Type-C' },
      { label: 'Output', value: '3.5mm Aux' },
      { label: 'Shell', value: 'CNC Alloy' },
    ],
    variants: [
      {
        id: 'am01-gunmetal',
        label: 'Gunmetal Gray',
        colorName: 'Silver',
        colorHex: '#52525b',
        priceIqd: 25000,
        inStock: true,
      },
    ],
  },
  {
    id: 'ab-hard-iem-case',
    name: 'KZ Hard IEM Case',
    series: 'Ballistic EVA Storage',
    modelGroup: 'accessories',
    category: 'cables-gear',
    categoryLabel: 'Cables & Audio Gear',
    colorway: 'Matte Black',
    priceIqd: 15000,
    isNewAddition: false,
    image: '/products/dark/kz-hard-case.png',
    hoverImage: '/products/gear/kz-hard-case_detail.jpg',
    description:
      'Crush-resistant matte black EVA carry pouch with soft velvet interior and mesh divider sized for IEM monitors, DAC dongles, and spare ear tips.',
    specs: [
      { label: 'Shell', value: 'Hard EVA' },
      { label: 'Lining', value: 'Soft Velvet' },
      { label: 'Storage', value: 'Mesh Divider' },
      { label: 'Zipper', value: 'Sealed Matte' },
    ],
    variants: [
      {
        id: 'case-black',
        label: 'Matte Black',
        colorName: 'Black',
        colorHex: '#18181b',
        priceIqd: 15000,
        inStock: true,
      },
    ],
  },
];

export function formatIqd(amount: number): string {
  return `${amount.toLocaleString('en-US')} IQD`;
}
