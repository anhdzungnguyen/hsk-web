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
let cum=0;console.log('Từ theo cấp (lũy kế): '+Object.keys(byLv).sort((a,b)=>a-b).map(k=>{cum+=byLv[k];return (k==='0'?'Nhập môn':'Cấp '+k)+'='+byLv[k]+' ('+cum+')';}).join(' · '));
console.log(`Bài: ${L.length} · Từ: ${words.size} · Nghe: ${LISTEN.length} · Đọc: ${READ.length} · Dịch: ${TRANS.length} · Đề: ${X.length}`);
if(errs.length){console.error('LỖI:\n- '+errs.join('\n- '));process.exit(1);}
console.log('OK – dữ liệu hợp lệ.');
