// ==UserScript==
// @name         Claude Quote Greeting
// @namespace    niw
// @version      1.9.0
// @description  แทนคำทักทายหน้าแรก claude.ai ด้วยคำคม (อัปเดตชุดใหม่ทุกสัปดาห์)
// @match        https://claude.ai/*
// @run-at       document-idle
// @grant        none
// @updateURL    https://raw.githubusercontent.com/Wenakawa/claude-quote-greeting/main/claude-quote-greeting.user.js
// @downloadURL  https://raw.githubusercontent.com/Wenakawa/claude-quote-greeting/main/claude-quote-greeting.user.js
// ==/UserScript==

(function () {
  'use strict';

  // [คำคม, ความหมายไทย, ผู้พูด]
  // QUOTES-START (บล็อกนี้ถูกแทนที่อัตโนมัติทุกสัปดาห์)
  const QUOTES = [
    ["The mind that is anxious about future events is miserable.", "จิตที่กังวลกับอนาคตย่อมเป็นทุกข์", "Seneca"],
    ["No one is laughable who laughs at himself.", "ไม่มีใครน่าขัน หากเขาหัวเราะให้ตัวเองได้", "Seneca"],
    ["The art of living is more like wrestling than dancing.", "ศิลปะแห่งการใช้ชีวิตคล้ายมวยปล้ำมากกว่าการเต้นรำ", "Marcus Aurelius"],
    ["Be like the promontory against which the waves continually break.", "จงเป็นดั่งแหลมหินที่คลื่นซัดกระทบไม่หยุด แต่ยังตั้งมั่น", "Marcus Aurelius"],
    ["Soon you will have forgotten all things; soon all things will have forgotten you.", "อีกไม่นานเจ้าจะลืมทุกสิ่ง และอีกไม่นานทุกสิ่งก็จะลืมเจ้า", "Marcus Aurelius"],
    ["It is impossible for a man to learn what he thinks he already knows.", "คนเราไม่อาจเรียนรู้สิ่งที่ตนคิดว่ารู้อยู่แล้ว", "Epictetus"],
    ["Make the best use of what is in your power, and take the rest as it happens.", "ใช้สิ่งที่อยู่ในอำนาจให้ดีที่สุด ที่เหลือก็รับไปตามที่มันเป็น", "Epictetus"],
    ["At the touch of love everyone becomes a poet.", "เมื่อความรักแตะต้อง ทุกคนล้วนกลายเป็นกวี", "Plato"],
    ["Pleasure in the job puts perfection in the work.", "ความสุขในงาน ทำให้งานออกมาสมบูรณ์", "Aristotle"],
    ["If you do not expect the unexpected, you will not find it.", "ถ้าไม่คาดหวังสิ่งที่ไม่คาดฝัน ก็จะไม่มีวันพบมัน", "Heraclitus"],
    ["The higher we are placed, the more humbly we should walk.", "ยิ่งอยู่สูง ยิ่งควรก้าวเดินอย่างถ่อมตน", "Cicero"],
    ["Practice is the best of all instructors.", "การฝึกฝนคือครูที่ดีที่สุด", "Publilius Syrus"],
    ["It is a bad plan that admits of no modification.", "แผนที่ปรับเปลี่ยนไม่ได้ คือแผนที่เลว", "Publilius Syrus"],
    ["Be patient and tough; some day this pain will be useful to you.", "จงอดทนและเข้มแข็ง สักวันความเจ็บปวดนี้จะเป็นประโยชน์ต่อเจ้า", "Ovid"],
    ["Never despair.", "อย่าได้สิ้นหวัง", "Horace"],
    ["Love conquers all.", "ความรักชนะทุกสิ่ง", "Virgil"],
    ["Know when to stop, and you will meet no danger.", "รู้จักพอและหยุดถูกเวลา ย่อมไม่พบภัย", "Lao Tzu"],
    ["Yield and overcome; bend and be straight.", "ยอมจึงชนะ โค้งงอจึงตั้งตรง", "Lao Tzu"],
    ["Once Zhuang Zhou dreamt he was a butterfly.", "ครั้งหนึ่งจวงจื่อฝันว่าตนเป็นผีเสื้อ (หรือผีเสื้อฝันว่าเป็นเขา?)", "Zhuangzi"],
    ["Only when the year grows cold do we see that the pine and cypress are the last to fade.", "เมื่อหนาวมาเยือน จึงรู้ว่าสนและไซเปรสร่วงโรยเป็นต้นสุดท้าย", "Confucius"],
    ["I will not be afflicted at men's not knowing me; I will be afflicted that I do not know men.", "ไม่ทุกข์ใจที่คนไม่รู้จักเรา แต่ทุกข์ใจที่เราไม่รู้จักคน", "Confucius"],
    ["One who fully realizes one's heart knows one's nature.", "ผู้ที่เข้าถึงใจตนอย่างถ่องแท้ ย่อมรู้จักธรรมชาติของตน", "Mencius"],
    ["A fool who knows his foolishness is wise at least to that extent.", "คนโง่ที่รู้ว่าตนโง่ ย่อมฉลาดอยู่บ้างในข้อนั้น", "The Buddha"],
    ["Easily seen is the fault of others, but one's own is difficult to see.", "โทษของผู้อื่นเห็นง่าย โทษของตนเห็นยาก", "The Buddha"],
    ["It is good to tame the mind, which is difficult to hold in and flighty.", "การฝึกจิตที่ข่มยากและกวัดแกว่ง เป็นความดี", "The Buddha"],
    ["To study the self is to forget the self.", "การศึกษาตัวตน คือการลืมตัวตน", "Dōgen"],
    ["The Way is in training.", "วิถีอยู่ในการฝึกฝน", "Miyamoto Musashi"],
    ["Continuance is power.", "ความต่อเนื่องคือพลัง", "Japanese proverb"],
    ["The mouth is the gate of misfortune.", "ปากคือประตูแห่งเคราะห์ร้าย", "Japanese proverb"],
    ["When walking, just walk. When eating, just eat.", "เมื่อเดินก็แค่เดิน เมื่อกินก็แค่กิน", "Zen saying"],
    ["For one who is born, death is certain; for one who dies, birth is certain.", "สิ่งที่เกิดย่อมตาย สิ่งที่ตายย่อมเกิด", "Bhagavad Gita"],
    ["The snake which cannot cast its skin has to die.", "งูที่ลอกคราบไม่ได้ย่อมต้องตาย", "Nietzsche"],
    ["A man can be himself only so long as he is alone.", "คนเราเป็นตัวของตัวเองได้ ก็เฉพาะยามที่อยู่ลำพัง", "Schopenhauer"],
    ["Thus we never live, but we hope to live.", "เราจึงไม่เคยได้ใช้ชีวิต เพียงแต่หวังว่าจะได้ใช้", "Pascal"],
    ["On the highest throne in the world, we still sit only on our own bottom.", "แม้บนบัลลังก์ที่สูงที่สุดในโลก เราก็ยังนั่งด้วยก้นของตัวเอง", "Montaigne"],
    ["What a man thinks of himself, that it is which determines, or rather indicates, his fate.", "สิ่งที่คนคิดถึงตนเอง คือสิ่งที่กำหนด หรือบ่งบอกชะตาของเขา", "Thoreau"],
    ["Nothing can bring you peace but yourself.", "ไม่มีสิ่งใดนำความสงบมาให้คุณได้ นอกจากตัวคุณเอง", "Emerson"],
    ["Autumn is a second spring when every leaf is a flower.", "ฤดูใบไม้ร่วงคือฤดูใบไม้ผลิที่สอง เมื่อใบไม้ทุกใบกลายเป็นดอกไม้", "Camus"],
    ["Hope is a good breakfast, but it is a bad supper.", "ความหวังเป็นอาหารเช้าที่ดี แต่เป็นอาหารค่ำที่แย่", "Francis Bacon"],
    ["Lost time is never found again.", "เวลาที่เสียไปไม่มีวันหาคืนได้", "Benjamin Franklin"]
  ];
  // QUOTES-END

  const pick = QUOTES[Math.floor(Math.random() * QUOTES.length)];
  const text = `“${pick[0]}” — ${pick[2]}\n${pick[1]}`;
  const MARK = 'data-niw-quote';

  // ซ่อนข้อความเดิม แล้วแสดงคำคมผ่าน CSS (ไม่แก้โครงหน้าเว็บของ Claude)
  const style = document.createElement('style');
  style.textContent = `
    [${MARK}] { font-size: 0 !important; }
    [${MARK}]::after {
      content: attr(${MARK});
      white-space: pre-line;
      font-size: 1.35rem;
      line-height: 1.5;
      display: block;
      text-align: center;
    }`;
  document.head.appendChild(style);

  function scan() {
    // ทำงานเฉพาะหน้าแรก/หน้าแชทใหม่ ไม่ยุ่งกับข้อความในแชท
    if (!/^\/(new)?$/.test(location.pathname)) return;
    for (const el of document.querySelectorAll('h1, h2, span, div')) {
      if (el.hasAttribute(MARK) || el.children.length) continue;
      // ข้าม sidebar / เมนู (เช่น ชื่อบัญชีมุมซ้ายล่าง)
      if (el.closest('nav, aside, header, footer, [role="navigation"], [role="menu"], button')) continue;
      const t = el.textContent.trim();
      // ต้องเป็นประโยคทักทาย: มีคำนำหน้า + เว้นวรรค + "นิว" (ไม่ใช่คำว่า "นิว" เดี่ยวๆ)
      if (t.length < 60 && /\S\s+นิว$/.test(t)) el.setAttribute(MARK, text);
    }
  }

  let queued = false;
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; scan(); });
  }).observe(document.body, { childList: true, subtree: true });
  scan();
})();
