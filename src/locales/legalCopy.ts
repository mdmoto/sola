import { CampaignLang } from "./subsidyCampaign";

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalDocumentCopy {
  metaTitle: string;
  metaDescription: string;
  badge: string;
  title: string;
  updatedAt: string;
  intro: string;
  sections: LegalSection[];
  contactBoxTitle: string;
  backHomeLabel: string;
}

export const PRIVACY_POLICY_COPY: Record<CampaignLang, LegalDocumentCopy> = {
  th: {
    metaTitle: "นโยบายความเป็นส่วนตัว (PDPA) | ColaSola (บริษัท โคล่าโซล่า จำกัด)",
    metaDescription:
      "นโยบายคุ้มครองข้อมูลส่วนบุคคลตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA) สำหรับการตรวจสอบสิทธิ์โครงการโซลาร์ภาคประชาชนของ ColaSola",
    badge: "พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (Thailand PDPA)",
    title: "นโยบายความเป็นส่วนตัว (Privacy Policy)",
    updatedAt: "อัปเดตล่าสุด: ธันวาคม 2569 (2026)",
    intro:
      "บริษัท โคล่าโซล่า จำกัด (“Colasola” หรือ “บริษัทฯ”) ให้ความสำคัญสูงสุดต่อการคุ้มครองข้อมูลส่วนบุคคลของท่านตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA) เอกสารฉบับนี้อธิบายวิธีการเก็บรวบรวม ใช้ เปิดเผย และปกป้องข้อมูลของท่านในการตรวจสอบสิทธิ์และติดตั้งระบบโซลาร์เซลล์ภายใต้โครงการโซลาร์ภาคประชาชน",
    sections: [
      {
        heading: "1. ข้อมูลผู้ควบคุมข้อมูลส่วนบุคคล (Data Controller)",
        paragraphs: [
          "บริษัท โคล่าโซล่า จำกัด (Colasola Co., Ltd.) ทะเบียนนิติบุคคลเลขที่ 0505566006478",
          "สำนักงานใหญ่: Chiang Mai AI Center, 236/105 หมู่ 6 ถนนมหิดล ตำบลหนองหอย อำเภอเมืองเชียงใหม่ จังหวัดเชียงใหม่ 50000",
          "อีเมลติดต่อเจ้าหน้าที่คุ้มครองข้อมูล: hi@colasola.com | โทรศัพท์: +66 927-688255",
        ],
      },
      {
        heading: "2. ข้อมูลส่วนบุคคลที่เก็บรวบรวมและมาตรการลายน้ำนิรภัย",
        paragraphs: [
          "ในการประเมินสิทธิ์เบื้องต้น (1-Minute Pre-Check) ผ่านหน้าเว็บไซต์หรือ LINE Official Account บริษัทฯ เก็บรวบรวมเฉพาะข้อมูลที่จำเป็นต่อการตรวจสอบคุณสมบัติตามเกณฑ์ของการไฟฟ้าส่วนภูมิภาค (PEA) และการไฟฟ้านครหลวง (MEA) ดังนี้:",
        ],
        bullets: [
          "ข้อมูลติดต่อ: เบอร์โทรศัพท์มือถือ LINE ID (ถ้ามี) และรหัสอ้างอิงผู้แนะนำแบบสุ่ม (ไม่เปิดเผยเบอร์โทร)",
          "รูปถ่ายบิลค่าไฟฟ้า (bill_image): เพื่อตรวจสอบหมายเลขผู้ใช้ไฟฟ้า (CA) ประเภทมิเตอร์ (ประเภทที่ 1 บ้านอยู่อาศัย) และชื่อเจ้าของมิเตอร์",
          "รูปถ่ายด้านหน้าบัตรประจำตัวประชาชน (id_card_image): เพื่อยืนยันสัญชาติไทยและตรวจสอบความตรงกันของชื่อเจ้าของมิเตอร์ ทั้งนี้ ระบบเว็บไซต์ใช้เทคโนโลยี HTML5 Canvas ประทับลายน้ำขวางอัตโนมัติในเบราว์เซอร์บนอุปกรณ์ของท่าน (“ใช้เพื่อการตรวจสอบสิทธิ์โซลาร์กับ Colasola เท่านั้น” พร้อมระบุวันที่) ก่อนส่งข้อมูลออกจากเครื่อง รูปต้นฉบับที่ไม่มีลายน้ำจะไม่ถูกอัปโหลดหรือจัดเก็บโดยเด็ดขาด (บริษัทฯ ไม่มีวัตถุประสงค์ในการประมวลผลข้อมูลอ่อนไหว เช่น ศาสนาหรือหมู่โลหิต ที่อาจปรากฏบนหน้าบัตร)",
          "รูปถ่ายหลังคาบ้านและตู้เมนไฟฟ้า (roof_image): เพื่อประเมินความแข็งแรงของโครงสร้างหลังคาและขนาดระบบป้องกันไฟฟ้าโดยวิศวกร",
        ],
      },
      {
        heading: "3. วัตถุประสงค์ในการใช้และเปิดเผยข้อมูล",
        paragraphs: [
          "บริษัทฯ จะใช้ข้อมูลของท่านเฉพาะตามวัตถุประสงค์ที่ท่านได้ให้ความยินยอมไว้เท่านั้น:",
        ],
        bullets: [
          "ตรวจสอบคุณสมบัติเบื้องต้นและประเมินความพร้อมทางวิศวกรรมสำหรับโครงการโซลาร์ภาคประชาชน (ขนาด 3kW – 10kW)",
          "ติดต่อแจ้งผลการประเมิน นัดหมายสำรวจหน้างาน และแจ้งความคืบหน้าผ่านโทรศัพท์หรือ LINE",
          "จัดเตรียมและยื่นเอกสารขออนุญาตขนานไฟและขอรับสิทธิ์เงินอุดหนุนต่อ PEA หรือ MEA (เฉพาะเมื่อท่านตกลงดำเนินการติดตั้งกับบริษัทฯ เท่านั้น)",
          "บริษัทฯ ไม่นำข้อมูลของท่านไปจำหน่าย ให้เช่า หรือเปิดเผยแก่บุคคลภายนอกเพื่อวัตถุประสงค์ทางการตลาดที่ไม่เกี่ยวข้องโดยเด็ดขาด",
        ],
      },
      {
        heading: "4. การเก็บรักษาความปลอดภัยและระยะเวลาจัดเก็บข้อมูล",
        paragraphs: [
          "ข้อมูลและไฟล์รูปภาพที่บีบอัดและประทับลายน้ำแล้วถูกส่งผ่านการเข้ารหัสมาตรฐาน TLS/HTTPS และจัดเก็บในระบบคลาวด์ที่มีการจำกัดสิทธิ์การเข้าถึงเฉพาะเจ้าหน้าที่ตรวจสอบสิทธิ์และวิศวกรผู้รับผิดชอบ (Cloudflare R2 Access-Controlled Storage)",
        ],
        bullets: [
          "กรณีไม่ผ่านเกณฑ์หรือไม่ดำเนินการติดตั้งต่อ: บริษัทฯ จะลบและทำลายไฟล์รูปถ่ายบัตรประชาชนและบิลค่าไฟของท่านภายใน 90 วันนับจากวันที่แจ้งผล",
          "กรณีดำเนินการติดตั้งและขนานไฟ (COD): จัดเก็บเอกสารตามระยะเวลารับประกันงานติดตั้ง 3 ปี และตามอายุความที่กฎหมายภาษีอากรและระเบียบการไฟฟ้ากำหนด",
        ],
      },
      {
        heading: "5. สิทธิของเจ้าของข้อมูลส่วนบุคคลตามกฎหมาย PDPA",
        paragraphs: [
          "ท่านมีสิทธิตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 ดังต่อไปนี้:",
        ],
        bullets: [
          "สิทธิในการเพิกถอนความยินยอม (Right to Withdraw Consent) ได้ทุกเมื่อ",
          "สิทธิในการขอเข้าถึง ขอรับสำเนา และขอแก้ไขข้อมูลส่วนบุคคลให้ถูกต้อง",
          "สิทธิในการขอให้ลบหรือทำลายข้อมูลส่วนบุคคล (Right to Erasure) เช่น ขอให้ลบรูปถ่ายพรีเช็คทันที",
          "สิทธิในการคัดค้านหรือขอให้ระงับการใช้ข้อมูลชั่วคราว รวมถึงสิทธิร้องเรียนต่อสำนักงานคณะกรรมการคุ้มครองข้อมูลส่วนบุคคล (สคส. / PDPC)",
        ],
      },
    ],
    contactBoxTitle:
      "หากต้องการใช้สิทธิเจ้าของข้อมูล หรือขอให้ลบข้อมูลพรีเช็ค กรุณาติดต่อ hi@colasola.com (ดำเนินการภายใน 7 วันทำการ)",
    backHomeLabel: "← กลับสู่หน้าตรวจสอบสิทธิ์โซลาร์ 0 บาท",
  },

  en: {
    metaTitle: "Privacy Policy (Thailand PDPA) | ColaSola (Colasola Co., Ltd.)",
    metaDescription:
      "Thailand Personal Data Protection Act B.E. 2562 (PDPA) Privacy Policy for Colasola's People's Solar 3kW–10kW eligibility pre-check and installation services.",
    badge: "Thailand Personal Data Protection Act B.E. 2562 (PDPA)",
    title: "Privacy Policy (PDPA Notice)",
    updatedAt: "Last Updated: December 2026",
    intro:
      "Colasola Co., Ltd. (“Colasola”, “we”, or “our”) strictly protects your personal data in full compliance with Thailand’s Personal Data Protection Act B.E. 2562 (PDPA). This Privacy Policy explains what data we collect, how your ID card photo is watermarked locally before upload, how long data is retained, and how you can exercise your statutory rights.",
    sections: [
      {
        heading: "1. Data Controller Information",
        paragraphs: [
          "Colasola Co., Ltd. (บริษัท โคล่าโซล่า จำกัด), Corporate Tax ID: 0505566006478",
          "Headquarters: Chiang Mai AI Center, 236/105 Moo 6, Mahidol Road, Nong Hoi, Mueang Chiang Mai District, Chiang Mai 50000, Thailand",
          "Data Protection Contact: hi@colasola.com | Telephone: +66 927-688255",
        ],
      },
      {
        heading: "2. Personal Data Collected & Local Anti-Theft Watermarking",
        paragraphs: [
          "When you use our 1-Minute Pre-Check form or LINE Official Account for Thailand's People's Solar Subsidy Program, we collect only the minimum information required by PEA / MEA eligibility rules:",
        ],
        bullets: [
          "Contact Details: 10-digit Thai mobile number, optional LINE ID, and non-PII randomized referral codes.",
          "Electricity Bill Photo (bill_image): Used to verify your CA account number, Meter Type 1 (Residential), and registered meter holder name.",
          "Thai National ID Card Front Photo (id_card_image): Used solely to confirm Thai nationality and match the electricity meter holder's name. Before any network transmission occurs, HTML5 Canvas inside your own browser burns a diagonal anti-theft watermark (“ใช้เพื่อการตรวจสอบสิทธิ์โซลาร์กับ Colasola เท่านั้น” + date) directly onto the image. Raw unwatermarked ID card photos never leave your device. Colasola does not process or utilize any incidental sensitive fields (such as religion or blood group) printed on Thai ID cards.",
          "Roof & Main Breaker Panel Photos (roof_image): Used by our engineers to confirm non-asbestos roof integrity and electrical safety readiness.",
        ],
      },
      {
        heading: "3. Purpose of Processing & Strict Non-Sale Commitment",
        paragraphs: [
          "Your personal data is processed strictly for the consented scope:",
        ],
        bullets: [
          "Verifying household eligibility and technical roof suitability for the People's Solar Program (3kW – 10kW).",
          "Communicating pre-check results, site survey scheduling, and grid-connection progress via phone or LINE.",
          "Preparing and submitting official PEA / MEA grid-connection and direct-subsidy applications (only after you authorize installation).",
          "We never sell, rent, or share your personal data with third parties for unrelated marketing.",
        ],
      },
      {
        heading: "4. Data Security & Retention Schedule",
        paragraphs: [
          "All pre-check uploads are transmitted over TLS/HTTPS encryption and stored in access-restricted Cloudflare R2 storage accessible only to authorized Colasola verification and engineering personnel.",
        ],
        bullets: [
          "Ineligible or Discontinued Pre-Checks: All uploaded ID card and utility bill photos are permanently deleted within 90 days of pre-check completion.",
          "Completed Installations (COD): Project and permitting records are retained for the 3-year O&M warranty term and applicable PEA/MEA and Thai tax statutory periods.",
        ],
      },
      {
        heading: "5. Your Rights Under Thailand PDPA",
        paragraphs: [
          "Under the Personal Data Protection Act B.E. 2562, you have the right to:",
        ],
        bullets: [
          "Withdraw your consent at any time without affecting prior lawful processing.",
          "Request access to, obtain a copy of, or rectify your personal data.",
          "Request immediate erasure/destruction of your uploaded pre-check photos and records.",
          "Object to or restrict processing, and lodge a complaint with Thailand's Personal Data Protection Committee (PDPC).",
        ],
      },
    ],
    contactBoxTitle:
      "To exercise your PDPA rights or request immediate deletion of pre-check photos, email hi@colasola.com (processed within 7 business days).",
    backHomeLabel: "← Back to 0-THB Solar Pre-Check",
  },

  zh: {
    metaTitle: "隐私政策 (泰国 PDPA 合规声明) | ColaSola (Colasola Co., Ltd.)",
    metaDescription:
      "符合泰国《个人数据保护法》(PDPA B.E. 2562) 的 Colasola 民间光伏补贴项目资格预审隐私保护政策与数据安全规范。",
    badge: "泰国《个人数据保护法》B.E. 2562 (Thailand PDPA)",
    title: "隐私政策与个人数据保护声明 (PDPA)",
    updatedAt: "最后更新：2026 年 12 月",
    intro:
      "Colasola Co., Ltd.（บริษัท โคล่าโซล่า จำกัด，以下简称“Colasola”或“我们”）严格遵守泰国《个人数据保护法》（PDPA, B.E. 2562）。本政策详细说明我们在《民间光伏补贴项目》资格预审与并网服务中如何收集、本地加水印保护、存储及销毁您的个人资料。",
    sections: [
      {
        heading: "1. 数据控制者主体信息 (Data Controller)",
        paragraphs: [
          "法定主体：Colasola Co., Ltd. (บริษัท โคล่าโซล่า จำกัด)｜泰国企业税号：0505566006478",
          "总部地址：Chiang Mai AI Center, 236/105 Moo 6, Mahidol Road, Nong Hoi, Mueang Chiang Mai 50000, Thailand",
          "数据保护联系邮箱：hi@colasola.com ｜ 联系电话：+66 927-688255",
        ],
      },
      {
        heading: "2. 收集的信息范围与本地防盗水印机制",
        paragraphs: [
          "当您通过官网网页表单或 LINE 官方号提交“1 分钟免费查资格”预审时，我们仅收集核验泰国电力局（PEA / MEA）补贴资格所必需的最少信息：",
        ],
        bullets: [
          "基础联系信息：泰国 10 位手机号码、选填 LINE ID，以及脱敏随机推荐编号（不会公开您的手机号）。",
          "近期电费账单照片 (bill_image)：用于核对用电户号（CA 编号）、Type 1 居民电表类别及电表登记户名。",
          "泰籍户主身份证正面照片 (id_card_image)：仅用于核验泰国国籍及与电费单户名的一致性。关键安全技术保障：在照片离开您手机浏览器之前，前端 HTML5 Canvas 引擎已在本地强制叠加上斜向防盗水印（“ใช้เพื่อการตรวจสอบสิทธิ์โซลาร์กับ Colasola เท่านั้น”及当天日期），无水印原图绝不上传、绝不留存。此外，我们不对证件表面可能包含的宗教等无关敏感字段做任何提取或处理。",
          "屋顶全景与配电箱照片 (roof_image)：供持牌工程师评估屋面结构安全性（排除老旧石棉瓦/危房）及接入条件。",
        ],
      },
      {
        heading: "3. 数据使用目的与严禁对外售卖承诺",
        paragraphs: [
          "您的资料仅在您明确勾选同意的范围内用于以下用途：",
        ],
        bullets: [
          "评估您家庭参与泰国《民间光伏补贴项目》（3kW–10kW）的政策资格与屋顶工程可行性；",
          "通过电话或 LINE 向您反馈预审结果、预约免费勘测及同步并网进度；",
          "在您确认委托安装后，协助向 PEA / MEA 提交并网审批及政府补贴直付结算申请；",
          "我们郑重承诺：绝不向任何无关第三方出售、出租或共享您的个人资料用于商业推销。",
        ],
      },
      {
        heading: "4. 存储安全与自动销毁周期",
        paragraphs: [
          "所有压缩及加水印后的预审文件均通过 TLS/HTTPS 加密传输，并存储于严格限制访问权限的 Cloudflare R2 私有存储桶中，仅限授权审核与工程人员调阅。",
        ],
        bullets: [
          "未符合资格或未继续推进安装的预审资料：我们将在反馈结果后 90 天内彻底删除并销毁相关身份证与账单照片；",
          "正式安装并完成并网 (COD) 的项目档案：按 3 年维保火灾险服务期及泰国电力局、税务局法定年限归档保存。",
        ],
      },
      {
        heading: "5. 您在泰国 PDPA 法规下的权利",
        paragraphs: [
          "作为数据主体，您依法享有以下完整权利：",
        ],
        bullets: [
          "随时撤回同意权（Withdraw Consent）；",
          "查阅、获取副本及更正个人信息的权利；",
          "删除与销毁权（Right to Erasure）：您可随时要求我们立即删除您上传的预审照片；",
          "限制或反对处理权，以及向泰国个人数据保护委员会（PDPC / สคส.）提出申诉的权利。",
        ],
      },
    ],
    contactBoxTitle:
      "如需行使上述 PDPA 权利或要求立即删除预审材料，请发送邮件至 hi@colasola.com（我们将在 7 个工作日内处理完毕）。",
    backHomeLabel: "← 返回 3kW 零首付光伏资格预审首页",
  },
};

export const TERMS_OF_SERVICE_COPY: Record<CampaignLang, LegalDocumentCopy> = {
  th: {
    metaTitle: "ข้อกำหนดและเงื่อนไขการใช้บริการ | ColaSola (บริษัท โคล่าโซล่า จำกัด)",
    metaDescription:
      "ข้อกำหนดและเงื่อนไขการประเมินสิทธิ์โครงการโซลาร์ภาคประชาชน แพ็กเกจ 3kW จ่ายส่วนต่าง 0 บาท และโปรแกรมแนะนำเพื่อนบ้าน 2,000 บาทของ ColaSola",
    badge: "ข้อกำหนดโครงการและบริการ (Terms of Service)",
    title: "ข้อกำหนดและเงื่อนไขการใช้บริการ",
    updatedAt: "อัปเดตล่าสุด: ธันวาคม 2569 (2026)",
    intro:
      "ข้อกำหนดและเงื่อนไขฉบับนี้ใช้บังคับกับการใช้งานเว็บไซต์ www.colasola.com ระบบตรวจเช็คสิทธิ์เบื้องต้น (Pre-Check) แพ็กเกจติดตั้งโซลาร์เซลล์ภายใต้โครงการโซลาร์ภาคประชาชน และโปรแกรมแนะนำเพื่อนบ้านของ บริษัท โคล่าโซล่า จำกัด",
    sections: [
      {
        heading: "1. ขอบเขตของการตรวจเช็คสิทธิ์เบื้องต้น (1-Minute Pre-Check)",
        paragraphs: [
          "การส่งข้อมูลพรีเช็คผ่านหน้าเว็บไซต์หรือ LINE OA เป็นการประเมินคุณสมบัติเบื้องต้นและตรวจสอบความพร้อมทางวิศวกรรมโดยไม่มีค่าใช้จ่าย ยังไม่ถือเป็นสัญญาซื้อขายหรือสัญญาจ้างติดตั้งจนกว่าจะผ่านการสำรวจหน้างานจริง ได้รับอนุมัติโควตาอย่างเป็นทางการจากระบบของ PEA / MEA และลงนามในเอกสารยืนยันการติดตั้งร่วมกัน",
        ],
      },
      {
        heading: "2. เงื่อนไขแพ็กเกจ 3kW ราคาโครงการและสิทธิ์เงินอุดหนุนภาครัฐ",
        paragraphs: [
          "แพ็กเกจระบบโซลาร์เซลล์ขนาด 3kW มูลค่าปกติ 89,000 บาท ปรับลดราคาพิเศษเฉพาะโครงการโซลาร์ภาคประชาชนเหลือ 75,000 บาท:",
        ],
        bullets: [
          "สำหรับผู้ที่ผ่านเกณฑ์โครงการโซลาร์ภาคประชาชนและได้รับอนุมัติสิทธิ์เงินอุดหนุนค่าติดตั้งสูงสุด 75,000 บาท (ภาครัฐเบิกจ่ายตรงให้ผู้ติดตั้ง) ผู้ใช้บริการจ่ายส่วนต่าง 0 บาท โดยไม่ต้องกู้เงินและไม่ต้องสำรองจ่ายเงินสด",
          "สิทธิ์ดังกล่าวเป็นการหักลบค่าอุปกรณ์และค่าติดตั้งตามหลักเกณฑ์ของภาครัฐเท่านั้น ไม่มีการจ่ายหรือคืนเป็นเงินสด/แคชแบ็กให้แก่ผู้สมัครไม่ว่ากรณีใดๆ",
          "โควตา (เช่น รอบแรก 10,000 สิทธิ์) และกำหนดเวลารับสมัครเป็นไปตามประกาศมติคณะรัฐมนตรีและระเบียบของ PEA / MEA",
        ],
      },
      {
        heading: "3. มาตรฐานวิศวกรรมและความพร้อมของหลังคา",
        paragraphs: [
          "เพื่อความปลอดภัยสูงสุดของผู้อยู่อาศัย บริษัทฯ ขอสงวนสิทธิ์ในการติดตั้งเฉพาะอาคารที่มีโครงสร้างหลังคาแข็งแรง ไม่ใช่กระเบื้องแร่ใยหินเก่าที่เสื่อมสภาพ ไม่เป็นอาคารชำรุด และผ่านการตรวจสอบรับรองโดยวิศวกรผู้ได้รับใบอนุญาต (กว.) ของบริษัทฯ หากหน้างานจริงจำเป็นต้องปรับปรุงโครงสร้างหลังคาหรือระบบสายเมนเดิมที่ไม่เป็นไปตามมาตรฐานการไฟฟ้า บริษัทฯ จะแจ้งรายละเอียดให้เจ้าของบ้านทราบล่วงหน้าก่อนเริ่มงานเสมอ",
        ],
      },
      {
        heading: "4. เงื่อนไขโปรแกรมแนะนำเพื่อนบ้าน (2,000 บาท/หลัง)",
        paragraphs: [
          "ผู้แนะนำที่ใช้รหัสแนะนำส่วนตัวชวนเพื่อนบ้านเข้าร่วมติดตั้งจะได้รับค่าตอบแทนการตลาด 2,000 บาทต่อหลัง ภายใต้เงื่อนไขดังนี้:",
        ],
        bullets: [
          "ผู้ถูกแนะนำต้องกรอกลิงก์รหัสแนะนำตั้งแต่ขั้นตอนส่งพรีเช็คครั้งแรก และไม่ซ้ำกับรายชื่อลูกค้าที่มีอยู่ในระบบของบริษัทฯ ก่อนแล้ว",
          "การจ่ายค่าแนะนำ 2,000 บาท/หลัง จะดำเนินการชำระหลังจากบ้านของผู้ถูกแนะนำติดตั้งเสร็จสมบูรณ์ ผ่านการตรวจรับ และดำเนินการขนานไฟ (Commercial Operation Date: COD) กับ PEA หรือ MEA เสร็จสิ้นแล้วเท่านั้น",
          "ไม่อนุญาตให้ใช้การสแปม โฆษณาข้อความเท็จ หรือแอบอ้างหน่วยงานราชการในการแชร์ลิงก์แนะนำ",
        ],
      },
      {
        heading: "5. การรับประกัน บริการหลังการขาย และกฎหมายที่ใช้บังคับ",
        paragraphs: [
          "แพ็กเกจ 3kW โครงการรวมบริการล้างแผงโซลาร์เซลล์ฟรีปีละ 1 ครั้ง เป็นเวลา 3 ปี และความคุ้มครองประกันอัคคีภัยตามเงื่อนไขกรมธรรม์เป็นเวลา 3 ปี นับจากวันส่งมอบงาน ข้อกำหนดฉบับนี้อยู่ภายใต้บังคับและการตีความตามกฎหมายแห่งราชอาณาจักรไทย",
        ],
      },
    ],
    contactBoxTitle:
      "สอบถามรายละเอียดข้อกำหนดโครงการเพิ่มเติมได้ที่ hi@colasola.com หรือโทร +66 927-688255",
    backHomeLabel: "← กลับสู่หน้าตรวจสอบสิทธิ์โซลาร์ 0 บาท",
  },

  en: {
    metaTitle: "Terms of Service | ColaSola (Colasola Co., Ltd.)",
    metaDescription:
      "Terms and conditions governing Colasola's 1-minute People's Solar eligibility pre-check, 3kW 0-THB out-of-pocket package, and 2,000 THB neighbor referral program.",
    badge: "Program & Website Terms of Service",
    title: "Terms of Service",
    updatedAt: "Last Updated: December 2026",
    intro:
      "These Terms of Service govern your use of www.colasola.com, the 1-Minute Online & LINE Pre-Check service, the 3kW People's Solar turnkey installation package, and the Neighbor Referral Program operated by Colasola Co., Ltd.",
    sections: [
      {
        heading: "1. Scope of the 1-Minute Eligibility Pre-Check",
        paragraphs: [
          "Submitting photos via our web form or LINE Official Account provides a free preliminary eligibility and engineering check. It does not constitute a binding installation contract until an engineering review is finalized, official PEA / MEA People's Solar subsidy quota is confirmed, and an installation authorization agreement is signed.",
        ],
      },
      {
        heading: "2. 3kW Program Pricing & Direct Government Subsidy Rules",
        paragraphs: [
          "Colasola's standard 89,000 THB 3kW turnkey residential package is offered at a special People's Solar Program price of 75,000 THB:",
        ],
        bullets: [
          "For eligible Thai residential homeowners approved under the 75,000 THB direct government-to-installer subsidy cap, the subsidy covers 100% of the 75,000 THB program price — resulting in 0 THB out-of-pocket without a bank loan or cash advance.",
          "The government subsidy applies strictly toward turnkey solar equipment and installation settlement. Under no circumstances is any cash rebate or cashback paid out to applicants.",
          "Program quotas (including the first 10,000-household allocation), buyback rates (2.20 THB/kWh FiT), and deadlines remain subject to official Thai Cabinet resolutions and PEA / MEA regulations.",
        ],
      },
      {
        heading: "3. Roof Structural Safety & Engineering Standards",
        paragraphs: [
          "To ensure homeowner safety, installations require a structurally sound, non-asbestos roof and a compliant main electrical panel verified by our licensed Thai Professional Engineer (กว.). If a home's existing roof or legacy wiring requires remedial repair to meet PEA / MEA safety codes prior to solar mounting, Colasola will notify the homeowner transparently before any commitment.",
        ],
      },
      {
        heading: "4. Neighbor Referral Program Terms (2,000 THB / Home)",
        paragraphs: [
          "Referrers who invite eligible neighbors using a valid referral code earn a 2,000 THB promotional reward per household subject to:",
        ],
        bullets: [
          "The referred neighbor must submit their initial pre-check via the referral link/code and must not be an existing active lead in Colasola's system.",
          "The 2,000 THB/home reward becomes payable strictly after the referred household completes physical installation, utility inspection, and official grid connection (Commercial Operation Date / COD) with PEA or MEA.",
          "Misleading claims (such as promising government cash handouts) or impersonating utility agencies when sharing referral links will void referral eligibility.",
        ],
      },
      {
        heading: "5. After-Sales Care & Governing Law",
        paragraphs: [
          "Approved 3kW program installations include complimentary annual panel cleaning (1x/year for 3 years) and 3-year fire insurance coverage per policy terms. These Terms of Service are governed by the laws of the Kingdom of Thailand.",
        ],
      },
    ],
    contactBoxTitle:
      "Questions regarding program terms? Contact Colasola Co., Ltd. at hi@colasola.com or +66 927-688255.",
    backHomeLabel: "← Back to 0-THB Solar Pre-Check",
  },

  zh: {
    metaTitle: "服务条款与活动规则 | ColaSola (Colasola Co., Ltd.)",
    metaDescription:
      "Colasola 泰国《民间光伏补贴项目》1分钟在线资格预审、3kW 零自付安装套餐及老带新 2,000 泰铢推广答谢规则说明。",
    badge: "项目服务条款与活动规范 (Terms of Service)",
    title: "服务条款与项目规则",
    updatedAt: "最后更新：2026 年 12 月",
    intro:
      "本服务条款适用于您访问 www.colasola.com 官网、使用双接口“1 分钟资格预审”服务、参与泰国《民间光伏补贴项目（3kW 零自付档位）》安装交付及老带新邻里推荐活动。",
    sections: [
      {
        heading: "1. “1 分钟免费预审”的服务性质",
        paragraphs: [
          "您通过网页上传或 LINE OA 发送 3 张照片属于免费的初步政策资格与屋顶工程条件预核验，不构成具有约束力的正式施工合同。最终免费安装资格以泰国地方电力局（PEA）或首都电力局（MEA）官方系统成功锁定补贴配额、通过工程师安全复核并签署正式安装确认书为准。",
        ],
      },
      {
        heading: "2. 3kW 零自付套餐与政府补贴合规准则",
        paragraphs: [
          "Colasola 3kW 户用并网全包套餐市场标准价为 89,000 泰铢，《民间光伏补贴项目》专属活动价为 75,000 泰铢：",
        ],
        bullets: [
          "对于符合条件并获批最高 75,000 泰铢政府安装补贴的家庭（政府将补贴款直接结算给合规安装商），补贴全额覆盖 75,000 泰铢套餐费用，业主实际自付差额 0 泰铢，无需办理银行贷款或预先垫付现金；",
          "政府补贴仅用于全套光伏设备与施工并网服务费用的直接抵扣结算，在任何情况下均不存在、也不提供针对个人的“现金返现”或“套现补贴”；",
          "补贴总配额（如首批 10,000 户名额）、余电上网电价（2.20 泰铢/度）及申报截止日期均以泰国内阁决议及 PEA / MEA 官方最新规定为准。",
        ],
      },
      {
        heading: "3. 屋顶结构安全与注册工程师 (กว.) 验收规范",
        paragraphs: [
          "为保障家庭居住与用电安全，安装屋面须为结构稳固的非老旧石棉瓦屋顶，且室内主配电箱须符合电力局并网安全标准，由泰国持牌注册工程师（กว.）核验签字。若现场原有屋面破损或老旧线路需先行整改方能符合电力局安全规范，我们将在进场前向业主透明告知。",
        ],
      },
      {
        heading: "4. 老带新推荐答谢金规则（2,000 泰铢/户）",
        paragraphs: [
          "使用专属随机推荐链接邀请邻居参与安装，每户可享 2,000 泰铢推广答谢金，具体发放条件如下：",
        ],
        bullets: [
          "被推荐邻居须在首次提交预审时通过您的带参链接进入（系统自动记录推荐码），且此前未在 Colasola 客户库中登记过；",
          "每户 2,000 泰铢推广答谢金严格锁定在被推荐家庭完成物理安装、通过电力局验收并正式完成并网通电（COD）后由 Colasola 核算发放；",
          "推广分享时须遵守合规文案规范，严禁虚假宣传“政府发钱/现金返现”或冒充电力局官方名义。",
        ],
      },
      {
        heading: "5. 售后维保承诺与适用法律",
        paragraphs: [
          "本项目 3kW 套餐包含交付后前 3 年每年免费上门清洗光伏板 1 次，以及赠送 3 年期光伏火灾保险（按保单条款生效）。本服务条款受泰王国法律管辖并按其解释。",
        ],
      },
    ],
    contactBoxTitle:
      "如对项目条款有任何疑问，欢迎联系 Colasola Co., Ltd.：hi@colasola.com 或致电 +66 927-688255。",
    backHomeLabel: "← 返回 3kW 零首付光伏资格预审首页",
  },
};
