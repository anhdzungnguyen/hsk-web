/* =====================================================================
   DỮ LIỆU NỀN: cấp độ, chuẩn HSK 3.0, module Nhập môn
   ===================================================================== */
const LEVELS=[
{id:0,name:'Nhập môn',stage:'Nhập môn'},
{id:1,name:'Cấp 1',stage:'Sơ cấp'},{id:2,name:'Cấp 2',stage:'Sơ cấp'},{id:3,name:'Cấp 3',stage:'Sơ cấp'},
{id:4,name:'Cấp 4',stage:'Trung cấp'},{id:5,name:'Cấp 5',stage:'Trung cấp'},{id:6,name:'Cấp 6',stage:'Trung cấp'},
{id:7,name:'Cấp 7–9',stage:'Cao cấp'}];

// [cấp, âm tiết, chữ Hán, từ vựng, điểm ngữ pháp, chữ viết tay] — số lũy kế (GF 0025—2021, cần đối chiếu văn bản gốc)
const STD=[['1',269,300,500,48,100],['2',468,600,1272,129,200],['3',608,900,2245,210,300],['4',724,1200,3245,286,400],['5',822,1500,4316,357,500],['6',908,1800,5456,424,600],['7–9',1110,3000,11092,572,1200]];

const TONES=[
[1,'ā','55','Cao và bằng, giữ giọng đều. Gần thanh ngang tiếng Việt nhưng cao hơn rõ rệt.','妈','mā','mẹ'],
[2,'á','35','Đi lên từ giữa lên cao. Gần thanh sắc nhưng lên từ từ, không gắt.','麻','má','cây gai'],
[3,'ǎ','214','Xuống thấp rồi lên. Khi nói liền thường chỉ đọc nửa đầu (thấp, trầm) – gần thanh nặng kéo dài; đọc riêng thì gần thanh hỏi.','马','mǎ','ngựa'],
[4,'à','51','Rơi mạnh, dứt khoát từ cao xuống thấp như khi quát "Đi!". Khác thanh huyền (huyền thấp và êm).','骂','mà','mắng'],
[0,'a','—','Thanh nhẹ: đọc ngắn, nhẹ, không dấu. VD 妈妈 māma, 谢谢 xièxie.','吗','ma','trợ từ hỏi']];

const TONE_DRILL=[['八','bā',1],['拔','bá',2],['把','bǎ',3],['爸','bà',4],['衣','yī',1],['姨','yí',2],['椅','yǐ',3],['意','yì',4],['汤','tāng',1],['糖','táng',2],['躺','tǎng',3],['烫','tàng',4],['书','shū',1],['熟','shú',2],['鼠','shǔ',3],['树','shù',4],['妈','mā',1],['麻','má',2],['马','mǎ',3],['骂','mà',4],['飞','fēi',1],['肥','féi',2],['匪','fěi',3],['费','fèi',4]];

// [ký hiệu, chữ ví dụ, pinyin ví dụ, so sánh tiếng Việt]
const INITIALS=[
['b','八','bā','Gần "p" nhẹ của tiếng Việt, không bật hơi. Đừng đọc thành "b" rung như tiếng Việt.'],
['p','怕','pà','Như b nhưng bật mạnh luồng hơi (đặt tờ giấy trước miệng sẽ thấy giấy rung).'],
['m','妈','mā','Như "m".'],['f','发','fā','Như "ph".'],
['d','大','dà','Gần "t" tiếng Việt (không bật hơi) – không phải "đ".'],
['t','他','tā','Như "th" (bật hơi).'],['n','你','nǐ','Như "n".'],['l','拉','lā','Như "l".'],
['g','哥','gē','Gần "c/k" tiếng Việt, không bật hơi.'],
['k','课','kè','Như g nhưng bật hơi mạnh – không phải "kh".'],
['h','喝','hē','Gần "kh" tiếng Việt (ma sát ở cuống lưỡi), không nhẹ như "h".'],
['j','鸡','jī','Gần "ch" tiếng Việt: mặt lưỡi áp vòm, môi dẹt.'],
['q','七','qī','Như j nhưng bật hơi mạnh.'],
['x','西','xī','Gần "x" tiếng Việt nhưng mặt lưỡi nâng cao, môi dẹt như cười.'],
['zh','知','zhī','Uốn lưỡi, đầu lưỡi chạm vòm cứng – gần "tr" giọng miền Trung, không bật hơi.'],
['ch','吃','chī','Như zh nhưng bật hơi.'],
['sh','是','shì','Uốn lưỡi – gần "s" uốn lưỡi của giọng Trung/Nam.'],
['r','日','rì','Uốn lưỡi như sh nhưng rung dây thanh – gần "r" nhẹ.'],
['z','字','zì','Đầu lưỡi chạm chân răng trên, âm "ts" – không bật hơi.'],
['c','次','cì','Như z nhưng bật hơi: "ts" + hơi.'],
['s','四','sì','Như "x" tiếng Việt.']];

const FINALS=[
['a','八','bā','Như "a".'],['o','波','bō','Gần "ua": bo đọc gần "bua".'],['e','饿','è','Gần "ưa/ơ": môi không tròn, lưỡi lùi sau.'],
['i','衣','yī','Như "i".'],['u','五','wǔ','Như "u".'],['ü','鱼','yú','Môi chúm tròn như "u" nhưng lưỡi đặt như "i" – gần "uy" giữ môi tròn.'],
['ai','爱','ài','Như "ai".'],['ei','累','lèi','Như "ây".'],['ao','好','hǎo','Như "ao".'],['ou','口','kǒu','Như "âu".'],
['an','安','ān','Như "an".'],['en','门','mén','Như "ân".'],['ang','忙','máng','Như "ang".'],['eng','冷','lěng','Như "âng".'],
['ong','红','hóng','Như "ung".'],['er','二','èr','"ơ" + uốn lưỡi.'],
['ia','家','jiā','"i-a" đọc liền.'],['ie','谢','xiè','Như "iê".'],['iao','小','xiǎo','"i-ao" đọc liền.'],['iu','六','liù','Viết tắt của iou – gần "iêu".'],
['ian','天','tiān','Gần "iên" (không đọc "i-an").'],['in','新','xīn','Như "in".'],['iang','想','xiǎng','"i-ang".'],['ing','听','tīng','Gần "inh".'],['iong','熊','xióng','"i-ung".'],
['ua','花','huā','Như "oa".'],['uo','我','wǒ','Như "ua/uô".'],['uai','快','kuài','Như "oai".'],['ui','对','duì','Viết tắt của uei – gần "uây".'],
['uan','晚','wǎn','Như "oan".'],['un','春','chūn','Viết tắt của uen – gần "uân".'],['uang','黄','huáng','Như "oang".'],
['üe','学','xué','"uy-ê": môi tròn rồi mở ra.'],['üan','远','yuǎn','"uy-en".'],['ün','云','yún','Gần "uyn".']];

const PAIRS=[
['zh – z',[['知','zhī'],['资','zī'],['中','zhōng'],['宗','zōng']],'zh: uốn đầu lưỡi lên vòm; z: lưỡi phẳng, chạm chân răng trên.'],
['ch – c',[['吃','chī'],['次','cì'],['出','chū'],['粗','cū']],'Cả hai đều bật hơi; ch uốn lưỡi, c lưỡi phẳng.'],
['sh – s',[['是','shì'],['四','sì'],['山','shān'],['三','sān']],'sh uốn lưỡi; s lưỡi phẳng như "x" tiếng Việt.'],
['j – q – x',[['鸡','jī'],['七','qī'],['西','xī'],['家','jiā'],['前','qián'],['下','xià']],'j không bật hơi, q bật hơi, x là âm xát; cả ba đều mặt lưỡi, môi dẹt.'],
['ü – u',[['女','nǚ'],['努','nǔ'],['绿','lǜ'],['路','lù']],'ü chúm môi nhưng lưỡi đặt như "i"; u lưỡi lùi sau.']];

const SANDHI_Q=[
{t:'mc',q:'不 + 是 đọc thực tế là:',o:['bú shì','bù shì','bū shì','bǔ shì'],a:0,e:'不 đứng trước thanh 4 thì đọc thành thanh 2: bú.',sk:'tones',cat:'Biến điệu'},
{t:'mc',q:'一 + 个 đọc thực tế là:',o:['yí ge','yì ge','yī ge','yǐ ge'],a:0,e:'个 vốn là thanh 4 (gè) nên 一 đọc thành yí.',sk:'tones',cat:'Biến điệu'},
{t:'mc',q:'一 + 天 đọc thực tế là:',o:['yì tiān','yí tiān','yī tiān','yǐ tiān'],a:0,e:'Trước thanh 1, 2, 3 thì 一 đọc thành yì.',sk:'tones',cat:'Biến điệu'},
{t:'mc',q:'你好 khi nói thực tế đọc là:',o:['ní hǎo','nǐ hǎo (giữ nguyên cả hai thanh 3)','nǐ háo','nì hǎo'],a:0,e:'Hai thanh 3 liền nhau: thanh 3 đầu đọc thành thanh 2.',sk:'tones',cat:'Biến điệu'},
{t:'mc',q:'不 + 吃 đọc là:',o:['bù chī','bú chī','bū chī','bǔ chī'],a:0,e:'吃 là thanh 1 nên 不 giữ nguyên bù.',sk:'tones',cat:'Biến điệu'},
{t:'mc',q:'"第一" (thứ nhất) đọc là:',o:['dì-yī','dì-yí','dì-yì','dì-yǐ'],a:0,e:'Số thứ tự, đếm số, đứng cuối từ thì 一 giữ nguyên yī.',sk:'tones',cat:'Biến điệu'}];

const STROKES=[['一','Ngang','横 héng','trái → phải'],['丨','Sổ','竖 shù','trên → dưới'],['丿','Phẩy','撇 piě','phải trên → trái dưới'],['丶','Chấm','点 diǎn','nhấn xuống, hơi chéo'],['㇏','Mác','捺 nà','trái trên → phải dưới'],['㇀','Hất','提 tí','trái dưới → phải trên'],['𠃍','Gập','折 zhé','ngang rồi gập xuống'],['亅','Móc','钩 gōu','sổ xuống rồi móc lên']];
const STROKE_RULES=[['Ngang trước, sổ sau','十'],['Phẩy trước, mác sau','人'],['Trên trước, dưới sau','三'],['Trái trước, phải sau','你'],['Ngoài trước, trong sau','月'],['Vào nhà rồi mới đóng cửa','国'],['Giữa trước, hai bên sau','小']];
const STROKE_Q=[
{t:'mc',q:'Chữ <span class="han">十</span> viết nét nào trước?',o:['Nét ngang','Nét sổ','Hai nét cùng lúc','Tùy ý'],a:0,sk:'writing',cat:'Thứ tự nét'},
{t:'mc',q:'Chữ <span class="han">人</span>: thứ tự đúng là',o:['Phẩy trước, mác sau','Mác trước, phẩy sau'],a:0,keep:true,sk:'writing',cat:'Thứ tự nét'},
{t:'mc',q:'Chữ <span class="han">国</span>: nét ngang đóng đáy khung viết khi nào?',o:['Sau cùng','Đầu tiên','Ngay sau nét sổ trái','Trước phần bên trong'],a:0,sk:'writing',cat:'Thứ tự nét'},
{t:'mc',q:'Chữ <span class="han">小</span>: viết nét nào trước?',o:['Nét móc ở giữa','Chấm bên trái','Chấm bên phải'],a:0,sk:'writing',cat:'Thứ tự nét'},
{t:'mc',q:'Nét <span class="han">丿</span> tên là gì?',o:['Phẩy (撇 piě)','Mác (捺 nà)','Hất (提 tí)','Móc (钩 gōu)'],a:0,sk:'writing',cat:'Thứ tự nét'}];

// [bộ, dạng đầy đủ, Hán Việt, ý nghĩa, ví dụ]
const RADICALS=[['亻','人','nhân','người',['你','他','们','休']],['口','','khẩu','miệng, nói, ăn',['吃','喝','叫','唱']],['氵','水','thủy','nước',['河','海','洗','汉']],['扌','手','thủ','tay, hành động bằng tay',['打','找','拿','推']],['女','','nữ','phụ nữ',['妈','姐','好','她']],['木','','mộc','cây, gỗ',['林','树','桌','校']],['讠','言','ngôn','lời nói',['说','话','语','请']],['忄','心','tâm','tim, cảm xúc, suy nghĩ',['忙','快','怕','懂']],['日','','nhật','mặt trời, thời gian',['明','早','时','晚']],['月','','nguyệt','trăng; (biến thể của 肉) cơ thể',['朋','脑','胖','服']],['艹','草','thảo','cỏ cây',['花','茶','菜','草']],['宀','','miên','mái nhà',['家','字','安','室']],['纟','糸','mịch','sợi tơ',['红','绿','给','经']],['饣','食','thực','ăn uống',['饭','饿','饺','馆']],['辶','','sước','đi lại',['这','远','近','道']],['钅','金','kim','kim loại',['钱','银','错','铁']],['门','','môn','cửa',['问','间','闻','闪']],['土','','thổ','đất',['地','在','场','城']],['灬','火','hỏa','lửa',['热','点','照','熟']],['目','','mục','mắt',['看','眼','睡','睛']]];

const NUMBERS=[['零','líng','0'],['一','yī','1'],['二','èr','2'],['三','sān','3'],['四','sì','4'],['五','wǔ','5'],['六','liù','6'],['七','qī','7'],['八','bā','8'],['九','jiǔ','9'],['十','shí','10']];
const NUM_RULES=[['十一','shíyī','11'],['二十','èrshí','20'],['三十五','sānshíwǔ','35'],['九十九','jiǔshíjiǔ','99'],['一百','yìbǎi','100'],['一百零五','yìbǎi líng wǔ','105'],['一千','yìqiān','1.000'],['一万','yíwàn','10.000'],['十万','shíwàn','100.000']];
const GREET=[['你好！','nǐ hǎo!','Xin chào!'],['您好！','nín hǎo!','Xin chào (kính trọng)'],['早上好！','zǎoshang hǎo!','Chào buổi sáng!'],['谢谢！','xièxie!','Cảm ơn!'],['不客气。','bú kèqi.','Không có gì.'],['对不起。','duìbuqǐ.','Xin lỗi.'],['没关系。','méi guānxi.','Không sao.'],['再见！','zàijiàn!','Tạm biệt!'],['我叫小明。','wǒ jiào Xiǎo Míng.','Tôi tên là Tiểu Minh.'],['你叫什么名字？','nǐ jiào shénme míngzi?','Bạn tên là gì?'],['我是越南人。','wǒ shì Yuènán rén.','Tôi là người Việt Nam.'],['我听不懂。','wǒ tīng bu dǒng.','Tôi nghe không hiểu.'],['请再说一遍。','qǐng zài shuō yí biàn.','Xin nói lại một lần nữa.'],['请说慢一点儿。','qǐng shuō màn yìdiǎnr.','Xin nói chậm một chút.'],['多少钱？','duōshao qián?','Bao nhiêu tiền?'],['洗手间在哪儿？','xǐshǒujiān zài nǎr?','Nhà vệ sinh ở đâu?']];

window.HSK_LESSONS=window.HSK_LESSONS||[];
window.HSK_EXAMS=window.HSK_EXAMS||[];
