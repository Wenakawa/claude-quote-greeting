// ==UserScript==
// @name         Claude Quote Greeting
// @namespace    niw
// @version      1.8.0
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
    ["Count each separate day as a separate life.", "จงนับแต่ละวันเป็นชีวิตหนึ่งชีวิต", "Seneca"],
    ["Fire tests gold, suffering tests brave men.", "ไฟพิสูจน์ทองคำ ความทุกข์พิสูจน์คนกล้า", "Seneca"],
    ["Time heals what reason cannot.", "เวลาเยียวยาสิ่งที่เหตุผลเยียวยาไม่ได้", "Seneca"],
    ["Do every act of your life as though it were the very last act of your life.", "จงทำทุกสิ่งในชีวิตราวกับว่าเป็นสิ่งสุดท้ายที่ได้ทำ", "Marcus Aurelius"],
    ["Time is a sort of river of passing events, and strong is its current.", "เวลาคือสายน้ำแห่งเหตุการณ์ที่ไหลผ่าน และกระแสของมันแรงนัก", "Marcus Aurelius"],
    ["Dwell on the beauty of life. Watch the stars, and see yourself running with them.", "จงใคร่ครวญความงามของชีวิต มองดูดวงดาว และเห็นตนเองโลดแล่นไปกับมัน", "Marcus Aurelius"],
    ["If you would be a good reader, read; if a writer, write.", "อยากเป็นนักอ่านที่ดีก็จงอ่าน อยากเป็นนักเขียนก็จงเขียน", "Epictetus"],
    ["The educated differ from the uneducated as much as the living from the dead.", "ผู้มีการศึกษาต่างจากผู้ไร้การศึกษา ดุจคนเป็นต่างจากคนตาย", "Aristotle"],
    ["Opposition brings concord. Out of discord comes the fairest harmony.", "ความขัดแย้งนำมาซึ่งความกลมกลืน ความไม่ลงรอยก่อเกิดเสียงประสานที่งดงามที่สุด", "Heraclitus"],
    ["The wealth required by nature is limited and is easy to procure.", "ทรัพย์ที่ธรรมชาติต้องการนั้นมีจำกัดและหาได้ง่าย", "Epicurus"],
    ["By convention sweet, by convention bitter; in reality, atoms and void.", "หวานหรือขมเป็นเพียงสมมติ ความจริงมีเพียงอะตอมกับความว่าง", "Democritus"],
    ["I am looking for a man.", "ข้ากำลังตามหา \"มนุษย์\" สักคน", "Diogenes of Sinope"],
    ["Nothing is so difficult that it cannot be found out by searching.", "ไม่มีสิ่งใดยากเกินกว่าจะค้นพบได้ด้วยการแสวงหา", "Terence"],
    ["The mountains will be in labor, and a ridiculous mouse will be born.", "ภูเขาเจ็บท้องคลอด แต่ได้หนูตัวจ้อยน่าขันออกมา", "Horace"],
    ["Let your hook always be cast; in the pool where you least expect it, there will be a fish.", "จงหย่อนเบ็ดไว้เสมอ ในบ่อที่ไม่คาดคิดอาจมีปลารออยู่", "Ovid"],
    ["They can because they think they can.", "เขาทำได้ เพราะเขาเชื่อว่าทำได้", "Virgil"],
    ["Who will guard the guards themselves?", "แล้วใครจะคอยเฝ้าผู้เฝ้ายามเล่า", "Juvenal"],
    ["He who does not trust enough will not be trusted.", "ผู้ไม่ไว้ใจผู้อื่นพอ ย่อมไม่ได้รับความไว้ใจ", "Lao Tzu"],
    ["Being and non-being create each other.", "มีและไม่มี ต่างก่อกำเนิดซึ่งกันและกัน", "Lao Tzu"],
    ["At fifteen I set my heart upon learning.", "เมื่ออายุสิบห้า ข้าตั้งใจมุ่งมั่นในการเรียนรู้", "Confucius"],
    ["Virtue is not left to stand alone. He who practices it will have neighbors.", "คุณธรรมไม่เคยโดดเดี่ยว ผู้ประพฤติย่อมมีมิตรเคียงข้าง", "Confucius"],
    ["Speak the truth; do not yield to anger; give, if asked, even a little.", "จงพูดความจริง อย่าลุแก่โทสะ เมื่อมีผู้ขอ จงให้แม้เพียงเล็กน้อย", "The Buddha"],
    ["As a bee gathers nectar without harming the flower, so the sage moves through the village.", "ดั่งผึ้งเก็บน้ำหวานโดยไม่ทำร้ายดอกไม้ ผู้รู้ย่อมเดินผ่านหมู่บ้านฉันนั้น", "The Buddha"],
    ["When in a hurry, take the long way around.", "ยิ่งรีบ ยิ่งต้องไปทางอ้อม", "Japanese proverb"],
    ["Unless you enter the tiger's den, you cannot take the cubs.", "ไม่เข้าถ้ำเสือ ย่อมไม่ได้ลูกเสือ", "Japanese proverb"],
    ["Sitting quietly, doing nothing, spring comes, and the grass grows by itself.", "นั่งนิ่ง ไม่ทำอะไร ฤดูใบไม้ผลิมาถึง หญ้าก็งอกงามเอง", "Zen saying"],
    ["Better is one's own duty, though imperfectly performed, than the duty of another well performed.", "ทำหน้าที่ของตนแม้ไม่สมบูรณ์ ยังดีกว่าทำหน้าที่ของผู้อื่นได้ดี", "Bhagavad Gita"],
    ["The higher we soar, the smaller we appear to those who cannot fly.", "ยิ่งเราบินสูง เรายิ่งดูเล็กในสายตาของผู้ที่บินไม่ได้", "Nietzsche"],
    ["The last thing one discovers in composing a work is what to put first.", "สิ่งสุดท้ายที่รู้เมื่อเขียนงาน คือควรเริ่มต้นด้วยอะไร", "Pascal"],
    ["When I play with my cat, who knows if I am not a pastime to her more than she is to me?", "ยามเล่นกับแมว ใครจะรู้ว่าข้าไม่ได้เป็นของเล่นให้มันมากกว่า", "Montaigne"],
    ["Doubt is not a pleasant condition, but certainty is absurd.", "ความสงสัยไม่ใช่สภาวะที่สบายใจ แต่ความแน่ใจนั้นไร้สาระ", "Voltaire"],
    ["Divide each difficulty into as many parts as is feasible and necessary to resolve it.", "จงแบ่งปัญหาแต่ละข้อออกเป็นส่วนย่อยให้มากเท่าที่จำเป็นเพื่อแก้มัน", "Descartes"],
    ["Act only according to that maxim whereby you can at the same time will that it should become a universal law.", "จงทำตามหลักที่เราปรารถนาให้เป็นกฎสากลสำหรับทุกคนได้เท่านั้น", "Kant"],
    ["Wealth is like sea-water; the more we drink, the thirstier we become.", "ความมั่งคั่งเหมือนน้ำทะเล ยิ่งดื่มยิ่งกระหาย", "Schopenhauer"],
    ["What experience and history teach is this — that peoples and governments never have learned anything from history.", "สิ่งที่ประวัติศาสตร์สอนคือ ผู้คนและรัฐบาลไม่เคยเรียนรู้อะไรจากประวัติศาสตร์เลย", "Hegel"],
    ["I went to the woods because I wished to live deliberately.", "ข้าเข้าป่าเพราะปรารถนาจะใช้ชีวิตอย่างตั้งใจ", "Thoreau"],
    ["A foolish consistency is the hobgoblin of little minds.", "ความคงเส้นคงวาอย่างโง่เขลา คือภูตผีของจิตใจคับแคบ", "Emerson"],
    ["There is no fate that cannot be surmounted by scorn.", "ไม่มีชะตากรรมใดที่ความเย้ยหยันเอาชนะไม่ได้", "Camus"],
    ["Some books are to be tasted, others to be swallowed, and some few to be chewed and digested.", "หนังสือบางเล่มควรชิม บางเล่มควรกลืน และบางเล่มควรเคี้ยวให้ละเอียด", "Francis Bacon"],
    ["The limits of my language mean the limits of my world.", "ขอบเขตของภาษาข้า คือขอบเขตของโลกข้า", "Wittgenstein"]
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
