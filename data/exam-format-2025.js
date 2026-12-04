/* CẤU TRÚC ĐỀ THI HSK 3.0 (Đề cương 11/2025, thi từ 13/12/2026) – phần thi viết cấp 1–6.
   Nguồn tổng hợp (không phải văn bản gốc CTI/CLEC): studycli.org/hsk/the-new-hsk,
   learn-chinese.online (cấu trúc từng phần cấp 1–3), saymei.app/guides/hsk-exam-guide (phần Viết cấp 4–6, Nghe/Đọc cấp 4).
   - Cấp 1–3: số câu từng phần theo nguồn; cấp 4: tổng Nghe 32 / Đọc 32 / Viết 6;
     cấp 5–6: chỉ biết tổng số câu & thời gian, phần Viết – cách chia Nghe/Đọc là ƯỚC TÍNH (est:true).
   - Câu hỏi có tranh trong đề thật được thay bằng dạng tương đương không dùng tranh (ghi ở "sub").
   - Thang điểm & điểm đạt HSK 3.0 cấp 1–6 chưa được công bố: ứng dụng quy mỗi phần về 100 điểm, ngưỡng 60% chỉ để tham khảo.
   - Khẩu ngữ (cấp 3–6) thi riêng – chưa có trong ứng dụng.
   kind: lword (nghe từ → nghĩa) · lsent (nghe câu → nghĩa) · ldlg (nghe hội thoại + câu hỏi) · ltext (nghe đoạn văn + câu hỏi)
         rmatch (đọc câu → nghĩa) · rfill (chọn từ điền chỗ trống) · rq (câu hỏi ngữ pháp/hiểu câu) · rtext (đọc đoạn văn)
         wcomp (chọn chữ còn thiếu trong từ) · wchar (viết từ theo pinyin) · word (sắp xếp câu) · wsent (đặt câu với từ cho sẵn)
         wstory (viết đoạn theo từ gợi ý, ≥min chữ) · wessay (bài luận theo đề, ≥min chữ) */
const HSK25_FORMAT={
1:{q:40,min:40,speak:null,sections:[
  {name:'Nghe',sk:'listening',time:900,parts:[{n:5,kind:'lword',d:'Nghe từ, chọn nghĩa',sub:'đề thật: chọn tranh'},{n:5,kind:'lsent',d:'Nghe câu, chọn nghĩa đúng'},{n:5,kind:'ldlg',d:'Nghe hội thoại ngắn',sub:'đề thật: nối hội thoại với tranh'},{n:5,kind:'ldlg',d:'Nghe câu + câu hỏi, chọn đáp án'}]},
  {name:'Đọc',sk:'reading',time:1200,parts:[{n:5,kind:'rmatch',d:'Đọc câu, chọn nghĩa',sub:'đề thật: nối câu với tranh'},{n:5,kind:'rmatch',d:'Ghép câu tương ứng'},{n:5,kind:'rfill',d:'Chọn từ điền chỗ trống'},{n:5,kind:'rq',d:'Đọc câu + câu hỏi, chọn đáp án'}]}]},
2:{q:60,min:60,speak:null,sections:[
  {name:'Nghe',sk:'listening',time:1020,parts:[{n:5,kind:'lsent',d:'Nghe câu, chọn nghĩa',sub:'đề thật: chọn tranh'},{n:10,kind:'ldlg',d:'Nghe hội thoại ngắn',sub:'đề thật: nối hội thoại với tranh'},{n:10,kind:'ldlg',d:'Nghe hội thoại + câu hỏi'}]},
  {name:'Đọc',sk:'reading',time:1500,parts:[{n:5,kind:'rmatch',d:'Đọc câu, chọn nghĩa',sub:'đề thật: nối câu với tranh'},{n:5,kind:'rfill',d:'Chọn từ điền chỗ trống'},{n:10,kind:'rmatch',d:'Ghép câu tương ứng'},{n:5,kind:'rq',d:'Đọc câu + câu hỏi'}]},
  {name:'Viết',sk:'writing',time:600,parts:[{n:5,kind:'wcomp',d:'Chọn chữ còn thiếu trong từ',sub:'đề thật: chọn bộ kiện ghép thành chữ'},{n:5,kind:'wchar',d:'Viết chữ Hán theo pinyin'}]}]},
3:{q:70,min:83,speak:'15 câu · ~15 phút',sections:[
  {name:'Nghe',sk:'listening',time:1380,parts:[{n:10,kind:'lsent',d:'Nghe hội thoại rất ngắn',sub:'đề thật: chọn tranh'},{n:10,kind:'ldlg',d:'Nghe hội thoại + câu hỏi'},{n:10,kind:'ltext',d:'Nghe đoạn văn ngắn + câu hỏi'}]},
  {name:'Đọc',sk:'reading',time:1800,parts:[{n:10,kind:'rmatch',d:'Ghép câu tương ứng'},{n:10,kind:'rfill',d:'Chọn từ điền chỗ trống'},{n:10,kind:'rtext',d:'Đọc đoạn văn + câu hỏi'}]},
  {name:'Viết',sk:'writing',time:1200,parts:[{n:5,kind:'wchar',d:'Viết chữ Hán còn thiếu theo pinyin'},{n:5,kind:'wsent',d:'Đặt câu với từ cho sẵn',sub:'đề thật: tranh + từ khóa'}]}]},
4:{q:70,min:85,speak:'5 câu · ~20 phút',sections:[
  {name:'Nghe',sk:'listening',time:1200,parts:[{n:12,kind:'ldlg',d:'Nghe hội thoại + câu hỏi'},{n:10,kind:'ldlg',d:'Nghe hội thoại dài hơn'},{n:10,kind:'ltext',d:'Nghe đoạn văn + câu hỏi'}],est:true},
  {name:'Đọc',sk:'reading',time:1800,parts:[{n:12,kind:'rfill',d:'Chọn từ điền chỗ trống'},{n:10,kind:'rq',d:'Hiểu câu, chọn đáp án'},{n:10,kind:'rtext',d:'Đọc đoạn văn + câu hỏi'}],est:true},
  {name:'Viết',sk:'writing',time:1500,parts:[{n:5,kind:'wsent',d:'Đặt câu với từ cho sẵn',sub:'đề thật: tranh + từ'},{n:1,kind:'wessay',min:80,d:'Viết đoạn văn ngắn (≥80 chữ)'}]}]},
5:{q:72,min:110,speak:'5 câu · ~23 phút',sections:[
  {name:'Nghe',sk:'listening',time:1500,parts:[{n:15,kind:'ldlg',d:'Nghe hội thoại + câu hỏi'},{n:20,kind:'ltext',d:'Nghe đoạn văn + câu hỏi'}],est:true},
  {name:'Đọc',sk:'reading',time:2400,parts:[{n:12,kind:'rfill',d:'Chọn từ điền chỗ trống'},{n:8,kind:'rq',d:'Hiểu câu, chọn đáp án'},{n:15,kind:'rtext',d:'Đọc đoạn văn + câu hỏi'}],est:true},
  {name:'Viết',sk:'writing',time:2400,parts:[{n:1,kind:'wstory',min:100,d:'Viết đoạn văn theo từ gợi ý (≥100 chữ)',sub:'đề thật: kể chuyện theo tranh'},{n:1,kind:'wessay',min:200,d:'Viết bài theo chủ đề (≥200 chữ)'}]}]},
6:{q:82,min:125,speak:'5 câu · ~23 phút',sections:[
  {name:'Nghe',sk:'listening',time:1800,parts:[{n:20,kind:'ldlg',d:'Nghe hội thoại + câu hỏi'},{n:20,kind:'ltext',d:'Nghe đoạn văn + câu hỏi'}],est:true},
  {name:'Đọc',sk:'reading',time:2700,parts:[{n:15,kind:'rfill',d:'Chọn từ điền chỗ trống'},{n:10,kind:'rq',d:'Hiểu câu, chọn đáp án'},{n:15,kind:'rtext',d:'Đọc đoạn văn + câu hỏi'}],est:true},
  {name:'Viết',sk:'writing',time:2700,parts:[{n:1,kind:'wstory',min:150,d:'Viết văn bản thực dụng (thông báo…) ≥150 chữ'},{n:1,kind:'wessay',min:300,d:'Viết bài nghị luận (≥300 chữ)'}]}]}
};
