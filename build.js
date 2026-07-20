/* build.js — gộp data/gen/*.json thành data/bank.js
   Chạy: node build.js
   Kiểm tra cấu trúc (không kiểm hoá học — việc đó do validate.html làm bằng RDKit). */
const fs = require("fs"), path = require("path");

const GEN = path.join(__dirname, "data", "gen");
const OUT = path.join(__dirname, "data", "bank.js");

const REQ_P = ["id", "title", "source", "topic", "difficulty", "tags", "start", "steps"];
const REQ_S = ["id", "reagents", "formula", "type", "hints", "explain"];

let all = [], seen = new Set(), warn = [], dropped = 0;

for (const f of fs.readdirSync(GEN).filter(f => f.endsWith(".json")).sort()) {
  let arr;
  try { arr = JSON.parse(fs.readFileSync(path.join(GEN, f), "utf8")); }
  catch (e) { warn.push(`${f}: JSON hỏng — ${e.message}`); continue; }
  if (!Array.isArray(arr)) { warn.push(`${f}: không phải mảng`); continue; }

  for (const p of arr) {
    const miss = REQ_P.filter(k => p[k] == null);
    if (miss.length) { warn.push(`${f}/${p.id || "?"}: thiếu ${miss.join(",")}`); dropped++; continue; }
    if (!Array.isArray(p.steps) || !p.steps.length) { warn.push(`${f}/${p.id}: không có bước`); dropped++; continue; }
    if (seen.has(p.id)) { warn.push(`${f}/${p.id}: trùng id — bỏ qua`); dropped++; continue; }

    let bad = false;
    p.steps = p.steps.map(s => {
      const m = REQ_S.filter(k => s[k] == null);
      if (m.length) { warn.push(`${f}/${p.id}/${s.id || "?"}: thiếu ${m.join(",")}`); bad = true; }
      const smi = (s.smiles || "").trim();
      return {
        id: String(s.id), reagents: [].concat(s.reagents).map(String),
        formula: String(s.formula || ""), type: String(s.type || ""),
        hints: [].concat(s.hints || []).map(String), explain: String(s.explain || ""),
        answer: { smiles: smi || null, confidence: smi ? (s.confidence || "high") : "check" }
      };
    });
    if (bad) { dropped++; continue; }

    seen.add(p.id);
    all.push({
      id: p.id, kind: p.kind === "drill" ? "drill" : "scheme", title: p.title,
      source: p.source, topic: p.topic, difficulty: +p.difficulty || 3,
      tags: [].concat(p.tags || []).map(String), intro: p.intro || "",
      start: { label: p.start.label || "1", name: p.start.name || "", smiles: p.start.smiles || "", formula: p.start.formula || "" },
      steps: p.steps
    });
  }
}

const nStep = all.reduce((a, p) => a + p.steps.length, 0);
const nCheck = all.reduce((a, p) => a + p.steps.filter(s => !s.answer.smiles).length, 0);

fs.writeFileSync(OUT,
  "/* Sinh tự động bởi build.js — đừng sửa tay, sửa trong data/gen/ rồi chạy lại. */\n" +
  "window.BANK = " + JSON.stringify(all) + ";\n", "utf8");

console.log(`Bài:      ${all.length}  (sơ đồ ${all.filter(p => p.kind === "scheme").length}, drill ${all.filter(p => p.kind === "drill").length})`);
console.log(`Bước:     ${nStep}  (có cấu trúc ${nStep - nCheck}, chỉ lập luận ${nCheck})`);
console.log(`Chủ đề:   ${[...new Set(all.map(p => p.topic))].length}`);
console.log(`Bỏ qua:   ${dropped}`);
if (warn.length) { console.log(`\nCảnh báo (${warn.length}):`); warn.slice(0, 40).forEach(w => console.log("  " + w)); }
