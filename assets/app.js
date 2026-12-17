{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- status tags ---------- */
const ST = {
  ok:   ['t-ok', 'ทำงานได้จริง (ทดสอบแล้ว)'],
  ui:   ['t-ui', 'พบว่าพัฒนาแล้ว'],
  part: ['t-q',  'พบบางส่วน / ต่างจากเอกสาร'],
  q:    ['t-doc','ยังตรวจสอบไม่ได้'],
  no:   ['t-no', 'ไม่พบในระบบ'],
  inf:  ['t-doc','อนุมานจาก D3']
};
const tag = (k, txt) => `<span class="tag ${ST[k][0]}">${txt || ST[k][1]}</span>`;

/* ---------- 01 problems & concepts ---------- */
const problems = [
  ['แบบฟอร์มกระดาษและการลงนาม', 'ทุกขั้นตอนต้องกรอกแบบฟอร์มและให้อาจารย์ลงนาม นักศึกษาต้องติดต่อขอลายมือชื่อเอง และตรวจสอบสถานะเอกสารด้วยตนเองไม่ได้', 'D1 · D2 · D4 1.1'],
  ['ข้อมูลกระจายใน Excel', 'การบันทึก ปรับปรุง และตรวจสอบสถานะในไฟล์ Excel ซับซ้อน เสี่ยงต่อความคลาดเคลื่อนหรือข้อมูลสูญหาย', 'D1 · D4 1.1'],
  ['ติดตามสถานะได้ยาก', 'ไม่มีเครื่องมือกำหนดรอบ รายละเอียด และกำหนดส่งที่ปรับรายกลุ่ม จึงติดตามได้ยากว่าใครต้องส่งอะไรเมื่อใด', 'D2 ปัญหาปัจจุบัน'],
  ['ค้นหาย้อนหลังยาก', 'การค้นหาประวัติและสรุปผลการดำเนินงานทำได้ยาก เจ้าหน้าที่ต้องสอบถามอาจารย์หรือนักศึกษาทีละรายเมื่อตรวจการส่งเล่ม', 'D2 ส่วนผู้ดูแล · D4 1.1'],
  ['ไม่มีแจ้งเตือนกำหนดส่ง', 'นักศึกษาเสี่ยงต่อการส่งงานล่าช้า สอดคล้องกับงานวิจัยที่พบว่าการขาดศูนย์กลางข้อมูลและการแจ้งเตือนทำให้ส่งงานล่าช้า (สมยศ โกรัมย์, 2564)', 'D1 · D2'],
  ['ผลตรวจสองฝ่ายและคะแนนคำนวณเอง', 'อาจารย์ที่ปรึกษาและอาจารย์ผู้สอนตรวจแยกกัน มีการแก้ผลภายหลัง และคะแนนต้องคำนวณจากจำนวนหัวข้อที่ต่างกันในแต่ละกลุ่ม', 'D2 · D4 1.1'],
  ['กรณีพิเศษไม่มีบันทึกที่ตรวจสอบได้', 'การเปลี่ยนหัวข้อหรือที่ปรึกษา การอนุมัติให้สอบหรืออนุมัติเกรดก่อนส่งงานครบ ไม่มีสถานะที่ตรวจสอบได้ จึงไม่รู้ว่ายังค้างงานใด', 'D2 · D4 1.1']
];
$('#problems').innerHTML = problems.map(p => `<div class="card"><h4>${p[0]}</h4><p>${p[1]}</p><div class="src">${p[2]}</div></div>`).join('');

const concepts = [
  ['Content Management System (CMS)', 'จัดการเนื้อหาและขั้นตอนอนุมัติของโครงงาน: ชนิดเนื้อหา (โครงงาน รอบส่งงาน งานที่ส่ง แบบเสนอ คำร้อง เล่ม) · Workflow · Versioning · สิทธิ์ตามบทบาท'],
  ['Learning Analytics (LA)', 'นำข้อมูลการส่งงาน ผลตรวจ และคะแนนในระบบ ผ่าน 4 กระบวนการ Data Collection → Diagnosis → Prediction → Dashboard & Intervention เพื่อจำแนกกลุ่มเสี่ยง'],
  ['Centralized Database', 'ฐานข้อมูลเชิงสัมพันธ์ 37 ตาราง มี projects เป็นแกน ทุกขั้นตอนเก็บทุกฉบับและทุกผลพิจารณา ข้อมูลมีแหล่งที่มาเดียวและเป็นข้อมูลต้นทางของ LA'],
  ['Digital Workflow', 'ส่งเรื่องไปยังผู้ตรวจหรือผู้อนุมัติลำดับถัดไปอัตโนมัติ ติดตามสถานะได้ตลอดเวลา (ธีรวัฒน์ เสนะโห, 2564) ผ่าน current_stage และการแจ้งเตือน 21 ชนิด'],
  ['Dashboard & Data Visualization', 'Dashboard แยกตามบทบาทและหน้าที่: นักศึกษา · อาจารย์ผู้สอน · อาจารย์ที่ปรึกษา · หัวหน้าภาควิชา · ผู้ดูแลระบบ (Verbert et al., 2013)'],
  ['Role-based Access Control', 'บัญชีอาจารย์เดียวมีได้หลายหน้าที่ สิทธิ์มาจากความสัมพันธ์ในฐานข้อมูล (ผู้สอน ที่ปรึกษา กรรมการ) และคอลัมน์ที่ผู้ดูแลกำหนด (หัวหน้าภาค กรรมการ)']
];
$('#concepts').innerHTML = concepts.map(c => `<div class="card"><h4>${c[0]}</h4><p>${c[1]}</p></div>`).join('');

/* ---------- 02 roles ---------- */
const roles = [
  { name: 'นักศึกษา', en: 'Student', c: '#0b4f9c', items: [
    ['สมัครสมาชิกและเข้าสู่ระบบ', 'ui'], ['จัดการข้อมูลส่วนตัว', 'ui'], ['จัดการข้อมูลโครงงานและสมาชิก', 'ui'],
    ['เสนอหัวข้อและเปลี่ยนหัวข้อโครงงาน', 'ui'], ['เลือกอาจารย์ที่ปรึกษาและยื่นคำขอเปลี่ยนอาจารย์', 'ui'], ['ดู Dashboard และความก้าวหน้า', 'ui'],
    ['ส่งงานรายวิชา Seminar', 'ui'], ['จัดทำและส่งแบบเสนอโครงงาน', 'ui'], ['กำหนดหัวข้อประเมินความก้าวหน้าของกลุ่ม', 'ui'],
    ['ส่งแบบประเมินรอบ 25%, 50%, 75%, 100%', 'ui'], ['ตรวจสอบคะแนนและข้อเสนอแนะ', 'ui'], ['ส่งงานฉบับแก้ไข', 'part'],
    ['ยื่นคำร้องสอบป้องกัน', 'ui'], ['ตรวจสอบกำหนดการและผลสอบ', 'ui'], ['ส่งเล่มปริญญานิพนธ์และผลงาน', 'part'],
    ['ติดตามสถานะการอนุมัติเกรด', 'ui'], ['ดูการแจ้งเตือนและประวัติย้อนหลัง', 'ui'] ] },
  { name: 'อาจารย์', en: 'Instructor', c: '#5530d6', items: [
    ['Dashboard ภาพรวมโครงงาน', 'part'], ['ติดตามโครงงานนักศึกษา', 'ui'], ['ค้นหาข้อมูลนักศึกษา', 'part'],
    ['กำหนดรอบและรายการส่งงาน Seminar', 'ui'], ['กำหนดรอบประเมิน Special Project', 'ui'], ['ปรับรายละเอียดการส่งงานเฉพาะกลุ่ม', 'ui'],
    ['ตรวจสอบและอนุมัติแบบเสนอโครงงาน', 'ui'], ['ประเมินความก้าวหน้าแยกตามบทบาทผู้ตรวจ', 'ui'], ['บันทึกผลผ่าน ไม่ผ่าน และปรับปรุงแก้ไข', 'ui'],
    ['แก้ไขผลการตรวจพร้อมเก็บประวัติ', 'ui'], ['ดูและวิเคราะห์ความเสี่ยงของนักศึกษา', 'part'], ['พิจารณาคำร้องสอบป้องกัน', 'ui'],
    ['เลือกกรรมการสอบและกำหนดการสอบตามหน้าที่', 'ui'], ['ประเมินผลการสอบ', 'ui'], ['ตรวจสอบเล่มและผลงาน', 'ui'],
    ['อนุมัติเกรด', 'ui'], ['จัดการโปรไฟล์และการแจ้งเตือน', 'part'] ] },
  { name: 'ผู้ดูแลระบบ', en: 'Admin', c: '#9b4a0d', items: [
    ['Dashboard ภาพรวมระบบ', 'part'], ['จัดการบัญชีผู้ใช้งาน', 'part'], ['กำหนดสิทธิ์การเข้าถึง และหน้าที่หัวหน้าภาค/กรรมการ', 'ui'],
    ['จัดการข้อมูลนักศึกษา (นำเข้า/เพิ่ม)', 'part'], ['จัดการข้อมูลอาจารย์', 'part'], ['จัดการปีการศึกษาและข้อมูลรายวิชา ¹', 'part'],
    ['จัดการข้อมูลโครงงาน', 'part'], ['จัดการประเภทโครงงาน ¹', 'no'], ['จัดการเกณฑ์การประเมิน', 'part'],
    ['ตรวจสอบสถานะโครงงานทั้งหมด', 'ui'], ['ค้นหาข้อมูลและเล่มย้อนหลังตามปีการศึกษา', 'ui'] ],
    foot: '¹ ไม่ระบุเป็นข้อขอบเขตโดยตรงใน D1/D4 แต่มีตาราง academic_years, course_offerings, project_categories ใน D3 · ในระบบจริงปีการศึกษาตั้งในหน้า “ตั้งค่ารายวิชา” ของอาจารย์ผู้สอน และประเภทโครงงานเป็นตัวเลือกคงที่ 5 แบบในฟอร์ม' }
];
const tagShort = {ok:'ทดสอบแล้ว', ui:'พัฒนาแล้ว', part:'บางส่วน', no:'ไม่พบ'};
$('#roles').innerHTML = roles.map(r => {
  const n = k => r.items.filter(i => i[1] === k).length, dev = n('ui') + n('ok');
  const seg = [[dev, 'var(--ok)'], [n('part'), 'var(--warn)'], [n('no'), 'var(--bad)']].filter(x => x[0]).map(x => `<i style="flex:${x[0]};background:${x[1]}"></i>`).join('');
  return `<article class="card role" style="--c:${r.c}">
  <div class="rh"><span class="cnt">${r.items.length}</span><div><h3>${r.name}</h3><small>${r.en} · ฟังก์ชัน</small></div></div>
  <div class="rbar">${seg}</div>
  <p class="rnum"><span><b>${dev}</b> พัฒนาแล้ว</span><span><b>${n('part')}</b> บางส่วน</span><span><b>${n('no')}</b> ไม่พบ</span></p>
  <details><summary>ดูรายการฟังก์ชัน</summary><ol>${r.items.map(i => `<li>${i[0]} ${tag(i[1], tagShort[i[1]])}</li>`).join('')}</ol>
  ${r.foot ? `<p class="small">${r.foot}</p>` : ''}</details></article>`;
}).join('');

const perm = [
  ['ความสามารถ', 'นักศึกษา', 'อาจารย์ผู้สอน', 'อาจารย์ที่ปรึกษา', 'กรรมการสอบ', 'หัวหน้าภาควิชา', 'ผู้ดูแลระบบ / เจ้าหน้าที่'],
  ['สมัครสมาชิกด้วยอีเมลมหาวิทยาลัย', '✓', '', '', '', '', ''],
  ['สร้างบัญชีอาจารย์ / กำหนดหน้าที่หัวหน้าภาคและกรรมการ', '', '', '', '', '', '✓'],
  ['เสนอหัวข้อ ส่งงาน ยื่นแบบเสนอ คำร้อง และเล่ม', '✓', '', '', '', '', ''],
  ['กำหนดรอบ รายละเอียด กำหนดส่ง และปรับรายกลุ่ม', '', '✓', '', '', '', ''],
  ['อนุมัติเปลี่ยนหัวข้อ / อาจารย์ที่ปรึกษา', '', '✓', '', '', '', ''],
  ['อนุมัติแบบเสนอโครงงาน', '', '', '✓', '', '', ''],
  ['ตรวจประเมินความก้าวหน้ารายหัวข้อ (แยกฝ่าย)', '', '✓', '✓', '', '', ''],
  ['อนุมัติคำร้องสอบ และเลือกกรรมการ', '', '', '✓', '', '', ''],
  ['กำหนดวัน เวลา สถานที่สอบ', '', '✓', '', '', '', ''],
  ['ให้คะแนนและความคิดเห็นการสอบป้องกัน', '', '', '✓', '✓', '', ''],
  ['ตรวจเล่มและอนุมัติเกรด', '', '', '✓', '', '', ''],
  ['ดูภาพรวมโครงงานทั้งภาควิชา', '', '◐', '◐', '', '✓', 'ดู'],
  ['จัดการเกณฑ์การให้คะแนน', '', '', '', '', '', '✓'],
  ['แก้ผลประเมิน ผลสอบ เกรด หรือผลอนุมัติ', '', '◐', '◐', '◐', '', '✕']
];
$('#perm').innerHTML = `<thead><tr>${perm[0].map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>` +
  perm.slice(1).map(r => `<tr><td>${r[0]}</td>${r.slice(1).map(v => `<td class="c ${v === '✓' ? 'y' : v === '◐' || v === 'ดู' ? 'p' : 'n0'}">${v || '–'}</td>`).join('')}</tr>`).join('') + '</tbody>';

/* ---------- 03 workflow ---------- */
const WHO = { s: ['w-s', 'นักศึกษา'], i: ['w-i', 'อาจารย์ผู้สอน'], a: ['w-a', 'อาจารย์ที่ปรึกษา'], c: ['w-a', 'กรรมการสอบ'], d: ['w-x', 'เจ้าหน้าที่'], x: ['w-x', 'ระบบ'] };
const who = k => `<span class="who ${WHO[k][0]}">${WHO[k][1]}</span>`;
const wf = [
  { t: 'Seminar', st: 'TOPIC_PROPOSAL → SEMINAR',
    why: 'รายวิชา Seminar คือจุดเริ่มต้นที่นักศึกษาเสนอหัวข้อและสร้างข้อมูลโครงงาน จำนวนรอบและสิ่งที่ต้องส่งไม่ตายตัว จึงต้องให้อาจารย์ผู้สอนกำหนดเองและปรับรายกลุ่มได้ ซึ่งกระบวนการเดิมไม่มีเครื่องมือรองรับ',
    acts: [['อาจารย์ผู้สอนกำหนดจำนวนรอบการนำเสนอได้ยืดหยุ่น เช่น 4 หรือ 8 รอบ', 'i'],
      ['กำหนดรายการสิ่งที่ต้องส่งและวันเวลาส่งของแต่ละรอบ เช่น ชื่อโครงงาน แบบร่าง หลักการของโครงงาน และปรับเฉพาะกลุ่มได้', 'i'],
      ['นักศึกษาเสนอหัวข้อ บันทึกชื่อโครงงาน ประเภท (สื่อ บทเรียน การพัฒนาระบบ) สมาชิกเดี่ยวหรือคู่ และอาจารย์ที่ปรึกษา', 's'],
      ['นักศึกษาส่งงานตามรอบ ระบบบันทึกวันเวลาส่งและสถานะ ยังไม่ส่ง / ส่งแล้ว / ส่งล่าช้า', 's'],
      ['อาจารย์ผู้สอนตรวจและให้ความคิดเห็นรายรอบ', 'i'],
      ['นักศึกษายื่นคำขอเปลี่ยนหัวข้อหรือที่ปรึกษาพร้อมเหตุผลตามรอบที่มีนัดนำเสนอ อาจารย์ผู้สอนอนุมัติ ระบบเก็บข้อมูลเดิม', 'i']],
    tb: ['projects', 'project_members', 'project_advisors', 'project_enrollments', 'submission_rounds (SEMINAR)', 'round_requirements', 'project_round_overrides', 'submissions', 'submission_items', 'submission_reviews', 'change_requests'],
    nt: ['ROUND_CREATED', 'ROUND_UPDATED', 'DEADLINE_APPROACHING', 'SUBMISSION_RECEIVED', 'CHANGE_REQUEST'],
    out: 'ข้อมูลโครงงานและสมาชิก · ประวัติการส่งรายรอบพร้อมวันเวลา · ผลตรวจและความคิดเห็น · ประวัติคำขอเปลี่ยน',
    p: ['ui', 'ขั้นที่ 1 ฟอร์มเสนอหัวข้อ (ชื่อไทย/อังกฤษ ประเภท 5 แบบ เดี่ยว/คู่ ที่ปรึกษาหลัก/ร่วม ที่มา วัตถุประสงค์ ขอบเขตย่อ) ที่ปรึกษาอนุมัติหรือส่งกลับ · ขั้นที่ 2 ส่งงาน Seminar 4 รอบตามรายการและกำหนดส่งที่ผู้สอนตั้งในหน้า “ตั้งค่ารายวิชา” ปรับรายกลุ่มได้ · หน้า “คำขอเปลี่ยนหัวข้อ/อาจารย์” ให้ผู้สอนอนุมัติ · แนบงานเป็นลิงก์ Google Drive'] },
  { t: 'Project Proposal', st: 'PROPOSAL_REVIEW',
    why: 'ก่อนเข้า Special Project ต้องมีแบบเสนอโครงงานที่อาจารย์ที่ปรึกษาอนุมัติ ซึ่งอาจเป็นคนละคนกับอาจารย์ผู้สอน ระบบจึงต้องส่งเรื่องไปยังที่ปรึกษาโดยตรงและเก็บทุกฉบับที่ยื่น',
    acts: [['นักศึกษากรอกแบบเสนอโครงงานและแบบฟอร์มตรวจสอบความก้าวหน้าในระบบ', 's'],
      ['ส่งออกเป็นไฟล์ PDF และยื่นให้อาจารย์ที่ปรึกษา สถานะ PENDING', 's'],
      ['อาจารย์ที่ปรึกษาตรวจสอบเอกสาร', 'a'],
      ['อนุมัติ (APPROVED) หรือส่งกลับแก้ไข (RETURNED) พร้อมความคิดเห็น', 'a'],
      ['กรณีส่งกลับ นักศึกษาแก้ไขและยื่นใหม่ ระบบเก็บทุกฉบับ (unique project, version)', 's'],
      ['เมื่ออนุมัติ ระบบเปลี่ยนขั้นตอนเป็น SPECIAL_PROJECT และแจ้งเตือน', 'x']],
    tb: ['project_proposals', 'documents (ไฟล์ PDF)'], nt: ['PROPOSAL_SUBMITTED', 'PROPOSAL_DECIDED'],
    out: 'แบบเสนอทุกฉบับ · สถานะการอนุมัติเข้าสู่ Special Project · ความคิดเห็นของที่ปรึกษา',
    p: ['ui', 'ขั้นที่ 3 ฟอร์มแบบเสนอโครงร่าง ดึงข้อมูลจากหัวข้อที่อนุมัติ ระบบสร้าง PDF อาจารย์ที่ปรึกษาตรวจในหน้า “แบบเสนอโครงร่าง (PDF)” ลงลายมือชื่ออิเล็กทรอนิกส์ แล้วอนุมัติหรือส่งกลับ'],
    note: 'ช่องข้อมูลในแบบเสนอและแบบฟอร์มตรวจสอบความก้าวหน้ายังไม่ระบุรายช่อง จึงเก็บเป็น JSON ไว้ก่อน (D3 ข้อ 10.1 ข้อ 3)' },
  { t: 'Special Project', st: 'SPECIAL_PROJECT',
    why: 'เป็นขั้นที่ใช้เวลานานที่สุดและมีการประเมินซ้ำ 4 รอบโดยอาจารย์สองฝ่าย จำนวนหัวข้อต่างกันตามกลุ่ม จึงต้องให้ระบบเก็บผลรายหัวข้อและคำนวณคะแนนเพื่อลดความคลาดเคลื่อน (รายละเอียดในหัวข้อถัดไป)',
    acts: [['อาจารย์ผู้สอนกำหนดวันส่งและรายละเอียดที่ต้องส่งของรอบ 25%, 50%, 75%, 100%', 'i'],
      ['นักศึกษากำหนดหัวข้อประเมินของกลุ่มตามลักษณะโครงงาน', 's'],
      ['นักศึกษากรอกแบบฟอร์มความก้าวหน้ารายหัวข้อ แนบไฟล์ตามรายละเอียด และส่งในแต่ละรอบ', 's'],
      ['อาจารย์ที่ปรึกษาและอาจารย์ผู้สอนตรวจแยกกัน บันทึก ผ่าน / ไม่ผ่าน / ปรับปรุงแก้ไข พร้อมความคิดเห็น', 'a'],
      ['ระบบคำนวณคะแนนรายรอบแยกตามผู้ตรวจ (ผ่าน ÷ ทั้งหมด × 25)', 'x'],
      ['นักศึกษาส่งฉบับแก้ไข อาจารย์แก้ผลได้ภายหลังโดยระบบเก็บประวัติ', 's']],
    tb: ['evaluation_topics', 'submissions (PROGRESS)', 'progress_entries', 'progress_evaluations', 'progress_evaluation_items', 'evaluation_item_histories'],
    nt: ['DEADLINE_APPROACHING', 'DEADLINE_OVERDUE', 'SUBMISSION_RECEIVED', 'REVIEW_RECORDED', 'REVIEW_UPDATED'],
    out: 'ผลรายหัวข้อแยกผู้ตรวจ · คะแนนรายรอบและคะแนนสะสม 100 ของแต่ละฝ่าย · ประวัติการแก้ผล',
    p: ['ui', 'ขั้นที่ 4 แบบฟอร์มตรวจสอบความก้าวหน้ากำหนดหัวข้อของแต่ละรอบ · ขั้นที่ 5–8 ที่ปรึกษาและผู้สอนตรวจรายหัวข้อแยกกัน (ผ่าน / ไม่ผ่าน / ปรับปรุงแก้ไข) คะแนน = ผ่าน ÷ ทั้งหมด × 25 (ทดสอบ: ผ่าน 2 จาก 3 = 16.67) นับจำนวนครั้งที่แก้ผล และขั้นจะอนุมัติเมื่อทั้งสองฝ่ายให้ผ่านทุกหัวข้อ'] },
  { t: 'Defense Request & Examination', st: 'DEFENSE',
    why: 'การสอบป้องกันเกี่ยวข้องกับ 3 ฝ่ายและมีกรณีพิเศษที่อนุมัติให้สอบแม้งานไม่ครบ ระบบจึงเก็บคำร้อง ผลพิจารณา กำหนดการ และผลสอบไว้ในรายการเดียว (1 คำร้อง = 1 การสอบ) พร้อมบันทึกงานค้าง',
    acts: [['นักศึกษายื่นคำร้องด้วยแบบคำร้องรูปแบบทั่วไป ระบบแสดงความครบถ้วนของงานที่ส่งประกอบการพิจารณา', 's'],
      ['อาจารย์ที่ปรึกษาพิจารณา: อนุมัติ / อนุมัติทั้งที่งานไม่ครบ (APPROVED_INCOMPLETE) / ไม่อนุมัติ', 'a'],
      ['อาจารย์ที่ปรึกษาเลือกกรรมการจากอาจารย์ที่ผู้ดูแลระบบกำหนดหน้าที่กรรมการไว้', 'a'],
      ['อาจารย์ผู้สอนกำหนดวัน เวลา และสถานที่สอบ', 'i'],
      ['นักศึกษาส่งเอกสารแบบร่าง เอกสารโครงงาน และระบบที่พัฒนา ทั้งก่อนและหลังสอบ', 's'],
      ['อาจารย์ที่ปรึกษาและกรรมการให้คะแนน (รวม หรือรายเกณฑ์) และความคิดเห็น', 'c'],
      ['บันทึกผลขั้นสุดท้าย ผ่าน / ไม่ผ่าน หากสอบใหม่ให้ยื่นคำร้องใหม่', 'a']],
    tb: ['defense_requests', 'outstanding_items', 'defense_committees', 'criteria', 'criterion_scores', 'submissions (DEFENSE_PRE / DEFENSE_POST)'],
    nt: ['DEFENSE_REQUESTED', 'DEFENSE_DECIDED', 'COMMITTEE_ASSIGNED', 'DEFENSE_SCHEDULED', 'DEFENSE_RESULT'],
    out: 'สถานะคำร้องและหมายเหตุ · รายชื่อกรรมการ · กำหนดการสอบ · คะแนนรายกรรมการและผลผ่าน/ไม่ผ่าน',
    p: ['ui', 'ขั้นที่ 9 แบบคำร้องทั่วไป (PDF) แนบสถานะความครบถ้วนของงาน 8 รายการ อนุมัติได้แม้งานไม่ครบโดยบันทึกงานค้าง · ขั้นที่ 10 ที่ปรึกษาเลือกกรรมการ ผู้สอนกำหนดวัน เวลา สถานที่ กรรมการให้คะแนน 0–100 และบันทึกผลสอบ'] },
  { t: 'Final Thesis Submission', st: 'THESIS_SUBMISSION',
    why: 'เจ้าหน้าที่ต้องรู้ว่าใครส่งเล่มแล้ว และเปิดไฟล์ได้เองโดยไม่ต้องขอจากอาจารย์ ระบบจึงเก็บเล่มและผลงานทุกฉบับพร้อมสถานะการตรวจ และจัดเก็บตามปีการศึกษา',
    acts: [['นักศึกษาส่งเล่มปริญญานิพนธ์ฉบับสมบูรณ์', 's'],
      ['ส่งผลงานหรือระบบที่พัฒนาขึ้น (ไฟล์หรือลิงก์)', 's'],
      ['อาจารย์ที่ปรึกษาตรวจสอบและดาวน์โหลดไฟล์', 'a'],
      ['บันทึกผล PENDING_REVIEW → APPROVED หรือ RETURNED พร้อมความคิดเห็น', 'a'],
      ['ระบบเก็บทุกฉบับที่ส่งเป็นประวัติ', 'x'],
      ['เจ้าหน้าที่ตรวจสถานะการส่ง เปิดดูไฟล์ และค้นย้อนหลังตามปีการศึกษา', 'd']],
    tb: ['thesis_submissions', 'documents'], nt: ['THESIS_SUBMITTED', 'THESIS_REVIEWED'],
    out: 'เล่มและผลงานทุกฉบับ · สถานะการตรวจ · คลังเล่มตามปีการศึกษา',
    p: ['ui', 'ขั้นที่ 11 ส่งลิงก์เล่ม PDF และลิงก์ผลงาน ระบุปีการศึกษา ที่ปรึกษาตรวจ ผู้ดูแลเห็นในหน้า “ติดตามโครงงาน / คลังเล่ม” กรองตามปีการศึกษา · ไฟล์อยู่ใน Google Drive ของนักศึกษา ไม่ได้เก็บในระบบ'] },
  { t: 'Grade Approval', st: 'GRADE_APPROVAL → COMPLETED',
    why: 'มีกรณีที่ต้องอนุมัติเกรดก่อนเพื่อให้นักศึกษาออกฝึกงานทั้งที่ยังมีงานค้าง เดิมไม่มีบันทึกที่ตรวจสอบได้ ระบบจึงแยกประเภทการอนุมัติและผูกรายการงานค้างไว้กับการอนุมัติ',
    acts: [['อาจารย์ที่ปรึกษาพิจารณาอนุมัติเกรดรายบุคคล', 'a'],
      ['กรณีส่งงานครบถ้วน: approval_type = COMPLETE', 'a'],
      ['กรณีอนุมัติก่อนเพื่อออกฝึกงาน: EARLY_FOR_INTERNSHIP พร้อมรายการงานค้าง', 'a'],
      ['บันทึกสถานะผลการเรียน จบ / ไม่จบ / ติดค้าง (COMPLETED / NOT_COMPLETED / PENDING_ITEMS)', 'x'],
      ['นักศึกษาเห็นสถานะการอนุมัติและรายการที่ยังค้างส่ง', 's'],
      ['เจ้าหน้าที่ตรวจผลสอบ สถานะผลการเรียน เกรด และสถานะเล่มในหน้าเดียว (อ่านอย่างเดียว)', 'd']],
    tb: ['grade_approvals', 'outstanding_items'], nt: ['GRADE_APPROVED', 'STALE_STATUS (ข้อเสนอผู้วิเคราะห์)'],
    out: 'สถานะอนุมัติเกรด · รายการงานค้าง · ความพร้อมขอจบ (คำนวณจาก query ไม่ใช่ตารางแยก)',
    p: ['ui', 'ขั้นที่ 12 อนุมัติเกรด 2 แบบ: ส่งงานครบถ้วน หรืออนุมัติก่อนเพื่อออกฝึกงานพร้อมรายการงานค้าง · สถานะการศึกษาในหน้าผู้ดูแล: กำลังศึกษา / สอบผ่าน / สอบไม่ผ่าน / จบรายวิชา / อนุมัติเกรดก่อน (ออกฝึกงาน)'] }
];
let wfIdx = 0;
const wfTabs = $('#wfTabs');
wfTabs.innerHTML = wf.map((s, i) => `<button class="tab" role="tab" id="wft${i}" aria-selected="${i === 0}" aria-controls="wfPanel" data-i="${i}"><span class="k">${String(i + 1).padStart(2, '0')}</span><span class="t">${s.t}</span></button>`).join('');
const drawWf = () => {
  const s = wf[wfIdx];
  $('#wfPanel').innerHTML = `<div class="wfp">
    <div><h3><span class="num">${String(wfIdx + 1).padStart(2, '0')}</span>${s.t}</h3><p class="lead">${s.why}</p><ol class="steps">${s.acts.map(a => `<li><span>${a[0]}</span>${who(a[1])}</li>`).join('')}</ol></div>
    <div class="side">
      <div class="out"><small>ผลลัพธ์</small><p>${s.out}</p></div>
      <div class="live"><small>ในระบบจริง ${tag(s.p[0])}</small><p>${s.p[1]}</p></div>
      <details class="more"><summary>ตาราง แจ้งเตือน และหมายเหตุ</summary><p class="small">current_stage: <code>${s.st}</code></p><p class="small">ตาราง: ${s.tb.map(t => `<code>${t}</code>`).join(' ')}</p><p class="small">แจ้งเตือน: ${s.nt.map(t => `<code>${t}</code>`).join(' ')}</p>${s.note ? `<p class="small">หมายเหตุ: ${s.note}</p>` : ''}</details>
    </div></div>`;
  $$('.tab', wfTabs).forEach((b, i) => b.setAttribute('aria-selected', i === wfIdx));
};
wfTabs.addEventListener('click', e => { const b = e.target.closest('.tab'); if (!b) return; wfIdx = +b.dataset.i; drawWf(); });
wfTabs.addEventListener('keydown', e => { if (!/Arrow(Left|Right)/.test(e.key)) return; e.preventDefault(); e.stopPropagation(); wfIdx = (wfIdx + (e.key === 'ArrowRight' ? 1 : 5)) % 6; drawWf(); $('#wft' + wfIdx).focus(); });
drawWf();

/* flowchart svg */
{
  const svg = $('#flowSvg'), W = 170, H = 78, Y = 30;
  const loops = ['เปลี่ยนหัวข้อ / ที่ปรึกษา', 'RETURNED → ยื่นใหม่', 'REVISE / FAIL → ฉบับแก้ไข', 'FAIL → ยื่นคำร้องใหม่', 'RETURNED → ส่งฉบับใหม่', 'อนุมัติก่อน → งานค้าง'];
  const who2 = ['นักศึกษา · ผู้สอน', 'นักศึกษา · ที่ปรึกษา', 'นักศึกษา · ที่ปรึกษา · ผู้สอน', 'นักศึกษา · ที่ปรึกษา · ผู้สอน · กรรมการ', 'นักศึกษา · ที่ปรึกษา', 'ที่ปรึกษา'];
  let g = `<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--acc)"/></marker></defs>`;
  wf.forEach((s, i) => {
    const x = 20 + i * 205;
    g += `<rect x="${x}" y="${Y}" width="${W}" height="${H}" rx="12" fill="${i === 2 ? '#6d4aff' : 'var(--card)'}" stroke="${i === 2 ? '#6d4aff' : 'var(--line)'}"/>
      <text x="${x + 14}" y="${Y + 24}" font-size="12.5" fill="${i === 2 ? '#e3dcff' : 'var(--mute)'}">STEP ${i + 1}</text>
      <text x="${x + 14}" y="${Y + 46}" font-size="15" font-weight="700" fill="${i === 2 ? '#fff' : 'var(--ink)'}">${esc(s.t.length > 18 ? s.t.split(' ')[0] : s.t)}</text>
      <text x="${x + 14}" y="${Y + 66}" font-size="11.5" fill="${i === 2 ? '#e3dcff' : 'var(--mute)'}">${esc(who2[i])}</text>`;
    if (i < 5) g += `<line x1="${x + W + 4}" y1="${Y + H / 2}" x2="${x + 201}" y2="${Y + H / 2}" stroke="var(--acc)" stroke-width="2" marker-end="url(#ah)"/>`;
    g += `<path d="M${x + 50} ${Y + H} v34 h70 v-30" fill="none" stroke="var(--warn)" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#ah)"/>
      <text x="${x + W / 2}" y="${Y + H + 56}" text-anchor="middle" font-size="12.5" fill="var(--ink)">${esc(loops[i])}</text>`;
  });
  g += `<rect x="20" y="214" width="1195" height="34" rx="10" fill="var(--alt)" stroke="var(--line)" stroke-dasharray="4 4"/>
    <text x="617" y="236" text-anchor="middle" font-size="13.5" fill="var(--ink)">เจ้าหน้าที่ / ผู้ดูแลระบบ ติดตาม current_stage และ stage_updated_at ของทุกโครงงานได้ตลอด (อ่านอย่างเดียว) · ทุกการเปลี่ยนขั้นบันทึกใน project_stage_histories</text>
    <text x="617" y="278" text-anchor="middle" font-size="12.5" fill="var(--mute)">เส้นทึบ = ลำดับขั้นหลัก · เส้นประ = วงรอบแก้ไขหรือกรณีพิเศษ · STEP 3 คือส่วนที่ระบบเน้นมากที่สุด</text>`;
  svg.innerHTML = g;
}

/* swimlane */
const laneCols = ['ขั้นตอน', 'นักศึกษา', 'อาจารย์ผู้สอน', 'อาจารย์ที่ปรึกษา', 'กรรมการสอบ', 'เจ้าหน้าที่ / ผู้ดูแล', 'ระบบ'];
const laneRows = [
  ['1 Seminar', 'เสนอหัวข้อ บันทึกโครงงาน ส่งงานรายรอบ ยื่นคำขอเปลี่ยน', 'กำหนดรอบ รายการ กำหนดส่ง ปรับรายกลุ่ม ตรวจ อนุมัติคำขอเปลี่ยน', 'ถูกเลือกเป็นที่ปรึกษา', '–', 'ดูสถานะ', 'บันทึกเวลาส่ง ตรวจส่งล่าช้า แจ้งเตือน'],
  ['2 Proposal', 'กรอกแบบเสนอ ส่งออก PDF ยื่น แก้ไขยื่นใหม่', '–', 'อนุมัติ / ส่งกลับแก้ไข', '–', 'ดูสถานะ', 'เก็บทุกฉบับ เลื่อนขั้นเมื่ออนุมัติ'],
  ['3 Special Project', 'กำหนดหัวข้อ ส่งแบบประเมิน 4 รอบ ส่งฉบับแก้ไข', 'กำหนดรอบ 25–100% ตรวจรายหัวข้อ (ฝ่ายผู้สอน)', 'ตรวจรายหัวข้อ (ฝ่ายที่ปรึกษา)', '–', 'ดูสถานะ', 'คำนวณคะแนนแยกฝ่าย เก็บประวัติแก้ผล'],
  ['4 Defense', 'ยื่นคำร้อง ส่งเอกสารก่อน/หลังสอบ ดูผล', 'กำหนดวัน เวลา สถานที่', 'อนุมัติคำร้อง เลือกกรรมการ ให้คะแนน บันทึกผล', 'ให้คะแนนและความคิดเห็น', 'กำหนดหน้าที่กรรมการ ดูผลสอบ', 'บันทึกงานค้างเมื่ออนุมัติทั้งที่ไม่ครบ'],
  ['5 Thesis', 'ส่งเล่มและผลงาน', '–', 'ตรวจ อนุมัติ / ส่งกลับ', '–', 'ตรวจการส่ง เปิดไฟล์ ค้นตามปีการศึกษา', 'เก็บทุกฉบับ'],
  ['6 Grade', 'ติดตามสถานะเกรดและงานค้าง', '–', 'อนุมัติเกรด (ครบ / ก่อนฝึกงาน)', '–', 'ตรวจความพร้อมขอจบ (อ่านอย่างเดียว)', 'สถานะจบ / ไม่จบ / ติดค้าง']
];
$('#lane').innerHTML = `<thead><tr>${laneCols.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${laneRows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>`;

/* ---------- 04 progress ---------- */
const principles = [
  ['4 รอบ', 'ประเมินที่ 25%, 50%, 75% และ 100%'], ['25 คะแนน / รอบ', 'คะแนนเต็มของรอบ (full_score = 25)'], ['100 คะแนน', 'รวม 4 รอบ ของผู้ตรวจแต่ละฝ่าย'],
  ['หัวข้อไม่เท่ากันได้', 'จำนวนหัวข้อขึ้นกับลักษณะโครงงานของกลุ่ม'], ['นักศึกษากำหนดหัวข้อ', 'ใช้เป็นรายการตรวจและฐานคำนวณ'], ['ตรวจแยก 2 ฝ่าย', 'อาจารย์ที่ปรึกษา และอาจารย์ผู้สอน'],
  ['3 สถานะผล', 'ผ่าน · ไม่ผ่าน · ปรับปรุงแก้ไข'], ['ปรับปรุงแก้ไข = ยังไม่ผ่าน', 'นับเป็นหัวข้อที่ไม่ผ่านในการคำนวณ'], ['เก็บประวัติ', 'ทุกฉบับที่ส่ง และทุกครั้งที่แก้ผลตรวจ']
];
$('#principles').innerHTML = principles.map(p => `<div><b>${p[0]}</b>${p[1]}</div>`).join('');

const common = {
  topics: 'ใช้รายการหัวข้อประเมินที่กลุ่มกำหนดไว้ (<code>evaluation_topics</code>) จำนวนเท่าใดก็ได้ตามลักษณะโครงงาน แต่ละหัวข้อเป็นรายการตรวจของอาจารย์ทั้งสองฝ่าย',
  evidence: 'ข้อมูลความก้าวหน้ารายหัวข้อในแบบฟอร์ม (<code>progress_entries</code>) และไฟล์ประกอบ <b>ตามรายการที่อาจารย์ผู้สอนกำหนดในรอบนี้</b> (<code>round_requirements</code>: TEXT / FILE / LINK) ซึ่งปรับรายกลุ่มได้ (<code>project_round_overrides</code>) เอกสารไม่ได้กำหนดรายการกลางของรอบ',
  submit: ['ดูกำหนดส่งและรายละเอียดของรอบ (แสดงตั้งแต่เริ่มภาคเรียน)', 'กรอกความก้าวหน้ารายหัวข้อและแนบไฟล์ตามรายการ', 'ส่ง → ระบบสร้าง <code>submissions</code> (round_type PROGRESS) บันทึก submitted_at, due_at_snapshot, is_late', 'สถานะ SUBMITTED และแจ้งเตือนผู้ตรวจ (SUBMISSION_RECEIVED)'],
  review: ['อาจารย์ที่ปรึกษาบันทึกผลรายหัวข้อและความคิดเห็น → <code>progress_evaluations</code> (ADVISOR)', 'อาจารย์ผู้สอนบันทึกผลของตนแยกกัน → (COURSE_INSTRUCTOR)', 'ผลแต่ละหัวข้อเป็น PASS / FAIL / REVISE ใน <code>progress_evaluation_items</code>', 'ระบบแจ้งเตือนนักศึกษา (REVIEW_RECORDED)']
};
const rounds = [
  { p: 25, goal: 'รอบแรกของ Special Project หลังแบบเสนอโครงงานได้รับอนุมัติ เป็นครั้งแรกที่หัวข้อประเมินที่กลุ่มกำหนดถูกใช้เป็นรายการตรวจ จึงเป็นจุดตั้งต้นของคะแนนสะสมและข้อมูล Learning Analytics ของกลุ่ม',
    extra: 'กลุ่มต้องกำหนดหัวข้อประเมินก่อนส่งรอบนี้ เพราะจำนวนหัวข้อทั้งหมดคือตัวหารของสูตร',
    result: 'คะแนนรอบ 25% ของแต่ละฝ่าย (เต็ม 25) · คะแนนสะสมเต็มได้ไม่เกิน 25 · รายการหัวข้อที่ยังไม่ผ่าน (รวมปรับปรุงแก้ไข)' },
  { p: 50, goal: 'ดำเนินงานต่อจากรอบ 25% โดยนำความคิดเห็นและหัวข้อที่ยังไม่ผ่านจากรอบก่อนมาปรับปรุง ทำให้เห็นพัฒนาการระหว่างรอบ',
    extra: 'ผลการปรับปรุงจากรอบก่อน: งานที่ได้ “ปรับปรุงแก้ไข” ส่งเป็นฉบับแก้ไขในรายการเดิม (version ใหม่) และเมื่ออาจารย์แก้ผลเป็น “ผ่าน” คะแนนของรอบนั้นคำนวณใหม่ พร้อมแถวประวัติ ส่วนการเปลี่ยนหัวข้อระหว่างรอบเอกสารยังไม่ระบุ (D3 ข้อสมมติ: ปิดหัวข้อด้วย is_active และนับเฉพาะรายการที่ตรวจจริงในรอบนั้น — ต้องยืนยัน)',
    result: 'คะแนนรอบ 50% และข้อเสนอแนะ แยกตามผู้ตรวจ · คะแนนสะสมเต็มได้ไม่เกิน 50' },
  { p: 75, goal: 'แสดงความก้าวหน้าของโครงงานตามหัวข้อของกลุ่มในระยะที่งานส่วนใหญ่ควรเป็นรูปธรรม เป็นจุดที่ข้อมูลสามรอบเพียงพอให้เห็นแนวโน้มและกลุ่มที่ต้องดูแลเป็นพิเศษ',
    extra: 'การตรวจแยกตามผู้ตรวจ: ผลของที่ปรึกษาและผู้สอนอาจต่างกันในหัวข้อเดียวกัน ระบบแสดงตารางผลสองฝ่ายเทียบกันโดยไม่รวมเป็นคะแนนเดียว ผลการแก้ไขของรอบก่อนยังคงอยู่ในประวัติ',
    result: 'คะแนนรอบ 75% · คะแนนสะสมของแต่ละฝ่ายเต็มได้ไม่เกิน 75 · ประวัติการแก้ผลทั้งหมด' },
  { p: 100, goal: 'รอบสุดท้ายของการประเมินความก้าวหน้า แสดงผลการดำเนินงานตามหัวข้อทั้งหมดของกลุ่ม ก่อนเข้าสู่ขั้นยื่นคำร้องขอสอบป้องกัน',
    extra: 'เชื่อมสู่ STEP 4: เมื่อนักศึกษายื่นคำร้อง ระบบแสดงสถานะความครบถ้วนของงาน (is_work_complete_at_submit) ประกอบการพิจารณา อาจารย์ที่ปรึกษาอนุมัติได้แม้งานยังไม่ครบ (APPROVED_INCOMPLETE) และระบบบันทึกรายการงานค้าง (outstanding_items) ที่ผูกกับรอบที่ยังค้าง',
    result: 'คะแนนรอบสุดท้าย · คะแนนสะสมรวมเต็ม 100 ของที่ปรึกษา และของผู้สอน แยกกัน · ข้อมูลประกอบคำร้องสอบ' }
];
let rdIdx = 0;
const rdTabs = $('#rdTabs');
rdTabs.innerHTML = rounds.map((r, i) => `<button class="rd" role="tab" id="rdt${i}" aria-selected="${i === 0}" aria-controls="rdPanel" data-i="${i}"><span class="pc">${r.p}%</span><div class="bar"><i data-w="${r.p}"></i></div><small>รอบ ${i + 1} · 25 คะแนน</small></button>`).join('');
const drawRd = () => {
  const r = rounds[rdIdx];
  $('#rdPanel').innerHTML = `<div class="rdp">
    <div class="card"><h4>เป้าหมายของรอบ ${r.p}%</h4><p>${r.goal}</p><p class="small">${r.extra}</p></div>
    <div class="card"><h4>หัวข้อประเมิน</h4><p>${common.topics}</p></div>
    <div class="card"><h4>หลักฐานที่ต้องส่ง</h4><p>${common.evidence}</p></div>
    <div class="card"><h4>ขั้นตอนการส่งงาน ${who('s')}</h4><ol class="steps">${common.submit.map(s => `<li><span>${s}</span><span></span></li>`).join('')}</ol></div>
    <div class="card"><h4>ขั้นตอนการตรวจ ${who('a')} ${who('i')}</h4><ol class="steps">${common.review.map(s => `<li><span>${s}</span><span></span></li>`).join('')}</ol></div>
    <div class="card"><h4>ผลการประเมินและคะแนน</h4><p>${r.result}</p><p class="small">คะแนนไม่ถูกเก็บในตาราง ระบบคำนวณสดจากผลรายหัวข้อ เพื่อไม่ให้ค่าขัดกันเมื่อแก้ผล (D3 ข้อ 9.1)</p></div>
  </div>`;
  $$('.rd', rdTabs).forEach((b, i) => b.setAttribute('aria-selected', i === rdIdx));
};
rdTabs.addEventListener('click', e => { const b = e.target.closest('.rd'); if (!b) return; rdIdx = +b.dataset.i; drawRd(); });
rdTabs.addEventListener('keydown', e => { if (!/Arrow(Left|Right)/.test(e.key)) return; e.preventDefault(); e.stopPropagation(); rdIdx = (rdIdx + (e.key === 'ArrowRight' ? 1 : 3)) % 4; drawRd(); $('#rdt' + rdIdx).focus(); });
drawRd();

/* calculator */
const R = { P: 'ผ่าน', F: 'ไม่ผ่าน', R: 'ปรับปรุงแก้ไข' };
const presets = {
  r: { n: 3, a: ['P', 'P', 'R'], i: ['P', 'F', 'P'] },
  A: { n: 7, a: ['P', 'P', 'P', 'P', 'P', 'F', 'R'], i: ['P', 'P', 'P', 'P', 'P', 'P', 'R'] },
  B: { n: 12, a: ['P', 'P', 'P', 'P', 'P', 'P', 'P', 'P', 'P', 'R', 'R', 'F'], i: ['P', 'P', 'P', 'P', 'P', 'P', 'P', 'P', 'P', 'P', 'F', 'F'] }
};
let calc = JSON.parse(JSON.stringify(presets.r));
const score = arr => arr.filter(v => v === 'P').length / arr.length * 25;
const fmt = v => (Math.round(v * 100) / 100).toFixed(2);
const drawCalc = () => {
  const n = calc.n;
  while (calc.a.length < n) calc.a.push('P');
  while (calc.i.length < n) calc.i.push('P');
  calc.a.length = n; calc.i.length = n;
  $('#nTopics').value = n;
  const opt = v => Object.entries(R).map(([k, t]) => `<option value="${k}"${k === v ? ' selected' : ''}>${t}</option>`).join('');
  $('#calcTable').innerHTML = `<thead><tr><th>หัวข้อ</th><th>อาจารย์ที่ปรึกษา</th><th>อาจารย์ผู้สอน</th></tr></thead><tbody>` +
    calc.a.map((v, k) => `<tr><td>หัวข้อที่ ${k + 1}</td><td><select id="ca${k}" data-s="a" data-k="${k}" aria-label="ผลอาจารย์ที่ปรึกษา หัวข้อ ${k + 1}">${opt(v)}</select></td><td><select id="ci${k}" data-s="i" data-k="${k}" aria-label="ผลอาจารย์ผู้สอน หัวข้อ ${k + 1}">${opt(calc.i[k])}</select></td></tr>`).join('') + '</tbody>';
  updCalc();
};
const updCalc = () => {
  [['a', 'A'], ['i', 'I']].forEach(([s, S]) => {
    const arr = calc[s], p = arr.filter(v => v === 'P').length, f = arr.filter(v => v === 'F').length, rv = arr.filter(v => v === 'R').length, sc = score(arr);
    $('#s' + S).textContent = fmt(sc) + ' / 25';
    $('#m' + S).style.width = (sc / 25 * 100) + '%';
    $('#d' + S).innerHTML = `(${p} ÷ ${arr.length}) × 25 = ${fmt(sc)}<br><span class="ok">ผ่าน ${p}</span> · <span class="bad">ไม่ผ่าน ${f}</span> · <span class="rv">ปรับปรุงแก้ไข ${rv}</span> → ยังไม่ผ่านรวม ${f + rv}`;
  });
  window.claude?.hot?.snapshot?.(() => calc);
};
$('#calcTable').addEventListener('change', e => { const t = e.target; if (t.tagName !== 'SELECT') return; calc[t.dataset.s][+t.dataset.k] = t.value; updCalc(); });
$('#nTopics').addEventListener('input', e => { const v = Math.max(1, Math.min(20, parseInt(e.target.value, 10) || 1)); calc.n = v; drawCalc(); });
[['presetA', 'A'], ['presetB', 'B'], ['presetR', 'r']].forEach(([id, k]) => $('#' + id).addEventListener('click', () => { calc = JSON.parse(JSON.stringify(presets[k])); drawCalc(); }));
const bootCalc = d => { if (d && d.n && Array.isArray(d.a) && Array.isArray(d.i)) calc = d; drawCalc(); };
if (window.claude?.hot?.ready) window.claude.hot.ready(bootCalc); else bootCalc(window.claude?.hot?.data);

/* cumulative example */
{
  const T = 7, adv = [5, 6, 7, 6], ins = [4, 6, 6, 7];
  let ca = 0, ci = 0;
  const rows = [25, 50, 75, 100].map((p, k) => {
    const a = adv[k] / T * 25, i = ins[k] / T * 25; ca += a; ci += i;
    return `<tr><td>รอบ ${p}%</td><td>${adv[k]}/${T}</td><td>${fmt(a)}</td><td>${fmt(ca)}</td><td>${ins[k]}/${T}</td><td>${fmt(i)}</td><td>${fmt(ci)}</td></tr>`;
  }).join('');
  $('#cum').innerHTML = `<thead><tr><th rowspan="2">รอบ</th><th colspan="3">อาจารย์ที่ปรึกษา</th><th colspan="3">อาจารย์ผู้สอน</th></tr><tr><th>ผ่าน/ทั้งหมด</th><th>คะแนนรอบ</th><th>สะสม</th><th>ผ่าน/ทั้งหมด</th><th>คะแนนรอบ</th><th>สะสม</th></tr></thead><tbody>${rows}</tbody><tfoot><tr><td>รวม (เต็ม 100)</td><td colspan="3">${fmt(ca)}</td><td colspan="3">${fmt(ci)}</td></tr></tfoot>`;
}

/* ---------- 05 documents ---------- */
const docs = [
  ['เอกสาร Seminar', 'Seminar', 'นักศึกษา → อาจารย์ผู้สอน', 'submissions (SEMINAR) · submission_items · submission_reviews', 'SubmissionStatus · ReviewResult'],
  ['คำขอเปลี่ยนหัวข้อ / อาจารย์ที่ปรึกษา', 'Seminar', 'นักศึกษา → อาจารย์ผู้สอน', 'change_requests (เก็บ old_title, old_advisor_id)', 'RequestStatus'],
  ['แบบเสนอโครงงาน', 'ก่อน Special Project', 'นักศึกษา → อาจารย์ที่ปรึกษา', 'project_proposals · documents (PDF)', 'ProposalStatus'],
  ['แบบฟอร์มตรวจสอบความก้าวหน้า', 'ยื่นพร้อมแบบเสนอ', 'นักศึกษา → อาจารย์ที่ปรึกษา', 'project_proposals (progress_form_data JSON)', 'ProposalStatus'],
  ['แบบประเมินความก้าวหน้า 25–100%', 'Special Project', 'นักศึกษา → ที่ปรึกษา และผู้สอน (แยกกัน)', 'submissions (PROGRESS) · progress_entries · progress_evaluations · progress_evaluation_items', 'ReviewResult รายหัวข้อ'],
  ['เอกสารฉบับแก้ไข', 'ทุกขั้นที่ถูกส่งกลับ', 'นักศึกษา → ผู้ตรวจเดิม', 'แถวใหม่ version_no + 1 (submissions / project_proposals / thesis_submissions)', 'ตามชนิดเอกสาร'],
  ['คำร้องขอสอบป้องกัน', 'Defense', 'นักศึกษา → อาจารย์ที่ปรึกษา', 'defense_requests (request_data JSON) · outstanding_items', 'DefenseRequestStatus · DefenseResult'],
  ['เอกสารก่อนสอบและหลังสอบ', 'Defense', 'นักศึกษา → ผู้ตรวจ', 'submissions (DEFENSE_PRE / DEFENSE_POST) · submission_reviews', 'SubmissionStatus'],
  ['เล่มปริญญานิพนธ์', 'หลังสอบป้องกัน', 'นักศึกษา → ที่ปรึกษา · เจ้าหน้าที่ดูได้', 'thesis_submissions.thesis_file_id → documents', 'ThesisStatus'],
  ['ผลงานหรือระบบที่พัฒนาขึ้น', 'หลังสอบป้องกัน', 'นักศึกษา → ที่ปรึกษา', 'thesis_submissions.work_file_id หรือ work_url', 'ThesisStatus']
];
$('#docTable').innerHTML = `<thead><tr><th>ประเภทเอกสาร</th><th>ขั้นตอน</th><th>ผู้ส่ง → ผู้ตรวจ/อนุมัติ</th><th>ตารางที่เก็บ</th><th>สถานะ</th></tr></thead><tbody>${docs.map(d => `<tr>${d.map((c, k) => `<td>${k === 3 ? c.split(' · ').map(x => `<code>${x}</code>`).join(' ') : c}</td>`).join('')}</tr>`).join('')}</tbody>`;

const states = [
  ['SubmissionStatus — งานที่ส่งแต่ละฉบับ', ['SUBMITTED', 'UNDER_REVIEW', 'REVISION_REQUIRED | ACCEPTED']],
  ['ReviewResult — ผลตรวจรายหัวข้อ / รายงาน', ['PASS | FAIL | REVISE']],
  ['ProposalStatus — แบบเสนอโครงงาน', ['PENDING', 'APPROVED | RETURNED']],
  ['DefenseRequestStatus — คำร้องขอสอบ', ['PENDING', 'APPROVED | APPROVED_INCOMPLETE | REJECTED'], 'ผลสอบ DefenseResult: PASS | FAIL'],
  ['ThesisStatus — เล่มและผลงาน', ['PENDING_REVIEW', 'APPROVED | RETURNED']],
  ['GradeApproval — การอนุมัติเกรด', ['COMPLETE | EARLY_FOR_INTERNSHIP'], 'CompletionStatus: COMPLETED | NOT_COMPLETED | PENDING_ITEMS'],
  ['RequestStatus — คำขอเปลี่ยนหัวข้อ/ที่ปรึกษา', ['PENDING', 'APPROVED | REJECTED']],
  ['ProjectStage — ขั้นตอนของโครงงาน (8 ค่า)', ['TOPIC_PROPOSAL', 'SEMINAR', 'PROPOSAL_REVIEW', 'SPECIAL_PROJECT', 'DEFENSE', 'THESIS_SUBMISSION', 'GRADE_APPROVAL', 'COMPLETED']]
];
const stCard = s => `<div class="card"><h4>${s[0]}</h4><div class="sm-row">${s[1].map(x => `<code>${x}</code>`).join('<i>→</i>')}</div>${s[2] ? `<p class="small">${s[2]}</p>` : ''}</div>`;
$('#states').innerHTML = `<div class="card"><h4>สถานะที่พบในระบบจริง ${tag('ui', 'W')}</h4><div class="sm-row"><code>draft</code><i>→</i><code>pending</code><i>→</i><code>approved | rejected</code></div><p class="small">ทุกขั้นใน 12 ขั้นใช้สถานะชุดเดียว แสดงเป็น ร่าง (ยังไม่ส่ง) · รอตรวจ · อนุมัติแล้ว · ต้องแก้ไข และบันทึกประวัติ (เวลา ผู้ทำ การกระทำ) รวมการแก้ผลตรวจ ระบบจริงมีสถานะ <b>Draft</b> ซึ่งแบบฐานข้อมูล D3 ไม่มี</p></div>` + stCard(states[states.length - 1]);
$('#statesAll').innerHTML = states.slice(0, -1).map(stCard).join('') + `<div class="card"><h4>เทียบกับชื่อในโจทย์</h4><p class="small">Draft → ไม่มีในแบบ · Submitted → SUBMITTED / PENDING · Pending Review → UNDER_REVIEW / PENDING_REVIEW · Approved → APPROVED / ACCEPTED · Revision Required → REVISION_REQUIRED / RETURNED / REVISE · Resubmitted → แถวใหม่ version_no + 1 · Completed → ProjectStage COMPLETED</p></div>`;

/* ---------- 06 LA ---------- */
const la = [
  ['Data Collection', 'รวบรวมข้อมูลที่เกิดจากการทำงานในระบบ: วันเวลาส่งเทียบกำหนดส่ง · จำนวนครั้งที่ส่งฉบับแก้ไข · ผลตรวจรายหัวข้อของทั้งสองฝ่าย · คะแนนรายรอบ · ข้อเสนอแนะ · สถานะการอนุมัติแต่ละขั้น', 'submissions (submitted_at, due_at_snapshot, is_late, version_no) · progress_evaluation_items · submission_reviews · project_proposals · defense_requests · grade_approvals'],
  ['Diagnosis', 'แปลงข้อมูลเป็นตัวชี้วัดสถานะปัจจุบัน: ส่งตรงเวลา / ล่าช้า / ยังไม่ส่ง · หัวข้อที่ยังไม่ผ่าน (รวมปรับปรุงแก้ไข) · ขั้นตอนที่ยังไม่ครบ · จำนวนกลุ่มที่ผ่านแต่ละรอบ · กลุ่มที่ต้องแก้ไข', 'คำนวณสดจากตาราง Data Collection (ไม่มีตารางตัวชี้วัดแยก)'],
  ['Prediction', 'ใช้ตัวชี้วัดจำแนกกลุ่มผลงานดีและกลุ่มที่เสี่ยงต่อการส่งงานล่าช้าหรือไม่ผ่านเกณฑ์ บันทึกระดับ ค่าตัวชี้วัด ณ เวลาประเมิน และเหตุผล เพื่อย้อนตรวจที่มาได้', 'risk_assessments (risk_level, indicators JSON, reason) — เกณฑ์ยังต้องยืนยัน'],
  ['Dashboard & Intervention', 'แสดงผลผ่าน Dashboard ของแต่ละบทบาท อาจารย์ใช้ติดตามกลุ่มที่ต้องดูแลเป็นพิเศษและให้ข้อเสนอแนะผ่านระบบ นักศึกษาใช้ตัวชี้วัดวางแผนแก้งานและส่งให้ทันกำหนด', 'interventions (detail, status OPEN / FOLLOWING_UP / CLOSED, outcome)']
];
const laShort = ['เก็บวันส่ง ผลตรวจรายหัวข้อ คะแนน และสถานะ', 'สรุปเป็นตัวชี้วัด: ตรงเวลา ล่าช้า หัวข้อค้าง', 'จำแนกกลุ่มที่เสี่ยงล่าช้าหรือไม่ผ่าน', 'Dashboard แต่ละบทบาท อาจารย์ช่วยเหลือผ่านระบบ'];
$('#laSteps').innerHTML = la.map((l, i) => `<div class="card"><span class="num">${i + 1}</span><h4>${l[0]}</h4><p>${laShort[i]}</p></div>`).join('');
$('#laFull').innerHTML = la.map(l => `<div class="card"><h4>${l[0]}</h4><p>${l[1]}</p><p class="small">${l[2].split(' · ').map(x => `<code>${esc(x)}</code>`).join(' ')}</p></div>`).join('');

const dash = [
  ['Weekly Progress', 'ความก้าวหน้าตามรอบ/ช่วงเวลา (D4 1.3.1.4 “บันทึกความก้าวหน้ารายสัปดาห์”)', 'progress_entries · submissions', 'part', 'นักศึกษาส่งรายงานรายสัปดาห์ (งานที่ทำ แผนถัดไป ปัญหา) ให้อาจารย์ให้คะแนน แต่ Weekly Progress Dashboard ของอาจารย์ยังแสดงข้อมูลจำลองชุดเดิม (เต็ม 30 จาก 6 เกณฑ์)'],
  ['Submission Status', 'ส่งตรงเวลา / ล่าช้า / ยังไม่ส่ง', 'submissions.is_late · due_at_snapshot', 'ui', 'หน้านักศึกษาและหน้าติดตามของผู้ดูแลแสดง ตรงเวลา / ล่าช้า / เลยกำหนดยังไม่ส่ง จากกำหนดส่งที่ผู้สอนตั้ง'],
  ['Evaluation Results', 'ผลรายหัวข้อและคะแนนรายรอบแยกผู้ตรวจ', 'progress_evaluations · progress_evaluation_items', 'ui', 'คะแนน 25/50/75/100 แยกที่ปรึกษาและผู้สอน (เต็ม 100 แยกกัน) ในหน้านักศึกษา หน้าตรวจงาน และหน้าติดตามของผู้ดูแล'],
  ['Late Submission', 'งานใกล้ถึงหรือเลยกำหนดส่ง', 'submission_rounds · submissions · notifications (DEADLINE_*)', 'ui', 'การ์ด “กลุ่มที่ส่งล่าช้า / ค้างส่ง” ในหน้าตรวจงาน กำหนดส่งถัดไปพร้อมจำนวนวันที่เหลือในหน้านักศึกษา'],
  ['Risk Assessment', 'ระดับกลุ่มพร้อมตัวชี้วัดที่ใช้ตัดสิน', 'risk_assessments', 'part', 'Low / Medium / High ในหน้า Learning Analytics คำนวณจากข้อมูลจำลองชุดเดิม ด้วยเกณฑ์ที่ไม่มาจากเอกสาร'],
  ['Intervention Tracking', 'การช่วยเหลือและผลการติดตาม', 'interventions', 'no', 'พบเพียงข้อความคำแนะนำอัตโนมัติ ไม่พบการบันทึกหรือติดตามการช่วยเหลือ']
];
$('#dashTable').innerHTML = `<thead><tr><th>Dashboard</th><th>ตัวชี้วัดตามเอกสาร</th><th>ตารางต้นทาง (D3)</th><th>สิ่งที่พบในระบบจริง</th></tr></thead><tbody>${dash.map(d => `<tr><td>${d[0]}</td><td>${d[1]}</td><td>${d[2].split(' · ').map(x => `<code>${x}</code>`).join(' ')}</td><td>${tag(d[3])}<div class="ev">${d[4]}</div></td></tr>`).join('')}</tbody>`;

/* ---------- 07 database ---------- */
const groups = [
  ['User Management', '#0b4f9c', [['users', 'บัญชีผู้ใช้ทุกบทบาท อีเมล รหัสผ่าน (bcrypt) และ role'], ['students', 'โปรไฟล์นักศึกษา รหัส 13 หลัก (1:1 กับ users)'], ['instructors', 'โปรไฟล์อาจารย์ และหน้าที่หัวหน้าภาค/กรรมการที่ admin กำหนด']]],
  ['Academic', '#2f6f73', [['academic_years', 'ปีการศึกษา ใช้จัดเก็บและค้นหาโครงงาน/เล่มย้อนหลัง'], ['semesters', 'ภาคเรียนของแต่ละปีการศึกษา'], ['course_offerings', 'รายวิชา Seminar / Special Project ที่เปิดในภาคเรียน'], ['course_instructors', 'Junction อาจารย์ผู้สอน ↔ รายวิชา']]],
  ['Project Management', '#5530d6', [['project_categories', 'ประเภทโครงงาน เช่น สื่อ บทเรียน การพัฒนาระบบ'], ['projects', 'โครงงาน (ใช้เป็น “กลุ่ม”) ขั้นตอนปัจจุบัน และวันที่อัปเดตล่าสุด'], ['project_members', 'Junction นักศึกษา ↔ โครงงาน (เดี่ยว/คู่)'], ['project_advisors', 'Junction ที่ปรึกษา ↔ โครงงาน พร้อมประวัติ'], ['project_enrollments', 'Junction โครงงาน ↔ รายวิชาที่ลงทะเบียน']]],
  ['Workflow', '#8a3ffc', [['project_stage_histories', 'ประวัติการเปลี่ยนขั้นตอน'], ['change_requests', 'คำขอเปลี่ยนหัวข้อ/อาจารย์ที่ปรึกษา เก็บค่าเดิม']]],
  ['Document', '#6b7280', [['documents', 'ไฟล์ที่อัปโหลดทุกชนิด (metadata + path ใน File Storage)']]],
  ['Submission', '#b45309', [['submission_rounds', 'รอบส่งงาน Seminar, 25/50/75/100%, ก่อน/หลังสอบ'], ['round_requirements', 'รายการสิ่งที่ต้องส่งของแต่ละรอบ'], ['project_round_overrides', 'รายละเอียด/กำหนดส่งที่ปรับเฉพาะกลุ่ม'], ['submissions', 'งานที่ส่งแต่ละฉบับ เก็บทุกฉบับ และส่งตรงเวลา/ล่าช้า'], ['submission_items', 'ข้อความ/ไฟล์/ลิงก์ที่ส่งตามแต่ละรายการ'], ['submission_reviews', 'ผลตรวจงาน Seminar และเอกสารก่อน/หลังสอบ']]],
  ['Progress Tracking', '#c2410c', [['evaluation_topics', 'หัวข้อประเมินที่นักศึกษากำหนดต่อกลุ่ม'], ['progress_entries', 'ข้อมูลความก้าวหน้ารายหัวข้อในแบบฟอร์ม'], ['progress_evaluations', 'ผลตรวจ 1 รอบ ต่อผู้ตรวจ 1 ฝ่าย'], ['progress_evaluation_items', 'ผลรายหัวข้อ ผ่าน/ไม่ผ่าน/ปรับปรุงแก้ไข'], ['evaluation_item_histories', 'ประวัติการแก้ไขผลตรวจ']]],
  ['Approval', '#15803d', [['project_proposals', 'แบบเสนอโครงงานและแบบฟอร์มตรวจสอบความก้าวหน้า ทุกฉบับ'], ['defense_requests', 'คำร้องขอสอบ กำหนดการสอบ และผลสอบขั้นสุดท้าย'], ['thesis_submissions', 'การส่งเล่มและผลงาน ทุกฉบับ'], ['grade_approvals', 'การอนุมัติเกรดรายบุคคลและสถานะผลการเรียน'], ['outstanding_items', 'รายการงานค้างจากการอนุมัติสอบ/เกรดก่อนงานครบ']]],
  ['Evaluation', '#0e7490', [['defense_committees', 'กรรมการสอบรายคน คะแนนรวม และความคิดเห็น'], ['criteria', 'เกณฑ์การให้คะแนนการนำเสนอ/การสอบ และคะแนนเต็ม'], ['criterion_scores', 'คะแนนรายเกณฑ์ของกรรมการหรือผู้ตรวจ']]],
  ['Notification', '#be185d', [['notifications', 'การแจ้งเตือนรายผู้ใช้ 21 ชนิด และสถานะอ่านแล้ว']]],
  ['Learning Analytics', '#a21caf', [['risk_assessments', 'ระดับความเสี่ยงที่คาดการณ์ พร้อมค่าตัวชี้วัดที่ใช้ตัดสิน (Prediction)'], ['interventions', 'การช่วยเหลือของอาจารย์ (Intervention)']]]
];
const tGroup = {};
groups.forEach(g => g[2].forEach(t => tGroup[t[0]] = g));
let selGroup = null;
$('#dbChips').innerHTML = `<button class="chip" type="button" aria-pressed="true" data-g="">ทั้งหมด 37</button>` + groups.map(g => `<button class="chip" type="button" aria-pressed="false" data-g="${g[0]}">${g[0]} · ${g[2].length}</button>`).join('');
$('#dbTables').innerHTML = groups.map(g => g[2].map(t => `<div class="tbl" data-g="${g[0]}" data-t="${t[0]}"><span class="gname" style="color:${g[1]}">${g[0]}</span><br><code>${t[0]}</code><div>${t[1]}</div></div>`).join('')).join('');
const applyGroup = () => {
  $$('#dbChips .chip').forEach(c => c.setAttribute('aria-pressed', (c.dataset.g || null) === selGroup));
  $$('#dbTables .tbl').forEach(t => { t.classList.toggle('dim', !!selGroup && t.dataset.g !== selGroup); t.classList.toggle('hl', !!selGroup && t.dataset.g === selGroup); });
  $$('#er .node').forEach(n => n.style.opacity = !selGroup || tGroup[n.dataset.t]?.[0] === selGroup ? 1 : .25);
};
$('#dbChips').addEventListener('click', e => { const c = e.target.closest('.chip'); if (!c) return; selGroup = c.dataset.g || null; applyGroup(); });

/* ER diagram */
{
  const cols = [
    ['users', 'academic_years'],
    ['students', 'instructors', 'semesters'],
    ['projects', 'course_offerings'],
    ['project_members', 'project_advisors', 'evaluation_topics', 'defense_requests', 'risk_assessments', 'submission_rounds', 'documents'],
    ['notifications', 'defense_committees', 'interventions', 'progress_evaluations', 'submissions', 'project_proposals', 'thesis_submissions'],
    ['progress_evaluation_items', 'submission_reviews', 'submission_items'],
    ['evaluation_item_histories']
  ];
  const E = [
    ['users', 'students', 1], ['users', 'instructors', 1], ['users', 'notifications'],
    ['academic_years', 'semesters'], ['academic_years', 'projects'], ['semesters', 'course_offerings'], ['course_offerings', 'submission_rounds'],
    ['students', 'project_members'], ['projects', 'project_members'], ['instructors', 'project_advisors'], ['projects', 'project_advisors'],
    ['projects', 'evaluation_topics'], ['projects', 'submissions'], ['submission_rounds', 'submissions'],
    ['submissions', 'submission_items'], ['documents', 'submission_items'], ['submissions', 'submission_reviews'], ['instructors', 'submission_reviews'],
    ['projects', 'progress_evaluations'], ['submission_rounds', 'progress_evaluations'], ['instructors', 'progress_evaluations'],
    ['progress_evaluations', 'progress_evaluation_items'], ['evaluation_topics', 'progress_evaluation_items'], ['progress_evaluation_items', 'evaluation_item_histories'],
    ['projects', 'project_proposals'], ['documents', 'project_proposals'], ['projects', 'thesis_submissions'], ['documents', 'thesis_submissions'],
    ['projects', 'defense_requests'], ['defense_requests', 'defense_committees'], ['instructors', 'defense_committees'],
    ['projects', 'notifications', 2], ['projects', 'risk_assessments'], ['risk_assessments', 'interventions', 2], ['projects', 'interventions'], ['instructors', 'interventions']
  ];
  const NW = 178, NH = 38, CX = 200, RY = 60, PAD = 18, maxR = 7, HH = maxR * RY + 30;
  const pos = {};
  cols.forEach((c, ci) => { const top = (HH - c.length * RY) / 2 + 10; c.forEach((t, ri) => pos[t] = { x: PAD + ci * CX, y: top + ri * RY }); });
  const W = PAD * 2 + (cols.length - 1) * CX + NW;
  const svg = $('#er');
  svg.setAttribute('viewBox', `0 0 ${W} ${HH + 20}`);
  let s = `<defs>
    <marker id="crow" viewBox="0 0 12 12" refX="12" refY="6" markerWidth="12" markerHeight="12" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 6L12 0M0 6L12 6M0 6L12 12" stroke="var(--mute)" fill="none" stroke-width="1.3"/></marker>
    <marker id="one" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="12" markerHeight="12" orient="auto" markerUnits="userSpaceOnUse"><path d="M6 1V11M9 1V11" stroke="var(--mute)" stroke-width="1.3"/></marker>
    <marker id="one0" viewBox="0 0 12 12" refX="1" refY="6" markerWidth="12" markerHeight="12" orient="auto" markerUnits="userSpaceOnUse"><path d="M3 1V11M6 1V11" stroke="var(--mute)" stroke-width="1.3"/></marker>
    <marker id="zero1" viewBox="0 0 14 12" refX="1" refY="6" markerWidth="14" markerHeight="12" orient="auto" markerUnits="userSpaceOnUse"><circle cx="9" cy="6" r="3" fill="var(--card)" stroke="var(--mute)" stroke-width="1.2"/><path d="M3 1V11" stroke="var(--mute)" stroke-width="1.3"/></marker>
  </defs><g id="erE">`;
  E.forEach(([a, b, k]) => {
    const p = pos[a], q = pos[b]; if (!p || !q) return;
    const x1 = p.x + NW, y1 = p.y + NH / 2, x2 = q.x, y2 = q.y + NH / 2, dx = Math.max(40, (x2 - x1) * .45);
    s += `<path class="edge" data-a="${a}" data-b="${b}" d="M${x1} ${y1} C${x1 + dx} ${y1} ${x2 - dx} ${y2} ${x2} ${y2}" fill="none" stroke="var(--mute)" stroke-opacity=".55" stroke-width="1.4" marker-start="url(#${k === 2 ? 'zero1' : 'one0'})" marker-end="url(#${k === 1 ? 'one' : 'crow'})"/>`;
  });
  s += '</g>';
  Object.entries(pos).forEach(([t, p]) => {
    const g = tGroup[t], hub = t === 'projects';
    s += `<g class="node" data-t="${t}" tabindex="0" role="button" aria-label="${t}" style="cursor:pointer;transition:opacity .2s"><rect x="${p.x}" y="${p.y}" width="${NW}" height="${NH}" rx="9" fill="${hub ? '#6d4aff' : 'var(--card)'}" stroke="${g ? g[1] : 'var(--line)'}" stroke-width="${hub ? 2.5 : 1.6}"/><rect x="${p.x}" y="${p.y}" width="6" height="${NH}" rx="3" fill="${g ? g[1] : 'var(--line)'}"/><text x="${p.x + 14}" y="${p.y + 24}" font-size="13" font-weight="600" fill="${hub ? '#fff' : 'var(--ink)'}">${t}</text></g>`;
  });
  svg.innerHTML = s;
  const focusNode = t => {
    $$('#er .edge').forEach(e => { const on = t && (e.dataset.a === t || e.dataset.b === t); e.setAttribute('stroke', on ? 'var(--acc)' : 'var(--mute)'); e.setAttribute('stroke-opacity', on ? 1 : .55); e.setAttribute('stroke-width', on ? 2.6 : 1.4); e.style.opacity = !t || on ? 1 : .2; });
  };
  svg.addEventListener('mouseover', e => { const n = e.target.closest('.node'); focusNode(n ? n.dataset.t : null); });
  svg.addEventListener('mouseleave', () => focusNode(null));
  svg.addEventListener('focusin', e => { const n = e.target.closest('.node'); if (n) focusNode(n.dataset.t); });
  svg.addEventListener('click', e => { const n = e.target.closest('.node'); if (n) focusNode(n.dataset.t); });
}

/* ---------- 08 architecture ---------- */
{
  const box = (x, y, w, h, title, lines, kind) => {
    const col = { ok: ['var(--okbg)', 'var(--ok)'], doc: ['var(--docbg)', 'var(--doc)'], q: ['var(--warnbg)', 'var(--warn)'], no: ['var(--badbg)', 'var(--bad)'], u: ['var(--card)', 'var(--line)'] }[kind];
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${col[0]}" stroke="${col[1]}" stroke-width="1.6" ${kind === 'doc' || kind === 'q' ? 'stroke-dasharray="6 4"' : ''}/>
      <text x="${x + 14}" y="${y + 26}" font-size="15" font-weight="700" fill="var(--ink)">${esc(title)}</text>` +
      lines.map((l, i) => `<text x="${x + 14}" y="${y + 50 + i * 20}" font-size="12.5" fill="var(--ink)">${esc(l)}</text>`).join('');
  };
  const arr = (x1, y1, x2, y2, lab) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--acc)" stroke-width="2" marker-end="url(#ah2)"/>${lab ? `<text x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 - 7}" text-anchor="middle" font-size="11.5" fill="var(--mute)">${esc(lab)}</text>` : ''}`;
  let s = `<defs><marker id="ah2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--acc)"/></marker></defs>
    <text x="20" y="24" font-size="14" font-weight="700" fill="var(--acc)">สถาปัตยกรรมเป้าหมายตามเอกสาร (D1 5.4 · D4 1.3.4 · D3)</text>`;
  s += box(20, 40, 180, 150, 'ผู้ใช้งาน', ['นักศึกษา', 'อาจารย์ (4 หน้าที่)', 'ผู้ดูแลระบบ / เจ้าหน้าที่', 'ผ่านเว็บเบราว์เซอร์'], 'u');
  s += box(250, 40, 220, 150, 'Front-end', ['React 19 + TypeScript', 'React Router + Protected Route', 'Tailwind CSS', 'Responsive Design'], 'ok');
  s += box(520, 40, 220, 150, 'Back-end', ['Node.js + Express.js (TS)', 'ตรวจสิทธิ์และกฎ D3 ข้อ 9.4', 'คำนวณคะแนน / เปลี่ยนขั้นตอน', 'สร้างการแจ้งเตือน'], 'doc');
  s += box(790, 40, 180, 150, 'Database', ['Prisma ORM', 'MySQL', '37 ตาราง · 83 FK', 'utf8mb4'], 'doc');
  s += box(1010, 40, 170, 150, 'File Storage', ['ไฟล์เอกสารจริง', 'documents เก็บ', 'metadata + path', 'ไม่ระบุผู้ให้บริการ'], 'q');
  s += arr(200, 115, 248, 115) + arr(470, 115, 518, 115, 'เรียก API') + arr(740, 100, 788, 100, 'ORM') + `<path d="M740 160 C 900 230, 1000 220, 1095 192" fill="none" stroke="var(--acc)" stroke-width="2" marker-end="url(#ah2)"/><text x="900" y="232" font-size="11.5" fill="var(--mute)" text-anchor="middle">อัปโหลด / เปิดไฟล์ผ่าน API</text>`;
  s += `<line x1="20" y1="262" x2="1180" y2="262" stroke="var(--line)" stroke-dasharray="3 5"/>
    <text x="20" y="290" font-size="14" font-weight="700" fill="var(--acc)">สิ่งที่พบในเว็บไซต์ที่ deploy (W: projectseminar-three.vercel.app ตรวจ 17 ธ.ค. 2569)</text>`;
  s += box(20, 305, 180, 140, 'ผู้ใช้งาน', ['นักศึกษา: Google', '@email.kmutnb.ac.th', 'อาจารย์ / ผู้ดูแล', 'หรือโหมดสาธิต'], 'u');
  s += box(250, 305, 220, 140, 'React SPA บน Vercel', ['React · React Router', 'Tailwind · Recharts', 'Protected Route ตามบทบาท', 'ไม่มี API ของตนเอง'], 'ok');
  s += box(520, 305, 220, 140, 'Firebase Authentication', ['อีเมล + รหัสผ่าน', 'Google Sign-in', '(แทน bcrypt ใน D3)'], 'ok');
  s += box(790, 305, 180, 140, 'Cloud Firestore', ['NoSQL 9 collection', 'Security Rules', 'โหมดสาธิตใช้', 'localStorage'], 'ok');
  s += box(1010, 305, 170, 140, 'ไฟล์งาน', ['ลิงก์ Google Drive', 'ที่นักศึกษาแชร์เอง', 'ไม่มี File Storage'], 'q');
  s += arr(200, 375, 248, 375) + arr(470, 360, 518, 360, 'sign-in') + `<path d="M440 445 C 560 462, 760 462, 880 447" fill="none" stroke="var(--acc)" stroke-width="2" marker-end="url(#ah2)"/><text x="660" y="482" font-size="11.5" fill="var(--mute)" text-anchor="middle">Firebase SDK อ่าน/เขียนจากเบราว์เซอร์โดยตรง</text>`;
  $('#arch').innerHTML = s;
}
const tech = [
  ['Frontend', 'React 19 + TypeScript, React Router จัดการ Routing และ Protected Route ตามบทบาท, Tailwind CSS, Responsive Design (D1 5.4.1, 5.4.4)', 'React + React Router + Tailwind CSS (คลาส Tailwind และ Route ตามบทบาทในไฟล์ที่ deploy) · build ด้วย Vite · ซอร์สใน GitHub ระบุ react 19.2.8, react-router-dom 7, tailwindcss 4, TypeScript', 'ok', 'ตรงตามเอกสาร'],
  ['Backend', 'Node.js + Express.js ด้วย TypeScript (D1 5.4.2)', 'ไม่พบ API ของระบบเอง หน้าเว็บอ่านและเขียน Cloud Firestore จากเบราว์เซอร์โดยตรงผ่าน Firebase SDK และบังคับสิทธิ์ด้วย Firestore Security Rules (หน้า “หน้าที่ของอาจารย์” ระบุ “บังคับด้วยกฎ Firestore”)', 'no', 'ต่างจากเอกสาร'],
  ['Database', 'MySQL + Prisma ORM, 37 ตาราง 83 FK (D1 5.4.3, D3)', 'Cloud Firestore (NoSQL) 9 collection: users, workflows, changeRequests, events, feedback, notifications, weeklyReports, settings, signatures · ข้อมูลทั้ง 12 ขั้นของนักศึกษาหนึ่งคนอยู่ในเอกสาร workflows เดียว (steps + history)', 'no', 'ต่างจากเอกสาร'],
  ['Authentication', 'Protected Route ตามบทบาท (D1), password_hash เข้ารหัส bcrypt (D3 5.1), สมัครด้วยอีเมล @email.kmutnb.ac.th (D1 5.1.1)', 'Firebase Authentication: อีเมล + รหัสผ่าน และ Google Sign-in · นักศึกษาสมัครด้วยบัญชี Google โดเมน email.kmutnb.ac.th · มีโหมดสาธิต 3 บทบาทที่ไม่ใช้ Firebase', 'part', 'ครบตาม D1 แต่ใช้บริการ Firebase แทนตาราง users + bcrypt'],
  ['File Storage', '“File Storage” เก็บไฟล์จริง documents เก็บ metadata และ path ควบคุมสิทธิ์เปิดไฟล์ผ่าน API (D3 7.2, 10.3)', 'ไม่มีการอัปโหลดไฟล์เข้าระบบ นักศึกษาวางลิงก์ Google Drive (ตั้งแชร์ “ทุกคนที่มีลิงก์”) มีค่าตั้ง storageBucket ของ Firebase แต่ไม่พบการเรียกใช้', 'part', 'สิทธิ์เปิดไฟล์ขึ้นกับการตั้งแชร์ของนักศึกษา'],
  ['Deployment', 'เอกสารไม่ระบุ', 'Vercel (ตัวแปร VITE_VERCEL_ENV = production ในไฟล์ที่ deploy) และ Firebase project สำหรับ Auth/Firestore', 'ok', 'ยืนยันจากไฟล์ที่ deploy'],
  ['Data Visualization', 'Dashboard แสดงผลตัวชี้วัด (D1, D4 2.4.5) ไม่ระบุไลบรารี', 'Recharts (พบในไฟล์ที่ deploy และ package.json)', 'ok', ''],
  ['Source Code', 'เอกสารไม่ระบุที่เก็บโค้ด', 'repository w-natwara/project-seminar หยุดที่ commit ecdd9d2 (15 ก.ย. 2569) ซึ่งยังไม่มี Firebase หรือขั้นตอน 12 ขั้น เวอร์ชันที่ deploy จึงมาจากโค้ดที่ยังไม่อยู่ใน repository นี้', 'q', 'ควรอัปโหลดโค้ดล่าสุดเพื่อใช้อ้างอิงในเล่ม']
];
$('#techTable').innerHTML = `<thead><tr><th>ชั้น</th><th>ตามเอกสาร</th><th>พบในระบบที่ deploy</th><th>สถานะ</th></tr></thead><tbody>${tech.map(t => `<tr><td><b>${t[0]}</b></td><td>${t[1]}</td><td>${t[2]}</td><td>${tag(t[3], {ok:'ยืนยันแล้ว', no:'ต่างจากเอกสาร', part:'บางส่วน / ต่างจาก D3', q:'ยังต้องตรวจสอบ'}[t[3]])}${t[4] ? `<div class="ev small">${t[4]}</div>` : ''}</td></tr>`).join('')}</tbody>`;

/* ---------- 09 demo ---------- */
const screens = {
  student: [
    ['login', 'เข้าสู่ระบบ (ทุกบทบาท)', '/login', 'เข้าสู่ระบบและพาไปยังเมนูตามบทบาท', 'ชื่อผู้ใช้หรืออีเมล + รหัสผ่าน · เข้าสู่ระบบด้วย Google (นักศึกษา) · ลืมรหัสผ่าน · ลิงก์สมัครสมาชิก · ปุ่มเข้าสู่ระบบด่วน (Demo) 3 บทบาท', 'อีเมล/รหัสผ่าน หรือบัญชี Google', 'เข้าหน้าแรกของบทบาท', 'กรอกข้อมูลหรือกด Google → Firebase Authentication ตรวจสอบ → ไปหน้าแรกตามบทบาท', '1.3.1.1 เข้าสู่ระบบ · 1.3.4.1 Protected Route', 'ui', 'หัวหน้าจอระบุ “ภาควิชาวิศวกรรมคอมพิวเตอร์” ไม่ตรงกับชื่อภาควิชาในปริญญานิพนธ์'],
    ['register', 'สมัครสมาชิกนักศึกษา', '/register', 'ให้นักศึกษาสร้างบัญชีด้วยอีเมลมหาวิทยาลัย', 'ขั้น 1 เลือกบัญชี Google · ขั้น 2 กรอกข้อมูลและตั้งรหัสผ่าน', 'บัญชี Google @email.kmutnb.ac.th ชื่อ รหัสนักศึกษา กลุ่ม รหัสผ่าน', 'บัญชีนักศึกษาในระบบ', 'กดสมัครด้วย Google → ระบบตรวจโดเมนอีเมล → กรอกข้อมูล → บันทึกลง users', '1.3.1.1 สมัครสมาชิก', 'ui', 'ไม่ได้ทดสอบสมัครจริงเพื่อไม่สร้างบัญชีในระบบจริง'],
    ['student', 'ภาพรวมของฉัน (Dashboard)', '/student', 'สรุปสถานะโครงงานของนักศึกษา', 'ขั้นตอนปัจจุบันจาก 12 ขั้น · ร้อยละความก้าวหน้า · งาน Seminar ที่ผ่าน · ตรงเวลา/ล่าช้า/เลยกำหนด · คะแนนความก้าวหน้าแยกที่ปรึกษา/ผู้สอน (เต็ม 100) · คะแนนรายสัปดาห์ · กำหนดการ · การแจ้งเตือน', 'ไม่มี', 'ตัวชี้วัดและงานที่ต้องทำต่อ', 'เข้าสู่ระบบ → ดูงานถัดไป → ไปที่โครงงานของฉัน', '1.3.1.2 Dashboard', 'ui', ''],
    ['student-my-project', 'โครงงานของฉัน: ขั้นที่ 1 เสนอหัวข้อ', '/student/my-project', 'ศูนย์กลางการทำงาน 12 ขั้นใน 5 ระยะ', 'แถบระยะ Seminar → ยื่นเข้า SP → SP → สอบป้องกัน → ส่งเล่มและเกรด · ฟอร์มเสนอหัวข้อ (ชื่อ ประเภท เดี่ยว/คู่ สมาชิก ที่ปรึกษาหลัก/ร่วม ที่มา วัตถุประสงค์ ขอบเขต) · บันทึกร่าง/ส่ง · ยื่นคำขอเปลี่ยนหัวข้อ/ที่ปรึกษา', 'ข้อมูลหัวข้อโครงงาน', 'สถานะของแต่ละขั้น กำหนดส่งถัดไป คะแนนแยกผู้ตรวจ', 'กรอก → บันทึกร่าง → ส่งให้ที่ปรึกษา → รออนุมัติ → ขั้นถัดไปเปิด', '1.3.1.3 ข้อมูลโครงงาน · 1.3.1.4', 'ui', ''],
    ['student-step4', 'ขั้นที่ 4 แบบฟอร์มตรวจสอบความก้าวหน้า', '/student/my-project', 'กำหนดขอบเขตและหัวข้อประเมินของกลุ่มในแต่ละรอบ', 'ข้อมูลปริญญานิพนธ์ · กลุ่มสาขา · ขอบเขตทั้งหมด · หัวข้อรอบ 25/50/75/100 (เพิ่มหัวข้อ / หัวข้อกลุ่ม) · ดูตัวอย่างเอกสาร PDF', 'หัวข้อประเมินแต่ละรอบ', 'ไฟล์ PDF และรายการหัวข้อที่ใช้คำนวณคะแนน', 'กรอก → ดูตัวอย่าง PDF → ยื่นให้ที่ปรึกษาอนุมัติ', '1.3.1.4 กำหนดหัวข้อประเมิน', 'ui', 'หัวข้อกำหนดแยกต่อรอบ (D3 ใช้รายการหัวข้อเดียวของกลุ่ม)'],
    ['student-step5', 'ขั้นที่ 5 ประเมินความก้าวหน้า 25%', '/student/my-project', 'ส่งแบบประเมินความก้าวหน้ารอบ 25% และดูผล', 'คำอธิบายสูตร ผ่าน ÷ ทั้งหมด × 25 · ผู้ตรวจ 2 ฝ่าย · ต้องได้รับอนุมัติขั้นที่ 4 ก่อน', 'ความก้าวหน้ารายหัวข้อและไฟล์ประกอบ', 'ผลรายหัวข้อและคะแนนรอบของแต่ละฝ่าย', 'รอขั้นที่ 4 อนุมัติ → ส่งแบบประเมิน → รอผลสองฝ่าย → แก้ไขหัวข้อที่ไม่ผ่าน', '1.3.1.4 · 1.3.1.5', 'ui', 'ภาพแสดงสถานะก่อนขั้นที่ 4 อนุมัติ จึงยังไม่เห็นฟอร์มส่ง'],
    ['student-step9', 'ขั้นที่ 9 ยื่นคำร้องขอสอบป้องกัน', '/student/my-project', 'ยื่นคำร้องพร้อมสถานะความครบถ้วนของงาน', 'รายการความครบถ้วน 8 ขั้น · ฟอร์มคำร้องทั่วไป (เรื่อง เรียน ข้อความ โทรศัพท์ อีเมล วันที่) · ดูเอกสาร PDF', 'ข้อความคำร้อง', 'คำร้อง PDF รอที่ปรึกษาพิจารณา', 'กรอก → ยื่น → ที่ปรึกษาอนุมัติ (ได้แม้งานไม่ครบ โดยบันทึกงานค้าง)', '1.3.1.4 · 1.3.2.6', 'ui', ''],
    ['student-step11', 'ขั้นที่ 11 ส่งเล่มและผลงาน', '/student/my-project', 'ส่งเล่มฉบับสมบูรณ์และผลงานหลังสอบป้องกัน', 'ปีการศึกษา · ลิงก์ผลงาน (ระบบ/สื่อ/ซอร์สโค้ด) · ลิงก์ไฟล์เล่ม PDF', 'ลิงก์ Google Drive', 'สถานะการตรวจเล่ม', 'วางลิงก์ → ส่ง → ที่ปรึกษาตรวจ → เจ้าหน้าที่เห็นในคลังเล่ม', '1.3.1.6 · 1.3.3.5', 'part', 'ไฟล์ไม่ได้เก็บในระบบ ขึ้นกับการแชร์ใน Google Drive'],
    ['student-weekly-progress', 'ความก้าวหน้ารายสัปดาห์', '/student/weekly-progress', 'ส่งรายงานรายสัปดาห์และดูคะแนน', 'จำนวนสัปดาห์ที่ส่ง (เช่น 0/15) · รายการรอให้คะแนน · คะแนนเฉลี่ย · แนวโน้ม · ประวัติ', 'สรุปงานที่ทำ แผนสัปดาห์หน้า ปัญหา', 'ประวัติรายงานและคะแนน', 'กดส่งรายงานสัปดาห์ → อาจารย์ให้คะแนน → กราฟอัปเดต', '1.3.1.4 บันทึกความก้าวหน้ารายสัปดาห์', 'ui', ''],
    ['student-presentations', 'Seminar และการสอบ', '/student/presentations', 'ดูรอบ Seminar และข้อมูลสอบป้องกัน', 'ตารางรอบ Seminar: สิ่งที่ต้องส่ง กำหนดส่ง สถานะการส่ง ผลตรวจ · กรรมการสอบ · กำหนดการสอบ', 'ไม่มี (ส่งงานผ่านขั้นที่ 2)', 'สถานะรายรอบ กรรมการ กำหนดการ', 'ดูรอบ → กด “ส่งงาน” ไปยังขั้นที่ 2', '1.3.1.5 ผลการนำเสนอ/สอบ', 'ui', ''],
    ['student-documents', 'เอกสารของฉัน', '/student/documents', 'รวมไฟล์/ลิงก์ที่ส่งในทุกขั้น', 'รายการไฟล์ที่แนบในแต่ละขั้นและรายงานรายสัปดาห์', 'ไม่มี (แนบในแต่ละขั้น)', 'รายการเอกสาร', 'เปิดดูลิงก์เอกสารที่ส่งไปแล้ว', '1.3.1.6 จัดการเอกสาร', 'part', 'เป็นลิงก์ Google Drive ไม่มีการเก็บไฟล์ทุกฉบับในระบบ'],
    ['student-feedback', 'Feedback จากอาจารย์', '/student/feedback', 'รวมข้อเสนอแนะจากอาจารย์', 'รายการข้อเสนอแนะ · รับทราบ', 'ไม่มี', 'ข้อเสนอแนะ', 'อาจารย์ส่งข้อเสนอแนะ → นักศึกษารับทราบ', '1.3.1.7 Feedback', 'ui', ''],
    ['student-calendar', 'ปฏิทินงาน', '/student/calendar', 'กำหนดการสำคัญ', 'Seminar 4 รอบ · ประเมินความก้าวหน้า 25/50/75/100 · สถานะยังไม่ส่ง/ส่งแล้ว', 'ไม่มี', 'กำหนดการจากการตั้งค่ารายวิชา', 'ดูกำหนดการตามลำดับวัน', '1.3.1.8 ปฏิทินงาน', 'ui', ''],
    ['student-notifications', 'การแจ้งเตือน', '/student/notifications', 'แจ้งเมื่ออาจารย์อนุมัติ ส่งกลับ หรือให้คะแนน', 'รายการแจ้งเตือนจาก collection notifications', 'ไม่มี', 'การแจ้งเตือน', 'เกิดเหตุการณ์ → ระบบสร้างแจ้งเตือน', '1.3.1.8 การแจ้งเตือน', 'ui', 'แจ้งในระบบเท่านั้น'],
    ['student-settings', 'ตั้งค่า', '/student/settings', 'จัดการข้อมูลส่วนตัว', 'ข้อมูลส่วนตัว · กลุ่ม · อีเมล · เปลี่ยนรหัสผ่าน', 'ข้อมูลส่วนตัว', 'โปรไฟล์', 'แก้ไข → บันทึก', '1.3.1.10 จัดการโปรไฟล์', 'ui', '']
  ],
  instructor: [
    ['instructor', 'ภาพรวม Dashboard', '/instructor', 'ภาพรวมโครงงานและนักศึกษาที่ต้องติดตาม', 'การ์ด 8 ตัว · นักศึกษาความเสี่ยงสูง · กราฟสถานะ ความก้าวหน้า แนวโน้มรายสัปดาห์ การกระจายความเสี่ยง · ตารางโครงงาน', 'ภาคการศึกษา กลุ่ม ที่ปรึกษา สถานะ', 'ตัวชี้วัดและรายการโครงงาน', 'ดูภาพรวม → เลือกนักศึกษาที่ต้องติดตาม', '1.3.2.1 Dashboard', 'part', 'ยังแสดงข้อมูลจำลองชุดเดิม (32 คน ภาคการศึกษา 1/2567) ไม่ได้มาจาก 12 ขั้นที่พัฒนาใหม่ และไม่แยกมุมมองตามหน้าที่'],
    ['instructor-approvals', 'ตรวจงานนักศึกษา', '/instructor/approvals', 'รวมงานที่รออาจารย์ดำเนินการตามหน้าที่', 'สลับมุมมอง อาจารย์ที่ปรึกษา / อาจารย์ผู้สอน / กรรมการสอบ · กลุ่มที่ดูแล · งานรอฉันดำเนินการ · กลุ่มส่งล่าช้า · การ์ดแต่ละกลุ่มพร้อมขั้นที่รอ · รีเซ็ตข้อมูลสาธิต', 'เลือกหน้าที่และกลุ่ม', 'รายการงานรอตรวจ', 'เลือกหน้าที่ → เลือกกลุ่ม → เปิดขั้นที่รอ', '1.3.2.2 ติดตามโครงงาน · 1.3.2.6', 'ui', ''],
    ['instructor-approvals-detail', 'รายละเอียดกลุ่ม: พิจารณาหัวข้อ', '/instructor/approvals/:studentUid', 'ตรวจแต่ละขั้นของกลุ่มในหน้าเดียว', 'รายการ 12 ขั้นพร้อมสถานะ · ข้อมูลที่นักศึกษาส่ง · อนุมัติ / ส่งกลับให้แก้ไข · ข้อเสนอแนะ · ประวัติรวมการแก้ไขผลตรวจ · ปรับรายละเอียด/กำหนดส่งเฉพาะกลุ่ม (ผู้สอน)', 'ผลพิจารณาและข้อเสนอแนะ', 'สถานะขั้นและการแจ้งเตือนนักศึกษา', 'เลือกขั้น → อ่านข้อมูล → อนุมัติหรือส่งกลับ', '1.3.2.4 · 1.3.2.6', 'ui', ''],
    ['instructor-eval-step5', 'ตรวจประเมินความก้าวหน้า 25%', '/instructor/approvals/:studentUid', 'บันทึกผลรายหัวข้อแยกตามบทบาทผู้ตรวจ', 'สลับ อาจารย์ที่ปรึกษา / อาจารย์ผู้สอน · ผ่าน / ไม่ผ่าน / ปรับปรุงแก้ไข ต่อหัวข้อ · ความคิดเห็น · คำนวณคะแนนทันที · ลายมือชื่อ · ดูแบบฟอร์ม PDF', 'ผลรายหัวข้อ ความคิดเห็น ลายมือชื่อ', 'คะแนนรอบของฝ่ายตน (เต็ม 25)', 'เลือกบทบาท → ให้ผลทีละหัวข้อ → ตรวจคะแนน → บันทึกผลตรวจ', '1.3.2.5 ประเมินและคำนวณคะแนน', 'ok', 'ทดสอบ: เลือก ผ่าน ผ่าน ปรับปรุงแก้ไข ได้ “ผ่าน 2 ÷ 3 หัวข้อ × 25 = 16.67” และผ่านครบ 3 ได้ 25 ถูกต้องตามสูตร (การบันทึกผลในโหมดสาธิตยังไม่ถูกเก็บเมื่อกลุ่มยังไม่ส่งงาน)'],
    ['instructor-proposals', 'แบบเสนอโครงร่าง (PDF)', '/instructor/proposals', 'รายการแบบเสนอที่รอที่ปรึกษาลงนาม', 'รายการแบบเสนอ · กรองที่ฉันเป็นที่ปรึกษา/ทั้งหมด · สถานะรอลงนาม/รอตรวจ', 'ตัวกรอง', 'รายการแบบเสนอ', 'เลือกแบบเสนอ → เปิดเอกสาร', '1.3.2.6 อนุมัติแบบเสนอ', 'ui', ''],
    ['instructor-proposals-detail', 'ตรวจและลงนามแบบเสนอ', '/instructor/proposals/:studentUid', 'ตรวจเอกสาร PDF ที่ระบบสร้างและลงนาม', 'ตัวอย่างเอกสารแบบเสนอ · ลงลายมือชื่ออิเล็กทรอนิกส์ · อนุมัติ / ส่งกลับ', 'ลายมือชื่อ ผลพิจารณา', 'แบบเสนอที่ลงนามแล้ว', 'อ่าน → ลงนาม → อนุมัติหรือส่งกลับ', '1.3.2.6', 'ui', ''],
    ['instructor-course', 'ตั้งค่ารายวิชา (ผู้สอน)', '/instructor/course', 'กำหนดรอบและกำหนดส่งของรายวิชา', 'ปีการศึกษา · รอบ Seminar (เพิ่มรอบ รายการที่ต้องส่ง กำหนดส่ง) · กำหนดส่งรอบ 25/50/75/100', 'รอบ รายการ วันเวลา', 'กำหนดการที่นักศึกษาเห็น', 'ตั้งค่า → บันทึก → ปรับรายกลุ่มในหน้าตรวจงาน', '1.3.2.4 จัดการรอบ', 'ui', ''],
    ['instructor-requests', 'คำขอเปลี่ยนหัวข้อ / อาจารย์ที่ปรึกษา', '/instructor/requests', 'พิจารณาคำขอเปลี่ยนของนักศึกษา', 'รอพิจารณา / พิจารณาแล้ว · หัวข้อเดิม → ใหม่ · เหตุผล · อนุมัติ / ไม่อนุมัติ', 'ผลพิจารณา', 'หัวข้อหรือที่ปรึกษาใหม่ พร้อมประวัติ', 'อ่านคำขอ → อนุมัติหรือไม่อนุมัติ', '1.3.2.4 อนุมัติการเปลี่ยน', 'ui', ''],
    ['instructor-students', 'นักศึกษาทั้งหมด', '/instructor/students', 'ค้นหาข้อมูลนักศึกษา', 'ตารางนักศึกษา · กรองระดับความเสี่ยง · ค้นหา', 'คำค้น ระดับ', 'รายชื่อนักศึกษา', 'ค้นหา → ดูรายละเอียด', '1.3.2.3 ค้นหานักศึกษา', 'part', 'ยังเป็นข้อมูลจำลองชุดเดิม'],
    ['instructor-presentations', 'Presentation Assessment', '/instructor/presentations', 'ประเมินการนำเสนอ', 'สรุปการนำเสนอ · คำขอนำเสนอ · คะแนน Proposal / Progress / Pre-Final / Final', 'คะแนนรายด้าน', 'ระดับผลการนำเสนอ', 'เลือกนักศึกษา → ให้คะแนน', '1.3.2.5', 'part', 'ยังเป็นโมเดลเดิม (4 การนำเสนอ) และข้อมูลจำลอง ซ้ำซ้อนกับขั้นที่ 2 และ 5–8'],
    ['instructor-analytics', 'Learning Analytics', '/instructor/analytics', 'สถิติและกลุ่มที่ต้องติดตาม', 'นักศึกษาที่ต้องติดตามด่วน · คะแนนเฉลี่ย Weekly/Presentation · อัตราส่งตรงเวลา · Learning Score · กราฟรายสัปดาห์', 'ตัวกรอง', 'กราฟและรายชื่อ', 'ดูภาพรวม → เลือกนักศึกษาที่ต้องติดตาม', '1.3.2.7 วิเคราะห์การเรียนรู้', 'part', 'คำนวณจากข้อมูลจำลองชุดเดิมด้วยเกณฑ์ที่ไม่มีในเอกสาร'],
    ['instructor-documents', 'จัดการเอกสาร', '/instructor/documents', 'ตรวจเอกสารที่นักศึกษาส่ง', 'ตารางไฟล์ ประเภท ผู้ส่ง วันที่ ขนาด สถานะ เวอร์ชัน', 'ตัวกรองประเภท', 'รายการเอกสาร', 'กรอง → เปิดเอกสาร', '1.3.2.8 จัดการเอกสาร', 'part', 'แสดงข้อมูลจำลอง (ปี 2023) ไม่ได้ดึงลิงก์จาก 12 ขั้น'],
    ['instructor-notifications', 'ศูนย์แจ้งเตือน', '/instructor/notifications', 'อัปเดตงานที่ต้องตรวจ', 'ทั้งหมด / ยังไม่อ่าน / อ่านแล้ว · ทำเครื่องหมายว่าอ่านแล้ว', 'ไม่มี', 'การแจ้งเตือน', 'อ่าน → ไปยังงาน', '1.3.2.9 การแจ้งเตือน', 'part', 'รายการที่เห็นเป็นข้อความจำลอง'],
    ['instructor-settings', 'ตั้งค่า', '/instructor/settings', 'ข้อมูลส่วนตัว ลายมือชื่อ และการแจ้งเตือน', 'ข้อมูลส่วนตัว · ลายมือชื่ออิเล็กทรอนิกส์ (วาดหรืออัปโหลด) · ตัวเลือกการแจ้งเตือน · การแสดงคะแนน', 'ข้อมูลและลายเซ็น', 'โปรไฟล์และลายเซ็นที่ใช้ลงนาม', 'แก้ไข → บันทึก', '1.3.2.10 จัดการโปรไฟล์', 'ui', 'มีตัวเลือกแจ้งเตือนทางอีเมล แต่ D3 กำหนดแจ้งเตือนในระบบเท่านั้น']
  ],
  admin: [
    ['admin', 'Dashboard ผู้ดูแลระบบ', '/admin', 'ภาพรวมระบบ', 'จำนวนผู้ใช้ นักศึกษา อาจารย์ โครงงาน ความเสี่ยงสูง สำเร็จ · กราฟสถานะ · กิจกรรมล่าสุด', 'ไม่มี', 'สถิติภาพรวม', 'ดูภาพรวม', '1.3.3.1 Dashboard', 'part', 'ตัวเลขและกิจกรรมเป็นข้อมูลจำลองชุดเดิม'],
    ['admin-tracking', 'ติดตามโครงงาน / คลังเล่ม', '/admin/tracking', 'ติดตามทุกโครงงานและเล่มตามปีการศึกษา', 'สรุป โครงงาน สอบผ่าน พร้อมจบ มีงานล่าช้า · ตาราง ความคืบหน้า การส่งงาน คะแนนแยกผู้ตรวจ ผลสอบ เกรด/สถานะการศึกษา เล่ม ความพร้อมจบ · แท็บคลังเล่ม กรองปีการศึกษา', 'ปีการศึกษา', 'สถานะทุกโครงงาน (อ่านอย่างเดียว)', 'เลือกปี → ตรวจสถานะ → เปิดเล่ม', '1.3.3.5 · 1.3.3.7', 'ui', ''],
    ['admin-users', 'จัดการผู้ใช้งาน', '/admin/users', 'จัดการบัญชีและบทบาท', 'เพิ่มผู้ใช้งาน · ตัวกรอง · ตาราง ชื่อผู้ใช้ อีเมล บทบาท กลุ่ม สถานะ', 'ข้อมูลผู้ใช้', 'รายการผู้ใช้', 'เพิ่ม/แก้ไขผู้ใช้', '1.3.3.2–1.3.3.4', 'part', 'รายการที่เห็นเป็นข้อมูลจำลองชุดเดิม · ไม่พบหน้านำเข้ารายชื่อแยก (/admin/students พาไปหน้านี้)'],
    ['admin-duties', 'หน้าที่ของอาจารย์', '/admin/duties', 'กำหนดหน้าที่ให้บัญชีอาจารย์', 'ตาราง อาจารย์ × อาจารย์ผู้สอน / กรรมการสอบ / หัวหน้าภาควิชา', 'การเลือกหน้าที่', 'สิทธิ์ของอาจารย์แต่ละคน', 'เลือกช่อง → บันทึก · อาจารย์แก้หน้าที่ตนเองไม่ได้ (Firestore Rules)', '1.3.3.2 กำหนดหน้าที่', 'ui', ''],
    ['admin-projects', 'จัดการโครงงาน', '/admin/projects', 'จัดการข้อมูลโครงงาน', 'สรุปสถานะ · ตารางโครงงาน ที่ปรึกษา ความคืบหน้า สถานะ', 'ตัวกรองสถานะ', 'รายการโครงงาน', 'กรอง → จัดการ', '1.3.3.5', 'part', 'ข้อมูลจำลองชุดเดิม (32 โครงงาน) ซ้ำกับหน้าติดตามโครงงาน'],
    ['admin-criteria', 'จัดการเกณฑ์ประเมิน', '/admin/criteria', 'ตั้งค่าเกณฑ์', 'แท็บ Weekly Progress · Presentation Rubric · Risk Score Weights · Grade Thresholds · โหมดแก้ไข', 'เกณฑ์และน้ำหนัก', 'ชุดเกณฑ์', 'แก้ไข → บันทึก', '1.3.3.6', 'part', 'เกณฑ์เป็นของโมเดลเดิม ไม่ได้ใช้กับการตรวจ 25/50/75/100 หรือคะแนนสอบ'],
    ['admin-reports', 'รายงาน', '/admin/reports', 'ส่งออกรายงาน', 'รายงาน 5 ชนิด ปุ่ม PDF / Excel', 'เลือกรายงาน', 'ไฟล์รายงาน (ยังไม่ได้ทดสอบ)', 'เลือกรายงาน → ส่งออก', 'ไม่มีข้อขอบเขตตรง', 'q', 'ยังไม่ได้ทดสอบการส่งออก']
  ]
};
const roleNames = { student: 'นักศึกษา', instructor: 'อาจารย์', admin: 'ผู้ดูแลระบบ' };
let curRole = 'student', curScr = 0;
$('#roleTabs').innerHTML = Object.keys(screens).map(k => `<button class="chip" type="button" role="tab" aria-selected="${k === curRole}" aria-pressed="${k === curRole}" data-r="${k}">${roleNames[k]} <b>${screens[k].length}</b></button>`).join('');
const drawScr = () => {
  const list = screens[curRole];
  $('#sList').innerHTML = list.map((s, i) => `<button type="button" role="tab" aria-selected="${i === curScr}" data-i="${i}">${s[1]}</button>`).join('');
  const s = list[curScr];
  $('#sDetail').innerHTML = `<figure class="shot" style="margin:0"><img src="assets/screens/${s[0]}.jpg" alt="ภาพหน้าจอ ${esc(s[1])}" width="1440" height="900"><figcaption><span class="url">${s[2]}</span> · ภาพจริง โหมดสาธิต · คลิกเพื่อขยาย</figcaption></figure>
    <h3>${s[1]} ${tag(s[9])}</h3><p>${s[3]}</p>
    <details class="more"><summary>ฟังก์ชัน ข้อมูลเข้า–ออก และขอบเขต</summary><dl><dt>เส้นทาง</dt><dd><span class="url">${s[2]}</span></dd>
    <dt>ฟังก์ชัน</dt><dd>${s[4]}</dd><dt>ข้อมูลรับเข้า</dt><dd>${s[5]}</dd>
    <dt>ผลลัพธ์ที่แสดง</dt><dd>${s[6]}</dd><dt>ขั้นตอน</dt><dd>${s[7]}</dd><dt>ขอบเขต</dt><dd>${s[8]}</dd>
    ${s[10] ? `<dt>ข้อสังเกต</dt><dd>${s[10]}</dd>` : ''}</dl></details>`;
};
$('#roleTabs').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; curRole = b.dataset.r; curScr = 0; $$('#roleTabs .chip').forEach(c => { c.setAttribute('aria-pressed', c === b); c.setAttribute('aria-selected', c === b); }); drawScr(); });
$('#sList').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; curScr = +b.dataset.i; drawScr(); });
drawScr();

/* ---------- 10 coverage ---------- */
const COV = { ok: ['#1f9d60', 'ทำงานได้จริง'], ui: ['#6d4aff', 'พบว่าพัฒนาแล้ว'], part: ['#d08a1a', 'พบบางส่วน'], q: ['#7b819e', 'ยังตรวจสอบไม่ได้'], no: ['#d0453b', 'ไม่พบในระบบ'] };
const cov = [
  ['g', 'ขอบเขตของระบบสำหรับนักศึกษา (D4 1.3.1)'],
  ['1.3.1.1', 'สมัครสมาชิกด้วยอีเมล @email.kmutnb.ac.th และเข้าสู่ระบบ', 'Register / Login', 'Student', 'บัญชีและสิทธิ์', 'ui', 'หน้า /register (Google @email.kmutnb.ac.th) และ /login (อีเมล+รหัสผ่าน, Google) ผ่าน Firebase Authentication · ทดสอบเฉพาะโหมดสาธิต'],
  ['1.3.1.2', 'Dashboard: สถานะ ขั้นตอน งานด่วน ร้อยละความก้าวหน้า งานใกล้/เลยกำหนด ผลล่าสุด', 'Student Dashboard', 'Student', 'ภาพรวมโครงงาน', 'ui', '/student แสดงขั้นปัจจุบันจาก 12 ขั้น ร้อยละ การส่งงาน คะแนนแยกผู้ตรวจ กำหนดการ'],
  ['1.3.1.3', 'ข้อมูลโครงงาน ประเภท สมาชิกเดี่ยว/คู่ เลือกที่ปรึกษา ยื่นเปลี่ยนหัวข้อ/ที่ปรึกษา', 'เสนอหัวข้อและจัดการข้อมูล', 'Student', 'ข้อมูลโครงงานพร้อมประวัติ', 'ui', 'ขั้นที่ 1 และปุ่ม “ยื่นคำขอ” เปลี่ยนหัวข้อ/ที่ปรึกษา (collection changeRequests)'],
  ['1.3.1.4', 'ส่งงาน Seminar · แบบเสนอ PDF · กำหนดหัวข้อประเมิน · ส่งแบบประเมิน 25–100%', 'ส่งงานตามรอบ', 'Student', 'ประวัติการส่งพร้อมวันเวลา', 'ui', 'ขั้นที่ 2–8 และรายงานรายสัปดาห์ · ระบบสร้าง PDF ของแบบเสนอและแบบฟอร์มตรวจสอบความก้าวหน้า'],
  ['1.3.1.5', 'ผลการนำเสนอ ผลรายหัวข้อ คะแนนรายรอบแยกผู้ตรวจ กรรมการ กำหนดการ และผลสอบ', 'ดูผลประเมิน', 'Student', 'ผลประเมินแยกผู้ตรวจ', 'ui', 'คะแนน 25–100% แยกที่ปรึกษา/ผู้สอน · หน้า Seminar และการสอบ แสดงกรรมการและกำหนดการ'],
  ['1.3.1.6', 'อัปโหลดงานรายรอบ ฉบับแก้ไข คำร้อง เอกสารก่อน/หลังสอบ เล่ม เก็บทุกฉบับ', 'จัดการเอกสาร', 'Student', 'ไฟล์และประวัติฉบับ', 'part', 'แนบเป็นลิงก์ Google Drive ไม่ได้อัปโหลดเข้าระบบ · ประวัติเก็บการกระทำ (ส่ง/อนุมัติ/ส่งกลับ) แต่ไม่พบการเก็บเนื้อหาทุกฉบับแยกเป็นเวอร์ชัน'],
  ['1.3.1.7', 'รวบรวมข้อเสนอแนะจากที่ปรึกษาและกรรมการ', 'Feedback', 'Student', 'ข้อเสนอแนะ', 'ui', '/student/feedback (collection feedback) พร้อมรับทราบ'],
  ['1.3.1.8', 'ปฏิทินกำหนดการ และแจ้งเตือนตามเหตุการณ์', 'ปฏิทิน / แจ้งเตือน', 'Student', 'กำหนดการ การแจ้งเตือน', 'ui', 'ปฏิทินดึงกำหนดส่งจากการตั้งค่ารายวิชา · การแจ้งเตือนใน collection notifications'],
  ['1.3.1.9', 'ติดตามสถานะอนุมัติเกรด (ครบ / ก่อนฝึกงาน) งานค้าง และประวัติทุกขั้นตอน', 'ติดตามสถานะการอนุมัติ', 'Student', 'สถานะเกรดและงานค้าง', 'ui', 'ขั้นที่ 12 แสดงประเภทการอนุมัติและงานค้าง · ประวัติในแต่ละขั้น'],
  ['1.3.1.10', 'จัดการโปรไฟล์', 'Settings', 'Student', 'ข้อมูลส่วนตัว', 'ui', '/student/settings'],
  ['g', 'ขอบเขตของระบบสำหรับอาจารย์ (D4 1.3.2)'],
  ['1.3.2.1', 'Dashboard แยกมุมมองผู้สอน ที่ปรึกษา หัวหน้าภาค', 'Instructor Dashboard', 'Instructor', 'ภาพรวมตามหน้าที่', 'part', '/instructor ยังใช้ข้อมูลจำลองชุดเดิมและมีมุมมองเดียว · มุมมองตามหน้าที่พบในหน้า “ตรวจงานนักศึกษา” (ที่ปรึกษา/ผู้สอน/กรรมการ) · ไม่พบมุมมองหัวหน้าภาค'],
  ['1.3.2.2', 'ติดตามโครงงาน สิ่งที่แต่ละกลุ่มต้องส่งและกำหนดส่ง', 'ติดตามโครงงาน', 'Instructor', 'สถานะความก้าวหน้า', 'ui', '/instructor/approvals: งานรอดำเนินการ กลุ่มส่งล่าช้า สถานะ 12 ขั้นต่อกลุ่ม'],
  ['1.3.2.3', 'ค้นหาและแสดงข้อมูลติดต่อนักศึกษา', 'ค้นหานักศึกษา', 'Instructor', 'ข้อมูลนักศึกษา', 'part', '/instructor/students ยังเป็นข้อมูลจำลองชุดเดิม'],
  ['1.3.2.4', 'กำหนดรอบ Seminar รายการส่ง กำหนดส่ง ปรับรายกลุ่ม 4 รอบประเมิน อนุมัติคำขอเปลี่ยน', 'จัดการรอบการส่งงาน', 'อาจารย์ผู้สอน', 'รอบและกำหนดส่ง', 'ui', '/instructor/course · ปรับเฉพาะกลุ่มในหน้ารายละเอียดกลุ่ม · /instructor/requests'],
  ['1.3.2.5', 'บันทึกผลรายหัวข้อแยกผู้ตรวจ แก้ผลพร้อมประวัติ คำนวณคะแนนอัตโนมัติ', 'ตรวจประเมิน / คำนวณคะแนน', 'ที่ปรึกษา · ผู้สอน · System', 'ผลประเมิน คะแนนรายรอบ', 'ok', 'ทดสอบในหน้าตรวจรอบ 25%: ผ่าน 2/3 = 16.67 และ 3/3 = 25 ถูกต้อง · มีตัวนับการแก้ผลและประวัติ · ยังไม่ได้ทดสอบวงจรบันทึก–แก้ไขครบ'],
  ['1.3.2.6', 'อนุมัติแบบเสนอ คำร้องสอบ เลือกกรรมการ บันทึกผลสอบ อนุมัติเกรด', 'ตรวจสอบและอนุมัติ', 'อาจารย์ที่ปรึกษา', 'สถานะอนุมัติ', 'ui', 'แบบเสนอพร้อมลงนาม (/instructor/proposals) · ขั้นที่ 9 อนุมัติได้แม้งานไม่ครบ · ขั้นที่ 10 กรรมการ คะแนน 0–100 ผลสอบ · ขั้นที่ 12 อนุมัติเกรด 2 แบบ'],
  ['1.3.2.7', 'สถิติ แนวโน้ม จำแนกกลุ่มผลงานดีและกลุ่มเสี่ยง', 'Learning Analytics', 'Instructor', 'ข้อมูลกลุ่มเสี่ยง', 'part', '/instructor/analytics ใช้ข้อมูลจำลองชุดเดิม และเกณฑ์ที่ไม่มีในเอกสาร'],
  ['1.3.2.8', 'ตรวจ ดาวน์โหลด ตอบกลับเอกสาร', 'จัดการเอกสาร', 'Instructor', 'เอกสารและความคิดเห็น', 'part', 'ตรวจและตอบกลับได้ในแต่ละขั้น แต่หน้า /instructor/documents ยังเป็นข้อมูลจำลอง (ปี 2023)'],
  ['1.3.2.9', 'แจ้งเตือนเมื่อมีงานส่ง คำร้อง เล่ม ได้รับเลือกเป็นกรรมการ หรือถึงกำหนด', 'แจ้งเตือน', 'Instructor', 'การแจ้งเตือน', 'part', 'มี collection notifications แต่หน้าแจ้งเตือนของอาจารย์แสดงข้อความจำลอง'],
  ['1.3.2.10', 'จัดการโปรไฟล์และการตั้งค่าบัญชี', 'Settings', 'Instructor', 'ข้อมูลส่วนตัว', 'ui', '/instructor/settings รวมลายมือชื่ออิเล็กทรอนิกส์'],
  ['g', 'ขอบเขตของระบบสำหรับผู้ดูแลระบบ (D4 1.3.3)'],
  ['1.3.3.1', 'Dashboard จำนวนผู้ใช้ สถิติโครงงาน การใช้งานระบบ', 'Admin Dashboard', 'Admin', 'สถิติภาพรวม', 'part', '/admin ตัวเลขเป็นข้อมูลจำลองชุดเดิม'],
  ['1.3.3.2', 'จัดการผู้ใช้ กำหนดสิทธิ์ สร้างบัญชีอาจารย์ กำหนดหน้าที่หัวหน้าภาค/กรรมการ', 'จัดการผู้ใช้งาน / กำหนดสิทธิ์', 'Admin', 'บัญชีและสิทธิ์', 'ui', '/admin/duties กำหนดผู้สอน/กรรมการ/หัวหน้าภาค (บังคับด้วย Firestore Rules) · /admin/users มีปุ่มเพิ่มผู้ใช้'],
  ['1.3.3.3', 'นำเข้ารายชื่อ ตรวจสอบ เพิ่มนักศึกษา', 'จัดการนักศึกษา', 'Admin', 'รายชื่อนักศึกษา', 'part', 'เพิ่มผู้ใช้ได้ใน /admin/users ไม่พบหน้านำเข้ารายชื่อ (/admin/students พาไปหน้าผู้ใช้)'],
  ['1.3.3.4', 'เพิ่มและแก้ไขข้อมูลอาจารย์', 'จัดการอาจารย์', 'Admin', 'รายชื่ออาจารย์', 'part', 'รวมอยู่ใน /admin/users (รายการเป็นข้อมูลจำลอง)'],
  ['1.3.3.5', 'โครงงานทั้งหมด ขั้นตอนและวันที่อัปเดต ผลสอบ เกรด เล่ม ค้นตามปีการศึกษา', 'จัดการ/ตรวจสอบโครงงาน', 'Admin', 'สถานะทุกโครงงาน คลังเล่ม', 'ui', '/admin/tracking: ความคืบหน้า การส่งงาน คะแนน ผลสอบ เกรด เล่ม ความพร้อมจบ และคลังเล่มตามปีการศึกษา'],
  ['1.3.3.6', 'ตั้งค่าเกณฑ์การให้คะแนนการนำเสนอและการสอบ', 'จัดการเกณฑ์', 'Admin', 'ชุดเกณฑ์', 'part', '/admin/criteria เป็นเกณฑ์ของโมเดลเดิม (รายสัปดาห์ 30, น้ำหนัก Risk) ไม่ได้เชื่อมกับคะแนนสอบ 0–100'],
  ['1.3.3.7', 'ดูผลประเมิน ผลสอบ เกรด ผลอนุมัติได้ แต่แก้ไขไม่ได้', 'สิทธิ์อ่านอย่างเดียว', 'Admin', 'ข้อมูลมีแหล่งที่มาเดียว', 'q', 'หน้าติดตามของผู้ดูแลแสดงแบบอ่านอย่างเดียว แต่ยังไม่ได้ทดสอบ Firestore Rules ด้วยบัญชีจริง'],
  ['g', 'ขอบเขตด้านเทคโนโลยีและการดำเนินงาน (D4 1.3.4–1.3.5)'],
  ['1.3.4.1', 'React 19 + TypeScript + React Router (Protected Route) + Tailwind CSS', 'Front-end', 'ทุกบทบาท', 'ส่วนแสดงผล', 'ok', 'ไฟล์ที่ deploy และ package.json · เปิดทุกเมนู 3 บทบาทได้โดยไม่มี error'],
  ['1.3.4.2', 'Node.js + Express.js (TypeScript)', 'Back-end', 'System', 'API', 'no', 'ไม่พบ API ของระบบเอง ใช้ Firebase (Auth + Firestore) จากเบราว์เซอร์โดยตรง'],
  ['1.3.4.3', 'MySQL + Prisma ORM 37 ตาราง', 'Database', 'System', 'ฐานข้อมูลกลาง', 'no', 'ใช้ Cloud Firestore (NoSQL) 9 collection แทน'],
  ['1.3.4.4', 'Responsive Design', 'UI/UX', 'ทุกบทบาท', 'ใช้ได้ทุกอุปกรณ์', 'q', 'ยังไม่ได้ทดสอบหลายขนาดจอ'],
  ['1.3.5.2', 'CMS: Workflow อนุมัติ · Versioning · สิทธิ์ตามบทบาท', 'Content Management', 'System', 'เนื้อหาและขั้นตอนอนุมัติ', 'ui', 'Workflow 12 ขั้น สถานะ ร่าง/รอตรวจ/อนุมัติ/ต้องแก้ไข ประวัติการกระทำ สิทธิ์ตามหน้าที่ · Versioning ของเนื้อหายังไม่ชัด'],
  ['1.3.5.2', 'LA 4 กระบวนการ', 'Learning Analytics', 'Instructor · Student', 'ตัวชี้วัด กลุ่มเสี่ยง', 'part', 'Data Collection จาก 12 ขั้นและรายงานรายสัปดาห์มีแล้ว · Diagnosis บางส่วน (ล่าช้า/คะแนน) · Prediction ใช้ข้อมูลจำลอง · ไม่พบ Intervention'],
  ['g', 'วัตถุประสงค์ที่ต้องมีผลการประเมิน (D4 1.2)'],
  ['วัตถุประสงค์ 2', 'ประเมินประสิทธิภาพของผู้ใช้งานที่มีต่อระบบ', 'ทดลองใช้และประเมิน', 'ผู้ใช้ 3 บทบาท', 'ผลการประเมินประสิทธิภาพ', 'q', 'ยังไม่พบเครื่องมือหรือผลการประเมิน (ตามแผน D1 ข้อ 7 อยู่ในช่วงทดลองใช้/ประเมินผล)'],
  ['วัตถุประสงค์ 3', 'ศึกษาความพึงพอใจของผู้ใช้งาน', 'แบบสอบถามความพึงพอใจ', 'ผู้ใช้ 3 บทบาท', 'ผลความพึงพอใจ', 'q', 'ยังไม่พบเครื่องมือหรือผลการประเมิน']
];
let covF = null;
const covRows = cov.filter(r => r[0] !== 'g');
$('#covLegend').innerHTML = Object.entries(COV).map(([k, v]) => `<span class="tag" style="background:${v[0]};color:#fff;text-shadow:0 1px 2px #0006">${v[1]} · ${covRows.filter(r => r[5] === k).length}</span>`).join('') + `<span class="tag t-doc">ระบุไว้ในขอบเขต · ${covRows.length}</span>`;
$('#covBar').innerHTML = Object.entries(COV).map(([k, v]) => { const n = covRows.filter(r => r[5] === k).length; return n ? `<div style="flex:${n};background:${v[0]}" title="${v[1]} ${n}">${n}</div>` : ''; }).join('');
$('#covFilt').innerHTML = `<button class="chip" type="button" aria-pressed="true" data-f="">ทั้งหมด</button>` + Object.entries(COV).map(([k, v]) => `<button class="chip" type="button" aria-pressed="false" data-f="${k}">${v[1]}</button>`).join('');
const drawCov = () => {
  let body = '';
  cov.forEach(r => {
    if (r[0] === 'g') { if (!covF) body += `<tr class="grp"><td colspan="6">${r[1]}</td></tr>`; return; }
    if (covF && r[5] !== covF) return;
    const v = COV[r[5]];
    body += `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td><span class="tag" style="background:${v[0]}1f;color:${v[0]}">${v[1]}</span><div class="ev">${r[6]}</div></td></tr>`;
  });
  $('#covTable').innerHTML = `<thead><tr><th>ข้อ</th><th>ขอบเขตตามเอกสาร</th><th>ฟังก์ชันระบบ</th><th>ผู้ใช้งาน</th><th>ผลลัพธ์</th><th>หลักฐานในระบบจริง</th></tr></thead><tbody>${body}</tbody>`;
  $$('#covFilt .chip').forEach(c => c.setAttribute('aria-pressed', (c.dataset.f || null) === covF));
};
$('#covFilt').addEventListener('click', e => { const c = e.target.closest('.chip'); if (!c) return; covF = c.dataset.f || null; drawCov(); });
drawCov();

const issues = [
  ['เทคโนโลยีที่ deploy ต่างจากเอกสาร', 'D1 ข้อ 5.4 และ D4 1.3.4 กำหนด Node.js + Express.js และ MySQL + Prisma ORM (37 ตารางตาม D3) แต่เว็บไซต์ที่ deploy ใช้ Firebase Authentication และ Cloud Firestore (9 collection) จากเบราว์เซอร์โดยตรง ไม่มี Back-end ของตนเอง ต้องตัดสินว่าจะปรับเอกสาร (บทที่ 1, 3 และแบบฐานข้อมูล) ให้ตรงกับระบบ หรือปรับระบบให้ตรงกับเอกสาร'],
  ['ระบบมีข้อมูลสองชุดอยู่ร่วมกัน', 'กระบวนการ 12 ขั้น (นักศึกษา หน้าตรวจงาน คลังเล่ม) ใช้ข้อมูลจริง/ข้อมูลสาธิตชุดใหม่ แต่ Dashboard อาจารย์และผู้ดูแล, นักศึกษาทั้งหมด, Presentation Assessment, Learning Analytics, จัดการเอกสาร, แจ้งเตือนอาจารย์, จัดการผู้ใช้/โครงงาน และเกณฑ์ประเมิน ยังแสดงข้อมูลจำลองชุดเดิม (32 คน ภาคการศึกษา 1/2567) ตัวเลขในหน้าเหล่านี้จึงยังใช้เป็นผลของระบบไม่ได้'],
  ['เกณฑ์ความเสี่ยง', 'เอกสารยังไม่กำหนดเกณฑ์และจำนวนระดับ (ใช้ GOOD / NORMAL / AT_RISK ชั่วคราว) ระบบจริงใช้ Low / Medium / High พร้อมน้ำหนัก 40/30/15/10/5 และเกณฑ์ 80/60 ซึ่งไม่ปรากฏในเอกสาร'],
  ['หัวข้อประเมินกำหนดต่อรอบ หรือรายการเดียวของกลุ่ม', 'D3 ออกแบบ evaluation_topics เป็นรายการเดียวของกลุ่มใช้ทุกรอบ (ข้อสมมติ 10.1 ข้อ 14) ส่วนระบบจริงให้กำหนดหัวข้อแยกของรอบ 25/50/75/100 ในแบบฟอร์มตรวจสอบความก้าวหน้า (ขั้นที่ 4) และรองรับ “หัวข้อกลุ่ม” ที่ไม่นับคะแนน'],
  ['การเก็บไฟล์และฉบับย้อนหลัง', 'D3 กำหนด File Storage และเก็บทุกฉบับด้วย version_no ระบบจริงให้นักศึกษาวางลิงก์ Google Drive และเก็บประวัติการกระทำ ไม่พบการเก็บเนื้อหาทุกฉบับแยกกัน การเข้าถึงไฟล์จึงขึ้นกับการตั้งแชร์ของนักศึกษา'],
  ['ชื่อภาควิชาบนหน้า Login และสมัครสมาชิก', 'หน้า Login และสมัครสมาชิกของระบบจริงระบุ “ภาควิชาวิศวกรรมคอมพิวเตอร์” แต่ปริญญานิพนธ์ระบุภาควิชาคอมพิวเตอร์ศึกษา คณะครุศาสตร์อุตสาหกรรม'],
  ['ซอร์สโค้ดใน GitHub ไม่ตรงกับเวอร์ชันที่ deploy', 'repository w-natwara/project-seminar หยุดที่ commit ecdd9d2 (15 ก.ย. 2569) ซึ่งยังเป็นส่วนหน้าจอกับข้อมูลจำลอง ไม่มี Firebase หรือ 12 ขั้น เวอร์ชันที่ deploy จึงมาจากโค้ดที่ยังไม่ได้อัปโหลด'],
  ['บทบาท “ผู้ดูแลระบบ” นิยามต่างกัน', 'D1 ข้อ 5.3 ให้ผู้ดูแลระบบจัดการผู้ใช้ ข้อมูล และเกณฑ์ ขณะที่ D2 ส่วนที่ 3 นิยามเป็นเจ้าหน้าที่ภาควิชาที่ตรวจสอบแบบอ่านอย่างเดียว D4 ข้อ 1.3.3 รวมทั้งสองแบบ และ D3 ข้อ 10.1 ข้อ 10 ตั้งข้อสมมติว่าจัดการข้อมูลพื้นฐานได้แต่แก้ผลไม่ได้'],
  ['จำนวนข้อขอบเขตไม่เท่ากันระหว่างแบบเสนอโครงร่างกับบทที่ 1', 'D1 มีนักศึกษา 9 ข้อ อาจารย์ 8 ข้อ ผู้ดูแล 6 ข้อ ส่วน D4 มี 10, 10 และ 7 ข้อ (ขยายจาก D2) หน้านี้ใช้ D4 เป็นหลักเพราะเป็นฉบับล่าสุด'],
  ['คะแนนรายสัปดาห์ กับ ประเมิน 4 รอบ', 'D1 ข้อ 5.4.3 ระบุจัดเก็บ “คะแนนการประเมินรายสัปดาห์” และ D4 1.3.1.4 ใช้คำว่า “บันทึกความก้าวหน้ารายสัปดาห์” ขณะที่ D2 และ D3 ใช้การประเมิน 4 รอบ (25/50/75/100%) ระบบจริงมีทั้งรายงานรายสัปดาห์ที่อาจารย์ให้คะแนน และการประเมิน 4 รอบ ซึ่ง D3 ยังไม่มีตารางรองรับรายงานรายสัปดาห์'],
  ['ช่วงเวลาตรวจสอบเล่มปริญญานิพนธ์', 'D2 ส่วนอาจารย์ กิจกรรมข้อ 5 ระบุ “ตรวจสอบสถานะการส่งเล่ม…ก่อนการสอบป้องกัน” แต่ D2 ตาราง 1–2, D4 และระบบจริง (ขั้นที่ 11) ระบุว่าส่งเล่ม “หลังการสอบป้องกัน”'],
  ['ผู้บันทึกผลสอบขั้นสุดท้าย และรูปแบบคะแนนสอบ', 'D2 ระบุว่าอาจารย์ที่ปรึกษาและกรรมการ “ร่วมกันบันทึก” ผลผ่าน/ไม่ผ่าน ส่วน D3 ข้อ 10.1 ข้อ 8 ตั้งข้อสมมติว่าที่ปรึกษาบันทึกผลขั้นสุดท้ายเอง และคะแนนอาจเป็นคะแนนรวมหรือรายเกณฑ์ ระบบจริงให้กรรมการกรอกคะแนนรวม 0–100'],
  ['ช่องทางแจ้งเตือน', 'D3 ข้อ 10.1 ข้อ 11 เก็บเฉพาะแจ้งเตือนในระบบ (in-app) แต่หน้าตั้งค่าของอาจารย์ในระบบจริงมีตัวเลือก “แจ้งเตือนผ่านอีเมล”'],
  ['ประเด็นที่ D3 ระบุว่าต้องยืนยันกับอาจารย์ที่ปรึกษา', 'อาจารย์ที่ปรึกษาร่วม (ระบบจริงรองรับแล้ว) · เกรดรายบุคคลหรือรายกลุ่ม · รายชื่อผู้ยื่นขอจบ · จำนวนวันที่ถือว่า “สถานะค้าง” และ “ใกล้ถึงกำหนด” · ประเภทโครงงาน (ระบบจริงใช้ 5 ตัวเลือกคงที่)']
];
const issueHtml = (s, i) => `<details class="iss"><summary><span class="num">${String(i + 1).padStart(2, '0')}</span>${s[0]}</summary><p>${s[1]}</p></details>`;
$('#issues').innerHTML = issues.slice(0, 5).map(issueHtml).join('');
$('#issuesMore').innerHTML = issues.slice(5).map((x, i) => issueHtml(x, i + 5)).join('');

/* ---------- navigation, presentation, misc ---------- */
const secs = $$('main > section');
secs.forEach(s => { const h = s.querySelector('h2'); if (h) h.insertAdjacentHTML('beforebegin', `<span class="kicker">${esc(s.dataset.title)}</span>`); });
const navLinks = $$('#nav a');
const navFor = id => id === 'overview-2' ? 'overview' : id;
let cur = 0;
const setCur = i => {
  cur = i;
  const id = navFor(secs[i].id);
  navLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + id));
  const ns = document.getElementById('navSel'); if (ns && ns.options.length) ns.value = id;
  const k = navLinks.findIndex(a => a.getAttribute('href') === '#' + id);
  $('#secLbl').textContent = `${k + 1}/${navLinks.length} · ${secs[i].dataset.title}`;
  const on = navLinks[k], nav = $('#nav');
  if (on && nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: on.offsetLeft - nav.clientWidth / 2 + on.offsetWidth / 2, behavior: 'auto' });
};
const onScroll = () => {
  const y = scrollY + document.querySelector('.top').offsetHeight + 60;
  let i = 0; secs.forEach((s, k) => { if (s.offsetTop <= y) i = k; });
  if (i !== cur) setCur(i);
  const h = document.documentElement.scrollHeight - innerHeight;
  $('#progBar').style.width = (h > 0 ? scrollY / h * 100 : 0) + '%';
  $('#toTop').classList.toggle('show', scrollY > 600);
};
addEventListener('scroll', onScroll, { passive: true });
/* header height -> scroll offset; tabs scroll explicitly (no hash jump) */
const top = $('.top'), setHdr = () => { const h = top.offsetHeight; document.documentElement.style.setProperty('--hdr', h + 'px'); };
setHdr(); new ResizeObserver(setHdr).observe(top);
const goTo = id => { const s = document.getElementById(id); if (s) s.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); };
$('#nav').addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); goTo(a.getAttribute('href').slice(1)); });
$('.brand').addEventListener('click', e => { e.preventDefault(); goTo('overview'); });
const navSel = $('#navSel');
navSel.innerHTML = navLinks.map(a => `<option value="${a.getAttribute('href').slice(1)}">${esc(a.textContent)}</option>`).join('');
navSel.addEventListener('change', () => goTo(navSel.value));
setCur(0); onScroll();
const go = d => { const i = Math.max(0, Math.min(secs.length - 1, cur + d)); secs[i].scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
$('#prevSec').addEventListener('click', () => go(-1));
$('#nextSec').addEventListener('click', () => go(1));
$('#secLbl').addEventListener('click', () => go(0));
$('#toTop').addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
addEventListener('keydown', e => {
  if (e.target.closest('input,select,textarea,[role=tablist]') || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === 'ArrowRight' || (document.body.classList.contains('pres') && e.key === 'PageDown')) { e.preventDefault(); go(1); }
  else if (e.key === 'ArrowLeft' || (document.body.classList.contains('pres') && e.key === 'PageUp')) { e.preventDefault(); go(-1); }
  else if (e.key === 'Escape') { const o = $('#lb.open, #msg.open'); if (o) o.classList.remove('open'); else if (document.body.classList.contains('pres')) $('#presBtn').click(); }
});

const msg = t => { $('#msgT').textContent = t; $('#msg').classList.add('open'); $('#msgX').focus(); };
$('#msgX').addEventListener('click', () => $('#msg').classList.remove('open'));
$('#msg').addEventListener('click', e => { if (e.target.id === 'msg') $('#msg').classList.remove('open'); });

$('#presBtn').addEventListener('click', () => {
  const on = !document.body.classList.contains('pres'), keep = secs[cur];
  document.body.classList.toggle('pres', on);
  document.documentElement.classList.toggle('pres-snap', on);
  $('#presBtn').setAttribute('aria-pressed', on);
  $('#presBtn').textContent = on ? '■ ออกจากโหมดนำเสนอ' : '▶ นำเสนอ';
  keep.scrollIntoView({ behavior: 'auto' });
  if (on) { try { localStorage.setItem('tsp-pres', '1'); } catch (_) {} msg('โหมดนำเสนอ: ใช้ปุ่ม ‹ › มุมขวาล่าง หรือปุ่มลูกศรซ้าย/ขวา เพื่อเปลี่ยนหัวข้อ'); }
  else { try { localStorage.removeItem('tsp-pres'); } catch (_) {} }
});
$('#fsBtn').addEventListener('click', () => {
  const d = document;
  if (d.fullscreenElement) { d.exitFullscreen?.().catch(() => {}); return; }
  const p = d.documentElement.requestFullscreen?.();
  if (p && p.catch) p.catch(() => msg('เบราว์เซอร์หรือกรอบที่เปิดหน้านี้ไม่อนุญาตโหมดเต็มจอ ให้กด F11 (Windows) หรือ Ctrl+⌘+F (macOS) แทน'));
  else if (!p) msg('เบราว์เซอร์นี้ไม่รองรับโหมดเต็มจอจากปุ่ม ให้กด F11 แทน');
});
$('#printBtn').addEventListener('click', () => {
  try { window.print(); } catch (_) {}
  if (window.top !== window) msg('หากหน้าต่างพิมพ์ไม่เปิด ให้กด Ctrl+P (Windows) หรือ ⌘+P (macOS) แล้วเลือก “บันทึกเป็น PDF”');
});

/* lightbox */
document.addEventListener('click', e => {
  const img = e.target.closest('.shot img'); if (!img) return;
  $('#lbImg').src = img.src; $('#lbImg').alt = img.alt; $('#lb').classList.add('open'); $('#lbX').focus();
});
$('#lbX').addEventListener('click', () => $('#lb').classList.remove('open'));
$('#lb').addEventListener('click', e => { if (e.target.id === 'lb') $('#lb').classList.remove('open'); });

/* gentle reveal (content is visible without it) + round bars */
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('rv-in'); io.unobserve(en.target); } }), { threshold: .12 });
  $$('.card, .kpi div, .kpis div, .objs div, .trio div, .track li, .concepts div').forEach(el => io.observe(el));
  const barIO = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { $$('.rd .bar i').forEach(i => i.style.width = i.dataset.w + '%'); barIO.disconnect(); } }), { threshold: .3 });
  barIO.observe(rdTabs);
} else { $$('.rd .bar i').forEach(i => i.style.width = i.dataset.w + '%'); }
}
