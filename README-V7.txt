MASSDYNA v7 — Corporate Navy / Leaf / Gold (ธ.ค. 2026)
ใช้โครงสร้างและรูปใหม่จาก v6 (header แคปซูล, ticker, โปสเตอร์/รูปใหม่) แต่เปลี่ยนพาเล็ตสีรุ้ง-พาสเทลเป็นโทนองค์กร
- assets/css/corp.css (แทน y2k.css) : พาเล็ตใหม่ทั้งหมด
- สีหลัก  Navy #0F2942 = วิศวกรรม/เครื่องจักร ความน่าเชื่อถือ
- สีรอง   Leaf #699E3C = สิ่งแวดล้อม CiviO / BCG
- สีเน้น  Gold #C7AB59 = ปุ่ม CTA และรายละเอียดพรีเมียม
- สีเสริมประจำสินค้า: CiviO เขียว, Conveyor ทอง, Machinery น้ำเงินเหล็ก, KAIBIN เขียวน้ำทะเล, 3D เทาเหล็ก
ก่อนขึ้นเว็บจริง: python3 set_domain.py https://โดเมนจริง และโหลดรูปที่ยังดึงจาก massdyna.com มาเก็บใน assets/images/

หน้า services.html: ลบรูปซ้ำ — การ์ด 01–04 และกล่อง Support ใช้ภาพประกอบเวกเตอร์ใหม่ (assets/images/svc-*.svg) ในสีแบรนด์ เหลือรูปถ่ายอย่างละ 1 ครั้ง

--- อัปเดตล่าสุด: เปลี่ยนภาพและชื่อผลิตภัณฑ์ ---
- ภาพเครื่อง CiviO: assets/images/civio-cv500.jpg (แทนไฟล์ .png เดิม), thumb-civio.jpg
- โปสเตอร์ CiviO: assets/images/civio-poster.jpg
- ชื่อใหม่: "เครื่องกำจัดขยะเศษอาหาร CiviO" และ "ถังขยะคัดแยกอัจฉริยะ KAIBIN" (ทุกหน้า รวมเมนู/ฟุตเตอร์/แท็บผลิตภัณฑ์)
- หน้าแรก: ช่องสินค้าใหญ่สลับอัตโนมัติทุก 5 วินาที (แก้เวลาได้ที่ data-interval="5000" ใน index.html) ไฟล์: assets/js/home-products.js
