const path = require('path');
const C = require(path.join(__dirname, '..', 'core.js'));
const bank = require(path.join(__dirname, '..', 'data', 'bank.json'));
const assert = require('assert');

assert.deepStrictEqual(C.validateBank(bank), []);

// 各年度標準答案（來自考選部答案卡）
const KEYS = {
  "公務人員普通考試|經濟學概要|113": "ACBBABDCDBDAABAACACADCBCAACCDCCDAABBDABCBDDCDDBDDA",
  "公務人員普通考試|經濟學概要|114": "BCBCDADAABDDBBACCDCBBCBCCDAADDCBCBBDDCCDCDACDACBCB",
  "公務人員普通考試|經濟學概要|115": "ADCBCDCBBBACABADBAABBDBADDBCBDADABADCDCBDBCCACBDBC",
  "公務人員初等考試|經濟學大意|113": "ACCADCBADACBCBDDAADABBACBBCCDABCCDBABCBDDBCBDADDAA",
  "公務人員初等考試|經濟學大意|114": "BACCACCABBCCDCCBABADAABDBDCACBDCBDCAABDDADCBDBDBDD",
  "公務人員初等考試|經濟學大意|115": "DCAABCBDACCDACDBBACDBADBDDBBACCACCADCDBDBBADCABBDA",
  // 高等考試三級（答案卡；113 年經濟學第 11 題為更正題，答 C 或 D 均給分，此處以 D 記錄）
  "公務人員高等考試三級考試|經濟學與財政學概論|113": "CDBDABBABBBBAAACDACC",
  "公務人員高等考試三級考試|經濟學與財政學概論|114": "DBCBACBDBABCABAAACAA",
  "公務人員高等考試三級考試|經濟學與財政學概論|115": "CCACBBDBDABADABAADDB",
  "公務人員高等考試三級考試|經濟學|113": "DACDCCDCCDDABCABBACABDBBD",
  "公務人員高等考試三級考試|經濟學|114": "BACACBBCDADABDACBCADBBADB",
  "公務人員高等考試三級考試|經濟學|115": "DADDBCCBBDAABABCCADBBDBAC",
  "公務人員高等考試三級考試|經濟學與貨幣銀行學|115": "DBBDADBBADCBBBDDCADDBABDC",
  // 初等考試運輸學大意（交通行政，單選 50 題，每題 2 分；試題代號 113 年 4512、114 年 4515、115 年 4514）
  "公務人員初等考試|運輸學大意|113": "BCADBBADABBAADCBCABCBCBBCACBCBCCDBDDABCBABAACBCABB",
  "公務人員初等考試|運輸學大意|114": "BBBDDAACCBBBCADBABDDCDDCDDACAAAABDDACCDCCAAACBAACC",
  "公務人員初等考試|運輸學大意|115": "DDBACAABCDCCDBAAADCBCBACABCCAAAABDCAADCDCBABCCBBBD",
  // 初等考試統計學大意（單選 40 題，每題 2.5 分）
  "公務人員初等考試|統計學大意|113": "BDDDCBBBAACCDBABBDBCDABBDBCBBCCAADDCCDBA",
  "公務人員初等考試|統計學大意|114": "BCDBAAACADDBDBDACCCAAABBCACCDDCBBDBCABCB",
  "公務人員初等考試|統計學大意|115": "DDCDCBCBAADCABBBABCBACAAADAADDCBCCCCDABD",
  // 115 年會計類（答案卡；高考三級會計學第 12 題考選部公告一律給分，此處以 B 記錄）
  "公務人員初等考試|會計學大意|115": "DACABADCDBCACBAABACDBCBAADCABBDBBCDACDBC",
  "公務人員高等考試三級考試|中級會計學|115": "BBDBACCDDCBADCBAABCA",
  "公務人員高等考試三級考試|會計學|115": "AADADCBCCBBBCDDDCBDBCBABA",
  "公務人員普通考試|會計學概要|115": "CDDADBCBCCCCDCBBCDDB",
  // 113 年會計類（答案卡；初等會計學大意 4508、高考三級中級會計學 2321、會計學 4318、普考會計學概要 3416；普考第 6 題考選部更正答 C 給分，此處以 C 記錄）
  "公務人員初等考試|會計學大意|113": "DACDDBDCCAACABACADDADCABBBCBBDDADBCBDACB",
  "公務人員高等考試三級考試|中級會計學|113": "BCCAAADBDBCBDAADDAAC",
  "公務人員高等考試三級考試|會計學|113": "CDDADDCBBDCBADCDBCCBACABA",
  "公務人員普通考試|會計學概要|113": "DCDDCCCABBCCDDDBCDDC",
  // 114 年會計類（答案卡；初等會計學大意 4511、高考三級中級會計學 2225、會計學 4222、普考會計學概要 3413）
  "公務人員初等考試|會計學大意|114": "AADADBDBCCDBCBACCACBADBCBDBCCBDDACADCAAD",
  "公務人員高等考試三級考試|中級會計學|114": "BBCBBCBCCCBACABCCBCC",
  "公務人員高等考試三級考試|會計學|114": "DACBACBBABDBBCDABBDCDCBCA",
  "公務人員普通考試|會計學概要|114": "BDBCAADCABAABCCBBBAD"
};
Object.keys(KEYS).forEach(k => {
  const [exam, subj, y] = k.split("|");
  const qs = bank.questions.filter(q => q.exam === exam && q.subject === subj && String(q.year_roc) === y).sort((a, b) => a.question_no - b.question_no);
  assert.strictEqual(qs.length, KEYS[k].length, k + " 題數");
  assert.strictEqual(qs.map(q => q.answer).join(""), KEYS[k], k + " 答案與考選部答案卡一致");
  qs.forEach((q, i) => assert.strictEqual(q.question_no, i + 1));
});
// 每份試卷的滿分應為 100 分的一半（測驗題 50 分）
const total = {};
bank.questions.filter(q => q.exam === "公務人員高等考試三級考試").forEach(q => { const k = q.subject + q.year_roc; total[k] = (total[k] || 0) + q.points; });
Object.keys(total).forEach(k => assert.strictEqual(total[k], 50, k + " 測驗題滿分 50 分"));
// 初等考試統計學大意每份 40 題 × 2.5 分 = 100 分
const st = bank.questions.filter(q => q.subject === "統計學大意");
assert.strictEqual(st.length, 120);
["113", "114", "115"].forEach(y => assert.strictEqual(st.filter(q => String(q.year_roc) === y).reduce((s, q) => s + q.points, 0), 100, y + " 統計學大意滿分"));
// 考選部更正答案：113 年經濟學第 11 題 C 或 D 均給分
const qc = bank.questions.find(q => q.id === "113-g3econ-11");
assert.deepStrictEqual(qc.accept, ["C", "D"]);
assert.strictEqual(C.grade(qc, "C").status, "ok"); assert.strictEqual(C.grade(qc, "D").status, "ok"); assert.strictEqual(C.grade(qc, "A").status, "bad");
// 115 年會計類：初等 40 題×2.5=100 分；高考三級、普考測驗題各 50 分
const sumPts = s => bank.questions.filter(q => q.subject === s).reduce((a, q) => a + q.points, 0);
// 會計類各收錄 113、114、115 三年，故總分為單年度的三倍
assert.strictEqual(sumPts("會計學大意"), 300);
assert.strictEqual(sumPts("中級會計學"), 150);
assert.strictEqual(sumPts("會計學"), 150);
assert.strictEqual(sumPts("會計學概要"), 150);
const sumPtsY = (s, y) => bank.questions.filter(q => q.subject === s && q.year_roc === y).reduce((a, q) => a + q.points, 0);
[113, 114, 115].forEach(y => {
  assert.strictEqual(sumPtsY("會計學大意", y), 100, y + " 會計學大意滿分");
  ["中級會計學", "會計學", "會計學概要"].forEach(s => assert.strictEqual(sumPtsY(s, y), 50, y + " " + s + " 測驗題滿分"));
});
// 高考三級會計學第 12 題考選部公告一律給分
const qg12 = bank.questions.find(q => q.id === "115-g3acct-12");
assert.strictEqual(qg12.give_all, true);
assert.deepStrictEqual(C.grade(qg12, null), { status: "ok", pts: 2, gift: true });
// 113 年普考會計學概要第 6 題考選部更正：答 C 給分
const qa6 = bank.questions.find(q => q.id === "113-acct-6");
assert.strictEqual(qa6.answer, "C");
assert.ok(qa6.correction_note.includes("C"));
assert.strictEqual(C.grade(qa6, "C").status, "ok"); assert.strictEqual(C.grade(qa6, "A").status, "bad");
// 題庫規模：總題數與各年度題數（新增或刪除題目時請同步更新；115 年多一份經濟學與貨幣銀行學 25 題）
assert.strictEqual(bank.questions.length, 2320);
// 每份試卷（考試別＋科目＋年度）的結構：題號從 1 連續編號、滿分為 50（高考三級、普考概要類）或 100 分。
// 這些科目（民法、行政法、財政學、稅務法規等）沒有逐題對照考選部答案卡，只能檢查結構；答案正確性請以考選部公布為準。
const groups = {};
bank.questions.forEach(q => { const k = [q.exam, q.subject, q.year_roc].join("|"); (groups[k] = groups[k] || []).push(q); });
Object.keys(groups).forEach(k => {
  const g = groups[k].slice().sort((a, b) => a.question_no - b.question_no);
  g.forEach((q, i) => assert.strictEqual(q.question_no, i + 1, k + " 題號應從 1 連續編號"));
  const pts = g.reduce((a, q) => a + q.points, 0);
  assert.ok(pts === 50 || pts === 100, k + " 滿分應為 50 或 100，實際 " + pts);
  g.forEach(q => assert.ok(q.categories && q.categories.length, q.id + " 缺少適用類科"));
});
assert.strictEqual(Object.keys(groups).length, 67, "試卷份數（22 個科目 × 113–115 年，加上僅 115 年的經濟學與貨幣銀行學）");

const pool = C.buildPool(bank.questions, { subject: "經濟學概要", mode: "random" });
assert.strictEqual(pool.length, 150);
assert.strictEqual(C.buildPool(bank.questions, { subject: "經濟學大意", mode: "random" }).length, 150);
const q10 = C.drawQueue(pool, 10);
assert.strictEqual(q10.length, 10); assert.strictEqual(new Set(q10).size, 10);
const all = C.drawQueue(pool, 0); assert.strictEqual(new Set(all).size, 150);
assert.notDeepStrictEqual(all, pool.map(q => q.id));

assert.strictEqual(C.buildPool(bank.questions, { year: "113" }).length, 765);
assert.strictEqual(C.buildPool(bank.questions, { year: "114" }).length, 765);
assert.strictEqual(C.buildPool(bank.questions, { year: "115" }).length, 790);
assert.strictEqual(C.buildPool(bank.questions, { subject: "經濟學大意", year: "114" }).length, 50);
assert.strictEqual(C.buildPool(bank.questions, { subject: "經濟學概要", year: "115" }).length, 50);
assert.strictEqual(C.buildPool(bank.questions, { year: "112" }).length, 0);
// 初等考試運輸學大意（交通行政）：3 年各 50 題、每題 2 分，滿分 100
const tr = bank.questions.filter(q => q.subject === "運輸學大意");
assert.strictEqual(tr.length, 150);
["113", "114", "115"].forEach(y => {
  const t = tr.filter(q => String(q.year_roc) === y);
  assert.strictEqual(t.length, 50, y + " 運輸學大意題數");
  assert.strictEqual(t.reduce((a, q) => a + q.points, 0), 100, y + " 運輸學大意滿分");
  t.forEach(q => assert.deepStrictEqual(q.categories, ["交通行政"]));
});
const tagN = C.buildPool(bank.questions, { tag: "凱因斯模型" }).length;
assert.ok(tagN >= 3, "考點篩選至少含 113 年 3 題");

const wrongMap = { "113-econ-3": { last: "bad" }, "113-econ-4": { last: "ok" }, "114-econ-5": { last: "skip" } };
assert.deepStrictEqual(C.buildPool(bank.questions, { mode: "wrong", wrongMap }).map(q => q.id).sort(), ["113-econ-3", "114-econ-5"]);

const q1 = bank.questions.find(q => q.id === "113-econ-1"); // A
assert.deepStrictEqual(C.grade(q1, "A"), { status: "ok", pts: 2, gift: false });
assert.strictEqual(C.grade(q1, "B").status, "bad");
assert.strictEqual(C.grade(q1, null).status, "skip");
const qa = Object.assign({}, q1, { accept: ["A", "C"] });
assert.strictEqual(C.grade(qa, "C").status, "ok"); assert.strictEqual(C.grade(qa, "B").status, "bad");
const qg = Object.assign({}, q1, { give_all: true });
assert.deepStrictEqual(C.grade(qg, null), { status: "ok", pts: 2, gift: true });

const byId = {}; bank.questions.forEach(q => byId[q.id] = q);
const queue = ["113-econ-1", "113-econ-2", "113-econ-3"];
const results = { "113-econ-1": C.grade(byId["113-econ-1"], "A"), "113-econ-2": C.grade(byId["113-econ-2"], "A"), "113-econ-3": C.grade(byId["113-econ-3"], null) };
const sm = C.summarize(byId, queue, results);
assert.strictEqual(sm.earned, 2); assert.strictEqual(sm.possible, 6);
assert.strictEqual(sm.ok, 1); assert.strictEqual(sm.bad, 1); assert.strictEqual(sm.skip, 1);

assert.ok(C.validateBank({ questions: [{ id: "x", subject: "s", question: "q", answer: "E", explanation: "e", type: "mcq", options: ["a", "b"], points: 2 }] }).length > 0);
assert.ok(C.validateBank({ questions: [bank.questions[0], bank.questions[0]] }).some(e => e.includes("重複")));
// 類科篩選：選了類科，只會出該類科應考的試卷
const G3 = "公務人員高等考試三級考試";
const bc = (cat, subject, year) => C.buildPool(bank.questions, { category: cat, subject, year });
assert.strictEqual(bc("經建行政", "經濟學").length, 75);          // 113、114、115 年皆應考
assert.strictEqual(bc("金融保險", "經濟學").length, 50);           // 115 年金融保險改考「經濟學與貨幣銀行學」
assert.strictEqual(bc("金融保險", "經濟學", "115").length, 0);
assert.strictEqual(bc("金融保險", "經濟學與貨幣銀行學").length, 25);
assert.strictEqual(bc("經建行政", "經濟學與貨幣銀行學").length, 0);
assert.strictEqual(bc("審計", "財政學").length, 25);               // 僅 115 年含審計
assert.strictEqual(bc("經建行政", "運輸學大意").length, 0);
assert.strictEqual(bc("", "經濟學").length, 75);                  // 不指定類科＝不篩選
// 每個（等別，類科）至少有一個科目，且每題都能被它自己的每個類科選到
const cats = {}; bank.questions.forEach(q => q.categories.forEach(c => { cats[q.exam + "|" + c] = true; }));
Object.keys(cats).forEach(k => { const [ex, c] = k.split("|"); assert.ok(C.buildPool(bank.questions, { category: c }).some(q => q.exam === ex), k); });


// ---------- 整份考卷模式 ----------
const essays = require(path.join(__dirname, '..', 'data', 'essays.json')).essays;
const ECON = { exam: G3, category: '經建行政', subject: '經濟學' };
const ps = C.listPapers(bank.questions, essays, ECON);
assert.deepStrictEqual(ps.map(p => p.year), [115, 114, 113]);                 // 新到舊，每年一份
ps.forEach(p => { assert.strictEqual(p.mcq, 25); assert.strictEqual(p.mcqPoints, 50); assert.strictEqual(p.essay, 2); assert.strictEqual(p.total, 100); });
const pp = C.buildPaper(bank.questions, essays, Object.assign({ year: 114 }, ECON));
assert.strictEqual(pp.mcq.length, 25); assert.strictEqual(pp.essays.length, 2); assert.strictEqual(pp.total, 100);
assert.ok(pp.mcq.every((q, i) => q.question_no === i + 1), '選擇題依題號排序');
assert.ok(pp.mcq.every(q => q.year_roc === 114 && q.exam === G3 && q.subject === '經濟學' && q.categories.includes('經建行政')));
// 類科篩選：金融保險 115 年沒有「經濟學」考卷
assert.deepStrictEqual(C.listPapers(bank.questions, essays, { exam: G3, category: '金融保險', subject: '經濟學' }).map(p => p.year), [114, 113]);
// 純選擇題卷、純申論題卷
const only = C.buildPaper(bank.questions, essays, { exam: '公務人員初等考試', category: '經建行政', subject: '經濟學大意', year: 113 });
assert.strictEqual(only.mcq.length, 50); assert.strictEqual(only.essays.length, 0); assert.strictEqual(only.total, 100);
const eo = C.buildPaper(bank.questions, essays, { exam: G3, category: '經建行政', subject: '公共經濟學', year: 113 });
assert.strictEqual(eo.mcq.length, 0); assert.strictEqual(eo.essays.length, 4); assert.strictEqual(eo.total, 100);
// 每個（等別、類科、科目、年度）的考卷：滿分一律 50 或 100，且 mcq／essay 都來自同一組合
const allPapers = {};
bank.questions.concat(essays).forEach(q => q.categories.forEach(c => { allPapers[[q.exam, c, q.subject, q.year_roc].join('|')] = 1; }));
Object.keys(allPapers).forEach(k => { const [ex, c, sub, y] = k.split('|'); const p = C.buildPaper(bank.questions, essays, { exam: ex, category: c, subject: sub, year: y }); assert.ok(p.total === 50 || p.total === 100, k + ' 總分 ' + p.total); assert.ok(p.mcq.length + p.essays.length > 0); });
// 繳卷評分：全對的選擇題、空白的申論題
const KEY114 = 'BACACBBCDADABDACBCADBBADB';
const ansAll = {}; pp.mcq.forEach((q, i) => { ansAll[q.id] = KEY114[i]; });
let g = C.gradePaper(pp, ansAll, {});
let tot = C.paperTotals(pp, g.mcqResults, g.essayStates);
assert.strictEqual(tot.mcq.earned, 50);                                         // 以標準答案作答，選擇題 25 題 × 2 分 = 50 分
assert.strictEqual(tot.mcq.ok, 25);
// 申論題：參考答案本身拿滿分（用 model_answer 去 HTML 後作答）
const texts = {}; pp.essays.forEach(e => { texts[e.id] = {}; e.parts.forEach(p => { texts[e.id][p.id] = C.stripHtml(p.model_answer); }); });
g = C.gradePaper(pp, ansAll, texts); tot = C.paperTotals(pp, g.mcqResults, g.essayStates);
assert.strictEqual(tot.essay.possible, 50); assert.ok(tot.essay.earned >= 45, '參考答案應接近滿分：' + tot.essay.earned);
assert.strictEqual(tot.essay.blank, 0); assert.strictEqual(tot.earned, tot.mcq.earned + tot.essay.earned);
// 全空白：0 分，申論題小題全部視為未作答
g = C.gradePaper(pp, {}, {}); tot = C.paperTotals(pp, g.mcqResults, g.essayStates);
assert.strictEqual(tot.earned, 0); assert.strictEqual(tot.mcq.skip, 25); assert.strictEqual(tot.essay.blank, tot.essay.parts); assert.strictEqual(tot.essay.graded, 0);
// 不足 10 字的申論作答視為未作答
g = C.gradePaper(pp, {}, { [pp.essays[0].id]: { [pp.essays[0].parts[0].id]: '不知道' } });
assert.strictEqual(g.essayStates[pp.essays[0].id][pp.essays[0].parts[0].id].graded, false);
// 學生調整分數後總分連動
g = C.gradePaper(pp, ansAll, texts);
const totFull = C.paperTotals(pp, g.mcqResults, g.essayStates);
const e0 = pp.essays[0], p0 = e0.parts[0]; Object.keys(g.essayStates[e0.id][p0.id].scores).forEach(k => { g.essayStates[e0.id][p0.id].scores[k] = 0; });
const tot2 = C.paperTotals(pp, g.mcqResults, g.essayStates); assert.ok(tot2.essay.earned <= totFull.essay.earned - 1);
// 整份考卷回饋
const fbA = C.feedbackPaper({ paper: pp, totals: C.paperTotals(pp, ...Object.values(C.gradePaper(pp, ansAll, texts))), usedSec: 3000, limitMin: 120, essayStates: C.gradePaper(pp, ansAll, texts).essayStates });
assert.ok(fbA.points.length > 0 && /分/.test(fbA.headline));
g = C.gradePaper(pp, {}, {}); const fbB = C.feedbackPaper({ paper: pp, totals: C.paperTotals(pp, g.mcqResults, g.essayStates), usedSec: 7200, limitMin: 120, essayStates: g.essayStates });
assert.strictEqual(fbB.level, 'weak');
assert.ok(fbB.points.some(p => p.kind === 'warn' && /沒作答/.test(p.text)));
assert.ok(fbB.points.some(p => /用滿/.test(p.text)));
assert.ok(fbB.points.some(p => /失分最多/.test(p.text)));
// 選擇題與申論題都偏低時，不可說「沒有偏廢」
assert.ok(!fbB.points.some(p => p.kind === 'good' && /沒有明顯偏廢/.test(p.text)));
const partialPaper = C.buildPaper(bank.questions, essays, { exam: '公務人員普通考試', category: '財稅行政', subject: '民法概要', year: 113 });
if (partialPaper.total < 100) { const g3 = C.gradePaper(partialPaper, {}, {}); assert.ok(C.feedbackPaper({ paper: partialPaper, totals: C.paperTotals(partialPaper, g3.mcqResults, g3.essayStates), usedSec: 0, limitMin: 0, essayStates: g3.essayStates }).points.some(p => /百分制/.test(p.text))); }
assert.strictEqual(C.paperKey({ exam: 'a', category: 'b', subject: 'c', year: 1 }), 'a|b|c|1');

console.log("core tests passed (" + bank.questions.length + " questions)");
