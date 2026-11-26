/**
 * KruPass 1st - Smart Study & Checklist Web App
 * Target: ครูผู้ช่วย สพฐ. & อปท. (วิชาเอกคอมพิวเตอร์)
 * Design: 3D Soft / Claymorphism & Samsung One UI / iPadOS 10.2"
 */

// ==================== DEFAULT PDF DATASET ====================
const DEFAULT_TOPICS = [
  // ระยะที่ 1 : ปูพื้นฟังเพลิน — กฎหมายข้าราชการและกฎหมายการศึกษา (ภาค ก และ ภาค ข)
  {
    id: "p1_1",
    stage: "phase1",
    category: "ก3 (แม่หมอบิว)",
    title: "พื้นฐานความรู้และลักษณะการเป็นข้าราชการที่ดี (เริ่มคลิปนี้ก่อน)",
    note: "เปิดฟังคลิปแรกเพื่อปูภาพรวมทั้งหมด",
    r1: false,
    r2: false,
    r3: false,
    clips: [
      {
        id: "c_p1_1_1",
        title: "EP.1 ความรู้พื้นฐานและลักษณะข้าราชการที่ดี ตอนที่ 1",
        url: "https://www.youtube.com/results?search_query=แม่หมอบิวติวเตอร์+ลักษณะการเป็นข้าราชการที่ดี",
        timestamp: "24:10",
        completed: true,
        note: "ฟังจบแล้ว ทำสรุปย่อเสร็จแล้ว"
      },
      {
        id: "c_p1_1_2",
        title: "EP.2 ประมวลจริยธรรมและข้อสอบจริงรอบที่ 1",
        url: "https://www.youtube.com/results?search_query=แม่หมอบิวติวเตอร์+ประมวลจริยธรรม",
        timestamp: "18:45",
        completed: false,
        note: "ดูค้างไว้ถึงข้อที่ 12 เรื่องจริยธรรม 7 ประการ"
      }
    ]
  },
  {
    id: "p1_2",
    stage: "phase1",
    category: "ก3 (แม่หมอบิว)",
    title: "พ.ร.บ. ระเบียบบริหารราชการแผ่นดิน พ.ศ. 2534 และที่แก้ไขเพิ่มเติม",
    note: "เน้นจำ โครงสร้างส่วนกลาง ส่วนภูมิภาค ส่วนท้องถิ่น",
    r1: false,
    r2: false,
    r3: false,
    clips: [
      {
        id: "c_p1_2_1",
        title: "EP.1 การจัดระเบียบบริหารราชการส่วนกลาง",
        url: "https://www.youtube.com/results?search_query=แม่หมอบิวติวเตอร์+พ.ร.บ.+ระเบียบบริหารราชการแผ่นดิน",
        timestamp: "32:15",
        completed: true,
        note: "จำ 20 กระทรวง สำนักนายกฯ"
      },
      {
        id: "c_p1_2_2",
        title: "EP.2 ส่วนภูมิภาคและส่วนท้องถิ่น",
        url: "https://www.youtube.com/results?search_query=แม่หมอบิวติวเตอร์+บริหารราชการส่วนภูมิภาค",
        timestamp: "14:20",
        completed: false,
        note: "หยุดตรงหน้าที่ 18 ผู้ว่าราชการจังหวัด"
      }
    ]
  },
  {
    id: "p1_3",
    stage: "phase1",
    category: "ก3 (แม่หมอบิว)",
    title: "พ.ร.บ. มาตรฐานจริยธรรม และประมวลจริยธรรมครูฯ",
    note: "หลักจริยธรรม 7 ประการ",
    r1: false,
    r2: false,
    r3: false
  },
  {
    id: "p1_4",
    stage: "phase1",
    category: "ก3 (แม่หมอบิว)",
    title: "พ.ร.ฎ. ว่าด้วยหลักเกณฑ์และวิธีการบริหารกิจการบ้านเมืองที่ดี พ.ศ. 2546",
    note: "เป้าหมาย 7 ประการ และการลดขั้นตอนปฏิบัติงาน",
    r1: false,
    r2: false,
    r3: false
  },
  {
    id: "p1_5",
    stage: "phase1",
    category: "ก3 (แม่หมอบิว)",
    title: "พ.ร.บ. ความรับผิดทางละเมิดของเจ้าหน้าที่ พ.ศ. 2539",
    note: "แยกให้ออก: ปฏิบัติหน้าที่ หรือ ไม่ใช่ปฏิบัติหน้าที่",
    r1: false,
    r2: false,
    r3: false
  },
  {
    id: "p1_6",
    stage: "phase1",
    category: "ก3 (แม่หมอบิว)",
    title: "พ.ร.บ. วิธีปฏิบัติราชการทางปกครอง พ.ศ. 2539",
    note: "คำสั่งทางปกครอง และขั้นตอนการอุทธรณ์",
    r1: false,
    r2: false,
    r3: false
  },
  {
    id: "p1_7",
    stage: "phase1",
    category: "ก3 (แม่หมอบิว)",
    title: "ประมวลกฎหมายอาญา ความผิดต่อตำแหน่งหน้าที่ราชการ (มาตรา 147–166)",
    note: "จำ ม.147 (ยักยอก) และ ม.157 (ปฏิบัติ/ละเว้นโดยมิชอบ) ให้แม่น",
    r1: false,
    r2: false,
    r3: false
  },
  {
    id: "p1_8",
    stage: "phase1",
    category: "ข3 (แม่หมอบิว)",
    title: "พ.ร.บ. การศึกษาแห่งชาติ พ.ศ. 2542 และที่แก้ไขเพิ่มเติม",
    note: "หัวใจการศึกษาไทย ม.6, ความหมายการศึกษา 3 รูปแบบ",
    r1: false,
    r2: false,
    r3: false
  },
  {
    id: "p1_9",
    stage: "phase1",
    category: "ข3 (แม่หมอบิว)",
    title: "พ.ร.บ. การศึกษาภาคบังคับ พ.ศ. 2545",
    note: "อายุ 7 ปี ย่างเข้าปีที่ 16 (นับปีปฏิทิน)",
    r1: false,
    r2: false,
    r3: false
  },
  {
    id: "p1_10",
    stage: "phase1",
    category: "ข3 (แม่หมอบิว)",
    title: "พ.ร.บ. ระเบียบบริหารราชการกระทรวงศึกษาธิการ พ.ศ. 2546",
    note: "4 องค์กรหลัก (สพฐ., สอศ., สกศ., สป.)",
    r1: false,
    r2: false,
    r3: false
  },
  {
    id: "p1_11",
    stage: "phase1",
    category: "ข3 (แม่หมอบิว)",
    title: "พ.ร.บ. สภาครูและบุคลากรทางการศึกษา พ.ศ. 2546",
    note: "คุรุสภา และ คณะกรรมการ สกสค.",
    r1: false,
    r2: false,
    r3: false
  },
  {
    id: "p1_12",
    stage: "phase1",
    category: "ข3 (แม่หมอบิว)",
    title: "พ.ร.บ. ระเบียบข้าราชการครูและบุคลากรทางการศึกษา พ.ศ. 2547",
    note: "วินัยและโทษ 5 สถาน (ภาคทัณฑ์, ตัดเงินเดือน, ลดเงินเดือน, ปลดออก, ไล่ออก)",
    r1: false,
    r2: false,
    r3: false
  },
  {
    id: "p1_13",
    stage: "phase1",
    category: "ข3 (แม่หมอบิว)",
    title: "พ.ร.บ. คุ้มครองเด็ก พ.ศ. 2546 และ พ.ร.บ. การพัฒนาเด็กปฐมวัย",
    note: "นิยามเด็ก, เด็กเร่ร่อน, เด็กกำพร้า, เด็กเผชิญอันตราย",
    r1: false,
    r2: false,
    r3: false
  },
  {
    id: "p1_14",
    stage: "phase1",
    category: "ข3 (แม่หมอบิว)",
    title: "รัฐธรรมนูญ 2560, ยุทธศาสตร์ชาติ 20 ปี และแผนการศึกษาแห่งชาติ",
    note: "ยุทธศาสตร์ 6 ด้าน (มั่นคง, แข่งขัน, คน, โอกาส, คุณภาพชีวิต, บริหารรัฐ)",
    r1: false,
    r2: false,
    r3: false
  },
  {
    id: "p1_15",
    stage: "phase1",
    category: "เสริมอัปเดต",
    title: "พ.ร.บ. ส่งเสริมการเรียนรู้ พ.ศ. 2566 และนโยบาย/จุดเน้น สพฐ. 2569–2570",
    note: "แทน กศน. สู่ กรมส่งเสริมการเรียนรู้ (สกร.)",
    r1: false,
    r2: false,
    r3: false
  },

  // ระยะที่ 2 : วิชาชีพครู (ข2) และวิชาภาษาอังกฤษพื้นฐาน (ก2)
  {
    id: "p2_1",
    stage: "phase2",
    category: "ข2 (แม่หมอบิว)",
    title: "ไฟล์นำทาง: แนวโน้มการออกข้อสอบวิชาการศึกษา.pdf",
    note: "ดูสถิติประเด็นข้อสอบยอดฮิต",
    r1: false,
    r2: false,
    r3: false
  },
  {
    id: "p2_2",
    stage: "phase2",
    category: "ข2 (แม่หมอบิว)",
    title: "บทที่ 1–2 : หลักสูตรและการพัฒนาหลักสูตร / หลักสูตรแกนกลางฯ พ.ศ. 2551",
    note: "จุดหมาย 5 ประการ, สมรรถนะ 5 ด้าน, คุณลักษณะอันพึงประสงค์ 8 ข้อ",
    r1: false,
    r2: false,
    r3: false
  },
  {
    id: "p2_3",
    stage: "phase2",
    category: "ข2 (แม่หมอบิว)",
    title: "บทที่ 3–4 : ศาสตร์การสอน และการบริหารจัดการชั้นเรียน",
    note: "Active Learning, ทฤษฎีบลูม (Bloom Taxonomy)",
    r1: false,
    r2: false,
    r3: false
  },
  {
    id: "p2_4",
    stage: "phase2",
    category: "ข2 (แม่หมอบิว)",
    title: "บทที่ 5–6 : สื่อนวัตกรรมเทคโนโลยีทางการศึกษา และจิตวิทยาการศึกษา",
    note: "จิตวิทยาพัฒนาการ เพียเจต์, ฟรอยด์, มาสโลว์, อีริคสัน",
    r1: false,
    r2: false,
    r3: false
  },
  {
    id: "p2_5",
    stage: "phase2",
    category: "ข2 (แม่หมอบิว)",
    title: "บทที่ 7 : การวัดและประเมินผลทางการศึกษา",
    note: "IOC, ความเที่ยงตรง (Validity), ความเชื่อมั่น (Reliability), รูบริกส์",
    r1: false,
    r2: false,
    r3: false
  },
  {
    id: "p2_6",
    stage: "phase2",
    category: "ข2 (แม่หมอบิว)",
    title: "บทที่ 8–10 : การวิจัยทางการศึกษา, การประกันคุณภาพฯ และเศรษฐกิจพอเพียง",
    note: "วิจัยในชั้นเรียน CAR 4 ขั้นตอน (PAOR)",
    r1: false,
    r2: false,
    r3: false
  },
  {
    id: "p2_7",
    stage: "phase2",
    category: "ก2 ภาษาอังกฤษ (อ.แก๊ป)",
    title: "โครงสร้างประโยค (Sentence Structure) และไวยากรณ์หลัก (Grammar / Verb / Tense)",
    note: "Subject-Verb Agreement, Passive Voice, Conditional (If-clause)",
    r1: false,
    r2: false,
    r3: false
  },
  {
    id: "p2_8",
    stage: "phase2",
    category: "ก2 ภาษาอังกฤษ (อ.แก๊ป)",
    title: "คำศัพท์พื้นฐาน (Vocabulary) และบทสนทนา (Conversation)",
    note: "คำศัพท์สถานการณ์ในโรงเรียนและสำนักงาน",
    r1: false,
    r2: false,
    r3: false
  },
  {
    id: "p2_9",
    stage: "phase2",
    category: "ก2 ภาษาอังกฤษ (อ.แก๊ป)",
    title: "การอ่านจับใจความ (Reading Comprehension / Passage)",
    note: "Main idea, Skimming & Scanning",
    r1: false,
    r2: false,
    r3: false
  },

  // คู่ขนานทุกวัน (วันละ 20–25 นาที) : หมวด ข1 วิชาเอกคอมพิวเตอร์ (6 บทหลักตามแนวสอบจริง)
  // Note: จากหน้า 2 ของไฟล์ PDF สี่บทแรกมีเครื่องหมายติ๊ก ☑ ในรอบ 1 แล้ว!
  {
    id: "p_comp_1",
    stage: "parallel_comp",
    category: "ข1 วิชาเอก (โค้ช)",
    title: "บทที่ 1 : หลักการทำงานคอมพิวเตอร์ (IPOS), Hardware/Software, Input/Output และ RAM/ROM",
    note: "สถาปัตยกรรม IPOS, ความจำระเหย (Volatile) vs ถาวร",
    r1: true,
    r2: false,
    r3: false
  },
  {
    id: "p_comp_2",
    stage: "parallel_comp",
    category: "ข1 วิชาเอก (โค้ช)",
    title: "บทที่ 2 : ระบบเลขฐาน (ฐาน 2, 8, 10, 16) กฎเลขฐาน และสูตรแปลงเลขเร็ว (8-4-2-1)",
    note: "แปลงเลขฐานสองเป็นสิบหกด้วยสูตรจัดกลุ่ม 4 บิต 8-4-2-1",
    r1: true,
    r2: false,
    r3: false
  },
  {
    id: "p_comp_3",
    stage: "parallel_comp",
    category: "ข1 วิชาเอก (โค้ช)",
    title: "บทที่ 3 : ภาษา HTML พื้นฐาน โครงสร้างหน้าเว็บ (html, head, body) และ Tag สำคัญ (br, hr, img, h1–h6, a)",
    note: "แท็กเดี่ยว vs แท็กคู่, แอตทริบิวต์ href, src, alt",
    r1: true,
    r2: false,
    r3: false,
    clips: [
      {
        id: "c_comp_3_1",
        title: "EP.1 โครงสร้าง HTML พื้นฐาน Tag สำคัญ",
        url: "https://www.youtube.com/results?search_query=วิชาเอกคอมพิวเตอร์+HTML+พื้นฐาน",
        timestamp: "28:50",
        completed: true,
        note: "ท่องแท็ก table, tr, td, th"
      },
      {
        id: "c_comp_3_2",
        title: "EP.2 ฟอร์มและอินพุต Form / Input",
        url: "https://www.youtube.com/results?search_query=วิชาเอกคอมพิวเตอร์+HTML+Form",
        timestamp: "12:35",
        completed: false,
        note: "ดูค้างไว้ตรง select, radio, checkbox"
      }
    ]
  },
  {
    id: "p_comp_4",
    stage: "parallel_comp",
    category: "ข1 วิชาเอก (โค้ช)",
    title: "บทที่ 4 : ระบบฐานข้อมูล (Database), คีย์หลัก/คีย์นอก (PK/FK) และคำสั่ง SQL (SELECT, INSERT, UPDATE, DELETE)",
    note: "DML, DDL, Primary Key, Foreign Key และคำสั่ง JOIN",
    r1: true,
    r2: false,
    r3: false
  },
  {
    id: "p_comp_5",
    stage: "parallel_comp",
    category: "ข1 วิชาเอก (โค้ช)",
    title: "บทที่ 5 : สถาปัตยกรรมคอมพิวเตอร์ (CPU, Bus, หน่วยความจำ, ระบบเครือข่าย Network และความปลอดภัยไซเบอร์)",
    note: "OSI 7 Layers, IP Address (IPv4/IPv6), CIA Triad",
    r1: false,
    r2: false,
    r3: false
  },
  {
    id: "p_comp_6",
    stage: "parallel_comp",
    category: "ข1 วิชาเอก (โค้ช)",
    title: "บทที่ 6 : ภาษา C พื้นฐาน (ชนิดข้อมูล, ตัวแปร, เงื่อนไข if-else, ลูป) และเทคโนโลยีสมัยใหม่ / AI",
    note: "Loop for / while, Array, ปัญญาประดิษฐ์ Machine Learning",
    r1: false,
    r2: false,
    r3: false
  },
  {
    id: "p_comp_7",
    stage: "parallel_comp",
    category: "ข1 วิชาเอก (โค้ช)",
    title: "ทบทวนรวม ข1 : ฝึกทำข้อสอบรวมวิชาเอกคอมพิวเตอร์ 6 บทหลัก (แนวข้อสอบสนามล่าสุด)",
    note: "ตะลุยโจทย์จับเวลาเสมือนจริง",
    r1: false,
    r2: false,
    r3: false
  },

  // ระยะที่ 3 & ระยะที่ 4 : คิดวิเคราะห์ โค้งสุดท้าย และเตรียมสอบ ภาค ค
  {
    id: "p3_1",
    stage: "phase3_4",
    category: "ก1 (แม่หมอบิว)",
    title: "สรุป ภาค ก คิดวิเคราะห์.pdf และพาร์ทเหตุผลภาษาไทย / มิติสัมพันธ์",
    note: "การสรุปความ สรุปเหตุผล และตรรกศาสตร์",
    r1: false,
    r2: false,
    r3: false
  },
  {
    id: "p3_2",
    stage: "phase3_4",
    category: "ก1 (แม่หมอบิว)",
    title: "พาร์ทคณิตศาสตร์พื้นฐาน (เลือกเก็บเฉพาะร้อยละ อัตราส่วน อนุกรม)",
    note: "สูตรอนุกรม 2 ชั้น, ร้อยละ กำไร/ขาดทุน",
    r1: false,
    r2: false,
    r3: false
  },
  {
    id: "p3_3",
    stage: "phase3_4",
    category: "โค้งสุดท้าย (ทุกหมวด)",
    title: "ทบทวนโฟลเดอร์โค้งสุดท้าย (ก3, ข2, ข3) ช่วง 2 สัปดาห์ก่อนสอบ",
    note: "อ่านสรุปย่อ 1 คืนก่อนสอบ",
    r1: false,
    r2: false,
    r3: false
  },
  {
    id: "p3_4",
    stage: "phase3_4",
    category: "ฝึกข้อสอบ (ก1 / Drive)",
    title: "ข้อสอบเสมือนจริง ภาค ก (ชุดที่ 1 และ 2) 100 ข้อ ครูผู้ช่วย สพฐ. กรณีพิเศษ",
    note: "จับเวลาเป๊ะ 1.30 ชม. เพื่อฝึกการบริหารเวลา",
    r1: false,
    r2: false,
    r3: false
  },
  {
    id: "p3_5",
    stage: "phase3_4",
    category: "ภาค ค (เตรียมล่วงหน้า)",
    title: "รวบรวมภาพถ่ายการสอน/เกียรติบัตร จัดทำแฟ้มสะสมผลงาน (Portfolio 50 คะแนน)",
    note: "เตรียมแผนการสอน 50 นาที และคลิปการสอนตามเกณฑ์ ว.PA",
    r1: false,
    r2: false,
    r3: false
  }
];

// Motivational Quotes Bank (คำคมปลุกพลังใจ สู่ที่ 1)
const MOTIVATIONAL_QUOTES = [
  { text: "ที่ 1 ไม่ใช่เรื่องบังเอิญ แต่เกิดจากการอ่านอย่างสม่ำเสมอวันละนิดอย่างมีความสุข", author: "แด่ว่าที่ครูผู้ช่วยคนเก่ง" },
  { text: "เหงื่อที่ไหลตอนอ่านหนังสือ ดีกว่าน้ำตาที่ไหลในวันประกาศผลสอบ ลุยให้สุดใจ!", author: "แรงบันดาลใจครูอันดับ 1" },
  { text: "เป้าหมายของเราไม่ใช่แค่สอบติด แต่คืออันดับ 1 ในบัญชี สพฐ. และ อปท.!", author: "สปิริตครูเอกคอมพิวเตอร์" },
  { text: "วันไหนเหนื่อย ให้พักเบรก 20 นาที แล้วกลับมาใหม่ ชัยชนะสร้างได้ทีละก้าว", author: "กฎเหล็กจัดจังหวะสมอง" },
  { text: "จำรอยยิ้มของครอบครัวและเด็กๆ ในวันที่เราใส่ชุดกากีข้าราชการไว้ แล้วเดินหน้าต่อ!", author: "ความฝันที่เป็นจริง" },
  { text: "ทำสิ่งที่คน 99% ไม่ทำ แล้วคุณจะได้ผลลัพธ์ที่คน 1% ได้รับ นั่นคือที่ 1!", author: "พลังใจครูผู้ช่วย" },
  { text: "วันละ 1-1.30 ชั่วโมงอย่างมีสมาธิ มีค่ามากกว่าอ่าน 10 ชั่วโมงแบบล้าๆ", author: "เทคนิคติวแบบเซฟใจ" }
];

// Stage Configuration
const STAGE_CONFIG = {
  phase1: {
    title: "ระยะที่ 1 : ปูพื้นฟังเพลิน — กฎหมายข้าราชการและกฎหมายการศึกษา (ภาค ก และ ภาค ข)",
    subtitle: "กฎหมายแม่บท ก3 และ กฎหมายการศึกษา ข3 โดย แม่หมอบิวติวเตอร์",
    emoji: "📘",
    r1Label: "รอบ 1: ฟังปูพื้น",
    r2Label: "รอบ 2: ทวนสรุป",
    r3Label: "รอบ 3: ฝึกโจทย์"
  },
  phase2: {
    title: "ระยะที่ 2 : วิชาชีพครู (ข2) และวิชาภาษาอังกฤษพื้นฐาน (ก2)",
    subtitle: "หลักสูตร จิตวิทยา การสอน (แม่หมอบิว) + ติวเข้มอังกฤษ (อ.แก๊ป)",
    emoji: "📗",
    r1Label: "รอบ 1: ฟังปูพื้น",
    r2Label: "รอบ 2: ทวนสรุป",
    r3Label: "รอบ 3: ฝึกโจทย์"
  },
  parallel_comp: {
    title: "คู่ขนานทุกวัน (วันละ 20–25 นาที) : หมวด ข1 วิชาเอกคอมพิวเตอร์ (6 บทหลัก)",
    subtitle: "ติวคู่ขนานกับ โค้ช ข้อสอบคอมพิวเตอร์สนามจริง เน้นเก็บรอบสั้นทุกวัน",
    emoji: "💻",
    r1Label: "รอบ 1: ปูพื้นฐาน",
    r2Label: "รอบ 2: ทวนสรุป",
    r3Label: "รอบ 3: ฝึกโจทย์"
  },
  phase3_4: {
    title: "ระยะที่ 3 & ระยะที่ 4 : คิดวิเคราะห์ โค้งสุดท้าย และเตรียมสอบ ภาค ค",
    subtitle: "เก็บตามลำดับเมื่อจบระยะ 1-2 | ตะลุยข้อสอบเสมือนจริง 100 ข้อ + Portfolio 50 แต้ม",
    emoji: "🎯",
    r1Label: "รอบ 1: ทำความเข้าใจ",
    r2Label: "รอบ 2: ทวนสรุป",
    r3Label: "รอบ 3: ฝึกโจทย์"
  }
};

// ==================== STATE MANAGEMENT ====================
let appState = {
  topics: [],
  currentStageFilter: 'all',
  currentStatusFilter: 'all',
  selectedCategoryFilter: null,
  searchQuery: '',
  soundEnabled: true,
  examDate: null,
  timerSeconds: 25 * 60,
  timerInitialSeconds: 25 * 60,
  timerRunning: false,
  timerInterval: null,
  quoteIndex: 0,
  expandedDrawers: {}
};

// ==================== AUDIO SYNTHESIZER (ZERO EXTERNAL ASSETS) ====================
let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function playPopSound() {
  if (!appState.soundEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(450, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(750, ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.08);
  } catch (e) {
    console.error(e);
  }
}

function playCheckSound(roundNumber) {
  if (!appState.soundEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    
    // Ascending frequencies for rounds 1, 2, 3
    const freqs = roundNumber === 1 ? [523.25, 659.25] : roundNumber === 2 ? [659.25, 783.99] : [783.99, 1046.50];
    
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const startTime = ctx.currentTime + idx * 0.07;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startTime);
      gain.gain.setValueAtTime(0.15, startTime);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(startTime);
      osc.stop(startTime + 0.18);
    });

    // Tactile haptic rumble for Samsung Galaxy A57
    if ('vibrate' in navigator) {
      navigator.vibrate(30);
    }
  } catch (e) {
    console.error(e);
  }
}

function playFanfare() {
  if (!appState.soundEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const startTime = ctx.currentTime + idx * 0.09;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startTime);
      gain.gain.setValueAtTime(0.2, startTime);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(startTime);
      osc.stop(startTime + 0.35);
    });

    if ('vibrate' in navigator) {
      navigator.vibrate([60, 40, 60, 40, 120]);
    }
  } catch (e) {
    console.error(e);
  }
}

function playZenBell() {
  if (!appState.soundEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(432, ctx.currentTime); // Relaxing 432 Hz
    gain.gain.setValueAtTime(0.25, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.5);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 2.5);
  } catch (e) {
    console.error(e);
  }
}

// ==================== CONFETTI ENGINE (NATIVE CANVAS) ====================
class ConfettiEngine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.animating = false;
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  burst(x = window.innerWidth / 2, y = window.innerHeight / 2, count = 90) {
    const colors = ['#F59E0B', '#6366F1', '#10B981', '#EC4899', '#3B82F6', '#FCD34D'];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 8;
      this.particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3,
        size: 6 + Math.random() * 7,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.2,
        life: 1,
        decay: 0.012 + Math.random() * 0.015
      });
    }
    if (!this.animating) {
      this.animating = true;
      this.render();
    }
  }

  render() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.22; // Gravity
      p.rotation += p.vRot;
      p.life -= p.decay;

      if (p.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }

      this.ctx.save();
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate(p.rotation);
      this.ctx.fillStyle = p.color;
      this.ctx.globalAlpha = p.life;
      this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      this.ctx.restore();
    }

    if (this.particles.length > 0) {
      requestAnimationFrame(() => this.render());
    } else {
      this.animating = false;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }
}

let confettiInstance = null;

// ==================== STORAGE & PERSISTENCE ====================
function loadSavedData() {
  const saved = localStorage.getItem('krupass_topics');
  if (saved) {
    try {
      appState.topics = JSON.parse(saved);
      // Ensure all topics have clips array
      let anyClipsExist = false;
      appState.topics.forEach(t => {
        if (!Array.isArray(t.clips)) {
          t.clips = [];
        }
        if (t.clips.length > 0) {
          anyClipsExist = true;
        }
      });
      // If legacy saved data had no clips, populate sample starter clips from DEFAULT_TOPICS
      if (!anyClipsExist) {
        DEFAULT_TOPICS.forEach(dt => {
          if (dt.clips && dt.clips.length > 0) {
            const match = appState.topics.find(t => t.id === dt.id);
            if (match && (!match.clips || match.clips.length === 0)) {
              match.clips = JSON.parse(JSON.stringify(dt.clips));
            }
          }
        });
        saveData();
      }
    } catch (e) {
      console.error("Error loading saved topics", e);
      appState.topics = JSON.parse(JSON.stringify(DEFAULT_TOPICS));
    }
  } else {
    appState.topics = JSON.parse(JSON.stringify(DEFAULT_TOPICS));
    saveData();
  }

  // Load Exam Date
  const savedDate = localStorage.getItem('krupass_exam_date');
  if (savedDate) {
    appState.examDate = savedDate;
  } else {
    // Default to ~60 days ahead
    const d = new Date();
    d.setDate(d.getDate() + 60);
    appState.examDate = d.toISOString().split('T')[0];
    localStorage.setItem('krupass_exam_date', appState.examDate);
  }

  // Sound preference
  const soundPref = localStorage.getItem('krupass_sound');
  if (soundPref !== null) {
    appState.soundEnabled = soundPref === 'true';
  }
  updateSoundButtonUI();
}

function saveData() {
  localStorage.setItem('krupass_topics', JSON.stringify(appState.topics));
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
  confettiInstance = new ConfettiEngine('confettiCanvas');
  loadSavedData();
  initUIEventListeners();
  initQuoteBox();
  renderApp();
  initTimer();
  updateCountdown();

  // Register Service Worker for Samsung & iPad PWA
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch((err) => {
      console.log('SW registration note:', err);
    });
  }
});

// ==================== UI RENDERING ====================
function renderApp() {
  updateStatsAndRank();
  renderContinueWatchingBanner();
  renderChecklist();
  updateStageBadges();
}

function renderContinueWatchingBanner() {
  const banner = document.getElementById('continueWatchingSection');
  if (!banner) return;

  // Find the most relevant in-progress clip:
  // Look for any clip with timestamp, completed === false
  let targetTopic = null;
  let targetClip = null;

  for (const topic of appState.topics) {
    if (topic.clips && topic.clips.length > 0) {
      const activeClip = topic.clips.find(c => !c.completed && c.timestamp && c.timestamp.trim() !== '');
      if (activeClip) {
        targetTopic = topic;
        targetClip = activeClip;
        break;
      }
    }
  }

  // If none found with active timestamp, check for any non-completed clip
  if (!targetClip) {
    for (const topic of appState.topics) {
      if (topic.clips && topic.clips.length > 0) {
        const anyClip = topic.clips.find(c => !c.completed);
        if (anyClip) {
          targetTopic = topic;
          targetClip = anyClip;
          break;
        }
      }
    }
  }

  if (targetTopic && targetClip) {
    banner.style.display = 'block';
    document.getElementById('continueTopicTitle').textContent = `${targetTopic.category}: ${targetTopic.title}`;
    document.getElementById('continueClipName').textContent = targetClip.title;
    
    const timeHighlight = document.getElementById('continueTimeHighlight');
    if (targetClip.timestamp && targetClip.timestamp.trim() !== '') {
      timeHighlight.textContent = `⏱️ หยุดที่นาที ${targetClip.timestamp}`;
      timeHighlight.style.display = 'inline-block';
    } else {
      timeHighlight.textContent = `⏱️ กำลังเรียนตอนนี้`;
      timeHighlight.style.display = 'inline-block';
    }

    const playLink = document.getElementById('btnContinuePlayLink');
    if (targetClip.url && targetClip.url.trim() !== '') {
      playLink.href = targetClip.url;
      playLink.style.display = 'inline-flex';
    } else {
      playLink.style.display = 'none';
    }

    const btnUpdate = document.getElementById('btnUpdateContinueTime');
    if (btnUpdate) {
      btnUpdate.onclick = () => {
        openQuickTimestampModal(targetTopic.id, targetClip.id);
      };
    }
  } else {
    banner.style.display = 'none';
  }
}

/**
 * Calculates XP, Level, and Rank Title based on rounds checked
 */
function updateStatsAndRank() {
  const totalTopics = appState.topics.length;
  const maxPoints = totalTopics * 3; // 3 rounds each

  let round1Count = 0;
  let round2Count = 0;
  let round3Count = 0;
  let completedAllCount = 0;

  appState.topics.forEach(t => {
    if (t.r1) round1Count++;
    if (t.r2) round2Count++;
    if (t.r3) round3Count++;
    if (t.r1 && t.r2 && t.r3) completedAllCount++;
  });

  const totalPoints = round1Count + round2Count + round3Count;
  const percent = maxPoints > 0 ? Math.round((totalPoints / maxPoints) * 100) : 0;

  // DOM elements
  document.getElementById('statRound1').textContent = round1Count;
  document.getElementById('statRound2').textContent = round2Count;
  document.getElementById('statRound3').textContent = round3Count;
  document.getElementById('statCompletedAll').textContent = completedAllCount;

  // Progress Bar
  const progressBar = document.getElementById('totalProgressBar');
  progressBar.style.width = `${percent}%`;

  // XP & Rank Calculations
  const rankExpText = document.getElementById('rankExpText');
  rankExpText.textContent = `สะสมความรู้: ${totalPoints} / ${maxPoints} แต้ม (${percent}%)`;

  const rankBadgeIcon = document.getElementById('rankBadgeIcon');
  const rankTierPill = document.getElementById('rankTierPill');
  const rankTitle = document.getElementById('rankTitle');

  if (percent >= 100) {
    rankBadgeIcon.textContent = "🥇";
    rankTierPill.textContent = "อันดับ 1 ในบัญชีจริง!";
    rankTitle.textContent = "👑 ว่าที่ครูผู้ช่วยอันดับ 1 สพฐ.";
  } else if (percent >= 70) {
    rankBadgeIcon.textContent = "🏆";
    rankTierPill.textContent = "ระดับแม่ทัพติวเข้ม";
    rankTitle.textContent = "เซียนวิชาเอกคอมฯ & กฎหมายแม่นยำ";
  } else if (percent >= 40) {
    rankBadgeIcon.textContent = "⭐";
    rankTierPill.textContent = "ระดับผู้มีวินัยยอดเยี่ยม";
    rankTitle.textContent = "นักสู้ผู้พร้อมสอบทุกสนาม";
  } else if (percent >= 15) {
    rankBadgeIcon.textContent = "🌱";
    rankTierPill.textContent = "ระดับผู้กำลังก้าวหน้า";
    rankTitle.textContent = "ก้าวแรกสู่เก้าอี้ข้าราชการ";
  } else {
    rankBadgeIcon.textContent = "🎯";
    rankTierPill.textContent = "จุดเริ่มต้นสู่ที่ 1";
    rankTitle.textContent = "ว่าที่ครูผู้ช่วยคนใหม่";
  }
}

/**
 * Updates stage badges count
 */
function updateStageBadges() {
  const counts = {
    all: appState.topics.length,
    phase1: 0,
    phase2: 0,
    parallel_comp: 0,
    phase3_4: 0
  };

  appState.topics.forEach(t => {
    if (counts[t.stage] !== undefined) {
      counts[t.stage]++;
    }
  });

  const bAll = document.getElementById('badgeAll');
  const bP1 = document.getElementById('badgeP1');
  const bP2 = document.getElementById('badgeP2');
  const bPComp = document.getElementById('badgePComp');
  const bP34 = document.getElementById('badgeP34');

  if (bAll) bAll.textContent = counts.all;
  if (bP1) bP1.textContent = counts.phase1;
  if (bP2) bP2.textContent = counts.phase2;
  if (bPComp) bPComp.textContent = counts.parallel_comp;
  if (bP34) bP34.textContent = counts.phase3_4;
}

/**
 * Filter topics based on stage, status, and search query
 */
function getFilteredTopics() {
  return appState.topics.filter(topic => {
    // Stage Filter
    if (appState.currentStageFilter !== 'all' && topic.stage !== appState.currentStageFilter) {
      return false;
    }

    // Status Filter
    if (appState.currentStatusFilter === 'pending') {
      if (topic.r1 || topic.r2 || topic.r3) return false;
    } else if (appState.currentStatusFilter === 'in_progress') {
      const isComplete = topic.r1 && topic.r2 && topic.r3;
      const hasAny = topic.r1 || topic.r2 || topic.r3;
      if (!hasAny || isComplete) return false;
    } else if (appState.currentStatusFilter === 'completed') {
      if (!(topic.r1 && topic.r2 && topic.r3)) return false;
    }

    // Category Code Filter (ก1, ก2, ก3, ข1, ข2, ข3, เสริม, ภาค ค)
    if (appState.selectedCategoryFilter) {
      const filterCode = appState.selectedCategoryFilter.toLowerCase();
      if (!topic.category.toLowerCase().includes(filterCode)) {
        return false;
      }
    }

    // Search Query
    if (appState.searchQuery.trim() !== '') {
      const q = appState.searchQuery.toLowerCase();
      const matchTitle = topic.title.toLowerCase().includes(q);
      const matchCat = topic.category.toLowerCase().includes(q);
      const matchNote = (topic.note || '').toLowerCase().includes(q);
      if (!matchTitle && !matchCat && !matchNote) return false;
    }

    return true;
  });
}

/**
 * Renders the study checklist organized by phases
 */
function renderChecklist() {
  const container = document.getElementById('checklistContainer');
  container.innerHTML = '';

  const filteredTopics = getFilteredTopics();

  if (filteredTopics.length === 0) {
    container.innerHTML = `
      <div class="empty-state-card">
        <div class="empty-state-emoji">🔍</div>
        <h3>ไม่พบหัวข้อที่ตรงกับการค้นหาหรือตัวกรอง</h3>
        <p style="color: var(--text-muted); margin-top: 0.35rem;">ลองเปลี่ยนคำค้นหา หรือกดเลือกตัวกรอง "ทั้งหมด" ดูนะครับ</p>
        <button class="btn-3d btn-primary" style="margin-top: 1rem;" onclick="resetFilters()">
          แสดงทั้งหมด
        </button>
      </div>
    `;
    return;
  }

  // Determine which stages to display
  const stagesToRender = appState.currentStageFilter === 'all'
    ? ['phase1', 'phase2', 'parallel_comp', 'phase3_4']
    : [appState.currentStageFilter];

  stagesToRender.forEach(stageKey => {
    const stageTopics = filteredTopics.filter(t => t.stage === stageKey);
    if (stageTopics.length === 0) return;

    const stageConf = STAGE_CONFIG[stageKey] || {
      title: stageKey,
      subtitle: '',
      emoji: '📚',
      r1Label: 'รอบ 1',
      r2Label: 'รอบ 2',
      r3Label: 'รอบ 3'
    };

    // Calculate completion for this stage
    const totalStagePoints = stageTopics.length * 3;
    let earnedStagePoints = 0;
    stageTopics.forEach(t => {
      if (t.r1) earnedStagePoints++;
      if (t.r2) earnedStagePoints++;
      if (t.r3) earnedStagePoints++;
    });
    const stagePercent = totalStagePoints > 0 ? Math.round((earnedStagePoints / totalStagePoints) * 100) : 0;

    // Stage Block Wrapper
    const stageBlock = document.createElement('div');
    stageBlock.className = 'phase-block';

    // Header Card
    stageBlock.innerHTML = `
      <div class="phase-header-card">
        <div class="phase-header-title">
          <div class="phase-badge-pill">${stageConf.emoji}</div>
          <div>
            <h3>${stageConf.title}</h3>
            <p>${stageConf.subtitle}</p>
          </div>
        </div>
        <div class="phase-completion-pill">
          ${stagePercent}% สำเร็จ (${earnedStagePoints}/${totalStagePoints} รอบ)
        </div>
      </div>

      <!-- Desktop & Tablet Header Row -->
      <div class="topic-table-header">
        <div>หมวดหมู่ / แหล่งติว</div>
        <div>หัวข้อเนื้อหา</div>
        <div class="col-rounds-header">
          <div>${stageConf.r1Label}</div>
          <div>${stageConf.r2Label}</div>
          <div>${stageConf.r3Label}</div>
        </div>
        <div style="text-align: right;">จัดการ</div>
      </div>
    `;

    // Render topics inside stage
    stageTopics.forEach(topic => {
      const isAllChecked = topic.r1 && topic.r2 && topic.r3;
      const catInfo = getCategoryBadgeClass(topic.category);
      const clips = Array.isArray(topic.clips) ? topic.clips : [];
      const totalClips = clips.length;
      const completedClips = clips.filter(c => c.completed).length;
      const isExpanded = !!appState.expandedDrawers[topic.id];
      const activeClip = clips.find(c => !c.completed && c.timestamp && c.timestamp.trim() !== '') || clips.find(c => !c.completed);

      const topicCard = document.createElement('div');
      topicCard.className = `topic-card ${catInfo.cardClass} ${isAllChecked ? 'completed-all' : ''}`;
      topicCard.setAttribute('data-id', topic.id);

      topicCard.innerHTML = `
        <!-- Column 1: Category Badge -->
        <div class="topic-card-top-row">
          <span class="topic-category-badge ${catInfo.badgeClass}" title="${escapeHtml(topic.category)}">
            <span class="cat-dot"></span>
            ${escapeHtml(topic.category)}
          </span>
        </div>

        <!-- Column 2: Topic Details, Note & Subclips Toggle -->
        <div class="topic-info">
          <div class="topic-title-text">${escapeHtml(topic.title)}</div>
          ${topic.note ? `
            <div class="topic-note-chip" title="บันทึกช่วยจำ">
              <span>💡</span> ${escapeHtml(topic.note)}
            </div>
          ` : ''}

          <!-- Subclips summary toggle button -->
          ${totalClips > 0 ? `
            <button id="toggle_btn_${topic.id}" class="subclips-toggle-btn ${activeClip ? 'has-active-time' : ''} ${isExpanded ? 'open' : ''}" onclick="toggleSubclipsDrawer('${topic.id}', event)" title="คลิกเพื่อเปิด/ปิดรายการคลิปย่อย">
              <span>🎬 ${completedClips}/${totalClips} ตอน</span>
              ${activeClip && activeClip.timestamp ? `<span>• ⏱️ หยุดที่: ${escapeHtml(activeClip.timestamp)}</span>` : ''}
              <span class="chevron-arrow">▼</span>
            </button>
          ` : `
            <button id="toggle_btn_${topic.id}" class="subclips-toggle-btn btn-add-clip-ghost" onclick="openAddSubclipModal('${topic.id}', event)" title="เพิ่มคลิปย่อยหรือจดเวลาหยุดดู">
              <span>🎬 + เพิ่มคลิปย่อย / จดเวลาดู</span>
            </button>
          `}
        </div>

        <!-- Column 3: 3D Soft Round Checkboxes -->
        <div class="topic-rounds-grid">
          
          <!-- Round 1 -->
          <div class="round-toggle-box ${topic.r1 ? 'checked-r1' : ''}" 
               onclick="toggleRound('${topic.id}', 1, event)"
               title="คลิกเพื่อติ๊ก ${stageConf.r1Label}">
            <div class="round-check-circle">${topic.r1 ? '✓' : ''}</div>
            <span class="round-label-text">${stageConf.r1Label}</span>
          </div>

          <!-- Round 2 -->
          <div class="round-toggle-box ${topic.r2 ? 'checked-r2' : ''}" 
               onclick="toggleRound('${topic.id}', 2, event)"
               title="คลิกเพื่อติ๊ก ${stageConf.r2Label}">
            <div class="round-check-circle">${topic.r2 ? '✓' : ''}</div>
            <span class="round-label-text">${stageConf.r2Label}</span>
          </div>

          <!-- Round 3 -->
          <div class="round-toggle-box ${topic.r3 ? 'checked-r3' : ''}" 
               onclick="toggleRound('${topic.id}', 3, event)"
               title="คลิกเพื่อติ๊ก ${stageConf.r3Label}">
            <div class="round-check-circle">${topic.r3 ? '★' : ''}</div>
            <span class="round-label-text">${stageConf.r3Label}</span>
          </div>

        </div>

        <!-- Column 4: Action Buttons (Edit / Delete) -->
        <div class="topic-actions">
          <button class="btn-action-icon btn-edit" onclick="openEditTopicModal('${topic.id}', event)" title="แก้ไขหัวข้อ">
            ✏️
          </button>
          <button class="btn-action-icon btn-delete" onclick="confirmDeleteTopic('${topic.id}', event)" title="ลบหัวข้อ">
            🗑️
          </button>
        </div>

        <!-- Subclips Drawer Accordion -->
        <div id="drawer_${topic.id}" class="topic-subclips-drawer ${isExpanded ? 'open' : ''}">
          <div class="drawer-header">
            <span class="drawer-title">
              <span>🎬</span> คลิปย่อยในเรื่องนี้ (${totalClips} ตอน • ดูจบแล้ว ${completedClips}/${totalClips})
            </span>
            <button class="btn-3d btn-primary btn-add-subclip" onclick="openAddSubclipModal('${topic.id}', event)">
              ➕ เพิ่มคลิปใหม่
            </button>
          </div>
          <div class="subclips-list">
            ${totalClips === 0 ? `
              <div style="text-align: center; padding: 0.85rem; font-size: 0.82rem; color: var(--text-muted); background: #F8FAFC; border-radius: 12px; border: 1px dashed #CBD5E1;">
                ยังไม่มีคลิปย่อยในหัวข้อนี้ กดปุ่ม <strong>"➕ เพิ่มคลิปใหม่"</strong> เพื่อใส่ชื่อตอน ลิงก์ และเวลาที่หยุดดูได้เลยครับ
              </div>
            ` : clips.map(clip => `
              <div class="subclip-item ${clip.completed ? 'subclip-completed' : ''}" data-clip-id="${clip.id}">
                <div class="subclip-left">
                  <div class="subclip-check-circle" onclick="toggleSubclipDone('${topic.id}', '${clip.id}', event)" title="${clip.completed ? 'ทำเครื่องหมายว่ายังไม่จบ' : 'ทำเครื่องหมายว่าดูจบแล้ว'}">
                    ${clip.completed ? '✓' : ''}
                  </div>
                  <div class="subclip-content">
                    <div class="subclip-title">${escapeHtml(clip.title)}</div>
                    <div class="subclip-meta">
                      <span class="subclip-timestamp-pill" onclick="quickEditTimestamp('${topic.id}', '${clip.id}', event)" title="แตะเพื่อแก้ไขเวลาที่หยุดดู">
                        ⏱️ ${clip.timestamp && clip.timestamp.trim() !== '' ? escapeHtml(clip.timestamp) : 'จดเวลา'} ✏️
                      </span>
                      ${clip.note ? `
                        <span class="subclip-note-tag" title="บันทึกช่วยจำ">
                          📝 ${escapeHtml(clip.note)}
                        </span>
                      ` : ''}
                    </div>
                  </div>
                </div>
                <div class="subclip-right">
                  ${clip.url && clip.url.trim() !== '' ? `
                    <a href="${escapeHtml(clip.url)}" target="_blank" rel="noopener noreferrer" class="btn-link-clip" onclick="event.stopPropagation()">
                      <span>🔗</span> เปิดคลิป ↗
                    </a>
                  ` : `
                    <button class="btn-link-empty" onclick="openEditSubclipModal('${topic.id}', '${clip.id}', event)">
                      + ใส่ลิงก์
                    </button>
                  `}
                  <button class="btn-action-icon" onclick="openEditSubclipModal('${topic.id}', '${clip.id}', event)" title="แก้ไขคลิปนี้">
                    ✏️
                  </button>
                  <button class="btn-action-icon btn-delete" onclick="deleteSubclip('${topic.id}', '${clip.id}', event)" title="ลบคลิปนี้">
                    🗑️
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;

      stageBlock.appendChild(topicCard);
    });

    container.appendChild(stageBlock);
  });
}

function getCategoryBadgeClass(category) {
  const cat = (category || '').toLowerCase();
  if (cat.includes('ก1')) return { badgeClass: 'cat-k1', cardClass: 'card-k1', label: 'ก1' };
  if (cat.includes('ก2')) return { badgeClass: 'cat-k2', cardClass: 'card-k2', label: 'ก2' };
  if (cat.includes('ก3')) return { badgeClass: 'cat-k3', cardClass: 'card-k3', label: 'ก3' };
  if (cat.includes('ข1')) return { badgeClass: 'cat-kh1', cardClass: 'card-kh1', label: 'ข1' };
  if (cat.includes('ข2')) return { badgeClass: 'cat-kh2', cardClass: 'card-kh2', label: 'ข2' };
  if (cat.includes('ข3')) return { badgeClass: 'cat-kh3', cardClass: 'card-kh3', label: 'ข3' };
  if (cat.includes('เสริม')) return { badgeClass: 'cat-update', cardClass: 'card-update', label: 'เสริม' };
  if (cat.includes('โค้งสุดท้าย') || cat.includes('ฝึกข้อสอบ')) return { badgeClass: 'cat-final', cardClass: 'card-final', label: 'โค้งสุดท้าย' };
  if (cat.includes('ภาค ค') || cat.includes('ภาคค') || cat.includes('พอร์ต')) return { badgeClass: 'cat-part-c', cardClass: 'card-part-c', label: 'ภาค ค' };
  return { badgeClass: 'cat-k3', cardClass: 'card-k3', label: 'ทั่วไป' };
}

function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ==================== CHECKBOX TOGGLING & CELEBRATION ====================
window.toggleRound = function(topicId, roundNum, event) {
  if (event) event.stopPropagation();

  const topic = appState.topics.find(t => t.id === topicId);
  if (!topic) return;

  const prop = `r${roundNum}`;
  const previousVal = topic[prop];
  topic[prop] = !previousVal;

  if (topic[prop]) {
    playCheckSound(roundNum);

    // If all 3 rounds are completed for this item, trigger celebratory confetti!
    if (topic.r1 && topic.r2 && topic.r3) {
      if (confettiInstance) {
        const rect = event && event.target ? event.target.getBoundingClientRect() : null;
        const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
        const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
        confettiInstance.burst(x, y, 70);
      }
      playFanfare();
    }
  } else {
    playPopSound();
  }

  saveData();
  renderApp();

  // Check if entire app is 100% completed
  checkGrandCompletion();
};

function checkGrandCompletion() {
  const total = appState.topics.length * 3;
  let earned = 0;
  appState.topics.forEach(t => {
    if (t.r1) earned++;
    if (t.r2) earned++;
    if (t.r3) earned++;
  });

  if (total > 0 && earned === total) {
    if (confettiInstance) {
      confettiInstance.burst(window.innerWidth / 2, window.innerHeight / 2, 200);
    }
    playFanfare();
    openModal('modalCelebration');
  }
}

// ==================== CRUD OPERATIONS ====================
function openAddTopicModal(stagePref = null) {
  playPopSound();
  document.getElementById('modalTopicHeading').textContent = 'เพิ่มหัวข้อติวใหม่';
  document.getElementById('modalEmoji').textContent = '➕';
  document.getElementById('editTopicId').value = '';
  document.getElementById('formTopic').reset();

  if (stagePref && STAGE_CONFIG[stagePref]) {
    document.getElementById('topicStage').value = stagePref;
  } else if (appState.currentStageFilter !== 'all') {
    document.getElementById('topicStage').value = appState.currentStageFilter;
  } else {
    document.getElementById('topicStage').value = 'phase1';
  }

  openModal('modalTopic');
}

window.openEditTopicModal = function(topicId, event) {
  if (event) event.stopPropagation();
  playPopSound();

  const topic = appState.topics.find(t => t.id === topicId);
  if (!topic) return;

  document.getElementById('modalTopicHeading').textContent = 'แก้ไขหัวข้อติว';
  document.getElementById('modalEmoji').textContent = '✏️';
  document.getElementById('editTopicId').value = topic.id;
  document.getElementById('topicStage').value = topic.stage;
  document.getElementById('topicCategory').value = topic.category;
  document.getElementById('topicTitle').value = topic.title;
  document.getElementById('topicNote').value = topic.note || '';
  document.getElementById('checkR1').checked = topic.r1;
  document.getElementById('checkR2').checked = topic.r2;
  document.getElementById('checkR3').checked = topic.r3;

  openModal('modalTopic');
};

window.confirmDeleteTopic = function(topicId, event) {
  if (event) event.stopPropagation();
  playPopSound();

  const topic = appState.topics.find(t => t.id === topicId);
  if (!topic) return;

  if (confirm(`คุณต้องการลบหัวข้อ "${topic.title}" หรือไม่?`)) {
    appState.topics = appState.topics.filter(t => t.id !== topicId);
    saveData();
    renderApp();
  }
};

function handleTopicFormSubmit(e) {
  e.preventDefault();
  playPopSound();

  const editId = document.getElementById('editTopicId').value;
  const stage = document.getElementById('topicStage').value;
  const category = document.getElementById('topicCategory').value.trim();
  const title = document.getElementById('topicTitle').value.trim();
  const note = document.getElementById('topicNote').value.trim();
  const r1 = document.getElementById('checkR1').checked;
  const r2 = document.getElementById('checkR2').checked;
  const r3 = document.getElementById('checkR3').checked;

  if (!title || !category) {
    alert('กรุณากรอกหมวดหมู่และชื่อหัวข้อให้ครบถ้วนครับ');
    return;
  }

  if (editId) {
    // Update existing
    const existingIndex = appState.topics.findIndex(t => t.id === editId);
    if (existingIndex !== -1) {
      appState.topics[existingIndex] = {
        ...appState.topics[existingIndex],
        stage,
        category,
        title,
        note,
        r1,
        r2,
        r3
      };
    }
  } else {
    // Add new topic
    const newTopic = {
      id: 'custom_' + Date.now(),
      stage,
      category,
      title,
      note,
      r1,
      r2,
      r3
    };
    appState.topics.push(newTopic);
  }

  saveData();
  renderApp();
  closeModal('modalTopic');

  if (confettiInstance) {
    confettiInstance.burst(window.innerWidth / 2, window.innerHeight * 0.35, 45);
  }
}

// ==================== SUB-CLIPS MANAGEMENT ====================
window.toggleSubclipsDrawer = function(topicId, event) {
  if (event) event.stopPropagation();
  playPopSound();
  appState.expandedDrawers[topicId] = !appState.expandedDrawers[topicId];
  const drawer = document.getElementById(`drawer_${topicId}`);
  const btn = document.getElementById(`toggle_btn_${topicId}`);
  if (drawer) {
    drawer.classList.toggle('open', !!appState.expandedDrawers[topicId]);
  }
  if (btn) {
    btn.classList.toggle('open', !!appState.expandedDrawers[topicId]);
  }
};

window.openAddSubclipModal = function(topicId, event) {
  if (event) event.stopPropagation();
  playPopSound();
  const topic = appState.topics.find(t => t.id === topicId);
  if (!topic) return;

  document.getElementById('modalSubclipHeading').textContent = 'เพิ่มคลิปย่อย / จดเวลาดู';
  document.getElementById('modalSubclipEmoji').textContent = '🎬';
  document.getElementById('subclipTopicId').value = topic.id;
  document.getElementById('editSubclipId').value = '';
  document.getElementById('subclipParentTopicName').textContent = `${topic.category} — ${topic.title}`;
  document.getElementById('formSubclip').reset();
  document.getElementById('subclipCompleted').checked = false;

  const nextNum = (Array.isArray(topic.clips) ? topic.clips.length : 0) + 1;
  document.getElementById('subclipTitle').value = `EP.${nextNum} `;

  openModal('modalSubclip');
};

window.openEditSubclipModal = function(topicId, clipId, event) {
  if (event) event.stopPropagation();
  playPopSound();
  const topic = appState.topics.find(t => t.id === topicId);
  if (!topic || !Array.isArray(topic.clips)) return;
  const clip = topic.clips.find(c => c.id === clipId);
  if (!clip) return;

  document.getElementById('modalSubclipHeading').textContent = 'แก้ไขคลิปย่อย / ลิงก์ / เวลา';
  document.getElementById('modalSubclipEmoji').textContent = '✏️';
  document.getElementById('subclipTopicId').value = topic.id;
  document.getElementById('editSubclipId').value = clip.id;
  document.getElementById('subclipParentTopicName').textContent = `${topic.category} — ${topic.title}`;
  document.getElementById('subclipTitle').value = clip.title;
  document.getElementById('subclipTimestamp').value = clip.timestamp || '';
  document.getElementById('subclipUrl').value = clip.url || '';
  document.getElementById('subclipNote').value = clip.note || '';
  document.getElementById('subclipCompleted').checked = !!clip.completed;

  openModal('modalSubclip');
};

function handleSubclipFormSubmit(e) {
  e.preventDefault();
  playPopSound();
  const topicId = document.getElementById('subclipTopicId').value;
  const clipId = document.getElementById('editSubclipId').value;
  const title = document.getElementById('subclipTitle').value.trim();
  const timestamp = document.getElementById('subclipTimestamp').value.trim();
  const url = document.getElementById('subclipUrl').value.trim();
  const note = document.getElementById('subclipNote').value.trim();
  const completed = document.getElementById('subclipCompleted').checked;

  const topic = appState.topics.find(t => t.id === topicId);
  if (!topic) return;
  if (!Array.isArray(topic.clips)) topic.clips = [];

  if (clipId) {
    // Update existing clip
    const existingIndex = topic.clips.findIndex(c => c.id === clipId);
    if (existingIndex !== -1) {
      topic.clips[existingIndex] = {
        ...topic.clips[existingIndex],
        title,
        timestamp,
        url,
        note,
        completed
      };
    }
  } else {
    // Create new clip
    const newClip = {
      id: 'c_' + Date.now(),
      title,
      timestamp,
      url,
      note,
      completed
    };
    topic.clips.push(newClip);
  }

  // Ensure drawer stays open for this topic
  appState.expandedDrawers[topicId] = true;

  saveData();
  renderApp();
  closeModal('modalSubclip');

  if (completed) {
    playCheckSound(2);
  }
}

window.deleteSubclip = function(topicId, clipId, event) {
  if (event) event.stopPropagation();
  playPopSound();
  const topic = appState.topics.find(t => t.id === topicId);
  if (!topic || !Array.isArray(topic.clips)) return;
  const clip = topic.clips.find(c => c.id === clipId);
  if (!clip) return;

  if (confirm(`คุณต้องการลบคลิป "${clip.title}" หรือไม่?`)) {
    topic.clips = topic.clips.filter(c => c.id !== clipId);
    saveData();
    renderApp();
  }
};

window.toggleSubclipDone = function(topicId, clipId, event) {
  if (event) event.stopPropagation();
  const topic = appState.topics.find(t => t.id === topicId);
  if (!topic || !Array.isArray(topic.clips)) return;
  const clip = topic.clips.find(c => c.id === clipId);
  if (!clip) return;

  clip.completed = !clip.completed;
  if (clip.completed) {
    playCheckSound(2);
    if (confettiInstance) {
      const rect = event && event.target ? event.target.getBoundingClientRect() : null;
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
      const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
      confettiInstance.burst(x, y, 40);
    }
  } else {
    playPopSound();
  }

  saveData();
  renderApp();
};

window.quickEditTimestamp = function(topicId, clipId, event) {
  if (event) event.stopPropagation();
  openQuickTimestampModal(topicId, clipId);
};

function openQuickTimestampModal(topicId, clipId) {
  playPopSound();
  const topic = appState.topics.find(t => t.id === topicId);
  if (!topic || !Array.isArray(topic.clips)) return;
  const clip = topic.clips.find(c => c.id === clipId);
  if (!clip) return;

  document.getElementById('quickTimeTopicId').value = topic.id;
  document.getElementById('quickTimeClipId').value = clip.id;
  document.getElementById('quickTimeClipTitle').textContent = `${topic.title} > ${clip.title}`;
  document.getElementById('inputQuickTimestamp').value = clip.timestamp || '';

  openModal('modalQuickTimestamp');
  setTimeout(() => {
    const input = document.getElementById('inputQuickTimestamp');
    if (input) input.focus();
  }, 200);
}

window.setQuickTimePreset = function(preset) {
  playPopSound();
  const input = document.getElementById('inputQuickTimestamp');
  if (!input) return;
  if (preset === 'จบแล้ว') {
    input.value = 'ดูจบแล้ว';
  } else {
    input.value = preset;
  }
};

function handleSaveQuickTimestamp() {
  playPopSound();
  const topicId = document.getElementById('quickTimeTopicId').value;
  const clipId = document.getElementById('quickTimeClipId').value;
  const val = document.getElementById('inputQuickTimestamp').value.trim();

  const topic = appState.topics.find(t => t.id === topicId);
  if (!topic || !Array.isArray(topic.clips)) return;
  const clip = topic.clips.find(c => c.id === clipId);
  if (!clip) return;

  if (val.includes('จบ')) {
    clip.completed = true;
    playCheckSound(2);
  } else {
    clip.timestamp = val;
    if (val !== '') {
      clip.completed = false;
    }
  }

  saveData();
  renderApp();
  closeModal('modalQuickTimestamp');
}

// ==================== POMODORO FOCUS TIMER ====================
function initTimer() {
  updateTimerDisplay();
}

function updateTimerDisplay() {
  const m = Math.floor(appState.timerSeconds / 60);
  const s = appState.timerSeconds % 60;
  const str = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  
  const timerDigits = document.getElementById('timerDigits');
  const headerTimerText = document.getElementById('headerTimerText');
  
  if (timerDigits) timerDigits.textContent = str;
  if (headerTimerText) headerTimerText.textContent = str;

  if (appState.timerRunning) {
    document.title = `(${str}) ติวเข้มสู่ที่ 1 - KruPass`;
  } else {
    document.title = 'KruPass 1st — ตารางติวครูผู้ช่วยสู่ที่ 1 ทุกสนาม';
  }
}

function startPauseTimer() {
  playPopSound();
  if (appState.timerRunning) {
    // Pause
    clearInterval(appState.timerInterval);
    appState.timerRunning = false;
    document.getElementById('timerPlayIcon').textContent = '▶️';
    document.getElementById('timerPlayText').textContent = 'เริ่มจับเวลา';
    document.getElementById('timerStateLabel').textContent = 'หยุดชั่วคราว';
  } else {
    // Start
    appState.timerRunning = true;
    document.getElementById('timerPlayIcon').textContent = '⏸️';
    document.getElementById('timerPlayText').textContent = 'หยุดชั่วคราว';
    document.getElementById('timerStateLabel').textContent = 'กำลังติวอย่างมีสมาธิ... 🔥';

    appState.timerInterval = setInterval(() => {
      if (appState.timerSeconds > 0) {
        appState.timerSeconds--;
        updateTimerDisplay();
      } else {
        // Time Up
        clearInterval(appState.timerInterval);
        appState.timerRunning = false;
        playZenBell();
        if (confettiInstance) {
          confettiInstance.burst(window.innerWidth / 2, window.innerHeight / 2, 80);
        }
        alert('🎉 ยอดเยี่ยมมากครับ! ครบรอบเวลาติว 25 นาทีแล้ว ได้เวลาพักผ่อนสายตา 5 นาที');
        resetTimer(5); // Switch to 5 min break
      }
    }, 1000);
  }
}

function resetTimer(customMinutes = null) {
  playPopSound();
  clearInterval(appState.timerInterval);
  appState.timerRunning = false;
  
  const minutes = customMinutes !== null ? customMinutes : (appState.timerInitialSeconds / 60);
  appState.timerSeconds = minutes * 60;
  appState.timerInitialSeconds = minutes * 60;

  document.getElementById('timerPlayIcon').textContent = '▶️';
  document.getElementById('timerPlayText').textContent = 'เริ่มจับเวลา';
  document.getElementById('timerStateLabel').textContent = 'พร้อมเริ่มรอบติว';
  updateTimerDisplay();
}

// ==================== QUOTE SYSTEM ====================
function initQuoteBox() {
  const quoteBox = document.getElementById('quoteBox');
  if (quoteBox) {
    quoteBox.addEventListener('click', () => {
      playPopSound();
      appState.quoteIndex = (appState.quoteIndex + 1) % MOTIVATIONAL_QUOTES.length;
      showQuote(appState.quoteIndex);
    });
  }
}

function showQuote(index) {
  const q = MOTIVATIONAL_QUOTES[index];
  const textEl = document.getElementById('quoteText');
  const authEl = document.getElementById('quoteAuthor');
  if (textEl && authEl) {
    textEl.style.opacity = '0';
    setTimeout(() => {
      textEl.textContent = q.text;
      authEl.textContent = `— ${q.author}`;
      textEl.style.opacity = '1';
    }, 150);
  }
}

// ==================== COUNTDOWN TIMER ====================
function updateCountdown() {
  const countDaysEl = document.getElementById('countdownDays');
  if (!countDaysEl || !appState.examDate) return;

  const target = new Date(appState.examDate).getTime();
  const now = new Date().getTime();
  const diff = target - now;

  if (diff > 0) {
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    countDaysEl.textContent = days;
  } else {
    countDaysEl.textContent = "0";
  }

  // Pre-fill date input in settings modal
  const inputExamDate = document.getElementById('inputExamDate');
  if (inputExamDate) {
    inputExamDate.value = appState.examDate;
  }
}

// ==================== MODAL HELPERS ====================
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('open');
  }
}

function closeModal(modalId) {
  playPopSound();
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('open');
  }
}

// ==================== EVENT LISTENERS ====================
function initUIEventListeners() {
  // Stage Tabs
  document.querySelectorAll('.stage-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      playPopSound();
      document.querySelectorAll('.stage-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      appState.currentStageFilter = tab.getAttribute('data-stage');
      renderChecklist();
    });
  });

  // Filter Chips
  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      playPopSound();
      document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      appState.currentStatusFilter = chip.getAttribute('data-filter');
      renderChecklist();
    });
  });

  // Search Input
  const searchInput = document.getElementById('searchInput');
  const btnClearSearch = document.getElementById('btnClearSearch');

  searchInput.addEventListener('input', (e) => {
    appState.searchQuery = e.target.value;
    if (appState.searchQuery.trim() !== '') {
      btnClearSearch.style.display = 'block';
    } else {
      btnClearSearch.style.display = 'none';
    }
    renderChecklist();
  });

  btnClearSearch.addEventListener('click', () => {
    playPopSound();
    searchInput.value = '';
    appState.searchQuery = '';
    btnClearSearch.style.display = 'none';
    renderChecklist();
  });

  // Add Topic Buttons
  document.getElementById('btnAddNewTopicHeader').addEventListener('click', () => openAddTopicModal());
  document.getElementById('btnAddNewTopic').addEventListener('click', () => openAddTopicModal());

  // Topic Modal Close
  document.getElementById('btnCloseTopicModal').addEventListener('click', () => closeModal('modalTopic'));
  document.getElementById('btnCancelTopicModal').addEventListener('click', () => closeModal('modalTopic'));
  document.getElementById('formTopic').addEventListener('submit', handleTopicFormSubmit);

  // Safe Heart Modal
  const btnSafeHeart = document.getElementById('btnSafeHeart');
  btnSafeHeart.addEventListener('click', () => {
    playZenBell();
    openModal('modalSafeHeart');
  });
  document.getElementById('btnCloseSafeHeart').addEventListener('click', () => closeModal('modalSafeHeart'));
  document.getElementById('btnLogSafeSession').addEventListener('click', () => {
    playZenBell();
    if (confettiInstance) {
      confettiInstance.burst(window.innerWidth / 2, window.innerHeight / 2, 60);
    }
    alert('💚 บันทึกความพยายามของวันนี้แล้ว! พักผ่อนให้สบายใจ คุณกำลังก้าวไปสู่ที่ 1 อย่างมั่นคง');
    closeModal('modalSafeHeart');
  });

  // Timer Modal
  document.getElementById('btnOpenTimer').addEventListener('click', () => {
    playPopSound();
    openModal('modalTimer');
  });
  document.getElementById('btnCloseTimerModal').addEventListener('click', () => closeModal('modalTimer'));
  document.getElementById('btnTimerStartPause').addEventListener('click', startPauseTimer);
  document.getElementById('btnTimerReset').addEventListener('click', () => resetTimer());

  // Timer Mode Buttons
  document.querySelectorAll('.timer-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      playPopSound();
      document.querySelectorAll('.timer-mode-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const timeVal = parseInt(btn.getAttribute('data-time'), 10);
      resetTimer(timeVal);
    });
  });

  // Sound Toggle
  document.getElementById('btnSoundToggle').addEventListener('click', () => {
    appState.soundEnabled = !appState.soundEnabled;
    localStorage.setItem('krupass_sound', appState.soundEnabled);
    updateSoundButtonUI();
    if (appState.soundEnabled) playPopSound();
  });

  // Settings Modal
  document.getElementById('btnSettings').addEventListener('click', () => {
    playPopSound();
    openModal('modalSettings');
  });
  document.getElementById('btnCloseSettingsModal').addEventListener('click', () => closeModal('modalSettings'));

  // Exam Date Save
  document.getElementById('btnSaveExamDate').addEventListener('click', () => {
    const val = document.getElementById('inputExamDate').value;
    if (val) {
      appState.examDate = val;
      localStorage.setItem('krupass_exam_date', val);
      updateCountdown();
      playPopSound();
      alert('📅 บันทึกวันสอบเป้าหมายเรียบร้อยแล้ว');
    }
  });

  // Export JSON
  document.getElementById('btnExportJSON').addEventListener('click', () => {
    playPopSound();
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(appState.topics, null, 2));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", `krupass_backup_${new Date().toISOString().split('T')[0]}.json`);
    dlAnchorElem.click();
  });

  // Import JSON
  document.getElementById('fileImportJSON').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target.result);
        if (Array.isArray(imported)) {
          appState.topics = imported;
          saveData();
          renderApp();
          playFanfare();
          alert('📥 นำเข้าข้อมูลสำเร็จเรียบร้อยแล้ว!');
          closeModal('modalSettings');
        } else {
          alert('ไฟล์ข้อมูลไม่ถูกต้อง');
        }
      } catch (err) {
        alert('เกิดข้อผิดพลาดในการอ่านไฟล์ JSON');
      }
    };
    reader.readAsText(file);
  });

  // Reset to Default PDF Data
  document.getElementById('btnResetDefault').addEventListener('click', () => {
    if (confirm('⚠️ ต้องการคืนค่าข้อมูลทั้งหมดกลับสู่ตารางเริ่มต้นตามเอกสาร PDF ใช่หรือไม่? ข้อมูลที่คุณแก้ไขหรือเพิ่มจะถูกรีเซ็ต')) {
      appState.topics = JSON.parse(JSON.stringify(DEFAULT_TOPICS));
      saveData();
      renderApp();
      playPopSound();
      closeModal('modalSettings');
      alert('🔄 รีเซ็ตข้อมูลกลับสู่ตารางต้นฉบับเรียบร้อยแล้ว');
    }
  });

  // Celebration Modal Close
  document.getElementById('btnCloseCelebration').addEventListener('click', () => closeModal('modalCelebration'));

  // Mobile Bottom Navigation (Samsung One UI)
  document.querySelectorAll('.bottom-nav-item').forEach(item => {
    item.addEventListener('click', () => {
      const action = item.getAttribute('data-action');
      if (action === 'home') {
        playPopSound();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (action === 'timer') {
        playPopSound();
        openModal('modalTimer');
      } else if (action === 'add') {
        openAddTopicModal();
      } else if (action === 'safeheart') {
        playZenBell();
        openModal('modalSafeHeart');
      } else if (action === 'menu') {
        playPopSound();
        openModal('modalSettings');
      }
    });
  });

  // Click outside modal backdrop to close
  document.querySelectorAll('.modal-backdrop').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal(modal.id);
      }
    });
  });

  // Category Color Legend Filter Chips
  document.querySelectorAll('.legend-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      playPopSound();
      const catCode = chip.getAttribute('data-cat');
      if (appState.selectedCategoryFilter === catCode) {
        // Toggle off if already selected
        appState.selectedCategoryFilter = null;
        chip.classList.remove('active');
      } else {
        document.querySelectorAll('.legend-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        appState.selectedCategoryFilter = catCode;
      }
      renderChecklist();
    });
  });

  // Sub-clip Modal Form & Buttons
  const formSubclip = document.getElementById('formSubclip');
  if (formSubclip) {
    formSubclip.addEventListener('submit', handleSubclipFormSubmit);
  }
  const btnCloseSubclip = document.getElementById('btnCloseSubclipModal');
  if (btnCloseSubclip) {
    btnCloseSubclip.addEventListener('click', () => closeModal('modalSubclip'));
  }
  const btnCancelSubclip = document.getElementById('btnCancelSubclipModal');
  if (btnCancelSubclip) {
    btnCancelSubclip.addEventListener('click', () => closeModal('modalSubclip'));
  }

  // Quick Timestamp Modal Buttons
  const btnCloseQuickTime = document.getElementById('btnCloseQuickTimeModal');
  if (btnCloseQuickTime) {
    btnCloseQuickTime.addEventListener('click', () => closeModal('modalQuickTimestamp'));
  }
  const btnCancelQuickTime = document.getElementById('btnCancelQuickTime');
  if (btnCancelQuickTime) {
    btnCancelQuickTime.addEventListener('click', () => closeModal('modalQuickTimestamp'));
  }
  const btnSaveQuickTime = document.getElementById('btnSaveQuickTimestamp');
  if (btnSaveQuickTime) {
    btnSaveQuickTime.addEventListener('click', handleSaveQuickTimestamp);
  }
  const inputQuickTimestamp = document.getElementById('inputQuickTimestamp');
  if (inputQuickTimestamp) {
    inputQuickTimestamp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleSaveQuickTimestamp();
      }
    });
  }
}

function updateSoundButtonUI() {
  const icon = document.getElementById('soundIcon');
  if (icon) {
    icon.textContent = appState.soundEnabled ? '🔊' : '🔇';
  }
}

window.resetFilters = function() {
  appState.currentStageFilter = 'all';
  appState.currentStatusFilter = 'all';
  appState.selectedCategoryFilter = null;
  appState.searchQuery = '';
  document.getElementById('searchInput').value = '';
  document.getElementById('btnClearSearch').style.display = 'none';

  document.querySelectorAll('.stage-tab').forEach(t => {
    t.classList.toggle('active', t.getAttribute('data-stage') === 'all');
  });
  document.querySelectorAll('.filter-chip').forEach(c => {
    c.classList.toggle('active', c.getAttribute('data-filter') === 'all');
  });
  document.querySelectorAll('.legend-chip').forEach(c => {
    c.classList.remove('active');
  });

  renderChecklist();
};
