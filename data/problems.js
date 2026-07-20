/* Ngân hàng bài. Mỗi bước có thể:
   - có answer.smiles  → chấm tự động
   - answer.smiles = null → chỉ luyện lập luận (hiện hướng dẫn, không chấm cấu trúc)
   confidence: "high" | "med" | "check" (cần đối chiếu tài liệu gốc trước khi dạy) */
window.PROBLEMS = [

/* ============================= BÀI 150 ============================= */
{
  id: "p150",
  title: "Bài 150 — Tổng hợp khung furanonaphthoquinon",
  source: "Đề mẫu HSGQG (ảnh chụp)",
  difficulty: 5,
  tags: ["furan", "trao đổi halogen–kim loại", "Heck nội phân tử", "bảo vệ silyl", "quinon"],
  intro: "Xác định cấu trúc các chất A–I. Chú ý đọc ΔCTPT giữa hai bước liên tiếp — đó là chìa khoá.",
  start: { label: "1", name: "3,4-điiotfuran", smiles: "Ic1cocc1I", formula: "C4H2I2O" },
  steps: [
    { id:"A", reagents:["1. n-BuLi, Et₂O, −78 °C","2. OHC–CH₂CH₂–C(CH₃)=CH–CH₃ (4-metylhex-4-enal)"],
      formula:"C11H15IO2", type:"Trao đổi halogen–kim loại rồi cộng ái nhân vào anđehit",
      answer:{ smiles:"CC=C(C)CCC(O)c1cocc1I", confidence:"high" },
      hints:[
        "So CTPT chất đầu C₄H₂I₂O với A (C₁₁H₁₅IO₂): mất 1 iot, thêm C₇H₁₃O. Vậy chỉ MỘT trong hai iot phản ứng.",
        "n-BuLi ở −78 °C với ArI: trao đổi I/Li chứ không tách proton. Sản phẩm là furanyllithium mang 1 iot còn lại.",
        "Cacbanion cộng vào C=O của anđehit C₇H₁₂O → ancol bậc hai. Nhóm OH này chính là O thứ hai trong CTPT."
      ],
      explain:"n-BuLi trao đổi halogen–kim loại chọn lọc một vị trí C–I, tạo 4-iotfuran-3-yllithium. Cacbanion cộng vào nhóm C=O của 4-metylhex-4-enal cho ancol bậc hai. Iot còn lại được giữ để dùng cho bước Heck ở D." },

    { id:"B", reagents:["Ph₂(t-Bu)SiCl, imiđazol, DMAP"],
      formula:"C27H33IO2Si", type:"Bảo vệ nhóm OH thành ete silyl (TBDPS)",
      answer:{ smiles:"CC=C(C)CCC(O[Si](c1ccccc1)(c1ccccc1)C(C)(C)C)c1cocc1I", confidence:"high" },
      hints:[
        "CTPT xuất hiện Si và tăng đúng 16 C, 18 H → đó là mảnh SiPh₂(t-Bu) thay cho H của OH.",
        "Imiđazol/DMAP là xúc tác bazơ — không đụng tới nối đôi hay iot.",
        "Mục đích: che OH để bước sau dùng bazơ mạnh LDA mà không bị mất proton của OH."
      ],
      explain:"Bảo vệ ancol dưới dạng ete TBDPS. Bắt buộc phải làm trước khi dùng LDA ở bước C, nếu không LDA sẽ chỉ deproton hoá OH." },

    { id:"C", reagents:["1. LiN(i-Pr)₂ (LDA), THF","2. DMF"],
      formula:"C28H33IO3Si", type:"Deproton hoá dị vòng rồi formyl hoá",
      answer:{ smiles:"CC=C(C)CCC(O[Si](c1ccccc1)(c1ccccc1)C(C)(C)C)c1coc(C=O)c1I", confidence:"med" },
      hints:[
        "ΔCTPT = +C +O, H không đổi → cộng thêm nhóm CHO và mất 1 H. Đây là dấu hiệu kinh điển của formyl hoá bằng DMF.",
        "LDA là bazơ cồng kềnh, không ái nhân: nó lấy proton ở vị trí axit nhất của furan, tức C–H α với oxi vòng.",
        "Furan lúc này còn hai vị trí α; vị trí kề nguyên tử iot được ưu tiên do hiệu ứng cảm ứng hút electron."
      ],
      explain:"LDA lấy proton α của vòng furan, cacbanion tạo thành phản ứng với DMF cho anđehit sau khi thuỷ phân. Vị trí formyl hoá α kề iot là hướng thường gặp; nếu đề gốc chỉ rõ vị trí khác, hãy chỉnh lại." },

    { id:"D", reagents:["Pd(OAc)₂"],
      formula:"C28H32O3Si", type:"Đóng vòng Heck nội phân tử",
      answer:{ smiles:null, confidence:"check" },
      hints:[
        "ΔCTPT từ C sang D: mất đúng HI. Không có mảnh nào được thêm vào → phản ứng NỘI phân tử.",
        "Trong phân tử có sẵn Ar–I và một nối đôi ba lần thế nối với nhau qua mạch 3 nguyên tử → điều kiện lý tưởng cho Heck nội phân tử.",
        "Ar–Pd–I cộng vào nối đôi tạo vòng 6 cạnh, sinh ra nguyên tử cacbon bậc bốn mang nhóm CH₃ — chính là trung tâm bậc bốn thấy trong sản phẩm cuối. Sau đó tách β-hiđrua cho lại một nối đôi."
      ],
      explain:"Heck nội phân tử: cộng oxi hoá Ar–I vào Pd(0), chèn nối đôi (carbopalađat hoá) đóng vòng 6 cạnh tạo C bậc bốn mang metyl, rồi tách β-hiđrua và tái sinh Pd(0) nhờ bazơ. Vị trí chính xác của nối đôi sau tách β-H cần đối chiếu tài liệu gốc." },

    { id:"E", reagents:["ArCH=CH–SnMe₃ (Ar = 2,5-đimetoxiphenyl)","n-BuLi, THF"],
      formula:"C10H11LiO2", type:"Chuyển kim loại Sn → Li",
      answer:{ smiles:"[Li]/C=C/c1cc(OC)ccc1OC", confidence:"high" },
      hints:[
        "CTPT sản phẩm có Li và KHÔNG có Sn → n-BuLi đã đổi chỗ với SnMe₃.",
        "Đây không phải phản ứng của n-BuLi với C–H: vinylstanan chuyển kim loại nhanh hơn nhiều.",
        "Sản phẩm là một vinyllithium, giữ nguyên cấu hình E của nối đôi. Nó sẽ đóng vai ái nhân ở bước F."
      ],
      explain:"n-BuLi tấn công thiếc, giải phóng n-BuSnMe₃ và sinh vinyllithium giữ nguyên cấu hình. Đây là cách tạo vinyl cacbanion mà phản ứng Grignard hay trao đổi halogen khó làm sạch." },

    { id:"F", reagents:["D + E"],
      formula:"C38H44O5Si", type:"Cộng ái nhân của vinyllithium vào anđehit",
      answer:{ smiles:null, confidence:"check" },
      hints:[
        "CTPT F = CTPT của D cộng đúng C₁₀H₁₂O₂, tức là mảnh của E sau khi thay Li bằng liên kết C–C và thêm 1 H khi thuỷ phân.",
        "Trong D còn nhóm CHO (sinh ra ở bước C) chưa dùng đến — đó là điểm để E tấn công.",
        "Sản phẩm là ancol allylic–benzylic bậc hai, nối hai mảnh lớn lại với nhau."
      ],
      explain:"Vinyllithium E cộng vào nhóm CHO của D cho ancol bậc hai, ghép mảnh furan đã đóng vòng với vòng thơm đimetoxi. Đây là bước ráp khung chính của tổng hợp." },

    { id:"G", reagents:["1. Bu₄NF (TBAF), THF"],
      formula:"C22H22O5", type:"Gỡ bảo vệ silyl kèm phản ứng đóng vòng/thơm hoá nối tiếp",
      answer:{ smiles:null, confidence:"check" },
      hints:[
        "TBAF gỡ TBDPS: mất C₁₆H₁₉Si, thêm 1 H. Nhưng CTPT G còn ÍT hơn kết quả đó 4 H — nghĩa là có phản ứng thứ hai xảy ra ngay sau khi OH được giải phóng.",
        "Hai nhóm OH ở vị trí thích hợp trên một hệ đien–aren: điều kiện cho tách nước / điện vòng 6π rồi thơm hoá.",
        "Hãy so CTPT G với khung sản phẩm cuối để đoán vòng nào vừa được tạo ra.",
        "Bước này cần đối chiếu bài gốc — nền tảng cố ý không đưa cấu trúc để tránh dạy sai."
      ],
      explain:"Gỡ TBDPS giải phóng ancol; trong cùng điều kiện xảy ra quá trình đóng vòng/thơm hoá làm mất thêm 4 H so với sản phẩm gỡ bảo vệ đơn thuần. Chi tiết cơ chế cần tra bài báo gốc (xem synarchive.com/molecule)." },

    { id:"H", reagents:["AgO, HNO₃"],
      formula:"C20H16O5", type:"Oxi hoá đề metyl hoá đimetoxiaren → quinon",
      answer:{ smiles:null, confidence:"check" },
      hints:[
        "AgO/HNO₃ (hoặc CAN) là bộ thuốc thử chuyên biến 1,4-đimetoxiaren thành 1,4-quinon.",
        "ΔCTPT lý thuyết cho chuyển hoá đó: −2 CH₃ +O. So với CTPT H thực tế, còn một biến đổi nhỏ nữa ở phần ancol.",
        "Đây là bước dựng vòng quinon — bộ khung màu của sản phẩm cuối."
      ],
      explain:"Oxi hoá đề metyl hoá vòng đimetoxi thành p-quinon. Đây là bước kinh điển trong tổng hợp naphthoquinon tự nhiên." },

    { id:"I", reagents:["t° (đun nóng)"],
      formula:"C20H16O5", type:"Đồng phân hoá — CTPT không đổi",
      answer:{ smiles:null, confidence:"check" },
      hints:[
        "H và I có CÙNG CTPT → đây là phản ứng đồng phân hoá: chuyển vị, điện vòng, hoặc Diels–Alder nội phân tử.",
        "Trong phân tử có sẵn quinon (đienophin tốt) và một hệ đien → Diels–Alder nội phân tử là ứng viên số một.",
        "Nếu là DA nội phân tử thì I có thêm một vòng so với H, độ bất bão hoà tăng 1 do vòng bù cho nối đôi mất đi."
      ],
      explain:"Đun nóng gây phản ứng nội phân tử giữ nguyên CTPT (rất có thể là Diels–Alder nội phân tử với quinon làm đienophin), khép nốt khung đa vòng." },

    { id:"Sản phẩm", reagents:["MnO₂"],
      formula:"—", type:"Oxi hoá/thơm hoá hoàn tất khung furanonaphthoquinon",
      answer:{ smiles:null, confidence:"check" },
      hints:[
        "MnO₂ oxi hoá ancol allylic/benzylic và thơm hoá vòng xiclohexađien.",
        "Sản phẩm cuối (vẽ trong đề) có khung furan gắn với hệ hai vòng quinon, một trung tâm cacbon bậc bốn mang CH₃ — đúng như trung tâm sinh ra từ bước Heck ở D."
      ],
      explain:"MnO₂ hoàn tất quá trình oxi hoá/thơm hoá cho khung furanonaphthoquinon như hình vẽ. Trung tâm bậc bốn mang metyl có nguồn gốc từ bước Heck." }
  ]
},

/* ============================= ROBINSON ============================= */
{
  id: "p2",
  title: "Đóng vòng Robinson — xeton Wieland–Miescher",
  source: "Kinh điển (Wieland–Miescher, 1950)",
  difficulty: 3,
  tags: ["Michael", "anđol hoá", "đóng vòng Robinson", "enolat"],
  intro: "Đây là khối xây dựng kinh điển cho tổng hợp steroit và tecpenoit. Bám vào ΔCTPT.",
  start: { label:"1", name:"2-metylxiclohexan-1,3-đion", smiles:"CC1C(=O)CCCC1=O", formula:"C7H10O2" },
  steps: [
    { id:"A", reagents:["metyl vinyl xeton (MVK), Et₃N"],
      formula:"C11H16O3", type:"Cộng Michael",
      answer:{ smiles:"CC1(CCC(C)=O)C(=O)CCCC1=O", confidence:"high" },
      hints:[
        "ΔCTPT = +C₄H₆O, đúng bằng công thức của MVK → cộng nguyên vẹn, không mất gì.",
        "Proton ở C2 (giữa hai nhóm C=O) rất axit, pKa ≈ 5–6 → Et₃N đủ mạnh để tạo enolat.",
        "Enolat cộng 1,4 (Michael) vào MVK, tạo cacbon bậc bốn mang CH₃."
      ],
      explain:"Et₃N tạo enolat ổn định hoá bởi hai nhóm cacbonyl; enolat cộng liên hợp vào MVK. Kết quả là hợp chất 1,5-đicacbonyl — tiền chất bắt buộc cho bước anđol hoá nội phân tử." },
    { id:"B", reagents:["NaOH loãng (hoặc L-prolin), Δ"],
      formula:"C11H14O2", type:"Anđol hoá nội phân tử rồi tách nước",
      answer:{ smiles:"CC12CCC(=O)C=C1CCCC2=O", confidence:"high" },
      hints:[
        "ΔCTPT = −H₂O → anđol hoá rồi tách nước (ngưng tụ anđol).",
        "Hợp chất 1,5-đicacbonyl đóng vòng cho vòng 6 cạnh; enol tấn công nhóm C=O ở đầu kia.",
        "Sản phẩm là enon liên hợp trong hệ hai vòng cạnh nhau (khung octahiđronaphtalenon)."
      ],
      explain:"Anđol hoá nội phân tử tạo vòng 6 cạnh, tách nước cho enon liên hợp bền. Dùng L-prolin thay NaOH thì thu được sản phẩm quang hoạt (xúc tác hữu cơ kiểu Hajos–Parrish–Eder–Sauer–Wiechert)." }
  ]
},

/* ============================= NHÓM BẢO VỆ ============================= */
{
  id: "p3",
  title: "Chiến lược nhóm bảo vệ — tổng hợp p-bromanilin",
  source: "Kinh điển",
  difficulty: 2,
  tags: ["thế electrophin", "nhóm bảo vệ", "định hướng o/p"],
  intro: "Vì sao không brom hoá thẳng anilin? Hãy theo dõi vai trò của nhóm axetyl.",
  start: { label:"1", name:"benzen", smiles:"c1ccccc1", formula:"C6H6" },
  steps: [
    { id:"A", reagents:["HNO₃ đặc / H₂SO₄ đặc"], formula:"C6H5NO2", type:"Nitro hoá (thế electrophin)",
      answer:{ smiles:"O=[N+]([O-])c1ccccc1", confidence:"high" },
      hints:["Tác nhân electrophin thực sự là NO₂⁺.","+NO₂ −H."],
      explain:"H₂SO₄ proton hoá HNO₃ tạo ion nitroni NO₂⁺, tấn công vòng thơm." },
    { id:"B", reagents:["Fe / HCl, sau đó NaOH"], formula:"C6H7N", type:"Khử nhóm nitro",
      answer:{ smiles:"Nc1ccccc1", confidence:"high" },
      hints:["ΔCTPT: −2 O +2 H → khử NO₂ thành NH₂.","Có thể thay bằng H₂/Ni hoặc Sn/HCl."],
      explain:"Khử nitro thành amin. NaOH dùng để giải phóng anilin khỏi muối anilini." },
    { id:"C", reagents:["(CH₃CO)₂O, pyriđin"], formula:"C8H9NO", type:"Bảo vệ NH₂ thành amit",
      answer:{ smiles:"CC(=O)Nc1ccccc1", confidence:"high" },
      hints:[
        "ΔCTPT = +C₂H₂O → axetyl hoá.",
        "Lý do: NH₂ hoạt hoá vòng quá mạnh, brom hoá trực tiếp anilin cho ngay dẫn xuất 2,4,6-tribrom.",
        "Nhóm NHCOCH₃ vẫn định hướng o,p nhưng hoạt hoá yếu hơn nhiều → dừng ở một lần thế."
      ],
      explain:"Axetyl hoá làm giảm mật độ electron trên N (cặp electron liên hợp vào C=O), do đó giảm hoạt hoá vòng và kiểm soát được số lần thế." },
    { id:"D", reagents:["Br₂ / CH₃COOH"], formula:"C8H8BrNO", type:"Brom hoá vị trí para",
      answer:{ smiles:"CC(=O)Nc1ccc(Br)cc1", confidence:"high" },
      hints:["ΔCTPT: +Br −H → thế một nguyên tử H bằng Br, không đụng tới nhóm amit.",
        "NHCOCH₃ định hướng o,p; vị trí para ít bị cản trở lập thể nên chiếm ưu thế."],
      explain:"Thế electrophin một lần, chọn lọc para do hiệu ứng lập thể của nhóm axetamiđo." },
    { id:"E", reagents:["H₃O⁺, Δ (hoặc NaOH/H₂O)"], formula:"C6H6BrN", type:"Gỡ bảo vệ (thuỷ phân amit)",
      answer:{ smiles:"Nc1ccc(Br)cc1", confidence:"high" },
      hints:["ΔCTPT: −C₂H₂O → mất đúng mảnh axetyl, trả lại NH₂ tự do.",
        "Đây là bước cuối: gỡ bỏ nhóm bảo vệ đã dùng để kiểm soát số lần thế ở bước D."],
      explain:"Thuỷ phân amit hoàn nguyên nhóm amin, thu p-bromanilin — sản phẩm không thể lấy được nếu brom hoá trực tiếp anilin." }
  ]
},

/* ============================= WITTIG / DA ============================= */
{
  id: "p4",
  title: "Wittig – khử chọn lọc – Diels–Alder",
  source: "Tổng hợp bài tập",
  difficulty: 3,
  tags: ["Wittig", "DIBAL-H", "MnO₂", "Diels–Alder"],
  intro: "Chuỗi thao tác chuẩn để dựng một đien liên hợp rồi bắt nó bằng đienophin.",
  start: { label:"1", name:"benzanđehit", smiles:"O=Cc1ccccc1", formula:"C7H6O" },
  steps: [
    { id:"A", reagents:["Ph₃P=CH–CO₂Et (ylua bền)"], formula:"C11H12O2", type:"Phản ứng Wittig",
      answer:{ smiles:"CCOC(=O)/C=C/c1ccccc1", confidence:"high" },
      hints:["Ylua bền (có nhóm hút electron) cho anken cấu hình E.","C=O biến thành C=CH–CO₂Et."],
      explain:"Wittig với ylua ổn định cho etyl (E)-xinamat." },
    { id:"B", reagents:["DIBAL-H (dư), −78 °C rồi H₃O⁺"], formula:"C9H10O", type:"Khử este → ancol allylic",
      answer:{ smiles:"OC/C=C/c1ccccc1", confidence:"high" },
      hints:["ΔCTPT: mất C₂H₄O (nhóm etoxi) và thêm H₂ → este thành ancol bậc một.","Nối đôi không bị khử."],
      explain:"DIBAL-H dư khử este xuống ancol; chỉ 1 đương lượng ở −78 °C thì dừng ở anđehit." },
    { id:"C", reagents:["MnO₂ hoạt hoá, CH₂Cl₂"], formula:"C9H8O", type:"Oxi hoá chọn lọc ancol allylic",
      answer:{ smiles:"O=C/C=C/c1ccccc1", confidence:"high" },
      hints:["ΔCTPT: −2H.","MnO₂ chỉ đụng ancol allylic/benzylic, không đụng ancol no."],
      explain:"Thu được xinamanđehit, sẵn sàng cho một phản ứng Wittig thứ hai." },
    { id:"D", reagents:["Ph₃P=CH₂ (ylua không bền)"], formula:"C10H10", type:"Wittig tạo đien liên hợp",
      answer:{ smiles:"C=C/C=C/c1ccccc1", confidence:"high" },
      hints:["ΔCTPT: C=O của anđehit biến thành C=CH₂ → mất O, thêm C và 2H.",
        "Metylen hoá nhóm CHO → nối đôi đầu mạch, tạo hệ đien liên hợp với vòng thơm."],
      explain:"Thu (E)-1-phenylbuta-1,3-đien — đien cho bước Diels–Alder." },
    { id:"E", reagents:["anhiđrit maleic, Δ"], formula:"C14H12O3", type:"Diels–Alder [4+2]",
      answer:{ smiles:"O=C1OC(=O)C2CC=CC(c3ccccc3)C12", confidence:"high" },
      hints:[
        "ΔCTPT = + C₄H₂O₃ nguyên vẹn → cộng đóng vòng, không mất gì.",
        "Đien phải ở cấu dạng s-cis; sản phẩm là xiclohexen.",
        "Quy tắc endo: hai nhóm C=O của anhiđrit hướng về phía nối đôi mới hình thành, cho sản phẩm cis-fused."
      ],
      explain:"Diels–Alder giữa (E)-1-phenylbuta-1,3-đien và anhiđrit maleic, ưu tiên sản phẩm endo, lập thể cis giữa hai H ở cầu nối." }
  ]
}

];
