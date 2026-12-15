// ค่าตั้งต้นของทุกสูตร แก้ได้ในหน้า "ตั้งค่า" (ค่าที่แก้เก็บใน localStorage)
// ตัวเลขเป็นค่าเริ่มต้นทั่วไป ยี่ห้อต่างกันค่าก็ต่างกัน

export const DEFAULT_RULES = {
  general: {
    stockLength: 6, // ความยาวเหล็กเส้น (ม.)
    kerf: 0.005, // ใบตัด (ม.)
    doorM2: 1.89, // ประตู 0.9 × 2.1
    windowM2: 1.2, // หน้าต่าง 1.0 × 1.2
  },
  site: {
    dry: 0,
    wet: 3,
    outdoor: 2,
    roof: 3,
    garage: 2,
  },
  tile: {
    box30: 0.99, // 30×30 กล่องละ 11 แผ่น
    box40: 0.96, // 40×40 กล่องละ 6 แผ่น
    box60: 1.44, // 60×60 กล่องละ 4 แผ่น
    box60120: 1.44, // 60×120 กล่องละ 2 แผ่น
    wasteStraight: 7,
    wasteDiagonal: 15,
    adhesiveKgPerM2: 5,
    adhesiveWallKgPerM2: 4,
    adhesiveBagKg: 20,
    groutKgPerM2: 0.25,
    groutBagKg: 1,
    wetproofKgPerM2: 1.5, // ต่อเที่ยว
    wetproofCoats: 2,
    wetproofPailKg: 4,
    wetproofBigKg: 20,
  },
  paint: {
    coverTop: 35, // ตร.ม./แกลลอน/เที่ยว
    coverPrimer: 30,
    coats: 2,
    primerCoats: 1,
    waste: 5,
    galPerBucket: 5,
  },
  roofMetal: {
    cover: 0.76, // หน้ากว้างใช้งาน (ม.)
    purlinSpacing: 1.0,
    overhang: 0.15,
    lengthStep: 0.05,
    purlinWaste: 5,
    screwsPerM2: 4.5,
    flashScrewsPerM: 3.5,
    screwWaste: 10,
    screwsPerBag: 100,
    flashLen: 3.1,
    flashLap: 0.1,
  },
  roofVinyl: {
    cover: 0.25,
    purlinSpacing: 0.3,
    overhang: 0.15,
    lengthStep: 0.1,
    purlinWaste: 5,
    screwWaste: 10,
    screwsPerBag: 100,
    flashScrewsPerM: 3.5,
    closuresPerSheet: 2,
    flashLen: 3.1,
    flashLap: 0.1,
  },
  waterproof: {
    kgPerM2: 0.5, // ต่อเที่ยว
    coats: 2,
    waste: 5,
    bigPailKg: 20,
    smallPailKg: 4,
    meshRollM2: 50,
    meshLap: 10,
  },
  gypsum: {
    boardM2: 2.88, // 1.20 × 2.40
    waste: 10,
    mainSpacing: 1.2, // โครงหลัก (ม.)
    crossSpacing: 0.6, // โครงซอย (ม.)
    barLength: 4,
    angleLength: 3,
    hangerPerM2: 0.84, // ≈ 1 ชุดต่อ 1.2 ตร.ม.
    screwsPerM2: 25,
    screwsPerBox: 1000,
    jointKgPerM2: 0.7,
    jointBagKg: 20,
    tapeMPerM2: 1.5,
    tapeRollM: 75,
  },
  fence: {
    postSpacing: 2.5,
    postEmbed: 0.5,
    rails: 3,
    slatSpacing: 0.12,
    waste: 5,
    footingM3: 0.054, // 0.3 × 0.3 × 0.6
    concreteBagM3: 0.018,
  },
  concrete: {
    thickness: 0.1,
    garageThickness: 0.15,
    waste: 5,
    step: 0.5, // ปัดคิวขึ้นทีละ
    meshSheetM2: 10, // แผ่น 2 × 5 ม.
    meshLap: 15,
  },
}

export type Rules = typeof DEFAULT_RULES
export type RuleGroup = keyof Rules

export const RULE_GROUP_LABEL: Record<RuleGroup, string> = {
  general: 'ทั่วไป',
  site: 'เผื่อเสียเพิ่มตามจุดงาน (%)',
  tile: 'กระเบื้อง',
  paint: 'สี',
  roofMetal: 'หลังคาเมทัลชีท',
  roofVinyl: 'หลังคาไวนิล',
  waterproof: 'กันซึม',
  gypsum: 'ฝ้ายิปซัม',
  fence: 'รั้ว / ระแนง',
  concrete: 'เทพื้นคอนกรีต',
}

export const RULE_LABEL: Record<string, string> = {
  'general.stockLength': 'ความยาวเหล็กเส้น (ม.)',
  'general.kerf': 'ความหนาใบตัด (ม.)',
  'general.doorM2': 'ขนาดช่องประตู (ตร.ม.)',
  'general.windowM2': 'ขนาดช่องหน้าต่าง (ตร.ม.)',
  'site.dry': 'ภายในบ้าน (แห้ง)',
  'site.wet': 'พื้นที่เปียก',
  'site.outdoor': 'ภายนอก',
  'site.roof': 'ดาดฟ้า / หลังคา',
  'site.garage': 'โรงรถ / ลานจอดรถ',
  'tile.box30': '30×30 ตร.ม./กล่อง',
  'tile.box40': '40×40 ตร.ม./กล่อง',
  'tile.box60': '60×60 ตร.ม./กล่อง',
  'tile.box60120': '60×120 ตร.ม./กล่อง',
  'tile.wasteStraight': 'เผื่อเสีย ปูตรง (%)',
  'tile.wasteDiagonal': 'เผื่อเสีย ปูทแยง (%)',
  'tile.adhesiveKgPerM2': 'กาวซีเมนต์ พื้น (กก./ตร.ม.)',
  'tile.adhesiveWallKgPerM2': 'กาวซีเมนต์ ผนัง (กก./ตร.ม.)',
  'tile.adhesiveBagKg': 'กาวซีเมนต์ ถุงละ (กก.)',
  'tile.groutKgPerM2': 'ยาแนว (กก./ตร.ม.)',
  'tile.groutBagKg': 'ยาแนว ถุงละ (กก.)',
  'tile.wetproofKgPerM2': 'กันซึมใต้กระเบื้อง (กก./ตร.ม./เที่ยว)',
  'tile.wetproofCoats': 'กันซึมใต้กระเบื้อง (เที่ยว)',
  'tile.wetproofPailKg': 'กันซึมใต้กระเบื้อง ถังเล็ก (กก.)',
  'tile.wetproofBigKg': 'กันซึมใต้กระเบื้อง ถังใหญ่ (กก.)',
  'paint.coverTop': 'สีทับหน้า (ตร.ม./แกลลอน/เที่ยว)',
  'paint.coverPrimer': 'สีรองพื้น (ตร.ม./แกลลอน/เที่ยว)',
  'paint.coats': 'ทับหน้า (เที่ยว)',
  'paint.primerCoats': 'รองพื้น (เที่ยว)',
  'paint.waste': 'เผื่อเสีย (%)',
  'paint.galPerBucket': 'ถังใหญ่ = กี่แกลลอน',
  'roofMetal.cover': 'หน้ากว้างใช้งานแผ่น (ม.)',
  'roofMetal.purlinSpacing': 'ระยะแป (ม.)',
  'roofMetal.overhang': 'ยื่นชายคา (ม.)',
  'roofMetal.lengthStep': 'ปัดความยาวแผ่นทีละ (ม.)',
  'roofMetal.purlinWaste': 'เผื่อแป (%)',
  'roofMetal.screwsPerM2': 'สกรูหลังคา (ตัว/ตร.ม.)',
  'roofMetal.flashScrewsPerM': 'สกรูครอบ (ตัว/ม.)',
  'roofMetal.screwWaste': 'เผื่อสกรู (%)',
  'roofMetal.screwsPerBag': 'สกรู ถุงละ (ตัว)',
  'roofMetal.flashLen': 'ครอบยาวชิ้นละ (ม.)',
  'roofMetal.flashLap': 'ครอบทับกัน (ม.)',
  'roofVinyl.cover': 'หน้ากว้างใช้งานแผ่น (ม.)',
  'roofVinyl.purlinSpacing': 'ระยะแป (ม.)',
  'roofVinyl.overhang': 'ยื่นชายคา (ม.)',
  'roofVinyl.lengthStep': 'ปัดความยาวแผ่นทีละ (ม.)',
  'roofVinyl.purlinWaste': 'เผื่อแป (%)',
  'roofVinyl.screwWaste': 'เผื่อสกรู (%)',
  'roofVinyl.screwsPerBag': 'สกรู ถุงละ (ตัว)',
  'roofVinyl.flashScrewsPerM': 'สกรูครอบ (ตัว/ม.)',
  'roofVinyl.closuresPerSheet': 'ตัวปิดหัวแผ่น (ชิ้น/แผ่น)',
  'roofVinyl.flashLen': 'ครอบยาวชิ้นละ (ม.)',
  'roofVinyl.flashLap': 'ครอบทับกัน (ม.)',
  'waterproof.kgPerM2': 'อัตราใช้ (กก./ตร.ม./เที่ยว)',
  'waterproof.coats': 'จำนวนเที่ยว',
  'waterproof.waste': 'เผื่อเสีย (%)',
  'waterproof.bigPailKg': 'ถังใหญ่ (กก.)',
  'waterproof.smallPailKg': 'ถังเล็ก (กก.)',
  'waterproof.meshRollM2': 'ตาข่ายไฟเบอร์ ม้วนละ (ตร.ม.)',
  'waterproof.meshLap': 'ตาข่ายเผื่อทับ (%)',
  'gypsum.boardM2': 'แผ่นยิปซัม (ตร.ม./แผ่น)',
  'gypsum.waste': 'เผื่อเสีย (%)',
  'gypsum.mainSpacing': 'ระยะโครงหลัก (ม.)',
  'gypsum.crossSpacing': 'ระยะโครงซอย (ม.)',
  'gypsum.barLength': 'โครงซีไลน์ยาวเส้นละ (ม.)',
  'gypsum.angleLength': 'ฉากริมยาวเส้นละ (ม.)',
  'gypsum.hangerPerM2': 'ชุดแขวน (ชุด/ตร.ม.)',
  'gypsum.screwsPerM2': 'สกรู (ตัว/ตร.ม.)',
  'gypsum.screwsPerBox': 'สกรู กล่องละ (ตัว)',
  'gypsum.jointKgPerM2': 'ผงฉาบรอยต่อ (กก./ตร.ม.)',
  'gypsum.jointBagKg': 'ผงฉาบ ถุงละ (กก.)',
  'gypsum.tapeMPerM2': 'เทปรอยต่อ (ม./ตร.ม.)',
  'gypsum.tapeRollM': 'เทป ม้วนละ (ม.)',
  'fence.postSpacing': 'ระยะเสา (ม.)',
  'fence.postEmbed': 'เสาฝังดิน (ม.)',
  'fence.rails': 'คานนอน (แนว)',
  'fence.slatSpacing': 'ระยะระแนง (ม.)',
  'fence.waste': 'เผื่อเสีย (%)',
  'fence.footingM3': 'ตีนเสา (คิว/ต้น)',
  'fence.concreteBagM3': 'คอนกรีตถุง (คิว/ถุง)',
  'concrete.thickness': 'ความหนาพื้น (ม.)',
  'concrete.garageThickness': 'ความหนาพื้นโรงรถ (ม.)',
  'concrete.waste': 'เผื่อเสีย (%)',
  'concrete.step': 'ปัดคิวขึ้นทีละ',
  'concrete.meshSheetM2': 'ไวร์เมช แผ่นละ (ตร.ม.)',
  'concrete.meshLap': 'ไวร์เมชเผื่อทาบ (%)',
}

type DeepPartial<T> = { [K in keyof T]?: Partial<T[K]> }
export type RuleOverrides = DeepPartial<Rules>

export function mergeRules(over: RuleOverrides | undefined): Rules {
  const out = structuredClone(DEFAULT_RULES) as Rules
  if (!over) return out
  for (const g of Object.keys(out) as RuleGroup[]) {
    const o = over[g]
    if (!o) continue
    for (const [k, v] of Object.entries(o)) {
      if (typeof v === 'number' && Number.isFinite(v) && k in out[g]) (out[g] as Record<string, number>)[k] = v
    }
  }
  return out
}
