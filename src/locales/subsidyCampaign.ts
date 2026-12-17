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
  calculator: {
    title: string;
    billLabel: string;
    monthlyResultLabel: string;
    yearlyResultLabel: string;
    unitThb: string;
    disclaimer: string;
    ctaBtn: string;
  };
}

export const SUBSIDY_CAMPAIGN_COPY: Record<CampaignLang, CampaignCopy> = {
  th: {
    meta: {
      title:
        "ติดโซลาร์เซลล์ 3kW ฟรี 0 บาท โครงการโซลาร์ภาคประชาชน 2569–2570 - ColaSola",
      description:
        "เช็คสิทธิ์ติดโซลาร์เซลล์ 3kW จ่ายส่วนต่าง 0 บาท ไม่ต้องกู้ ไม่ต้องจ่ายเงินสด ฟรีล้างแผง 3 ปี และประกันอัคคีภัย 3 ปี วิศวกร กว. ควบคุมงาน",
    },
    hero: {
      policyTag: "โครงการโซลาร์ภาคประชาชน มติ ครม. ธ.ค. 2569",
      deadlineTag: "ลงทะเบียนถึง 31 มี.ค. 2570 รอบแรกจำกัด 10,000 สิทธิ์",
      h1: "ติดโซลาร์เซลล์ 3kW ฟรี 0 บาท! ไม่ต้องกู้ ไม่ต้องจ่ายเงินสด",
      h2: "มูลค่าแพ็กเกจเต็ม 89,000 บาท ลดพิเศษเหลือเพียง 75,000 บาท (ใช้สิทธิ์เงินอุดหนุนภาครัฐเต็มจำนวน) — จ่ายส่วนต่าง 0 บาท",
      ctaPrimary: "เช็คสิทธิ์ฟรีใน 1 นาที",
      ctaLine: "ส่งรูปเช็คสิทธิ์ทาง LINE OA",
      noPaperNote: "ไม่ต้องสมัครสมาชิก ไม่เก็บเอกสารกระดาษ รู้ผลเบื้องต้นไว",
      trustBadges: [
        {
          tag: "ประหยัดค่าไฟ",
          text: "ประหยัดค่าไฟ ~1,000 บาท/เดือน รอบแรกจำกัด 10,000 สิทธิ์",
        },
        {
          tag: "รับประกันและมาตรฐาน กว.",
          text: "ฟรีล้างแผง 3 ปี และประกันอัคคีภัย 3 ปี วิศวกร กว. ควบคุมงาน",
        },
        {
          tag: "ค่าแนะนำเพื่อนบ้าน",
          text: "แนะนำเพื่อนรับทันที 2,000 บาท/หลัง จ่ายหลังขนานไฟเสร็จสิ้น",
        },
      ],
    },
    valueBreakdown: {
      eyebrow: "ทำไมถึงจ่ายส่วนต่าง 0 บาท",
      title: "โครงสร้างราคาโปร่งใส ใช้สิทธิ์อุดหนุนภาครัฐจ่ายตรงผู้ติดตั้ง",
      subtitle:
        "ตามมติ ครม. ล่าสุด รัฐโอนชำระค่าติดตั้งระบบ 3kW ให้ผู้ติดตั้งที่ขึ้นทะเบียนโดยตรง เจ้าของบ้านจึงไม่ต้องสำรองเงินสดและไม่ต้องกู้ธนาคาร",
      rows: [
        {
          label: "มูลค่าแพ็กเกจมาตรฐาน ColaSola 3kW",
          sub: "แผง Tier-1 อินเวอร์เตอร์ Wi-Fi โครงสร้าง ตู้กันฟ้าผ่า และขออนุญาตการไฟฟ้า",
          amount: "89,000 บาท",
          highlight: "strike",
        },
        {
          label: "ราคาพิเศษเฉพาะโครงการโซลาร์ภาคประชาชน",
          sub: "แพ็กเกจครบวงจรพร้อมวิศวกร กว. เซ็นรับรองและดูแลหลังการขาย 3 ปี",
          amount: "75,000 บาท",
        },
        {
          label: "หักสิทธิ์เงินอุดหนุนภาครัฐเต็มจำนวน",
          sub: "ภาครัฐเบิกจ่ายตรงให้ผู้ติดตั้งสำหรับระบบ 3kW ตามเกณฑ์โครงการ",
          amount: "- 75,000 บาท",
          highlight: "subsidy",
        },
        {
          label: "ยอดเงินสดที่คุณต้องจ่ายส่วนต่างเอง",
          sub: "ไม่ต้องกู้ธนาคาร ไม่ต้องสำรองจ่ายล่วงหน้า",
          amount: "0 บาท",
          highlight: "zero",
        },
      ],
      includedTitle: "สิ่งที่รวมอยู่ในแพ็กเกจ 3kW ครบชุด",
      includedItems: [
        "แผงโซลาร์เซลล์ Monocrystalline Tier-1 ประสิทธิภาพสูง และอินเวอร์เตอร์ดูผลผ่านแอปมือถือ",
        "ฟรีเปลี่ยนมิเตอร์ดิจิทัล Smart Meter และขายไฟส่วนเกินคืนการไฟฟ้า 2.20 บาท/หน่วย สัญญา 10 ปี",
        "ดำเนินการยื่นเอกสารขอขนานไฟ PEA และ MEA ครบทุกขั้นตอนโดยทีมผู้เชี่ยวชาญ",
        "วิศวกรผู้ได้รับใบอนุญาต กว. ตรวจสอบโครงสร้างและเซ็นรับรองความปลอดภัย",
        "ฟรีบริการล้างแผงโซลาร์เซลล์ปีละ 1 ครั้ง นาน 3 ปี และประกันอัคคีภัยคุ้มครอง 3 ปี",
      ],
      policyHighlights: [
        {
          title: "ผลิตไฟเฉลี่ย ~360 หน่วย/เดือน",
          desc: "ช่วยลดค่าไฟตอนกลางวันและขายไฟส่วนเกินคืน 2.20 บาท/หน่วย รวมผลประหยัดประมาณ ~1,000 บาท/เดือน",
        },
        {
          title: "รองรับทั้งพื้นที่ PEA และ MEA",
          desc: "สมัครได้ทั้งผู้ใช้ไฟของการไฟฟ้าส่วนภูมิภาคทั่วประเทศและการไฟฟ้านครหลวง",
        },
        {
          title: "อัปเกรดเป็น 5kW–10kW ได้",
          desc: "บ้านที่ใช้ไฟกลางวันสูงสามารถอัปเกรดเป็น 5kW–10kW โดยยังได้สิทธิ์เงินอุดหนุนเต็มเพดานและชำระเฉพาะส่วนต่าง",
        },
      ],
    },
    precheck: {
      sectionEyebrow: "ตรวจเช็คสิทธิ์ออนไลน์",
      sectionTitle: "เช็คสิทธิ์ฟรีใน 1 นาที",
      sectionDesc:
        "อัปโหลดรูปผ่านหน้าเว็บพร้อมระบบลายน้ำนิรภัยอัตโนมัติ หรือส่งรูปให้เจ้าหน้าที่ผ่าน LINE Official Account",
      tabWeb: "อัปโหลดบนเว็บ",
      tabLine: "ส่งทาง LINE OA",
      refAppliedLabel: "รหัสผู้แนะนำ:",
      formTitle: "ส่งรูปประเมินสิทธิ์ออนไลน์",
      formSubtitle: "กรอกเบอร์โทรและถ่ายรูป 3 รายการ ระบบบีบอัดรูปอัตโนมัติเพื่อส่งได้ไว",
      phoneLabel: "เบอร์โทรศัพท์มือถือผู้ติดต่อ",
      phonePlaceholder: "เช่น 081-234-5678",
      phoneError: "กรุณากรอกเบอร์โทรศัพท์มือถือไทย 10 หลักให้ถูกต้อง",
      lineIdLabel: "LINE ID",
      lineIdOptional: "ไม่บังคับ",
      lineIdPlaceholder: "กรอก LINE ID ของคุณ",
      uploadsTitle: "ถ่ายหรือเลือกรูปภาพ 3 รายการ",
      retakeBtn: "ถ่ายใหม่",
      zoomBtn: "ดูรูปขยาย",
      addSecondPhotoBtn: "เพิ่มรูปที่ 2",
      removePhotoBtn: "ลบ",
      processingImg: "กำลังประมวลผลในเครื่อง...",
      compressedBadge: "ย่อขนาดอัตโนมัติ",
      watermarkedBadge: "ประทับลายน้ำแล้ว",
      slots: {
        bill: {
          step: "รายการที่ 1 บิลค่าไฟล่าสุด",
          title: "รูปบิลค่าไฟฟ้าเดือนล่าสุด",
          hint: "กรุณาถ่ายให้เห็นหมายเลขผู้ใช้ไฟ CA และประเภทผู้ใช้ไฟฟ้าประเภทที่ 1 บ้านอยู่อาศัยอย่างชัดเจน",
          cta: "เลือกรูปบิลค่าไฟ",
        },
        idCard: {
          step: "รายการที่ 2 บัตรประชาชนด้านหน้า",
          title: "รูปบัตรประชาชนด้านหน้าเจ้าของมิเตอร์",
          hint: "ชื่อบนบัตรต้องตรงกับบิลค่าไฟ ระบบจะประทับลายน้ำป้องกันการนำไปใช้ต่อในเบราว์เซอร์ก่อนอัปโหลด",
          securityTag: "ใส่ลายน้ำอัตโนมัติในเครื่อง ไม่อัปโหลดรูปเปล่า",
          cta: "เลือกรูปบัตรประชาชน",
        },
        roof: {
          step: "รายการที่ 3 หลังคาบ้านและตู้ไฟ",
          title: "รูปมุมกว้างหลังคาบ้านและตู้เมนไฟภายในบ้าน",
          hint: "อัปโหลด 1–2 รูป ให้เห็นภาพรวมหลังคาที่ไม่ใช่กระเบื้องแร่ใยหินเก่าและภาพเปิดฝาตู้ไฟเมน",
          cta: "เลือกรูปหลังคาและตู้ไฟ",
        },
      },
      pdpaTextTh:
        "ข้าพเจ้ายินยอมให้ Colasola ใช้ข้อมูลเพื่อตรวจสอบสิทธิ์โครงการโซลาร์ภาคประชาชนเท่านั้น",
      missingPhotosError: "กรุณาอัปโหลดรูปให้ครบทั้ง 3 รายการก่อนกดส่งตรวจสอบสิทธิ์",
      submitError:
        "ส่งข้อมูลไม่สำเร็จ ข้อมูลยังไม่ถึงทีมงาน กรุณาตรวจสอบอินเทอร์เน็ตแล้วลองอีกครั้ง หรือส่งรูปทาง LINE OA",
      submitBtn: "ส่งตรวจสอบสิทธิ์",
      submittingBtn: "กำลังส่งข้อมูลตรวจสอบ...",
      privacyFooter:
        "ข้อมูลของคุณได้รับความคุ้มครองตามกฎหมาย PDPA และรูปบัตรประชาชนประทับลายน้ำในเครื่องก่อนส่ง",
      lineCard: {
        badge: "ช่องทาง LINE Official",
        title: "สแกน LINE OA ส่งรูปเช็คสิทธิ์",
        subtitle: "เพิ่มเพื่อนทาง LINE แล้วส่งรูปถ่าย 3 รายการในห้องแชทได้ทันที",
        qrCaption: "สแกน QR Code เพื่อเพิ่มเพื่อน LINE Official ของ ColaSola",
        qrPlaceholderTip: "แตะปุ่มด้านล่างหรือสแกนเพื่อเปิดแอป LINE",
        steps: [
          {
            num: "1",
            title: "สแกน QR หรือกดเพิ่มเพื่อน LINE",
            desc: "เพิ่มบัญชีทางการของ ColaSola บนมือถือของคุณ",
          },
          {
            num: "2",
            title: "ส่งรูป 3 ภาพในห้องแชท",
            desc: "ส่งรูปบิลค่าไฟ บัตรประชาชน และหลังคากับตู้ไฟ",
          },
          {
            num: "3",
            title: "รอรับผลตรวจสิทธิ์เบื้องต้น",
            desc: "ทีมงานตรวจสอบโควตาและแจ้งผลพร้อมนัดสำรวจหน้างานฟรี",
          },
        ],
        addBtn: "เพิ่มเพื่อน LINE เช็คสิทธิ์",
        handleLabel: "LINE Official:",
      },
      receipt: {
        badge: "รับข้อมูลตรวจสิทธิ์สำเร็จ",
        title: "สร้างใบคำขอเช็คสิทธิ์เรียบร้อยแล้ว",
        subtitle:
          "ทีมงานได้รับข้อมูลของคุณแล้ว กรุณาผูกบัญชี LINE เพื่อรับแจ้งผลอนุมัติและคิวติดตั้ง",
        orderNoLabel: "หมายเลขใบคำขอพรีเช็ค",
        copyBtn: "คัดลอกรหัส",
        copiedBtn: "คัดลอกแล้ว",
        watermarkVerified: "บัตรประชาชนประทับลายน้ำ PDPA เรียบร้อย",
        nextStepTip: "กดปุ่มด้านล่างเพื่อเปิด LINE แล้วส่งรหัสใบคำขอนี้ในแชท",
        bindLineBtn: "ผูกบัญชี LINE เพื่อรับผลอนุมัติและแจ้งเตือนความคืบหน้า",
        referralBoxTitle: "แนะนำเพื่อนบ้าน รับ 2,000 บาท/หลัง",
        referralBoxDesc:
          "คัดลอกลิงก์แนะนำส่งต่อให้เพื่อนบ้าน รับ 2,000 บาท/หลัง หลังบ้านเพื่อนขนานไฟเสร็จสมบูรณ์",
        copyRefLinkBtn: "คัดลอกลิงก์แนะนำเพื่อน",
        closeBtn: "กลับสู่หน้าหลัก",
      },
    },
    eligibility: {
      eyebrow: "เกณฑ์คุณสมบัติ 4 ข้อ",
      title: "บ้านแบบไหนมีสิทธิ์ติดโซลาร์ 3kW ฟรี 0 บาท",
      subtitle: "ตรวจสอบคุณสมบัติเบื้องต้น 4 ข้อตามหลักเกณฑ์ของ PEA และ MEA",
      items: [
        {
          title: "1. บุคคลธรรมดา สัญชาติไทย",
          desc: "ผู้ยื่นใช้สิทธิ์ต้องถือบัตรประจำตัวประชาชนไทย 1 สิทธิ์ต่อ 1 มิเตอร์บ้านอยู่อาศัย",
        },
        {
          title: "2. มิเตอร์ไฟฟ้าประเภทที่ 1 บ้านอยู่อาศัย",
          desc: "บิลค่าไฟระบุประเภทผู้ใช้ไฟฟ้าเป็นประเภทที่ 1 ไม่รวมมิเตอร์ชั่วคราวและคอนโดมิเนียม",
        },
        {
          title: "3. ชื่อบนบัตรตรงกับชื่อเจ้าของบิลค่าไฟ",
          desc: "หากบิลค่าไฟเป็นชื่อคนในครอบครัวสามารถใช้บัตรของท่านนั้นยื่นได้ หรือโอนเปลี่ยนชื่อผู้ใช้ไฟที่การไฟฟ้า",
        },
        {
          title: "4. หลังคาแข็งแรง ไม่ผุพัง ไม่ใช่แร่ใยหินเก่า",
          desc: "รองรับหลังคาเมทัลชีท ซีแพคโมเนีย และกระเบื้องคอนกรีตสภาพดีที่มีพื้นที่รับแดด 15–18 ตร.ม.",
        },
      ],
    },
    stepsSection: {
      eyebrow: "ขั้นตอนการติดตั้ง",
      title: "4 ขั้นตอนจากเช็คสิทธิ์ถึงวันขนานไฟ",
      items: [
        {
          step: "01",
          title: "ส่งรูปเช็คสิทธิ์ออนไลน์ใน 1 นาที",
          desc: "อัปโหลด 3 รูปบนเว็บนี้หรือส่งทาง LINE OA โดยไม่ต้องเดินทางและไม่ใช้เอกสารกระดาษ",
        },
        {
          step: "02",
          title: "วิศวกรประเมินหลังคาและล็อกโควตารัฐ",
          desc: "ทีมงานตรวจสอบขนาดสายไฟ โครงสร้างหลังคา และช่วยลงทะเบียนล็อกโควตากับการไฟฟ้า",
        },
        {
          step: "03",
          title: "ติดตั้งใน 1 วัน พร้อมวิศวกร กว.",
          desc: "ทีมช่างเข้าติดตั้งเรียบร้อยไม่รั่วซึม พร้อมวิศวกร กว. ตรวจสอบและเซ็นรับรอง",
        },
        {
          step: "04",
          title: "เปลี่ยน Smart Meter ฟรี และขนานไฟ",
          desc: "การไฟฟ้าเข้าเปลี่ยนมิเตอร์ดิจิทัลและเปิดระบบขนานไฟเพื่อเริ่มลดค่าไฟทันที",
        },
      ],
    },
    referralSection: {
      badge: "โปรแกรมแนะนำเพื่อนบ้าน",
      title: "ชวนเพื่อนบ้านติดโซลาร์ 0 บาท รับค่าแนะนำ 2,000 บาท/หลัง",
      desc: "ส่งลิงก์รหัสสุ่มให้เพื่อนบ้านและแจ้งรหัสทาง LINE OA ของเราเพื่อรับ 2,000 บาทต่อหลังเมื่อบ้านเพื่อนขนานไฟเสร็จสมบูรณ์",
      inputPlaceholder: "รหัสแนะนำแบบสุ่ม หรือตั้งชื่อรหัสเองโดยไม่ใช้เบอร์โทร",
      randomBtn: "สุ่มรหัสใหม่",
      phonePrivacyWarning: "เพื่อปกป้องข้อมูลส่วนบุคคล กรุณาใช้รหัสสุ่มหรือชื่อเล่นแทนเบอร์โทรศัพท์มือถือ",
      generateLabel: "ลิงก์แนะนำส่วนตัวของคุณ:",
      copyLinkBtn: "คัดลอกลิงก์แนะนำ",
      shareLineBtn: "แชร์เข้า LINE",
      complianceNote:
        "ค่าตอบแทนการตลาด 2,000 บาท/หลัง ชำระโดยบริษัท Colasola หลังจากบ้านที่ได้รับการแนะนำผ่านการตรวจรับและขนานไฟกับ PEA หรือ MEA เสร็จสมบูรณ์แล้วเท่านั้น",
    },
    faqsSection: {
      eyebrow: "คำถามที่พบบ่อย",
      title: "ข้อสงสัยเกี่ยวกับโครงการโซลาร์ 3kW จ่ายส่วนต่าง 0 บาท",
      items: [
        {
          q: "ไม่ต้องกู้ธนาคาร และไม่ต้องสำรองจ่ายเงินสดก่อนจริงหรือไม่?",
          a: "จริงครับ แพ็กเกจ 3kW ราคาพิเศษโครงการ 75,000 บาทอยู่ในเพดานเงินอุดหนุนที่ภาครัฐเบิกจ่ายตรงให้ผู้ติดตั้ง คุณจึงจ่ายส่วนต่าง 0 บาทโดยไม่ต้องกู้และไม่ใช่การคืนเงินสดภายหลัง",
        },
        {
          q: "รูปบัตรประชาชนที่อัปโหลดบนเว็บปลอดภัยไหม?",
          a: "ปลอดภัยครับ เบราว์เซอร์ในมือถือจะประทับลายน้ำขวางว่า ใช้เพื่อการตรวจสอบสิทธิ์โซลาร์กับ Colasola เท่านั้น พร้อมวันที่กำกับก่อนอัปโหลด รูปต้นฉบับที่ไม่มีลายน้ำจะไม่ถูกส่งออกจากเครื่อง",
        },
        {
          q: "ถ้าบ้านใช้แอร์หลายตัว อยากติดขนาดใหญ่ขึ้นเป็น 5kW หรือ 10kW ได้ไหม?",
          a: "ได้ครับ โครงการรองรับขนาด 3kW–10kW หากเลือกขนาด 5kW–10kW ยังคงได้รับสิทธิ์เงินอุดหนุนภาครัฐเต็มเพดานโดยชำระเฉพาะส่วนต่าง หรือเลือกใช้สินเชื่อดอกเบี้ยต่ำจากธนาคารรัฐที่ร่วมโครงการ",
        },
        {
          q: "ถ้าชื่อในบิลค่าไฟเป็นชื่อคุณพ่อคุณแม่ หรือเจ้าของบ้านเดิม ต้องทำอย่างไร?",
          a: "หากผู้มีชื่อบนบิลค่าไฟเป็นคนในครอบครัวสัญชาติไทยสามารถใช้บัตรประชาชนของท่านนั้นยื่นได้ทันที แต่หากเป็นชื่อเจ้าของเดิมควรโอนเปลี่ยนชื่อผู้ใช้ไฟที่สำนักงาน PEA หรือ MEA ก่อนยื่น",
        },
        {
          q: "วันฝนตกหรือตอนกลางคืน ไฟในบ้านจะดับไหม?",
          a: "ไม่ดับครับ ระบบเชื่อมต่อโครงข่ายการไฟฟ้าอัตโนมัติ ตอนกลางวันจะดึงไฟจากโซลาร์เซลล์มาใช้ก่อนและขายไฟส่วนเกินคืน 2.20 บาท/หน่วย ส่วนตอนกลางคืนจะดึงไฟจากการไฟฟ้าตามปกติ",
        },
      ],
    },
    stickyBar: {
      label: "โซลาร์ 3kW จ่ายส่วนต่าง 0 บาท",
      sub: "รอบแรกจำกัด 10,000 สิทธิ์ เช็คฟรีไม่มีค่าใช้จ่าย",
      cta: "เช็คสิทธิ์ฟรีใน 1 นาที",
    },
    calculator: {
      title: "คำนวณยอดประหยัดค่าไฟเบื้องต้น",
      billLabel: "ค่าไฟรายเดือน",
      monthlyResultLabel: "คาดว่าจะประหยัดได้ต่อเดือน",
      yearlyResultLabel: "ประหยัดได้ต่อปี",
      unitThb: "บาท",
      disclaimer: "ค่าประมาณการ ขึ้นอยู่กับการใช้ไฟฟ้าจริง",
      ctaBtn: "เช็คสิทธิ์ฟรี",
    },
  },

  en: {
    meta: {
      title:
        "3kW Solar Rooftop — 0 THB Out-of-Pocket - ColaSola Thailand",
      description:
        "3kW Solar Rooftop — 0 THB Out-of-Pocket. No loan, no cash needed. Check your Thailand People's Solar eligibility online or via LINE OA in 1 minute.",
    },
    hero: {
      policyTag: "Thailand People's Solar Subsidy Program, Dec 2026",
      deadlineTag: "Registration open until 31 Mar 2027, first batch limited to 10,000 homes",
      h1: "3kW Solar Rooftop — 0 THB Out-of-Pocket! No Loan, No Cash Needed",
      h2: "Full package value 89,000 THB, special program price 75,000 THB (100% covered by government subsidy) — 0 THB out-of-pocket.",
      ctaPrimary: "Check Eligibility Free in 1 Min",
      ctaLine: "Pre-Check via LINE OA",
      noPaperNote: "No account signup, zero paper documents, local PDPA watermark protection",
      trustBadges: [
        {
          tag: "Monthly Savings",
          text: "Save and earn ~1,000 THB/month, first batch limited to 10,000 households",
        },
        {
          tag: "3-Year Care & Engineer Sign-off",
          text: "Free 3-year annual panel cleaning and fire insurance, certified by a licensed Thai engineer",
        },
        {
          tag: "Neighbor Referral Bonus",
          text: "Refer a neighbor and receive 2,000 THB/home after grid connection is completed",
        },
      ],
    },
    valueBreakdown: {
      eyebrow: "Why Is Your Out-of-Pocket Cost 0 THB",
      title: "Transparent Pricing with Direct Government Subsidy",
      subtitle:
        "Under Thailand's December 2026 Cabinet resolution, the government settles 3kW installation subsidies directly with certified installers, so eligible homeowners need no loan or upfront cash.",
      rows: [
        {
          label: "ColaSola 3kW Standard Market Value",
          sub: "Tier-1 panels, Wi-Fi inverter, mounting, surge protection, and utility permitting",
          amount: "89,000 THB",
          highlight: "strike",
        },
        {
          label: "Special People's Solar Program Price",
          sub: "Turnkey installation, licensed engineer certification, and 3-year O&M care",
          amount: "75,000 THB",
        },
        {
          label: "100% Covered by Government Direct Subsidy",
          sub: "Settled directly with the certified installer for eligible 3kW packages",
          amount: "- 75,000 THB",
          highlight: "subsidy",
        },
        {
          label: "Your Net Out-of-Pocket Payment",
          sub: "No bank loan, no upfront cash advance",
          amount: "0 THB",
          highlight: "zero",
        },
      ],
      includedTitle: "Everything Included in Your 3kW Package",
      includedItems: [
        "High-efficiency Tier-1 monocrystalline panels and smart Wi-Fi inverter with mobile app monitoring",
        "Free bi-directional Smart Meter upgrade and 2.20 THB/kWh surplus grid buyback under a 10-year contract",
        "End-to-end PEA and MEA grid-connection paperwork and permitting handled by ColaSola",
        "Structural review and safety sign-off by a licensed Thai professional engineer",
        "Free annual solar panel cleaning for 3 years and 3-year fire insurance coverage",
      ],
      policyHighlights: [
        {
          title: "~360 kWh Monthly Generation",
          desc: "Offsets daytime loads and exports surplus power at 2.20 THB/kWh for ~1,000 THB/month in combined savings and grid income.",
        },
        {
          title: "Available for Both PEA and MEA Homes",
          desc: "Covers residential households under both Provincial Electricity Authority nationwide and Metropolitan Electricity Authority.",
        },
        {
          title: "5kW–10kW Upgrade Option",
          desc: "Higher daytime usage homes can upgrade to 5kW–10kW, apply the full government subsidy cap, and pay only the difference.",
        },
      ],
    },
    precheck: {
      sectionEyebrow: "Online Eligibility Pre-Check",
      sectionTitle: "Check Your 0-THB Solar Eligibility in 1 Minute",
      sectionDesc:
        "Upload 3 photos on this page with automatic local ID watermarking, or send them via our LINE Official Account.",
      tabWeb: "Web Upload",
      tabLine: "LINE OA",
      refAppliedLabel: "Referral code:",
      formTitle: "Online Eligibility Pre-Check",
      formSubtitle: "Photos are compressed automatically in your browser for fast mobile upload.",
      phoneLabel: "Thai Mobile Number",
      phonePlaceholder: "e.g. 081-234-5678",
      phoneError: "Please enter a valid 10-digit Thai mobile number.",
      lineIdLabel: "LINE ID",
      lineIdOptional: "Optional",
      lineIdPlaceholder: "Optional LINE ID",
      uploadsTitle: "Upload 3 Required Photos",
      retakeBtn: "Retake",
      zoomBtn: "Inspect",
      addSecondPhotoBtn: "Add 2nd Photo",
      removePhotoBtn: "Remove",
      processingImg: "Processing locally...",
      compressedBadge: "Compressed",
      watermarkedBadge: "Watermarked",
      slots: {
        bill: {
          step: "Item 1 Recent Electricity Bill",
          title: "Latest PEA or MEA Electricity Bill",
          hint: "Clearly capture the CA account number and Type 1 residential meter classification.",
          cta: "Select Electricity Bill",
        },
        idCard: {
          step: "Item 2 Homeowner Thai ID Card",
          title: "Meter Owner's Thai National ID Card Front",
          hint: "Name must match the electricity bill; your browser stamps a diagonal anti-theft watermark locally before upload.",
          securityTag: "Watermarked locally in browser, raw photo never uploaded",
          cta: "Select Thai ID Card",
        },
        roof: {
          step: "Item 3 Roof & Breaker Box",
          title: "Full Roof View and Main Breaker Panel",
          hint: "Upload 1–2 photos showing the non-asbestos roof structure and the inside of your main breaker panel.",
          cta: "Select Roof & Breaker Photos",
        },
      },
      pdpaTextTh:
        "ข้าพเจ้ายินยอมให้ Colasola ใช้ข้อมูลเพื่อตรวจสอบสิทธิ์โครงการโซลาร์ภาคประชาชนเท่านั้น",
      pdpaSubNote:
        "I consent to Colasola using this information solely to verify eligibility for the People's Solar Subsidy Program under Thailand PDPA.",
      missingPhotosError: "Please upload all 3 photo items before submitting.",
      submitError:
        "Your photos were not sent; please check your connection and try again, or send them via LINE OA.",
      submitBtn: "Submit Pre-Check",
      submittingBtn: "Uploading Pre-Check...",
      privacyFooter:
        "Protected under Thailand PDPA with local HTML5 Canvas ID watermarking prior to network upload.",
      lineCard: {
        badge: "LINE Official Account",
        title: "Pre-Check via LINE OA",
        subtitle: "Add our official LINE account and send the 3 photos directly in chat.",
        qrCaption: "Scan QR code to add ColaSola LINE Official Account",
        qrPlaceholderTip: "Scan on desktop or tap the button below on mobile",
        steps: [
          {
            num: "1",
            title: "Scan QR Code or Tap Add Friend",
            desc: "Connect with ColaSola Official Account in LINE.",
          },
          {
            num: "2",
            title: "Send 3 Photos in Chat",
            desc: "Send your electricity bill, Thai ID card, and roof with breaker box.",
          },
          {
            num: "3",
            title: "Receive Pre-Check Feedback",
            desc: "Our team verifies your quota eligibility and schedules a free survey.",
          },
        ],
        addBtn: "Add LINE Friend & Send Photos",
        handleLabel: "LINE Official:",
      },
      receipt: {
        badge: "Pre-Check Submitted",
        title: "Your Pre-Check Request Is Registered",
        subtitle:
          "We have received your files; connect on LINE below to receive your approval status and grid-connection updates.",
        orderNoLabel: "Pre-Check Reference ID",
        copyBtn: "Copy ID",
        copiedBtn: "Copied",
        watermarkVerified: "Local PDPA anti-theft watermark applied",
        nextStepTip:
          "Tap below to open LINE and send your Reference ID in chat for progress alerts.",
        bindLineBtn: "Connect LINE for Approval & Grid Progress",
        referralBoxTitle: "Refer a Neighbor, Receive 2,000 THB/Home",
        referralBoxDesc:
          "Share your referral link with neighbors and receive 2,000 THB per household once grid connection is completed.",
        copyRefLinkBtn: "Copy Referral Link",
        closeBtn: "Close",
      },
    },
    eligibility: {
      eyebrow: "Eligibility Criteria",
      title: "Who Qualifies for the 0-THB 3kW Solar Program",
      subtitle: "Participating households must meet 4 official PEA and MEA requirements.",
      items: [
        {
          title: "1. Thai National Homeowner",
          desc: "The applicant holds a Thai National ID card, limited to one subsidy quota per residential meter.",
        },
        {
          title: "2. Type 1 Residential Meter",
          desc: "Your PEA or MEA bill shows a Type 1 residential meter, excluding condominiums and temporary or commercial meters.",
        },
        {
          title: "3. Matching Bill & ID Card Name",
          desc: "The Thai ID card name matches the meter holder name on the bill, or a meter name transfer is completed first.",
        },
        {
          title: "4. Sound, Non-Asbestos Roof",
          desc: "Supports safe CPAC concrete tiles, metal sheet, and ceramic roofs with ~15–18 sqm of unshaded area.",
        },
      ],
    },
    stepsSection: {
      eyebrow: "Installation Process",
      title: "4 Steps from Pre-Check to Grid Connection",
      items: [
        {
          step: "01",
          title: "1-Minute Photo Pre-Check",
          desc: "Upload 3 photos on this page or via LINE OA with zero paperwork and zero upfront fee.",
        },
        {
          step: "02",
          title: "Engineer Review & Quota Lock",
          desc: "Our engineers verify your roof and breaker panel and assist in reserving your official PEA or MEA quota.",
        },
        {
          step: "03",
          title: "1-Day Installation & Engineer Sign-Off",
          desc: "Our local team completes leak-free installation with inspection and sign-off by a licensed Thai engineer.",
        },
        {
          step: "04",
          title: "Free Smart Meter Swap & Grid Connection",
          desc: "PEA or MEA installs a bi-directional Smart Meter and activates grid connection so you start saving right away.",
        },
      ],
    },
    referralSection: {
      badge: "Neighbor Referral Program",
      title: "Refer Neighbors & Earn 2,000 THB per Connected Home",
      desc: "Share your randomized link below and message your code to our LINE OA to receive 2,000 THB per home after grid connection.",
      inputPlaceholder: "Random code or custom alias without phone number",
      randomBtn: "Randomize",
      phonePrivacyWarning: "For your privacy, please use a random code or alias instead of your mobile number.",
      generateLabel: "Your Referral Link:",
      copyLinkBtn: "Copy Referral Link",
      shareLineBtn: "Share on LINE",
      complianceNote:
        "The 2,000 THB/home promotional referral reward is paid by Colasola strictly after the referred household completes official grid connection with PEA or MEA.",
    },
    faqsSection: {
      eyebrow: "Frequently Asked Questions",
      title: "Common Questions About the 0-THB 3kW Subsidy",
      items: [
        {
          q: "Is it really 0 THB out-of-pocket without taking a bank loan or advancing cash?",
          a: "Yes, our 75,000 THB 3kW turnkey package sits within the direct government-to-installer subsidy cap, so eligible homeowners pay 0 THB with no loan, cash advance, or cash rebate.",
        },
        {
          q: "Is uploading my Thai National ID card photo safe?",
          a: "Yes, HTML5 Canvas in your browser burns a diagonal anti-theft watermark with today's date onto the photo before upload, so unwatermarked raw ID images never leave your phone.",
        },
        {
          q: "Can I upgrade to a larger 5kW or 10kW solar system?",
          a: "Yes, the program covers 3kW–10kW residential systems; choosing 5kW–10kW still applies the full government subsidy cap while you pay only the remaining balance or use low-interest state bank financing.",
        },
        {
          q: "What if the electricity bill is under a family member's or previous owner's name?",
          a: "If the meter is registered under a Thai spouse or family member, apply directly with their Thai ID card; if it lists a previous owner, transfer the meter name at PEA or MEA first.",
        },
        {
          q: "Will my home lose power on cloudy days or at night?",
          a: "No, your grid-tied system uses free solar electricity first during sunny hours, sells surplus at 2.20 THB/kWh, and draws grid power seamlessly whenever sunlight is low or at night.",
        },
      ],
    },
    stickyBar: {
      label: "3kW Solar, 0 THB Out-of-Pocket",
      sub: "First 10,000 homes quota, 1-min free pre-check",
      cta: "Check Eligibility Free in 1 Min",
    },
    calculator: {
      title: "Estimate Your Electricity Bill Savings",
      billLabel: "Monthly Electricity Bill",
      monthlyResultLabel: "Estimated Monthly Savings",
      yearlyResultLabel: "Annual Savings",
      unitThb: "THB",
      disclaimer: "Estimate only, subject to actual electricity usage",
      ctaBtn: "Check Eligibility Free",
    },
  },

  zh: {
    meta: {
      title:
        "3kW 家用光伏 0 元免费装 - ColaSola 泰国民间光伏补贴项目",
      description:
        "3kW 家用光伏 0 元免费装，不用贷款、不用掏现金。支持网页直传本地防盗水印与 LINE OA 扫码 1 分钟免费查资格。",
    },
    hero: {
      policyTag: "2026年12月泰国内阁最新民间光伏补贴项目",
      deadlineTag: "报名延期至 2027年3月31日，首批限量 10,000 户名额",
      h1: "3kW 家用光伏 0 元免费装！不用贷款、不用掏现金",
      h2: "市场价值 89,000 泰铢，项目专属活动价仅需 75,000 泰铢（政府补贴全额覆盖），您实际自付 0 泰铢",
      ctaPrimary: "1 分钟免费查资格",
      ctaLine: "LINE OA 扫码直传预审",
      noPaperNote: "无需注册登录，不收纸质材料，身份证本地自动加防盗水印",
      trustBadges: [
        {
          tag: "省钱创收",
          text: "每月预计节省及卖电创收约 1,000 泰铢，首批限量 10,000 户名额",
        },
        {
          tag: "售后保障",
          text: "前 3 年每年免费洗板 1 次并赠送 3 年火灾险，泰国注册工程师签字验收",
        },
        {
          tag: "裂变激励",
          text: "老带新推荐邻居完成并网通电后，每户享 2,000 泰铢推广答谢金",
        },
      ],
    },
    valueBreakdown: {
      eyebrow: "为什么实际自付是 0 泰铢",
      title: "透明价格拆解：政府补贴直付安装商，业主零垫资",
      subtitle:
        "根据泰国内阁最新决议，3kW 档位由政府直接向合规注册安装商结算补贴款，业主无需办贷款或掏现金垫付。",
      rows: [
        {
          label: "ColaSola 3kW 全包套餐市场标准价",
          sub: "Tier-1 单晶组件、智能 Wi-Fi 逆变器、支架辅材、防雷配电箱与并网申报",
          amount: "89,000 泰铢",
          highlight: "strike",
        },
        {
          label: "民间光伏补贴项目专属活动价",
          sub: "包工包料全套交付、泰国注册工程师签字验收与 3 年维保保险",
          amount: "75,000 泰铢",
        },
        {
          label: "泰国政府光伏补贴全额覆盖",
          sub: "适用 3kW 档位，由政府直接向合规安装商结算",
          amount: "- 75,000 泰铢",
          highlight: "subsidy",
        },
        {
          label: "您实际需自付的差额现金",
          sub: "不用办银行贷款，不用自己先垫钱",
          amount: "0 泰铢",
          highlight: "zero",
        },
      ],
      includedTitle: "3kW 套餐全包清单",
      includedItems: [
        "一线 Tier-1 高效单晶光伏板与智能联网逆变器，支持手机 App 实时查看发电量",
        "免费更换电力局双向智能电表，余电按 2.20 泰铢/度卖回电网，享 10 年官方购电协议",
        "ColaSola 团队全程代办 PEA 与 MEA 并网申请与审批手续",
        "泰国持牌注册工程师现场结构安全核验与官方签字验收",
        "前 3 年每年免费上门清洗光伏板 1 次，并赠送 3 年房屋光伏火灾责任险",
      ],
      policyHighlights: [
        {
          title: "月均发电约 ~360 度",
          desc: "白天优先供家里空调与家电免费使用，余电按 2.20 泰铢/度自动卖给电力局，每月综合收益约 ~1,000 泰铢。",
        },
        {
          title: "支持 PEA 与 MEA 双电网辖区",
          desc: "地方电力局与首都电力局辖区内的居民住宅均可在线查资格锁名额。",
        },
        {
          title: "支持升级 5kW–10kW 系统",
          desc: "白天空调负载较大的别墅可选择 5kW–10kW，同样享受政府最高补贴额度抵扣，仅需补差价。",
        },
      ],
    },
    precheck: {
      sectionEyebrow: "在线资格预审",
      sectionTitle: "1 分钟免费查资格",
      sectionDesc:
        "直接在网页上传 3 项照片并由本地自动添加防盗水印，或扫码通过 LINE 聊天框发送照片。",
      tabWeb: "网页上传预审",
      tabLine: "LINE 扫码发图",
      refAppliedLabel: "已绑定推荐码：",
      formTitle: "网页端直接上传预审",
      formSubtitle: "前端自动压缩图片，在泰国移动网络下也能快速提交。",
      phoneLabel: "联系人泰国手机号",
      phonePlaceholder: "请输入泰国 10 位手机号，如 081-234-5678",
      phoneError: "请输入正确的泰国 10 位手机号码",
      lineIdLabel: "LINE ID",
      lineIdOptional: "选填",
      lineIdPlaceholder: "选填您的 LINE ID",
      uploadsTitle: "请拍照或上传以下 3 项照片",
      retakeBtn: "重拍",
      zoomBtn: "查看预览",
      addSecondPhotoBtn: "添加第 2 张照片",
      removePhotoBtn: "移除",
      processingImg: "正在本地压缩与处理图片...",
      compressedBadge: "已智能压缩",
      watermarkedBadge: "已加本地防盗水印",
      slots: {
        bill: {
          step: "第 1 项 近期电费账单",
          title: "近期电费账单照片",
          hint: "请清晰拍到 CA 用电户号及 Type 1 居民住宅电表类别。",
          cta: "上传电费账单",
        },
        idCard: {
          step: "第 2 项 户主身份证正面",
          title: "泰籍户主身份证正面照片",
          hint: "户主姓名需与电费单一致，浏览器将在本地自动添加泰文斜向防盗水印后再上传。",
          securityTag: "浏览器本地打水印，无水印原图绝不上传",
          cta: "上传户主身份证",
        },
        roof: {
          step: "第 3 项 屋顶与配电箱照片",
          title: "屋顶全景与室内配电箱照片",
          hint: "支持选 1–2 张，展示非老旧石棉瓦的屋顶全景及配电箱内部开关。",
          cta: "上传屋顶与配电箱照片",
        },
      },
      pdpaTextTh:
        "ข้าพเจ้ายินยอมให้ Colasola ใช้ข้อมูลเพื่อตรวจสอบสิทธิ์โครงการโซลาร์ภาคประชาชนเท่านั้น",
      pdpaSubNote:
        "本人同意 Colasola 仅将上述资料用于泰国民间光伏补贴项目资格预审，并受泰国 PDPA 个人数据保护法保护。",
      missingPhotosError: "请先上传完整 3 项照片后再点击提交预审",
      submitError:
        "提交未成功，我们尚未收到您的资料，请检查网络后重试或改用 LINE OA 发送照片。",
      submitBtn: "提交 0 元安装资格预审",
      submittingBtn: "正在加密压缩并提交...",
      privacyFooter:
        "严格遵循泰国 PDPA 个人隐私法规，身份证防盗水印均在手机本地浏览器完成合成。",
      lineCard: {
        badge: "LINE 官方号通道",
        title: "LINE 官方号扫码直传预审",
        subtitle: "扫码添加官方 LINE 好友，直接在聊天框发送 3 项照片即可完成预审。",
        qrCaption: "使用手机 LINE 扫描二维码添加 ColaSola 官方号",
        qrPlaceholderTip: "电脑端可直接扫码，手机端点击下方按钮唤起 LINE",
        steps: [
          {
            num: "1",
            title: "扫码添加 LINE 官方好友",
            desc: "扫描上方二维码或点击按钮添加 ColaSola 官方账号。",
          },
          {
            num: "2",
            title: "在聊天框发送 3 项照片",
            desc: "发送近期电费单、户主身份证正面、屋顶与配电箱照片。",
          },
          {
            num: "3",
            title: "接收资格预审回复",
            desc: "工作人员快速确认补贴名额资格并安排免费工程排期。",
          },
        ],
        addBtn: "打开 LINE 添加好友发图",
        handleLabel: "LINE 官方号：",
      },
      receipt: {
        badge: "预审资料提交成功",
        title: "已生成您的专属资格预审单",
        subtitle:
          "我们已收到您的预审材料，请点击下方按钮绑定 LINE 以接收审核通过通知与并网排期。",
        orderNoLabel: "您的预审单号",
        copyBtn: "复制单号",
        copiedBtn: "已复制",
        watermarkVerified: "身份证已在本地叠加防盗用水印与今日日期",
        nextStepTip: "点击下方按钮跳转 LINE 后，将预审单号发到聊天框即可绑定进度通知。",
        bindLineBtn: "绑定 LINE 接收审核结果与并网进度通知",
        referralBoxTitle: "推荐邻居每户享 2,000 泰铢答谢金",
        referralBoxDesc:
          "复制专属推荐链接发给同小区邻居，邻居完成并网通电后即享每户 2,000 泰铢推广答谢金。",
        copyRefLinkBtn: "复制专属推荐链接",
        closeBtn: "返回页面",
      },
    },
    eligibility: {
      eyebrow: "资格条件自查",
      title: "哪些家庭符合 3kW 光伏 0 元安装资格",
      subtitle: "只需满足泰国地方电力局或首都电力局规定的 4 项基础条件即可申请。",
      items: [
        {
          title: "1. 泰国籍自然人户主",
          desc: "申请人须持有泰国身份证，每户居民电表限享 1 个补贴名额。",
        },
        {
          title: "2. Type 1 居民住宅电表",
          desc: "电费账单上的用电类别须为 Type 1 居民住宅用电，不含公寓、临时施工电表及商业电表。",
        },
        {
          title: "3. 身份证与电费单户名一致",
          desc: "申请人泰国身份证姓名须与电费账单登记户名一致，不一致者可先在电力局办理更名。",
        },
        {
          title: "4. 屋顶结构完好且非石棉瓦",
          desc: "水泥瓦、彩钢瓦、现代陶瓦等稳固屋面均可安装，仅需约 15–18 平方米无严重遮挡面积。",
        },
      ],
    },
    stepsSection: {
      eyebrow: "一站式交付流程",
      title: "从 1 分钟预审到并网发电共 4 步",
      items: [
        {
          step: "01",
          title: "1 分钟拍照预审",
          desc: "通过网页上传或 LINE 发送 3 项照片，无需注册登录与纸质材料。",
        },
        {
          step: "02",
          title: "工程师核验与补贴名额锁定",
          desc: "审核屋顶与配电条件，协助在电力局官方系统锁定首批 10,000 户补贴配额。",
        },
        {
          step: "03",
          title: "1 天标准化施工与工程师签字",
          desc: "专业团队完成无损防水安装，并由泰国持牌注册工程师签字验收。",
        },
        {
          step: "04",
          title: "免费换智能电表并正式并网",
          desc: "电力局免费更换双向智能电表完成并网通电，立即开始节省电费。",
        },
      ],
    },
    referralSection: {
      badge: "老带新邻里推荐计划",
      title: "推荐邻居免费装光伏，并网后每户享 2,000 泰铢答谢金",
      desc: "复制脱敏随机推荐链接发给邻居并将编号发至官方 LINE 报备，邻居完成并网通电后每户发放 2,000 泰铢答谢金。",
      inputPlaceholder: "随机推荐编号或自定义代号，请勿直接填手机号",
      randomBtn: "换个随机码",
      phonePrivacyWarning: "为防止转发时泄露私人号码，请使用随机编号或英文代号，勿填入手机号。",
      generateLabel: "您的专属推荐链接：",
      copyLinkBtn: "复制推荐链接",
      shareLineBtn: "直接转发到 LINE",
      complianceNote:
        "老带新推荐每户 2,000 泰铢推广答谢金由 Colasola 提供，严格锁定在被推荐家庭完成电力局正式并网通电验收后发放。",
    },
    faqsSection: {
      eyebrow: "常见问题解答",
      title: "关于泰国 3kW 零自付光伏补贴的核心疑问",
      items: [
        {
          q: "真的不用办贷款、不用自己先掏现金垫付吗？",
          a: "是的，我们的 3kW 套餐活动全包价 75,000 泰铢在政府最高补贴额度内并由政府直接结算给合规安装商，您实际自付 0 泰铢，无需贷款或垫资，也并非个人现金返现。",
        },
        {
          q: "在网页上传户主身份证正面照片安全吗？会被挪用吗？",
          a: "安全，选择身份证照片的瞬间，手机本地浏览器会通过 HTML5 Canvas 直接叠加上泰文斜向防盗水印与当天日期后再上传，无水印原图不会离开您的手机。",
        },
        {
          q: "如果我家白天开很多空调，想装 5kW 或 10kW 可以吗？",
          a: "可以，政策覆盖 3kW–10kW 户用屋顶系统，升级 5kW–10kW 依然享受政府最高补贴额度抵扣，只需支付超出差额或申请泰国国有银行低息绿色贷款。",
        },
        {
          q: "如果电费单上的名字是家人或者前房主的怎么办？",
          a: "若电费单户主是泰籍配偶或家人，直接使用该户主的泰国身份证拍照预审即可；若是前房主姓名，请先在电力局办理电表更名后再申报。",
        },
        {
          q: "阴雨天或者晚上没有太阳的时候，家里会断电吗？",
          a: "不会，并网系统在白天优先消耗免费光伏电并将余电按 2.20 泰铢/度自动卖入电网，光照不足或夜晚时电网自动无缝补充电力。",
        },
      ],
    },
    stickyBar: {
      label: "3kW 光伏 0 泰铢免费装",
      sub: "首批限量 10,000 户，免费查资格",
      cta: "1 分钟免费查资格",
    },
    calculator: {
      title: "估算您的电费节省金额",
      billLabel: "每月电费",
      monthlyResultLabel: "预计每月节省",
      yearlyResultLabel: "一年节省",
      unitThb: "泰铢",
      disclaimer: "估算，以实际用电为准",
      ctaBtn: "免费查资格",
    },
  },
};
