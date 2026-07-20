# Luyện sơ đồ tổng hợp hữu cơ — HSGQG Hóa học

Nền tảng luyện dạng bài "cho sơ đồ nhiều bước + thuốc thử + CTPT, xác định cấu trúc A → I".

## Chạy

Mở `index.html` bằng trình duyệt, hoặc chạy server tĩnh (khuyến nghị, để nạp được bộ chấm):

```
cd C:\Users\HP\hsg-hoa
python -m http.server 8777
```

rồi vào http://localhost:8777

## Cách hoạt động

**Bộ chấm cấu trúc** dùng RDKit (WebAssembly, nạp từ CDN). Học sinh nhập SMILES, hệ thống:

| Kết quả | Điều kiện |
|---|---|
| Đúng | Trùng InChIKey với đáp án (mặc định bỏ qua lập thể; bật "Chấm chặt lập thể" để so cả cấu hình) |
| Gần đúng | Đúng CTPT nhưng sai cấu trúc → học sinh đang vẽ một đồng phân khác |
| Chưa đúng | Sai cả CTPT — báo rõ CTPT vẽ ra so với CTPT đề cho |
| Chưa hợp lệ | SMILES sai cú pháp / sai hoá trị |

Nhờ vậy học sinh viết SMILES kiểu nào cũng được, miễn đúng chất. Không có mạng thì app vẫn chạy, chỉ chuyển sang so khớp chuỗi thô (báo bằng nhãn đỏ ở góc trên).

**Gợi ý phân tầng** — mỗi bước có 2–4 gợi ý, mở dần. Gợi ý số 1 luôn là *đọc ΔCTPT giữa hai bước*, vì đó là kỹ năng cốt lõi của dạng bài này.

**Lặp ngắt quãng** — mỗi bước là một thẻ Leitner 5 hộp (1/2/4/8/16 ngày). Sai hoặc xem đáp án thì về hộp 1. Tab **Tiến độ** liệt kê các bước tới hạn ôn.

**Tra cứu phản ứng** — 38 mục thuốc thử → biến đổi, mỗi mục ghi rõ **ΔCTPT đặc trưng** (VD: Heck nội phân tử = −HI; TBAF = −SiR₃ +H; AgO/HNO₃ = −2CH₃ +O). Đây là bảng tra để suy ngược từ CTPT ra loại phản ứng.

## Thêm bài mới

Tab **Soạn bài**: nhập từng bước, hệ thống tự kiểm tra SMILES có hợp lệ và có khớp CTPT bạn ghi không, rồi xuất JSON. Lưu được vào thư viện (localStorage) hoặc dán JSON vào `data/problems.js` để thành bài cố định.

Nguồn bài gợi ý: https://synarchive.com/molecule — chép sơ đồ tổng hợp toàn phần, cắt thành 5–10 bước, điền CTPT từng chất trung gian.

## Ngân hàng hiện có

| Bài | Nội dung | Độ khó |
|---|---|---|
| Bài 150 | Furan → Heck nội phân tử → quinon (đúng đề trong ảnh) | ★★★★★ |
| Robinson | 2-metylxiclohexan-1,3-đion → xeton Wieland–Miescher | ★★★ |
| Nhóm bảo vệ | Benzen → p-bromanilin qua axetanilit | ★★ |
| Wittig/DA | Benzanđehit → đien → cộng Diels–Alder | ★★★ |

Toàn bộ 16 cấu trúc có đáp án đã được kiểm tra tự động: SMILES hợp lệ và khớp CTPT đề cho.

## Lưu ý chuyên môn — bài 150

Bài 150 là một tổng hợp toàn phần thật. Các chất **A, B, E** suy được chắc chắn từ ΔCTPT. **C** ghi theo hướng formyl hoá thường gặp (α kề iot) — cần đối chiếu đề gốc nếu muốn chốt vị trí.

Các chất **D, F, G, H, I** hiện **chỉ luyện lập luận, không chấm cấu trúc**:

- D (Heck nội phân tử, −HI) và F (cộng vinyllithium vào CHO) chắc chắn về mặt loại phản ứng, nhưng vị trí nối đôi sau tách β-hiđrua cần tài liệu gốc.
- G có ΔCTPT lệch 4 H so với việc gỡ TBDPS đơn thuần → chắc chắn có phản ứng đóng vòng/thơm hoá nối tiếp mà CTPT không đủ để chốt.
- H, I tương tự.

Các bước này hiển thị nhãn cảnh báo màu vàng. **Cố ý không điền đáp án phỏng đoán** — dạy sai cấu trúc còn hại hơn không dạy. Khi tra được bài báo gốc, mở tab Soạn bài điền SMILES vào là hệ thống tự chấm được ngay.
