/* =====================================================================
   ĐỀ THI THỬ (rút gọn). Cấu trúc mô phỏng theo đề HSK hiện hành —
   CHƯA kiểm chứng định dạng HSK 3.0 mới nhất. Thêm đề: HSK_EXAMS.push({...}).
   Với 'mc': đáp án đúng a là chỉ số trong o.
   ===================================================================== */
HSK_EXAMS.push(
{id:'hsk1-mau-01',lv:1,title:'HSK 1 – Đề mẫu 01 (rút gọn)',total:200,pass:120,passText:'Đạt từ 120/200 điểm',
note:'Đề rút gọn mô phỏng cấu trúc HSK 1 hiện hành (Nghe + Đọc).',
sections:[
{name:'Nghe',sk:'listening',time:600,points:100,note:'Mỗi đoạn nghe tối đa 2 lần.',items:[
{t:'mc',audio:'你好！',q:'Bạn nghe thấy gì?',o:['你好','谢谢','再见','对不起'],a:0,ref:'0-8',e:'你好 nǐ hǎo = xin chào.'},
{t:'mc',audio:'我是学生。',q:'Người nói là ai?',o:['Học sinh','Giáo viên','Bác sĩ','Người Trung Quốc'],a:0,ref:'1-1'},
{t:'mc',audio:'我家有三口人。',q:'Nhà người nói có mấy người?',o:['3','4','2','5'],a:0,ref:'1-2'},
{t:'mc',audio:'女：你想喝什么？\n男：我想喝茶。',q:'Người nam muốn uống gì?',o:['Trà','Nước','Cà phê','Sữa'],a:0,ref:'1-3'},
{t:'mc',audio:'现在下午三点。',q:'Bây giờ là mấy giờ?',o:['3 giờ chiều','3 giờ sáng','2 giờ chiều','4 giờ chiều'],a:0,ref:'1-4'},
{t:'mc',audio:'男：这个多少钱？\n女：十块。',q:'Món đồ giá bao nhiêu?',o:['10 đồng','4 đồng','100 đồng','12 đồng'],a:0,ref:'1-3'}]},
{name:'Đọc',sk:'reading',time:600,points:100,items:[
{t:'mc',q:'<span class="han">老师</span> nghĩa là:',o:['giáo viên','học sinh','bố','bạn bè'],a:0,ref:'1-1'},
{t:'mc',q:'<span class="han">我___越南人。</span>',o:['是','有','在','叫'],a:0,ref:'1-1',e:'A 是 B.'},
{t:'mc',q:'<span class="han">你家有___口人？</span>',o:['几','什么','谁','哪'],a:0,ref:'1-2',e:'Hỏi số lượng nhỏ dùng 几.'},
{t:'mc',q:'"Tôi không có anh trai" là:',o:['我没有哥哥。','我不有哥哥。','我不是哥哥。','我没是哥哥。'],a:0,ref:'1-2',e:'Phủ định của 有 là 没有.'},
{t:'mc',q:'Câu nào đúng?',o:['我明天去学校。','我去学校明天。','明天去我学校。','去学校我明天。'],a:0,ref:'1-4',e:'Thời gian đứng trước động từ.'},
{t:'mc',q:'<span class="han">A：谢谢！ B：___</span>',o:['不客气。','对不起。','你好。','再见。'],a:0,ref:'0-8'}]}]},

{id:'hsk1-mau-02',lv:1,title:'HSK 1 – Đề mẫu 02 (rút gọn)',total:200,pass:120,passText:'Đạt từ 120/200 điểm',
note:'Đề rút gọn bao quát bài 1-5 → 1-12 (ngày tháng, vị trí, sinh hoạt, năng lực, đi lại, mua sắm, sức khỏe).',
sections:[
{name:'Nghe',sk:'listening',time:720,points:100,note:'Mỗi đoạn nghe tối đa 2 lần.',items:[
{t:'mc',audio:'今天星期三。',q:'Hôm nay thứ mấy?',o:['Thứ Tư','Thứ Ba','Thứ Năm','Thứ Hai'],a:0,ref:'1-5',e:'星期三 = thứ Tư.'},
{t:'mc',audio:'我的手机在桌子上。',q:'Điện thoại ở đâu?',o:['Trên bàn','Dưới ghế','Trong cốc','Cạnh máy tính'],a:0,ref:'1-7'},
{t:'mc',audio:'男：你几点睡觉？\n女：晚上十点半。',q:'Người nữ đi ngủ lúc mấy giờ?',o:['10 giờ 30','10 giờ','11 giờ 30','12 giờ'],a:0,ref:'1-8'},
{t:'mc',audio:'女：你会游泳吗？\n男：会一点儿。',q:'Người nam bơi thế nào?',o:['Biết một chút','Bơi rất giỏi','Không biết bơi','Đang học'],a:0,ref:'1-9'},
{t:'mc',audio:'我坐飞机去中国。',q:'Người nói sang Trung Quốc bằng gì?',o:['Máy bay','Tàu hỏa','Taxi','Lái xe'],a:0,ref:'1-10'},
{t:'mc',audio:'男：你怎么了？\n女：我有点儿累，想休息。',q:'Người nữ muốn làm gì?',o:['Nghỉ ngơi','Đi bệnh viện','Uống thuốc','Đi làm']
,a:0,ref:'1-12'}]},
{name:'Đọc',sk:'reading',time:720,points:100,items:[
{t:'mc',q:'<span class="han">你今年___？——我二十岁。</span>',o:['多大','多少','几点','哪儿'],a:0,ref:'1-5'},
{t:'mc',q:'<span class="han">学校___有一个商店。</span> (Trước trường có một cửa hàng.)',o:['前面','后面','里','下'],a:0,ref:'1-7'},
{t:'mc',q:'"Cái áo này rất đắt" là:',o:['这件衣服很贵。','这件衣服是贵。','这本衣服很贵。','衣服这件很贵。'],a:0,ref:'1-11',e:'Lượng từ 件; tính từ làm vị ngữ không dùng 是.'},
{t:'mc',q:'<span class="han">我家___学校不远。</span>',o:['离','在','到','是'],a:0,ref:'1-10'},
{t:'mc',q:'<span class="han">他们___是越南人。</span> (Họ đều là người Việt Nam.)',o:['都','也','很','太'],a:0,ref:'1-6'},
{t:'mc',q:'<span class="han">小王是医生，他每天走路去医院。</span><br>Tiểu Vương đi làm bằng gì?',o:['Đi bộ','Taxi','Lái xe','Tàu hỏa'],a:0,ref:'1-8'}]}]},

{id:'hsk1-full-01',lv:1,title:'HSK 1 – Đề đầy đủ 01 (40 câu)',total:200,pass:120,passText:'Đạt từ 120/200 điểm',
note:'Đề đủ độ dài mô phỏng HSK 1 hiện hành: Nghe 20 câu (~15 phút) + Đọc 20 câu (17 phút). Bao quát toàn bộ 28 bài Cấp 1.',
sections:[
{name:'Nghe',sk:'listening',time:900,points:100,note:'20 câu. Mỗi đoạn nghe tối đa 2 lần.',items:[
{t:'mc',audio:'我有一个弟弟。',q:'Người nói có ai?',o:['Một em trai','Một em gái','Một anh trai','Một chị gái'],a:0,ref:'1-13'},
{t:'mc',audio:'我想喝咖啡。',q:'Người nói muốn uống gì?',o:['Cà phê','Trà','Sữa','Nước'],a:0,ref:'1-14'},
{t:'mc',audio:'请打开课本，看第二十页。',q:'Xem trang mấy?',o:['20','12','2','22'],a:0,ref:'1-15'},
{t:'mc',audio:'他是外国人。',q:'Anh ấy là ai?',o:['Người nước ngoài','Người Trung Quốc','Người Việt Nam','Giáo viên'],a:0,ref:'1-16'},
{t:'mc',audio:'我住在五楼。',q:'Người nói ở tầng mấy?',o:['Tầng 5','Tầng 3','Tầng 15','Tầng 1'],a:0,ref:'1-17'},
{t:'mc',audio:'银行在医院右边。',q:'Ngân hàng ở đâu?',o:['Bên phải bệnh viện','Bên trái bệnh viện','Sau bệnh viện','Trước bệnh viện'],a:0,ref:'1-18'},
{t:'mc',audio:'我每天学习一个小时汉语。',q:'Mỗi ngày người nói học bao lâu?',o:['1 tiếng','2 tiếng','30 phút','1 ngày'],a:0,ref:'1-19'},
{t:'mc',audio:'男：你要茶还是咖啡？\n女：茶，谢谢。',q:'Người nữ chọn gì?',o:['Trà','Cà phê','Cả hai','Không uống gì'],a:0,ref:'1-20'},
{t:'mc',audio:'女：喂，你在哪儿？\n男：我在路上，马上到。',q:'Người nam đang ở đâu?',o:['Trên đường','Ở nhà','Ở công ty','Đã đến nơi'],a:0,ref:'1-21'},
{t:'mc',audio:'男：外边下雪了！\n女：真的吗？我去看看。',q:'Bên ngoài thế nào?',o:['Tuyết rơi','Mưa','Gió to','Nắng'],a:0,ref:'1-22'},
{t:'mc',audio:'女：你的爱好是什么？\n男：我喜欢跑步和游泳。',q:'Sở thích của người nam là gì?',o:['Chạy bộ và bơi','Hát','Vẽ tranh','Chơi game'],a:0,ref:'1-23'},
{t:'mc',audio:'这个饭馆的菜好吃极了。',q:'Món ăn ở quán thế nào?',o:['Cực ngon','Hơi đắt','Không ngon','Rất rẻ'],a:0,ref:'1-24'},
{t:'mc',audio:'男：你坐几路车？\n女：我坐八路车。',q:'Người nữ đi xe buýt số mấy?',o:['Số 8','Số 18','Số 4','Số 80'],a:0,ref:'1-25'},
{t:'mc',audio:'这块手表三千块。',q:'Chiếc đồng hồ giá bao nhiêu?',o:['3.000 đồng','300 đồng','30.000 đồng','3.300 đồng'],a:0,ref:'1-26'},
{t:'mc',audio:'女：你怎么去公司？\n男：我天天坐公共汽车。',q:'Người nam đến công ty bằng gì?',o:['Xe buýt','Taxi','Đi bộ','Tàu điện ngầm'],a:0,ref:'1-27'},
{t:'mc',audio:'男：你为什么学汉语？\n女：我想去中国工作。',q:'Vì sao người nữ học tiếng Hán?',o:['Muốn sang Trung Quốc làm việc','Thích phim Trung Quốc','Vì bạn bè học','Muốn đi du lịch'],a:0,ref:'1-28'},
{t:'mc',audio:'女：今天几号？\n男：十号，星期一。',q:'Hôm nay là ngày nào?',o:['Thứ Hai, ngày 10','Chủ nhật, ngày 10','Thứ Hai, ngày 4','Thứ Ba, ngày 10'],a:0,ref:'1-5'},
{t:'mc',audio:'男：你会说英语吗？\n女：不会，我会说汉语。',q:'Người nữ biết nói tiếng gì?',o:['Tiếng Hán','Tiếng Anh','Cả hai','Không tiếng nào'],a:0,ref:'1-9'},
{t:'mc',audio:'我们先吃饭，再去看电影。',q:'Họ làm gì trước?',o:['Ăn cơm','Xem phim','Về nhà','Đi mua sắm'],a:0,ref:'1-19'},
{t:'mc',audio:'女：这些苹果多少钱？\n男：二十五块。',q:'Táo giá bao nhiêu?',o:['25 đồng','52 đồng','15 đồng','20 đồng'],a:0,ref:'1-20'}]},
{name:'Đọc',sk:'reading',time:1020,points:100,note:'20 câu.',items:[
{t:'mc',q:'<span class="han">饿</span> nghĩa là:',o:['đói','khát','mệt','bận'],a:0,ref:'1-14'},
{t:'mc',q:'<span class="han">图书馆</span> nghĩa là:',o:['thư viện','quán ăn','ngân hàng','siêu thị'],a:0,ref:'1-25'},
{t:'mc',q:'"Ông nội" là:',o:['爷爷','奶奶','叔叔','弟弟'],a:0,ref:'1-13'},
{t:'mc',q:'<span class="han">我___你一本书。</span> (tặng)',o:['送','卖','找','拿'],a:0,ref:'1-20'},
{t:'mc',q:'<span class="han">你喝茶___喝咖啡？</span>',o:['还是','和','也','都'],a:0,ref:'1-20',e:'Câu hỏi lựa chọn dùng 还是.'},
{t:'mc',q:'<span class="han">昨天我___去学校。</span>',o:['没','不','别','很'],a:0,ref:'1-26',e:'Việc đã qua phủ định bằng 没.'},
{t:'mc',q:'<span class="han">我___喜欢秋天。</span> (nhất)',o:['最','太','也','都'],a:0,ref:'1-23'},
{t:'mc',q:'"10.000" là:',o:['一万','十千','一千','十万'],a:0,ref:'1-26'},
{t:'mc',q:'<span class="han">请___我你的名字。</span>',o:['告诉','说','回答','问题'],a:0,ref:'1-16',e:'告诉 + người + việc.'},
{t:'mc',q:'<span class="han">我从越南___。</span>',o:['来','在','是','有'],a:0,ref:'1-18'},
{t:'mc',q:'"Bài 5" là:',o:['第五课','五第课','课第五','第课五'],a:0,ref:'1-15'},
{t:'mc',q:'<span class="han">我认识他，可是不___他的名字。</span>',o:['知道','认识','明白','介绍'],a:0,ref:'1-16',e:'Biết thông tin dùng 知道; quen người dùng 认识.'},
{t:'mc',q:'Lượng từ của <span class="han">狗</span>:',o:['只','张','本','件'],a:0,ref:'1-26'},
{t:'mc',q:'<span class="han">好吃___了！</span>',o:['极','很','太','最'],a:0,ref:'1-24'},
{t:'mc',q:'<span class="han">我每天学习两个___。</span>',o:['小时','点','时间','分'],a:0,ref:'1-19'},
{t:'mc',q:'<span class="han">请___灯。</span> (tắt)',o:['关','开','放','拿'],a:0,ref:'1-17'},
{t:'mc',q:'<span class="han">___哭了！</span> (Đừng khóc nữa!)',o:['别','不','没','也'],a:0,ref:'1-23'},
{t:'mc',q:'<span class="han">小李每天七点出门，坐公共汽车去公司，八点开始工作。</span><br>Tiểu Lý bắt đầu làm việc lúc mấy giờ?',o:['8 giờ','7 giờ','9 giờ','6 giờ'],a:0,ref:'1-27'},
{t:'mc',q:'<span class="han">A：你的汉语真好！ B：___</span>',o:['哪里哪里。','不客气。','没关系。','对不起。'],a:0,ref:'1-28',e:'Đáp lời khen một cách khiêm tốn: 哪里哪里.'},
{t:'mc',q:'<span class="han">我想去，可是没有时间。</span><br>Người nói:',o:['Muốn đi nhưng không có thời gian','Không muốn đi','Đã đi rồi','Có nhiều thời gian'],a:0,ref:'1-28'}]}]},

{id:'hsk4-mau-01',lv:4,title:'HSK 4 – Đề mẫu 01 (rút gọn)',total:300,pass:180,passText:'Đạt từ 180/300 điểm',
note:'Đề rút gọn mô phỏng cấu trúc HSK 4 hiện hành (Nghe – Đọc – Viết). Phần viết tự chấm theo bài mẫu.',
sections:[
{name:'Nghe',sk:'listening',time:480,points:100,note:'Mỗi đoạn nghe tối đa 2 lần.',items:[
{t:'mc',audio:'小王做事很认真，总是及时完成任务。',q:'Tiểu Vương là người thế nào?',o:['Làm việc nghiêm túc','Hay đi muộn','Thiếu kinh nghiệm','Nói nhiều'],a:0,ref:'4-1'},
{t:'mc',audio:'女：你的手机怎么了？\n男：被我弟弟弄坏了。',q:'Điện thoại của người nam bị sao?',o:['Bị em trai làm hỏng','Bị mất','Hết pin','Bị rơi xuống nước'],a:0,ref:'4-1'},
{t:'mc',audio:'男：明天的会几点开始？\n女：九点，请准时参加。',q:'Người nữ nhắc điều gì?',o:['Tham dự đúng giờ','Đến sớm 1 tiếng','Mang tài liệu','Không cần đến'],a:0,ref:'4-1'},
{t:'mc',audio:'因为今天下雨，所以我们把活动改到了下个星期。',q:'Hoạt động được chuyển khi nào?',o:['Tuần sau','Ngày mai','Hôm nay','Tháng sau'],a:0,ref:'2-1'}]},
{name:'Đọc',sk:'reading',time:600,points:100,items:[
{t:'mc',q:'请___文件发给我。',o:['把','被','对','向'],a:0,ref:'4-1',e:'Câu 把: 把 + tân ngữ + động từ + thành phần khác.'},
{t:'mc',q:'有问题要___告诉我。',o:['及时','准时','按时','同时'],a:0,ref:'4-1',e:'及时 = kịp lúc cần.'},
{t:'mc',q:'他有丰富的工作___。',o:['经验','经过','经济','经常'],a:0,ref:'4-1'},
{t:'mc',q:'<span class="han">我刚进公司的时候没有经验，后来经理教了我很多，现在我已经负责一个新项目了。</span><br>Người viết hiện nay thế nào?',o:['Đang phụ trách dự án mới','Vẫn thiếu kinh nghiệm','Đã nghỉ việc','Là giám đốc'],a:0,ref:'4-1'}]},
{name:'Viết',sk:'writing',time:900,points:100,note:'Câu tự luận: xem bài mẫu và tiêu chí rồi tự chấm.',items:[
{t:'order',w:['我','已经','把','任务','完成了'],a:'我已经把任务完成了',ref:'4-1',cat:'Câu 把 / 被'},
{t:'order',w:['问题','被','他','解决了'],a:'问题被他解决了',ref:'4-1',cat:'Câu 把 / 被'},
{t:'self',pts:2,q:'Viết một đoạn ngắn (~60 chữ) dùng các từ <span class="han">负责、及时、经验</span>.',a:'我在公司负责客户服务工作。虽然我的经验还不多，但是我每天都认真学习。遇到问题的时候，我会及时向经理报告，然后想办法解决。',rub:['Dùng đủ 3 từ cho sẵn','Ngữ pháp đúng','Nội dung mạch lạc'],ref:'4-1',cat:'Viết đoạn'}]}]},

{id:'hsk79-mau-01',lv:7,title:'HSK 7–9 – Đề mẫu 01 (rút gọn)',total:100,pass:60,passText:'Xếp loại theo % (mô phỏng): Cấp 7 ≥60%, Cấp 8 ≥72%, Cấp 9 ≥84%',
note:'Bản web bỏ phần Nói. Ngưỡng xếp loại chỉ là mô phỏng.',
grades:[{name:'Cấp 7',min:60},{name:'Cấp 8',min:72},{name:'Cấp 9',min:84}],
sections:[
{name:'Nghe',sk:'listening',time:600,points:25,note:'Mỗi đoạn nghe tối đa 2 lần.',items:[
{t:'mc',audio:'鉴于近期气温骤降，相关部门提醒市民务必做好防寒保暖措施。',q:'Thông báo nhắc người dân điều gì?',o:['Làm tốt biện pháp giữ ấm','Hạn chế dùng điện','Tiêm vắc-xin','Đi làm sớm'],a:0,ref:'7-1'},
{t:'mc',audio:'该政策旨在促进青年就业，截至目前已有逾十万人受益。',q:'Đã có bao nhiêu người được hưởng lợi?',o:['Hơn 100.000 người','Gần 100.000 người','10.000 người','1 triệu người'],a:0,ref:'7-1'},
{t:'mc',audio:'与其把时间花在抱怨上，不如静下心来想想如何解决问题。',q:'Người nói khuyên điều gì?',o:['Tập trung giải quyết vấn đề','Than phiền để giải tỏa','Nghỉ ngơi nhiều hơn','Tránh né vấn đề'],a:0,ref:'6-1'}]},
{name:'Đọc',sk:'reading',time:900,points:25,items:[
{t:'mc',q:'___目前情况，会议延期举行。',o:['鉴于','关于','对于','至于'],a:0,ref:'7-1',e:'鉴于 = xét thấy.'},
{t:'mc',q:'科技发展___，新产品层出不穷。',o:['日新月异','半途而废','一举两得','举足轻重'],a:0,ref:'7-1'},
{t:'mc',q:'这一问题___解决。',o:['亟待','务必','予以','旨在'],a:0,ref:'7-1',e:'亟待 + động từ = cần … gấp.'}]},
{name:'Viết',sk:'writing',time:1800,points:25,note:'Tự chấm theo tiêu chí.',items:[
{t:'self',pts:3,q:'Viết bài luận <span class="han">"人工智能对外语学习的影响"</span> (~330 chữ).',a:'近年来，人工智能技术发展日新月异，在外语学习领域也发挥着举足轻重的作用。一方面，人工智能为学习者提供了极大便利……另一方面，过度依赖也存在隐患……综上所述，学习者应当合理利用技术，方能真正掌握一门外语。',rub:['Bố cục rõ: mở – thân – kết','Văn phong văn viết','Dùng cấu trúc/thành ngữ cao cấp đúng','Đủ độ dài, ít lỗi chữ'],ref:'7-1',cat:'Bài luận'}]},
{name:'Dịch',sk:'translation',time:1200,points:25,note:'Tự chấm theo bản dịch mẫu.',items:[
{t:'self',q:'Dịch sang tiếng Việt: <span class="han">该政策旨在为毕业生提供更多实习与培训机会。</span>',a:'Chính sách này nhằm cung cấp thêm cơ hội thực tập và đào tạo cho sinh viên tốt nghiệp.',ref:'7-1',cat:'Dịch'},
{t:'self',q:'Dịch sang tiếng Trung: "Tính đến cuối tháng này, dự án đã hoàn thành 80%."',a:'截至本月底，该项目已完成百分之八十。',ref:'7-1',cat:'Dịch'}]}]}
);
