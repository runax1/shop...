// ===========================================
// Default Products & Models - RUNA SHOP
// ===========================================

export const DEFAULT_PRODUCTS = [
  {
    id: "p1",
    name: "Motul 7100 4T 10W40 น้ำมันเครื่องสังเคราะห์แท้ 100%",
    description: "น้ำมันเครื่องสังเคราะห์แท้ 100% สูตร Ester ช่วยลดความร้อน ปกป้องเครื่องยนต์รอบสูง",
    image: "https://down-th.img.susercontent.com/file/th-11134207-7rash-m6f1cvlf7a2d7f.webp",
    link: "https://s.shopee.co.th/4qCXmHBDii",
    badge: "แนะนำ", badgeStyle: "default",
    category: "น้ำมันเครื่อง",
    models: ["Universal", "Forza350", "PCX160", "Click125i"],
    price: 520, originalPrice: 620, rating: 4.9, sold: 2.3, freeShipping: true
  },
  {
    id: "p2",
    name: "Motul Scooter Gear Plus 80W90 น้ำมันเฟืองท้าย",
    description: "น้ำมันเฟืองท้ายสูตร Technosynthese® ลดเสียงเฟือง ลดการสึกหรอ",
    image: "https://down-th.img.susercontent.com/file/th-11134207-7rash-m4oacg7rho0kff.webp",
    link: "https://s.shopee.co.th/6VKllQvVaM",
    badge: "ยอดนิยม", badgeStyle: "alt-1",
    category: "น้ำมันเฟืองท้าย",
    models: ["Forza350", "PCX160", "Click125i", "ADV160"],
    price: 290, originalPrice: 350, rating: 4.8, sold: 1.8, freeShipping: true
  },
  {
    id: "p3",
    name: "Bendix ผ้าเบรค FORZA350 ของแท้ คุณภาพสูง",
    description: "ผ้าเบรคคุณภาพสูง เบรคมั่นใจ จับดี ทนความร้อน",
    image: "https://down-th.img.susercontent.com/file/th-11134207-81ztq-mhwy8oo5z37l79.webp",
    link: "https://s.shopee.co.th/qgP19GSgu",
    badge: "แนะนำ", badgeStyle: "default",
    category: "ผ้าเบรค",
    models: ["Forza350"],
    price: 680, originalPrice: 820, rating: 4.9, sold: 0.9, freeShipping: true
  },
  {
    id: "p4",
    name: "Liqui Moly Coolant RAF 12 PLUS น้ำยาหล่อเย็นเกรดพรีเมียม",
    description: "น้ำยาหล่อเย็นคุณภาพสูง ควบคุมอุณหภูมิ ลดสนิม",
    image: "https://down-th.img.susercontent.com/file/th-11134207-7r98o-lkoz1ombtu1m34.webp",
    link: "https://s.shopee.co.th/1BJFPyjcWt",
    badge: "ยอดนิยม", badgeStyle: "alt-1",
    category: "น้ำยาหล่อเย็น",
    models: ["Universal", "Forza350", "PCX160", "ADV160"],
    price: 450, originalPrice: 550, rating: 4.7, sold: 1.2, freeShipping: true
  },
  {
    id: "p5",
    name: "สายพาน FORZA350 แท้ศูนย์ HONDA OEM",
    description: "สายพานแท้ศูนย์ มาตรฐาน OEM รองรับการใช้งานเต็มประสิทธิภาพ",
    image: "https://down-th.img.susercontent.com/file/th-11134207-7rash-m6hn7kn9ym9b6e.webp",
    link: "https://s.shopee.co.th/2BBmbz61Qp",
    badge: "ของแท้", badgeStyle: "alt-2",
    category: "สายพาน",
    models: ["Forza350"],
    price: 1290, originalPrice: 1490, rating: 5.0, sold: 0.5, freeShipping: true
  },
  {
    id: "p6",
    name: "ไส้กรองอากาศ FORZA350 แท้ศูนย์ HONDA",
    description: "กรองอากาศสะอาด เพิ่มประสิทธิภาพการเผาไหม้",
    image: "https://down-th.img.susercontent.com/file/th-11134207-7rask-m96uoczzdu8w5c.webp",
    link: "https://s.shopee.co.th/4VZhOLNMil",
    badge: "ของแท้", badgeStyle: "alt-2",
    category: "ไส้กรองอากาศ",
    models: ["Forza350"],
    price: 320, originalPrice: 380, rating: 4.8, sold: 1.1, freeShipping: true
  },
  {
    id: "p7",
    name: "หัวเทียน HONDA NGK FORZA350 แท้",
    description: "จุดระเบิดแม่นยำ สตาร์ทง่าย รอบเดินเบานิ่ง",
    image: "https://down-th.img.susercontent.com/file/th-11134207-7ras9-m7osj3rfmyhkf8.webp",
    link: "https://s.shopee.co.th/3B4Jnwd3Q6",
    badge: "แนะนำ", badgeStyle: "default",
    category: "หัวเทียน",
    models: ["Forza350"],
    price: 240, originalPrice: 290, rating: 4.9, sold: 2.0, freeShipping: true
  }
];

export const DEFAULT_MODELS = ["Forza350", "PCX160", "Click125i", "ADV160", "Universal"];

export function freshDefaults() {
  return {
    products: JSON.parse(JSON.stringify(DEFAULT_PRODUCTS)),
    models:   [...DEFAULT_MODELS]
  };
}
