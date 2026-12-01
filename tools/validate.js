// Kiểm tra dữ liệu: node tools/validate.js
const fs=require('fs'),path=require('path'),vm=require('vm');
const root=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const files=[...html.matchAll(/<script src="(data\/[^"?]+)/g)].map(m=>m[1]);
const ctx={window:{}};ctx.window=ctx;vm.createContext(ctx);
let code=files.map(f=>fs.readFileSync(path.join(root,f),'utf8')).join('\n;\n');
code+='\n;this.__D={LEVELS,LISTEN,READ,ORDER_X,WRITE,TRANS,PLACE};';
vm.runInContext(code,ctx,{filename:'data'});
const {LEVELS,LISTEN,READ,ORDER_X,WRITE,TRANS,PLACE}=ctx.__D;
const L=ctx.HSK_LESSONS,X=ctx.HSK_EXAMS,errs=[];
const norm=s=>String(s).replace(/[\s，。！？、,.!?]/g,'');
function chkQ(q,where){
  if(!['mc','order','fill','self'].includes(q.t))errs.push(where+': t không hợp lệ '+q.t);
  if(q.t==='mc'&&(!Array.isArray(q.o)||q.a==null||!q.o[q.a]))errs.push(where+': mc thiếu o/a');
  if(q.t==='mc'&&new Set(q.o).size!==q.o.length)errs.push(where+': mc có phương án trùng');
  if(q.t==='order'&&norm(q.w.join(''))!==norm(q.a))errs.push(where+': order w không ghép thành a ('+q.a+')');
  if((q.t==='fill'||q.t==='self')&&!q.a)errs.push(where+': thiếu a');
}
const ids=new Set();
L.forEach(l=>{
  if(ids.has(l.id))errs.push('Trùng id bài '+l.id);ids.add(l.id);
  if(!LEVELS.some(v=>v.id===l.lv))errs.push(l.id+': lv sai');
  (l.words||[]).forEach((w,i)=>{if(w.length<7)errs.push(l.id+' word#'+i+' thiếu trường');});
  (l.ex||[]).forEach((q,i)=>chkQ(q,l.id+' ex#'+i));
});
X.forEach(x=>{
  const sum=x.sections.reduce((s,c)=>s+c.points,0);
  if(sum!==x.total)errs.push(x.id+': tổng points '+sum+' ≠ total '+x.total);
  x.sections.forEach(s=>s.items.forEach((q,i)=>chkQ(q,x.id+' '+s.name+'#'+i)));
});
[...ORDER_X,...WRITE].forEach((q,i)=>chkQ(q,'practice#'+i));
PLACE.forEach((q,i)=>{chkQ(q,'PLACE#'+i);if(q.o[q.o.length-1]!=='Không biết')errs.push('PLACE#'+i+' thiếu "Không biết"');});
for(let lv=1;lv<=7;lv++)if(PLACE.filter(q=>q.lv===lv).length!==3)errs.push('PLACE cấp '+lv+' không đủ 3 câu');
LISTEN.forEach((x,i)=>{if(x.o.length!==4)errs.push('LISTEN#'+i+' cần 4 phương án');});
READ.forEach((x,i)=>x.qs.forEach((q,k)=>{if(q[1].length!==4)errs.push('READ#'+i+' q'+k+' cần 4 phương án');}));
const words=new Set(),byLv={};
L.forEach(l=>(l.words||[]).forEach(w=>{if(words.has(w[0]))errs.push('Từ trùng: '+w[0]+' (bài '+l.id+')');words.add(w[0]);byLv[l.lv]=(byLv[l.lv]||0)+1;}));
// --- Cảnh báo (không chặn) ---
const warns=[];
const strip=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const pyKey=p=>strip(p).replace(/[^a-z]/g,'');
const vparts=s=>String(s||'').toLowerCase().split(/[,;\/()（）]/).map(x=>x.replace(/[.!?…"“”]/g,'').trim()).filter(x=>x.length>=2);
const all=[];L.forEach(l=>(l.words||[]).forEach(w=>all.push({w:w[0],py:w[1],vi:w[2],hv:w[3],ex:w[4],lv:l.lv,id:l.id})));
all.forEach(w=>{
  const parts=w.w.split(/…|\.\.\./).filter(Boolean);
  // câu ví dụ phải chứa từ (động từ ly hợp cho phép tách: mỗi chữ có mặt theo thứ tự)
  if(w.ex&&!parts.every(p=>w.ex.includes(p))){const ch=[...w.w];let pos=-1;const ok=ch.every(c=>{pos=w.ex.indexOf(c,pos+1);return pos>=0;});if(!ok)warns.push(`${w.id} ${w.w}: câu ví dụ không chứa từ`);}
  if(!w.hv&&/\p{Script=Han}/u.test(w.w))warns.push(`${w.id} ${w.w}: thiếu âm Hán Việt`);
  const syl=(w.py.match(/[aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]+/gi)||[]).length,han=[...w.w].filter(c=>/\p{Script=Han}/u.test(c)).length;
  if(han&&!/…|\.\.\./.test(w.w)&&!w.w.endsWith('儿')&&syl&&syl!==han)warns.push(`${w.id} ${w.w} (${w.py}): số âm tiết ${syl} ≠ số chữ ${han}`);
});
// trùng nghĩa hoàn toàn (dễ thành phương án nhiễu đúng – app đã lọc, đây chỉ để biên tập)
const byVi={};all.forEach(w=>vparts(w.vi).forEach(v=>(byVi[v]=byVi[v]||new Set()).add(w.w)));
const dupVi=Object.entries(byVi).filter(([,s])=>s.size>1);
const byPy={};all.forEach(w=>(byPy[pyKey(w.py)]=byPy[pyKey(w.py)]||[]).push(w.w));
const homo=Object.values(byPy).filter(a=>a.length>1);
// chữ Hán lũy kế so với chỉ tiêu STD
const STD=vm.runInContext('typeof STD!=="undefined"?STD:null',ctx);
if(STD){const seen=new Set();const out=[];[...new Set(all.map(w=>w.lv))].sort((a,b)=>a-b).forEach(lv=>{all.filter(w=>w.lv===lv).forEach(w=>[...w.w].forEach(c=>{if(/\p{Script=Han}/u.test(c))seen.add(c);}));const r=STD.find(r=>String(r[0])===String(lv));if(r)out.push(`Cấp ${lv}: ${seen.size} chữ (chỉ tiêu ${r[2]})`);});console.log('Chữ Hán lũy kế: '+out.join(' · '));}
console.log(`Biên tập: ${dupVi.length} nghĩa dùng chung nhiều từ · ${homo.length} nhóm đồng âm (bỏ dấu) – app tự loại khi sinh phương án nhiễu.`);
if(warns.length){console.warn(`CẢNH BÁO (${warns.length}):\n- `+warns.slice(0,40).join('\n- ')+(warns.length>40?`\n- … và ${warns.length-40} cảnh báo khác`:''));}
let cum=0;console.log('Từ theo cấp (lũy kế): '+Object.keys(byLv).sort((a,b)=>a-b).map(k=>{cum+=byLv[k];return (k==='0'?'Nhập môn':'Cấp '+k)+'='+byLv[k]+' ('+cum+')';}).join(' · '));
console.log(`Bài: ${L.length} · Từ: ${words.size} · Nghe: ${LISTEN.length} · Đọc: ${READ.length} · Dịch: ${TRANS.length} · Đề: ${X.length}`);
if(errs.length){console.error('LỖI:\n- '+errs.join('\n- '));process.exit(1);}
console.log('OK – dữ liệu hợp lệ.');
