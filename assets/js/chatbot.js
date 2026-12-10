/* MASSDYNA — Floating Chatbot "น้องไดน่า"
   - สร้าง UI เองทั้งหมด (ไม่ต้องแก้ HTML นอกจากใส่ <link> + <script>)
   - บอทแบบเลือกตัวเลือก (quick replies) + พิมพ์ข้อความ (จับคีย์เวิร์ด)
   - ปุ่ม LINE เดิม (#lineFab) ยังอยู่ครบ ปุ่มนี้ลอยเหนือปุ่ม LINE
   แก้เนื้อหาคำตอบได้ที่ตัวแปร FLOWS ด้านล่าง */
(function () {
  'use strict';
  if (window.__mdcb) return;
  window.__mdcb = 1;

  /* ───────── ข้อมูลติดต่อ ───────── */
  var LINE_URL = 'https://line.me/R/ti/p/%40939qpgpx';
  var MAP_URL = 'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('CIVIO CO., LTD. 935/168 ซอยลาดพร้าว 101 แขวงคลองเจ้าคุณสิงห์ เขตวังทองหลาง กรุงเทพฯ 10310');
  var MAIL = 'mailto:civioteam@massdyna.com?subject=' + encodeURIComponent('สอบถามจากเว็บไซต์ MASSDYNA');

  var LINE_SVG = '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="3" y="6" width="42" height="31" rx="15" fill="#fff"/><path fill="#fff" d="M17 35l-3 8 10-7z"/><g fill="#06C755"><path d="M13.8 17.5h1.7v7.6h3.6v1.5h-5.3zM20.4 17.5h1.7v9.1h-1.7zM23.9 17.5h1.7l3.5 5.2v-5.2h1.7v9.1h-1.6l-3.6-5.3v5.3h-1.7zM32.2 17.5h5.3V19h-3.6v1.8h3.4v1.5h-3.4v1.8h3.6v1.5h-5.3z"/></g></svg>';
  var ICON = {
    chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M12 3C6.9 3 3 6.5 3 11c0 2.3 1 4.3 2.7 5.8L5 20.5c-.1.5.4.9.9.7l3.6-1.6c.8.2 1.6.3 2.5.3 5.1 0 9-3.5 9-8s-3.900-8-9-8z"/><circle cx="8.500" cy="11" r="1.300" fill="#0F2942"/><circle cx="12" cy="11" r="1.300" fill="#0F2942"/><circle cx="15.500" cy="11" r="1.300" fill="#0F2942"/></svg>',
    bot: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3v4" stroke="#0F2942" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="3" r="2" fill="#C7AB59"/><rect x="5" y="7" width="22" height="18" rx="7" fill="#fff"/><rect x="8" y="10.500" width="16" height="11" rx="5" fill="#0F2942"/><circle cx="12.500" cy="16" r="2.100" fill="#9ccf6c"/><circle cx="19.500" cy="16" r="2.100" fill="#9ccf6c"/><path d="M5 15H3.500M27 15h1.500" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
    send: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3.400 20.400l17.400-7.800c.8-.4.800-1.600 0-2L3.400 2.800c-.7-.3-1.500.2-1.400 1l.9 6.100c.1.500.5.900 1 1l8.100 1.100-8.100 1.100c-.5.100-.9.500-1 1l-.9 6.100c-.1.800.7 1.300 1.400 1z"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/></svg>',
    redo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.500-5.800" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/><path d="M20 3.500v4.800h-4.800" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  /* ───────── เนื้อหาบทสนทนา ─────────
     say   : ข้อความของบอท (string | {n:'หมายเหตุตัวเล็ก'}), **ตัวหนา** ได้
     links : การ์ดลิงก์ {i:ไอคอน, t:หัวข้อ, s:คำอธิบาย, h:URL, x:เปิดแท็บใหม่, line:true}
     chips : ตัวเลือกต่อไป [id, ป้ายปุ่ม, 'back'|'cta']
     menu  : true = แสดงเมนูหลัก 8 หัวข้อ */
  var CONTACT_LINKS = [
    { i: '📱', t: 'โทรมือถือ 086-351-7534', s: 'สอบถามผลิตภัณฑ์ (CiViO Team)', h: 'tel:0863517534' },
    { i: '☎️', t: 'โทรสำนักงาน 02-136-1950', s: 'บริษัท แมสไดน่า จำกัด', h: 'tel:021361950' },
    { line: true, t: 'LINE Official', s: '@939qpgpx · แชทกับทีมงาน', h: LINE_URL, x: 1 },
    { i: '✉️', t: 'civioteam@massdyna.com', s: 'ส่งอีเมลหาทีมงาน', h: MAIL }
  ];

  var FLOWS = {
    greet: {
      say: ['สวัสดีครับ 👋 ผม**น้องไดน่า** ผู้ช่วยอัตโนมัติของ MASSDYNA', 'วันนี้สนใจเรื่องไหนครับ? เลือกหัวข้อด้านล่าง หรือพิมพ์ถามได้เลย'],
      menu: true
    },
    menu: { say: ['ได้เลยครับ อยากทราบเรื่องไหนต่อ?'], menu: true },

    /* ── CiviO ── */
    civio: {
      say: [
        '**เครื่องกำจัดขยะเศษอาหาร CiviO** จัดการเศษอาหารตั้งแต่ต้นทาง เปลี่ยนเป็นสารปรับปรุงดินภายในประมาณ 24 ชั่วโมง*',
        '✔ ลดปริมาณเศษอาหาร 80–90%*\n✔ มี 9 รุ่น รองรับ 15–1,000 กก./วัน\n✔ ตัวเครื่องสแตนเลส SUS 304\n✔ ควบคุมด้วย PLC + ทัชสกรีน + IoT',
        { n: '*ตัวเลขจากสื่อประชาสัมพันธ์ CiviO ผลจริงขึ้นอยู่กับชนิดและสภาพของเศษอาหารและการใช้งาน' }
      ],
      links: [
        { i: '🌿', t: 'ดูรายละเอียด CiviO', s: 'หน้าผลิตภัณฑ์', h: 'civio.html' },
        { i: '📏', t: 'ดูขนาดทุกรุ่น', s: '15–1,000 กก./วัน', h: 'civio.html#sizes' }
      ],
      chips: [['civio_how', 'ทำงานอย่างไร'], ['civio_model', 'เลือกรุ่นอย่างไร'], ['quote', 'ขอใบเสนอราคา', 'cta'], ['menu', '← เมนูหลัก', 'back']]
    },
    civio_how: {
      say: [
        '**ขั้นตอนการทำงานของ CiviO**\n1) บดสับเศษอาหารให้เล็กลงภายในเครื่อง\n2) จุลินทรีย์ช่วยย่อยสลาย (ระบบ Compost เติมจุลินทรีย์เพียงครั้งเดียว)\n3) เซ็นเซอร์ควบคุมอุณหภูมิและความชื้นในห้องย่อยสลาย โดยใช้ความร้อนราว 70°C\n4) ได้สารปรับปรุงดินภายในประมาณ 24 ชั่วโมง*',
        { n: '*ผลจริงขึ้นอยู่กับชนิดและสภาพของเศษอาหารและการใช้งาน' }
      ],
      links: [{ i: '⚙️', t: 'ดูขั้นตอนบนหน้าเว็บ', s: 'วิธีใช้งานและข้อมูลเครื่อง', h: 'civio.html#howto' }],
      chips: [['civio_model', 'เลือกรุ่นอย่างไร'], ['quote', 'ขอใบเสนอราคา', 'cta'], ['civio', '← กลับ CiviO', 'back'], ['menu', 'เมนูหลัก', 'back']]
    },
    civio_model: {
      say: [
        'เลือกรุ่นตาม**ปริมาณเศษอาหารต่อวัน** ครับ CiviO มีทั้งหมด 9 รุ่น ตั้งแต่ 15 ถึง 1,000 กก./วัน',
        'แจ้งปริมาณเศษอาหารต่อวันและสถานที่ติดตั้ง (เช่น ร้านอาหาร โรงอาหาร หรือหน่วยงาน) ทีมงานจะช่วยแนะนำรุ่นที่เหมาะให้ครับ'
      ],
      links: [{ i: '📏', t: 'ดูขนาดทุกรุ่น', s: 'เปรียบเทียบรุ่นบนหน้าเว็บ', h: 'civio.html#sizes' }],
      chips: [['quote', 'ปรึกษาทีมงาน', 'cta'], ['civio', '← กลับ CiviO', 'back'], ['menu', 'เมนูหลัก', 'back']]
    },

    /* ── KAIBIN ── */
    kaibin: {
      say: [
        '**ถังขยะคัดแยกอัจฉริยะ KAIBIN** ช่วยคัดแยกขยะตั้งแต่จุดทิ้ง ด้วยกล้อง AI ตรวจจับประเภทขยะ แล้วส่งเข้าช่องรองรับภายในเครื่อง 4 ช่อง',
        'องค์ประกอบหลัก: กล้อง AI · หน้าจอควบคุม · ถาดเอียงอัตโนมัติ · ถังรองรับ 4 ช่อง · โครงสร้างสเตนเลส',
        { n: 'ประเภทขยะที่รองรับและวิธีใช้งานจริง ควรให้ทีมงานสาธิตและยืนยันก่อนใช้งานครับ' }
      ],
      links: [{ i: '♻️', t: 'ดูรายละเอียด KAIBIN', s: 'หน้าผลิตภัณฑ์', h: 'kaibin.html' }],
      chips: [['kaibin_how', 'ใช้งานอย่างไร'], ['quote', 'ขอสาธิต / ใบเสนอราคา', 'cta'], ['menu', '← เมนูหลัก', 'back']]
    },
    kaibin_how: {
      say: ['**4 ขั้นตอนการใช้งาน KAIBIN**\n1) นำขยะเข้าจุดรับ ใส่ทีละชิ้นตามวิธีที่บริษัทแนะนำ\n2) กล้อง AI ตรวจสอบประเภทขยะ\n3) ถาดเอียงอัตโนมัติส่งขยะไปยังช่องที่ระบบกำหนด\n4) ขยะถูกแยกลงถัง 4 ช่อง เพื่อนำไปจัดการต่อ'],
      chips: [['quote', 'ขอสาธิต / ใบเสนอราคา', 'cta'], ['kaibin', '← กลับ KAIBIN', 'back'], ['menu', 'เมนูหลัก', 'back']]
    },

    /* ── Conveyor ── */
    conveyor: {
      say: [
        '**Flexible Conveyor** สายพานลำเลียงที่โค้งงอได้อิสระทั้งแนวตั้งและแนวนอน ติดตั้งง่ายและรวดเร็ว เหมาะกับสายการผลิตที่ต้องปรับเส้นทางได้',
        '✔ โครงสร้าง Frame Aluminum หรือ Stainless Steel\n✔ สายพานพลาสติก POM ทนการสึกกร่อน ทำงานเสียงเบา\n✔ รองรับ chain หลายประเภท'
      ],
      links: [{ i: '🏭', t: 'ดูรายละเอียด Conveyor', s: 'หน้าผลิตภัณฑ์', h: 'conveyor.html' }],
      chips: [['conveyor_chain', 'มี chain แบบไหนบ้าง'], ['quote', 'ขอใบเสนอราคา', 'cta'], ['menu', '← เมนูหลัก', 'back']]
    },
    conveyor_chain: {
      say: ['**รูปแบบ chain ที่รองรับ**\n1) Cleated chain\n2) Roller chain\n3) Roller top chain\n4) Side gripping\n5) Chain for attachments\n6) Flocked chain\n7) Steel top chain\n8) Chain with adhesive surface\n9) Plain chain', 'บอกลักษณะชิ้นงานและพื้นที่ติดตั้ง ทีมงานจะช่วยแนะนำแบบที่เหมาะครับ'],
      chips: [['quote', 'ปรึกษาทีมงาน', 'cta'], ['conveyor', '← กลับ Conveyor', 'back'], ['menu', 'เมนูหลัก', 'back']]
    },

    /* ── ACG ── */
    machinery: {
      say: [
        '**เครื่องจักรอุตสาหกรรมยา** — แมสไดน่าเป็นตัวแทนจำหน่ายอย่างเป็นทางการของ ACG ประเทศอินเดีย',
        'ครอบคลุมกระบวนการผลิตยา Solid Dosage ตั้งแต่การผสม ทำแกรนูล อัดเม็ด บรรจุแคปซูล บรรจุแผงยา ไปจนถึงตรวจสอบคุณภาพและท้ายไลน์ผลิต'
      ],
      links: [{ i: '💊', t: 'ดูรายละเอียดเครื่องจักร', s: 'ACG Solid Dosage Solutions', h: 'machinery.html' }],
      chips: [['machinery_list', 'มีเครื่องอะไรบ้าง'], ['quote', 'ขอใบเสนอราคา', 'cta'], ['menu', '← เมนูหลัก', 'back']]
    },
    machinery_list: {
      say: ['**เครื่องจักรที่จำหน่าย (ACG)**\n• เครื่องผสมผงยา (Dry Mixing)\n• เครื่องทำแกรนูล (Fluid Bed Dryer)\n• เครื่องผสมแบบเปียก (High Shear Mixer)\n• เครื่องตอกเม็ดยา (Tablet Press)\n• เครื่องแพ็คแผงยา (Blister Pack)\n• เครื่องบรรจุผงยาในแคปซูล (Capsule Filling)\n• เครื่องบรรจุน้ำมันในแคปซูลแข็ง\n• เครื่องบรรจุลงกล่อง (Cartoner)\n• เครื่องชั่งน้ำหนัก (Check Weigher)\n• กล้องตรวจสอบเม็ดและแคปซูลในแผงยา\n• ระบบตรวจสอบย้อนกลับ (Track & Trace)\n• เครื่องจักรท้ายไลน์ผลิต'],
      chips: [['quote', 'ปรึกษาทีมงาน', 'cta'], ['machinery', '← กลับ', 'back'], ['menu', 'เมนูหลัก', 'back']]
    },

    /* ── 3D ── */
    printer: {
      say: [
        '**บริการพิมพ์ชิ้นงาน 3D** รองรับงานต้นแบบ (Prototype) งานออกแบบเฉพาะทาง และผลิตชิ้นส่วนตามแบบและขนาดที่กำหนด',
        'มีระบบเปลี่ยนเส้นวัสดุอัตโนมัติ (Multi-Color) พิมพ์ได้หลายสีในชิ้นเดียว ลดขั้นตอนการประกอบ',
        'ส่งแบบ ขนาด หรือภาพตัวอย่างชิ้นงานให้ทีมงานเพื่อประเมินได้เลยครับ'
      ],
      links: [{ i: '🧊', t: 'ดูรายละเอียดบริการ 3D', s: 'ตัวอย่างชิ้นงานและการพิมพ์หลายสี', h: '3d-printer.html' }],
      chips: [['quote', 'ส่งแบบ / ขอราคา', 'cta'], ['menu', '← เมนูหลัก', 'back']]
    },

    /* ── บริการ ── */
    service: {
      say: [
        '**บริการของแมสไดน่า** ดูแลทั้งก่อนและหลังการขาย',
        '🔧 **ติดตั้ง** เครื่องจักรและสายพาน\n🔍 **ตรวจสอบ** ระบบและให้คำแนะนำ\n🚚 **ย้ายเครื่องจักร** วางแผนและติดตั้งกลับเข้าไลน์ผลิต\n⚙️ **อะไหล่** สายพานและเครื่องจักรที่เกี่ยวข้อง',
        'ทีมช่างรองรับงานทั้งในประเทศและต่างประเทศครับ'
      ],
      links: [{ i: '🛠️', t: 'ดูบริการทั้งหมด', s: 'ก่อนขาย · ติดตั้ง · หลังขาย', h: 'services.html' }],
      chips: [['quote', 'ติดต่อทีมบริการ', 'cta'], ['menu', '← เมนูหลัก', 'back']]
    },

    /* ── เกี่ยวกับ ── */
    about: {
      say: [
        '**บริษัท แมสไดน่า จำกัด** ก่อตั้งเมื่อ พ.ศ. 2555 เชื่อมต่อเทคโนโลยีอุตสาหกรรมและนวัตกรรมเพื่อสิ่งแวดล้อม ตามแนวทาง BCG Economy',
        'ดูแลลูกค้าตั้งแต่ก่อนขาย ติดตั้ง จนถึงบริการหลังการขาย ครอบคลุมอุตสาหกรรมยาและเวชภัณฑ์ ระบบอัตโนมัติ เครื่องจักร และผลิตภัณฑ์เพื่อสิ่งแวดล้อม'
      ],
      links: [{ i: '🏢', t: 'เกี่ยวกับเรา', s: 'เรื่องราวและแนวทางของแมสไดน่า', h: 'about.html' }],
      chips: [['address', 'ที่อยู่ / แผนที่'], ['quote', 'ติดต่อทีมงาน', 'cta'], ['menu', '← เมนูหลัก', 'back']]
    },

    /* ── ติดต่อ ── */
    quote: {
      say: [
        'ยินดีครับ 😊 เพื่อให้ทีมงานเสนอราคาได้ตรงโจทย์ รบกวนแจ้ง\n1) ผลิตภัณฑ์/บริการที่สนใจ\n2) ปริมาณงานหรือพื้นที่ติดตั้ง\n3) ชื่อและเบอร์โทรกลับ',
        'เลือกช่องทางที่สะดวกได้เลยครับ 👇'
      ],
      links: CONTACT_LINKS.concat([{ i: '📝', t: 'ฟอร์มหน้าติดต่อเรา', s: 'กรอกข้อมูลบนเว็บไซต์', h: 'contact.html' }]),
      chips: [['address', 'ที่อยู่ / แผนที่'], ['menu', '← เมนูหลัก', 'back']]
    },
    contact: {
      say: ['ติดต่อทีมงาน MASSDYNA ได้ตามช่องทางนี้เลยครับ 👇'],
      links: CONTACT_LINKS.concat([{ i: '📝', t: 'หน้าติดต่อเรา', s: 'ช่องทางทั้งหมด', h: 'contact.html' }]),
      chips: [['address', 'ที่อยู่ / แผนที่'], ['quote', 'ขอใบเสนอราคา', 'cta'], ['menu', '← เมนูหลัก', 'back']]
    },
    address: {
      say: ['**ที่อยู่**\nCIVIO CO., LTD. (บริษัท ซีวีโอ้ จำกัด)\n935/168 ซอยลาดพร้าว 101 แขวงคลองเจ้าคุณสิงห์ เขตวังทองหลาง กรุงเทพฯ 10310'],
      links: [{ i: '📍', t: 'เปิดแผนที่', s: 'Google Maps', h: MAP_URL, x: 1 }],
      chips: [['contact', 'ช่องทางติดต่อ'], ['menu', '← เมนูหลัก', 'back']]
    },

    hello: { say: ['สวัสดีครับ 😊 ให้น้องไดน่าช่วยเรื่องไหนดีครับ?'], menu: true },
    thanks: { say: ['ยินดีครับ 🙏 ถ้าต้องการข้อมูลเพิ่มเติม เลือกหัวข้อด้านล่างหรือพิมพ์ถามได้เสมอครับ'], menu: true },
    fallback: {
      say: ['ขออภัยครับ น้องไดน่ายังไม่แน่ใจว่าหมายถึงเรื่องไหน 😅', 'ลองเลือกหัวข้อด้านล่าง หรือคุยกับทีมงานโดยตรงได้เลยครับ'],
      links: [CONTACT_LINKS[0], CONTACT_LINKS[2]],
      menu: true
    }
  };

  var MENU = [
    ['civio', '🌿', 'เครื่องกำจัดขยะเศษอาหาร CiviO', '#699E3C'],
    ['kaibin', '♻️', 'ถังขยะอัจฉริยะ KAIBIN', '#2f8f83'],
    ['conveyor', '🏭', 'Flexible Conveyor', '#b8962e'],
    ['machinery', '💊', 'เครื่องจักรอุตสาหกรรมยา ACG', '#1e5a8c'],
    ['printer', '🧊', 'เครื่องพิมพ์ 3D', '#5d6e80'],
    ['service', '🔧', 'บริการติดตั้ง & หลังการขาย', '#0F2942'],
    ['about', '🏢', 'เกี่ยวกับ MASSDYNA', '#4a6b8a'],
    ['quote', '💬', 'ขอใบเสนอราคา / ติดต่อ', '#C7AB59']
  ];

  /* คีย์เวิร์ดสำหรับข้อความที่พิมพ์เอง (ตรวจตามลำดับ) */
  var KEYS = [
    ['thanks', ['ขอบคุณ', 'ขอบใจ', 'thank']],
    ['quote', ['ราคา', 'ใบเสนอ', 'สั่งซื้อ', 'สั่งทำ', 'ซื้อ', 'quotation', 'quote', 'price', 'สาธิต', 'ขอแคตตาล็อก', 'แคตตาล็อก']],
    ['address', ['ที่อยู่', 'แผนที่', 'ที่ตั้ง', 'โชว์รูม', 'showroom', 'อยู่ที่ไหน', 'ไปยังไง', 'map']],
    ['contact', ['ติดต่อ', 'เบอร์', 'โทร', 'อีเมล', 'email', 'mail', 'line', 'ไลน์', 'contact']],
    ['conveyor_chain', ['chain', 'โซ่']],
    ['kaibin', ['kaibin', 'ไคบิน', 'ถังขยะ', 'คัดแยก', 'แยกขยะ', 'กล้อง ai']],
    ['civio_model', ['กี่รุ่น', 'ขนาด', 'รุ่น', 'กก.', 'กิโล']],
    ['civio_how', ['ทำงานอย่างไร', 'ทำงานยังไง', 'จุลินทรีย์', 'compost', 'คอมโพสต์']],
    ['civio', ['civio', 'ซีวีโอ', 'เศษอาหาร', 'ขยะอาหาร', 'ขยะเปียก', 'ปุ๋ย', 'สารปรับปรุงดิน', 'กำจัดขยะ']],
    ['conveyor', ['conveyor', 'คอนเวย์เออร์', 'สายพาน', 'ลำเลียง', 'pom']],
    ['machinery', ['acg', 'เครื่องจักรยา', 'อุตสาหกรรมยา', 'เม็ดยา', 'แคปซูล', 'ตอกเม็ด', 'solid dosage', 'pharma', 'tablet', 'blister', 'เภสัช', 'เวชภัณฑ์']],
    ['printer', ['3d', 'สามมิติ', '3 มิติ', 'พิมพ์', 'ต้นแบบ', 'prototype']],
    ['service', ['ติดตั้ง', 'ซ่อม', 'บริการ', 'อะไหล่', 'ย้ายเครื่อง', 'หลังการขาย', 'ตรวจสอบ', 'บำรุง']],
    ['about', ['เกี่ยวกับ', 'บริษัท', 'ก่อตั้ง', 'about', 'แมสไดน่า', 'massdyna', 'bcg']],
    ['hello', ['สวัสดี', 'หวัดดี', 'hello', 'hi ', 'hey', 'ดีครับ', 'ดีค่ะ', 'เมนู', 'menu']]
  ];

  function route(text) {
    var t = (' ' + text.toLowerCase().trim() + ' ');
    for (var i = 0; i < KEYS.length; i++) {
      var ws = KEYS[i][1];
      for (var j = 0; j < ws.length; j++) if (t.indexOf(ws[j]) > -1) return KEYS[i][0];
    }
    return 'fallback';
  }

  /* ───────── ตัวช่วย DOM ───────── */
  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  }
  function rich(node, text) { // รองรับ **ตัวหนา** แบบปลอดภัย (ใช้ textContent เท่านั้น)
    var parts = String(text).split('**');
    for (var i = 0; i < parts.length; i++) {
      if (!parts[i]) continue;
      if (i % 2) node.appendChild(el('strong', '', parts[i]));
      else node.appendChild(document.createTextNode(parts[i]));
    }
  }
  function sleep(ms, tok) {
    return new Promise(function (res) { setTimeout(function () { res(tok === token); }, ms); });
  }

  /* ───────── สร้าง UI ───────── */
  var launch = el('div', 'mdcb-launch');
  var hint = el('div', 'mdcb-hint');
  hint.setAttribute('role', 'status');
  hint.innerHTML = '<span>สวัสดีครับ 👋 สนใจสินค้าหรือบริการไหน <b>ถามน้องไดน่า</b>ได้เลย</span>';
  var hintX = el('button', 'mdcb-hint-x', '×');
  hintX.type = 'button';
  hintX.setAttribute('aria-label', 'ปิดข้อความทักทาย');
  hint.appendChild(hintX);

  var fab = el('button', 'mdcb-fab');
  fab.type = 'button';
  fab.id = 'mdcbFab';
  fab.setAttribute('aria-label', 'เปิดแชทบอท น้องไดน่า');
  fab.setAttribute('aria-haspopup', 'dialog');
  fab.setAttribute('aria-expanded', 'false');
  fab.innerHTML = '<span class="mdcb-fab-ic">' + ICON.chat + '</span><span class="mdcb-lbl">แชทบอท</span><span class="mdcb-dot" aria-hidden="true"></span>';
  launch.appendChild(hint);
  launch.appendChild(fab);

  var panel = el('div', 'mdcb-panel');
  panel.id = 'mdcbPanel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'แชทบอท น้องไดน่า MASSDYNA');
  panel.setAttribute('aria-modal', 'false');
  panel.tabIndex = -1;
  panel.innerHTML =
    '<div class="mdcb-hd">' +
      '<div class="mdcb-av">' + ICON.bot + '<i></i></div>' +
      '<div class="mdcb-ttl"><strong>น้องไดน่า</strong><span>ผู้ช่วยอัตโนมัติ · MASSDYNA</span></div>' +
      '<div class="mdcb-ha">' +
        '<a class="mdcb-line" href="' + LINE_URL + '" target="_blank" rel="noopener noreferrer" aria-label="คุยกับทีมงานผ่าน LINE Official">' + LINE_SVG + '<span>LINE</span></a>' +
        '<button type="button" class="mdcb-ib" data-act="reset" aria-label="เริ่มบทสนทนาใหม่" title="เริ่มใหม่">' + ICON.redo + '</button>' +
        '<button type="button" class="mdcb-ib" data-act="close" aria-label="ปิดแชท" title="ปิด">' + ICON.x + '</button>' +
      '</div>' +
    '</div>' +
    '<div class="mdcb-log" role="log" aria-live="polite" aria-relevant="additions"></div>' +
    '<div class="mdcb-ft">' +
      '<form class="mdcb-form" autocomplete="off">' +
        '<label class="mdcb-vh" for="mdcbIn">พิมพ์ข้อความถึงน้องไดน่า</label>' +
        '<input id="mdcbIn" class="mdcb-in" type="text" maxlength="200" enterkeyhint="send" placeholder="พิมพ์คำถาม เช่น ราคา, ติดตั้ง, CiviO">' +
        '<button type="submit" class="mdcb-send" aria-label="ส่งข้อความ">' + ICON.send + '</button>' +
      '</form>' +
      '<p class="mdcb-note">บอทตอบด้วยข้อมูลเบื้องต้นจากเว็บไซต์ · โปรดยืนยันรายละเอียดกับทีมงานอีกครั้ง</p>' +
    '</div>';

  var log = panel.querySelector('.mdcb-log');
  var form = panel.querySelector('form');
  var input = panel.querySelector('input');

  /* ───────── พฤติกรรมแชท ───────── */
  var token = 0, started = false, lastBotRow = null;

  var flowStart = null;
  function scrollDown() {
    requestAnimationFrame(function () { log.scrollTop = log.scrollHeight; });
  }
  function settle() { // ถ้าคำตอบยาวกว่าหน้าจอ ให้เลื่อนไปที่ต้นคำตอบ ไม่ใช่ท้ายสุด
    requestAnimationFrame(function () {
      if (flowStart && flowStart.parentNode && log.scrollHeight - flowStart.offsetTop > log.clientHeight) {
        log.scrollTop = Math.max(0, flowStart.offsetTop - 10);
      } else log.scrollTop = log.scrollHeight;
    });
  }
  function clearChips() {
    var c = log.querySelectorAll('.mdcb-chips');
    for (var i = 0; i < c.length; i++) c[i].parentNode.removeChild(c[i]);
  }
  function addUser(text) {
    clearChips();
    var row = el('div', 'mdcb-row me');
    row.appendChild(el('div', 'mdcb-b', text));
    log.appendChild(row);
    lastBotRow = null;
    scrollDown();
  }
  function addBot(msg) {
    var note = typeof msg === 'object';
    var row = el('div', 'mdcb-row bot');
    var mini = el('div', 'mdcb-mini show');
    mini.innerHTML = ICON.bot;
    if (lastBotRow) lastBotRow.querySelector('.mdcb-mini').classList.remove('show');
    var b = el('div', 'mdcb-b' + (note ? ' note' : ''));
    rich(b, note ? msg.n : msg);
    row.appendChild(mini);
    row.appendChild(b);
    log.appendChild(row);
    lastBotRow = row;
    if (!flowStart) flowStart = row;
    scrollDown();
  }
  function typing() {
    var row = el('div', 'mdcb-row bot');
    var mini = el('div', 'mdcb-mini show');
    mini.innerHTML = ICON.bot;
    var b = el('div', 'mdcb-b mdcb-typing');
    b.setAttribute('aria-label', 'น้องไดน่ากำลังพิมพ์');
    b.innerHTML = '<i></i><i></i><i></i>';
    row.appendChild(mini);
    row.appendChild(b);
    log.appendChild(row);
    scrollDown();
    return row;
  }
  function addLinks(list) {
    var wrap = el('div', 'mdcb-links');
    list.forEach(function (l) {
      var a = el('a', 'mdcb-lk');
      a.href = l.h;
      if (l.x) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
      var ic = el('span', 'mdcb-lk-i' + (l.line ? ' line' : ''));
      if (l.line) ic.innerHTML = LINE_SVG; else ic.textContent = l.i;
      var t = el('span', 'mdcb-lk-t');
      t.appendChild(el('b', '', l.t));
      if (l.s) t.appendChild(el('small', '', l.s));
      a.appendChild(ic);
      a.appendChild(t);
      a.appendChild(el('span', 'mdcb-lk-a', '›'));
      wrap.appendChild(a);
    });
    log.appendChild(wrap);
    scrollDown();
  }
  function addChips(f) {
    if (f.menu) {
      var m = el('div', 'mdcb-chips menu');
      MENU.forEach(function (it, i) {
        var c = el('button', 'mdcb-chip' + (it[0] === 'quote' ? ' cta' : ''));
        c.type = 'button';
        c.style.setProperty('--c', it[3]);
        c.appendChild(el('span', 'e', it[1]));
        c.appendChild(el('span', '', it[2]));
        c.addEventListener('click', function () { pick(it[0], it[2]); });
        m.appendChild(c);
      });
      log.appendChild(m);
    }
    if (f.chips) {
      var w = el('div', 'mdcb-chips');
      f.chips.forEach(function (it) {
        var c = el('button', 'mdcb-chip' + (it[2] ? ' ' + it[2] : ''), it[1]);
        c.type = 'button';
        c.addEventListener('click', function () { pick(it[0], it[1].replace(/^←\s*/, '')); });
        w.appendChild(c);
      });
      log.appendChild(w);
    }
    scrollDown();
  }

  async function play(id) {
    var f = FLOWS[id] || FLOWS.fallback;
    var my = ++token;
    flowStart = null;
    for (var i = 0; i < f.say.length; i++) {
      var m = f.say[i];
      var len = (typeof m === 'object' ? m.n : m).length;
      var t = typing();
      var ok = await sleep(Math.min(1100, 380 + len * 5), my);
      if (t.parentNode) t.parentNode.removeChild(t);
      if (!ok) return;
      addBot(m);
    }
    if (f.links) { if (!(await sleep(220, my))) return; addLinks(f.links); }
    if (f.menu || f.chips) { if (!(await sleep(260, my))) return; addChips(f); }
    settle();
  }

  function pick(id, label) { addUser(label); play(id); }

  function start() {
    if (started) return;
    started = true;
    play('greet');
  }
  function reset() {
    token++;
    log.innerHTML = '';
    lastBotRow = null;
    started = false;
    start();
  }

  /* ───────── เปิด/ปิด ───────── */
  var isOpen = false;
  var touch = window.matchMedia && window.matchMedia('(pointer:coarse)').matches;
  function openChat() {
    if (isOpen) return;
    isOpen = true;
    hideHint(true);
    var d = fab.querySelector('.mdcb-dot'); if (d) d.style.display = 'none';
    panel.classList.add('open');
    launch.style.visibility = 'hidden';
    fab.setAttribute('aria-expanded', 'true');
    start();
    setTimeout(function () { (touch ? panel : input).focus({ preventScroll: true }); }, 60);
  }
  function closeChat() {
    if (!isOpen) return;
    isOpen = false;
    panel.classList.remove('open');
    launch.style.visibility = '';
    fab.setAttribute('aria-expanded', 'false');
    fab.focus({ preventScroll: true });
  }

  fab.addEventListener('click', openChat);
  panel.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-act]');
    if (!b) return;
    if (b.getAttribute('data-act') === 'close') closeChat();
    else if (b.getAttribute('data-act') === 'reset') reset();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen) closeChat(); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = input.value.trim();
    if (!v) return;
    input.value = '';
    addUser(v);
    play(route(v));
  });

  /* ───────── ข้อความทักทายเหนือปุ่ม (แสดงครั้งเดียวต่อ session) ───────── */
  var hintTimer, hintHide;
  function hideHint(persist) {
    clearTimeout(hintTimer); clearTimeout(hintHide);
    hint.classList.remove('on');
    if (persist) { try { sessionStorage.setItem('mdcb-hint', '1'); } catch (e) {} }
  }
  var seen = false;
  try { seen = sessionStorage.getItem('mdcb-hint') === '1'; } catch (e) {}
  if (!seen) {
    hintTimer = setTimeout(function () {
      if (isOpen) return;
      hint.classList.add('on');
      hintHide = setTimeout(function () { hideHint(true); }, 9000);
    }, 3500);
  }
  hintX.addEventListener('click', function (e) { e.stopPropagation(); hideHint(true); });
  hint.addEventListener('click', openChat);

  /* ───────── ยกปุ่มหนีฟุตเตอร์ (ทำงานคู่กับ line-fab.js) ───────── */
  var footer = document.querySelector('footer');
  var mq = window.matchMedia('(max-width:640px)');
  function lift() {
    if (!footer || mq.matches) { launch.style.bottom = ''; return; }
    var o = Math.max(0, window.innerHeight - footer.getBoundingClientRect().top);
    o = Math.min(o, window.innerHeight - 230);
    launch.style.bottom = o > 0 ? 'calc(' + o + 'px + 140px + env(safe-area-inset-bottom,0px))' : '';
  }
  window.addEventListener('scroll', lift, { passive: true });
  window.addEventListener('resize', lift);

  function mount() {
    document.body.appendChild(launch);
    document.body.appendChild(panel);
    lift();
  }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
})();
