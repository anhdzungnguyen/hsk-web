// Đối chiếu từ vựng web với danh sách HSK 3.0 chính thức.
// node tools/compare-official.js <thư mục chứa 1.txt 2.txt … 6.txt 7-9.txt> [--json out.json]
const fs=require('fs'),path=require('path'),vm=require('vm');
const root=path.join(__dirname,'..'),dir=process.argv[2];
if(!dir){console.error('Thiếu thư mục danh sách');process.exit(1);}
const LV=['1','2','3','4','5','6','7-9'],lvNum=l=>l==='7-9'?7:+l;
// Chuẩn hóa mục từ: bỏ số đánh dấu nghĩa (面1), tách biến thể 爸爸｜爸, (儿)/（儿） tùy chọn
function forms(raw){
  const out=new Set();
  String(raw).replace(/\d+$/,'').split(/[｜|/、]/).forEach(f=>{
    f=f.trim().replace(/\d+$/,'');if(!f)return;
    const opt=f.match(/[（(]([^）)]+)[）)]/);
    if(opt){out.add(f.replace(/[（(][^）)]+[）)]/g,''));out.add(f.replace(/[（()）]/g,''));}else out.add(f);
  });
  [...out].forEach(f=>{if(f.length>1&&f.endsWith('儿'))out.add(f.slice(0,-1));});   // 面条儿 = 面条, 玩儿 = 玩
  return [...out].filter(Boolean);
}
const OFF={};   // từ → cấp thấp nhất
LV.forEach(l=>{const f=path.join(dir,l+'.txt');if(!fs.existsSync(f))return;
  fs.readFileSync(f,'utf8').split(/\r?\n/).map(s=>s.trim()).filter(Boolean).forEach(r=>forms(r).forEach(w=>{if(!(w in OFF)||OFF[w]>lvNum(l))OFF[w]=lvNum(l);}));});
// Từ của web
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const files=[...html.matchAll(/<script src="(data\/[^"?]+)/g)].map(m=>m[1]);
const ctx={};ctx.window=ctx;vm.createContext(ctx);vm.runInContext(files.map(f=>fs.readFileSync(path.join(root,f),'utf8')).join('\n;\n'),ctx);
const SITE=[];ctx.HSK_LESSONS.forEach(L=>(L.words||[]).forEach(w=>{let k=w[0].replace(/…|\.\.\./g,'');if(!(k in OFF)&&k.length>1&&k.endsWith('儿')&&k.slice(0,-1) in OFF)k=k.slice(0,-1);SITE.push({w:k,raw:w[0],lv:Math.max(1,L.lv),id:L.id});}));
const siteSet=new Set(SITE.map(x=>x.w));
SITE.forEach(x=>siteSet.add(x.w+'儿'));
const rep={};
for(let lv=1;lv<=7;lv++){
  const mine=SITE.filter(x=>x.lv===lv);if(!mine.length)continue;
  const r={total:mine.length,same:0,lower:[],higher:[],none:[]};
  mine.forEach(x=>{const o=OFF[x.w];if(o===undefined)r.none.push(x);else if(o===lv)r.same++;else if(o<lv)r.lower.push(Object.assign({o},x));else r.higher.push(Object.assign({o},x));});
  const offLv=Object.keys(OFF).filter(w=>OFF[w]===lv);
  r.official=offLv.length;r.covered=offLv.filter(w=>siteSet.has(w)).length;
  r.missing=offLv.filter(w=>!siteSet.has(w));
  rep[lv]=r;
}
console.log('Danh sách: '+dir+' · '+Object.keys(OFF).length+' mục từ (sau chuẩn hóa)');
Object.entries(rep).forEach(([lv,r])=>{
  const hi={};r.higher.forEach(x=>hi[x.o]=(hi[x.o]||0)+1);
  console.log(`Cấp ${lv}: ${r.total} từ trên web · đúng cấp ${r.same} (${Math.round(r.same/r.total*100)}%) · thuộc cấp thấp hơn ${r.lower.length} · thuộc cấp cao hơn ${r.higher.length} ${JSON.stringify(hi)} · không có trong danh sách ${r.none.length} || danh sách chính thức cấp ${lv}: ${r.official} từ, web đã có ${r.covered} (${Math.round(r.covered/r.official*100)}%), thiếu ${r.missing.length}`);
});
const j=process.argv.indexOf('--json');
if(j>0)fs.writeFileSync(process.argv[j+1],JSON.stringify(rep,null,1));
