export type CampaignLang = "th" | "en" | "zh";

export interface CampaignCopy {
  meta: {
    title: string;
    description: string;
  };
  hero: {
    policyTag: string;
    deadlineTag: string;
    h1: string;
    h2: string;
    ctaPrimary: string;
    ctaLine: string;
    noPaperNote: string;
    trustBadges: Array<{
      tag: string;
      text: string;
    }>;
  };
  valueBreakdown: {
    eyebrow: string;
    title: string;
    subtitle: string;
    rows: Array<{
      label: string;
      sub: string;
      amount: string;
      highlight?: "strike" | "subsidy" | "zero";
    }>;
    includedTitle: string;
    includedItems: string[];
    policyHighlights: Array<{
      title: string;
      desc: string;
    }>;
  };
  precheck: {
    sectionEyebrow: string;
    sectionTitle: string;
    sectionDesc: string;
    tabWeb: string;
    tabLine: string;
    refAppliedLabel: string;
    formTitle: string;
    formSubtitle: string;
    phoneLabel: string;
    phonePlaceholder: string;
    phoneError: string;
    lineIdLabel: string;
    lineIdOptional: string;
    lineIdPlaceholder: string;
    uploadsTitle: string;
    retakeBtn: string;
    zoomBtn: string;
    addSecondPhotoBtn: string;
    removePhotoBtn: string;
    processingImg: string;
    compressedBadge: string;
    watermarkedBadge: string;
    slots: {
      bill: {
        step: string;
        title: string;
        hint: string;
        cta: string;
      };
      idCard: {
        step: string;
        title: string;
        hint: string;
        securityTag: string;
        cta: string;
      };
      roof: {
        step: string;
        title: string;
        hint: string;
        cta: string;
      };
    };
    pdpaTextTh: string;
    pdpaSubNote?: string;
    missingPhotosError: string;
    submitError: string;
    submitBtn: string;
    submittingBtn: string;
    privacyFooter: string;
    lineCard: {
      badge: string;
      title: string;
      subtitle: string;
      qrCaption: string;
      qrPlaceholderTip: string;
      steps: Array<{
        num: string;
        title: string;
        desc: string;
      }>;
      addBtn: string;
      handleLabel: string;
    };
    receipt: {
      badge: string;
      title: string;
      subtitle: string;
      orderNoLabel: string;
      copyBtn: string;
      copiedBtn: string;
      watermarkVerified: string;
      nextStepTip: string;
      bindLineBtn: string;
      referralBoxTitle: string;
      referralBoxDesc: string;
      copyRefLinkBtn: string;
      closeBtn: string;
    };
  };
  eligibility: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      title: string;
      desc: string;
    }>;
  };
  stepsSection: {
    eyebrow: string;
    title: string;
    items: Array<{
      step: string;
      title: string;
      desc: string;
    }>;
  };
  referralSection: {
    badge: string;
    title: string;
    desc: string;
    inputPlaceholder: string;
    randomBtn: string;
    phonePrivacyWarning: string;
    generateLabel: string;
    copyLinkBtn: string;
    shareLineBtn: string;
    complianceNote: string;
  };
  faqsSection: {
    eyebrow: string;
    title: string;
    items: Array<{
      q: string;
      a: string;
    }>;
  };
  stickyBar: {
    label: string;
    sub: string;
    cta: string;
  };
}

export const SUBSIDY_CAMPAIGN_COPY: Record<CampaignLang, CampaignCopy> = {
  th: {
    meta: {
      title:
        "ติดโซลาร์เซลล์ 3kW ฟรี 0 บาท! โครงการโซลาร์ภาคประชาชน 2569–2570 | ColaSola เช็คสิทธิ์ใน 1 นาที",
      description:
        "เช็คสิทธิ์ติดโซลาร์เซลล์ 3kW จ่ายส่วนต่าง 0 บาท ไม่ต้องกู้ ไม่ต้องจ่ายเงินสด แพ็กเกจพิเศษ 75,000 บาท (ใช้สิทธิ์เงินอุดหนุนภาครัฐเต็มจำนวน) ฟรีล้างแผง 3 ปี + ประกันอัคคีภัย 3 ปี วิศวกร กว. ควบคุมงาน",
    },
    hero: {
      policyTag: "โครงการโซลาร์ภาคประชาชน ล่าสุด (ครม. ธ.ค. 2569)",
      deadlineTag: "ลงทะเบียนถึง 31 มี.ค. 2570 • รอบแรกจำกัด 10,000 สิทธิ์",
      h1: "ติดโซลาร์เซลล์ 3kW ฟรี 0 บาท! ไม่ต้องกู้ ไม่ต้องจ่ายเงินสด",
      h2: "มูลค่าแพ็กเกจเต็ม 89,000 บาท ลดพิเศษเหลือเพียง 75,000 บาท (ใช้สิทธิ์เงินอุดหนุนภาครัฐเต็มจำนวน) — จ่ายส่วนต่าง 0 บาท",
      ctaPrimary: "เช็คสิทธิ์ฟรีใน 1 นาที",
      ctaLine: "ส่งรูปเช็คสิทธิ์ทาง LINE OA",
      noPaperNote: "ไม่ต้องสมัครสมาชิก • ไม่เก็บเอกสารกระดาษ • รู้ผลเบื้องต้นไว",
      trustBadges: [
        {
          tag: "คุ้มค่า & สร้างรายได้",
          text: "ประหยัดค่าไฟ ~1,000 บาท/เดือน｜รอบแรกจำกัด 10,000 สิทธิ์",
        },
        {
          tag: "รับประกัน & มาตรฐาน กว.",
          text: "ฟรี! ล้างแผง 3 ปี + ประกันอัคคีภัย 3 ปี｜วิศวกร กว. ควบคุมงาน",
        },
        {
          tag: "ค่าแนะนำเพื่อนบ้าน",
          text: "แนะนำเพื่อนรับทันที 2,000 บาท/หลัง (จ่ายหลังขนานไฟเสร็จสิ้น)",
        },
      ],
    },
    valueBreakdown: {
      eyebrow: "ทำไมถึงจ่ายส่วนต่าง 0 บาท?",
      title: "โครงสร้างราคาโปร่งใส ใช้สิทธิ์อุดหนุนภาครัฐจ่ายตรงผู้ติดตั้ง",
      subtitle:
        "ตามมติ ครม. ล่าสุด ปรับลดขนาดขั้นต่ำเริ่มที่ 3kW และเพิ่มวงเงินสนับสนุนสูงสุด 75,000 บาท โดยรัฐโอนชำระค่าติดตั้งให้ผู้ติดตั้งที่ขึ้นทะเบียนโดยตรง เจ้าของบ้านจึงไม่ต้องสำรองเงินสดและไม่ต้องกู้ธนาคาร",
      rows: [
        {
          label: "มูลค่าแพ็กเกจมาตรฐาน ColaSola 3kW Turnkey",
          sub: "แผง Tier-1 + อินเวอร์เตอร์ Wi-Fi + โครงสร้าง + ตู้กันฟ้าผ่า + ขออนุญาต PEA/MEA",
          amount: "89,000 บาท",
          highlight: "strike",
        },
        {
          label: "ราคาพิเศษเฉพาะโครงการโซลาร์ภาคประชาชน",
          sub: "แพ็กเกจครบวงจรพร้อมวิศวกร กว. เซ็นรับรองและดูแลหลังการขาย 3 ปี",
          amount: "75,000 บาท",
        },
        {
          label: "หักสิทธิ์เงินอุดหนุนภาครัฐเต็มจำนวน (จ่ายตรงผู้ติดตั้ง)",
          sub: "สำหรับระบบ 3kW ที่ราคาไม่เกินเพดานสนับสนุน 75,000 บาท",
          amount: "- 75,000 บาท",
          highlight: "subsidy",
        },
        {
          label: "ยอดเงินสดที่คุณต้องจ่ายส่วนต่างเอง",
          sub: "ไม่ต้องกู้ธนาคาร • ไม่ต้องสำรองจ่ายล่วงหน้า",
          amount: "0 บาท",
          highlight: "zero",
        },
      ],
      includedTitle: "สิ่งที่รวมอยู่ในแพ็กเกจ 3kW ครบชุด (ไม่มีค่าใช้จ่ายแอบแฝง)",
      includedItems: [
        "แผงโซลาร์เซลล์ Monocrystalline Tier-1 ประสิทธิภาพสูง + อินเวอร์เตอร์ดูผลผ่านแอปมือถือ",
        "ฟรี! เปลี่ยนมิเตอร์ดิจิทัล Smart Meter และขายไฟส่วนเกินคืนการไฟฟ้า 2.20 บาท/หน่วย (สัญญา 10 ปี)",
        "ดำเนินการยื่นเอกสารขอขนานไฟ PEA / MEA ครบทุกขั้นตอนโดยทีมผู้เชี่ยวชาญ",
        "วิศวกรผู้ได้รับใบอนุญาต (กว.) ตรวจสอบโครงสร้างและเซ็นรับรองความปลอดภัย",
        "ฟรี! บริการล้างแผงโซลาร์เซลล์ปีละ 1 ครั้ง นาน 3 ปี + ประกันอัคคีภัยคุ้มครอง 3 ปี",
      ],
      policyHighlights: [
        {
          title: "ผลิตไฟเฉลี่ย ~360 หน่วย/เดือน",
          desc: "ช่วยลดค่าไฟแอร์/เครื่องใช้ไฟฟ้าตอนกลางวัน และขายไฟส่วนเกินคืนในอัตรา 2.20 บาท/หน่วย รวมผลประหยัดและรายได้ประมาณ ~1,000 บาท/เดือน",
        },
        {
          title: "รองรับทั้งพื้นที่ PEA และ MEA",
          desc: "สมัครได้ทั้งการไฟฟ้าส่วนภูมิภาค (PEA ทั่วประเทศ โดยเฉพาะเชียงใหม่ เชียงราย ภาคเหนือ และชลบุรี/พัทยา) และการไฟฟ้านครหลวง (MEA)",
        },
        {
          title: "ต้องการอัปเกรดเป็น 5kW – 10kW?",
          desc: "บ้านที่ใช้ไฟกลางวันสูงสามารถอัปเกรดเป็น 5kW–10kW ได้ ยังคงได้สิทธิ์รัฐช่วย 75,000 บาท (จ่ายเฉพาะส่วนต่าง หรือเลือกสินเชื่อดอกเบี้ยต่ำ 2.5% + ลดหย่อนภาษีได้)",
        },
      ],
    },
    precheck: {
      sectionEyebrow: "ระบบตรวจเช็คสิทธิ์ด่วน 2 ช่องทาง",
      sectionTitle: "เช็คสิทธิ์ฟรีใน 1 นาที (ไม่ต้องล็อกอิน ไม่ใช้เอกสารกระดาษ)",
      sectionDesc:
        "เลือกอัปโหลดรูปผ่านหน้าเว็บพร้อมระบบลายน้ำนิรภัยอัตโนมัติ หรือสแกนส่งรูปให้เจ้าหน้าที่ผ่าน LINE Official Account",
      tabWeb: "① อัปโหลดบนเว็บ (เร็วที่สุด)",
      tabLine: "② สแกนส่งทาง LINE OA",
      refAppliedLabel: "รหัสผู้แนะนำที่เชื่อมโยงแล้ว:",
      formTitle: "ส่งรูปประเมินสิทธิ์ออนไลน์ (Web Direct Pre-Check)",
      formSubtitle: "กรอกเบอร์โทรและถ่ายรูป 3 รายการ ระบบบีบอัดรูปอัตโนมัติ ส่งไวแม้เน็ตมือถือช้า",
      phoneLabel: "เบอร์โทรศัพท์มือถือผู้ติดต่อ",
      phonePlaceholder: "เช่น 081-234-5678 (10 หลัก)",
      phoneError: "กรุณากรอกเบอร์โทรศัพท์มือถือไทย 10 หลักให้ถูกต้อง (เช่น 0812345678)",
      lineIdLabel: "LINE ID (สำหรับแจ้งผล)",
      lineIdOptional: "ไม่บังคับ",
      lineIdPlaceholder: "กรอก LINE ID ของคุณ (ถ้ามี)",
      uploadsTitle: "ถ่ายหรือเลือกรูปภาพ 3 รายการ",
      retakeBtn: "ถ่ายใหม่ / เปลี่ยนรูป",
      zoomBtn: "ดูรูปขยาย",
      addSecondPhotoBtn: "+ เพิ่มรูปตู้ไฟ/หลังคารูปที่ 2",
      removePhotoBtn: "ลบ",
      processingImg: "กำลังบีบอัดและประมวลผลในเครื่อง...",
      compressedBadge: "ย่อขนาดอัตโนมัติ",
      watermarkedBadge: "ประทับลายน้ำกันปลอมแปลงแล้ว",
      slots: {
        bill: {
          step: "① บิลค่าไฟล่าสุด",
          title: "รูปบิลค่าไฟฟ้าเดือนล่าสุด",
          hint: "กรุณาถ่ายให้เห็น หมายเลขผู้ใช้ไฟ (CA) และ ประเภทผู้ใช้ไฟฟ้า ประเภทที่ 1 (บ้านอยู่อาศัย) อย่างชัดเจน",
          cta: "แตะเพื่อถ่ายรูป / เลือกรูปบิลค่าไฟ",
        },
        idCard: {
          step: "② บัตรประชาชนด้านหน้า",
          title: "รูปบัตรประชาชนด้านหน้าเจ้าของมิเตอร์",
          hint: "ชื่อบนบัตรต้องตรงกับชื่อในบิลค่าไฟ ระบบจะประทับลายน้ำป้องกันการนำไปใช้ต่อในเบราว์เซอร์ของคุณทันทีก่อนอัปโหลด",
          securityTag: "ระบบใส่ลายน้ำอัตโนมัติในเครื่อง ไม่อัปโหลดรูปเปล่า",
          cta: "แตะเพื่อถ่ายรูปบัตร (ใส่ลายน้ำอัตโนมัติ)",
        },
        roof: {
          step: "③ หลังคาบ้านและตู้ไฟ (1–2 รูป)",
          title: "รูปมุมกว้างหลังคาบ้าน & ตู้เมนไฟภายในบ้าน",
          hint: "อัปโหลดได้ 1–2 รูป: ภาพรวมหลังคา (ยืนยันว่าไม่ใช่กระเบื้องแร่ใยหินเก่า/โครงสร้างชำรุด) และภาพเปิดฝาตู้ไฟเมน (Consumer Unit)",
          cta: "แตะเพื่อถ่ายรูปหลังคา & ตู้ไฟ (1–2 รูป)",
        },
      },
      pdpaTextTh:
        "ข้าพเจ้ายินยอมให้ Colasola ใช้ข้อมูลเพื่อตรวจสอบสิทธิ์โครงการโซลาร์ภาคประชาชนเท่านั้น (PDPA)",
      missingPhotosError: "กรุณาอัปโหลดรูปให้ครบทั้ง 3 หมวดก่อนกดส่งตรวจสอบสิทธิ์",
      submitError: "ส่งข้อมูลไม่สำเร็จ ข้อมูลของคุณยังไม่ถึงทีมงาน กรุณาตรวจสอบอินเทอร์เน็ตแล้วกดส่งอีกครั้ง หรือส่งรูปทาง LINE OA แทน",
      submitBtn: "ส่งตรวจสอบสิทธิ์ 0 บาททันที",
      submittingBtn: "กำลังเข้ารหัสและส่งข้อมูลตรวจสอบ...",
      privacyFooter:
        "ข้อมูลของคุณถูกปกป้องตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA) รูปบัตรประชาชนประทับลายน้ำในเครื่อง 100%",
      lineCard: {
        badge: "ทางเลือกยอดนิยม • ไม่ต้องกรอกฟอร์ม",
        title: "สแกน LINE OA ส่งรูปเช็คสิทธิ์ทันที",
        subtitle: "เหมาะสำหรับผู้ที่สะดวกคุยผ่านแชท LINE หรือทีมงานแนะนำเพื่อนบ้านหน้างาน",
        qrCaption: "สแกน QR Code เพื่อเพิ่มเพื่อน LINE Official ของ ColaSola",
        qrPlaceholderTip: "แตะปุ่มด้านล่างหรือสแกนเพื่อเปิดแอป LINE ทันที",
        steps: [
          {
            num: "1",
            title: "สแกน QR หรือกดเพิ่มเพื่อน LINE",
            desc: "แอดบัญชีทางการของ ColaSola บนมือถือของคุณ",
          },
          {
            num: "2",
            title: "ส่งรูป 3 ภาพในห้องแชทได้เลย",
            desc: "ส่งรูป ① บิลค่าไฟ ② บัตรประชาชน ③ หลังคาและตู้ไฟ",
          },
          {
            num: "3",
            title: "รอรับผลตรวจสิทธิ์เบื้องต้นใน 1 นาที",
            desc: "ระบบและทีมวิศวกรตรวจสอบโควตาพร้อมจองคิวสำรวจฟรี",
          },
        ],
        addBtn: "เพิ่มเพื่อน LINE เช็คสิทธิ์ทันที",
        handleLabel: "LINE Official:",
      },
      receipt: {
        badge: "รับข้อมูลตรวจสิทธิ์สำเร็จ",
        title: "สร้างใบคำขอเช็คสิทธิ์เรียบร้อยแล้ว!",
        subtitle:
          "ทีมงาน ColaSola ได้รับข้อมูลและรูปถ่ายประทับลายน้ำของคุณแล้ว กรุณาผูกบัญชี LINE เพื่อรับแจ้งผลอนุมัติและคิวติดตั้ง",
        orderNoLabel: "หมายเลขใบคำขอพรีเช็ค (Pre-Check ID)",
        copyBtn: "คัดลอกรหัส",
        copiedBtn: "คัดลอกแล้ว ✓",
        watermarkVerified: "ยืนยันความปลอดภัย: บัตรประชาชนประทับลายน้ำ PDPA เรียบร้อย",
        nextStepTip: "สำคัญ: กดปุ่มด้านล่างเพื่อเปิด LINE แล้วส่งรหัสใบคำขอนี้ในแชทเพื่อรับผลอนุมัติไวที่สุด",
        bindLineBtn: "ผูกบัญชี LINE เพื่อรับผลอนุมัติและแจ้งเตือนความคืบหน้า",
        referralBoxTitle: "แนะนำเพื่อนบ้าน รับ 2,000 บาท/หลัง!",
        referralBoxDesc:
          "คัดลอกลิงก์แนะนำส่วนตัวของคุณส่งต่อให้เพื่อนบ้าน รับ 2,000 บาท/หลัง ทันทีหลังบ้านเพื่อนขนานไฟ (COD) สำเร็จ",
        copyRefLinkBtn: "คัดลอกลิงก์แนะนำเพื่อนรับ 2,000฿",
        closeBtn: "กลับสู่หน้าหลัก",
      },
    },
    eligibility: {
      eyebrow: "เกณฑ์คุณสมบัติ 4 ข้อ",
      title: "บ้านแบบไหนมีสิทธิ์ติดโซลาร์ 3kW ฟรี 0 บาท?",
      subtitle: "เช็คเบื้องต้นด้วยตัวเองง่ายๆ เพียงเข้าเกณฑ์ 4 ข้อตามเงื่อนไขการไฟฟ้า (PEA / MEA)",
      items: [
        {
          title: "1. บุคคลธรรมดา สัญชาติไทย",
          desc: "ผู้ยื่นใช้สิทธิ์ต้องถือบัตรประจำตัวประชาชนไทย (1 บัตรประชาชน / 1 สิทธิ์มิเตอร์บ้านอยู่อาศัย)",
        },
        {
          title: "2. มิเตอร์ไฟฟ้าประเภทที่ 1 (บ้านอยู่อาศัย)",
          desc: "ดูบนบิลค่าไฟช่องประเภทผู้ใช้ไฟฟ้าเป็นเลข 1 (1.1 หรือ 1.2) ไม่รวมมิเตอร์ชั่วคราวและคอนโดมิเนียม",
        },
        {
          title: "3. ชื่อบนบัตรตรงกับชื่อเจ้าของบิลค่าไฟ",
          desc: "หากบิลค่าไฟเป็นชื่อคนในครอบครัว สามารถใช้บัตรของท่านนั้นยื่นได้ หรือโอนเปลี่ยนชื่อผู้ใช้ไฟที่ PEA/MEA",
        },
        {
          title: "4. หลังคาแข็งแรง ไม่ผุพัง ไม่ใช่แร่ใยหินเก่า",
          desc: "รองรับหลังคาเมทัลชีท ซีแพคโมเนีย กระเบื้องลอนคู่รุ่นใหม่/คอนกรีต ที่มีพื้นที่รับแดดประมาณ 15–18 ตร.ม.",
        },
      ],
    },
    stepsSection: {
      eyebrow: "ขั้นตอนรับบริการแบบ Turnkey",
      title: "4 ขั้นตอนง่ายๆ จากเช็คสิทธิ์ถึงวันเปิดไฟใช้งาน",
      items: [
        {
          step: "STEP 01",
          title: "ส่งรูปเช็คสิทธิ์ออนไลน์ใน 1 นาที",
          desc: "อัปโหลด 3 รูปบนเว็บนี้หรือส่งทาง LINE OA โดยไม่ต้องเดินทางและไม่ใช้เอกสารกระดาษ",
        },
        {
          step: "STEP 02",
          title: "วิศวกรประเมินหลังคา & ล็อกโควตารัฐ",
          desc: "ทีมงานตรวจสอบขนาดสายไฟ โครงสร้างหลังคา และช่วยลงทะเบียนล็อกโควตา peoplesolar กับการไฟฟ้า",
        },
        {
          step: "STEP 03",
          title: "ติดตั้งมาตรฐานใน 1 วัน พร้อมวิศวกร กว.",
          desc: "ทีมช่างมาตรฐานญี่ปุ่นเข้าติดตั้งเรียบร้อย ไม่รั่วซึม พร้อมวิศวกร กว. ตรวจสอบและเซ็นรับรอง",
        },
        {
          step: "STEP 04",
          title: "เปลี่ยน Smart Meter ฟรี & ขนานไฟ (COD)",
          desc: "การไฟฟ้าเข้าเปลี่ยนมิเตอร์ดิจิทัลและเปิดระบบขนานไฟ เริ่มลดค่าไฟทันที + รับสิทธิ์แนะนำเพื่อน 2,000฿/หลัง",
        },
      ],
    },
    referralSection: {
      badge: "โปรแกรมแนะนำเพื่อนบ้าน (Neighbor Referral)",
      title: "ชวนเพื่อนบ้านติดโซลาร์ 0 บาท รับค่าแนะนำ 2,000 บาท/หลัง!",
      desc: "ระบบสร้างรหัสแนะนำแบบสุ่มเพื่อปกป้องเบอร์โทรของคุณ ส่งลิงก์ต่อให้เพื่อนบ้านหรือกลุ่มไลน์หมู่บ้าน (แจ้งรหัสนี้ทาง LINE OA ของเราเพื่อผูกบัญชีรับเงิน) รับทันที 2,000 บาท/หลัง หลังบ้านเพื่อนขนานไฟ (COD) สำเร็จ!",
      inputPlaceholder: "รหัสแนะนำแบบสุ่ม หรือตั้งชื่อรหัสเอง (ห้ามใช้เบอร์โทรเพื่อความปลอดภัย)",
      randomBtn: "สุ่มรหัสใหม่",
      phonePrivacyWarning: "เพื่อปกป้องข้อมูลส่วนบุคคล กรุณาใช้รหัสสุ่มหรือชื่อเล่นแทนเบอร์โทรศัพท์มือถือ",
      generateLabel: "ลิงก์แนะนำส่วนตัวของคุณ (ไม่เปิดเผยเบอร์โทร):",
      copyLinkBtn: "คัดลอกลิงก์แนะนำ",
      shareLineBtn: "แชร์เข้า LINE ทันที",
      complianceNote:
        "* เงื่อนไข: ค่าตอบแทนการตลาด 2,000 บาท/หลัง ชำระโดยบริษัท Colasola หลังจากบ้านที่ได้รับการแนะนำผ่านการตรวจรับและขนานไฟ (COD) กับ PEA/MEA เสร็จสมบูรณ์แล้วเท่านั้น",
    },
    faqsSection: {
      eyebrow: "คำถามที่พบบ่อย (FAQ)",
      title: "ข้อสงสัยเกี่ยวกับโครงการโซลาร์ 3kW จ่ายส่วนต่าง 0 บาท",
      items: [
        {
          q: "ไม่ต้องกู้ธนาคาร และไม่ต้องสำรองจ่ายเงินสดก่อนจริงหรือไม่?",
          a: "จริงครับ สำหรับแพ็กเกจ 3kW ราคาพิเศษโครงการ 75,000 บาท ซึ่งอยู่ในเพดานเงินอุดหนุนภาครัฐสูงสุด 75,000 บาท ตามหลักเกณฑ์ระบบ 3kW (ไม่เกินวงเงินอุดหนุน) รัฐจะเบิกจ่ายตรงให้ผู้ติดตั้งที่ผ่านเกณฑ์ คุณจึงจ่ายส่วนต่าง 0 บาท ไม่ต้องทำสัญญากู้เงินและไม่ต้องควักเงินสดสำรองจ่าย (หมายเหตุ: ไม่มีและไม่ใช่การคืนเงินสด/แคชแบ็กให้ผู้สมัคร)",
        },
        {
          q: "รูปบัตรประชาชนที่อัปโหลดบนเว็บปลอดภัยไหม?",
          a: "ปลอดภัยสูงสุดครับ ทันทีที่คุณเลือกรูปบัตรประชาชน ระบบ HTML5 Canvas ในมือถือของคุณจะประทับลายน้ำขวางอัตโนมัติว่า “ใช้เพื่อการตรวจสอบสิทธิ์โซลาร์กับ Colasola เท่านั้น” พร้อมวันที่กำกับ ก่อนที่จะส่งข้อมูลออกจากเครื่อง รูปต้นฉบับที่ไม่มีลายน้ำจะไม่ถูกอัปโหลดเด็ดขาด และข้อมูลอยู่ภายใต้ความคุ้มครองตามกฎหมาย PDPA",
        },
        {
          q: "ถ้าบ้านใช้แอร์หลายตัว อยากติดขนาดใหญ่ขึ้นเป็น 5kW หรือ 10kW ได้ไหม?",
          a: "ได้ครับ โครงการโซลาร์ภาคประชาชนรองรับขนาด 3kW – 10kW หากคุณเลือกขนาด 5kW–10kW คุณยังคงได้รับสิทธิ์เงินอุดหนุนภาครัฐสูงสุด 75,000 บาท โดยชำระเฉพาะส่วนต่าง หรือเลือกใช้สินเชื่อดอกเบี้ยต่ำ ~2.5% จากธนาคารรัฐที่ร่วมโครงการ อีกทั้งค่าใช้จ่ายส่วนที่จ่ายเองยังนำไปใช้สิทธิ์ลดหย่อนภาษีเงินได้บุคคลธรรมดาได้ตามเกณฑ์กรมสรรพากร",
        },
        {
          q: "ถ้าชื่อในบิลค่าไฟเป็นชื่อคุณพ่อ/คุณแม่ หรือเจ้าของบ้านเดิม ต้องทำอย่างไร?",
          a: "หากบุคคลที่มีชื่อบนบิลค่าไฟยังมีชีวิตอยู่และมีสัญชาติไทย สามารถใช้บัตรประชาชนของท่านนั้นยื่นรับสิทธิ์ได้ทันทีครับ แต่หากเป็นชื่อเจ้าของเดิม แนะนำให้ทำเรื่องโอนเปลี่ยนชื่อผู้ใช้ไฟฟ้าที่สำนักงาน PEA/MEA ให้ตรงกับบัตรประชาชนของคุณก่อนยื่นล็อกโควตา ทีมงาน ColaSola ยินดีให้คำแนะนำขั้นตอนเอกสารฟรี",
        },
        {
          q: "วันฝนตกหรือตอนกลางคืน ไฟในบ้านจะดับไหม?",
          a: "ไม่ดับครับ ระบบเป็นแบบ On-Grid เชื่อมต่อโครงข่ายการไฟฟ้าอัตโนมัติ ตอนกลางวันแดดออกบ้านจะดึงไฟฟรีจากโซลาร์เซลล์มาใช้ก่อน หากแดดอ่อนหรือตอนกลางคืนระบบจะดึงไฟจากการไฟฟ้ามาเสริมอย่างแนบเนียนโดยไม่กระพริบ และไฟที่ผลิตเกินใช้ตอนกลางวันจะขายคืนการไฟฟ้าอัตโนมัติ 2.20 บาท/หน่วย",
        },
      ],
    },
    stickyBar: {
      label: "โซลาร์ 3kW จ่ายส่วนต่าง 0 บาท",
      sub: "รอบแรกจำกัด 10,000 สิทธิ์ • เช็คฟรีไม่มีค่าใช้จ่าย",
      cta: "เช็คสิทธิ์ฟรีใน 1 นาที",
    },
  },

  en: {
    meta: {
      title:
        "3kW Solar Rooftop — 0 THB Out-of-Pocket! Thailand People's Solar Subsidy | ColaSola",
      description:
        "3kW Solar Rooftop — 0 THB Out-of-Pocket! No Loan, No Cash Needed. Full package value 89,000 THB, special program price 75,000 THB (100% covered by government subsidy). 1-minute online & LINE OA eligibility check.",
    },
    hero: {
      policyTag: "Thailand People's Solar Subsidy Program (Dec 2026 Cabinet Approval)",
      deadlineTag: "Registration open till 31 Mar 2027 • First Batch Limited to 10,000 Homes",
      h1: "3kW Solar Rooftop — 0 THB Out-of-Pocket! No Loan, No Cash Needed",
      h2: "Full package value 89,000 THB, special program price 75,000 THB (100% covered by government subsidy) — 0 THB out-of-pocket.",
      ctaPrimary: "Check Eligibility Free in 1 Min",
      ctaLine: "Pre-Check via LINE OA",
      noPaperNote: "No account signup • Zero paper documents • Instant PDPA watermark protection",
      trustBadges: [
        {
          tag: "Monthly Savings & Income",
          text: "Save & earn ~1,000 THB/month｜First batch limited to 10,000 households",
        },
        {
          tag: "3-Yr Care & Licensed Engineer",
          text: "FREE! 3-Year Panel Cleaning (1x/yr) + 3-Year Fire Insurance｜Certified Thai Engineer (กว.) Sign-off",
        },
        {
          tag: "Neighbor Referral Bonus",
          text: "Refer a neighbor & receive 2,000 THB/home (paid after grid connection / COD is completed)",
        },
      ],
    },
    valueBreakdown: {
      eyebrow: "Why Is Your Out-of-Pocket Cost 0 THB?",
      title: "Transparent Program Pricing — Direct Government-to-Installer Subsidy",
      subtitle:
        "Under Thailand's December 2026 People's Solar Cabinet resolution, minimum system capacity starts at 3kW with up to 75,000 THB direct installation subsidy paid straight to certified installers — zero loan and zero cash advance for eligible Thai homeowners.",
      rows: [
        {
          label: "ColaSola 3kW Turnkey Standard Market Value",
          sub: "Tier-1 Panels + Wi-Fi Inverter + Mounting + Surge Protection + PEA/MEA Permitting",
          amount: "89,000 THB",
          highlight: "strike",
        },
        {
          label: "Special People's Solar Program Price",
          sub: "Complete turnkey installation + กว. engineer certification + 3-year O&M care",
          amount: "75,000 THB",
        },
        {
          label: "100% Covered by Government Direct Subsidy",
          sub: "Direct subsidy settlement for 3kW packages within the 75,000 THB cap",
          amount: "- 75,000 THB",
          highlight: "subsidy",
        },
        {
          label: "Your Net Out-of-Pocket Payment",
          sub: "No bank loan • No upfront cash advance",
          amount: "0 THB",
          highlight: "zero",
        },
      ],
      includedTitle: "Everything Included in Your 3kW Turnkey Package (Zero Hidden Fees)",
      includedItems: [
        "High-efficiency Tier-1 Monocrystalline panels + Smart Wi-Fi Inverter with mobile app monitoring",
        "FREE! Bi-directional Smart Meter upgrade & 2.20 THB/kWh surplus grid buyback (10-year FiT contract)",
        "Full end-to-end PEA / MEA grid-connection paperwork and permitting handled by ColaSola",
        "Licensed Thai Professional Engineer (กว.) structural review & safety sign-off",
        "FREE! Annual solar panel cleaning for 3 years (1x/year) + 3-year fire insurance coverage",
      ],
      policyHighlights: [
        {
          title: "~360 kWh Monthly Generation",
          desc: "Offsets daytime AC & appliance loads while exporting surplus power at 2.20 THB/kWh — yielding ~1,000 THB/month in combined savings and grid income.",
        },
        {
          title: "Available for Both PEA & MEA Homes",
          desc: "Covers Provincial Electricity Authority (Chiang Mai, Chiang Rai, Northern Thailand, Pattaya/Chon Buri & nationwide) and Metropolitan Electricity Authority (Bangkok metro).",
        },
        {
          title: "Want to Upgrade to 5kW – 10kW?",
          desc: "High daytime usage villas can upgrade to 5kW–10kW while still applying the full 75,000 THB government subsidy toward the system cost (plus 2.5% green bank loan & tax deduction options).",
        },
      ],
    },
    precheck: {
      sectionEyebrow: "Dual-Track 1-Minute Pre-Check",
      sectionTitle: "Check Your 0-THB Solar Eligibility in 1 Minute",
      sectionDesc:
        "Upload 3 quick photos directly on the web (with automatic local ID watermarking) or scan our LINE Official Account QR code to send via chat.",
      tabWeb: "① Direct Web Upload",
      tabLine: "② Scan LINE OA",
      refAppliedLabel: "Referral Code Linked:",
      formTitle: "Online Eligibility Pre-Check (Web Direct)",
      formSubtitle: "No registration required. Photos are auto-compressed for fast upload even on slow mobile data.",
      phoneLabel: "Contact Mobile Number (Thailand 10-Digit)",
      phonePlaceholder: "e.g. 081-234-5678",
      phoneError: "Please enter a valid 10-digit Thai phone number (e.g. 0812345678).",
      lineIdLabel: "LINE ID (for result notification)",
      lineIdOptional: "Optional",
      lineIdPlaceholder: "Enter your LINE ID (optional)",
      uploadsTitle: "Snap or Upload 3 Quick Photos",
      retakeBtn: "Retake / Replace",
      zoomBtn: "Inspect",
      addSecondPhotoBtn: "+ Add 2nd Photo (Breaker Box / Roof)",
      removePhotoBtn: "Remove",
      processingImg: "Compressing & processing locally...",
      compressedBadge: "Auto-Compressed",
      watermarkedBadge: "Anti-Theft Watermark Applied",
      slots: {
        bill: {
          step: "① Recent Electricity Bill",
          title: "Latest PEA / MEA Electricity Bill",
          hint: "Please clearly capture the CA Number (หมายเลขผู้ใช้ไฟ) and Type 1 Residential Meter (ประเภทที่ 1 บ้านอยู่อาศัย).",
          cta: "Tap to Snap / Select Electricity Bill",
        },
        idCard: {
          step: "② Homeowner Thai ID Card Front",
          title: "Meter Owner's Thai National ID Card (Front)",
          hint: "Name must match the electricity bill. Your browser automatically stamps a diagonal anti-theft watermark locally before upload.",
          securityTag: "100% Local Canvas Watermark • Raw Image Never Uploaded",
          cta: "Tap to Snap ID Card (Auto-Watermarked)",
        },
        roof: {
          step: "③ Roof & Distribution Box (1–2 photos)",
          title: "Full Roof View & Main Breaker Box Interior",
          hint: "Select 1–2 photos: Roof overview (confirming non-asbestos tiles & sound structure) and inside your electrical distribution panel.",
          cta: "Tap to Snap Roof & Breaker Box (1–2 Photos)",
        },
      },
      pdpaTextTh:
        "ข้าพเจ้ายินยอมให้ Colasola ใช้ข้อมูลเพื่อตรวจสอบสิทธิ์โครงการโซลาร์ภาคประชาชนเท่านั้น (PDPA)",
      pdpaSubNote:
        "I consent to Colasola using this information solely to verify eligibility for the People's Solar Subsidy Program (Thailand PDPA).",
      missingPhotosError: "Please upload all 3 photo categories before submitting.",
      submitError: "Your photos were not sent, so our team has not received them yet. Check your connection and tap submit again, or send the photos via LINE OA instead.",
      submitBtn: "Submit 0-THB Eligibility Pre-Check",
      submittingBtn: "Encrypting & Uploading Pre-Check...",
      privacyFooter:
        "Protected under Thailand PDPA. ID card watermark is burned locally via HTML5 Canvas prior to network transmission.",
      lineCard: {
        badge: "Zero-Form Alternative • Field Friendly",
        title: "Pre-Check via LINE Official Account",
        subtitle: "Prefer chatting on LINE? Add our official account and drop the 3 photos directly in chat.",
        qrCaption: "Scan QR code to add ColaSola LINE Official Account",
        qrPlaceholderTip: "Scan on desktop or tap the green button below on mobile",
        steps: [
          {
            num: "1",
            title: "Scan QR Code or Tap Add Friend",
            desc: "Connect with ColaSola Official Account in LINE.",
          },
          {
            num: "2",
            title: "Send the 3 Photos Directly in Chat",
            desc: "Send ① Electricity Bill ② Thai ID Card ③ Roof & Breaker Box.",
          },
          {
            num: "3",
            title: "Receive Pre-Check Result Within 1 Minute",
            desc: "Get instant eligibility feedback and lock your 10,000-home quota.",
          },
        ],
        addBtn: "Add LINE Friend & Send Photos",
        handleLabel: "LINE Official:",
      },
      receipt: {
        badge: "Pre-Check Submitted",
        title: "Your Pre-Check Application Is Registered!",
        subtitle:
          "We have received your pre-check photos (with watermarked ID protection). Connect on LINE below to receive your approval status and grid-connection updates.",
        orderNoLabel: "Your Pre-Check Reference ID",
        copyBtn: "Copy ID",
        copiedBtn: "Copied ✓",
        watermarkVerified: "Security Verified: Local PDPA anti-theft watermark applied",
        nextStepTip:
          "Recommended: Tap below to bind your LINE account and send your Reference ID in chat for real-time progress alerts.",
        bindLineBtn: "Connect LINE to Receive Approval Result & Grid Progress",
        referralBoxTitle: "Refer a Neighbor & Earn 2,000 THB / Home!",
        referralBoxDesc:
          "Share your referral link with neighbors. Receive 2,000 THB per household once their system completes PEA/MEA grid connection (COD).",
        copyRefLinkBtn: "Copy My 2,000 THB Referral Link",
        closeBtn: "Back to Page",
      },
    },
    eligibility: {
      eyebrow: "4-Point Quick Checklist",
      title: "Who Qualifies for the 0-THB 3kW Solar Program?",
      subtitle: "Verify if your home meets the 4 official PEA / MEA People's Solar requirements:",
      items: [
        {
          title: "1. Thai National Homeowner",
          desc: "Applicant holds a Thai National ID card (1 subsidy quota per Thai citizen / residential meter; foreign spouses can apply under their Thai spouse's meter & ID).",
        },
        {
          title: "2. Type 1 Residential Meter",
          desc: "Your PEA or MEA bill shows Meter Type 1 (1.1 or 1.2 Residential). Excludes condominiums, temporary meters, and commercial Type 2/3 meters.",
        },
        {
          title: "3. Matching Bill & ID Card Name",
          desc: "The Thai ID card name must match the meter holder name printed on the electricity bill (or complete a meter name transfer at PEA/MEA).",
        },
        {
          title: "4. Structurally Sound, Non-Asbestos Roof",
          desc: "Supports CPAC concrete tiles, metal sheet, and modern ceramic roofs in safe condition with ~15–18 sqm of unshaded roof area.",
        },
      ],
    },
    stepsSection: {
      eyebrow: "Turnkey Delivery",
      title: "4 Simple Steps from 1-Min Pre-Check to Grid Connection",
      items: [
        {
          step: "STEP 01",
          title: "1-Minute Photo Pre-Check",
          desc: "Upload 3 photos on this page or via LINE OA — zero paperwork and zero upfront fee.",
        },
        {
          step: "STEP 02",
          title: "Engineer Review & Quota Locking",
          desc: "Our engineers verify your roof & breaker panel and assist in locking your official PEA/MEA subsidy quota.",
        },
        {
          step: "STEP 03",
          title: "1-Day Installation + กว. Engineer Sign-Off",
          desc: "Clean, leak-free installation by ColaSola's local team, inspected and certified by a licensed Thai กว. engineer.",
        },
        {
          step: "STEP 04",
          title: "Free Smart Meter Swap & COD",
          desc: "PEA/MEA installs your bi-directional Smart Meter and completes COD — start saving ~1,000 THB/mo & unlock 2,000 THB referral rewards!",
        },
      ],
    },
    referralSection: {
      badge: "Neighbor-to-Neighbor Referral Program",
      title: "Refer Neighbors & Earn 2,000 THB per Connected Home!",
      desc: "We generate a privacy-safe random code so your phone number is never exposed in group chats. Share your link below (and message your code to our LINE OA to register payout) to earn 2,000 THB per home upon COD!",
      inputPlaceholder: "Random code or custom alias (avoid using your phone number)",
      randomBtn: "Randomize",
      phonePrivacyWarning: "For your privacy, please use a random code or alias instead of your mobile number.",
      generateLabel: "Your Privacy-Safe Referral Link:",
      copyLinkBtn: "Copy Referral Link",
      shareLineBtn: "Share on LINE",
      complianceNote:
        "* Terms: The 2,000 THB/home promotional referral reward is paid by Colasola strictly after the referred household completes installation and official grid connection (COD) with PEA/MEA.",
    },
    faqsSection: {
      eyebrow: "Frequently Asked Questions",
      title: "Everything You Need to Know About the 0-THB 3kW Subsidy",
      items: [
        {
          q: "Is it really 0 THB out-of-pocket without taking a bank loan or advancing cash?",
          a: "Yes. Under the December 2026 Cabinet resolution for the 3kW People's Solar tier, our special 75,000 THB turnkey package sits within the 75,000 THB government direct-subsidy cap. Because the government settles the installation subsidy directly with the certified installer, eligible homeowners pay 0 THB difference — no loan contract and no upfront cash payment (note: there is no cash rebate or cashback to individuals).",
        },
        {
          q: "Is uploading my Thai National ID card photo safe?",
          a: "100% safe. As soon as you pick the photo, HTML5 Canvas inside your own mobile browser stamps a diagonal anti-theft watermark ('ใช้เพื่อการตรวจสอบสิทธิ์โซลาร์กับ Colasola เท่านั้น' + today's date) BEFORE any bytes leave your phone. Unwatermarked raw ID photos are never uploaded, and all data complies strictly with Thailand PDPA.",
        },
        {
          q: "I am an expat living in Thailand — can our villa apply?",
          a: "The People's Solar subsidy requires a Thai National ID card matching the Type 1 electricity bill holder. If the house electricity meter is registered under your Thai spouse or Thai family member's name, they can apply right away using their Thai ID card.",
        },
        {
          q: "Can I upgrade to a larger 5kW or 10kW solar system?",
          a: "Absolutely! The program covers 3kW to 10kW residential systems. If you choose 5kW–10kW, you still enjoy the full 75,000 THB government subsidy cap and only cover the remaining balance (eligible for 2.5% state-bank green financing and Thai personal income tax deductions).",
        },
        {
          q: "Will my home lose power on cloudy days or at night?",
          a: "Never. Your system is grid-tied seamlessly to PEA/MEA. During sunny hours, your appliances draw free solar electricity first; whenever solar output is lower than demand or at night, grid power blends in automatically without interruption, while excess daytime solar is sold back at 2.20 THB/kWh.",
        },
      ],
    },
    stickyBar: {
      label: "3kW Solar • 0 THB Out-of-Pocket",
      sub: "First 10,000 homes quota • 1-min free pre-check",
      cta: "Check Eligibility Free in 1 Min",
    },
  },

  zh: {
    meta: {
      title:
        "3kW 家用光伏 0 元免费装！泰国 2026 最新民间光伏补贴项目 | ColaSola 一键预审",
      description:
        "3kW 家用光伏 0 元免费装！不用贷款、不用掏现金。市场价值 89,000 泰铢，项目专属活动价仅需 75,000 泰铢（政府补贴全额覆盖），您实际自付 0 泰铢。支持网页直传本地防盗水印 + LINE OA 扫码 1 分钟免费查资格。",
    },
    hero: {
      policyTag: "2026年12月泰国内阁最新《民间光伏补贴项目》",
      deadlineTag: "报名延期至 2027年3月31日 • 首批限量 10,000 户名额",
      h1: "3kW 家用光伏 0 元免费装！不用贷款、不用掏现金",
      h2: "市场价值 89,000 泰铢，项目专属活动价仅需 75,000 泰铢（政府补贴全额覆盖），您实际自付 0 泰铢",
      ctaPrimary: "1 分钟免费查资格",
      ctaLine: "LINE OA 扫码直传预审",
      noPaperNote: "无需注册登录 • 不收任何纸质材料 • 身份证本地自动打防盗水印",
      trustBadges: [
        {
          tag: "省钱创收",
          text: "每月预计节省及卖电创收约 1,000 泰铢｜首批限量 10,000 户名额",
        },
        {
          tag: "售后保障",
          text: "前 3 年每年免费洗板 1 次 + 赠送 3 年火灾险｜泰国注册工程师 (กว.) 签字验收",
        },
        {
          tag: "裂变激励",
          text: "老带新推荐邻居完成并网通电 (COD) 后，每户享 2,000 泰铢推广答谢金",
        },
      ],
    },
    valueBreakdown: {
      eyebrow: "为什么实际自付是 0 泰铢？",
      title: "合规透明价格拆解：政府补贴直付安装商，业主零垫资",
      subtitle:
        "根据泰国内阁最新决议，《民间光伏项目 (โซลาร์ภาคประชาชน)》最低装机门槛由 5kW 下调至 3kW，单户最高安装补贴提升至 75,000 泰铢，且 3kW 档位由政府直接向合规安装商结算补贴款，业主无需办贷款、无需掏现金垫付！",
      rows: [
        {
          label: "ColaSola 3kW 全包套餐市场标准价",
          sub: "Tier-1 单晶组件 + 智能 Wi-Fi 逆变器 + 支架辅材 + 防雷配电箱 + 并网申报",
          amount: "89,000 泰铢",
          highlight: "strike",
        },
        {
          label: "民间光伏补贴项目专属活动价",
          sub: "包工包料全套交付 + 泰国注册工程师 (กว.) 签字验收 + 3 年维保保险",
          amount: "75,000 泰铢",
        },
        {
          label: "泰国政府光伏补贴全额覆盖（直付安装商）",
          sub: "适用 3kW 且总价不超过 75,000 泰铢最高补贴上限档位",
          amount: "- 75,000 泰铢",
          highlight: "subsidy",
        },
        {
          label: "您实际需自付的差额现金",
          sub: "不用办银行贷款 • 不用自己先垫钱",
          amount: "0 泰铢",
          highlight: "zero",
        },
      ],
      includedTitle: "75,000 泰铢补贴套餐全包清单（零隐形收费）",
      includedItems: [
        "一线 Tier-1 高效单晶光伏板 + 智能联网逆变器（支持手机 App 实时查看发电收益）",
        "免费更换电力局双向智能电表 (Smart Meter)，余电以 2.20 泰铢/度 卖回电网（10 年官方购电协议）",
        "ColaSola 团队全程代办 PEA（地方电力局）/ MEA（首都电力局）并网申请与审批手续",
        "泰国持牌注册工程师 (กว.) 现场结构安全核验与官方签字背书",
        "前 3 年每年免费上门清洗光伏板 1 次 + 免费赠送 3 年房屋光伏火灾责任险",
      ],
      policyHighlights: [
        {
          title: "月均发电约 ~360 度 (kWh)",
          desc: "白天优先供家里空调、冰箱免费使用，用不完的余电按 2.20 泰铢/度自动卖给电力局，每月综合省电+卖电收益约 ~1,000 泰铢。",
        },
        {
          title: "支持 PEA 与 MEA 双电网辖区",
          desc: "无论是清迈、清莱、泰北、芭提雅/春武里等 PEA 辖区，还是曼谷周边的 MEA 辖区居民住宅均可在线查资格锁名额。",
        },
        {
          title: "想升级装 5kW – 10kW 大系统？",
          desc: "白天空调负载大的别墅也可选择 5kW–10kW，同样享受 75,000 泰铢政府最高补贴抵扣，仅需补差价（还支持 2.5% 低息绿贷及个税抵扣）。",
        },
      ],
    },
    precheck: {
      sectionEyebrow: "双轨极速通道 • 无需注册登录",
      sectionTitle: "1 分钟免费查资格（网页直传 + LINE 扫码双接口）",
      sectionDesc:
        "不收任何纸质材料！您可以直接在网页上传 3 张手机照片（身份证在本地自动加防盗水印），或扫码通过 LINE 聊天框直接发图。",
      tabWeb: "① 网页直接上传预审",
      tabLine: "② LINE OA 扫码发图",
      refAppliedLabel: "已自动绑定推荐码：",
      formTitle: "入口 A：网页端直接上传预审",
      formSubtitle: "前端自动压缩图片（≤1600px），泰国 4G 弱网环境下也能秒速上传不超时",
      phoneLabel: "联系人泰国手机号（必填）",
      phonePlaceholder: "请输入泰国 10 位手机号，如 081-234-5678",
      phoneError: "请输入正确的泰国 10 位手机号码（例如 0812345678）",
      lineIdLabel: "LINE ID（用于接收审核通知）",
      lineIdOptional: "选填",
      lineIdPlaceholder: "选填您的 LINE ID",
      uploadsTitle: "请分别拍照或上传以下 3 项照片",
      retakeBtn: "重拍 / 更换照片",
      zoomBtn: "查看预览",
      addSecondPhotoBtn: "+ 再添第 2 张（配电箱/屋顶）",
      removePhotoBtn: "移除",
      processingImg: "正在本地压缩与处理图片...",
      compressedBadge: "已智能压缩",
      watermarkedBadge: "已加本地防盗水印",
      slots: {
        bill: {
          step: "① 近期电费账单",
          title: "近期电费账单照片",
          hint: "请清晰拍到 CA 编号 (หมายเลขผู้ใช้ไฟ) 及 Type 1 居民电表 (ประเภทที่ 1 บ้านอยู่อาศัย)",
          cta: "点击拍照 / 上传电费账单",
        },
        idCard: {
          step: "② 户主身份证正面",
          title: "泰籍户主身份证正面照片",
          hint: "户主姓名需与电费单一致。系统将在浏览器本地自动添加泰文斜向半透明防盗用水印，严禁且绝不上传无水印原图",
          securityTag: "HTML5 Canvas 浏览器本地打码 • 原图绝不离机",
          cta: "点击拍照 / 上传身份证（自动加水印）",
        },
        roof: {
          step: "③ 屋顶与配电箱照片 (支持 1–2 张)",
          title: "屋顶全景 & 室内配电箱照片",
          hint: "支持选 1–2 张：屋顶全景（确认非老旧石棉瓦/危房）及配电箱内部空开照",
          cta: "点击拍照 / 上传屋顶与配电箱（1–2 张）",
        },
      },
      pdpaTextTh:
        "ข้าพเจ้ายินยอมให้ Colasola ใช้ข้อมูลเพื่อตรวจสอบสิทธิ์โครงการโซลาร์ภาคประชาชนเท่านั้น (PDPA)",
      pdpaSubNote:
        "本人同意 Colasola 仅将上述资料用于泰国《民间光伏补贴项目》资格预审（符合泰国 PDPA 个人数据保护法）。",
      missingPhotosError: "请先上传完整 3 项照片后再点击提交预审",
      submitError: "提交未成功，我们尚未收到您的资料。请检查网络后再次提交，或改用 LINE OA 发送照片。",
      submitBtn: "立即提交 0 元安装资格预审",
      submittingBtn: "正在加密压缩并提交预审...",
      privacyFooter:
        "严格遵循泰国 PDPA 个人隐私法规 • 身份证防盗水印均在您手机本地浏览器完成合成",
      lineCard: {
        badge: "入口 B • 地推与长辈零门槛",
        title: "LINE 官方号扫码直传预审",
        subtitle: "不习惯填网页表单？直接扫码加 LINE 好友，在聊天框发照片即可完成预审！",
        qrCaption: "使用手机 LINE 扫描二维码添加 ColaSola 官方号",
        qrPlaceholderTip: "电脑端可直接扫码，手机端点击下方绿色按钮一键唤起 LINE",
        steps: [
          {
            num: "1",
            title: "扫码添加 LINE 官方好友",
            desc: "扫描上方二维码或点击按钮添加 ColaSola 官方账号",
          },
          {
            num: "2",
            title: "直接在聊天框发送那 3 张照片",
            desc: "发送：①近期电费单 ②户主身份证正面 ③屋顶与配电箱照",
          },
          {
            num: "3",
            title: "1 分钟内自动回复预审结果",
            desc: "快速确认补贴名额资格并安排免费工程排期",
          },
        ],
        addBtn: "一键打开 LINE 添加好友发图",
        handleLabel: "LINE 官方号：",
      },
      receipt: {
        badge: "预审资料提交成功",
        title: "已生成您的专属资格预审单！",
        subtitle:
          "我们已收到您压缩及打好防盗水印的预审材料。请点击下方绿色按钮绑定 LINE，以便第一时间接收审核通过通知与并网排期！",
        orderNoLabel: "您的预审单号 (Pre-Check ID)",
        copyBtn: "复制单号",
        copiedBtn: "已复制 ✓",
        watermarkVerified: "安全核验通过：身份证已在本地叠加防盗用水印与今日日期",
        nextStepTip: "重要提示：点击下方按钮跳转 LINE 后，请将您的预审单号发到聊天框即可自动绑定进度通知",
        bindLineBtn: "绑定 LINE 接收审核结果与并网进度通知",
        referralBoxTitle: "顺手推荐邻居，每户享 2,000 泰铢答谢金！",
        referralBoxDesc:
          "复制您的专属推荐链接发给同小区邻居，邻居完成并网通电 (COD) 后即享 2,000 泰铢/户推广答谢金",
        copyRefLinkBtn: "复制我的专属 2,000 泰铢推荐链接",
        closeBtn: "返回页面",
      },
    },
    eligibility: {
      eyebrow: "4 项核心条件快速自查",
      title: "哪些家庭符合 3kW 光伏 0 元安装资格？",
      subtitle: "只需满足泰国电力局 (PEA / MEA) 规定的以下 4 个基础条件即可锁定补贴名额：",
      items: [
        {
          title: "1. 泰国籍自然人户主",
          desc: "申请人须持有泰国身份证（每张身份证限享 1 户补贴名额；在泰华人家庭可使用泰籍配偶或泰籍家人的电表户头申请）。",
        },
        {
          title: "2. Type 1 居民住宅电表",
          desc: "电费账单上的用电类别须为 Type 1（1.1 或 1.2 居民住宅用电），不含公寓 Condo、临时施工电表及商业电表。",
        },
        {
          title: "3. 身份证与电费单户名一致",
          desc: "申请人泰国身份证姓名必须与电费账单上的登记户主姓名一致（若不一致，可先前往电力局办理电表过户更名）。",
        },
        {
          title: "4. 屋顶结构完好（非石棉瓦/危房）",
          desc: "水泥瓦 (CPAC)、彩钢瓦 (Metal Sheet)、现代陶瓦等稳固屋面均可安装，仅需约 15–18 平方米无严重遮挡面积。",
        },
      ],
    },
    stepsSection: {
      eyebrow: "全程省心一站式交付",
      title: "从 1 分钟预审到并网发电只需 4 步",
      items: [
        {
          step: "STEP 01",
          title: "1 分钟拍照一键预审",
          desc: "通过网页上传或 LINE 发送 3 张照片，零纸质材料、无需注册登录。",
        },
        {
          step: "STEP 02",
          title: "工程师核验与补贴名额锁定",
          desc: "审核屋顶与配电条件，协助在电力局官方系统锁定首批 10,000 户政府补贴配额。",
        },
        {
          step: "STEP 03",
          title: "1 天标准化施工 + กว. 工程师签字",
          desc: "ColaSola 专业团队日式标准无损安装防水，由泰国持牌注册工程师 (กว.) 签字验收。",
        },
        {
          step: "STEP 04",
          title: "免费换智能电表 & 并网通电 (COD)",
          desc: "电力局免费更换双向智能电表完成并网 (COD)，立享月省约 ~1,000 泰铢，并解锁老带新 2,000 泰铢/户奖励！",
        },
      ],
    },
    referralSection: {
      badge: "老带新邻里裂变计划",
      title: "推荐邻居免费装光伏，并网后每户享 2,000 泰铢答谢金！",
      desc: "系统已为您自动生成脱敏随机推荐编号（保护手机号不外泄）。复制链接发到小区群或邻居 LINE，并把编号发给 Colasola 官方 LINE 报备即可，每户完成并网 (COD) 即享 2,000 泰铢答谢金！",
      inputPlaceholder: "随机推荐编号或自定义代号（请勿直接填手机号以防隐私泄露）",
      randomBtn: "换个随机码",
      phonePrivacyWarning: "为防止转发时泄露您的私人号码，请使用随机编号或英文代号，勿直接填入手机号。",
      generateLabel: "您的隐私安全专属推荐链接：",
      copyLinkBtn: "一键复制推荐链接",
      shareLineBtn: "直接转发到 LINE",
      complianceNote:
        "* 合规说明：老带新推荐每户 2,000 泰铢推广答谢金由 Colasola 提供，严格锁定在被推荐家庭完成电力局正式并网通电 (COD) 验收后发放。",
    },
    faqsSection: {
      eyebrow: "常见问题解答 (FAQ)",
      title: "关于泰国 3kW 零自付光伏补贴的核心疑问",
      items: [
        {
          q: "真的不用办贷款、不用自己先掏现金垫付吗？",
          a: "是的！2026年12月泰国内阁最新批准将《民间光伏补贴项目》起步档位降至 3kW，并将最高补贴额提升至 75,000 泰铢。针对 3kW（不超过补贴上限）档位，政府将补贴资金直接结算给合规安装商。我们的 3kW 活动全包价定为 75,000 泰铢（市场原价 89,000 泰铢），政府补贴全额覆盖，您实际自付差额 0 泰铢（注：本项目为安装费直补减免，绝非个人现金返现）。",
        },
        {
          q: "在网页上传户主身份证正面照片安全吗？会被挪用吗？",
          a: "100% 安全防护。您选择身份证照片的瞬间，网页内置的 HTML5 Canvas 引擎会在您的手机本地浏览器内直接叠加上泰文斜向半透明防盗水印（“ใช้เพื่อการตรวจสอบสิทธิ์โซลาร์กับ Colasola เท่านั้น / 仅供向 Colasola 核验光伏补贴资格使用” + 当天日期），随后才生成压缩图上传，无水印原图绝不会离开您的手机，且全程受泰国 PDPA 隐私法保护。",
        },
        {
          q: "如果我家白天开很多空调，想装 5kW 或 10kW 可以吗？",
          a: "完全可以！政策覆盖 3kW–10kW 户用屋顶系统。如果您升级 5kW–10kW，依然可享最高 75,000 泰铢政府补贴额度，您只需支付超出部分的差额（还可申请泰国国有银行约 2.5% 低息绿色贷款，且自付部分符合税务局条件可抵扣泰国个人所得税）。",
        },
        {
          q: "如果电费单上的名字是家人或者前房主的怎么办？",
          a: "若电费单户主是您的泰籍配偶或家人，直接使用该户主本人的泰国身份证拍照预审即可；若是前房主的名字，只需先在 PEA/MEA 办理电表户名变更后再正式锁名额，我们的客服团队可免费指导您准备过户材料。",
        },
        {
          q: "阴雨天或者晚上没有太阳的时候，家里会断电吗？",
          a: "完全不会！系统为并网型 (On-Grid) 智能供电，白天有阳光时家电优先消耗免费光伏电，多余电量按 2.20 泰铢/度自动卖入电网；光照不足或夜晚时电网毫秒级自动补充电力，家电零闪烁无缝运行。",
        },
      ],
    },
    stickyBar: {
      label: "3kW 光伏 0 泰铢免费装",
      sub: "首批限量 10,000 户 • 零纸质材料极速查资格",
      cta: "1 分钟免费查资格",
    },
  },
};
