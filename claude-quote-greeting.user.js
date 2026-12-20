// ==UserScript==
// @name         Claude Quote Greeting
// @namespace    niw
// @version      1.11.0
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
    ["Even after a bad harvest there must be sowing.", "แม้เก็บเกี่ยวได้ไม่ดี ก็ยังต้องหว่านเมล็ดต่อไป", "Seneca"],
    ["There is no knowledge so hard to acquire as the knowledge of how to live this life well.", "ไม่มีความรู้ใดได้มายากเท่าความรู้ว่าจะใช้ชีวิตนี้ให้ดีอย่างไร", "Montaigne"],
    ["Short is the little which remains to thee of life. Live as on a mountain.", "ชีวิตที่เหลืออยู่นั้นสั้นนัก จงใช้มันราวกับอยู่บนยอดเขา", "Marcus Aurelius"],
    ["Do not act as if thou wert going to live ten thousand years.", "อย่าทำตัวราวกับว่าจะมีชีวิตอยู่อีกหมื่นปี", "Marcus Aurelius"],
    ["Know, first, who you are, and then adorn yourself accordingly.", "รู้ก่อนว่าตัวเองเป็นใคร แล้วค่อยแต่งตัวให้สมกับสิ่งนั้น", "Epictetus"],
    ["It is not death or pain that is to be dreaded, but the fear of pain or death.", "สิ่งที่น่ากลัวไม่ใช่ความตายหรือความเจ็บปวด แต่คือความกลัวต่อสิ่งเหล่านั้น", "Epictetus"],
    ["Time is the moving image of eternity.", "กาลเวลาคือภาพเคลื่อนไหวของนิรันดร์", "Plato"],
    ["We all have strength enough to endure the misfortunes of others.", "เราทุกคนล้วนเข้มแข็งพอจะทนต่อความทุกข์ของคนอื่น", "La Rochefoucauld"],
    ["Wit is educated insolence.", "ไหวพริบคือความทะลึ่งที่ผ่านการขัดเกลา", "Aristotle"],
    ["Misfortune shows those who are not really friends.", "ยามเคราะห์ร้ายจะเผยให้เห็นว่าใครไม่ใช่เพื่อนแท้", "Aristotle"],
    ["Thou art that.", "ท่านคือสิ่งนั้น (ตัวตนกับสัจธรรมสูงสุดเป็นหนึ่งเดียวกัน)", "Chandogya Upanishad"],
    ["We should look for someone to eat and drink with before looking for something to eat and drink.", "หาคนร่วมกินร่วมดื่มก่อน แล้วค่อยหาของกินของดื่ม", "Epicurus"],
    ["Fortune comes in by a merry gate.", "โชคดีย่อมเข้าประตูบ้านที่มีเสียงหัวเราะ", "Japanese proverb"],
    ["Observe your enemies, for they first find out your faults.", "จงสังเกตศัตรู เพราะเขาเห็นข้อบกพร่องของเราก่อนใคร", "Antisthenes"],
    ["Custom, then, is the great guide of human life.", "ความเคยชินคือผู้นำทางที่ยิ่งใหญ่ของชีวิตมนุษย์", "David Hume"],
    ["Learn to obey before you command.", "เรียนรู้ที่จะเชื่อฟัง ก่อนจะออกคำสั่ง", "Solon"],
    ["Wisdom is the supreme part of happiness.", "ปัญญาคือส่วนสูงสุดของความสุข", "Sophocles"],
    ["Slow but steady wins the race.", "ช้าแต่มั่นคงย่อมชนะ", "Aesop"],
    ["Thoughts without content are empty, intuitions without concepts are blind.", "ความคิดที่ไร้เนื้อหาย่อมว่างเปล่า การรับรู้ที่ไร้มโนทัศน์ย่อมมืดบอด", "Kant"],
    ["A rolling stone gathers no moss.", "หินที่กลิ้งอยู่เสมอ ย่อมไม่มีตะไคร่จับ", "Publilius Syrus"],
    ["Pale Death knocks with impartial foot at the cottages of the poor and the towers of kings.", "ความตายเคาะประตูอย่างเท่าเทียม ทั้งกระท่อมคนจนและปราสาทกษัตริย์", "Horace"],
    ["Words differently arranged have a different meaning, and meanings differently arranged have different effects.", "คำเดียวกันเรียงต่างกันก็ให้ความหมายต่างกัน ความหมายเรียงต่างกันก็ให้ผลต่างกัน", "Pascal"],
    ["Perhaps one day it will be pleasing to remember even these things.", "สักวันหนึ่ง การนึกถึงเรื่องเหล่านี้อาจกลายเป็นความสุขก็ได้", "Virgil"],
    ["The reading of all good books is like a conversation with the noblest men of past centuries.", "การอ่านหนังสือดี เหมือนได้สนทนากับผู้ทรงคุณค่าแห่งศตวรรษก่อน", "Descartes"],
    ["The mind does not require filling like a bottle, but rather, like wood, it only requires kindling.", "จิตใจไม่ใช่ขวดที่ต้องเติมให้เต็ม แต่เหมือนฟืนที่ต้องการเพียงประกายไฟ", "Plutarch"],
    ["Nothing is miserable unless you think it so.", "ไม่มีสิ่งใดน่าทุกข์ เว้นแต่เราคิดว่ามันน่าทุกข์", "Boethius"],
    ["Our heart is restless until it rests in you.", "หัวใจเราไม่สงบ จนกว่าจะได้พักในพระองค์", "Augustine"],
    ["The great vessel takes long to complete.", "ภาชนะใหญ่ต้องใช้เวลานานกว่าจะเสร็จ (สิ่งยิ่งใหญ่มักสำเร็จช้า)", "Lao Tzu"],
    ["The sage does not hoard. The more he helps others, the more he benefits himself.", "ปราชญ์ไม่สะสม ยิ่งช่วยผู้อื่นมากเท่าไร ตนเองก็ยิ่งได้มากเท่านั้น", "Lao Tzu"],
    ["A path is made by walking on it.", "ทางเกิดขึ้นเพราะมีคนเดิน", "Zhuangzi"],
    ["If a man keeps cherishing his old knowledge, so as continually to be acquiring new, he may be a teacher of others.", "ผู้ทบทวนความรู้เก่าจนได้ความรู้ใหม่อยู่เสมอ ย่อมเป็นครูของผู้อื่นได้", "Confucius"],
    ["Is man merely a mistake of God's? Or God merely a mistake of man's?", "มนุษย์เป็นแค่ความผิดพลาดของพระเจ้า หรือพระเจ้าเป็นแค่ความผิดพลาดของมนุษย์?", "Nietzsche"],
    ["Benevolence is the distinguishing characteristic of man.", "เมตตาธรรมคือสิ่งที่ทำให้มนุษย์เป็นมนุษย์", "Mencius"],
    ["If you do not climb a high mountain, you will not know the height of the sky.", "ถ้าไม่ปีนภูเขาสูง ย่อมไม่รู้ว่าฟ้าสูงเพียงใด", "Xunzi"],
    ["He will win who knows when to fight and when not to fight.", "ผู้ชนะคือผู้รู้ว่าเมื่อใดควรสู้ และเมื่อใดไม่ควรสู้", "Sun Tzu"],
    ["The superior man, when resting in safety, does not forget that danger may come.", "วิญญูชนแม้อยู่ในความปลอดภัย ก็ไม่ลืมว่าภัยอาจมาถึง", "I Ching"],
    ["There is no fire like lust, no grip like hatred, no net like delusion, no river like craving.", "ไม่มีไฟใดเท่าราคะ ไม่มีสิ่งยึดใดเท่าโทสะ ไม่มีข่ายใดเท่าโมหะ ไม่มีแม่น้ำใดเท่าตัณหา", "The Buddha"],
    ["Walls have ears, shōji have eyes.", "กำแพงมีหู ประตูกระดาษมีตา", "Japanese proverb"],
    ["If you meet the Buddha, kill the Buddha.", "พบพระพุทธเจ้า จงฆ่าพระพุทธเจ้า (อย่ายึดติดแม้แต่สิ่งที่บูชา)", "Linji"],
    ["Originally there is not a single thing.", "แต่เดิมนั้น ไม่มีสิ่งใดอยู่เลย", "Huineng"]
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
