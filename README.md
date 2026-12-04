# HSK 3.0 – Học tiếng Trung từ 0 đến cấp 9

Web tĩnh (HTML/CSS/JS thuần, không cần build) học tiếng Trung theo chuẩn HSK 3.0 cho người Việt.
Giao diện tiếng Việt, dùng tốt trên điện thoại và máy tính, tiến độ lưu trong `localStorage` (`hsk30_v1`).

## Trạng thái

**Bộ máy: XONG, chạy được.** Nội dung: **bộ mẫu**, đang mở rộng.

| Hạng mục | Trạng thái |
|---|---|
| Lộ trình khóa/mở bài, Xem trước, kiểm tra chặng (≥80%), thi chuyển cấp | ✅ |
| Nhập môn: thanh điệu, thanh mẫu, vận mẫu, cặp âm, biến điệu, nét, bộ thủ, số đếm, giao tiếp | ✅ đầy đủ |
| Thẻ từ (pinyin, Hán Việt, gần nghĩa, ví dụ, phát âm zh-CN, ẩn pinyin, đánh dấu từ khó) | ✅ |
| SRS kiểu SM-2: flashcard + 4 chế độ ôn | ✅ |
| Luyện: thanh điệu, cặp âm, nghe (nghe chậm, transcript), đọc, ghép câu, viết, dịch | ✅ |
| Sổ lỗi sai tự gom theo loại, làm lại | ✅ |
| Test xếp lớp 21 câu, thi thử bấm giờ từng phần + tự chấm + biểu đồ lịch sử | ✅ |
| Thống kê kỹ năng, chuỗi ngày, xuất/nhập/xóa dữ liệu, tra từ | ✅ |
| Nội dung Nhập môn (8 bài) + Cấp 1 (28 bài, 483 từ → lũy kế 501 từ ≈ chỉ tiêu 500) | ✅ đủ số lượng, chưa đối chiếu danh sách chính thức |
| Nội dung Cấp 2 (43 bài, 768 từ → lũy kế 1.269 ≈ chỉ tiêu 1.272) + luyện tập + đề `hsk2-full-01` | ✅ đủ số lượng, chưa đối chiếu danh sách chính thức |
| Nội dung Cấp 3 (53 bài, 972 từ → lũy kế 2.241 ≈ chỉ tiêu 2.245) + luyện tập + đề `hsk3-full-01` | ✅ đủ số lượng, chưa đối chiếu danh sách chính thức |
| Nội dung Cấp 4 (58 bài, 1.001 từ → lũy kế 3.242 ≈ chỉ tiêu 3.245) + luyện tập + đề `hsk4-full-01` | ✅ đủ số lượng, chưa đối chiếu danh sách chính thức |
| Nội dung Cấp 5 (56 bài, 1.104 từ → lũy kế 4.346 ≈ chỉ tiêu 4.316) + luyện tập (`practice-5.js`) + đề `hsk5-full-01` (`exams-5.js`) | ✅ đủ số lượng, chưa đối chiếu danh sách chính thức |
| Từ chính thức bổ sung theo **Đề cương thi HSK 2025** (47 bài: 1-29, 2-44, 3-54→3-58, 4-59→4-72, 5-57→5-92; 1.205 từ) → phủ ~100% danh sách cấp 1–5; thẻ từ có nhãn "HSK 2025 · cấp N" | ✅ |
| Nội dung Cấp 6 theo **Đề cương thi HSK 2025** (60 bài mới 6-2→6-61, 1.174 từ → phủ 1.779/1.782 từ cấp 6) + luyện tập (`practice-6.js`) + đề `hsk6-full-01` (`exams-6.js`) | ✅ |
| Nội dung Cấp 7–9: 1 bài mẫu | ⏳ đang mở rộng |

### Lưu ý độ chính xác
- Chỉ tiêu HSK 3.0 (mảng `STD` trong `data/core.js`) soạn theo hiểu biết về GF 0025—2021 – **cần đối chiếu** văn bản gốc / chinesetest.cn.
- Định dạng đề thi HSK 3.0 cấp 1–6 mới nhất **chưa kiểm chứng**; đề thi đang mô phỏng cấu trúc HSK hiện hành. Ngưỡng xếp loại 7/8/9 (60/72/84%) chỉ là mô phỏng.

## Cấu trúc

```
index.html            khung trang, nạp CSS + data + app
css/style.css         giao diện (responsive, dark mode)
data/core.js          LEVELS, STD, TONES, INITIALS, FINALS, PAIRS, SANDHI_Q, STROKES, RADICALS, NUMBERS, GREET
data/lessons-0-1.js   Nhập môn + Cấp 1 (1-1 → 1-4)
data/lessons-1b.js    Cấp 1 (1-5 → 1-12)
data/lessons-1c.js    Cấp 1 (1-13 → 1-20)
data/lessons-1d.js    Cấp 1 (1-21 → 1-28)
data/lessons-2-7.js   bài mẫu 2-1, 3-1 … 7-1
data/lessons-2a…2g.js Cấp 2 (2-2 → 2-43)
data/lessons-3a…3j.js Cấp 3 (3-2 → 3-53)
data/lessons-4a…4j.js Cấp 4 (4-2 → 4-58)
data/lessons-5a…5e.js Cấp 5 (5-2 → 5-56)
data/lessons-s*.js    Từ chính thức bổ sung (Đề cương thi HSK 2025)
data/official-2025.js danh sách từ Đề cương thi HSK 2025 (krmanik/HSK-3.0, CC BY-SA 4.0) – nhãn cấp chính thức
data/practice-5.js    luyện tập Cấp 5 (nối vào LISTEN/READ/ORDER_X/WRITE/TRANS)
data/exams-5.js       đề HSK 5
data/practice.js      LISTEN, READ, ORDER_X, WRITE, TRANS, TRANS_RUB, PLACE
data/exams.js         HSK_EXAMS
js/app.js             bộ máy: router hash, SRS, câu hỏi, thi thử, thống kê
tools/validate.js     kiểm tra dữ liệu (lỗi chặn + cảnh báo: ví dụ thiếu từ, thiếu Hán Việt, số âm tiết, chữ Hán lũy kế)
tools/bump.js         gắn ?v=hash cho file tĩnh
tools/compare-official.js  đối chiếu từ vựng với danh sách chính thức (báo cáo: docs/doi-chieu-tu-vung.md)
```

## Chạy & triển khai

```powershell
node tools/validate.js          # kiểm tra dữ liệu + cảnh báo biên tập
node tools/bump.js              # gắn hash phiên bản cho js/css/data
npx http-server . -p 5180 -c-1  # chạy thử tại http://localhost:5180
npx vercel deploy --prod        # triển khai Vercel
```
Khi sửa CSS/JS/data, chạy `node tools/bump.js`: gắn `?v=<hash nội dung>` cho từng file trong `index.html` (Vercel cache js/css/data dạng immutable 1 năm, nên **bắt buộc** chạy trước khi deploy).

## Định dạng dữ liệu (giữ nguyên)

**Bài học** `HSK_LESSONS.push({id:'4-2', lv:4, title, goal, intro?:[...], explain?:html, words, chars, grammar, dialog, ex})`
- `words`: `[chữ, pinyin, nghĩa, Hán Việt, câu VD, pinyin VD, nghĩa VD, gần nghĩa?]`
- `chars`: `[chữ, pinyin, Hán Việt, nghĩa, mẹo nhớ]`
- `grammar`: `{t, d:html, ex:[[zh,py,vi]], warn?}` · `dialog`: `[[người nói, zh, py, vi]]`
- `intro` hợp lệ: `tones, initials, finals, pairs, sandhi, strokes, radicals, numbers, greet`
- `id` sắp theo thứ tự số trong cùng cấp; lộ trình tự chèn kiểm tra chặng sau mỗi 2 bài và thi chuyển cấp cuối cấp.

**Câu hỏi** (dùng chung bài tập / test / đề thi)
- `t:'mc'` + `o`, `a` (chỉ số đúng) · `t:'order'` + `w`, `a`, `alts?` · `t:'fill'` + `a` (chuỗi/mảng) · `t:'self'` + `a` (bài mẫu), `rub?`
- Tùy chọn: `q` (html), `audio` (TTS; nhãn `男：/女：` bị bỏ khi đọc), `py`, `tvi`, `vi`, `e` (giải thích), `ref` (id bài), `pts`, `keep:true` (không xáo), `sk` (`vocab|listening|reading|grammar|writing|tones|translation`), `cat` (loại lỗi).
- `PLACE`: 3 câu/cấp, đáp án `a:0`, phương án cuối luôn `'Không biết'`.

**Đề thi** `HSK_EXAMS.push({id, lv, title, total, pass, passText, note?, grades?:[{name,min}], sections:[{name, sk, time(giây), points, note?, items:[...]}]})` – tổng `points` phải bằng `total`.

**Thêm nội dung không cần sửa mã:** tạo file mới trong `data/` gọi `HSK_LESSONS.push(...)` / `HSK_EXAMS.push(...)`, thêm `<script src>` vào `index.html` **giữa** `core.js` và `app.js`, chạy `node tools/validate.js`.

## Ghi chú bộ máy (12/2026)
- SRS: từ chỉ vào lịch ôn khi **hoàn thành** bài (lượt ôn đầu: ngày hôm sau); mỗi câu trả lời chỉ chấm SRS một lần; Xem trước / thi thử / test xếp lớp không động vào SRS; "đã thuộc" = khoảng ôn ≥21 ngày; flashcard tối đa 50 thẻ/lượt, phím Space + 1–4, "Quên" quay lại cuối lượt.
- Xếp lớp: trạng thái xong tính theo `S.place` (không ghi cứng vào `S.done`); test thích ứng theo từng cấp (3 câu cố định + 4 câu từ vựng ngẫu nhiên theo đề cương 2025, đạt ≥5/7 thì lên cấp); tùy chọn thêm từ thuộc đề cương (cấp ≤ cấp xếp lớp) vào lịch ôn, ≤25 từ/ngày (30–180 ngày).
- Phương án nhiễu tự loại từ trùng/chứa nghĩa, từ gần nghĩa (`near`), từ đồng âm (bỏ dấu).
- Thi thử: đồng hồ theo mốc kết thúc; bài làm lưu nháp (`hsk30_exam_draft`) – tải lại / rời trang vẫn làm tiếp được; rời trang khi đang thi phải xác nhận (dùng `replaceState`, không thêm mục lịch sử).
- Đề thi theo cấu trúc HSK 3.0 (2025): `data/exam-format-2025.js` mô tả số câu / thời gian / từng phần cấp 1–6 (cấp 1–3 theo nguồn; cấp 4–6 cách chia Nghe/Đọc là ước tính); `x25Build()` sinh đề mới mỗi lần từ từ vựng đề cương (cấp ≤ N) + ngân hàng LISTEN/READ/WRITE/ORDER_X/bài tập. Câu có tranh được thay bằng dạng tương đương; thang điểm 2025 chưa công bố nên mỗi phần quy về 100 điểm, đạt tham khảo 60%. Chưa có Khẩu ngữ. Các đề `hsk*-full-*` cũ giữ lại, ghi rõ là cấu trúc HSK 2.0.
- Chế độ ôn thi HSK 2025 (`S.exam25`): bài tập, kiểm tra chặng/thi chuyển cấp, ôn từ chỉ dùng từ có cấp đề cương ≤ cấp đang học; từ khác gắn nhãn "Mở rộng". Bộ từ theo cấp chính thức: `#deck/1..7`.
- Hiệu năng: kiểm tra chặng/thi chuyển cấp chọn mẫu câu trước rồi mới sinh; `distract()` bốc ngẫu nhiên trong chỉ mục theo cấp (`WBYLV`) thay vì quét toàn bộ từ điển.
- Gợi ý tối đa 40 từ mới/ngày (`S.newd`): quá mức thì bài học nhắc chuyển sang ôn từ.
- Bảo mật: CSP trong `vercel.json`; dữ liệu nhập vào được làm sạch.

## Bước tiếp theo
1. ✅ Đã đối chiếu từ vựng (docs/doi-chieu-tu-vung.md) và bù đủ từ Đề cương thi HSK 2025 cấp 1–5. Các bài theo chủ đề cũ vẫn chứa nhiều từ thuộc cấp cao hơn / ngoài đề cương (có nhãn trên thẻ từ). Còn cần: đối chiếu `STD` (chữ Hán, ngữ pháp) và định dạng đề thi 2025. Cấp 6 đã soạn theo đúng danh sách đề cương 2025 cấp 6 (phủ ~100%).
2. Cấp 1 đủ ~500 từ lũy kế (28 bài) – từ được chọn theo hiểu biết, nên đối chiếu danh sách chính thức để thay từ lệch. Cấp 2 (43 bài, lũy kế 1.269), Cấp 3 (53 bài, lũy kế 2.241), Cấp 4 (58 bài, lũy kế 3.242) đã xong. Cấp 5 (56 bài, lũy kế 4.346) đã xong. Cấp 6 (61 bài, lũy kế 6.717) đã xong. Tiếp theo: Cấp 7–9 (đề cương 2025: 5.575 từ, web đã có ~713) – soạn theo danh sách chính thức như Cấp 6. Làm theo đợt ~12 bài, mỗi đợt validate → deploy → commit. `node tools/validate.js` in số từ lũy kế theo cấp và báo từ trùng.
3. ✅ Luyện tập Cấp 1 đã đủ: 13 bài nghe, 4 bài đọc, 13 câu ghép câu, 12 câu điền chữ + 3 bài viết đoạn; đề `hsk1-full-01` (Nghe 20 + Đọc 20). Có thể thêm đề HSK 1 đầy đủ số 02.
4. Thêm bài nghe/đọc/viết/dịch cho mỗi cấp; thêm đề thi thử đầy đủ.
5. (Tùy chọn) Âm thanh thu sẵn thay cho TTS; PWA để học offline.

## Nguồn dữ liệu & giấy phép
- `data/official-2025.js` (danh sách từ Đề cương thi HSK 2025) lấy từ bản số hóa [krmanik/HSK-3.0](https://github.com/krmanik/HSK-3.0), giấy phép **CC BY-SA 4.0**. Khi dùng lại file này phải ghi nguồn và giữ cùng giấy phép.
- Mã nguồn và nội dung bài học còn lại: chưa chọn giấy phép (mặc định giữ mọi quyền).
