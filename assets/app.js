{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- status tags ---------- */
const ST = {
  ok:   ['t-ok', 'ทำงานได้จริง / ยืนยันแล้ว'],
  ui:   ['t-ui', 'พบหน้าจอต้นแบบ'],
  part: ['t-q',  'พบบางส่วน / ต่างจากเอกสาร'],
  q:    ['t-doc','ยังตรวจสอบไม่ได้'],
  no:   ['t-no', 'ไม่พบในต้นแบบ'],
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
    ['สมัครสมาชิกและเข้าสู่ระบบ', 'part'], ['จัดการข้อมูลส่วนตัว', 'ui'], ['จัดการข้อมูลโครงงานและสมาชิก', 'part'],
    ['เสนอหัวข้อและเปลี่ยนหัวข้อโครงงาน', 'no'], ['เลือกอาจารย์ที่ปรึกษาและยื่นคำขอเปลี่ยนอาจารย์', 'no'], ['ดู Dashboard และความก้าวหน้า', 'ui'],
    ['ส่งงานรายวิชา Seminar', 'no'], ['จัดทำและส่งแบบเสนอโครงงาน', 'part'], ['กำหนดหัวข้อประเมินความก้าวหน้าของกลุ่ม', 'no'],
    ['ส่งแบบประเมินรอบ 25%, 50%, 75%, 100%', 'no'], ['ตรวจสอบคะแนนและข้อเสนอแนะ', 'part'], ['ส่งงานฉบับแก้ไข', 'no'],
    ['ยื่นคำร้องสอบป้องกัน', 'no'], ['ตรวจสอบกำหนดการและผลสอบ', 'part'], ['ส่งเล่มปริญญานิพนธ์และผลงาน', 'part'],
    ['ติดตามสถานะการอนุมัติเกรด', 'no'], ['ดูการแจ้งเตือนและประวัติย้อนหลัง', 'part'] ] },
  { name: 'อาจารย์', en: 'Instructor', c: '#5530d6', items: [
    ['Dashboard ภาพรวมโครงงาน', 'part'], ['ติดตามโครงงานนักศึกษา', 'ui'], ['ค้นหาข้อมูลนักศึกษา', 'ui'],
    ['กำหนดรอบและรายการส่งงาน Seminar', 'no'], ['กำหนดรอบประเมิน Special Project', 'no'], ['ปรับรายละเอียดการส่งงานเฉพาะกลุ่ม', 'no'],
    ['ตรวจสอบและอนุมัติแบบเสนอโครงงาน', 'no'], ['ประเมินความก้าวหน้าแยกตามบทบาทผู้ตรวจ', 'no'], ['บันทึกผลผ่าน ไม่ผ่าน และปรับปรุงแก้ไข', 'part'],
    ['แก้ไขผลการตรวจพร้อมเก็บประวัติ', 'no'], ['ดูและวิเคราะห์ความเสี่ยงของนักศึกษา', 'part'], ['พิจารณาคำร้องสอบป้องกัน', 'no'],
    ['เลือกกรรมการสอบและกำหนดการสอบตามหน้าที่', 'no'], ['ประเมินผลการสอบ', 'no'], ['ตรวจสอบเล่มและผลงาน', 'part'],
    ['อนุมัติเกรด', 'no'], ['จัดการโปรไฟล์และการแจ้งเตือน', 'ui'] ] },
  { name: 'ผู้ดูแลระบบ', en: 'Admin', c: '#9b4a0d', items: [
    ['Dashboard ภาพรวมระบบ', 'ui'], ['จัดการบัญชีผู้ใช้งาน', 'ui'], ['กำหนดสิทธิ์การเข้าถึง และหน้าที่หัวหน้าภาค/กรรมการ', 'part'],
    ['จัดการข้อมูลนักศึกษา (นำเข้า/เพิ่ม)', 'ui'], ['จัดการข้อมูลอาจารย์', 'ui'], ['จัดการปีการศึกษาและข้อมูลรายวิชา ¹', 'no'],
    ['จัดการข้อมูลโครงงาน', 'part'], ['จัดการประเภทโครงงาน ¹', 'no'], ['จัดการเกณฑ์การประเมิน', 'part'],
    ['ตรวจสอบสถานะโครงงานทั้งหมด', 'ui'], ['ค้นหาข้อมูลและเล่มย้อนหลังตามปีการศึกษา', 'no'] ],
    foot: '¹ ไม่ระบุเป็นข้อขอบเขตโดยตรงใน D1/D4 แต่มีตาราง academic_years, course_offerings, project_categories ใน D3 (ข้อมูลตั้งต้นผ่าน seed data)' }
];
const tagShort = {ui:'พบ', part:'บางส่วน', no:'ไม่พบ'};
$('#roles').innerHTML = roles.map(r => {
  const n = k => r.items.filter(i => i[1] === k).length;
  return `<article class="card role" style="--c:${r.c}">
  <header><h3>${r.name} <small>(${r.en})</small></h3><span class="cnt">${r.items.length}</span></header>
  <p class="small">ฟังก์ชันตามเอกสาร · พบในต้นแบบ ${n('ui')} · บางส่วน ${n('part')} · ไม่พบ ${n('no')}</p>
  <ol>${r.items.map(i => `<li>${i[0]} ${tag(i[1], tagShort[i[1]])}</li>`).join('')}</ol>
  ${r.foot ? `<p class="small" style="margin-top:10px">${r.foot}</p>` : ''}</article>`;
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
    p: ['no', 'ไม่พบหน้ากำหนดรอบ Seminar การส่งงานรายรอบ หรือคำขอเปลี่ยน ต้นแบบมีการนำเสนอ 4 ครั้ง (Proposal, Progress, Pre-Final, Final) ซึ่งเป็นโมเดลต่างจากเอกสาร'] },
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
    p: ['part', 'พบการอัปโหลดไฟล์ประเภท Proposal และรายการเอกสารพร้อมสถานะ ไม่พบฟอร์มแบบเสนอ การส่งออก PDF หรือขั้นอนุมัติ'],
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
    p: ['no', 'ไม่พบรอบ 25/50/75/100 หัวข้อประเมินของกลุ่ม หรือการตรวจแยกผู้ตรวจ ต้นแบบใช้คะแนนรายสัปดาห์เต็ม 30 (6 เกณฑ์ × 5) แทน'] },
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
    p: ['no', 'ไม่พบคำร้อง การเลือกกรรมการ กำหนดการสอบ หรือผลสอบป้องกัน'] },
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
    p: ['part', 'พบการอัปโหลดเอกสารรอบ Final และรายการเอกสารของอาจารย์ ไม่พบสถานะตรวจเล่มหรือคลังเล่มตามปีการศึกษา'] },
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
    p: ['no', 'ไม่พบการอนุมัติเกรด งานค้าง หรือสถานะผลการเรียน'] }
];
let wfIdx = 0;
const wfTabs = $('#wfTabs');
wfTabs.innerHTML = wf.map((s, i) => `<button class="tab" role="tab" id="wft${i}" aria-selected="${i === 0}" aria-controls="wfPanel" data-i="${i}"><span class="k">STEP ${i + 1}</span><span class="t">${s.t}</span></button>`).join('');
const drawWf = () => {
  const s = wf[wfIdx];
  $('#wfPanel').innerHTML = `<div class="grid g2">
    <div><h3>STEP ${wfIdx + 1}: ${s.t}</h3><p class="small">current_stage: <code>${s.st}</code></p><p>${s.why}</p><ol class="steps">${s.acts.map(a => `<li><span>${a[0]}</span>${who(a[1])}</li>`).join('')}</ol>
    ${s.note ? `<p class="small" style="margin-top:10px">หมายเหตุ: ${s.note}</p>` : ''}</div>
    <div class="grid" style="gap:12px;align-content:start">
      <div class="card"><h4>ผลลัพธ์ของขั้นตอน</h4><p>${s.out}</p></div>
      <div class="card"><h4>ตารางที่บันทึก</h4><p>${s.tb.map(t => `<code>${t}</code>`).join(' ')}</p></div>
      <div class="card"><h4>การแจ้งเตือนที่เกี่ยวข้อง</h4><p>${s.nt.map(t => `<code>${t}</code>`).join(' ')}</p></div>
      <div class="card"><h4>สิ่งที่พบในต้นแบบ ${tag(s.p[0])}</h4><p>${s.p[1]}</p></div>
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
rdTabs.innerHTML = rounds.map((r, i) => `<button class="rd" role="tab" id="rdt${i}" aria-selected="${i === 0}" aria-controls="rdPanel" data-i="${i}"><span class="pc">${r.p}%</span><div class="bar"><i data-w="${r.p}"></i></div><small>รอบที่ ${i + 1} · เต็ม 25 · สะสม ${25 * (i + 1)}</small></button>`).join('');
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
$('#states').innerHTML = states.map(s => `<div class="card"><h4>${s[0]}</h4><div class="sm-row">${s[1].map(x => `<code>${x}</code>`).join('<i>→</i>')}</div>${s[2] ? `<p class="small">${s[2]}</p>` : ''}</div>`).join('') +
  `<div class="card"><h4>เทียบกับชื่อในโจทย์</h4><p class="small">Draft → ไม่มีในแบบ · Submitted → SUBMITTED / PENDING · Pending Review → UNDER_REVIEW / PENDING_REVIEW · Approved → APPROVED / ACCEPTED · Revision Required → REVISION_REQUIRED / RETURNED / REVISE · Resubmitted → แถวใหม่ version_no + 1 · Completed → ProjectStage COMPLETED</p></div>
   <div class="card"><h4>สถานะที่พบในต้นแบบ ${tag('ui', 'P')}</h4><div class="sm-row"><code>pending</code><i>·</i><code>approved</code><i>·</i><code>rejected</code><i>·</i><code>revision_needed</code></div><p class="small">DocumentStatus ใน <code>src/types/index.ts</code> ชุดเดียวสำหรับทุกเอกสาร ยังไม่ตรงกับ enum แยกตามชนิดในแบบฐานข้อมูล</p></div>`;

/* ---------- 06 LA ---------- */
const la = [
  ['Data Collection', 'รวบรวมข้อมูลที่เกิดจากการทำงานในระบบ: วันเวลาส่งเทียบกำหนดส่ง · จำนวนครั้งที่ส่งฉบับแก้ไข · ผลตรวจรายหัวข้อของทั้งสองฝ่าย · คะแนนรายรอบ · ข้อเสนอแนะ · สถานะการอนุมัติแต่ละขั้น', 'submissions (submitted_at, due_at_snapshot, is_late, version_no) · progress_evaluation_items · submission_reviews · project_proposals · defense_requests · grade_approvals'],
  ['Diagnosis', 'แปลงข้อมูลเป็นตัวชี้วัดสถานะปัจจุบัน: ส่งตรงเวลา / ล่าช้า / ยังไม่ส่ง · หัวข้อที่ยังไม่ผ่าน (รวมปรับปรุงแก้ไข) · ขั้นตอนที่ยังไม่ครบ · จำนวนกลุ่มที่ผ่านแต่ละรอบ · กลุ่มที่ต้องแก้ไข', 'คำนวณสดจากตาราง Data Collection (ไม่มีตารางตัวชี้วัดแยก)'],
  ['Prediction', 'ใช้ตัวชี้วัดจำแนกกลุ่มผลงานดีและกลุ่มที่เสี่ยงต่อการส่งงานล่าช้าหรือไม่ผ่านเกณฑ์ บันทึกระดับ ค่าตัวชี้วัด ณ เวลาประเมิน และเหตุผล เพื่อย้อนตรวจที่มาได้', 'risk_assessments (risk_level, indicators JSON, reason) — เกณฑ์ยังต้องยืนยัน'],
  ['Dashboard & Intervention', 'แสดงผลผ่าน Dashboard ของแต่ละบทบาท อาจารย์ใช้ติดตามกลุ่มที่ต้องดูแลเป็นพิเศษและให้ข้อเสนอแนะผ่านระบบ นักศึกษาใช้ตัวชี้วัดวางแผนแก้งานและส่งให้ทันกำหนด', 'interventions (detail, status OPEN / FOLLOWING_UP / CLOSED, outcome)']
];
$('#laSteps').innerHTML = la.map(l => `<div class="card"><h4>${l[0]}</h4><p>${l[1]}</p><p class="small">${l[2].split(' · ').map(x => `<code>${esc(x)}</code>`).join(' ')}</p></div>`).join('');

const dash = [
  ['Weekly Progress', 'ความก้าวหน้าตามรอบ/ช่วงเวลา (D4 1.3.1.4 “บันทึกความก้าวหน้ารายสัปดาห์”)', 'progress_entries · submissions', 'part', 'Weekly Progress Dashboard และหน้าของนักศึกษา ใช้คะแนนรายสัปดาห์เต็ม 30 จาก 6 เกณฑ์ ซึ่งไม่มีในเอกสาร'],
  ['Submission Status', 'ส่งตรงเวลา / ล่าช้า / ยังไม่ส่ง', 'submissions.is_late · due_at_snapshot', 'ui', 'สถานะการส่งรายสัปดาห์ on_time / late / not_submitted'],
  ['Evaluation Results', 'ผลรายหัวข้อและคะแนนรายรอบแยกผู้ตรวจ', 'progress_evaluations · progress_evaluation_items', 'no', 'พบคะแนนการนำเสนอ แต่ไม่พบผลรายหัวข้อแยกผู้ตรวจ'],
  ['Late Submission', 'งานใกล้ถึงหรือเลยกำหนดส่ง', 'submission_rounds · submissions · notifications (DEADLINE_*)', 'part', 'พบเป็นปัจจัย “การส่งงานช้า/ไม่ส่งงาน” ใน Risk Score และกำหนดการใน Dashboard'],
  ['Risk Assessment', 'ระดับกลุ่มพร้อมตัวชี้วัดที่ใช้ตัดสิน', 'risk_assessments', 'part', 'พบ Low / Medium / High แต่เกณฑ์และน้ำหนักไม่มาจากเอกสาร'],
  ['Intervention Tracking', 'การช่วยเหลือและผลการติดตาม', 'interventions', 'no', 'พบเพียงข้อความคำแนะนำที่สร้างอัตโนมัติ ไม่พบการบันทึกหรือติดตามการช่วยเหลือ']
];
$('#dashTable').innerHTML = `<thead><tr><th>Dashboard</th><th>ตัวชี้วัดตามเอกสาร</th><th>ตารางต้นทาง (D3)</th><th>สิ่งที่พบในต้นแบบ</th></tr></thead><tbody>${dash.map(d => `<tr><td>${d[0]}</td><td>${d[1]}</td><td>${d[2].split(' · ').map(x => `<code>${x}</code>`).join(' ')}</td><td>${tag(d[3])}<div class="ev">${d[4]}</div></td></tr>`).join('')}</tbody>`;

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
    <text x="20" y="290" font-size="14" font-weight="700" fill="var(--acc)">สิ่งที่พบในซอร์สโค้ดต้นแบบ (P: w-natwara/project-seminar @ ecdd9d2)</text>`;
  s += box(20, 305, 180, 140, 'ผู้ใช้งาน', ['บัญชีทดลอง 3 บัญชี', 'ปุ่มเข้าสู่ระบบด่วน (Demo)'], 'u');
  s += box(250, 305, 220, 140, 'React SPA (Vite)', ['React 19 · Router 7', 'Tailwind 4 · Recharts', 'เผยแพร่บน *.vercel.app'], 'ok');
  s += box(520, 305, 220, 140, 'mockData.ts', ['ข้อมูลจำลองฝังในโค้ด', 'ทุกหน้าอ่านจากไฟล์นี้', 'แก้ไขใน state ไม่บันทึกถาวร'], 'ok');
  s += box(790, 305, 180, 140, 'localStorage', ['เก็บผู้ใช้ที่ login', '(auth_user)'], 'ok');
  s += box(1010, 305, 170, 140, 'ไม่พบ', ['Back-end / API', 'ฐานข้อมูล', 'File Storage'], 'no');
  s += arr(200, 375, 248, 375) + arr(470, 375, 518, 375, 'import') + arr(740, 375, 788, 375, 'session');
  $('#arch').innerHTML = s;
}
const tech = [
  ['Frontend', 'React 19 + TypeScript, React Router จัดการ Routing และ Protected Route ตามบทบาท, Tailwind CSS, Responsive Design (D1 5.4.1, 5.4.4)', 'react 19.2.8 · react-dom 19.2.8 · react-router-dom 7.18 · tailwindcss 4.3 (@tailwindcss/vite) · TypeScript ~6.0 · Vite 8 (build) · lucide-react (ไอคอน)', 'ok', 'ตรงตามเอกสาร build ผ่าน (vite build)'],
  ['Backend', 'Node.js + Express.js ด้วย TypeScript (D1 5.4.2)', 'ไม่พบโค้ด Back-end ใน repository', 'no', ''],
  ['Database', 'MySQL + Prisma ORM, 37 ตาราง (D1 5.4.3, D3) — Schema ผ่าน prisma validate และทดสอบ SQL บน MariaDB 10.11 แนะนำรัน migrate บน MySQL 8 อีกครั้ง', 'ไม่พบ Prisma schema หรือการเชื่อมฐานข้อมูล ทุกหน้าใช้ mockData.ts', 'no', ''],
  ['Authentication', 'Protected Route ตามบทบาท (D1), password_hash เข้ารหัส bcrypt (D3 5.1), สมัครด้วยอีเมล @email.kmutnb.ac.th (D1 5.1.1)', 'ProtectedRoute ตรวจ role ฝั่งเบราว์เซอร์ · login เทียบชื่อผู้ใช้และรหัสผ่านกับ mockData แล้วเก็บใน localStorage · ไม่มีหน้าสมัครสมาชิก', 'part', 'เหมาะกับต้นแบบ ยังไม่ใช่การยืนยันตัวตนจริง'],
  ['File Storage', '“File Storage” เก็บไฟล์จริง documents เก็บ metadata และ path ควบคุมสิทธิ์เปิดไฟล์ผ่าน API (D3 7.2, 10.3) ไม่ระบุผู้ให้บริการ', 'ฟอร์มอัปโหลดเพิ่มรายการใน state ของหน้า ไม่ได้ส่งไฟล์ไปเก็บที่ใด', 'q', 'ต้องระบุผู้ให้บริการพื้นที่เก็บไฟล์'],
  ['Deployment', 'เอกสารไม่ระบุ', 'Front-end เผยแพร่ที่ projectseminar-three.vercel.app (โดเมน vercel.app)', 'q', 'อนุมานจากชื่อโดเมน ยังไม่ได้เข้าตรวจเว็บไซต์จริง'],
  ['Data Visualization', 'Dashboard แสดงผลตัวชี้วัด (D1, D4 2.4.5) ไม่ระบุไลบรารี', 'recharts 3.10 · คอมโพเนนต์ BarChart, LineChart, DonutChart, GaugeChart', 'ok', 'พบในซอร์สโค้ด'],
  ['กระบวนการพัฒนา', 'SDLC: วิเคราะห์ → ออกแบบ → พัฒนา → ทดลองใช้ → ประเมินผล → จัดทำเล่ม ก.ค. 2569 – มี.ค. 2570 (D1 ข้อ 6–7)', 'commit ล่าสุด 15 ก.ย. 2569 “Update UI components and modals”', 'q', '']
];
$('#techTable').innerHTML = `<thead><tr><th>ชั้น</th><th>ตามเอกสาร</th><th>พบในต้นแบบ</th><th>สถานะ</th></tr></thead><tbody>${tech.map(t => `<tr><td><b>${t[0]}</b></td><td>${t[1]}</td><td>${t[2]}</td><td>${tag(t[3], {ok:'ยืนยันจากซอร์สโค้ด', no:'ไม่พบในซอร์สโค้ด', part:'พบบางส่วน', q:'ยังต้องตรวจสอบ'}[t[3]])}${t[4] ? `<div class="ev small">${t[4]}</div>` : ''}</td></tr>`).join('')}</tbody>`;

/* ---------- 09 demo ---------- */
const screens = {
  student: [
    ['login', 'เข้าสู่ระบบ (ทุกบทบาท)', '/login', 'เข้าสู่ระบบและพาไปยังเมนูตามบทบาท', 'กรอกชื่อผู้ใช้/รหัสผ่าน · ปุ่มเข้าสู่ระบบด่วน (Demo) 3 บทบาท · แสดง/ซ่อนรหัสผ่าน', 'ชื่อผู้ใช้ รหัสผ่าน หรือเลือกบทบาทด่วน', 'เข้าหน้าแรกของบทบาท (/student, /instructor, /admin)', 'เลือกบทบาทหรือกรอกข้อมูล → ระบบเทียบกับบัญชีใน mockData → เก็บผู้ใช้ใน localStorage → ไปหน้าแรกของบทบาท', '1.3.1.1 เข้าสู่ระบบ · 1.3.4.1 Protected Route', 'part', 'ไม่พบการสมัครสมาชิกด้วยอีเมล @email.kmutnb.ac.th'],
    ['student', 'ภาพรวมของฉัน (Student Dashboard)', '/student', 'สรุปสถานะโครงงานของนักศึกษาในหน้าเดียว', 'การ์ดความก้าวหน้ารวม · คะแนนเฉลี่ย 14 สัปดาห์ · แนวโน้ม · สถานะการส่งงาน · อันดับในกลุ่ม · กราฟคะแนนรายสัปดาห์ · กำหนดการเร็ว ๆ นี้ · การแจ้งเตือนล่าสุด', 'ไม่มี (อ่านข้อมูลของผู้ใช้ที่เข้าสู่ระบบ)', 'ตัวชี้วัดและกราฟ', 'เข้าสู่ระบบ → ดูภาพรวม → เลือกเมนูเพื่อดูรายละเอียด', '1.3.1.2 Dashboard', 'ui', '“อันดับในกลุ่ม” ไม่มีในเอกสาร'],
    ['student-my-project', 'โครงงานของฉัน', '/student/my-project', 'แสดงข้อมูลและขั้นตอนของโครงงาน', 'ข้อมูลโครงงาน · ขั้นตอนการดำเนินงาน 14 ขั้น · ขั้นตอนปัจจุบัน · Risk Level · Weekly/Presentation ล่าสุด · การดำเนินการถัดไป', 'ไม่มี', 'รายละเอียดโครงงานและขั้นตอน', 'เปิดเมนู → ดูขั้นตอนปัจจุบันและสิ่งที่ต้องทำต่อ', '1.3.1.3 จัดการข้อมูลโครงงาน', 'part', 'แสดงอย่างเดียว ไม่พบการเสนอหัวข้อ เลือกที่ปรึกษา หรือคำขอเปลี่ยน · 14 ขั้นไม่ตรงกับ 6 ขั้นในเอกสาร'],
    ['student-weekly-progress', 'ความก้าวหน้ารายสัปดาห์', '/student/weekly-progress', 'ดูคะแนนและประวัติการส่งความก้าวหน้ารายสัปดาห์', 'กราฟคะแนนรายสัปดาห์ · ตารางประวัติ: สัปดาห์ คะแนน % สถานะการส่ง (ตรงเวลา/ล่าช้า/ไม่ส่ง) ข้อเสนอแนะ แนวโน้ม', 'ไม่มี (ไม่มีฟอร์มส่ง)', 'ประวัติคะแนนและสถานะการส่ง', 'เปิดเมนู → ดูกราฟและตาราง', '1.3.1.4 บันทึกความก้าวหน้า · LA Data Collection', 'part', 'ใช้คะแนนรายสัปดาห์เต็ม 30 ไม่ใช่รอบ 25/50/75/100 และไม่พบฟอร์มส่งงาน'],
    ['student-presentations', 'การนำเสนอ', '/student/presentations', 'ดูผลการนำเสนอแต่ละครั้งและนัดหมาย', 'การนำเสนอ 4 ครั้ง (Proposal, Progress, Pre-Final, Final) · คะแนนรายด้าน · ระดับ · ข้อเสนอแนะหลัก · กราฟคะแนน · นัดวันนำเสนอ', 'ข้อมูลนัดหมายการนำเสนอ', 'คะแนน ระดับ และประวัติการนำเสนอ', 'เปิดเมนู → ดูผลแต่ละครั้ง → นัดวันนำเสนอ', '1.3.1.5 รายงานผลการนำเสนอและผลการประเมิน', 'part', 'ไม่แยกผลตามที่ปรึกษา/ผู้สอน และไม่พบข้อมูลสอบป้องกัน'],
    ['student-risk-score', 'การประเมินความเสี่ยงของฉัน', '/student/risk-score', 'แสดงระดับความเสี่ยงและองค์ประกอบ', 'ระดับความเสี่ยงปัจจุบัน · องค์ประกอบ 5 ด้าน (40/30/15/10/5%) · คำแนะนำ', 'ไม่มี', 'ระดับความเสี่ยงและคำแนะนำ', 'เข้าผ่าน URL (ไม่อยู่ในเมนูข้าง)', 'LA มุมมองนักศึกษา (D2) · 1.3.5.2', 'part', 'น้ำหนักและเกณฑ์ไม่มาจากเอกสาร'],
    ['student-documents', 'เอกสารของฉัน', '/student/documents', 'อัปโหลดและติดตามสถานะเอกสาร', 'ตารางเอกสาร (ชื่อไฟล์ รอบ ประเภท วันที่ส่ง สถานะ) · ค้นหา · ปุ่มอัปโหลด · ดาวน์โหลด · ลบ', 'รอบการนำเสนอ ประเภทไฟล์ (รายงาน/สไลด์) ไฟล์', 'รายการเอกสารพร้อมสถานะ อนุมัติแล้ว / รอตรวจ', 'กดอัปโหลด → เลือกรอบ ประเภท ไฟล์ → ยืนยัน → รายการเพิ่มในตาราง', '1.3.1.6 จัดการเอกสาร', 'part', 'รายการเก็บใน state ของหน้าเท่านั้น ไม่พบหมายเลขฉบับหรือประวัติ'],
    ['student-feedback', 'Feedback จากอาจารย์', '/student/feedback', 'รวมข้อเสนอแนะจากอาจารย์', 'รายการข้อเสนอแนะ แยกประเภท (รายสัปดาห์/การนำเสนอ) วันที่ ผู้ให้ และสถานะรับทราบ', 'ไม่มี', 'ข้อเสนอแนะเพื่อปรับปรุงงาน', 'เปิดเมนู → อ่านข้อเสนอแนะ', '1.3.1.7 Feedback', 'ui', ''],
    ['student-calendar', 'ปฏิทินงาน', '/student/calendar', 'แสดงกำหนดการสำคัญ', 'รายการกำหนดส่งและวันนำเสนอพร้อมป้ายประเภท', 'ไม่มี', 'รายการกำหนดการ', 'เปิดเมนู → ดูกำหนดการตามลำดับวัน', '1.3.1.8 ปฏิทินงาน', 'ui', 'แสดงเป็นรายการ ไม่ใช่ปฏิทินรายเดือน'],
    ['student-notifications', 'การแจ้งเตือน', '/student/notifications', 'แสดงการแจ้งเตือนของนักศึกษา', 'รายการแจ้งเตือน', 'ไม่มี', 'การแจ้งเตือน', 'เปิดเมนู → อ่านแจ้งเตือน', '1.3.1.8 การแจ้งเตือน', 'ui', 'เป็นรายการจำลอง ไม่พบกลไกสร้างแจ้งเตือนจากเหตุการณ์'],
    ['student-settings', 'ตั้งค่า', '/student/settings', 'จัดการข้อมูลส่วนตัวและการตั้งค่า', 'ข้อมูลส่วนตัว · กลุ่มเรียน · ช่องทางแจ้งเตือน (ระบบ / อีเมล / LINE Coming soon) · ภาษา', 'ข้อมูลส่วนตัว ค่าการแจ้งเตือน ภาษา', 'ข้อมูลโปรไฟล์', 'เปิดเมนู → แก้ไขข้อมูล → บันทึก', '1.3.1.10 จัดการโปรไฟล์', 'ui', 'ช่องทางอีเมลและ LINE ไม่มีในเอกสาร (D3 ระบุ in-app เท่านั้น)']
  ],
  instructor: [
    ['instructor', 'ภาพรวม Dashboard', '/instructor', 'ภาพรวมโครงงานและนักศึกษาในความดูแล', 'การ์ด 8 ตัว (นักศึกษา โครงงาน เสนอหัวข้อแล้ว กำลังดำเนินการ ส่งเล่มแล้ว ผ่านการประเมิน อยู่ระหว่างแก้ไข ความเสี่ยงสูง) · กราฟช่วงความก้าวหน้า · การกระจายความเสี่ยง · ตารางโครงงาน', 'ตัวกรองกลุ่ม/ห้อง และภาคการศึกษา', 'ตัวชี้วัดและรายการโครงงาน', 'เข้าสู่ระบบ → ดูภาพรวม → คลิกดูรายละเอียดนักศึกษา', '1.3.2.1 Dashboard', 'part', 'มุมมองเดียว ไม่แยกตามหน้าที่ผู้สอน/ที่ปรึกษา/หัวหน้าภาค · ช่วง 0–25% ฯลฯ คือร้อยละความคืบหน้า ไม่ใช่รอบประเมิน'],
    ['instructor-projects', 'โครงงานนักศึกษา', '/instructor/projects', 'รายการโครงงานที่ดูแล', 'การ์ดโครงงาน ความคืบหน้า สถานะ · ค้นหา · กรองกลุ่มและสถานะ', 'คำค้น ตัวกรอง', 'รายการโครงงาน', 'เปิดเมนู → ค้นหา/กรอง → ดูโครงงาน', '1.3.2.2 ติดตามโครงงาน', 'ui', ''],
    ['instructor-students', 'นักศึกษาทั้งหมด', '/instructor/students', 'ค้นหาและดูข้อมูลนักศึกษาในความดูแล', 'ตาราง รหัส ชื่อ กลุ่ม โครงงาน Risk Level Trend · ค้นหา · กรองระดับความเสี่ยง · แบ่งหน้า · ไปหน้ารายละเอียดนักศึกษา', 'คำค้น ระดับความเสี่ยง', 'รายชื่อและรายละเอียดนักศึกษา', 'ค้นหา → เลือกนักศึกษา → ดูคะแนน การนำเสนอ เอกสาร', '1.3.2.3 จัดการข้อมูลนักศึกษา', 'ui', ''],
    ['instructor-tracking', 'การติดตามความก้าวหน้า', '/instructor/tracking', 'ติดตามขั้นตอนของทุกโครงงาน', 'Stepper 14 ขั้นต่อโครงงาน · สรุปขั้นตอนเฉลี่ย ทำครบทุกขั้น ต้องติดตาม · ค้นหา', 'คำค้น', 'ขั้นตอนปัจจุบันของแต่ละโครงงาน', 'เข้าผ่าน URL → ค้นหาโครงงาน → ดูขั้นตอน', '1.3.2.2 ติดตามโครงงาน', 'part', 'ไม่อยู่ในเมนูข้าง · 14 ขั้นไม่ตรงกับ 6 ขั้นในเอกสาร'],
    ['instructor-weekly-progress', 'Weekly Progress Dashboard', '/instructor/weekly-progress', 'ติดตามความก้าวหน้ารายสัปดาห์ของนักศึกษา', 'สัดส่วนระดับคะแนนเฉลี่ย · การส่งงานรายสัปดาห์ · ตารางคะแนนเฉลี่ย แนวโน้ม ระดับ', 'ตัวกรอง', 'ตัวชี้วัดรายสัปดาห์', 'เข้าผ่าน URL → ดูกลุ่มที่ส่งช้าหรือคะแนนลดลง', '1.3.2.7 วิเคราะห์การเรียนรู้', 'part', 'ไม่อยู่ในเมนูข้าง · ใช้คะแนนรายสัปดาห์เต็ม 30'],
    ['instructor-presentations', 'Presentation Assessment', '/instructor/presentations', 'ประเมินการนำเสนอและให้ข้อเสนอแนะ', 'สรุปนำเสนอแล้ว/ยังไม่นำเสนอ คะแนนเฉลี่ย ผ่าน/ไม่ผ่าน · ฟอร์มให้คะแนนรายด้านระดับ 1–5 · ข้อเสนอแนะ · คำขอนัดหมาย · ไฟล์ประกอบ', 'คะแนนรายด้าน 1–5 และข้อเสนอแนะ', 'คะแนน % และระดับ ผ่านดีมาก / ผ่าน / ผ่านแบบมีเงื่อนไข / ไม่ผ่าน', 'เลือกนักศึกษาและรอบ → ให้คะแนน → บันทึกข้อเสนอแนะ', '1.3.2.5 ประเมินการนำเสนอ', 'part', 'ไม่ใช่ผล ผ่าน/ไม่ผ่าน/ปรับปรุงแก้ไข รายหัวข้อ ไม่แยกผู้ตรวจ และไม่พบประวัติการแก้ผล'],
    ['instructor-analytics', 'Learning Analytics', '/instructor/analytics', 'สถิติและแนวโน้มการทำงานของนักศึกษา', 'การกระจายระดับคะแนน · คะแนนเฉลี่ยรายสัปดาห์ · คะแนนเฉลี่ย Presentation แต่ละรอบ · สถานะการส่งรายสัปดาห์ · Learning Outcomes รายบุคคล · รายชื่อที่ต้องติดตามด่วน', 'ตัวกรอง', 'กราฟและรายชื่อที่ต้องติดตาม', 'เปิดเมนู → ดูภาพรวม → เลือกดูนักศึกษาที่ต้องติดตาม', '1.3.2.7 วิเคราะห์การเรียนรู้', 'part', 'ตัวชี้วัดคำนวณจากข้อมูลจำลองและเกณฑ์ของต้นแบบ'],
    ['instructor-risk-score', 'Risk Score Dashboard', '/instructor/risk-score', 'จำแนกนักศึกษาตามระดับความเสี่ยง', 'จำนวน Low / Medium / High · Risk Score เฉลี่ย · ปัจจัยที่ส่งผล · ตารางรายชื่อพร้อมคะแนนองค์ประกอบ', 'คำค้น', 'ระดับความเสี่ยงรายบุคคล', 'เข้าผ่าน URL → ดูกลุ่มเสี่ยงสูง → ดูปัจจัย', '1.3.2.7 · LA Prediction', 'part', 'เกณฑ์และน้ำหนักไม่มาจากเอกสาร (เอกสารยังไม่กำหนดเกณฑ์)'],
    ['instructor-notifications', 'ศูนย์แจ้งเตือน', '/instructor/notifications', 'อัปเดตกิจกรรมและการแจ้งเตือนสำคัญ', 'รายการแจ้งเตือนแยกประเภท (ด่วน ฯลฯ) และสถานะอ่าน', 'ไม่มี', 'การแจ้งเตือน', 'เปิดเมนู → อ่านแจ้งเตือน', '1.3.2.9 การแจ้งเตือน', 'ui', 'เป็นรายการจำลอง'],
    ['instructor-reports', 'รายงานและสถิติ', '/instructor/reports', 'ส่งออกรายงาน', 'ปุ่มส่งออกรายงานรูปแบบต่าง ๆ', 'เลือกรายงาน', 'ไฟล์รายงาน (ยังไม่ได้ทดสอบ)', 'เข้าผ่าน URL → เลือกรายงาน', 'ไม่มีข้อขอบเขตตรง (ใกล้ 1.3.2.1)', 'q', 'ยังไม่ได้ทดสอบว่าสร้างไฟล์ได้จริง · ไม่อยู่ในเมนูข้าง'],
    ['instructor-documents', 'จัดการเอกสาร', '/instructor/documents', 'ตรวจสอบเอกสารที่นักศึกษาส่ง', 'ตาราง ชื่อไฟล์ ประเภท ผู้ส่ง วันที่ ขนาด เวอร์ชัน สถานะ (อนุมัติ / รอตรวจ / แก้ไข) · กรองประเภท', 'ตัวกรองประเภท', 'รายการเอกสารพร้อมสถานะและเวอร์ชัน', 'เปิดเมนู → กรอง → เลือกเอกสาร', '1.3.2.8 จัดการเอกสาร', 'ui', 'ข้อมูลจำลอง · ไม่พบการตอบกลับหรือเปลี่ยนสถานะที่บันทึกถาวร'],
    ['instructor-settings', 'ตั้งค่า', '/instructor/settings', 'ข้อมูลส่วนตัวและการตั้งค่าการใช้งาน', 'ข้อมูลส่วนตัว · การแจ้งเตือน · การประเมินและการแสดงผล (เช่น บังคับกรอกข้อเสนอแนะเมื่อคะแนนต่ำกว่า 50%)', 'ข้อมูลส่วนตัวและค่าการตั้งค่า', 'ข้อมูลโปรไฟล์', 'เปิดเมนู → แก้ไข → บันทึก', '1.3.2.10 จัดการโปรไฟล์', 'ui', '']
  ],
  admin: [
    ['admin', 'Dashboard ผู้ดูแลระบบ', '/admin', 'ภาพรวมระบบและสถิติ', 'จำนวนผู้ใช้ นักศึกษา อาจารย์ โครงงาน ความเสี่ยงสูง สำเร็จแล้ว · กิจกรรมล่าสุดในระบบ', 'ไม่มี', 'สถิติภาพรวม', 'เข้าสู่ระบบ → ดูภาพรวม', '1.3.3.1 Dashboard', 'ui', ''],
    ['admin-users', 'จัดการผู้ใช้งาน', '/admin/users', 'จัดการข้อมูลผู้ใช้และสิทธิ์', 'ตาราง ชื่อผู้ใช้ ชื่อ อีเมล บทบาท สถานะ · กรองบทบาท · ปุ่มแก้ไข/ลบ · แบ่งหน้า', 'ตัวกรองบทบาท', 'รายการผู้ใช้', 'เปิดเมนู → กรอง → แก้ไขหรือลบ', '1.3.3.2 จัดการผู้ใช้งาน', 'part', 'ไม่พบการกำหนดหน้าที่หัวหน้าภาคและกรรมการสอบ'],
    ['admin-students', 'จัดการนักศึกษา', '/admin/students', 'จัดการข้อมูลนักศึกษาในระบบ', 'ตารางนักศึกษา · เพิ่มนักศึกษาใหม่ · นำเข้ารายชื่อ · กลุ่ม · แก้ไข/ลบ', 'ข้อมูลนักศึกษา หรือไฟล์รายชื่อ', 'รายชื่อนักศึกษา', 'เพิ่ม/นำเข้า → ตรวจรายชื่อ', '1.3.3.3 จัดการข้อมูลนักศึกษา', 'ui', ''],
    ['admin-instructors', 'จัดการอาจารย์', '/admin/instructors', 'จัดการข้อมูลอาจารย์ที่ปรึกษาและผู้สอน', 'ตาราง รหัส ชื่อ ตำแหน่ง อีเมล โทรศัพท์ โครงงานที่ดูแล · เพิ่มอาจารย์ใหม่ · แก้ไข/ลบ', 'ข้อมูลอาจารย์', 'รายชื่ออาจารย์', 'เพิ่มหรือแก้ไขข้อมูล', '1.3.3.4 จัดการข้อมูลอาจารย์', 'ui', ''],
    ['admin-projects', 'จัดการโครงงาน', '/admin/projects', 'ศูนย์กลางจัดการโครงงานทั้งหมด', 'ตารางโครงงาน · กรองสถานะ · เปลี่ยนสถานะ · สับเปลี่ยนอาจารย์ที่ปรึกษา · ดูรายละเอียด', 'สถานะใหม่ อาจารย์ใหม่', 'รายการโครงงานพร้อมสถานะ', 'กรอง → เลือกโครงงาน → เปลี่ยนสถานะหรือที่ปรึกษา', '1.3.3.5 จัดการข้อมูลโครงงาน', 'part', 'ไม่พบผลสอบ เกรด คลังเล่มตามปีการศึกษา · การเปลี่ยนสถานะ/ที่ปรึกษาโดยผู้ดูแลต่างจาก D2 (ดูข้อสังเกต)'],
    ['admin-criteria', 'จัดการเกณฑ์ประเมิน', '/admin/criteria', 'ตั้งค่าเกณฑ์การให้คะแนนและคำนวณความเสี่ยง', '4 แท็บ: Weekly Progress (6 เกณฑ์ รวม 30) · Presentation Rubric · Risk Score Weights · Grade Thresholds · โหมดดู/แก้ไข · รีเซ็ต · บันทึก', 'ชื่อเกณฑ์ คะแนนเต็ม สัดส่วน', 'ชุดเกณฑ์', 'เลือกแท็บ → โหมดแก้ไข → ปรับค่า → บันทึก', '1.3.3.6 จัดการเกณฑ์การประเมิน', 'part', 'เกณฑ์ที่ตั้งได้เป็นของต้นแบบ ต่างจากสูตร 25/50/75/100 ในเอกสาร'],
    ['admin-reports', 'รายงานและสถิติ (ผู้ดูแลระบบ)', '/admin/reports', 'ออกรายงานภาพรวมเพื่อการบริหาร', 'ปุ่มส่งออกรายงาน', 'เลือกรายงาน', 'ไฟล์รายงาน (ยังไม่ได้ทดสอบ)', 'เปิดเมนู → เลือกรายงาน', 'ไม่มีข้อขอบเขตตรง', 'q', 'ยังไม่ได้ทดสอบว่าสร้างไฟล์ได้จริง']
  ]
};
const roleNames = { student: 'Student Interface · นักศึกษา', instructor: 'Instructor Interface · อาจารย์', admin: 'Admin Interface · ผู้ดูแลระบบ' };
let curRole = 'student', curScr = 0;
$('#roleTabs').innerHTML = Object.keys(screens).map(k => `<button class="chip" type="button" role="tab" aria-selected="${k === curRole}" aria-pressed="${k === curRole}" data-r="${k}">${roleNames[k]} · ${screens[k].length} หน้า</button>`).join('');
const drawScr = () => {
  const list = screens[curRole];
  $('#sList').innerHTML = list.map((s, i) => `<button type="button" role="tab" aria-selected="${i === curScr}" data-i="${i}">${s[1]}</button>`).join('');
  const s = list[curScr];
  $('#sDetail').innerHTML = `<figure class="shot" style="margin:0"><img src="assets/screens/${s[0]}.jpg" alt="ภาพหน้าจอ ${esc(s[1])}" width="1440" height="900"><figcaption>ภาพจากซอร์สโค้ดต้นแบบ (ข้อมูลจำลอง) · <span class="url">${s[2]}</span> · คลิกเพื่อขยาย</figcaption></figure>
    <h3 style="margin-top:16px">${s[1]} ${tag(s[9])}</h3>
    <dl><dt>1. ชื่อหน้าจอ</dt><dd>${s[1]} <span class="url">${s[2]}</span></dd>
    <dt>2. วัตถุประสงค์</dt><dd>${s[3]}</dd><dt>3. ฟังก์ชัน</dt><dd>${s[4]}</dd><dt>4. ข้อมูลรับเข้า</dt><dd>${s[5]}</dd>
    <dt>5. ผลลัพธ์ที่แสดง</dt><dd>${s[6]}</dd><dt>6. ขั้นตอนการทำงาน</dt><dd>${s[7]}</dd><dt>7. เชื่อมโยงขอบเขต</dt><dd>${s[8]}</dd>
    ${s[10] ? `<dt>ข้อสังเกต</dt><dd>${s[10]}</dd>` : ''}</dl>`;
};
$('#roleTabs').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; curRole = b.dataset.r; curScr = 0; $$('#roleTabs .chip').forEach(c => { c.setAttribute('aria-pressed', c === b); c.setAttribute('aria-selected', c === b); }); drawScr(); });
$('#sList').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; curScr = +b.dataset.i; drawScr(); });
drawScr();

/* ---------- 10 coverage ---------- */
const COV = { ok: ['#1f9d60', 'ทำงานได้จริง'], ui: ['#6d4aff', 'พบหน้าจอต้นแบบ'], part: ['#d08a1a', 'พบบางส่วน'], q: ['#7b819e', 'ยังตรวจสอบไม่ได้'], no: ['#d0453b', 'ไม่พบในต้นแบบ'] };
const cov = [
  ['g', 'ขอบเขตของระบบสำหรับนักศึกษา (D4 1.3.1)'],
  ['1.3.1.1', 'สมัครสมาชิกด้วยอีเมล @email.kmutnb.ac.th และเข้าสู่ระบบ', 'Register / Login', 'Student', 'บัญชีและสิทธิ์', 'part', 'พบหน้า Login (บัญชีทดลองใน mockData) ไม่พบหน้าสมัครสมาชิก'],
  ['1.3.1.2', 'Dashboard: สถานะ ขั้นตอน งานด่วน ร้อยละความก้าวหน้า งานใกล้/เลยกำหนด ผลล่าสุด', 'Student Dashboard', 'Student', 'ภาพรวมโครงงาน', 'ui', 'StudentDashboard.tsx'],
  ['1.3.1.3', 'ข้อมูลโครงงาน ประเภท สมาชิกเดี่ยว/คู่ เลือกที่ปรึกษา ยื่นเปลี่ยนหัวข้อ/ที่ปรึกษา', 'เสนอหัวข้อและจัดการข้อมูล', 'Student', 'ข้อมูลโครงงานพร้อมประวัติ', 'part', 'MyProject แสดงข้อมูลอย่างเดียว ไม่พบการเสนอหัวข้อ เลือกที่ปรึกษา หรือคำขอเปลี่ยน'],
  ['1.3.1.4', 'ส่งงาน Seminar · แบบเสนอ PDF · กำหนดหัวข้อประเมิน · ส่งแบบประเมิน 25–100%', 'ส่งงานตามรอบ', 'Student', 'ประวัติการส่งพร้อมวันเวลา', 'part', 'พบหน้าแสดงคะแนนรายสัปดาห์ ไม่พบฟอร์มส่ง Seminar แบบเสนอ หัวข้อประเมิน หรือรอบ 25–100%'],
  ['1.3.1.5', 'ผลการนำเสนอ ผลรายหัวข้อ คะแนนรายรอบแยกผู้ตรวจ กรรมการ กำหนดการ และผลสอบ', 'ดูผลประเมิน', 'Student', 'ผลประเมินแยกผู้ตรวจ', 'part', 'MyPresentation แสดงคะแนน 4 การนำเสนอ ไม่แยกผู้ตรวจ ไม่พบข้อมูลสอบป้องกัน'],
  ['1.3.1.6', 'อัปโหลดงานรายรอบ ฉบับแก้ไข คำร้อง เอกสารก่อน/หลังสอบ เล่ม เก็บทุกฉบับ', 'จัดการเอกสาร', 'Student', 'ไฟล์และประวัติฉบับ', 'part', 'MyDocuments มีฟอร์มอัปโหลด (เก็บใน state ไม่ถาวร) ไม่พบประวัติฉบับ'],
  ['1.3.1.7', 'รวบรวมข้อเสนอแนะจากที่ปรึกษาและกรรมการ', 'Feedback', 'Student', 'ข้อเสนอแนะ', 'ui', 'MyFeedback.tsx'],
  ['1.3.1.8', 'ปฏิทินกำหนดการ และแจ้งเตือนตามเหตุการณ์', 'ปฏิทิน / แจ้งเตือน', 'Student', 'กำหนดการ การแจ้งเตือน', 'ui', 'MyCalendar, MyNotifications (รายการจำลอง ไม่พบกลไกสร้างจากเหตุการณ์)'],
  ['1.3.1.9', 'ติดตามสถานะอนุมัติเกรด (ครบ / ก่อนฝึกงาน) งานค้าง และประวัติทุกขั้นตอน', 'ติดตามสถานะการอนุมัติ', 'Student', 'สถานะเกรดและงานค้าง', 'no', 'ไม่พบ'],
  ['1.3.1.10', 'จัดการโปรไฟล์', 'Settings', 'Student', 'ข้อมูลส่วนตัว', 'ui', 'StudentSettings.tsx'],
  ['g', 'ขอบเขตของระบบสำหรับอาจารย์ (D4 1.3.2)'],
  ['1.3.2.1', 'Dashboard แยกมุมมองผู้สอน ที่ปรึกษา หัวหน้าภาค', 'Instructor Dashboard', 'Instructor', 'ภาพรวมตามหน้าที่', 'part', 'InstructorDashboard มีมุมมองเดียว'],
  ['1.3.2.2', 'ติดตามโครงงาน สิ่งที่แต่ละกลุ่มต้องส่งและกำหนดส่ง', 'ติดตามโครงงาน', 'Instructor', 'สถานะความก้าวหน้า', 'part', 'InstructorProjects, ProjectTracking (14 ขั้น) ไม่พบรายการสิ่งที่ต้องส่งรายกลุ่ม'],
  ['1.3.2.3', 'ค้นหาและแสดงข้อมูลติดต่อนักศึกษา', 'ค้นหานักศึกษา', 'Instructor', 'ข้อมูลนักศึกษา', 'ui', 'StudentList, StudentDetail'],
  ['1.3.2.4', 'กำหนดรอบ Seminar รายการส่ง กำหนดส่ง ปรับรายกลุ่ม 4 รอบประเมิน อนุมัติคำขอเปลี่ยน', 'จัดการรอบการส่งงาน', 'อาจารย์ผู้สอน', 'รอบและกำหนดส่ง', 'no', 'ไม่พบ'],
  ['1.3.2.5', 'บันทึกผลรายหัวข้อแยกผู้ตรวจ แก้ผลพร้อมประวัติ คำนวณคะแนนอัตโนมัติ', 'ตรวจประเมิน / คำนวณคะแนน', 'ที่ปรึกษา · ผู้สอน · System', 'ผลประเมิน คะแนนรายรอบ', 'part', 'PresentationDashboard ให้คะแนน 1–5 รายด้านและคำนวณ % อัตโนมัติ แต่ไม่ใช่ PASS/FAIL/REVISE ไม่แยกผู้ตรวจ ไม่พบประวัติ'],
  ['1.3.2.6', 'อนุมัติแบบเสนอ คำร้องสอบ เลือกกรรมการ บันทึกผลสอบ อนุมัติเกรด', 'ตรวจสอบและอนุมัติ', 'อาจารย์ที่ปรึกษา', 'สถานะอนุมัติ', 'no', 'ไม่พบขั้นอนุมัติ (หน้าเอกสารแสดงสถานะจำลองเท่านั้น)'],
  ['1.3.2.7', 'สถิติ แนวโน้ม จำแนกกลุ่มผลงานดีและกลุ่มเสี่ยง', 'Learning Analytics', 'Instructor', 'ข้อมูลกลุ่มเสี่ยง', 'part', 'LearningAnalytics, RiskScoreDashboard, WeeklyProgressDashboard บนข้อมูลจำลอง เกณฑ์ไม่มาจากเอกสาร'],
  ['1.3.2.8', 'ตรวจ ดาวน์โหลด ตอบกลับเอกสาร', 'จัดการเอกสาร', 'Instructor', 'เอกสารและความคิดเห็น', 'ui', 'DocumentManagement (ข้อมูลจำลอง)'],
  ['1.3.2.9', 'แจ้งเตือนเมื่อมีงานส่ง คำร้อง เล่ม ได้รับเลือกเป็นกรรมการ หรือถึงกำหนด', 'แจ้งเตือน', 'Instructor', 'การแจ้งเตือน', 'ui', 'NotificationCenter (รายการจำลอง)'],
  ['1.3.2.10', 'จัดการโปรไฟล์และการตั้งค่าบัญชี', 'Settings', 'Instructor', 'ข้อมูลส่วนตัว', 'ui', 'InstructorSettings.tsx'],
  ['g', 'ขอบเขตของระบบสำหรับผู้ดูแลระบบ (D4 1.3.3)'],
  ['1.3.3.1', 'Dashboard จำนวนผู้ใช้ สถิติโครงงาน การใช้งานระบบ', 'Admin Dashboard', 'Admin', 'สถิติภาพรวม', 'ui', 'AdminDashboard.tsx'],
  ['1.3.3.2', 'จัดการผู้ใช้ กำหนดสิทธิ์ สร้างบัญชีอาจารย์ กำหนดหน้าที่หัวหน้าภาค/กรรมการ', 'จัดการผู้ใช้งาน / กำหนดสิทธิ์', 'Admin', 'บัญชีและสิทธิ์', 'part', 'UserManagement ไม่พบการกำหนดหน้าที่'],
  ['1.3.3.3', 'นำเข้ารายชื่อ ตรวจสอบ เพิ่มนักศึกษา', 'จัดการนักศึกษา', 'Admin', 'รายชื่อนักศึกษา', 'ui', 'StudentManagement.tsx'],
  ['1.3.3.4', 'เพิ่มและแก้ไขข้อมูลอาจารย์', 'จัดการอาจารย์', 'Admin', 'รายชื่ออาจารย์', 'ui', 'InstructorManagement.tsx'],
  ['1.3.3.5', 'โครงงานทั้งหมด ขั้นตอนและวันที่อัปเดต ผลสอบ เกรด เล่ม ค้นตามปีการศึกษา', 'จัดการ/ตรวจสอบโครงงาน', 'Admin', 'สถานะทุกโครงงาน คลังเล่ม', 'part', 'ProjectManagement มีสถานะ ไม่พบผลสอบ เกรด หรือคลังเล่มตามปีการศึกษา'],
  ['1.3.3.6', 'ตั้งค่าเกณฑ์การให้คะแนนการนำเสนอและการสอบ', 'จัดการเกณฑ์', 'Admin', 'ชุดเกณฑ์', 'part', 'CriteriaManagement — เกณฑ์ของต้นแบบ (รายสัปดาห์ 30 คะแนน, น้ำหนัก Risk) ต่างจากเอกสาร'],
  ['1.3.3.7', 'ดูผลประเมิน ผลสอบ เกรด ผลอนุมัติได้ แต่แก้ไขไม่ได้', 'สิทธิ์อ่านอย่างเดียว', 'Admin', 'ข้อมูลมีแหล่งที่มาเดียว', 'q', 'ไม่มีข้อมูลผลสอบหรือเกรดในต้นแบบให้ตรวจ'],
  ['g', 'ขอบเขตด้านเทคโนโลยีและการดำเนินงาน (D4 1.3.4–1.3.5)'],
  ['1.3.4.1', 'React 19 + TypeScript + React Router (Protected Route) + Tailwind CSS', 'Front-end', 'ทุกบทบาท', 'ส่วนแสดงผล', 'ok', 'package.json, App.tsx · build ผ่านในการตรวจครั้งนี้'],
  ['1.3.4.2', 'Node.js + Express.js (TypeScript)', 'Back-end', 'System', 'API', 'no', 'ไม่พบใน repository'],
  ['1.3.4.3', 'MySQL + Prisma ORM 37 ตาราง', 'Database', 'System', 'ฐานข้อมูลกลาง', 'no', 'ออกแบบครบใน D3 แต่ไม่พบใน repository ระบบ'],
  ['1.3.4.4', 'Responsive Design', 'UI/UX', 'ทุกบทบาท', 'ใช้ได้ทุกอุปกรณ์', 'q', 'ใช้ Tailwind แต่ยังไม่ได้ทดสอบหลายขนาดจอ'],
  ['1.3.5.2', 'CMS: Workflow อนุมัติ · Versioning · สิทธิ์ตามบทบาท', 'Content Management', 'System', 'เนื้อหาและขั้นตอนอนุมัติ', 'part', 'พบเมนูและเส้นทางตามบทบาท ไม่พบ Workflow อนุมัติและ Versioning'],
  ['1.3.5.2', 'LA 4 กระบวนการ', 'Learning Analytics', 'Instructor · Student', 'ตัวชี้วัด กลุ่มเสี่ยง', 'part', 'พบ Dashboard และ Risk Score บนข้อมูลจำลอง ไม่พบ Data Collection จริงและ Intervention'],
  ['g', 'วัตถุประสงค์ที่ต้องมีผลการประเมิน (D4 1.2)'],
  ['วัตถุประสงค์ 2', 'ประเมินประสิทธิภาพของผู้ใช้งานที่มีต่อระบบ', 'ทดลองใช้และประเมิน', 'ผู้ใช้ 3 บทบาท', 'ผลการประเมินประสิทธิภาพ', 'q', 'ยังไม่พบเครื่องมือหรือผลการประเมิน (ตามแผน D1 ข้อ 7 อยู่ในช่วงทดลองใช้/ประเมินผล)'],
  ['วัตถุประสงค์ 3', 'ศึกษาความพึงพอใจของผู้ใช้งาน', 'แบบสอบถามความพึงพอใจ', 'ผู้ใช้ 3 บทบาท', 'ผลความพึงพอใจ', 'q', 'ยังไม่พบเครื่องมือหรือผลการประเมิน']
];
let covF = null;
const covRows = cov.filter(r => r[0] !== 'g');
$('#covLegend').innerHTML = Object.entries(COV).map(([k, v]) => `<span class="tag" style="background:${v[0]}1f;color:${v[0]}">${v[1]} · ${covRows.filter(r => r[5] === k).length}</span>`).join('') + `<span class="tag t-doc">ระบุไว้ในขอบเขต · ${covRows.length}</span>`;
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
  $('#covTable').innerHTML = `<thead><tr><th>ข้อ</th><th>ขอบเขตตามเอกสาร</th><th>ฟังก์ชันระบบ</th><th>ผู้ใช้งาน</th><th>ผลลัพธ์</th><th>หลักฐานในต้นแบบ</th></tr></thead><tbody>${body}</tbody>`;
  $$('#covFilt .chip').forEach(c => c.setAttribute('aria-pressed', (c.dataset.f || null) === covF));
};
$('#covFilt').addEventListener('click', e => { const c = e.target.closest('.chip'); if (!c) return; covF = c.dataset.f || null; drawCov(); });
drawCov();

const issues = [
  ['บทบาท “ผู้ดูแลระบบ” นิยามต่างกัน', 'D1 ข้อ 5.3 ให้ผู้ดูแลระบบจัดการผู้ใช้ ข้อมูล และเกณฑ์ ขณะที่ D2 ส่วนที่ 3 นิยามเป็นเจ้าหน้าที่ภาควิชาที่ตรวจสอบแบบอ่านอย่างเดียว D4 ข้อ 1.3.3 รวมทั้งสองแบบ และ D3 ข้อ 10.1 ข้อ 10 ตั้งข้อสมมติว่าจัดการข้อมูลพื้นฐานได้แต่แก้ผลไม่ได้'],
  ['จำนวนข้อขอบเขตไม่เท่ากันระหว่างแบบเสนอโครงร่างกับบทที่ 1', 'D1 มีนักศึกษา 9 ข้อ อาจารย์ 8 ข้อ ผู้ดูแล 6 ข้อ ส่วน D4 มี 10, 10 และ 7 ข้อ (ขยายจาก D2) หน้านี้ใช้ D4 เป็นหลักเพราะเป็นฉบับล่าสุด'],
  ['คะแนนรายสัปดาห์ กับ ประเมิน 4 รอบ', 'D1 ข้อ 5.4.3 ระบุจัดเก็บ “คะแนนการประเมินรายสัปดาห์” และ D4 1.3.1.4 ใช้คำว่า “บันทึกความก้าวหน้ารายสัปดาห์” ขณะที่ D2 และ D3 ใช้การประเมิน 4 รอบ (25/50/75/100%) และไม่เก็บคะแนนในตาราง ต้นแบบใช้คะแนนรายสัปดาห์เต็ม 30 จาก 6 เกณฑ์'],
  ['ขั้นตอนโครงงานในต้นแบบต่างจากเอกสาร', 'ต้นแบบใช้ 14 ขั้น (PROJECT_STEPS) และการนำเสนอ 4 ครั้ง (Proposal, Progress, Pre-Final, Final) เอกสารใช้ 6 ขั้น (ProjectStage 8 ค่า) และรอบประเมิน 25/50/75/100%'],
  ['เกณฑ์ความเสี่ยง', 'เอกสารยังไม่กำหนดเกณฑ์และจำนวนระดับ (ใช้ GOOD / NORMAL / AT_RISK ชั่วคราว) ต้นแบบใช้ Low / Medium / High พร้อมน้ำหนัก 40/30/15/10/5 และเกณฑ์ 80/60 ซึ่งไม่ปรากฏในเอกสาร'],
  ['ช่วงเวลาตรวจสอบเล่มปริญญานิพนธ์', 'D2 ส่วนอาจารย์ กิจกรรมข้อ 5 ระบุ “ตรวจสอบสถานะการส่งเล่ม…ก่อนการสอบป้องกัน” แต่ D2 ตาราง 1–2 และ D4 ระบุว่าส่งเล่ม “หลังการสอบป้องกัน”'],
  ['ผู้บันทึกผลสอบขั้นสุดท้าย', 'D2 ระบุว่าอาจารย์ที่ปรึกษาและกรรมการ “ร่วมกันบันทึก” ผลผ่าน/ไม่ผ่าน ส่วน D3 ข้อ 10.1 ข้อ 8 ตั้งข้อสมมติว่าที่ปรึกษาบันทึกผลขั้นสุดท้ายเอง (ต้องยืนยัน)'],
  ['“ระบบดึงไฟล์ผลงานจากอีเมลของนักศึกษา”', 'D2 ตาราง 1 ใช้ข้อความนี้ ความหมายไม่ชัดว่าเป็นไฟล์แนบอีเมลหรือลิงก์ D3 จึงรองรับทั้ง work_file_id และ work_url'],
  ['ผู้มีสิทธิ์เปลี่ยนอาจารย์ที่ปรึกษาและสถานะโครงงาน', 'D2 และ D4 ให้อาจารย์ผู้สอนอนุมัติการเปลี่ยนที่ปรึกษา และระบบเปลี่ยนขั้นตอนจากการอนุมัติ แต่ต้นแบบให้ผู้ดูแลระบบ “สับเปลี่ยนอาจารย์ที่ปรึกษา” และ “เปลี่ยนสถานะ” ได้โดยตรง'],
  ['ช่องทางแจ้งเตือน', 'D3 ข้อ 10.1 ข้อ 11 เก็บเฉพาะแจ้งเตือนในระบบ (in-app) ไม่มีอีเมล แต่หน้าตั้งค่าของต้นแบบมีตัวเลือกอีเมลและ LINE (Coming soon)'],
  ['ประเด็นที่ D3 ระบุว่าต้องยืนยันกับอาจารย์ที่ปรึกษา', 'อาจารย์ที่ปรึกษาร่วม · เกรดรายบุคคลหรือรายกลุ่ม · ช่องในแบบเสนอและแบบคำร้อง · รายชื่อผู้ยื่นขอจบ · คะแนนสอบป้องกันแบบรวมหรือรายเกณฑ์ · จำนวนวันที่ถือว่า “สถานะค้าง” และ “ใกล้ถึงกำหนด” · หัวข้อประเมินเปลี่ยนระหว่างรอบได้หรือไม่'],
  ['ยังไม่ได้ตรวจเว็บไซต์ที่ deploy โดยตรง', 'สภาพแวดล้อมที่จัดทำหน้านี้เข้าถึง projectseminar-three.vercel.app ไม่ได้ จึงยังไม่ยืนยันว่าเวอร์ชันที่ deploy ตรงกับ commit ecdd9d2 หากเวอร์ชัน deploy ใหม่กว่า สถานะ “ไม่พบในต้นแบบ” บางข้ออาจเปลี่ยน']
];
$('#issues').innerHTML = issues.map((s, i) => `<details${i < 3 ? ' open' : ''}><summary>${s[0]}</summary><p>${s[1]}</p></details>`).join('');

/* ---------- navigation, presentation, misc ---------- */
const secs = $$('main > section');
const navLinks = $$('#nav a');
const navFor = id => id === 'overview-2' ? 'overview' : id;
let cur = 0;
const setCur = i => {
  cur = i;
  const id = navFor(secs[i].id);
  navLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + id));
  const k = navLinks.findIndex(a => a.getAttribute('href') === '#' + id);
  $('#secLbl').textContent = `${k + 1}/${navLinks.length} · ${secs[i].dataset.title}`;
  const on = navLinks[k]; if (on) on.scrollIntoView({ block: 'nearest', inline: 'nearest' });
};
const onScroll = () => {
  const y = scrollY + 130;
  let i = 0; secs.forEach((s, k) => { if (s.offsetTop <= y) i = k; });
  if (i !== cur) setCur(i);
  const h = document.documentElement.scrollHeight - innerHeight;
  $('#progBar').style.width = (h > 0 ? scrollY / h * 100 : 0) + '%';
  $('#toTop').classList.toggle('show', scrollY > 600);
};
addEventListener('scroll', onScroll, { passive: true });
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
  else if (e.key === 'Escape') { $('#lb').classList.remove('open'); $('#msg').classList.remove('open'); }
});

const msg = t => { $('#msgT').textContent = t; $('#msg').classList.add('open'); $('#msgX').focus(); };
$('#msgX').addEventListener('click', () => $('#msg').classList.remove('open'));
$('#msg').addEventListener('click', e => { if (e.target.id === 'msg') $('#msg').classList.remove('open'); });

$('#presBtn').addEventListener('click', () => {
  const on = !document.body.classList.contains('pres');
  document.body.classList.toggle('pres', on);
  document.documentElement.classList.toggle('pres-snap', on);
  $('#presBtn').setAttribute('aria-pressed', on);
  $('#presBtn').textContent = on ? '■ ออกจากโหมดนำเสนอ' : '▶ โหมดนำเสนอ';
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
  $$('.card, .principles div, .kpi div').forEach(el => io.observe(el));
  const barIO = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { $$('.rd .bar i').forEach(i => i.style.width = i.dataset.w + '%'); barIO.disconnect(); } }), { threshold: .3 });
  barIO.observe(rdTabs);
} else { $$('.rd .bar i').forEach(i => i.style.width = i.dataset.w + '%'); }
}
