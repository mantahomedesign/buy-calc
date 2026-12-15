// รายการวัสดุ: ชื่อ หน่วยที่ร้านขาย และราคาตั้งต้น (บาท ก่อน VAT, ราคาประมาณ แก้ได้ในแอพ)
export interface Material {
  name: string
  unit: string // หน่วยที่ซื้อ
  price: number // ราคาต่อหน่วย (ถ้า perMetre = ราคาต่อเมตร)
  perMetre?: boolean // แผ่นหลังคา: ราคาคิดต่อเมตรความยาวแผ่น
}

export const MATERIALS: Record<string, Material> = {
  // กระเบื้อง
  'tile-30': { name: 'กระเบื้อง 30×30 ซม.', unit: 'กล่อง', price: 140 },
  'tile-40': { name: 'กระเบื้อง 40×40 ซม.', unit: 'กล่อง', price: 150 },
  'tile-60': { name: 'กระเบื้อง 60×60 ซม.', unit: 'กล่อง', price: 380 },
  'tile-60120': { name: 'กระเบื้อง 60×120 ซม.', unit: 'กล่อง', price: 650 },
  'tile-adhesive': { name: 'กาวซีเมนต์ปูกระเบื้อง 20 กก.', unit: 'ถุง', price: 180 },
  'tile-adhesive-ext': { name: 'กาวซีเมนต์ปูกระเบื้อง เกรดภายนอก 20 กก.', unit: 'ถุง', price: 280 },
  grout: { name: 'ยาแนว 1 กก.', unit: 'ถุง', price: 65 },
  'grout-am': { name: 'ยาแนวกันเชื้อรา 1 กก.', unit: 'ถุง', price: 95 },
  'wetproof-cement': { name: 'ซีเมนต์กันซึมใต้กระเบื้อง 4 กก.', unit: 'ถัง', price: 450 },
  'wetproof-cement-b': { name: 'ซีเมนต์กันซึมใต้กระเบื้อง 20 กก.', unit: 'ถัง', price: 1900 },
  // สี
  'paint-int': { name: 'สีทับหน้า ภายใน', unit: 'แกลลอน', price: 650 },
  'paint-int-b': { name: 'สีทับหน้า ภายใน ถัง 5 แกลลอน', unit: 'ถัง', price: 2900 },
  'paint-ext': { name: 'สีทับหน้า ภายนอก', unit: 'แกลลอน', price: 850 },
  'paint-ext-b': { name: 'สีทับหน้า ภายนอก ถัง 5 แกลลอน', unit: 'ถัง', price: 3800 },
  'paint-am': { name: 'สีทับหน้า กันเชื้อรา', unit: 'แกลลอน', price: 900 },
  'paint-am-b': { name: 'สีทับหน้า กันเชื้อรา ถัง 5 แกลลอน', unit: 'ถัง', price: 4000 },
  'primer-int': { name: 'สีรองพื้นปูนใหม่ ภายใน', unit: 'แกลลอน', price: 550 },
  'primer-int-b': { name: 'สีรองพื้นปูนใหม่ ภายใน ถัง 5 แกลลอน', unit: 'ถัง', price: 2400 },
  'primer-ext': { name: 'สีรองพื้นปูนใหม่ ภายนอก', unit: 'แกลลอน', price: 650 },
  'primer-ext-b': { name: 'สีรองพื้นปูนใหม่ ภายนอก ถัง 5 แกลลอน', unit: 'ถัง', price: 2900 },
  // หลังคา
  'sheet-metal': { name: 'เมทัลชีท 0.40 + PU', unit: 'แผ่น', price: 184, perMetre: true },
  'sheet-vinyl': { name: 'ไวนิล PR8', unit: 'แผ่น', price: 220, perMetre: true },
  purlin: { name: 'แป๊บเหลี่ยม 1.5"×1.5" หนา 1.5 (แป) ยาว 6 ม.', unit: 'เส้น', price: 254 },
  'roof-screw': { name: 'สกรูยึดหลังคา ถุง 100 ตัว', unit: 'ถุง', price: 250 },
  'flash-wall': { name: 'ครอบผนัง ยาว 3.10 ม.', unit: 'ชิ้น', price: 250 },
  'flash-ridge': { name: 'ครอบสัน ยาว 3.10 ม.', unit: 'ชิ้น', price: 250 },
  'flash-side': { name: 'ครอบข้าง ยาว 3.10 ม.', unit: 'ชิ้น', price: 250 },
  'vinyl-starter': { name: 'เส้นเริ่มไวนิล', unit: 'เส้น', price: 680 },
  'vinyl-closure': { name: 'ตัวปิดหัวแผ่นไวนิล', unit: 'ชิ้น', price: 8 },
  // กันซึม
  'wp-20': { name: 'กันซึมอะคริลิก ถัง 20 กก.', unit: 'ถัง', price: 3200 },
  'wp-4': { name: 'กันซึมอะคริลิก ถัง 4 กก.', unit: 'ถัง', price: 750 },
  'wp-mesh': { name: 'ตาข่ายไฟเบอร์เสริมกันซึม ม้วน 1×50 ม.', unit: 'ม้วน', price: 900 },
  // ฝ้า
  gypsum: { name: 'ยิปซัมบอร์ด 9 มม. 1.20×2.40 ม.', unit: 'แผ่น', price: 185 },
  'gypsum-mr': { name: 'ยิปซัมบอร์ดกันชื้น 9 มม. 1.20×2.40 ม.', unit: 'แผ่น', price: 260 },
  'c-line': { name: 'โครงซีไลน์ ยาว 4 ม.', unit: 'เส้น', price: 55 },
  'wall-angle': { name: 'ฉากริมฝ้า ยาว 3 ม.', unit: 'เส้น', price: 35 },
  hanger: { name: 'ชุดลวดแขวนฝ้า', unit: 'ชุด', price: 8 },
  'gyp-screw': { name: 'สกรูยิปซัม กล่อง 1,000 ตัว', unit: 'กล่อง', price: 180 },
  'gyp-joint': { name: 'ผงฉาบรอยต่อยิปซัม 20 กก.', unit: 'ถุง', price: 260 },
  'gyp-tape': { name: 'เทปปิดรอยต่อ ม้วน 75 ม.', unit: 'ม้วน', price: 60 },
  // รั้ว
  'fence-post': { name: 'แป๊บเหลี่ยม 2"×2" หนา 1.6 (เสา) ยาว 6 ม.', unit: 'เส้น', price: 330 },
  'fence-rail': { name: 'แป๊บแบน 2"×1" หนา 1.2 (คาน) ยาว 6 ม.', unit: 'เส้น', price: 180 },
  'fence-slat': { name: 'แป๊บเหลี่ยม 1"×1" หนา 1.2 (ระแนง) ยาว 6 ม.', unit: 'เส้น', price: 125 },
  'concrete-bag': { name: 'คอนกรีตผสมเสร็จชนิดถุง 40 กก.', unit: 'ถุง', price: 130 },
  // คอนกรีต
  'ready-mix': { name: 'คอนกรีตผสมเสร็จ 240 กสล.', unit: 'คิว', price: 2100 },
  'wire-mesh': { name: 'ไวร์เมช 4 มม. แผ่น 2×5 ม.', unit: 'แผ่น', price: 420 },
}
