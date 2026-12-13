// ==UserScript==
// @name         Claude Quote Greeting
// @namespace    niw
// @version      1.10.0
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
    ["Nothing is ours, except time.", "ไม่มีสิ่งใดเป็นของเราจริง นอกจากเวลา", "Seneca"],
    ["Cease to hope, and you will cease to fear.", "เลิกหวัง แล้วความกลัวจะหายไปด้วย", "Seneca"],
    ["The greatest obstacle to living is expectancy, which hangs upon tomorrow and loses today.", "อุปสรรคใหญ่ของการใช้ชีวิตคือการรอคอยพรุ่งนี้ จนเสียวันนี้ไป", "Seneca"],
    ["Take away your opinion, and there is taken away the complaint, \"I have been harmed.\"", "ละความเห็นของตนเสีย คำบ่นว่า \"ฉันถูกทำร้าย\" ก็หายไปด้วย", "Marcus Aurelius"],
    ["Nowhere can man find a quieter or more untroubled retreat than in his own soul.", "ไม่มีที่พักใดสงบเท่าภายในใจของเราเอง", "Marcus Aurelius"],
    ["Some things are in our control and others not.", "บางสิ่งอยู่ในการควบคุมของเรา บางสิ่งไม่ใช่", "Epictetus"],
    ["Never say of anything, \"I have lost it\"; but, \"I have returned it.\"", "อย่าพูดว่า \"ฉันสูญเสียมัน\" แต่จงพูดว่า \"ฉันคืนมันไปแล้ว\"", "Epictetus"],
    ["Love is the desire and pursuit of the whole.", "ความรักคือความปรารถนาและการตามหาความสมบูรณ์", "Plato"],
    ["For the things we have to learn before we can do them, we learn by doing them.", "สิ่งที่ต้องเรียนก่อนจะทำได้ เราเรียนรู้ด้วยการลงมือทำ", "Aristotle"],
    ["Thinking is common to all.", "การคิดเป็นสิ่งที่ทุกคนมีร่วมกัน", "Heraclitus"],
    ["Time is a child playing a board game; the kingship is the child's.", "กาลเวลาคือเด็กที่เล่นเกมกระดาน และอำนาจเป็นของเด็กคนนั้น", "Heraclitus"],
    ["It is not so much our friends' help that helps us, as the confidence of their help.", "สิ่งที่ช่วยเราไม่ใช่ความช่วยเหลือของเพื่อน เท่ากับความมั่นใจว่าเพื่อนจะช่วย", "Epicurus"],
    ["The foundation of every state is the education of its youth.", "รากฐานของทุกรัฐคือการศึกษาของเยาวชน", "Diogenes of Sinope"],
    ["What is difficult? To know oneself. What is easy? To advise another.", "อะไรยาก? การรู้จักตัวเอง อะไรง่าย? การสอนคนอื่น", "Thales"],
    ["Habit is a second nature.", "นิสัยคือธรรมชาติที่สองของคน", "Cicero"],
    ["Many receive advice, few profit by it.", "หลายคนได้รับคำแนะนำ แต่น้อยคนได้ประโยชน์จากมัน", "Publilius Syrus"],
    ["They change their sky, not their soul, who rush across the sea.", "ผู้ข้ามทะเลไปไกล เปลี่ยนได้แค่ฟ้า ไม่ได้เปลี่ยนใจตน", "Horace"],
    ["Let him who desires peace prepare for war.", "ผู้ปรารถนาสันติ จงเตรียมพร้อมรับสงคราม", "Vegetius"],
    ["Man is a wolf to man.", "มนุษย์คือหมาป่าของมนุษย์ด้วยกัน", "Plautus"],
    ["To err is human.", "การผิดพลาดเป็นธรรมดาของมนุษย์", "Latin proverb"],
    ["Because he does not contend, no one in the world can contend with him.", "เพราะไม่แก่งแย่ง จึงไม่มีใครในโลกแย่งชิงกับเขาได้", "Lao Tzu"],
    ["He who stands on tiptoe does not stand firm.", "ผู้ที่เขย่งเท้า ย่อมยืนได้ไม่มั่นคง", "Lao Tzu"],
    ["Life has a limit, but knowledge has none.", "ชีวิตมีขีดจำกัด แต่ความรู้ไม่มีที่สิ้นสุด", "Zhuangzi"],
    ["What the superior man seeks is in himself; what the mean man seeks is in others.", "วิญญูชนแสวงหาจากตนเอง คนเล็กแสวงหาจากผู้อื่น", "Confucius"],
    ["Let your plans be dark and impenetrable as night, and when you move, fall like a thunderbolt.", "ให้แผนมืดมิดดั่งราตรี และเมื่อลงมือ จงฟาดลงดั่งสายฟ้า", "Sun Tzu"],
    ["Teachers open the door, but you must enter by yourself.", "ครูเปิดประตูให้ แต่คุณต้องเดินเข้าไปเอง", "Chinese proverb"],
    ["Heedfulness is the path to the deathless; heedlessness is the path to death.", "ความไม่ประมาทเป็นทางแห่งอมตะ ความประมาทเป็นทางแห่งความตาย", "The Buddha"],
    ["Conquer anger by love, evil by good; conquer the miser with liberality, and the liar with truth.", "ชนะความโกรธด้วยความรัก ชนะความชั่วด้วยความดี ชนะความตระหนี่ด้วยการให้ ชนะคนลวงด้วยความจริง", "The Buddha"],
    ["The thief left it behind: the moon at my window.", "ขโมยทิ้งไว้ให้สิ่งหนึ่ง คือดวงจันทร์ที่หน้าต่าง", "Ryōkan"],
    ["The old pond; a frog jumps in — the sound of the water.", "สระเก่า กบกระโดดลง เสียงน้ำ", "Bashō"],
    ["Dumplings rather than flowers.", "ขนมดีกว่าดอกไม้ (เลือกของใช้ได้จริงมากกว่าความงาม)", "Japanese proverb"],
    ["Time flies like an arrow.", "กาลเวลาผ่านไปเร็วดั่งลูกธนู", "Japanese proverb"],
    ["Every day is a good day.", "ทุกวันคือวันที่ดี", "Yunmen"],
    ["Lead me from the unreal to the real.", "โปรดนำฉันจากสิ่งไม่จริง สู่สิ่งที่จริง", "Brihadaranyaka Upanishad"],
    ["In individuals, insanity is rare; but in groups, parties, nations and epochs, it is the rule.", "ความบ้าในตัวบุคคลนั้นหายาก แต่ในกลุ่ม พรรค ชาติ และยุคสมัย มันคือเรื่องปกติ", "Nietzsche"],
    ["Attention is the rarest and purest form of generosity.", "การใส่ใจคือความเอื้อเฟื้อที่หายากและบริสุทธิ์ที่สุด", "Simone Weil"],
    ["Not being able to govern events, I govern myself.", "เมื่อควบคุมเหตุการณ์ไม่ได้ ฉันจึงควบคุมตัวเอง", "Montaigne"],
    ["In the beginning was the deed.", "ปฐมบทคือการลงมือทำ", "Goethe"],
    ["Beauty in things exists in the mind which contemplates them.", "ความงามของสิ่งต่างๆ อยู่ในใจของผู้พินิจมัน", "David Hume"],
    ["The life of man, solitary, poor, nasty, brutish, and short.", "ชีวิตมนุษย์ (ในสภาวะธรรมชาติ) โดดเดี่ยว ยากจน น่ารังเกียจ ป่าเถื่อน และสั้น", "Thomas Hobbes"]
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
