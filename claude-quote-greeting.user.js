// ==UserScript==
// @name         Claude Quote Greeting
// @namespace    niw
// @version      1.12.0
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
    ["He suffers more than is necessary, who suffers before it is necessary.", "ผู้ที่ทุกข์ก่อนถึงเวลา ย่อมทุกข์มากเกินจำเป็น", "Seneca"],
    ["Leisure without study is death; it is a tomb for the living man.", "ความว่างที่ไร้การเรียนรู้คือความตาย เป็นหลุมฝังศพของคนเป็น", "Seneca"],
    ["Accept it without arrogance, let it go with indifference.", "รับมาโดยไม่ทะนงตน ปล่อยไปโดยไม่ยึดติด", "Marcus Aurelius"],
    ["Take care that thou art not made into a Caesar, that thou art not dyed with this dye.", "ระวังอย่าให้ตนกลายเป็นซีซาร์ อย่าให้อำนาจย้อมใจ", "Marcus Aurelius"],
    ["While both are dear, piety requires us to honour truth above our friends.", "แม้รักทั้งสองฝ่าย คุณธรรมก็เรียกร้องให้เทิดความจริงเหนือมิตร", "Aristotle"],
    ["He who is unable to live in society must be either a beast or a god.", "ผู้ที่อยู่ร่วมสังคมไม่ได้ ถ้าไม่ใช่สัตว์ป่าก็ต้องเป็นเทพเจ้า", "Aristotle"],
    ["Men who love wisdom must be inquirers into very many things.", "ผู้รักปัญญาต้องเป็นนักสืบค้นในเรื่องราวมากมาย", "Heraclitus"],
    ["The greatest fruit of self-sufficiency is freedom.", "ผลอันยิ่งใหญ่ที่สุดของการพึ่งพาตนเองได้ คืออิสรภาพ", "Epicurus"],
    ["The brave man is not only he who overcomes the enemy, but he who overcomes his pleasures.", "ผู้กล้าไม่ใช่แค่ผู้ชนะศัตรู แต่คือผู้ชนะความอยากของตนเอง", "Democritus"],
    ["Wonders are many, and none is more wonderful than man.", "สิ่งมหัศจรรย์มีมากมาย แต่ไม่มีสิ่งใดน่าอัศจรรย์เท่ามนุษย์", "Sophocles"],
    ["Wisdom comes through suffering.", "ปัญญาเกิดขึ้นผ่านความทุกข์", "Aeschylus"],
    ["Let the safety of the people be the highest law.", "ความปลอดภัยของประชาชนคือกฎหมายสูงสุด", "Cicero"],
    ["Nothing is so absurd that some philosopher has not said it.", "ไม่มีเรื่องใดเหลวไหลจนไม่มีนักปรัชญาคนไหนเคยพูดไว้", "Cicero"],
    ["No one knows what he can do till he tries.", "ไม่มีใครรู้ว่าตนทำอะไรได้ จนกว่าจะได้ลอง", "Publilius Syrus"],
    ["I strive to be brief, and I become obscure.", "ยิ่งพยายามพูดให้สั้น ยิ่งกลายเป็นคลุมเครือ", "Horace"],
    ["Life grants nothing to us mortals without hard work.", "ชีวิตไม่มอบสิ่งใดให้มนุษย์ หากปราศจากความเพียร", "Horace"],
    ["The cause is hidden; the effect is visible to all.", "เหตุนั้นซ่อนเร้น แต่ผลนั้นใครก็มองเห็น", "Ovid"],
    ["Happy is he who has been able to learn the causes of things.", "สุขแท้คือผู้ที่ได้เรียนรู้เหตุแห่งสรรพสิ่ง", "Virgil"],
    ["Honesty is praised and left to shiver.", "ความซื่อสัตย์ถูกยกย่อง แต่ถูกปล่อยให้หนาวสั่น", "Juvenal"],
    ["Love, and do what you will.", "จงรัก แล้วทำสิ่งที่ปรารถนาเถิด", "Augustine"],
    ["The Tao that can be told is not the eternal Tao.", "เต๋าที่อธิบายได้ ไม่ใช่เต๋าอันนิรันดร์", "Lao Tzu"],
    ["Retire when the work is done; this is the way of heaven.", "งานสำเร็จแล้วจงถอยออกมา นี่คือวิถีแห่งฟ้า", "Lao Tzu"],
    ["The torch of chaos and doubt — this is what the sage steers by.", "คบเพลิงแห่งความสับสนและความสงสัย คือสิ่งที่ปราชญ์ใช้นำทาง", "Zhuangzi"],
    ["It passes on just like this, not ceasing day or night!", "มันไหลผ่านไปเช่นนี้ ไม่หยุดทั้งวันและคืน", "Confucius"],
    ["If a man in the morning hear the right way, he may die in the evening without regret.", "เช้าได้รู้แจ้งในธรรม เย็นตายก็ไม่เสียดาย", "Confucius"],
    ["The tendency of man's nature to good is like the tendency of water to flow downwards.", "ธรรมชาติมนุษย์โน้มสู่ความดี ดุจน้ำที่ไหลลงสู่ที่ต่ำ", "Mencius"],
    ["Man's nature is evil; goodness is the result of conscious activity.", "ธรรมชาติมนุษย์นั้นชั่ว ความดีเกิดจากการฝึกฝนอย่างตั้งใจ", "Xunzi"],
    ["Water shapes its course according to the nature of the ground over which it flows.", "น้ำเปลี่ยนทางไหลไปตามลักษณะของพื้นดิน", "Sun Tzu"],
    ["Perseverance furthers.", "ความเพียรพาไปข้างหน้า", "I Ching"],
    ["When you drink water, remember its source.", "ดื่มน้ำ อย่าลืมต้นธาร", "Chinese proverb"],
    ["You yourselves must strive; the Buddhas only point the way.", "ท่านต้องเพียรเอง พระพุทธเจ้าเป็นเพียงผู้ชี้ทาง", "The Buddha"],
    ["The man of little learning grows old like a bull; his flesh grows, but his wisdom does not.", "คนสดับน้อยย่อมแก่เหมือนโค เนื้อเพิ่มพูน แต่ปัญญาไม่งอกงาม", "The Buddha"],
    ["Time itself is being, and all being is time.", "เวลาคือการดำรงอยู่ และการดำรงอยู่ทั้งปวงคือเวลา", "Dōgen"],
    ["Pictures of rice cakes do not fill the stomach.", "ภาพวาดขนมโมจิ กินไม่อิ่มท้อง", "Japanese proverb"],
    ["The crow that imitates the cormorant drowns.", "กาที่เลียนแบบนกกาน้ำ ย่อมจมน้ำ", "Japanese proverb"],
    ["Two hands clap and there is a sound. What is the sound of one hand?", "สองมือตบกันเกิดเสียง แล้วเสียงของมือข้างเดียวคืออะไร", "Hakuin"],
    ["Let a man lift himself by himself; let him not degrade himself.", "จงยกตนขึ้นด้วยตนเอง อย่าทำให้ตนตกต่ำ", "Bhagavad Gita"],
    ["Convictions are more dangerous enemies of truth than lies.", "ความเชื่อมั่นแรงกล้าเป็นศัตรูของความจริง ที่อันตรายยิ่งกว่าคำโกหก", "Nietzsche"],
    ["The eternal silence of these infinite spaces frightens me.", "ความเงียบนิรันดร์ของห้วงอวกาศอันไร้ขอบเขตนี้ ทำให้ข้าหวาดหวั่น", "Pascal"],
    ["A wise man proportions his belief to the evidence.", "คนฉลาดเชื่อมากหรือน้อยตามน้ำหนักของหลักฐาน", "David Hume"]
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
