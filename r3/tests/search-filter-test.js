// 可验证搜索过滤测试：模拟首页 oninput 逻辑（c.textContent.includes(value)）
// 测试卡片仅用于测试，不进入公开首页/正式内容。
const cards=[
 {textContent:'Google Cloud 免费 VPS 90 天试用',style:{}},
 {textContent:'2026 年值得关注的免费 AI 工具',style:{}},
 {textContent:'Cloudflare WARP 与 MASQUE 技术解析',style:{}},
];
function filter(value){cards.forEach(c=>c.style.display=c.textContent.includes(value)?'':'none');return cards.filter(c=>c.style.display!=='none').map(c=>c.textContent)}
const cases=[
 ['VPS',['Google Cloud 免费 VPS 90 天试用']],
 ['免费',['Google Cloud 免费 VPS 90 天试用','2026 年值得关注的免费 AI 工具']],
 ['MASQUE',['Cloudflare WARP 与 MASQUE 技术解析']],
 ['不存在的词',[]],
 ['',cards.map(c=>c.textContent)],
];
let pass=0;
for(const [q,exp] of cases){const got=filter(q);const ok=JSON.stringify(got)===JSON.stringify(exp);console.log((ok?'PASS':'FAIL'),JSON.stringify(q),'->',JSON.stringify(got));if(ok)pass++}
console.log(`RESULT ${pass}/${cases.length} passed`);
process.exit(pass===cases.length?0:1);
