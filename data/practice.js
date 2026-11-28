/* =====================================================================
   DỮ LIỆU LUYỆN TẬP + TEST XẾP LỚP
   Quy ước: với trắc nghiệm, đáp án đúng luôn là o[0] (bộ máy tự xáo).
   ===================================================================== */

/* LUYỆN NGHE */
const LISTEN=[
{lv:1,k:'Câu',zh:'我明天上午去学校。',py:'Wǒ míngtiān shàngwǔ qù xuéxiào.',vi:'Sáng mai tôi đến trường.',q:'Khi nào người nói đến trường?',o:['Sáng mai','Chiều mai','Sáng nay','Hôm qua'],ref:'1-4'},
{lv:1,k:'Hội thoại',zh:'女：这个茶多少钱？\n男：二十五块。',py:'Nǚ: Zhège chá duōshao qián? Nán: Èrshíwǔ kuài.',vi:'Nữ: Trà này bao nhiêu tiền? Nam: 25 đồng.',q:'Trà giá bao nhiêu?',o:['25 đồng','52 đồng','20 đồng','15 đồng'],ref:'1-3'},
{lv:1,k:'Hội thoại',zh:'男：你家有几口人？\n女：我家有四口人，爸爸、妈妈、姐姐和我。',py:'Nán: Nǐ jiā yǒu jǐ kǒu rén? Nǚ: Wǒ jiā yǒu sì kǒu rén, bàba, māma, jiějie hé wǒ.',vi:'Nam: Nhà bạn có mấy người? Nữ: Nhà tôi có bốn người: bố, mẹ, chị gái và tôi.',q:'Người nữ có anh chị em nào?',o:['Một chị gái','Một anh trai','Hai chị gái','Không có ai'],ref:'1-2'},
{lv:1,k:'Hội thoại',zh:'女：你的生日是几月几号？\n男：下个月十号，星期六。',py:'Nǚ: Nǐ de shēngrì shì jǐ yuè jǐ hào? Nán: Xià ge yuè shí hào, xīngqīliù.',vi:'Nữ: Sinh nhật bạn là ngày nào? Nam: Ngày 10 tháng sau, thứ Bảy.',q:'Sinh nhật người nam vào thứ mấy?',o:['Thứ Bảy','Thứ Sáu','Chủ nhật','Thứ Hai'],ref:'1-5'},
{lv:1,k:'Hội thoại',zh:'男：请问，商店在哪儿？\n女：在医院旁边，不远。',py:'Nán: Qǐngwèn, shāngdiàn zài nǎr? Nǚ: Zài yīyuàn pángbiān, bù yuǎn.',vi:'Nam: Xin hỏi, cửa hàng ở đâu? Nữ: Ở cạnh bệnh viện, không xa.',q:'Cửa hàng ở đâu?',o:['Cạnh bệnh viện','Sau trường học','Trước nhà hàng','Rất xa'],ref:'1-7'},
{lv:1,k:'Câu',zh:'我每天早上六点半起床，八点上班。',py:'Wǒ měitiān zǎoshang liù diǎn bàn qǐchuáng, bā diǎn shàngbān.',vi:'Mỗi ngày tôi dậy lúc 6 giờ rưỡi sáng, 8 giờ đi làm.',q:'Người nói dậy lúc mấy giờ?',o:['6 giờ 30','6 giờ','8 giờ','7 giờ 30'],ref:'1-8'},
{lv:1,k:'Hội thoại',zh:'女：你怎么去火车站？\n男：坐出租车去，火车站离我家有点儿远。',py:'Nǚ: Nǐ zěnme qù huǒchēzhàn? Nán: Zuò chūzūchē qù, huǒchēzhàn lí wǒ jiā yǒudiǎnr yuǎn.',vi:'Nữ: Bạn đến ga bằng gì? Nam: Đi taxi, ga hơi xa nhà tôi.',q:'Vì sao người nam đi taxi?',o:['Ga hơi xa nhà','Taxi rẻ','Không biết lái xe','Trời mưa'],ref:'1-10'},
{lv:1,k:'Hội thoại',zh:'男：这件白的怎么样？\n女：很好看，但是有点儿贵。',py:'Nán: Zhè jiàn bái de zěnmeyàng? Nǚ: Hěn hǎokàn, dànshì yǒudiǎnr guì.',vi:'Nam: Chiếc màu trắng này thế nào? Nữ: Rất đẹp, nhưng hơi đắt.',q:'Người nữ nhận xét chiếc áo trắng thế nào?',o:['Đẹp nhưng hơi đắt','Rẻ và đẹp','Quá to','Không đẹp'],ref:'1-11'},
{lv:2,k:'Câu',zh:'今天比昨天冷，你多穿点儿衣服吧。',py:'Jīntiān bǐ zuótiān lěng, nǐ duō chuān diǎnr yīfu ba.',vi:'Hôm nay lạnh hơn hôm qua, bạn mặc thêm áo vào nhé.',q:'Thời tiết hôm nay thế nào?',o:['Lạnh hơn hôm qua','Nóng hơn hôm qua','Giống hôm qua','Trời mưa'],ref:'2-1'},
{lv:2,k:'Hội thoại',zh:'女：你怎么没去上课？\n男：因为我病了，所以在家休息。',py:'Nǚ: Nǐ zěnme méi qù shàngkè? Nán: Yīnwèi wǒ bìng le, suǒyǐ zài jiā xiūxi.',vi:'Nữ: Sao bạn không đi học? Nam: Vì tôi ốm nên ở nhà nghỉ.',q:'Vì sao người nam không đi học?',o:['Vì bị ốm','Vì trời mưa','Vì bận làm việc','Vì dậy muộn'],ref:'2-1'},
{lv:3,k:'Hội thoại',zh:'男：你打算怎么去机场？\n女：我打算坐地铁，比打车快，也便宜。',py:'Nán: Nǐ dǎsuàn zěnme qù jīchǎng? Nǚ: Wǒ dǎsuàn zuò dìtiě, bǐ dǎchē kuài, yě piányi.',vi:'Nam: Bạn định ra sân bay bằng gì? Nữ: Tôi định đi tàu điện ngầm, nhanh hơn taxi mà cũng rẻ.',q:'Người nữ định ra sân bay bằng gì?',o:['Tàu điện ngầm','Taxi','Xe buýt','Xe đạp'],ref:'3-1'},
{lv:3,k:'Đoạn văn',zh:'小李昨天晚上一边听音乐一边做作业，做到十二点才做完，所以今天早上起晚了。',py:'Xiǎo Lǐ zuótiān wǎnshang yìbiān tīng yīnyuè yìbiān zuò zuòyè, zuò dào shí\'èr diǎn cái zuò wán, suǒyǐ jīntiān zǎoshang qǐ wǎn le.',vi:'Tối qua Tiểu Lý vừa nghe nhạc vừa làm bài tập, làm đến 12 giờ mới xong, nên sáng nay dậy muộn.',q:'Vì sao sáng nay Tiểu Lý dậy muộn?',o:['Làm bài tập đến 12 giờ','Xem phim đến khuya','Bị ốm','Đồng hồ hỏng'],ref:'3-1'},
{lv:4,k:'Đoạn văn',zh:'小王在公司负责市场工作。他做事很认真，总是及时完成任务，所以经理很信任他。',py:'Xiǎo Wáng zài gōngsī fùzé shìchǎng gōngzuò. Tā zuòshì hěn rènzhēn, zǒngshì jíshí wánchéng rènwu, suǒyǐ jīnglǐ hěn xìnrèn tā.',vi:'Tiểu Vương phụ trách mảng thị trường ở công ty. Anh ấy làm việc rất nghiêm túc, luôn hoàn thành nhiệm vụ kịp thời nên giám đốc rất tin tưởng.',q:'Vì sao giám đốc tin tưởng Tiểu Vương?',o:['Luôn hoàn thành nhiệm vụ kịp thời','Có nhiều kinh nghiệm','Là bạn của giám đốc','Làm việc lâu năm'],ref:'4-1'},
{lv:5,k:'Đoạn văn',zh:'尽管现在的年轻人工作压力很大，但很多人还是会利用周末时间学习新技能，以提高自己的竞争力。',py:'Jǐnguǎn xiànzài de niánqīngrén gōngzuò yālì hěn dà, dàn hěn duō rén háishi huì lìyòng zhōumò shíjiān xuéxí xīn jìnéng, yǐ tígāo zìjǐ de jìngzhēnglì.',vi:'Mặc dù người trẻ hiện nay chịu áp lực công việc lớn, nhiều người vẫn tận dụng cuối tuần học kỹ năng mới để nâng cao sức cạnh tranh.',q:'Nhiều người trẻ dùng thời gian cuối tuần để làm gì?',o:['Học kỹ năng mới','Nghỉ ngơi ở nhà','Đi du lịch','Làm thêm giờ'],ref:'5-1'},
{lv:6,k:'Đoạn văn',zh:'与其把时间花在抱怨上，不如静下心来想想如何解决问题。毕竟，抱怨改变不了任何事情。',py:'Yǔqí bǎ shíjiān huā zài bàoyuàn shang, bùrú jìng xià xīn lái xiǎngxiang rúhé jiějué wèntí. Bìjìng, bàoyuàn gǎibiàn bu liǎo rènhé shìqing.',vi:'Thay vì dành thời gian than phiền, chi bằng bình tâm nghĩ cách giải quyết vấn đề. Dù sao than phiền cũng chẳng thay đổi được gì.',q:'Ý chính của đoạn văn là gì?',o:['Nên tập trung giải quyết vấn đề thay vì than phiền','Than phiền giúp giảm áp lực','Nên tránh mọi vấn đề','Thời gian rất quý giá'],ref:'6-1'},
{lv:7,k:'Đoạn văn',zh:'鉴于近期气温骤降，相关部门提醒市民务必做好防寒保暖措施，老年人应尽量减少外出。',py:'Jiànyú jìnqī qìwēn zhòujiàng, xiāngguān bùmén tíxǐng shìmín wùbì zuò hǎo fánghán bǎonuǎn cuòshī, lǎoniánrén yīng jǐnliàng jiǎnshǎo wàichū.',vi:'Xét thấy nhiệt độ gần đây giảm mạnh, cơ quan chức năng nhắc nhở người dân nhất thiết làm tốt biện pháp phòng rét giữ ấm, người cao tuổi nên hạn chế ra ngoài.',q:'Cơ quan chức năng khuyến cáo người cao tuổi điều gì?',o:['Hạn chế ra ngoài','Tập thể dục buổi sáng','Đi khám sức khỏe','Mua thêm thực phẩm'],ref:'7-1'}];

/* LUYỆN ĐỌC: qs = [[câu hỏi, [đúng, nhiễu1, nhiễu2, nhiễu3]]] */
const READ=[
{lv:1,t:'Gia đình Tiểu Minh',ref:'1-2',
zh:'我叫小明，我是越南人。我家有四口人：爸爸、妈妈、姐姐和我。爸爸是老师，妈妈是医生。我姐姐是大学生，她很喜欢喝中国茶。我也是学生，我在学校学汉语。',
py:'Wǒ jiào Xiǎo Míng, wǒ shì Yuènán rén. Wǒ jiā yǒu sì kǒu rén: bàba, māma, jiějie hé wǒ. Bàba shì lǎoshī, māma shì yīshēng. Wǒ jiějie shì dàxuéshēng, tā hěn xǐhuan hē Zhōngguó chá. Wǒ yě shì xuésheng, wǒ zài xuéxiào xué Hànyǔ.',
vi:'Tôi tên là Tiểu Minh, tôi là người Việt Nam. Nhà tôi có bốn người: bố, mẹ, chị gái và tôi. Bố là giáo viên, mẹ là bác sĩ. Chị tôi là sinh viên, chị rất thích uống trà Trung Quốc. Tôi cũng là học sinh, tôi học tiếng Hán ở trường.',
qs:[['Nhà Tiểu Minh có mấy người?',['Bốn người','Ba người','Năm người','Hai người']],['Bố Tiểu Minh làm nghề gì?',['Giáo viên','Bác sĩ','Sinh viên','Không nói rõ']],['Ai thích uống trà Trung Quốc?',['Chị gái','Mẹ','Bố','Tiểu Minh']]]},
{lv:1,t:'Một ngày của Tiểu Vương',ref:'1-8',
zh:'小王是医生，他在医院工作。他每天早上六点半起床，七点半去医院。他家离医院不远，他每天走路去。中午他在医院吃饭。下午五点半下班。晚上他看一点儿书，十点半睡觉。星期六和星期天他不上班，他喜欢和朋友去打球。',
py:'Xiǎo Wáng shì yīshēng, tā zài yīyuàn gōngzuò. Tā měitiān zǎoshang liù diǎn bàn qǐchuáng, qī diǎn bàn qù yīyuàn. Tā jiā lí yīyuàn bù yuǎn, tā měitiān zǒulù qù. Zhōngwǔ tā zài yīyuàn chī fàn. Xiàwǔ wǔ diǎn bàn xiàbān. Wǎnshang tā kàn yìdiǎnr shū, shí diǎn bàn shuìjiào. Xīngqīliù hé xīngqītiān tā bú shàngbān, tā xǐhuan hé péngyou qù dǎ qiú.',
vi:'Tiểu Vương là bác sĩ, anh ấy làm việc ở bệnh viện. Mỗi ngày anh ấy dậy lúc 6 giờ rưỡi sáng, 7 giờ rưỡi đến bệnh viện. Nhà anh ấy không xa bệnh viện, ngày nào anh ấy cũng đi bộ. Buổi trưa anh ấy ăn ở bệnh viện. 5 giờ rưỡi chiều tan làm. Buổi tối anh ấy đọc sách một chút, 10 giờ rưỡi đi ngủ. Thứ Bảy và Chủ nhật anh ấy không đi làm, anh ấy thích đi chơi bóng với bạn.',
qs:[['Tiểu Vương làm nghề gì?',['Bác sĩ','Giáo viên','Lái taxi','Học sinh']],['Tiểu Vương đi làm bằng gì?',['Đi bộ','Taxi','Lái xe','Tàu điện ngầm']],['Cuối tuần Tiểu Vương thích làm gì?',['Chơi bóng với bạn','Xem ti vi','Đi mua sắm','Ngủ ở nhà']]]},
{lv:2,t:'Một ngày mưa',ref:'2-1',
zh:'今天下雨了，比昨天冷多了。我本来想和朋友去公园，因为下雨，所以我们没去。我们在家一边喝茶一边看电影。我觉得下雨天在家也很好。',
py:'Jīntiān xià yǔ le, bǐ zuótiān lěng duō le. Wǒ běnlái xiǎng hé péngyou qù gōngyuán, yīnwèi xià yǔ, suǒyǐ wǒmen méi qù. Wǒmen zài jiā yìbiān hē chá yìbiān kàn diànyǐng. Wǒ juéde xià yǔ tiān zài jiā yě hěn hǎo.',
vi:'Hôm nay trời mưa, lạnh hơn hôm qua nhiều. Tôi vốn định đi công viên với bạn, vì mưa nên chúng tôi không đi. Chúng tôi ở nhà vừa uống trà vừa xem phim. Tôi thấy ngày mưa ở nhà cũng rất tuyệt.',
qs:[['Thời tiết hôm nay so với hôm qua thế nào?',['Lạnh hơn nhiều','Nóng hơn','Giống nhau','Ấm hơn một chút']],['Vì sao họ không đi công viên?',['Vì trời mưa','Vì bận học','Vì bị ốm','Vì công viên đóng cửa']],['Họ làm gì ở nhà?',['Uống trà và xem phim','Nấu ăn','Ngủ','Làm bài tập']]]},
{lv:4,t:'Kinh nghiệm làm việc',ref:'4-1',
zh:'我刚进公司的时候，没有什么工作经验，常常把事情弄错。经理告诉我：遇到问题要及时解决，不要等到最后。后来，我每天先把重要的任务完成，再做其他的事情，工作效率提高了很多。现在，我已经开始负责一个新项目了。',
py:'Wǒ gāng jìn gōngsī de shíhou, méiyǒu shénme gōngzuò jīngyàn, chángcháng bǎ shìqing nòng cuò. Jīnglǐ gàosu wǒ: yùdào wèntí yào jíshí jiějué, bú yào děng dào zuìhòu. Hòulái, wǒ měitiān xiān bǎ zhòngyào de rènwu wánchéng, zài zuò qítā de shìqing, gōngzuò xiàolǜ tígāo le hěn duō. Xiànzài, wǒ yǐjīng kāishǐ fùzé yí ge xīn xiàngmù le.',
vi:'Khi mới vào công ty, tôi không có kinh nghiệm gì, thường làm sai việc. Giám đốc bảo tôi: gặp vấn đề phải giải quyết kịp thời, đừng đợi đến cuối. Sau đó, mỗi ngày tôi hoàn thành nhiệm vụ quan trọng trước rồi mới làm việc khác, hiệu suất tăng lên nhiều. Bây giờ tôi đã bắt đầu phụ trách một dự án mới.',
qs:[['Khi mới vào công ty, người viết gặp vấn đề gì?',['Thiếu kinh nghiệm, hay làm sai','Không hợp đồng nghiệp','Lương thấp','Đi làm muộn']],['Giám đốc khuyên điều gì?',['Giải quyết vấn đề kịp thời','Làm thêm giờ','Nghỉ ngơi nhiều hơn','Học thêm tiếng Anh']],['Hiện nay người viết thế nào?',['Bắt đầu phụ trách dự án mới','Đã chuyển công ty','Đã trở thành giám đốc','Vẫn hay làm sai']]]},
{lv:5,t:'Hiện tượng "躺平"',ref:'5-1',
zh:'近年来，"躺平"一词在年轻人中十分流行。所谓"躺平"，是指面对激烈的竞争和巨大的压力，一些年轻人选择降低欲望，不再拼命工作。尽管有人批评这是一种消极的态度，然而也有人认为，这反映了年轻人对生活方式的重新思考。这种现象逐渐引起了社会的普遍关注。',
py:'Jìnnián lái, "tǎngpíng" yì cí zài niánqīngrén zhōng shífēn liúxíng. Suǒwèi "tǎngpíng", shì zhǐ miànduì jīliè de jìngzhēng hé jùdà de yālì, yìxiē niánqīngrén xuǎnzé jiàngdī yùwàng, bú zài pīnmìng gōngzuò. Jǐnguǎn yǒu rén pīpíng zhè shì yì zhǒng xiāojí de tàidu, rán\'ér yě yǒu rén rènwéi, zhè fǎnyìng le niánqīngrén duì shēnghuó fāngshì de chóngxīn sīkǎo. Zhè zhǒng xiànxiàng zhújiàn yǐnqǐ le shèhuì de pǔbiàn guānzhù.',
vi:'Những năm gần đây, từ "nằm thẳng" rất thịnh hành trong giới trẻ. Cái gọi là "nằm thẳng" chỉ việc trước cạnh tranh khốc liệt và áp lực lớn, một số người trẻ chọn giảm bớt ham muốn, không còn liều mình làm việc. Mặc dù có người phê phán đây là thái độ tiêu cực, tuy nhiên cũng có người cho rằng điều này phản ánh sự suy nghĩ lại của người trẻ về lối sống. Hiện tượng này dần thu hút sự quan tâm rộng rãi của xã hội.',
qs:[['"躺平" chỉ điều gì?',['Người trẻ giảm ham muốn, không liều mình làm việc','Nằm nghỉ sau giờ làm','Một môn thể thao mới','Làm việc chăm chỉ hơn']],['Theo đoạn văn, một số người cho rằng hiện tượng này phản ánh điều gì?',['Người trẻ suy nghĩ lại về lối sống','Kinh tế suy thoái','Người trẻ lười biếng','Giáo dục kém']],['Từ nào trong bài có nghĩa "tuy nhiên"?',['然而','尽管','逐渐','普遍']]]},
{lv:7,t:'Thông báo chính sách',ref:'7-1',
zh:'为促进高校毕业生就业，市政府近日出台了一系列扶持政策。该政策旨在为毕业生提供更多实习与培训机会，并对吸纳毕业生的中小企业予以资金补贴。截至十一月底，已有逾三百家企业提出申请。然而，部分地区仍存在岗位与需求不匹配的问题，亟待进一步解决。',
py:'Wèi cùjìn gāoxiào bìyèshēng jiùyè, shì zhèngfǔ jìnrì chūtái le yí xìliè fúchí zhèngcè. Gāi zhèngcè zhǐzài wèi bìyèshēng tígōng gèng duō shíxí yǔ péixùn jīhuì, bìng duì xīnà bìyèshēng de zhōng xiǎo qǐyè yǔyǐ zījīn bǔtiē. Jiézhì shíyīyuè dǐ, yǐ yǒu yú sānbǎi jiā qǐyè tíchū shēnqǐng. Rán\'ér, bùfen dìqū réng cúnzài gǎngwèi yǔ xūqiú bù pǐpèi de wèntí, jídài jìnyíbù jiějué.',
vi:'Để thúc đẩy việc làm cho sinh viên tốt nghiệp đại học, chính quyền thành phố gần đây ban hành một loạt chính sách hỗ trợ. Chính sách này nhằm cung cấp thêm cơ hội thực tập và đào tạo cho sinh viên tốt nghiệp, đồng thời trợ cấp tài chính cho doanh nghiệp vừa và nhỏ tiếp nhận sinh viên. Tính đến cuối tháng 11, đã có hơn 300 doanh nghiệp nộp đơn. Tuy nhiên, một số khu vực vẫn tồn tại vấn đề vị trí việc làm không khớp với nhu cầu, cần được giải quyết gấp.',
qs:[['Mục đích của chính sách là gì?',['Thúc đẩy việc làm cho sinh viên tốt nghiệp','Giảm thuế cho doanh nghiệp lớn','Xây thêm trường đại học','Thu hút đầu tư nước ngoài']],['"逾三百家" nghĩa là:',['Hơn 300 doanh nghiệp','Gần 300 doanh nghiệp','Đúng 300 doanh nghiệp','Dưới 300 doanh nghiệp']],['Vấn đề nào "亟待解决"?',['Vị trí việc làm không khớp nhu cầu','Thiếu kinh phí','Sinh viên không muốn đi làm','Doanh nghiệp không nộp đơn']]]}];

/* GHÉP CÂU bổ sung */
const ORDER_X=[
{lv:1,t:'order',w:['我','是','越南','人'],a:'我是越南人',vi:'Tôi là người Việt Nam.',ref:'1-1',cat:'Trật tự câu'},
{lv:1,t:'order',w:['我','明天','去','学校'],a:'我明天去学校',alts:['明天我去学校'],vi:'Ngày mai tôi đến trường.',ref:'1-4',cat:'Trật tự trạng ngữ'},
{lv:1,t:'order',w:['桌子上','有','一本','书'],a:'桌子上有一本书',vi:'Trên bàn có một quyển sách.',ref:'1-7',cat:'Phương vị từ'},
{lv:1,t:'order',w:['我','坐','火车','去','上海'],a:'我坐火车去上海',vi:'Tôi đi tàu hỏa đến Thượng Hải.',ref:'1-10',cat:'Trật tự trạng ngữ'},
{lv:1,t:'order',w:['我','会','说','一点儿','汉语'],a:'我会说一点儿汉语',vi:'Tôi biết nói một chút tiếng Hán.',ref:'1-9',cat:'Động từ năng nguyện'},
{lv:2,t:'order',w:['他','比','我','高','一点儿'],a:'他比我高一点儿',vi:'Anh ấy cao hơn tôi một chút.',ref:'2-1',cat:'Câu so sánh'},
{lv:2,t:'order',w:['因为','下雨','所以','我','没','去'],a:'因为下雨所以我没去',vi:'Vì trời mưa nên tôi không đi.',ref:'2-1',cat:'Liên từ & câu phức'},
{lv:3,t:'order',w:['我','没','听','懂','老师的话'],a:'我没听懂老师的话',vi:'Tôi không nghe hiểu lời thầy.',ref:'3-1',cat:'Bổ ngữ'},
{lv:4,t:'order',w:['请','把','窗户','关上'],a:'请把窗户关上',vi:'Hãy đóng cửa sổ lại.',ref:'4-1',cat:'Câu 把 / 被'},
{lv:4,t:'order',w:['我的','手机','被','弟弟','弄坏了'],a:'我的手机被弟弟弄坏了',vi:'Điện thoại của tôi bị em trai làm hỏng.',ref:'4-1',cat:'Câu 把 / 被'},
{lv:5,t:'order',w:['尽管','很累','他','还是','坚持','跑步'],a:'尽管很累他还是坚持跑步',vi:'Mặc dù rất mệt, anh ấy vẫn kiên trì chạy bộ.',ref:'5-1',cat:'Liên từ & câu phức'},
{lv:6,t:'order',w:['与其','等待','不如','行动'],a:'与其等待不如行动',vi:'Thay vì chờ đợi, chi bằng hành động.',ref:'6-1',cat:'Liên từ & câu phức'},
{lv:7,t:'order',w:['该','政策','旨在','促进','就业'],a:'该政策旨在促进就业',vi:'Chính sách này nhằm thúc đẩy việc làm.',ref:'7-1',cat:'Văn nói – văn viết'}];

/* LUYỆN VIẾT */
const WRITE=[
{lv:1,t:'fill',q:'我___越南人。',a:'是',vi:'Tôi là người Việt Nam.',ref:'1-1',cat:'Câu chữ 是'},
{lv:1,t:'fill',q:'你叫什么名___？',a:'字',vi:'Bạn tên là gì?',ref:'1-1',cat:'Từ vựng'},
{lv:1,t:'fill',q:'我家有四___人。',a:'口',vi:'Nhà tôi có bốn người.',ref:'1-2',cat:'Số từ & lượng từ'},
{lv:1,t:'fill',q:'今天星期___？',a:'几',vi:'Hôm nay thứ mấy?',ref:'1-5',cat:'Từ để hỏi'},
{lv:1,t:'fill',q:'我家___学校很近。',a:'离',vi:'Nhà tôi rất gần trường.',ref:'1-10',cat:'Giới từ'},
{lv:1,t:'self',q:'Viết 3–4 câu kể một ngày của bạn (giờ dậy, giờ đi làm/đi học, buổi tối làm gì).',a:'我每天早上六点起床。七点半去学校。中午我在学校吃饭。晚上我看电视，十一点睡觉。',rub:['Giờ đặt trước động từ','Nói giờ đúng (点 / 分 / 半, 两点)','Dùng đúng 在 + nơi chốn + động từ'],ref:'1-8',cat:'Viết câu'},
{lv:2,t:'self',q:'Viết 1 câu dùng <span class="han">比</span> để so sánh thời tiết hôm nay và hôm qua.',a:'今天比昨天热多了。',rub:['Đúng cấu trúc A 比 B + tính từ','Không dùng 很/非常 sau 比','Có thể thêm 多了 / 一点儿'],ref:'2-1',cat:'Câu so sánh'},
{lv:3,t:'self',q:'Viết 2–3 câu kể việc tối qua của bạn, dùng <span class="han">一边…一边…</span> và một bổ ngữ kết quả (<span class="han">完/懂/到</span>).',a:'昨天晚上我一边听音乐一边做作业。我十点就做完了。然后我看到妈妈回来了。',rub:['Dùng đúng 一边…一边… (cùng chủ ngữ)','Bổ ngữ kết quả đứng ngay sau động từ','Phủ định (nếu có) dùng 没'],ref:'3-1',cat:'Bổ ngữ'},
{lv:4,t:'self',q:'Viết đoạn ~80 chữ giới thiệu công việc của bạn, dùng <span class="han">负责、把、及时</span>.',a:'我在一家电力公司工作，负责数据库管理。每天上班后，我先把系统检查一遍，看看有没有问题。如果发现问题，我会及时解决，然后把情况告诉经理。虽然工作很忙，但是我觉得很有意义，也积累了不少经验。',rub:['Dùng đủ 3 từ 负责 / 把 / 及时','Câu 把 có thành phần sau động từ','Đoạn mạch lạc, ~80 chữ','Ít lỗi chữ Hán'],ref:'4-1',cat:'Viết đoạn'},
{lv:5,t:'self',q:'Viết đoạn ~120 chữ về áp lực của người trẻ hiện nay, dùng <span class="han">尽管…但是…</span> và <span class="han">然而</span>.',a:'现在的年轻人面临着很大的压力。工作竞争越来越激烈，房价也越来越高。尽管压力很大，但是很多年轻人并没有放弃，他们利用业余时间学习新技能，努力提高自己。然而，压力太大也会影响身体健康。因此，我认为年轻人应该学会调整心态，合理安排工作和休息，这样才能走得更远。',rub:['Nêu được hiện tượng + nguyên nhân','Dùng đúng 尽管…但是… và 然而','Có kết luận / quan điểm','~120 chữ, bố cục rõ'],ref:'5-1',cat:'Viết đoạn'},
{lv:7,t:'self',q:'Viết bài luận <span class="han">"人工智能对外语学习的影响"</span> (~330 chữ, 4 đoạn: mở bài – mặt tích cực – mặt hạn chế – kết luận).',a:'近年来，人工智能技术发展日新月异，在外语学习领域也发挥着举足轻重的作用。\n\n一方面，人工智能为外语学习者提供了极大的便利。学习者可以随时与智能助手进行对话练习，获得即时的发音纠正和语法反馈。此外，智能系统能够根据学习者的水平推荐个性化内容，从而显著提高学习效率。\n\n另一方面，过度依赖人工智能也存在一定隐患。部分学习者遇到问题便直接借助翻译工具，久而久之，独立思考和语言运用能力反而有所下降。与此同时，人工智能难以完全替代真实的跨文化交流，语言背后的文化内涵仍需在实践中体会。\n\n综上所述，人工智能是外语学习的有力工具，但并非万能。学习者应当合理利用技术，同时坚持主动学习与真实交流，方能真正掌握一门外语。',rub:['Bố cục 4 đoạn rõ ràng, có luận điểm – luận cứ','Văn phong văn viết (该、此、从而、方能…), không dùng khẩu ngữ','Dùng ≥2 thành ngữ / cấu trúc cao cấp đúng','Độ dài ~330 chữ, ít lỗi chữ'],ref:'7-1',cat:'Bài luận'}];

/* LUYỆN DỊCH */
const TRANS=[
{lv:4,d:'Việt → Trung',q:'Hãy đóng cửa lại.',a:'请把门关上。',ref:'4-1'},
{lv:4,d:'Trung → Việt',q:'有问题要及时告诉我。',a:'Có vấn đề phải báo cho tôi kịp thời.',ref:'4-1'},
{lv:5,d:'Trung → Việt',q:'尽管工作压力很大，但他从来不抱怨。',a:'Mặc dù áp lực công việc rất lớn, nhưng anh ấy chưa bao giờ phàn nàn.',ref:'5-1'},
{lv:5,d:'Việt → Trung',q:'Thiếu ngủ sẽ ảnh hưởng đến sức khỏe.',a:'睡眠不足会影响健康。',ref:'5-1'},
{lv:6,d:'Trung → Việt',q:'与其抱怨环境，不如改变自己。',a:'Thay vì than phiền về hoàn cảnh, chi bằng thay đổi chính mình.',ref:'6-1'},
{lv:6,d:'Việt → Trung',q:'Học ngôn ngữ không được bỏ dở giữa chừng.',a:'学语言不能半途而废。',ref:'6-1'},
{lv:7,d:'Việt → Trung',q:'Xét thấy tình hình thời tiết, hội nghị sẽ được tổ chức trực tuyến.',a:'鉴于天气情况，会议将以线上方式举行。',ref:'7-1'},
{lv:7,d:'Trung → Việt',q:'近年来，数字经济发展日新月异，在国民经济中的地位举足轻重。',a:'Những năm gần đây, kinh tế số phát triển từng ngày, giữ vị trí hết sức quan trọng trong nền kinh tế quốc dân.',ref:'7-1'}];
const TRANS_RUB=['Đúng nghĩa, không thiếu ý','Dùng đúng thuật ngữ / từ then chốt','Câu tự nhiên trong ngôn ngữ đích','Đúng văn phong (trang trọng / khẩu ngữ) như bản gốc'];

/* TEST XẾP LỚP: 3 câu / cấp, đáp án đúng a:0, phương án cuối luôn 'Không biết' */
const PLACE=[
{lv:1,t:'mc',q:'<span class="han">你好</span> nghĩa là:',o:['Xin chào','Cảm ơn','Tạm biệt','Không biết'],a:0},
{lv:1,t:'mc',q:'Câu nào đúng? (Tôi không có chị gái.)',o:['我没有姐姐。','我不有姐姐。','我没是姐姐。','Không biết'],a:0},
{lv:1,t:'mc',audio:'我明天去学校。',q:'🎧 Nghe và chọn nghĩa đúng',o:['Ngày mai tôi đến trường.','Hôm nay tôi đến trường.','Tôi không đến trường.','Không biết'],a:0,sk:'listening'},
{lv:2,t:'mc',q:'今天比昨天___。',o:['冷','很冷','非常冷','Không biết'],a:0},
{lv:2,t:'mc',q:'<span class="han">因为下雨，___我没去。</span>',o:['所以','但是','如果','Không biết'],a:0},
{lv:2,t:'mc',q:'<span class="han">已经</span> nghĩa là:',o:['đã (rồi)','sẽ','đang','Không biết'],a:0},
{lv:3,t:'mc',q:'Câu nào đúng?',o:['我看完这本书了。','我看这本书完了。','我完看这本书了。','Không biết'],a:0},
{lv:3,t:'mc',q:'我___听懂。',o:['没','不','别','Không biết'],a:0},
{lv:3,t:'mc',audio:'男：你打算怎么去机场？\n女：我打算坐地铁。',q:'🎧 Người nữ ra sân bay bằng gì?',o:['Tàu điện ngầm','Taxi','Xe buýt','Không biết'],a:0,sk:'listening'},
{lv:4,t:'mc',q:'请___门关上。',o:['把','被','让','Không biết'],a:0},
{lv:4,t:'mc',q:'Câu nào đúng?',o:['我没把作业做完。','我把作业没做完。','我把没作业做完。','Không biết'],a:0},
{lv:4,t:'mc',q:'飞机___起飞了。(cất cánh đúng giờ)',o:['准时','及时','同时','Không biết'],a:0},
{lv:5,t:'mc',q:'___天气很冷，他还是去跑步了。',o:['尽管','因为','只要','Không biết'],a:0},
{lv:5,t:'mc',q:'睡眠不足会___健康。',o:['影响','印象','现象','Không biết'],a:0},
{lv:5,t:'mc',q:'Từ gần nghĩa nhất với <span class="han">逐渐</span>:',o:['渐渐','突然','立刻','Không biết'],a:0},
{lv:6,t:'mc',q:'___在家等，不如出去找找。',o:['与其','尽管','即使','Không biết'],a:0},
{lv:6,t:'mc',q:'你___想去哪儿？',o:['究竟','毕竟','竟然','Không biết'],a:0},
{lv:6,t:'mc',q:'<span class="han">半途而废</span> nghĩa là:',o:['bỏ dở giữa chừng','một công đôi việc','thay đổi từng ngày','Không biết'],a:0},
{lv:7,t:'mc',q:'___目前情况，会议延期举行。',o:['鉴于','关于','至于','Không biết'],a:0},
{lv:7,t:'mc',q:'Trong văn bản trang trọng, <span class="han">这个政策</span> nên viết là:',o:['该政策','那政策','每政策','Không biết'],a:0},
{lv:7,t:'mc',q:'他___成功，是因为他从不放弃。',o:['之所以','所以','因此','Không biết'],a:0}];
