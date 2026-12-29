// TASK-0002-R4: search DOM test against the REAL homepage HTML.
// Loads ../05-website/index.html, extracts the actual inline oninput handler,
// injects test .card elements into a minimal DOM, fires input events and
// asserts style.display filtering. Test cards exist only in this test.
// Limitation: no jsdom/npm in this environment, so a minimal DOM shim
// (querySelectorAll('.card'), textContent, style, value) stands in for the
// browser DOM; the handler code under test is verbatim from the page.
const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, '..', '05-website', 'index.html'), 'utf8');

let pass = 0, fail = 0;
const check = (name, cond) => { console.log((cond ? 'PASS' : 'FAIL') + ' ' + name); cond ? pass++ : fail++; };

// Formal homepage must contain no cards and no test content.
check('formal homepage has 0 .card elements', !/class="card"/.test(html));
check('formal homepage has no test-card text', !html.includes('测试卡片'));

// Extract the real inline handler.
const m = html.match(/<input[^>]*oninput="([^"]*)"/);
check('homepage search input with oninput handler exists', !!m);
const handlerCode = m[1];

// Minimal DOM shim.
class El {
  constructor(tag, cls, text) { this.tagName = tag; this.className = cls || ''; this._text = text || ''; this.style = {}; this.children = []; }
  get textContent() { return this._text + this.children.map(c => c.textContent).join(''); }
  appendChild(c) { this.children.push(c); return c; }
}
const main = new El('main');
const cards = [
  new El('article', 'card', '测试卡片 Google Cloud 免费 VPS 教程'),
  new El('article', 'card', '测试卡片 免费 AI 工具合集'),
  new El('article', 'card', '测试卡片 Cloudflare WARP MASQUE 解析'),
];
cards.forEach(c => main.appendChild(c));
global.document = {
  querySelectorAll: sel => sel === '.card'
    ? main.children.filter(e => e.className.split(/\s+/).includes('card'))
    : [],
};
const input = { value: '' };
const fireInput = kw => { input.value = kw; new Function(handlerCode).call(input); };
const visible = () => cards.filter(c => c.style.display !== 'none').length;

fireInput('VPS');    check('input "VPS" -> 1 visible', visible() === 1 && cards[0].style.display !== 'none');
fireInput('免费');    check('input "免费" -> 2 visible', visible() === 2);
fireInput('MASQUE'); check('input "MASQUE" -> 1 visible', visible() === 1 && cards[2].style.display !== 'none');
fireInput('不存在的词'); check('input no-match -> 0 visible', visible() === 0);
fireInput('');       check('input empty -> 3 visible', visible() === 3);

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
