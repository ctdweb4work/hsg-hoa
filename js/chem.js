/* chem.js — nạp RDKit (WASM) để vẽ cấu trúc và chấm SMILES.
   Nếu không có mạng, app vẫn chạy: chuyển sang chấm "lỏng" bằng so khớp chuỗi. */
window.Chem = (function () {
  let RD = null, ready = false, failed = false;
  const waiters = [];

  function setStatus(txt, cls) {
    const el = document.getElementById("rdkit-status");
    if (el) { el.textContent = txt; el.className = "chip " + cls; }
  }

  function load() {
    const s = document.createElement("script");
    s.src = "https://unpkg.com/@rdkit/rdkit/dist/RDKit_minimal.js";
    s.onload = () => {
      initRDKitModule().then(m => {
        RD = m; ready = true;
        setStatus("Bộ chấm cấu trúc: sẵn sàng", "ok");
        waiters.splice(0).forEach(f => f());
      }).catch(fail);
    };
    s.onerror = fail;
    document.head.appendChild(s);
  }
  function fail() {
    failed = true;
    setStatus("Ngoại tuyến — chấm gần đúng", "bad");
    waiters.splice(0).forEach(f => f());
  }
  function whenReady(fn) { (ready || failed) ? fn() : waiters.push(fn); }

  /* ---------- tiện ích ---------- */
  function mol(smi) {
    if (!ready || !smi) return null;
    try { const m = RD.get_mol(smi); if (m && m.is_valid()) return m; if (m) m.delete(); } catch (e) {}
    return null;
  }

  // Lấy CTPT từ chuỗi InChI: InChI=1S/C11H15IO2/c...
  function formulaOf(smi) {
    const m = mol(smi); if (!m) return null;
    let f = null;
    try { const i = m.get_inchi(); if (i) f = i.split("/")[1] || null; } catch (e) {}
    m.delete();
    return f;
  }

  // Khoá so sánh: khối đầu InChIKey = bộ khung, bỏ qua lập thể
  function key(smi, stereo) {
    const m = mol(smi); if (!m) return null;
    let k = null;
    try {
      const inchi = m.get_inchi();
      const full = RD.get_inchikey_for_inchi(inchi);
      k = stereo ? full : full.split("-")[0];
    } catch (e) {
      try { k = m.get_smiles().replace(/[@\/\\]/g, ""); } catch (e2) {}
    }
    m.delete();
    return k;
  }

  function svg(smi, w, h) {
    const m = mol(smi);
    if (!m) return null;
    let out = null;
    try {
      m.set_new_coords();
      out = m.get_svg_with_highlights(JSON.stringify({ width: w, height: h, bondLineWidth: 1.2 }));
    } catch (e) { try { out = m.get_svg(w, h); } catch (e2) {} }
    m.delete();
    return out;
  }

  function valid(smi) { const m = mol(smi); if (m) { m.delete(); return true; } return !ready; }

  // Chuẩn hoá CTPT về ký hiệu Hill (C, H, rồi các nguyên tố còn lại theo abc).
  // Gộp cả các mảnh rời do RDKit tách ion, VD "C10H11O2.Li" → "C10H11LiO2".
  function normFormula(s) {
    if (!s) return "";
    const t = s.replace(/[₀₁₂₃₄₅₆₇₈₉]/g, d => "₀₁₂₃₄₅₆₇₈₉".indexOf(d)).replace(/[\s+\-]/g, "");
    const n = {};
    let re = /([A-Z][a-z]?)(\d*)/g, m;
    while ((m = re.exec(t))) if (m[1]) n[m[1]] = (n[m[1]] || 0) + (m[2] ? +m[2] : 1);
    const rest = Object.keys(n).filter(e => e !== "C" && e !== "H").sort();
    const order = (n.C ? ["C"] : []).concat(n.H ? ["H"] : []).concat(rest);
    return order.map(e => e + (n[e] > 1 ? n[e] : "")).join("");
  }

  /* ---------- chấm bài ---------- */
  // trả về {status, msg} với status: correct | isomer | invalid | wrong | unchecked
  function grade(input, answerSmiles, expectedFormula, stereo) {
    const s = (input || "").trim();
    if (!s) return { status: "invalid", msg: "Bạn chưa nhập gì." };

    if (!ready) {
      if (!answerSmiles) return { status: "unchecked", msg: "Bước này không chấm cấu trúc — hãy đối chiếu phần lập luận bên dưới." };
      const a = s.replace(/[@\/\\\s]/g, ""), b = answerSmiles.replace(/[@\/\\\s]/g, "");
      return a === b
        ? { status: "correct", msg: "Khớp chuỗi SMILES (chế độ ngoại tuyến — chưa kiểm tra được đồng phân viết khác cách)." }
        : { status: "wrong", msg: "Không khớp chuỗi. Đang ngoại tuyến nên chỉ so sánh thô — nếu bạn viết SMILES theo cách khác, hãy tự đối chiếu với đáp án." };
    }

    if (!valid(s)) return { status: "invalid", msg: "SMILES không hợp lệ — kiểm tra lại dấu ngoặc, số đóng vòng, hoá trị." };

    const uf = formulaOf(s);
    const fOK = expectedFormula && uf && normFormula(uf) === normFormula(expectedFormula);

    if (!answerSmiles) {
      return fOK
        ? { status: "unchecked", msg: "Đúng CTPT " + uf + ". Bước này chưa có cấu trúc chuẩn trong ngân hàng — đối chiếu phần lập luận bên dưới." }
        : { status: "invalid", msg: "CTPT bạn vẽ là " + (uf || "?") + ", đề cho " + expectedFormula + ". Sửa lại cho khớp CTPT trước đã." };
    }

    const ka = key(s, stereo), kb = key(answerSmiles, stereo);
    if (ka && kb && ka === kb) {
      return { status: "correct", msg: stereo ? "Chính xác, kể cả cấu hình lập thể." : "Chính xác — đúng bộ khung." };
    }
    if (fOK) return { status: "isomer", msg: "Đúng CTPT (" + uf + ") nhưng SAI cấu trúc. Bạn đang vẽ một đồng phân khác. Đọc gợi ý về vị trí phản ứng." };
    return { status: "wrong", msg: "CTPT bạn vẽ là " + (uf || "?") + ", trong khi đề yêu cầu " + (expectedFormula || "?") + "." };
  }

  load();
  return { whenReady, svg, grade, formulaOf, valid, normFormula, isReady: () => ready };
})();
