/* app.js — điều khiển giao diện */
(function () {
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const esc = t => String(t == null ? "" : t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const S = { problem: null, step: 0, hints: {}, graded: {}, queue: [] };

  function allProblems() { return window.PROBLEMS.concat(window.BANK || [], Store.customs()); }
  function findProblem(id) { return allProblems().find(p => p.id === id); }

  /* ---------------- tabs ---------------- */
  $$(".tab").forEach(t => t.onclick = () => {
    $$(".tab").forEach(x => x.classList.remove("active"));
    $$(".panel").forEach(x => x.classList.remove("active"));
    t.classList.add("active");
    $("#" + t.dataset.tab).classList.add("active");
    if (t.dataset.tab === "library") renderLibrary();
    if (t.dataset.tab === "progress") renderProgress();
  });

  /* ---------------- sơ đồ ---------------- */
  function renderScheme() {
    const p = S.problem, box = $("#scheme");
    let h = nodeHTML({ label: p.start.label, formula: p.start.formula, smiles: p.start.smiles, known: true }, -1);
    p.steps.forEach((st, i) => {
      h += `<div class="arrow"><div class="rg">${st.reagents.map(esc).join("<br>")}</div><div class="ln"></div></div>`;
      const r = Store.rec(p.id, st.id);
      h += nodeHTML({
        label: st.id, formula: st.formula,
        smiles: (r.ok > 0 || r.revealed) ? st.answer.smiles : null,
        known: r.ok > 0 || r.revealed
      }, i);
    });
    box.innerHTML = h;
    $$("#scheme .node[data-i]").forEach(n => n.onclick = () => { S.step = +n.dataset.i; renderStep(); renderScheme(); });
  }

  function nodeHTML(o, i) {
    const cls = ["node", i === S.step ? "cur" : "", o.known ? "done" : ""].join(" ");
    let inner = `<div class="mini"><span class="q">?</span></div>`;
    if (o.smiles) { const s = Chem.svg(o.smiles, 110, 56); if (s) inner = `<div class="mini">${s}</div>`; else inner = `<div class="mini"><span class="q">✓</span></div>`; }
    else if (o.known) inner = `<div class="mini"><span class="q">✓</span></div>`;
    return `<div class="${cls}" ${i >= 0 ? `data-i="${i}"` : ""}>
      <div class="lbl">${esc(o.label)}</div>${inner}<div class="f">${esc(o.formula || "")}</div></div>`;
  }

  /* ---------------- một bước ---------------- */
  function renderStep() {
    const p = S.problem, st = p.steps[S.step], r = Store.rec(p.id, st.id);
    const hl = S.hints[st.id] || 0;
    const noAnswer = !st.answer.smiles;

    $("#workbench").innerHTML = `
      <div class="wb-head">
        <div class="wb-title">Chất ${esc(st.id)} — CTPT ${esc(st.formula)}</div>
        <div class="row">
          <span class="badge">Hộp ôn ${r.box}/5</span>
          <span class="badge">${r.ok}✓ / ${r.fail}✗</span>
          ${noAnswer ? '<span class="badge" style="color:var(--warn)">chỉ luyện lập luận</span>' : ""}
        </div>
      </div>
      <div class="rgs"><b>Thuốc thử:</b> ${st.reagents.map(esc).join(" &nbsp;•&nbsp; ")}</div>

      <div class="answer-row">
        <input id="ans" class="input mono" placeholder="Nhập SMILES của ${esc(st.id)} — VD: CC(=O)Nc1ccccc1">
        <button id="btn-check" class="btn">Kiểm tra</button>
        <button id="btn-hint" class="btn ghost">Gợi ý (${hl}/${st.hints.length})</button>
        <button id="btn-reveal" class="btn ghost">Xem đáp án</button>
      </div>
      <p class="muted" style="margin-top:8px">Không quen SMILES? Bấm <b>Xem đáp án</b> để nhìn cấu trúc, rồi tự viết lại — vẫn tính là đã học.</p>

      <div id="fb" class="feedback"></div>
      <div id="hints" class="hints"></div>
      <div id="reveal"></div>`;

    $("#btn-check").onclick = check;
    $("#btn-hint").onclick = () => { S.hints[st.id] = Math.min(st.hints.length, hl + 1); renderStep(); };
    $("#btn-reveal").onclick = () => { Store.reveal(p.id, st.id); showAnswer(); renderScheme(); };
    $("#ans").onkeydown = e => { if (e.key === "Enter") check(); };

    const hb = $("#hints");
    hb.innerHTML = st.hints.slice(0, hl).map((t, i) => `<div class="hint"><b>Gợi ý ${i + 1}.</b> ${esc(t)}</div>`).join("");
    if (hl >= st.hints.length && st.hints.length) hb.innerHTML += `<p class="muted">Hết gợi ý.</p>`;

    if (r.ok > 0 || r.revealed) showAnswer();
  }

  function check() {
    const p = S.problem, st = p.steps[S.step];
    const res = Chem.grade($("#ans").value, st.answer.smiles, st.formula, $("#opt-stereo").checked);
    const fb = $("#fb");
    const cls = res.status === "correct" ? "ok" : (res.status === "isomer" || res.status === "unchecked") ? "part" : "bad";
    fb.className = "feedback show " + cls;
    fb.innerHTML = `<b>${{ correct: "Đúng", isomer: "Gần đúng", unchecked: "Ghi nhận", invalid: "Chưa hợp lệ", wrong: "Chưa đúng" }[res.status]}.</b> ${esc(res.msg)}`;
    if (res.status === "correct" || res.status === "unchecked") {
      Store.mark(p.id, st.id, true, S.hints[st.id] || 0);
      showAnswer(); renderScheme();
      if (S.queue.length) {
        fb.innerHTML += ` <button id="btn-nq" class="btn sm" style="margin-left:8px">Bài tiếp (còn ${S.queue.length}) →</button>`;
        $("#btn-nq").onclick = () => openProblem(findProblem(S.queue.shift()));
      }
    } else if (res.status !== "invalid") {
      Store.mark(p.id, st.id, false, S.hints[st.id] || 0);
    }
  }

  function showAnswer() {
    const st = S.problem.steps[S.step];
    const svg = st.answer.smiles ? Chem.svg(st.answer.smiles, 380, 240) : null;
    const flag = st.answer.confidence === "check"
      ? `<p class="flag">⚠ Bước này ngân hàng CHƯA chốt cấu trúc — chỉ luyện lập luận theo ΔCTPT. Hãy đối chiếu tài liệu gốc trước khi dùng làm đáp án chính thức.</p>`
      : st.answer.confidence === "med"
        ? `<p class="flag">⚠ Vị trí phản ứng theo hướng thường gặp; nếu đề gốc chỉ rõ khác, hãy sửa lại trong tab Soạn bài.</p>` : "";
    $("#reveal").innerHTML = `<div class="reveal">
      <h3 style="margin-top:0">Loại phản ứng</h3><p>${esc(st.type)}</p>
      ${svg ? `<h3>Cấu trúc ${esc(st.id)}</h3>${svg}<p class="mono muted" style="margin-top:6px">${esc(st.answer.smiles)}</p>` : ""}
      <h3>Lập luận</h3><p>${esc(st.explain)}</p>${flag}
      ${relatedRx(st)}</div>`;
  }

  function relatedRx(st) {
    const txt = st.reagents.join(" ").toLowerCase();
    const hits = REACTIONS.filter(r => {
      const first = r.rg.split(/[,(/]/)[0].trim().toLowerCase();
      return first.length > 2 && txt.includes(first.slice(0, Math.min(6, first.length)));
    }).slice(0, 3);
    if (!hits.length) return "";
    return `<h3>Tra nhanh</h3>` + hits.map(r => `<div class="rx"><div class="r1">${esc(r.rg)}</div><div class="r2">${esc(r.tf)}</div></div>`).join("");
  }

  /* ---------------- thư viện ---------------- */
  function openProblem(p) {
    S.problem = p; S.step = 0; S.hints = {};
    $("#p-title").textContent = p.title;
    $("#p-meta").textContent = `${p.source} · ${"★".repeat(p.difficulty)} · ${p.steps.length} bước · ${p.tags.join(", ")}`
      + (p.intro ? " — " + p.intro : "");
    renderScheme(); renderStep();
    $$(".tab").forEach(x => x.classList.remove("active"));
    $$(".panel").forEach(x => x.classList.remove("active"));
    document.querySelector('.tab[data-tab="practice"]').classList.add("active");
    $("#practice").classList.add("active");
  }

  function libFiltered() {
    const q = ($("#lib-search").value || "").toLowerCase();
    const d = $("#lib-filter").value, k = $("#lib-kind").value, tp = $("#lib-topic").value;
    return allProblems().filter(p => {
      const hay = (p.title + p.source + (p.topic || "") + p.tags.join(" ")
        + p.steps.map(s => s.reagents.join(" ") + s.type).join(" ")).toLowerCase();
      return hay.includes(q) && (!d || String(p.difficulty) === d)
        && (!k || (p.kind || "scheme") === k) && (!tp || p.topic === tp);
    });
  }

  function fillTopics() {
    const cur = $("#lib-topic").value;
    const ts = [...new Set(allProblems().map(p => p.topic).filter(Boolean))].sort();
    $("#lib-topic").innerHTML = `<option value="">Mọi chuyên đề</option>`
      + ts.map(t => `<option value="${esc(t)}"${t === cur ? " selected" : ""}>${esc(t)}</option>`).join("");
  }

  function renderLibrary() {
    const list = libFiltered();
    const drills = list.filter(p => p.kind === "drill");
    $("#lib-count").innerHTML = `${list.length} bài`
      + (drills.length > 1 ? ` · <a href="#" id="run-drill" style="color:var(--acc)">▶ Luyện liên tiếp ${drills.length} bài drill</a>` : "");
    const rd = $("#run-drill");
    if (rd) rd.onclick = e => {
      e.preventDefault();
      S.queue = shuffle(drills.map(p => p.id));
      openProblem(findProblem(S.queue.shift()));
    };

    $("#lib-list").innerHTML = list.slice(0, 300).map(p => {
      const st = Store.problemStats(p);
      return `<div class="card" data-id="${p.id}">
        <h4>${esc(p.title)}</h4>
        <p class="muted">${esc(p.source)} · ${"★".repeat(p.difficulty)} · ${p.steps.length} bước${p.kind === "drill" ? " · drill" : ""}</p>
        <div class="bar"><i style="width:${st.pct}%"></i></div>
        <p class="muted" style="margin-top:5px">${st.done}/${st.total} bước đã giải đúng</p>
        <div class="tags">${(p.topic ? [p.topic] : []).concat(p.tags.slice(0, 3)).map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      </div>`;
    }).join("") || `<p class="muted">Không có bài nào khớp.</p>`;
    if (list.length > 300) $("#lib-list").innerHTML += `<p class="muted">…và ${list.length - 300} bài nữa — hãy lọc thêm.</p>`;
    $$("#lib-list .card").forEach(c => c.onclick = () => { S.queue = []; openProblem(findProblem(c.dataset.id)); });
  }
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  ["#lib-search", "#lib-filter", "#lib-kind", "#lib-topic"].forEach(s => { $(s).oninput = renderLibrary; $(s).onchange = renderLibrary; });

  $("#btn-next-problem").onclick = () => {
    const all = allProblems(), i = all.findIndex(p => p.id === S.problem.id);
    openProblem(all[(i + 1) % all.length]);
  };
  $("#opt-stereo").onchange = () => { const fb = $("#fb"); if (fb) fb.className = "feedback"; };

  /* ---------------- tra cứu ---------------- */
  function renderRx() {
    const q = ($("#rx-search").value || "").toLowerCase();
    const list = REACTIONS.filter(r => (r.rg + r.tf + r.note).toLowerCase().includes(q));
    $("#rx-list").innerHTML = list.map(r => `<div class="rx">
      <div class="r1">${esc(r.rg)}</div><div class="r2">${esc(r.tf)}</div>
      ${r.note ? `<div class="r3">${esc(r.note)}</div>` : ""}</div>`).join("")
      || `<p class="muted">Không tìm thấy. Thêm thuốc thử mới trong data/reactions.js.</p>`;
  }
  $("#rx-search").oninput = renderRx;

  /* ---------------- tiến độ ---------------- */
  function renderProgress() {
    const s = Store.summary();
    $("#prog-summary").innerHTML = [
      ["Chuỗi ngày học", s.streak], ["Bước đã đụng", s.seen],
      ["Độ chính xác", s.acc + "%"], ["Bước phải xem đáp án", s.revealed]
    ].map(([k, v]) => `<div class="card" style="cursor:default"><p class="muted">${k}</p><div class="stat">${v}</div></div>`).join("");

    const due = Store.due();
    $("#prog-review").innerHTML = due.length ? due.map(d => {
      const p = findProblem(d.pid); if (!p) return "";
      return `<div class="rx" style="cursor:pointer" data-id="${d.pid}" data-s="${d.sid}">
        <div class="r1">Chất ${esc(d.sid)} — ${esc(p.title)}</div>
        <div class="r3">Hộp ${d.box}/5 · sai ${d.fail} lần</div></div>`;
    }).join("") : `<p class="muted">Chưa có gì tới hạn ôn. Làm thêm bài ở tab Thư viện.</p>`;
    $$("#prog-review .rx[data-id]").forEach(el => el.onclick = () => {
      const p = findProblem(el.dataset.id); openProblem(p);
      S.step = p.steps.findIndex(x => x.id === el.dataset.s); renderScheme(); renderStep();
    });
  }
  $("#btn-reset").onclick = () => { if (confirm("Xoá toàn bộ tiến độ?")) { Store.reset(); renderProgress(); } };

  /* ---------------- soạn bài ---------------- */
  let eSteps = [];
  function renderEditorSteps() {
    $("#e-steps").innerHTML = eSteps.map((s, i) => `<div class="step-card">
      <div class="row" style="justify-content:space-between"><b>Bước ${i + 1}</b>
        <button class="btn ghost sm" data-del="${i}">Xoá</button></div>
      <input class="input" data-f="id" data-i="${i}" placeholder="Nhãn chất (A, B…)" value="${esc(s.id)}">
      <input class="input" data-f="reagents" data-i="${i}" placeholder="Thuốc thử — nhiều bước cách nhau bởi |" value="${esc(s.reagents.join(" | "))}">
      <input class="input" data-f="formula" data-i="${i}" placeholder="CTPT" value="${esc(s.formula)}">
      <input class="input mono" data-f="smiles" data-i="${i}" placeholder="SMILES đáp án (để trống nếu chưa chốt)" value="${esc(s.smiles)}">
      <input class="input" data-f="type" data-i="${i}" placeholder="Loại phản ứng" value="${esc(s.type)}">
      <input class="input" data-f="hints" data-i="${i}" placeholder="Gợi ý — cách nhau bởi |" value="${esc(s.hints.join(" | "))}">
      <input class="input" data-f="explain" data-i="${i}" placeholder="Lập luận" value="${esc(s.explain)}">
    </div>`).join("");
    $$("#e-steps [data-f]").forEach(el => el.oninput = () => {
      const s = eSteps[+el.dataset.i], v = el.value;
      if (el.dataset.f === "reagents" || el.dataset.f === "hints") s[el.dataset.f] = v.split("|").map(x => x.trim()).filter(Boolean);
      else s[el.dataset.f] = v;
      preview();
    });
    $$("#e-steps [data-del]").forEach(b => b.onclick = () => { eSteps.splice(+b.dataset.del, 1); renderEditorSteps(); preview(); });
  }
  $("#e-add-step").onclick = () => { eSteps.push({ id: "", reagents: [], formula: "", smiles: "", type: "", hints: [], explain: "" }); renderEditorSteps(); };

  function buildProblem() {
    return {
      id: "u" + ($("#e-title").value || "bai").replace(/\W+/g, "").slice(0, 16).toLowerCase() + eSteps.length,
      title: $("#e-title").value || "Bài chưa đặt tên",
      source: $("#e-source").value || "Tự soạn",
      difficulty: +$("#e-diff").value,
      tags: ($("#e-tags").value || "").split(",").map(x => x.trim()).filter(Boolean),
      start: { label: "1", name: $("#e-start-name").value, smiles: $("#e-start-smiles").value, formula: Chem.formulaOf($("#e-start-smiles").value) || "" },
      steps: eSteps.map(s => ({
        id: s.id || "?", reagents: s.reagents.length ? s.reagents : ["—"], formula: s.formula,
        type: s.type, hints: s.hints, explain: s.explain,
        answer: { smiles: s.smiles || null, confidence: s.smiles ? "high" : "check" }
      }))
    };
  }
  function preview() {
    const p = buildProblem();
    const bad = p.steps.filter(s => s.answer.smiles && !Chem.valid(s.answer.smiles)).map(s => s.id);
    const mism = p.steps.filter(s => {
      if (!s.answer.smiles || !s.formula) return false;
      const f = Chem.formulaOf(s.answer.smiles);
      return f && Chem.normFormula(f) !== Chem.normFormula(s.formula);
    }).map(s => s.id);
    $("#e-preview").innerHTML = `<b>${esc(p.title)}</b><br>${p.steps.length} bước · ${"★".repeat(p.difficulty)}
      ${bad.length ? `<p style="color:var(--bad)">SMILES lỗi ở: ${bad.join(", ")}</p>` : ""}
      ${mism.length ? `<p style="color:var(--warn)">SMILES không khớp CTPT ở: ${mism.join(", ")}</p>` : ""}
      ${!bad.length && !mism.length ? `<p style="color:var(--ok)">Hợp lệ — sẵn sàng lưu.</p>` : ""}`;
    $("#e-json").value = JSON.stringify(p, null, 2);
  }
  ["#e-title", "#e-source", "#e-tags", "#e-diff", "#e-start-name", "#e-start-smiles"].forEach(s => { $(s).oninput = preview; $(s).onchange = preview; });
  $("#e-save").onclick = () => { Store.addCustom(buildProblem()); alert("Đã lưu vào thư viện (trình duyệt này)."); renderLibrary(); };
  $("#e-export").onclick = () => { preview(); $("#e-json").select(); document.execCommand("copy"); alert("Đã chép JSON vào clipboard."); };
  $("#e-import").onclick = () => {
    try {
      const p = JSON.parse($("#e-json").value);
      $("#e-title").value = p.title; $("#e-source").value = p.source || "";
      $("#e-tags").value = (p.tags || []).join(", "); $("#e-diff").value = p.difficulty || 3;
      $("#e-start-name").value = p.start.name || ""; $("#e-start-smiles").value = p.start.smiles || "";
      eSteps = p.steps.map(s => ({ id: s.id, reagents: s.reagents || [], formula: s.formula || "", smiles: (s.answer && s.answer.smiles) || "", type: s.type || "", hints: s.hints || [], explain: s.explain || "" }));
      renderEditorSteps(); preview();
    } catch (e) { alert("JSON không đọc được: " + e.message); }
  };

  /* ---------------- khởi động ---------------- */
  renderRx(); renderEditorSteps(); fillTopics();
  Chem.whenReady(() => {
    openProblem(window.PROBLEMS[0]);
    renderLibrary();
  });
})();
