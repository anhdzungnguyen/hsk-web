/* =====================================================================
   BỘ MÁY ỨNG DỤNG — HSK 3.0
   ===================================================================== */
(function(){
'use strict';
const LESSONS=window.HSK_LESSONS, EXAMS=window.HSK_EXAMS;
const KEY='hsk30_v1', DAY=864e5;

/* ---------- Tiện ích ---------- */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tagLang=r=>{if(!r||!r.querySelectorAll)return;if(r.classList&&r.classList.contains('han')&&!r.lang)r.lang='zh-Hans';r.querySelectorAll('.han:not([lang]),.big:not([lang]),.huge:not([lang])').forEach(e=>e.lang='zh-Hans');};
const el=html=>{const t=document.createElement('template');t.innerHTML=html.trim();const e=t.content.firstElementChild;tagLang(e);return e;};
const hsh=s=>{let h=5381;s=String(s);for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return 'h'+h.toString(36)+s.length;};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};
const sample=(a,n)=>shuffle(a).slice(0,n);
const pct=(a,b)=>b?Math.round(a/b*100):0;
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const hz=t=>`<span class="han">${esc(t)}</span>`;
const pyS=t=>`<span class="py">${esc(t)}</span>`;
const spk=(t,slow)=>`<button class="sp" data-say="${esc(t)}"${slow?' data-rate="0.6" title="Nghe chậm"':' title="Nghe"'}>${slow?'🐢':'🔊'}</button>`;
const norm=s=>String(s||'').replace(/[\s，。！？、,.!?“”"：:；;'‘’（）()…—\-]/g,'').toLowerCase();
const stripTone=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const lvName=lv=>(LEVELS.find(l=>l.id===lv)||{name:'?'}).name;
const fmtTime=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),2600);}

/* ---------- Trạng thái ---------- */
const DEF={onb:null,done:{},srs:{},sk:{},err:[],star:{},days:[],exams:[],place:null,nopy:false,tests:[],lstep:{},exam25:false,newd:{d:'',n:0}};
let S;
const fresh=()=>JSON.parse(JSON.stringify(DEF));
try{S=Object.assign(fresh(),JSON.parse(localStorage.getItem(KEY)||'{}'));}catch(e){S=fresh();}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
/* Làm sạch dữ liệu nhập từ ngoài: chỉ giữ khóa/kiểu đã biết, HTML chỉ giữ thẻ định dạng + class */
const HTML_OK=new Set(['SPAN','B','I','U','BR','DIV','SMALL','SUB','SUP','EM','STRONG']);
function cleanHTML(s){
  const t=document.createElement('template');t.innerHTML=String(s??'');
  [...t.content.querySelectorAll('*')].reverse().forEach(n=>{
    if(!HTML_OK.has(n.tagName)){n.replaceWith(document.createTextNode(n.textContent));return;}
    [...n.attributes].forEach(a=>{if(a.name!=='class')n.removeAttribute(a.name);});
  });
  return t.innerHTML;
}
function sanitizeState(d){
  if(!d||typeof d!=='object'||typeof d.done!=='object')throw 0;
  const obj=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{},arr=v=>Array.isArray(v)?v:[],str=v=>v==null?'':String(v),num=v=>Number.isFinite(+v)?+v:0;
  const o=fresh();
  o.onb=d.onb?str(d.onb):null;o.place=d.place==null?null:num(d.place);o.nopy=!!d.nopy;o.exam25=!!d.exam25;
  o.newd={d:str(obj(d.newd).d),n:num(obj(d.newd).n)};
  Object.entries(obj(d.done)).forEach(([k,v])=>{if(v)o.done[str(k)]=true;});
  o.srs={};Object.entries(obj(d.srs)).forEach(([k,v])=>{v=obj(v);o.srs[str(k)]={ef:num(v.ef)||2.5,iv:num(v.iv),reps:num(v.reps),due:num(v.due)};});
  o.sk={};Object.entries(obj(d.sk)).forEach(([k,v])=>{if(SKN[k])o.sk[k]={c:num(obj(v).c),t:num(obj(v).t)};});
  o.star={};Object.keys(obj(d.star)).forEach(k=>o.star[str(k)]=1);
  o.lstep={};Object.entries(obj(d.lstep)).forEach(([k,v])=>{v=obj(v);o.lstep[str(k)]={cur:num(v.cur),max:num(v.max)};});
  o.days=arr(d.days).map(str).filter(x=>/^\d{4}-\d{2}-\d{2}$/.test(x));
  o.tests=arr(d.tests).map(t=>({id:str(obj(t).id),p:num(obj(t).p),d:num(obj(t).d)}));
  o.exams=arr(d.exams).map(x=>{x=obj(x);return {id:str(x.id),title:str(x.title),lv:num(x.lv),date:num(x.date),score:num(x.score),max:num(x.max),pct:num(x.pct),pass:!!x.pass,grade:str(x.grade),secs:arr(x.secs).map(s=>({name:str(obj(s).name),sc:num(obj(s).sc),max:num(obj(s).max),p:num(obj(s).p)}))};});
  o.err=arr(d.err).slice(0,300).map(e=>{e=obj(e);const it=obj(e.it),c={};
    ['t','audio','py','tvi','vi','ref','sk','cat','w'].forEach(k=>{if(it[k]!=null)c[k]=str(it[k]);});
    if(it.q!=null)c.q=cleanHTML(it.q);if(it.e!=null)c.e=cleanHTML(it.e);
    if(Array.isArray(it.o))c.o=it.o.map(str);if(Array.isArray(it.w))c.w=it.w.map(str);if(Array.isArray(it.alts))c.alts=it.alts.map(str);if(Array.isArray(it.rub))c.rub=it.rub.map(str);
    c.a=Array.isArray(it.a)?it.a.map(str):typeof it.a==='number'?it.a:str(it.a);
    if(!['mc','order','fill','self'].includes(c.t))return null;
    return {key:str(e.key),cat:str(e.cat),it:c,your:str(e.your),d:str(e.d)};}).filter(Boolean);
  return o;
}
function markDay(){const d=today();if(!S.days.includes(d)){S.days.push(d);save();}}

/* ---------- Từ điển tổng hợp ---------- */
const WORDS=[],WMAP={};
LESSONS.forEach(L=>(L.words||[]).forEach(w=>{
  if(WMAP[w[0]])return;
  const o={w:w[0],py:w[1],vi:w[2],hv:w[3],ex:w[4],expy:w[5],exvi:w[6],near:w[7],lid:L.id,lv:L.lv};
  WORDS.push(o);WMAP[w[0]]=o;
}));
/* Chỉ mục theo cấp / theo bài: tránh quét toàn bộ WORDS khi sinh câu hỏi */
const WBYLV={},WBYL={};
WORDS.forEach(w=>{(WBYLV[w.lv]=WBYLV[w.lv]||[]).push(w);(WBYL[w.lid]=WBYL[w.lid]||[]).push(w);});

/* ---------- Cấp chính thức theo Đề cương thi HSK 2025 ---------- */
const OFF=window.HSK_OFFICIAL||{lv:{}},OFFLV={},OFFRAW={};
Object.entries(OFF.lv).forEach(([lv,s])=>s.split(' ').forEach(raw=>{
  lv=+lv;const add=f=>{if(f&&!(f in OFFLV)){OFFLV[f]=lv;}};
  const b=raw.replace(/\d+$/,'');
  (OFFRAW[lv]=OFFRAW[lv]||new Set()).add(b);
  if(/[（(]/.test(b)){add(b.replace(/[（(][^）)]*[）)]/g,''));add(b.replace(/[（()）]/g,''));}else add(b);
}));
Object.keys(OFFLV).forEach(f=>{if(f.length>1&&f.endsWith('儿')&&!(f.slice(0,-1) in OFFLV))OFFLV[f.slice(0,-1)]=OFFLV[f];});
const offLv=w=>{w=String(w).replace(/…|\.\.\./g,'');return OFFLV[w]??(w.length>1&&w.endsWith('儿')?OFFLV[w.slice(0,-1)]:undefined);};
const offName=lv=>lv===7?'7–9':String(lv);
function offTag(o){
  if(!OFF.name)return '';
  const ol=offLv(o.w),my=o.lv;
  if(ol===undefined)return `<span class="tag" title="Không có trong danh sách từ của Đề cương thi HSK 2025">Ngoài đề cương</span>`;
  const cls=my===undefined||ol===Math.max(1,my)?'ok':ol>my?'gold':'';
  return `<span class="tag ${cls}" title="Cấp của từ này theo Đề cương thi HSK 2025">HSK 2025 · cấp ${offName(ol)}</span>`;
}
/* Chế độ ôn thi HSK 2025: từ "cốt lõi" của cấp lv = từ có trong đề cương ở cấp ≤ lv; còn lại là "mở rộng" */
const isCore=(w,lv)=>{const o=offLv(w.w);return o!==undefined&&o<=Math.max(1,lv);};
const coreOnly=(ws,lv,strict)=>{if(!S.exam25)return ws;const f=ws.filter(w=>isCore(w,lv));return f.length||strict?f:ws;};
const deckWords=n=>WORDS.filter(w=>offLv(w.w)===n).sort((a,b)=>a.lv-b.lv||cIdx(a.lid)-cIdx(b.lid));
const x25Toggle=()=>`<label class="x25"><input type="checkbox" data-x25 ${S.exam25?'checked':''}><span>🎯 <b>Chế độ ôn thi HSK 2025</b> <span class="mut small">– bài tập, kiểm tra và ôn từ chỉ dùng từ thuộc đề cương thi ở cấp đang học; từ khác thành "Mở rộng" (không bắt buộc).</span></span></label>`;

/* ---------- Lộ trình ---------- */
const COURSE=[];
LEVELS.forEach(lv=>{
  const ls=LESSONS.filter(l=>l.lv===lv.id).sort((a,b)=>a.id.localeCompare(b.id,undefined,{numeric:true}));
  if(!ls.length)return;
  ls.forEach((L,i)=>{
    COURSE.push({kind:'lesson',id:L.id,lv:lv.id,L,title:L.title});
    if(i%2===1&&i<ls.length-1)COURSE.push({kind:'check',id:'chk-'+L.id,lv:lv.id,covers:[ls[i-1],L],title:'Kiểm tra chặng: '+ls[i-1].id+' & '+L.id});
  });
  COURSE.push({kind:'final',id:'fin-'+lv.id,lv:lv.id,covers:ls,title:lv.id===0?'Kiểm tra cuối phần Nhập môn':'Thi chuyển cấp – '+lv.name});
});
const CIDX={};COURSE.forEach((c,i)=>CIDX[c.id]=i);
const cIdx=id=>CIDX[id]??-1;
/* Mục coi là xong nếu đã làm đạt, hoặc thuộc cấp ≤ cấp xếp lớp (không ghi cứng vào S.done) */
const isDone=c=>!!S.done[c.id]||(S.place>0&&c.lv>0&&c.lv<=S.place)||(S.place>0&&c.lv===0);
const unlocked=i=>i<=0||isDone(COURSE[i-1]);
const curItem=()=>COURSE.find((c,i)=>!isDone(c)&&unlocked(i))||null;
function estLevel(){
  let lv=S.place||0;
  COURSE.forEach(c=>{if(c.kind==='final'&&S.done[c.id])lv=Math.max(lv,c.lv);});
  S.exams.forEach(x=>{if(x.pass)lv=Math.max(lv,x.lv);});
  return lv;
}

/* ---------- Phát âm (Web Speech API) ---------- */
let VOICE=null,warned=false;
function pickVoice(){
  if(!('speechSynthesis' in window))return;
  const vs=speechSynthesis.getVoices();
  VOICE=vs.find(v=>/zh[-_]CN/i.test(v.lang))||vs.find(v=>/^zh/i.test(v.lang))||null;
}
if('speechSynthesis' in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice;}
function say(text,rate){
  if(!('speechSynthesis' in window)){toast('Trình duyệt không hỗ trợ phát âm.');return;}
  const t=String(text).replace(/(男|女)[：:]/g,'');
  speechSynthesis.cancel();
  // Chia câu dài thành nhiều đoạn (một số trình duyệt cắt ngang câu đọc quá dài)
  const parts=[];t.split(/\n+/).forEach(line=>(line.match(/[^。！？；!?;]+[。！？；!?;]?/g)||[]).forEach(s=>{s=s.trim();if(!s)return;if(parts.length&&(parts[parts.length-1]+s).length<40)parts[parts.length-1]+=s;else parts.push(s);}));
  if(!VOICE&&!warned&&speechSynthesis.getVoices().length){warned=true;toast('Máy chưa có giọng đọc tiếng Trung (zh-CN). Hãy cài thêm trong cài đặt giọng nói của hệ điều hành.');}
  parts.forEach(p=>{const u=new SpeechSynthesisUtterance(p);u.lang='zh-CN';u.rate=+rate||0.9;if(VOICE)u.voice=VOICE;speechSynthesis.speak(u);});
}

/* ---------- SRS (kiểu SM-2) ---------- */
/* Thêm từ khi HOÀN THÀNH bài: lượt ôn đầu tiên là ngày mai (vừa học xong, chưa cần ôn) */
const NEW_MAX=40;   // gợi ý tối đa số từ mới mỗi ngày
const newToday=()=>S.newd&&S.newd.d===today()?S.newd.n:0;
function addWords(ws){let k=0;(ws||[]).forEach(w=>{if(!S.srs[w[0]]){S.srs[w[0]]={ef:2.5,iv:0,reps:0,due:Date.now()+DAY};k++;}});S.newd={d:today(),n:newToday()+k};save();return k;}
/* Từ của các cấp đã bỏ qua khi xếp lớp: coi như đã biết, chỉ lấy từ thuộc đề cương 2025 (cấp ≤ maxLv), rải lịch ôn kiểm tra trong ~150 ngày (≤ 25 từ/ngày) */
function knownWords(maxLv){return WORDS.filter(w=>w.lv>0&&!S.srs[w.w]&&isCore(w,maxLv));}
function addKnownWords(maxLv){
  const ws=shuffle(knownWords(maxLv)),days=Math.max(30,Math.min(180,Math.ceil(ws.length/25)));
  ws.forEach((w,i)=>{S.srs[w.w]={ef:2.5,iv:7,reps:2,due:Date.now()+DAY*(1+Math.floor(i*days/ws.length))};});
  save();return ws.length;
}
/* Chỉ chấm cho từ đã có trong lịch ôn – không tự tạo mục mới */
function grade(w,q){
  const s=S.srs[w];if(!s)return;
  if(q===0){s.reps=0;s.iv=0;s.ef=Math.max(1.3,s.ef-0.15);s.due=Date.now()+10*60e3;}
  else{
    s.reps++;
    if(q===1)s.ef=Math.max(1.3,s.ef-0.15);if(q===3)s.ef+=0.15;
    if(s.reps===1)s.iv=1;else if(s.reps===2)s.iv=q===1?2:3;else s.iv=Math.round(s.iv*s.ef*(q===3?1.3:1));
    s.due=Date.now()+s.iv*DAY;
  }
  save();
}
/* Cấp đang học (dùng cho chế độ ôn thi): cấp của mục hiện tại, tối thiểu 1 */
const studyLv=()=>{const c=curItem();return c?Math.max(1,c.lv):9;};
const dueList=()=>{const now=Date.now(),lv=S.exam25?studyLv():0;return Object.keys(S.srs).filter(w=>S.srs[w].due<=now&&WMAP[w]&&(!lv||isCore(WMAP[w],lv)));};
const MASTER_IV=21,SESSION_MAX=50;
const mastered=()=>Object.keys(S.srs).filter(w=>S.srs[w].iv>=MASTER_IV);
const masteredChars=()=>{const s=new Set();mastered().forEach(w=>[...w].forEach(c=>{if(/\p{Script=Han}/u.test(c))s.add(c);}));return s;};

/* ---------- Thống kê kỹ năng + sổ lỗi ---------- */
const SKN={vocab:'Từ vựng',listening:'Nghe',reading:'Đọc',grammar:'Ngữ pháp',writing:'Viết',tones:'Thanh điệu',translation:'Dịch'};
const skillOf=it=>it.sk||(it.audio?'listening':it.w?'vocab':it.t==='fill'?'writing':'grammar');
/* srs: 'review' = chấm SRS đúng/sai · 'lesson' = chỉ hạ khi sai (từ đã có) · 'none' = không đụng SRS */
function record(it,res,srs='lesson'){
  const k=skillOf(it);const s=S.sk[k]||(S.sk[k]={c:0,t:0});s.t++;if(res.ok)s.c++;
  const key=hsh(norm((it.q||'')+'|'+(it.audio||'')+'|'+(it.w||'')+'|'+ansText(it)));
  S.err=S.err.filter(e=>e.key!==key);
  if(!res.ok){
    const c=Object.assign({},it);delete c._rid;
    S.err.unshift({key,cat:it.cat||SKN[k]||'Khác',it:c,your:res.your||'',d:today()});
    if(S.err.length>300)S.err.length=300;
  }
  if(it.w&&S.srs[it.w]){if(srs==='review')grade(it.w,res.ok?2:0);else if(srs==='lesson'&&!res.ok)grade(it.w,0);}
  save();
}

/* ---------- Câu hỏi ---------- */
function prep(it){
  const c=JSON.parse(JSON.stringify(it));
  if(c.t==='mc'&&!c.keep){
    const idx=c.o.map((_,i)=>i);const last=c.o[c.o.length-1]==='Không biết';
    let body=shuffle(last?idx.slice(0,-1):idx);if(last)body.push(idx.length-1);
    c.o=body.map(i=>it.o[i]);c.a=body.indexOf(it.a);
  }
  return c;
}
function ansText(it){
  if(it.t==='mc')return it.o[it.a];
  if(it.t==='fill')return Array.isArray(it.a)?it.a.join(' / '):it.a;
  return it.a;
}
function checkAns(it,your){
  if(it.t==='order')return [it.a,...(it.alts||[])].some(a=>norm(a)===norm(your));
  if(it.t==='fill')return [].concat(it.a).some(a=>norm(a)===norm(your));
  return false;
}
function qHead(it,{slow=true}={}){
  let h='';
  if(it.audio)h+=`<div class="aud"><button class="btn sm" data-say="${esc(it.audio)}">🔊 Nghe</button>${slow?`<button class="btn sm ghost" data-say="${esc(it.audio)}" data-rate="0.6">🐢 Nghe chậm</button>`:''}</div>`;
  if(it.q)h+=`<div class="qt">${it.q}</div>`;
  if(it.t==='order')h+=`<div class="mut">Sắp xếp thành câu: <i>${esc(it.vi||'')}</i></div>`;
  if(it.t==='fill'&&it.vi)h+=`<div class="mut">Nghĩa: <i>${esc(it.vi)}</i></div>`;
  return h;
}
function explainHTML(it){
  let h='';
  if(it.e)h+=`<div style="margin-top:6px">💡 ${it.e}</div>`;
  if(it.audio)h+=`<div class="ex" style="margin-top:8px"><div class="han">${esc(it.audio).replace(/\n/g,'<br>')} ${spk(it.audio)}</div>${it.py?`<div>${pyS(it.py)}</div>`:''}${it.tvi?`<div class="mut">${esc(it.tvi)}</div>`:''}</div>`;
  if(it.ref){const L=LESSONS.find(l=>l.id===it.ref);if(L)h+=`<div class="small" style="margin-top:6px">📖 Ôn lại: <a href="#lesson/${L.id}/xem">Bài ${L.id} – ${esc(L.title)}</a></div>`;}
  return h;
}
function orderUI(box,it,onChange){
  const ans=el('<div class="chips ans han"></div>'),pool=el('<div class="chips han"></div>');
  const picked=[];
  const words=shuffle(it.w.map((w,i)=>({w,i})));
  function draw(){
    ans.innerHTML=picked.length?'':'<span class="mut small">Chạm vào các từ bên dưới theo thứ tự đúng</span>';
    picked.forEach((p,k)=>{const b=el(`<button type="button" class="chip" aria-label="Bỏ ${esc(p.w)}">${esc(p.w)}</button>`);b.onclick=()=>{picked.splice(k,1);draw();};ans.append(b);});
    pool.innerHTML='';
    words.filter(x=>!picked.includes(x)).forEach(x=>{const b=el(`<button type="button" class="chip">${esc(x.w)}</button>`);b.onclick=()=>{picked.push(x);draw();};pool.append(b);});
    onChange&&onChange(picked.map(p=>p.w).join(''),picked.length===words.length);
  }
  box.append(ans,pool);draw();
  return ()=>picked.map(p=>p.w).join('');
}
function selfUI(box,it,done){
  const ta=el('<textarea class="han" placeholder="Viết câu trả lời của bạn…"></textarea>');
  const b=el('<button class="btn">Xem bài mẫu & tự chấm</button>');
  box.append(ta,b);
  b.onclick=()=>{
    b.remove();ta.readOnly=true;
    const m=el(`<div><div class="mut" style="margin-top:8px">Bài mẫu:</div><div class="model han">${esc(it.a)}</div>${it.rub?`<div class="mut">Tiêu chí chấm:</div><ul class="rub">${it.rub.map(r=>`<li>${esc(r)}</li>`).join('')}</ul>`:''}<div class="mut" style="margin-top:8px">Bạn tự đánh giá bài làm:</div><div class="grade"></div></div>`);
    [[0,'Chưa đạt (0%)'],[0.5,'Đạt một phần (50%)'],[0.75,'Khá (75%)'],[1,'Tốt (100%)']].forEach(([v,l])=>{
      const g=el(`<button class="btn ${v>=0.75?'':'gray'} sm">${l}</button>`);g.onclick=()=>done({ok:v>=0.75,score:v,your:ta.value});m.querySelector('.grade').append(g);
    });
    box.append(m);
  };
}
/* Hiển thị một câu ở chế độ luyện tập/kiểm tra (từng câu một) */
function renderQ(it,done,{fb=true}={}){
  const box=el(`<div class="card">${qHead(it,{slow:fb})}</div>`);
  let answered=false;
  const finish=(ok,your,score)=>{
    const res={ok,your,score:score??(ok?1:0)};
    if(!fb){done(res);return;}
    const f=el(`<div class="fb ${ok?'good':'wrong'}"><div class="h">${ok?'✅ Chính xác!':'❌ Chưa đúng.'}</div>${ok?'':`<div>Đáp án đúng: <b class="han">${esc(ansText(it))}</b></div>`}${explainHTML(it)}<div style="margin-top:10px"><button class="btn">Tiếp ›</button></div></div>`);
    f.querySelector('.btn').onclick=()=>done(res);
    box.append(f);f.scrollIntoView({behavior:'smooth',block:'nearest'});
    f.querySelector('.btn').focus({preventScroll:true});
  };
  if(it.t==='mc'){
    it.o.forEach((o,i)=>{
      const b=el(`<button class="opt">${esc(o)}</button>`);
      if(/\p{Script=Han}/u.test(o))b.classList.add('han');
      b.onclick=()=>{
        if(answered)return;answered=true;
        const ok=i===it.a;
        if(fb){$$('.opt',box).forEach((x,k)=>{x.disabled=true;if(k===it.a)x.classList.add('ok');});if(!ok)b.classList.add('bad');}
        else b.classList.add('sel');
        fb?finish(ok,o):setTimeout(()=>finish(ok,o),220);
      };
      box.append(b);
    });
  }else if(it.t==='order'){
    const btn=el('<button class="btn" disabled>Kiểm tra</button>');
    const get=orderUI(box,it,(s,full)=>{btn.disabled=!full;});
    box.append(btn);
    btn.onclick=()=>{if(answered)return;answered=true;btn.remove();$$('.chips',box).forEach(c=>c.style.pointerEvents='none');const y=get();finish(checkAns(it,y),y);};
  }else if(it.t==='fill'){
    const inp=el('<input class="t han" placeholder="Nhập chữ Hán…" autocomplete="off">');
    const btn=el('<button class="btn">Kiểm tra</button>');
    box.append(inp,btn);
    const go=()=>{if(answered||!inp.value.trim())return;answered=true;inp.readOnly=true;btn.remove();finish(checkAns(it,inp.value),inp.value);};
    btn.onclick=go;inp.onkeydown=e=>{if(e.key==='Enter')go();};
    setTimeout(()=>inp.focus({preventScroll:true}),50);
  }else if(it.t==='self'){
    selfUI(box,it,res=>{if(answered)return;answered=true;finish(res.ok,res.your,res.score);});
  }
  if(it.audio&&fb)setTimeout(()=>say(it.audio),350);
  return box;
}
/* Làm lần lượt nhiều câu */
function runQuiz(root,items,{fb=true,rec=true,srs='lesson',title='',onDone}={}){
  items=items.map(prep);let i=0;const results=[];
  const show=()=>{
    if(i>=items.length){markDay();save();onDone&&onDone(results);return;}
    root.innerHTML=`<div class="qwrap"><div class="qhead"><span>${esc(title)}</span><span>Câu ${i+1}/${items.length}</span></div><div class="bar" style="margin-bottom:14px"><i style="width:${pct(i,items.length)}%"></i></div></div>`;
    const it=items[i];
    root.firstChild.append(renderQ(it,res=>{results.push(Object.assign({it},res));if(rec)record(it,res,srs);i++;show();},{fb}));
    window.scrollTo({top:0});
  };
  show();
}
function resultsReview(results){
  const wrong=results.filter(r=>!r.ok);
  if(!wrong.length)return '<p class="mut">Bạn không sai câu nào. Tuyệt vời! 🎉</p>';
  return wrong.map(r=>`<div class="card"><div>${qHead(r.it,{slow:false})}</div><div class="small">Bạn trả lời: <b class="han">${esc(r.your||'—')}</b></div><div class="small">Đáp án: <b class="han">${esc(ansText(r.it))}</b></div>${explainHTML(r.it)}</div>`).join('');
}
function weakHTML(results){
  const wrong=results.filter(r=>!r.ok);if(!wrong.length)return '';
  const words=[...new Set(wrong.map(r=>r.it.w).filter(Boolean))];
  const cats={};wrong.forEach(r=>{const c=r.it.cat||SKN[skillOf(r.it)];cats[c]=(cats[c]||0)+1;});
  const refs=[...new Set(wrong.map(r=>r.it.ref).filter(Boolean))];
  return `<div class="card"><h3 style="margin-top:0">Cần ôn lại</h3>
  ${words.length?`<p>Từ vựng: ${words.map(w=>`<span class="tag red han">${esc(w)}</span>`).join(' ')}</p>`:''}
  <p>Loại lỗi: ${Object.entries(cats).sort((a,b)=>b[1]-a[1]).map(([c,n])=>`<span class="tag">${esc(c)} ×${n}</span>`).join(' ')}</p>
  ${refs.length?`<p>Bài nên xem lại: ${refs.map(id=>{const L=LESSONS.find(l=>l.id===id);return L?`<a class="btn sm ghost" href="#lesson/${id}/xem">${id} · ${esc(L.title)}</a>`:'';}).join(' ')}</p>`:''}</div>`;
}

/* ---------- Sinh câu hỏi từ vựng ---------- */
const TM={a:'āáǎà',e:'ēéěè',i:'īíǐì',o:'ōóǒò',u:'ūúǔù',ü:'ǖǘǚǜ'};
const TREV={};Object.entries(TM).forEach(([b,s])=>[...s].forEach((c,i)=>TREV[c]=[b,i]));
function toneVars(py){
  const ch=[...py],out=new Set();
  ch.forEach((c,p)=>{if(!TREV[c])return;const[b,t]=TREV[c];for(let k=0;k<4;k++)if(k!==t){const v=ch.slice();v[p]=TM[b][k];out.add(v.join(''));}});
  // biến thể kết hợp 2 vị trí
  const pos=ch.map((c,p)=>TREV[c]?p:-1).filter(p=>p>=0);
  if(pos.length>=2){for(let n=0;n<4;n++){const v=ch.slice();pos.forEach(p=>{const[b]=TREV[ch[p]];v[p]=TM[b][Math.random()*4|0];});const s=v.join('');if(s!==py)out.add(s);}}
  out.delete(py);return shuffle([...out]).slice(0,3);
}
/* Loại phương án nhiễu gây hai đáp án đúng: trùng/chứa nghĩa, từ gần nghĩa, đồng âm */
const vparts=s=>String(s||'').toLowerCase().split(/[,;\/()（）]|\s(?:hoặc|=)\s/).map(x=>x.replace(/[.!?…"“”]/g,'').replace(/\s+/g,' ').trim()).filter(x=>x.length>=2);
const VP={};const vpOf=w=>VP[w.w]||(VP[w.w]=vparts(w.vi));
const vOverlap=(a,b)=>{const A=vpOf(a),B=vpOf(b);return A.some(x=>B.some(y=>x===y||(' '+y+' ').includes(' '+x+' ')||(' '+x+' ').includes(' '+y+' ')));};
const pyKey=p=>stripTone(p).replace(/[^a-z]/g,'');
function clash(w,x){
  if(x.w===w.w||x.vi===w.vi||x.py===w.py)return true;
  if(pyKey(x.py)===pyKey(w.py))return true;           // đồng âm (bỏ dấu): 他/她, 是/事/市, 九/酒/久
  if(vOverlap(w,x))return true;                        // 早饭/早餐, 雨/下雨, 害怕/怕
  if((w.near&&w.near.includes(x.w))||(x.near&&x.near.includes(w.w)))return true;
  return false;
}
/* Phương án nhiễu: bốc ngẫu nhiên từ cùng cấp ±1 và chỉ kiểm tra clash() cho ứng viên được bốc (không quét toàn bộ từ điển) */
function distract(w,key,n=3){
  const out=[];
  const tryAdd=x=>{
    if(!x||out.length>=n||out.includes(x)||clash(w,x))return;
    if(out.some(y=>y[key]===x[key]||(key==='w'&&pyKey(y.py)===pyKey(x.py))))return;
    out.push(x);
  };
  const near=[];for(let l=w.lv-1;l<=w.lv+1;l++)if(WBYLV[l])near.push(WBYLV[l]);
  const nTot=near.reduce((s,a)=>s+a.length,0);
  for(let t=0;t<60&&out.length<n&&nTot;t++){let r=Math.random()*nTot|0;for(const a of near){if(r<a.length){tryAdd(a[r]);break;}r-=a.length;}}
  if(out.length<n)for(const x of shuffle(near.flat()))tryAdd(x);
  if(out.length<n)for(const x of shuffle(WORDS))tryAdd(x);
  return out.map(x=>x[key]);
}
function vq(w,mode){
  const base={t:'mc',a:0,w:w.w,sk:'vocab',cat:'Từ vựng',ref:w.lid};
  if(mode==='zh2vi')return Object.assign(base,{q:`<span class="big han">${esc(w.w)}</span>Nghĩa của từ này là?`,o:[w.vi,...distract(w,'vi')]});
  if(mode==='vi2zh')return Object.assign(base,{q:`Chọn chữ Hán có nghĩa: <b>${esc(w.vi)}</b>`,o:[w.w,...distract(w,'w')]});
  if(mode==='audio2zh')return Object.assign(base,{audio:w.w,sk:'listening',q:'🎧 Nghe và chọn chữ đúng',o:[w.w,...distract(w,'w')],py:w.py,tvi:w.vi});
  let tv=toneVars(w.py);if(tv.length<3)tv=tv.concat(distract(w,'py',3-tv.length));
  return Object.assign(base,{sk:'tones',cat:'Pinyin & thanh điệu',q:`<span class="big han">${esc(w.w)}</span>Pinyin đúng là?`,o:[w.py,...tv]});
}
const MODES=['zh2vi','vi2zh','audio2zh','zh2py'];
const genVocab=(ws,n)=>sample(ws,n).map(w=>vq(w,MODES[Math.random()*4|0]));
function genReview(lid){
  const ci=cIdx(lid);
  const lv=(COURSE[ci]||{}).lv||1;
  let prev=WORDS.filter(w=>w.lv<=lv&&cIdx(w.lid)<ci);
  if(S.exam25)prev=prev.filter(w=>isCore(w,lv));
  if(!prev.length)return [];
  const due=prev.filter(w=>S.srs[w.w]&&S.srs[w.w].due<=Date.now());
  const pick=shuffle(due).concat(shuffle(prev.filter(w=>!due.includes(w)))).slice(0,5);
  return pick.map(w=>Object.assign(vq(w,MODES[Math.random()*4|0]),{cat:'Ôn từ bài trước'}));
}
function introEx(m){
  const Q=[];
  if(m==='tones'){sample(TONE_DRILL.map((x,i)=>i),6).forEach(i=>{const g=TONE_DRILL.slice(i-i%4,i-i%4+4);const x=TONE_DRILL[i];Q.push({t:'mc',audio:x[0],q:'🎧 Nghe và chọn pinyin đúng',o:[x[1],...g.filter(y=>y!==x).map(y=>y[1])],a:0,sk:'tones',cat:'Thanh điệu',py:x[1],ref:'0-1'});});}
  if(m==='initials'||m==='finals'){const A=m==='initials'?INITIALS:FINALS;sample(A,5).forEach(x=>Q.push({t:'mc',audio:x[1],q:`🎧 Chữ ${hz(x[1])} có ${m==='initials'?'thanh mẫu':'vận mẫu'} là?`,o:[x[0],...sample(A.filter(y=>y!==x),3).map(y=>y[0])],a:0,sk:'tones',cat:m==='initials'?'Thanh mẫu':'Vận mẫu',py:x[2],e:x[3],ref:m==='initials'?'0-2':'0-3'}));}
  if(m==='pairs'){PAIRS.forEach(p=>{const x=p[1][Math.random()*p[1].length|0];Q.push({t:'mc',audio:x[0],q:`🎧 Cặp ${esc(p[0])}: bạn nghe thấy âm nào?`,o:[x[1],...p[1].filter(y=>y!==x).map(y=>y[1])].slice(0,4),a:0,sk:'tones',cat:'Cặp âm dễ nhầm',e:p[2],ref:'0-4'});});}
  if(m==='sandhi')SANDHI_Q.forEach(q=>Q.push(Object.assign({ref:'0-5'},q)));
  if(m==='strokes')STROKE_Q.forEach(q=>Q.push(Object.assign({ref:'0-6'},q)));
  if(m==='radicals')sample(RADICALS,5).forEach(r=>Q.push({t:'mc',q:`Bộ ${hz(r[0])} (${esc(r[2])}) có nghĩa là?`,o:[r[3],...sample(RADICALS.filter(y=>y!==r),3).map(y=>y[3])],a:0,sk:'vocab',cat:'Bộ thủ',e:'Ví dụ: '+r[4].join(' '),ref:'0-7'}));
  if(m==='numbers'){sample(NUM_RULES,3).forEach(n=>Q.push({t:'mc',q:`${hz(n[0])} là số nào?`,o:[n[2],...sample(NUM_RULES.filter(y=>y!==n),3).map(y=>y[2])],a:0,sk:'vocab',cat:'Số đếm',py:n[1],ref:'0-8'}));}
  if(m==='greet'){sample(GREET,3).forEach(g=>Q.push({t:'mc',audio:g[0],q:`🎧 ${hz(g[0])} nghĩa là?`,o:[g[2],...sample(GREET.filter(y=>y!==g),3).map(y=>y[2])],a:0,sk:'listening',cat:'Giao tiếp',py:g[1],tvi:g[2],ref:'0-8'}));}
  return Q;
}
/* Nguồn câu hỏi của một bài, dạng hàm sinh: bài kiểm tra chặng / thi chuyển cấp chọn mẫu trước rồi mới sinh câu */
function lessonSrc(L,strict){
  const s=[];
  (L.intro||[]).forEach(m=>introEx(m).forEach(q=>s.push(()=>q)));
  (L.ex||[]).forEach(q=>s.push(()=>Object.assign({ref:L.id},q)));
  if(L.words)sample(coreOnly(WBYL[L.id]||[],L.lv,strict),5).forEach(w=>s.push(()=>vq(w,MODES[Math.random()*4|0])));
  return s;
}
const lessonItems=L=>lessonSrc(L).map(f=>f());

/* ---------- Thẻ từ & module Nhập môn ---------- */
function wordCard(w){
  const o=Array.isArray(w)?Object.assign({},WMAP[w[0]]||{w:w[0],py:w[1],vi:w[2],hv:w[3],ex:w[4],expy:w[5],exvi:w[6],near:w[7]}):w;
  return `<div class="card wc"><div class="l"><span class="big han">${esc(o.w)}</span>${spk(o.w)}${spk(o.w,1)}</div><div class="r">
  <div class="sp-between"><div>${pyS(o.py)}</div><button class="star ${S.star[o.w]?'on':''}" data-star="${esc(o.w)}" title="Đánh dấu từ khó">⭐</button></div>
  <div><b>${esc(o.vi)}</b></div><div>${o.hv?`<span class="tag gold">HV: ${esc(o.hv)}</span>`:''}${offTag(o)}${S.exam25&&o.lv!==undefined&&!isCore(o,o.lv)?'<span class="tag" title="Không thuộc đề cương thi ở cấp này – không bắt buộc">Mở rộng</span>':''}</div>
  ${o.near?`<div class="near">↔ ${esc(o.near)}</div>`:''}
  ${o.ex?`<div class="ex"><span class="han">${esc(o.ex)}</span> ${spk(o.ex)}<br>${pyS(o.expy)}<div class="mut">${esc(o.exvi)}</div></div>`:''}</div></div>`;
}
const INTRO_NAMES={tones:'Thanh điệu',initials:'Thanh mẫu',finals:'Vận mẫu',pairs:'Cặp âm dễ nhầm',sandhi:'Biến điệu',strokes:'Nét & thứ tự nét',radicals:'Bộ thủ',numbers:'Số đếm',greet:'Câu giao tiếp'};
function introHTML(m){
  if(m==='tones')return `<h2>🎵 Bốn thanh điệu & thanh nhẹ</h2><div class="note">Tiếng Trung có 4 thanh + thanh nhẹ. Cùng âm "ma" nhưng khác thanh là khác nghĩa hoàn toàn. Số trong ngoặc là độ cao (1 thấp → 5 cao).</div>
  <div class="grid">${TONES.map(t=>`<div class="card"><div class="sp-between"><span class="tag red">${t[0]?'Thanh '+t[0]:'Thanh nhẹ'} · ${t[2]}</span>${spk(t[4])}${spk(t[4],1)}</div><span class="big han">${t[4]}</span>${pyS(t[5])} – ${esc(t[6])}<p class="small">${esc(t[3])}</p></div>`).join('')}</div>
  <p><a class="btn ghost" href="#practice/tones">🎯 Luyện nghe thanh điệu</a></p>`;
  if(m==='initials'||m==='finals'){const A=m==='initials'?INITIALS:FINALS;return `<h2>${m==='initials'?'🔤 21 thanh mẫu (phụ âm đầu)':'🔡 Vận mẫu (vần)'}</h2><div class="note">Bấm 🔊 để nghe chữ ví dụ. Chú ý phần so sánh với tiếng Việt – đó là chỗ người Việt hay đọc sai.</div>
  <div class="grid sm">${A.map(x=>`<div class="card"><div class="sp-between"><b style="font-size:22px;color:var(--pri)">${esc(x[0])}</b>${spk(x[1])}</div><div><span class="han" style="font-size:24px">${x[1]}</span> ${pyS(x[2])}</div><div class="small mut">${esc(x[3])}</div></div>`).join('')}</div>`;}
  if(m==='pairs')return `<h2>⚖️ Cặp âm dễ nhầm</h2>${PAIRS.map(p=>`<div class="card"><h3 style="margin-top:0">${esc(p[0])}</h3><div class="row">${p[1].map(x=>`<span class="tag" style="font-size:16px;padding:4px 10px"><span class="han">${x[0]}</span> ${pyS(x[1])} ${spk(x[0])}</span>`).join('')}</div><p class="small">${esc(p[2])}</p></div>`).join('')}<p><a class="btn ghost" href="#practice/pairs">🎯 Luyện phân biệt</a></p>`;
  if(m==='sandhi')return `<h2>🔁 Quy tắc biến điệu</h2>
  <div class="card"><h3 style="margin-top:0">1. Hai thanh 3 liền nhau</h3><p>Thanh 3 đứng trước thanh 3 đọc thành thanh 2 (pinyin vẫn viết thanh 3).</p><div class="ex"><span class="han">你好</span> nǐ hǎo → đọc <b>ní hǎo</b> ${spk('你好')}</div><div class="ex"><span class="han">很好</span> hěn hǎo → đọc <b>hén hǎo</b> ${spk('很好')}</div></div>
  <div class="card"><h3 style="margin-top:0">2. Biến điệu của 不 (bù)</h3><p>Trước thanh 4 → đọc <b>bú</b>; các trường hợp khác giữ <b>bù</b>.</p><div class="ex"><span class="han">不是</span> bú shì ${spk('不是')} · <span class="han">不吃</span> bù chī ${spk('不吃')}</div></div>
  <div class="card"><h3 style="margin-top:0">3. Biến điệu của 一 (yī)</h3><p>Trước thanh 4 → <b>yí</b>; trước thanh 1, 2, 3 → <b>yì</b>; đếm số, số thứ tự, đứng cuối → giữ <b>yī</b>.</p><div class="ex"><span class="han">一个</span> yí ge ${spk('一个')} · <span class="han">一天</span> yì tiān ${spk('一天')} · <span class="han">第一</span> dì-yī ${spk('第一')}</div></div>`;
  if(m==='strokes')return `<h2>✒️ 8 nét cơ bản</h2><div class="grid xs">${STROKES.map(s=>`<div class="card center"><span class="big han">${s[0]}</span><b>${esc(s[1])}</b><div class="small">${esc(s[2])}</div><div class="small mut">${esc(s[3])}</div></div>`).join('')}</div>
  <h2>📐 Quy tắc thứ tự nét</h2><div class="card">${STROKE_RULES.map((r,i)=>`<div class="item"><div class="ico">${i+1}</div><div class="f">${esc(r[0])}</div><span class="han" style="font-size:28px">${r[1]}</span></div>`).join('')}</div>`;
  if(m==='radicals')return `<h2>🧩 Bộ thủ thường gặp</h2><div class="note">Bộ thủ gợi ý <b>nghĩa</b>, phần còn lại thường gợi ý <b>âm</b>. Kết hợp với âm Hán Việt bạn sẽ nhớ chữ nhanh hơn nhiều.</div>
  <div class="grid sm">${RADICALS.map(r=>`<div class="card"><div class="sp-between"><span class="han" style="font-size:34px">${r[0]}</span>${r[1]?`<span class="tag han">${r[1]}</span>`:''}</div><b>${esc(r[2])}</b> – ${esc(r[3])}<div class="han" style="font-size:20px;margin-top:4px">${r[4].join(' ')}</div></div>`).join('')}</div>`;
  if(m==='numbers')return `<h2>🔢 Số đếm</h2><div class="grid xs">${NUMBERS.map(n=>`<div class="card center"><span class="big han">${n[0]}</span>${pyS(n[1])}<div><b>${n[2]}</b> ${spk(n[0])}</div></div>`).join('')}</div>
  <div class="card"><h3 style="margin-top:0">Ghép số lớn</h3><table>${NUM_RULES.map(n=>`<tr><td class="han" style="font-size:19px">${n[0]}</td><td>${pyS(n[1])}</td><td><b>${n[2]}</b></td><td>${spk(n[0])}</td></tr>`).join('')}</table></div>`;
  if(m==='greet')return `<h2>💬 Câu giao tiếp tối thiểu</h2><div class="card">${GREET.map(g=>`<div class="item"><div class="f"><div class="han" style="font-size:19px">${g[0]}</div>${pyS(g[1])}<div class="mut">${esc(g[2])}</div></div>${spk(g[0])}${spk(g[0],1)}</div>`).join('')}</div>`;
  return '';
}

/* =====================================================================
   CÁC TRANG
   ===================================================================== */
const app=$('#app');
let TIMER=null;
let KEYH=null;   // phím tắt của trang hiện tại (flashcard)
let EXAM=null;   // bài thi đang làm: {hash}
const set=h=>{app.innerHTML=h;tagLang(app);window.scrollTo({top:0});};

function vWelcome(){
  set(`<div class="hero"><h1>Chào mừng bạn đến với HSK 3.0 👋</h1><p>Lộ trình học tiếng Trung cho người Việt – từ pinyin đầu tiên đến cấp 7–9, theo chuẩn HSK 3.0 (GF 0025—2021).</p></div>
  <h2>Bạn đang ở trình độ nào?</h2>
  <div class="grid">
    <a class="card" href="#lesson/0-1" data-onb="new"><div style="font-size:34px">🌱</div><h3>Tôi mới bắt đầu</h3><p class="mut">Học từ con số 0: pinyin, thanh điệu, nét chữ, bộ thủ.</p></a>
    <a class="card" href="#level" data-onb="know"><div style="font-size:34px">🎯</div><h3>Tôi đã biết tiếng Trung</h3><p class="mut">Làm test xếp lớp theo từng cấp (7 câu mỗi cấp, dừng khi chưa đạt) để bỏ qua phần đã biết.</p></a>
  </div>
  <div class="card"><h3 style="margin-top:0">Có gì trong ứng dụng?</h3><ul>
  <li>Lộ trình 8 chặng: Nhập môn → Sơ cấp (1–3) → Trung cấp (4–6) → Cao cấp (7–9).</li>
  <li>Thẻ từ có pinyin, âm Hán Việt, câu ví dụ, phát âm chuẩn.</li>
  <li>Ôn tập ngắt quãng (SRS), sổ lỗi sai tự động, thống kê kỹ năng.</li>
  <li>Luyện nghe – đọc – ghép câu – viết – dịch; thi thử bấm giờ.</li></ul>
  <p class="mut small">Tiến độ lưu trong trình duyệt của bạn. Có thể xuất/nhập dữ liệu ở trang Thống kê.</p></div>`);
}
function vHome(){
  const cur=curItem(),due=dueList().length,doneN=COURSE.filter(isDone).length,lv=estLevel();
  const stages=['Nhập môn','Sơ cấp','Trung cấp','Cao cấp'].map(st=>{const its=COURSE.filter(c=>(LEVELS.find(l=>l.id===c.lv)||{}).stage===st);const d=its.filter(isDone).length;return [st,d,its.length];});
  const streak=calcStreak();
  set(`<div class="hero"><h1>你好！Học tiếp nào 🔥</h1>
  ${cur?`<p>Đang học: <b>${esc(lvName(cur.lv))}</b> · ${esc(cur.title)}</p><a class="btn" href="#lesson/${cur.id}">▶ Tiếp tục học</a>`:`<p>Bạn đã hoàn thành toàn bộ lộ trình hiện có! 🎉</p><a class="btn" href="#exams">📝 Thi thử</a>`}
  ${due?`<a class="btn ghost" href="#review">🔁 Ôn ${due} từ</a>`:''}</div>
  <div class="kpi">
    <div class="card"><div class="mut">Từ cần ôn hôm nay</div><div class="stat">${due}</div></div>
    <div class="card"><div class="mut">Trình độ ước lượng</div><div class="stat">${esc(lvName(lv))}</div></div>
    <div class="card"><div class="mut">Từ đã thuộc</div><div class="stat">${mastered().length}<span class="mut" style="font-size:14px"> / ${Object.keys(S.srs).length}</span></div></div>
    <div class="card"><div class="mut">Chuỗi ngày học</div><div class="stat">${streak} 🔥</div></div>
  </div>
  <div class="card"><div class="sp-between"><b>Tiến độ toàn lộ trình</b><span class="mut">${doneN}/${COURSE.length} mục · ${pct(doneN,COURSE.length)}%</span></div><div class="bar" style="margin:8px 0 14px"><i style="width:${pct(doneN,COURSE.length)}%"></i></div>
  ${stages.map(s=>`<div class="sp-between small"><span>${s[0]}</span><span class="mut">${s[1]}/${s[2]}</span></div><div class="bar" style="height:6px;margin:3px 0 9px"><i style="width:${pct(s[1],s[2])}%"></i></div>`).join('')}</div>
  <h2>Lối tắt</h2>
  <div class="grid sm">
   <a class="card" href="#intro"><div style="font-size:26px">🔤</div><b>Pinyin & chữ Hán</b><div class="mut small">Ôn kiến thức nền</div></a>
   <a class="card" href="#practice/listen"><div style="font-size:26px">🎧</div><b>Luyện nghe</b><div class="mut small">${LISTEN.length} bài</div></a>
   <a class="card" href="#errors"><div style="font-size:26px">📕</div><b>Sổ lỗi sai</b><div class="mut small">${S.err.length} câu</div></a>
   <a class="card" href="#search"><div style="font-size:26px">🔍</div><b>Tra từ</b><div class="mut small">${WORDS.length} từ</div></a>
   <a class="card" href="#level"><div style="font-size:26px">🎯</div><b>Test trình độ</b><div class="mut small">Theo từng cấp</div></a>
   <a class="card" href="#std"><div style="font-size:26px">📋</div><b>Chuẩn HSK 3.0</b><div class="mut small">Chỉ tiêu 9 cấp</div></a>
  </div>`);
}
function calcStreak(){
  const set_=new Set(S.days);let n=0;const d=new Date();
  if(!set_.has(today()))d.setDate(d.getDate()-1);
  for(;;){const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if(set_.has(k)){n++;d.setDate(d.getDate()-1);}else break;}
  return n;
}
function vPath(){
  let h='<h1>🗺️ Lộ trình học</h1><p class="mut">Hoàn thành mục trước để mở mục sau. Mục đang khóa vẫn có thể <b>Xem trước</b> (không tính tiến độ).</p>'+`<div class="card">${x25Toggle()}<p class="small mut" style="margin:8px 0 0">Muốn học thẳng danh sách từ của kỳ thi? Dùng <a href="#deck">📑 Bộ từ HSK 2025 theo cấp</a>.</p></div>`;
  let stage='';
  LEVELS.forEach(lv=>{
    const its=COURSE.map((c,i)=>[c,i]).filter(([c])=>c.lv===lv.id);if(!its.length)return;
    if(lv.stage!==stage){stage=lv.stage;h+=`<div class="stage">${esc(stage)}</div>`;}
    const d=its.filter(([c])=>isDone(c)).length,nL=its.filter(([c])=>c.kind==='lesson').length;
    const wip=nL<=2?' <span class="tag gold">Đang soạn – mới có bài mẫu</span>':'';
    const plc=S.place>0&&lv.id<=S.place?' <span class="tag ok">Đã qua nhờ xếp lớp</span>':'';
    h+=`<div class="card"><div class="sp-between"><h3 style="margin:0">${esc(lv.name)}${wip}${plc}</h3><span class="mut small">${d}/${its.length}</span></div><div class="bar" style="height:6px;margin:8px 0 4px"><i style="width:${pct(d,its.length)}%"></i></div>`;
    const cur=curItem();
    its.forEach(([c,i])=>{
      const ok=isDone(c),un=unlocked(i),isCur=cur&&cur.id===c.id;
      const ic=ok?'✓':!un?'🔒':c.kind==='lesson'?'📖':c.kind==='check'?'✅':'🏁';
      h+=`<div class="item ${un?'':'locked'}"><div class="ico ${ok?'done':isCur?'cur':un?'':'lock'}">${ic}</div><div class="f"><div class="t">${c.kind==='lesson'?esc(c.id)+' · ':''}${esc(c.title)}</div>${c.kind==='lesson'&&c.L.goal?`<div class="mut small">${esc(c.L.goal)}</div>`:''}${c.kind!=='lesson'?`<div class="mut small">Cần đạt ≥80%</div>`:''}</div>
      ${un?`<a class="btn sm ${ok?'gray':''}" href="#lesson/${c.id}">${ok?'Học lại':'Học'}</a>`:c.kind==='lesson'?`<a class="btn sm ghost" href="#lesson/${c.id}/xem">Xem trước</a>`:''}</div>`;
    });
    h+='</div>';
  });
  set(h);
}
function vLesson(id,preview){
  const i=cIdx(id),c=COURSE[i];
  if(!c){set('<div class="card">Không tìm thấy bài. <a href="#path">Về lộ trình</a></div>');return;}
  if(c.kind!=='lesson')return vCheck(c,i);
  const L=c.L,un=unlocked(i);
  if(!un&&!preview){set(`<div class="card center"><div style="font-size:40px">🔒</div><h2>Bài này đang khóa</h2><p class="mut">Hãy hoàn thành mục trước đó: <b>${esc(COURSE[i-1].title)}</b>.</p><a class="btn" href="#lesson/${COURSE[i-1].id}">Đến mục trước</a><a class="btn ghost" href="#lesson/${id}/xem">👀 Xem trước</a></div>`);return;}
  preview=preview&&!un?true:false;
  if(!preview)markDay();
  // Chia bài thành từng bước: Kiến thức → Từ mới → Chữ Hán → Ngữ pháp → Hội thoại → Bài tập
  const items=lessonItems(L),rv=preview?[]:genReview(L.id);
  const steps=[];
  if((L.intro||[]).length||L.explain)steps.push({ico:'📘',name:'Kiến thức',html:()=>(L.intro||[]).map(introHTML).join('')+(L.explain?`<div class="card">${L.explain}</div>`:'')});
  if(L.words)steps.push({ico:'📚',name:'Từ mới',n:L.words.length,html:()=>{
    const ws=L.words.map(w=>WMAP[w[0]]||w),core=S.exam25?ws.filter(w=>w.w&&isCore(w,L.lv)):ws,ext=S.exam25?ws.filter(w=>!core.includes(w)):[];
    const nt=newToday(),warnNew=!preview&&!S.done[L.id]&&nt>=NEW_MAX?`<div class="warn">Hôm nay bạn đã thêm ${nt} từ mới vào lịch ôn. Nên dừng học bài mới và <a href="#review">ôn từ</a> để tránh dồn ${nt}+ từ phải ôn vào ngày mai.</div>`:'';
    return `${warnNew}<p class="mut small">Bấm 🔊 để nghe, 🐢 nghe chậm, ⭐ đánh dấu từ khó. Từ sẽ vào lịch ôn khi bạn làm đạt bài tập.</p>${S.exam25?`<div class="note">🎯 Chế độ ôn thi HSK 2025: <b>${core.length}</b> từ cốt lõi của cấp ${L.lv||1}${ext.length?` · ${ext.length} từ mở rộng (không bắt buộc, ở cuối)`:''}.</div>`:''}<div class="grid">${core.concat(ext).map(wordCard).join('')}</div>`;}});
  if(L.chars)steps.push({ico:'✍️',name:'Chữ Hán',n:L.chars.length,html:()=>`<div class="grid sm">${L.chars.map(ch=>`<div class="card"><div class="sp-between"><span class="big han">${esc(ch[0])}</span>${spk(ch[0])}</div>${pyS(ch[1])} · <span class="tag gold">${esc(ch[2])}</span><div><b>${esc(ch[3])}</b></div><div class="small mut">💡 ${esc(ch[4])}</div></div>`).join('')}</div>`});
  if(L.grammar)steps.push({ico:'📐',name:'Ngữ pháp',n:L.grammar.length,html:()=>L.grammar.map((g,k)=>`<div class="card"><h3 style="margin-top:0">${k+1}. ${g.t}</h3><div>${g.d}</div>${(g.ex||[]).map(e=>`<div class="ex"><span class="han">${esc(e[0])}</span> ${spk(e[0])}<br>${pyS(e[1])}<div class="mut">${esc(e[2])}</div></div>`).join('')}${g.warn?`<div class="warn">⚠️ <b>Lỗi người Việt hay mắc:</b> ${g.warn}</div>`:''}</div>`).join('')});
  if(L.dialog)steps.push({ico:'💬',name:'Hội thoại',html:()=>`<p><button class="btn sm ghost" data-say="${esc(L.dialog.map(d=>d[1]).join('\n'))}">▶ Nghe cả bài</button></p><div class="card">${L.dialog.map(d=>`<div class="item"><span class="tag red" style="min-width:44px;text-align:center">${esc(d[0])}</span><div class="f"><div class="han" style="font-size:18px">${esc(d[1])}</div>${pyS(d[2])}<div class="mut">${esc(d[3])}</div></div>${spk(d[1])}</div>`).join('')}</div>`});
  steps.push({ico:'🎯',name:'Bài tập',n:items.length+rv.length,html:()=>`<div class="card center"><h3 style="margin-top:0">✍️ Bài tập (${items.length+rv.length} câu)</h3><p class="mut">Đạt ≥60% để hoàn thành bài${rv.length?' · có '+rv.length+' câu ôn từ bài trước':''}.</p><button class="btn" id="go">Bắt đầu làm bài</button></div>`});
  const last=steps.length-1;
  const LS=preview?{cur:0,max:0}:(S.lstep[L.id]||(S.lstep[L.id]={cur:0,max:0}));   // xem trước: không lưu bước
  if(S.done[L.id])LS.max=last;
  let cur=Math.min(LS.cur,last);
  set(`<div class="crumb"><a href="#path">Lộ trình</a> › ${esc(lvName(L.lv))}</div><h1>${esc(L.id)} · ${esc(L.title)}</h1>
  ${L.goal?`<p class="mut">🎯 ${esc(L.goal)}</p>`:''}${preview?'<div class="warn">👀 Chế độ xem trước: kết quả bài tập không được tính vào tiến độ.</div>':''}
  <div class="stepper" id="stp" role="tablist" aria-label="Các bước của bài"></div><div id="lsb"></div><div class="stepnav" id="snav"></div>`);
  const show=k=>{
    cur=Math.max(0,Math.min(last,k));LS.cur=cur;LS.max=Math.max(LS.max,cur);if(!preview)save();
    $('#stp').innerHTML=steps.map((st,j)=>`<button type="button" role="tab" aria-selected="${j===cur}" class="${j===cur?'on':''}${j<=LS.max&&j!==cur?' seen':''}" data-step="${j}"><span class="n">${j<=LS.max&&j!==cur?'✓':j+1}</span><span class="l">${st.ico} ${esc(st.name)}${st.n?` <small>${st.n}</small>`:''}</span></button>`).join('');
    $('#lsb').innerHTML=`<h2 style="margin-top:6px">${steps[cur].ico} ${esc(steps[cur].name)} <span class="mut small">· bước ${cur+1}/${steps.length}</span></h2>`+steps[cur].html();
    $('#snav').innerHTML=(cur>0?`<button class="btn gray" data-step="${cur-1}">‹ ${esc(steps[cur-1].name)}</button>`:'<span></span>')+(cur<last?`<button class="btn" data-step="${cur+1}">Tiếp: ${esc(steps[cur+1].name)} ›</button>`:'');
    $$('[data-step]').forEach(b=>b.onclick=()=>{show(+b.dataset.step);$('#stp').scrollIntoView({behavior:'smooth',block:'start'});});
    const on=$('#stp .on');if(on&&on.scrollIntoView)on.scrollIntoView({block:'nearest',inline:'center'});
    const g=$('#go');if(g)g.onclick=start;
  };
  const start=()=>{
    const qs=items.concat(rv);
    runQuiz(app,qs,{title:L.id+' · Bài tập',srs:preview?'none':'lesson',onDone:res=>{
      const c_=res.filter(r=>r.ok).length,p=pct(c_,res.length),pass=p>=60;
      if(pass&&!preview){S.done[L.id]=true;addWords(L.words);save();}
      const nx=COURSE[i+1];
      set(`<div class="qwrap"><div class="card center"><div style="font-size:46px">${pass?'🎉':'💪'}</div><h2>${pass?'Hoàn thành bài!':'Chưa đạt – thử lại nhé'}</h2><div class="stat">${c_}/${res.length} · ${p}%</div><p class="mut">${preview?'Xem trước: không tính tiến độ.':pass?'Bài đã được đánh dấu hoàn thành.':'Cần đạt ≥60%.'}</p>${pass&&!preview&&L.words?`<p class="small mut">Đã thêm ${L.words.length} từ vào lịch ôn – lượt ôn đầu tiên từ ngày mai.</p>`:''}
      ${pass&&nx&&!preview?`<a class="btn" href="#lesson/${nx.id}">Tiếp: ${esc(nx.title)} ›</a>`:''}<a class="btn ghost" href="#lesson/${L.id}${preview?'/xem':''}" data-reload>↻ Học lại bài</a><a class="btn gray" href="#path">Lộ trình</a></div>
      ${weakHTML(res)}<h2>Xem lại câu sai</h2>${resultsReview(res)}</div>`);
    }});
  };
  show(cur);
}
function vCheck(c,i){
  const un=unlocked(i);
  if(!un){set(`<div class="card center"><div style="font-size:40px">🔒</div><h2>${esc(c.title)}</h2><p class="mut">Hoàn thành mục trước để mở bài kiểm tra này.</p><a class="btn" href="#lesson/${COURSE[i-1].id}">Đến mục trước</a></div>`);return;}
  set(`<div class="crumb"><a href="#path">Lộ trình</a> › ${esc(lvName(c.lv))}</div><div class="card center"><div style="font-size:44px">${c.kind==='final'?'🏁':'✅'}</div><h1>${esc(c.title)}</h1>
  <p>Nội dung: ${c.covers.map(L=>`<span class="tag">${esc(L.id)} · ${esc(L.title)}</span>`).join(' ')}</p>
  <p class="mut">Không hiện đáp án trong khi làm. Cần đạt <b>≥80%</b> để đi tiếp.</p><button class="btn" id="go">Bắt đầu</button></div>`);
  $('#go').onclick=()=>{
    const pool=c.covers.flatMap(L=>lessonSrc(L,true));
    const qs=sample(pool,Math.min(pool.length,c.kind==='final'?20:15)).map(f=>f());
    runQuiz(app,qs,{fb:false,title:c.title,onDone:res=>{
      const k=res.filter(r=>r.ok).length,p=pct(k,res.length),pass=p>=80;
      if(pass){S.done[c.id]=true;}
      S.tests.push({id:c.id,p,d:Date.now()});save();
      const nx=COURSE[i+1];
      set(`<div class="qwrap"><div class="card center"><div style="font-size:46px">${pass?'🏆':'📚'}</div><h2>${pass?'Đạt! Bạn có thể đi tiếp.':'Chưa đạt 80%'}</h2><div class="stat">${k}/${res.length} · ${p}%</div>
      ${pass&&nx?`<a class="btn" href="#lesson/${nx.id}">Tiếp: ${esc(nx.title)} ›</a>`:''}${pass&&!nx?'<a class="btn" href="#exams">📝 Thi thử</a>':''}<a class="btn ghost" href="#lesson/${c.id}" data-reload>↻ Làm lại</a><a class="btn gray" href="#path">Lộ trình</a></div>
      ${weakHTML(res)}<h2>Xem lại câu sai</h2>${resultsReview(res)}</div>`);
    }});
  };
}
function vIntro(m){
  if(m&&INTRO_NAMES[m]){
    set(`<div class="crumb"><a href="#intro">Nhập môn</a> › ${esc(INTRO_NAMES[m])}</div>${introHTML(m)}<div class="card center"><button class="btn" id="go">🎯 Luyện tập nhanh</button></div>`);
    $('#go').onclick=()=>runQuiz(app,introEx(m),{title:INTRO_NAMES[m],onDone:res=>{const k=res.filter(r=>r.ok).length;set(`<div class="qwrap"><div class="card center"><h2>Kết quả: ${k}/${res.length}</h2><a class="btn" href="#intro/${m}" data-reload>↻ Làm lại</a><a class="btn gray" href="#intro">Nhập môn</a></div>${resultsReview(res)}</div>`);}});
    return;
  }
  set(`<h1>🔤 Kiến thức Nhập môn</h1><p class="mut">Tra cứu nhanh pinyin, thanh điệu, nét chữ, bộ thủ bất cứ lúc nào.</p><div class="grid sm">${Object.entries(INTRO_NAMES).map(([k,v])=>`<a class="card" href="#intro/${k}"><b>${esc(v)}</b></a>`).join('')}</div>`);
}

/* ---------- Ôn từ (SRS) ---------- */
function vReview(sub){
  const due=dueList(),stars=Object.keys(S.star).filter(w=>WMAP[w]);
  const total=Object.keys(S.srs).length;
  if(sub==='flash'||sub==='star'){
    const list=(sub==='star'?shuffle(stars):shuffle(due)).slice(0,SESSION_MAX);
    if(!list.length){go('review');return;}
    let k=0;const n0=list.length,again=new Set();
    const show=()=>{
      KEYH=null;
      if(k>=list.length){markDay();set(`<div class="qwrap"><div class="card center"><div style="font-size:46px">✨</div><h2>Xong lượt ôn!</h2><p class="mut">Đã ôn ${n0} từ${again.size?` · ${again.size} từ được ôn lại lần 2`:''}.</p>${due.length>SESSION_MAX&&sub!=='star'?`<p class="small mut">Còn ${due.length-n0} từ đến hạn – nghỉ một chút rồi ôn tiếp.</p>`:''}<a class="btn" href="#review">Về trang ôn từ</a></div></div>`);return;}
      const w=WMAP[list[k]];
      set(`<div class="qwrap"><div class="qhead"><span>Thẻ ${k+1}/${list.length}</span><span>Chạm thẻ để lật</span></div><div class="bar" style="margin-bottom:14px"><i style="width:${pct(k,list.length)}%"></i></div>
      <div class="card flash" id="fc"><span class="huge">${esc(w.w)}</span><div class="back" hidden>${pyS(w.py)} ${spk(w.w)}<div style="font-size:20px;margin-top:4px"><b>${esc(w.vi)}</b></div>${w.hv?`<span class="tag gold">HV: ${esc(w.hv)}</span>`:''}${w.ex?`<div class="ex han">${esc(w.ex)}<div class="mut" style="font-family:inherit">${esc(w.exvi)}</div></div>`:''}</div></div>
      <div class="grade center" id="gr" style="justify-content:center"><button class="btn" id="flip">Lật thẻ</button></div></div>`);
      let flipped=false;
      const rate=q=>{if(sub==='flash'||S.srs[w.w])grade(w.w,q);if(q===0&&!again.has(w.w)){again.add(w.w);list.push(w.w);}k++;show();};
      const flip=()=>{if(flipped)return;flipped=true;$('.back').hidden=false;say(w.w);$('#gr').innerHTML='';[[0,'😵 Quên','gray'],[1,'😓 Khó','ghost'],[2,'🙂 Được',''],[3,'😎 Dễ','ok']].forEach(([q,l,c])=>{const b=el(`<button class="btn ${c}" title="Phím ${q+1}">${l} <small class="mut">${q+1}</small></button>`);b.onclick=e=>{e.stopPropagation();rate(q);};$('#gr').append(b);});};
      $('#flip').onclick=flip;$('#fc').onclick=()=>{if(!flipped)flip();};
      KEYH=e=>{if(e.key===' '||e.key==='Enter'){if(!flipped){e.preventDefault();flip();}}else if(flipped&&/^[1-4]$/.test(e.key)){e.preventDefault();rate(+e.key-1);}};
    };
    show();return;
  }
  if(MODES.includes(sub)){
    const lv=studyLv();
    const src=(due.length?due:Object.keys(S.srs)).filter(w=>WMAP[w]&&(!S.exam25||isCore(WMAP[w],lv)));
    if(!src.length){go('review');return;}
    const qs=sample(src,Math.min(12,src.length)).map(w=>vq(WMAP[w],sub));
    runQuiz(app,qs,{title:'Ôn từ',srs:due.length?'review':'lesson',onDone:res=>{const k=res.filter(r=>r.ok).length;set(`<div class="qwrap"><div class="card center"><h2>Kết quả: ${k}/${res.length}</h2><a class="btn" href="#review">Về trang ôn từ</a></div>${resultsReview(res)}</div>`);}});
    return;
  }
  set(`<h1>🔁 Ôn từ – lặp lại ngắt quãng</h1>
  <div class="kpi"><div class="card"><div class="mut">Đến hạn ôn</div><div class="stat">${due.length}</div></div><div class="card"><div class="mut">Đang học</div><div class="stat">${total}</div></div><div class="card"><div class="mut">Đã thuộc (khoảng ôn ≥${MASTER_IV} ngày)</div><div class="stat">${mastered().length}</div></div><div class="card"><div class="mut">Từ khó ⭐</div><div class="stat">${stars.length}</div></div></div>
  ${total?'':'<div class="warn">Bạn chưa có từ nào để ôn. Từ mới được thêm khi bạn hoàn thành bài học (lượt ôn đầu tiên vào ngày hôm sau).</div>'}
  <div class="card"><h3 style="margin-top:0">🃏 Flashcard</h3><p class="mut">Lật thẻ (phím Space) rồi tự đánh giá (phím 1–4): Quên → thẻ quay lại cuối lượt và ôn lại sau 10 phút; Khó / Được / Dễ → giãn dần khoảng cách ôn. Mỗi lượt tối đa ${SESSION_MAX} thẻ.</p>
  <button class="btn" data-go="review/flash" ${due.length?'':'disabled'}>Ôn ${Math.min(due.length,SESSION_MAX)}${due.length>SESSION_MAX?'/'+due.length:''} từ đến hạn</button><button class="btn ghost" data-go="review/star" ${stars.length?'':'disabled'}>⭐ Ôn từ khó (${stars.length})</button></div>
  <div class="card"><h3 style="margin-top:0">📑 Bộ từ HSK 2025 theo cấp</h3><p class="mut">Học thẳng danh sách từ của Đề cương thi HSK 2025: xem thẻ, thêm vào lịch ôn, luyện nhanh.</p><a class="btn ghost" href="#deck">Mở bộ từ</a></div>
  <div class="card">${x25Toggle()}</div>
  <div class="card"><h3 style="margin-top:0">🎯 Ôn theo chế độ</h3><p class="mut">${due.length?'Ưu tiên các từ đến hạn.':'Không có từ đến hạn – luyện ngẫu nhiên từ đã học.'}</p>
  <div class="grid sm">${[['zh2vi','👁️ Nhìn chữ → nghĩa'],['vi2zh','🇻🇳 Nhìn nghĩa → chữ'],['audio2zh','🎧 Nghe → chọn chữ'],['zh2py','🔤 Nhìn chữ → pinyin']].map(([m,l])=>`<button class="btn gray" data-go="review/${m}" ${total?'':'disabled'} style="margin:0">${l}</button>`).join('')}</div></div>`);
}

/* ---------- Bộ từ theo cấp của Đề cương thi HSK 2025 ---------- */
function vDeck(n){
  n=+n;
  if(!(n>=1&&n<=7)){
    set(`<div class="crumb"><a href="#review">Ôn từ</a></div><h1>📑 Bộ từ HSK 2025 theo cấp</h1><p class="mut">Danh sách từ chính thức của Đề cương thi HSK 2025, độc lập với thứ tự bài trong lộ trình – dùng để ôn đúng phạm vi đề thi.</p>
    <div class="grid sm">${[1,2,3,4,5,6,7].map(l=>{const ws=deckWords(l),k=ws.filter(w=>S.srs[w.w]).length,m=ws.filter(w=>S.srs[w.w]&&S.srs[w.w].iv>=MASTER_IV).length;
      return `<a class="card" href="#deck/${l}"><span class="tag ok">HSK 2025 · cấp ${offName(l)}</span><h3 style="margin:8px 0 4px">${ws.length.toLocaleString('vi-VN')} từ</h3><div class="small mut">Đang học ${k} · đã thuộc ${m}</div><div class="bar" style="height:6px;margin-top:8px"><i style="width:${pct(k,ws.length)}%"></i></div></a>`;}).join('')}</div>`);
    return;
  }
  const ws=deckWords(n),fresh_=ws.filter(w=>!S.srs[w.w]),inS=ws.length-fresh_.length;
  let shown=60;
  set(`<div class="crumb"><a href="#deck">Bộ từ HSK 2025</a></div><h1>HSK 2025 · cấp ${offName(n)} <span class="mut" style="font-size:16px">${ws.length.toLocaleString('vi-VN')} từ</span></h1>
  <div class="card"><p style="margin-top:0">Đang trong lịch ôn: <b>${inS}</b>/${ws.length} · chưa học: <b>${fresh_.length}</b></p>
  <button class="btn" id="dq" ${ws.length?'':'disabled'}>🎯 Luyện nhanh 20 câu</button><button class="btn ghost" id="dadd" ${fresh_.length?'':'disabled'}>➕ Thêm ${fresh_.length} từ chưa học vào lịch ôn</button>
  <p class="small mut" style="margin-bottom:0">Từ thêm vào được rải 20 từ/ngày (từ ngày mai) để không dồn lịch ôn.</p></div>
  <div id="dg" class="grid"></div><div class="center" id="dm"></div>`);
  const draw=()=>{$('#dg').innerHTML=ws.slice(0,shown).map(w=>wordCard(w).replace('<div class="r">',`<div class="r"><span class="tag">${esc(lvName(w.lv))} · <a href="#lesson/${w.lid}/xem">${w.lid}</a></span>`)).join('');
    $('#dm').innerHTML=shown<ws.length?`<button class="btn gray" id="more">Xem thêm (${shown}/${ws.length})</button>`:'';const m=$('#more');if(m)m.onclick=()=>{shown+=120;draw();};};
  draw();
  $('#dadd').onclick=()=>{const now=Date.now();shuffle(fresh_).forEach((w,i)=>{S.srs[w.w]={ef:2.5,iv:0,reps:0,due:now+DAY*(1+Math.floor(i/20))};});save();toast(`Đã thêm ${fresh_.length} từ – ${Math.ceil(fresh_.length/20)} ngày, 20 từ/ngày`);vDeck(n);};
  $('#dq').onclick=()=>runQuiz(app,sample(ws,Math.min(20,ws.length)).map(w=>vq(w,MODES[Math.random()*4|0])),{title:'HSK 2025 · cấp '+offName(n),onDone:res=>{const k=res.filter(r=>r.ok).length;set(`<div class="qwrap"><div class="card center"><h2>Kết quả: ${k}/${res.length} · ${pct(k,res.length)}%</h2><a class="btn" href="#deck/${n}" data-reload>Về bộ từ</a></div>${resultsReview(res)}</div>`);}});
}

/* ---------- Luyện tập ---------- */
let LVF='all';
function lvTabs(list,sub){
  const lvs=[...new Set(list.map(x=>x.lv))].sort((a,b)=>a-b);
  return `<div class="tabs">${['all',...lvs].map(l=>`<button class="${String(LVF)===String(l)?'on':''}" data-lvf="${l}" data-sub="${sub}">${l==='all'?'Tất cả':esc(lvName(l))}</button>`).join('')}</div>`;
}
const byLv=list=>LVF==='all'?list:list.filter(x=>String(x.lv)===String(LVF));
function vPractice(sub,arg){
  const back=`<div class="crumb"><a href="#practice">Luyện tập</a></div>`;
  if(sub==='tones'){
    const qs=sample(TONE_DRILL,10).map(x=>({t:'mc',audio:x[0],q:'🎧 Đây là thanh mấy?',o:['Thanh 1 (ˉ)','Thanh 2 (ˊ)','Thanh 3 (ˇ)','Thanh 4 (ˋ)'],a:x[2]-1,keep:true,sk:'tones',cat:'Thanh điệu',py:x[1],e:`${x[0]} = ${x[1]}`}));
    runQuiz(app,qs,{title:'Luyện thanh điệu',onDone:res=>{const k=res.filter(r=>r.ok).length;set(`<div class="qwrap"><div class="card center"><h2>Thanh điệu: ${k}/${res.length}</h2><a class="btn" href="#practice/tones" data-reload>↻ Lượt mới</a><a class="btn gray" href="#practice">Luyện tập</a></div>${resultsReview(res)}</div>`);}});
    return;
  }
  if(sub==='pairs'){
    const qs=[];for(let n=0;n<10;n++)qs.push(introEx('pairs')[n%PAIRS.length]);
    runQuiz(app,shuffle(qs),{title:'Cặp âm dễ nhầm',onDone:res=>{const k=res.filter(r=>r.ok).length;set(`<div class="qwrap"><div class="card center"><h2>Cặp âm: ${k}/${res.length}</h2><a class="btn" href="#practice/pairs" data-reload>↻ Lượt mới</a><a class="btn gray" href="#practice">Luyện tập</a></div>${resultsReview(res)}</div>`);}});
    return;
  }
  if(sub==='listen'){
    if(arg!==undefined&&LISTEN[arg]){
      const x=LISTEN[arg];
      const it={t:'mc',audio:x.zh,q:esc(x.q),o:x.o,a:0,py:x.py,tvi:x.vi,sk:'listening',cat:'Nghe hiểu',ref:x.ref};
      set(back+`<h1>🎧 ${esc(x.k)} · ${esc(lvName(x.lv))}</h1><div class="qwrap" id="qa"></div>`);
      $('#qa').append(renderQ(prep(it),res=>{record(it,res);markDay();const nx=LISTEN.findIndex((y,j)=>j>arg&&(LVF==='all'||String(y.lv)===String(LVF)));go(nx>=0?'practice/listen/'+nx:'practice/listen');}));
      return;
    }
    set(back+`<h1>🎧 Luyện nghe</h1><p class="mut">Có nút nghe chậm. Transcript và bản dịch hiện sau khi trả lời.</p>${lvTabs(LISTEN,'listen')}<div class="card">${byLv(LISTEN).map(x=>{const j=LISTEN.indexOf(x);return `<a class="item" style="text-decoration:none;color:inherit" href="#practice/listen/${j}"><div class="ico">🎧</div><div class="f"><div class="t">${esc(x.q)}</div><div class="mut small">${esc(lvName(x.lv))} · ${esc(x.k)}</div></div><span class="btn sm">Nghe</span></a>`;}).join('')}</div>`);
    return;
  }
  if(sub==='read'){
    if(arg!==undefined&&READ[arg]){
      const x=READ[arg];
      set(back+`<h1>📖 ${esc(x.t)}</h1><div class="card"><div class="sp-between"><span class="tag">${esc(lvName(x.lv))}</span><span>${spk(x.zh)}${spk(x.zh,1)}</span></div><p class="han" style="font-size:19px;line-height:1.9">${esc(x.zh)}</p><details><summary class="mut">Hiện pinyin</summary><p>${pyS(x.py)}</p></details><details><summary class="mut">Hiện bản dịch</summary><p>${esc(x.vi)}</p></details></div><h2>Câu hỏi</h2><div id="qs"></div>`);
      const qs=x.qs.map(q=>({t:'mc',q:esc(q[0]),o:q[1],a:0,sk:'reading',cat:'Đọc hiểu',ref:x.ref}));
      let k=0,ok=0;const box=$('#qs');
      const next=()=>{if(k>=qs.length){box.append(el(`<div class="card center"><h3>Kết quả: ${ok}/${qs.length}</h3><a class="btn" href="#practice/read">Bài đọc khác</a></div>`));markDay();return;}
        const it=prep(qs[k]);box.append(renderQ(it,res=>{record(it,res);if(res.ok)ok++;k++;next();}));};
      next();return;
    }
    set(back+`<h1>📖 Luyện đọc</h1>${lvTabs(READ,'read')}<div class="grid">${byLv(READ).map(x=>`<a class="card" href="#practice/read/${READ.indexOf(x)}"><span class="tag">${esc(lvName(x.lv))}</span><h3>${esc(x.t)}</h3><div class="mut small han">${esc(x.zh.slice(0,40))}…</div></a>`).join('')}</div>`);
    return;
  }
  if(sub==='order'||sub==='write'){
    let pool=sub==='order'?ORDER_X.concat(...LESSONS.map(L=>(L.ex||[]).filter(q=>q.t==='order').map(q=>Object.assign({lv:L.lv,ref:L.id},q)))):WRITE;
    if(arg==='go'){
      const qs=byLv(pool).map(q=>Object.assign({sk:sub==='order'?'grammar':'writing'},q));
      runQuiz(app,sub==='order'?sample(qs,10):qs,{title:sub==='order'?'Ghép câu':'Luyện viết',onDone:res=>{const k=res.filter(r=>r.ok).length;set(`<div class="qwrap"><div class="card center"><h2>Kết quả: ${k}/${res.length}</h2><a class="btn" href="#practice/${sub}/go" data-reload>↻ Lượt mới</a><a class="btn gray" href="#practice">Luyện tập</a></div>${weakHTML(res)}${resultsReview(res)}</div>`);}});
      return;
    }
    set(back+`<h1>${sub==='order'?'🧩 Ghép câu':'✍️ Luyện viết'}</h1><p class="mut">${sub==='order'?'Sắp xếp các từ thành câu đúng trật tự – luyện trật tự định ngữ, trạng ngữ, bổ ngữ.':'Điền chữ, viết câu, viết đoạn và bài luận. Câu tự luận có bài mẫu và tiêu chí để tự chấm.'}</p>${lvTabs(pool,sub)}
    <div class="card"><b>${byLv(pool).length}</b> câu phù hợp. <button class="btn" data-go="practice/${sub}/go" ${byLv(pool).length?'':'disabled'}>Bắt đầu</button></div>
    ${sub==='write'?`<div class="card">${byLv(pool).map(q=>`<div class="item"><span class="tag">${esc(lvName(q.lv))}</span><div class="f small">${q.q}</div><span class="tag ${q.t==='self'?'gold':''}">${q.t==='self'?'Tự luận':'Điền chữ'}</span></div>`).join('')}</div>`:''}`);
    return;
  }
  if(sub==='trans'){
    if(arg==='go'){
      const qs=byLv(TRANS).map(x=>({t:'self',q:`<span class="tag">${esc(x.d)}</span><div class="${x.d.startsWith('Trung')?'han':''}" style="margin-top:6px">${esc(x.q)}</div>`,a:x.a,rub:TRANS_RUB,sk:'translation',cat:'Dịch',ref:x.ref}));
      runQuiz(app,qs,{title:'Luyện dịch',onDone:res=>{const sc=Math.round(res.reduce((s,r)=>s+r.score,0)/res.length*100);set(`<div class="qwrap"><div class="card center"><h2>Điểm tự chấm trung bình: ${sc}%</h2><a class="btn" href="#practice/trans/go" data-reload>↻ Làm lại</a><a class="btn gray" href="#practice">Luyện tập</a></div></div>`);}});
      return;
    }
    set(back+`<h1>🌐 Luyện dịch Trung ↔ Việt</h1><p class="mut">Dành cho cấp 4 trở lên. Viết bản dịch, xem bản mẫu và tự chấm theo tiêu chí:</p><ul>${TRANS_RUB.map(r=>`<li>${esc(r)}</li>`).join('')}</ul>${lvTabs(TRANS,'trans')}<div class="card"><b>${byLv(TRANS).length}</b> câu/đoạn. <button class="btn" data-go="practice/trans/go">Bắt đầu</button></div>`);
    return;
  }
  const P=[['tones','🎵','Thanh điệu','Nghe & nhận diện 4 thanh'],['pairs','⚖️','Cặp âm dễ nhầm','zh/z · ch/c · sh/s · j/q/x · ü/u'],['listen','🎧','Luyện nghe',LISTEN.length+' bài · nghe chậm · transcript'],['read','📖','Luyện đọc',READ.length+' bài đọc có câu hỏi'],['order','🧩','Ghép câu','Luyện trật tự từ'],['write','✍️','Luyện viết','Điền chữ · viết câu · bài luận'],['trans','🌐','Luyện dịch','Trung ↔ Việt, cấp 4+'],['errors','📕','Sổ lỗi sai',S.err.length+' câu sai đã lưu']];
  set(`<h1>✍️ Luyện tập</h1><div class="grid">${P.map(p=>`<a class="card" href="#${p[0]==='errors'?'errors':'practice/'+p[0]}"><div style="font-size:30px">${p[1]}</div><h3 style="margin:6px 0 2px">${p[2]}</h3><div class="mut small">${p[3]}</div></a>`).join('')}</div>`);
}

/* ---------- Sổ lỗi ---------- */
function vErrors(sub){
  if(sub==='redo'){
    const list=S.err.slice(0,15).map(e=>e.it);
    if(!list.length){go('errors');return;}
    runQuiz(app,list,{title:'Làm lại câu sai',onDone:res=>{const k=res.filter(r=>r.ok).length;set(`<div class="qwrap"><div class="card center"><h2>Làm lại: ${k}/${res.length} đúng</h2><p class="mut">Câu làm đúng đã được gỡ khỏi sổ lỗi.</p><a class="btn" href="#errors">Về sổ lỗi</a></div></div>`);}});
    return;
  }
  const g={};S.err.forEach(e=>(g[e.cat]=g[e.cat]||[]).push(e));
  set(`<h1>📕 Sổ lỗi sai</h1><p class="mut">Câu trả lời sai được tự động gom theo loại lỗi. Làm đúng lại sẽ tự gỡ khỏi sổ.</p>
  ${S.err.length?`<div class="card"><button class="btn" data-go="errors/redo">↻ Làm lại ${Math.min(15,S.err.length)} câu sai gần nhất</button><button class="btn gray" id="clr">Xóa sổ lỗi</button></div>`:'<div class="card center"><div style="font-size:40px">🌟</div><p>Chưa có lỗi nào. Hãy học và luyện tập nhé!</p></div>'}
  ${Object.entries(g).sort((a,b)=>b[1].length-a[1].length).map(([c,es])=>`<h2>${esc(c)} <span class="tag red">${es.length}</span></h2>${es.slice(0,20).map(e=>`<div class="card"><div class="small mut">${esc(e.d)}</div><div>${qHead(e.it,{slow:false})}</div><div class="small">Bạn trả lời: <b class="han">${esc(e.your||'—')}</b> · Đáp án: <b class="han">${esc(ansText(e.it))}</b></div>${explainHTML(e.it)}</div>`).join('')}`).join('')}`);
  const c=$('#clr');if(c)c.onclick=()=>{if(confirm('Xóa toàn bộ sổ lỗi?')){S.err=[];save();vErrors();}};
}

/* ---------- Thi thử ---------- */
function examChart(list){
  if(!list.length)return '<p class="mut">Chưa có lịch sử thi.</p>';
  const W=600,H=190,P=30,n=list.length,xs=i=>P+(n===1?(W-2*P)/2:i*(W-2*P)/(n-1)),ys=v=>H-P-(v/100)*(H-2*P);
  let s=`<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Biểu đồ điểm thi">`;
  [0,50,100].forEach(v=>s+=`<line class="grid-l" x1="${P}" x2="${W-P+10}" y1="${ys(v)}" y2="${ys(v)}"/><text x="2" y="${ys(v)+4}">${v}%</text>`);
  s+=`<polyline class="ln" points="${list.map((x,i)=>xs(i)+','+ys(x.pct)).join(' ')}"/>`;
  list.forEach((x,i)=>s+=`<circle cx="${xs(i)}" cy="${ys(x.pct)}" r="5" fill="${x.pass?'var(--ok)':'var(--bad)'}"><title>${esc(x.title)}: ${x.pct}%</title></circle>${n<=12?`<text x="${xs(i)-8}" y="${H-8}">#${i+1}</text>`:''}`);
  return s+'</svg>';
}
function vExams(){
  const card=x=>{const h=S.exams.filter(e=>e.id===x.id);const best=h.length?Math.max(...h.map(e=>e.pct)):null;const mins=Math.round(x.sections.reduce((s,c)=>s+c.time,0)/60);
    return `<a class="card" href="#exam/${x.id}"><span class="tag red">${esc(lvName(x.lv))}</span> <span class="tag ok">Cấu trúc 2025</span><h3>${esc(x.title)}</h3><div class="mut small">${x.sections.map(s=>esc(s.name)+' '+s.n).join(' · ')} · ⏱ ${mins} phút · đề mới mỗi lần</div>${best!==null?`<div class="small" style="margin-top:6px">Tốt nhất: <b>${best}%</b> · ${h.length} lần</div>`:''}</a>`;};
  set(`<h1>📝 Thi thử</h1>
  <h2>🆕 Đề theo cấu trúc HSK 3.0 (Đề cương 2025)</h2><div class="note">Áp dụng từ kỳ thi 13/12/2026. Số câu và thời gian theo cấu trúc đã công bố (cấp 1–3 chia đến từng phần; cấp 4–6 cách chia Nghe/Đọc là ước tính). Câu có tranh trong đề thật được thay bằng dạng tương đương. Thang điểm HSK 3.0 cấp 1–6 <b>chưa công bố</b> – ngưỡng 60% chỉ để tham khảo. Khẩu ngữ (cấp 3–6) thi riêng, chưa có trong ứng dụng.</div>
  <div class="grid">${[1,2,3,4,5,6].map(l=>x25Shell(l)).filter(Boolean).map(card).join('')}</div>
  <h2>Đề cấu trúc cũ (HSK 2.0, rút gọn)</h2><div class="note">Các đề soạn sẵn theo dạng đề HSK 2.0 – vẫn hữu ích để luyện, nhưng <b>không còn đúng cấu trúc thi</b> từ 13/12/2026.</div>
  <div class="grid">${EXAMS.map(x=>{const h=S.exams.filter(e=>e.id===x.id);const best=h.length?Math.max(...h.map(e=>e.pct)):null;const mins=Math.round(x.sections.reduce((s,c)=>s+c.time,0)/60);
  return `<a class="card" href="#exam/${x.id}"><span class="tag red">${esc(lvName(x.lv))}</span><h3>${esc(x.title)}</h3><div class="mut small">${x.sections.map(s=>esc(s.name)).join(' · ')} · ⏱ ${mins} phút</div><div class="small">${esc(x.passText||'')}</div>${best!==null?`<div class="small" style="margin-top:6px">Tốt nhất: <b>${best}%</b> · ${h.length} lần</div>`:''}</a>`;}).join('')}</div>
  <h2>📈 Lịch sử thi</h2><div class="card">${examChart(S.exams)}${S.exams.length?`<div class="tw"><table><tr><th>#</th><th>Đề</th><th>Ngày</th><th>Điểm</th><th>Kết quả</th></tr>${S.exams.map((e,i)=>`<tr><td>${i+1}</td><td>${esc(e.title)}</td><td>${new Date(e.date).toLocaleDateString('vi-VN')}</td><td>${e.score}/${e.max}</td><td>${e.pass?`<span class="tag ok">${esc(e.grade||'Đạt')}</span>`:'<span class="tag red">Chưa đạt</span>'}</td></tr>`).join('')}</table></div>`:''}</div>`);
}
/* ---------- Đề HSK 3.0 (cấu trúc 2025) tự sinh từ ngân hàng câu hỏi ---------- */
const F25=typeof HSK25_FORMAT!=='undefined'?HSK25_FORMAT:{};
const x25Id=lv=>'hsk25-'+lv;
function x25Shell(lv){
  const f=F25[lv];if(!f)return null;
  const secs=f.sections.map(s=>({name:s.name,sk:s.sk,time:s.time,points:100,est:s.est,parts:s.parts,n:s.parts.reduce((a,p)=>a+p.n,0)}));
  const total=secs.length*100;
  return {id:x25Id(lv),lv,f25:true,title:`HSK ${lv} – Đề cấu trúc 2025 (${f.q} câu)`,total,pass:Math.round(total*0.6),passText:`Tham khảo: đạt từ ${Math.round(total*0.6)}/${total} (60%) – thang điểm HSK 3.0 chưa công bố`,
    note:`Mô phỏng phần thi viết HSK ${lv} theo Đề cương 2025: ${f.q} câu, ~${f.min} phút. Mỗi lần thi sinh đề mới từ từ vựng đề cương (cấp ≤ ${lv}) và ngân hàng câu hỏi của ứng dụng.${f.speak?` Khẩu ngữ (${f.speak}) thi riêng – chưa có trong ứng dụng.`:''}`,sections:secs};
}
function x25Build(lv){
  const X=x25Shell(lv),used=new Set();
  const lvw=w=>offLv(w.w);
  const all=WORDS.filter(w=>w.ex&&w.exvi&&lvw(w)!==undefined&&lvw(w)<=lv);
  const top=all.filter(w=>lvw(w)===lv),rest=all.filter(w=>lvw(w)<lv);
  const pickW=(ok=()=>true)=>{for(let t=0;t<200;t++){const src=(Math.random()<0.7&&top.length)||!rest.length?top:rest;const w=src[Math.random()*src.length|0];if(w&&!used.has(w.w)&&ok(w)){used.add(w.w);return w;}}return null;};
  const take=(pool,n)=>{const out=[];for(const x of shuffle(pool)){if(out.length>=n)break;const k=JSON.stringify(x).slice(0,200);if(used.has(k))continue;used.add(k);out.push(x);}return out;};
  const Ls=LESSONS.filter(L=>L.lv===lv||(lv===1&&L.lv===0&&L.ex));
  const lx=Ls.flatMap(L=>(L.ex||[]).map(q=>Object.assign({ref:L.id},q)));
  const lis=LISTEN.filter(x=>x.lv===lv).map(x=>({t:'mc',audio:x.zh,q:esc(x.q),o:x.o,a:0,py:x.py,tvi:x.vi,ref:x.ref,k:x.k}));
  const otherVi=(w,n)=>{const s=new Set([w.exvi]),o=[];for(const x of shuffle(WBYLV[w.lv]||WORDS)){if(o.length>=n)break;if(x.exvi&&!s.has(x.exvi)&&x.w!==w.w){s.add(x.exvi);o.push(x.exvi);}}return o;};
  const blank=(w,rep)=>w.ex.includes(w.w)?w.ex.replace(w.w,rep):null;
  const G={
    lword:()=>{const w=pickW();return w&&{t:'mc',audio:w.w,q:'🎧 Nghe từ, chọn nghĩa đúng',o:[w.vi,...distract(w,'vi')],a:0,py:w.py,tvi:w.vi,ref:w.lid};},
    lsent:()=>{const w=pickW();return w&&{t:'mc',audio:w.ex,q:'🎧 Nghe câu, chọn nghĩa đúng',o:[w.exvi,...otherVi(w,3)],a:0,py:w.expy,tvi:w.exvi,ref:w.lid};},
    rmatch:()=>{const w=pickW();return w&&{t:'mc',q:`<span class="han" style="font-size:19px">${esc(w.ex)}</span><br>Câu này có nghĩa là?`,o:[w.exvi,...otherVi(w,3)],a:0,ref:w.lid};},
    rfill:()=>{const w=pickW(x=>x.ex.includes(x.w));return w&&{t:'mc',q:`<span class="han" style="font-size:19px">${esc(blank(w,'＿＿'))}</span><br>Chọn từ điền vào chỗ trống`,o:[w.w,...distract(w,'w')],a:0,vi:w.exvi,ref:w.lid};},
    wcomp:()=>{const w=pickW(x=>[...x.w].length>=2&&/^\p{Script=Han}+$/u.test(x.w));if(!w)return null;const cs=[...w.w],i=Math.random()*cs.length|0,c=cs[i];
      const o=[c];for(const x of shuffle(WBYLV[w.lv]||WORDS)){if(o.length>=4)break;for(const d of x.w)if(/\p{Script=Han}/u.test(d)&&!o.includes(d)&&!cs.includes(d)){o.push(d);break;}}
      return {t:'mc',q:`Chọn chữ còn thiếu: <span class="han" style="font-size:22px">${esc(cs.map((x,j)=>j===i?'＿':x).join(''))}</span> <span class="py">${esc(w.py)}</span> – ${esc(w.vi)}`,o,a:0,ref:w.lid};},
    wchar:()=>{const w=pickW(x=>x.ex.includes(x.w));return w&&{t:'fill',q:`Viết chữ Hán theo pinyin: <span class="han" style="font-size:19px">${esc(blank(w,'（'+w.py+'）＿＿'))}</span>`,a:w.w,vi:w.exvi,ref:w.lid};},
    wsent:()=>{const w=pickW();return w&&{t:'self',q:`Đặt một câu hoàn chỉnh có dùng từ <span class="han">${esc(w.w)}</span> (${esc(w.py)} – ${esc(w.vi)}).`,a:w.ex,rub:['Dùng đúng từ đã cho','Câu đúng ngữ pháp, đủ ý','Viết đúng chữ Hán'],ref:w.lid};},
  };
  const story=(min)=>{const ws=[];for(let k=0;k<5;k++){const w=pickW();if(w)ws.push(w);}
    return {t:'self',pts:3,q:`Viết đoạn văn <b>≥${min} chữ</b>, dùng đủ các từ: <span class="han">${ws.map(w=>esc(w.w)).join('、')}</span>.`,a:'Gợi ý câu dùng từ:\n'+ws.map(w=>w.ex).join('\n'),rub:['Dùng đủ các từ cho sẵn, đúng nghĩa','Có mở – thân – kết, ý mạch lạc',`Đủ độ dài (≥${min} chữ)`,'Ít lỗi chữ và ngữ pháp']};};
  const essay=(min)=>{const p=take(WRITE.filter(x=>x.t==='self'&&x.lv===lv),1)[0]||take(WRITE.filter(x=>x.t==='self'&&x.lv<lv&&x.lv>=lv-1),1)[0];
    if(p)return Object.assign({},p,{pts:3,q:p.q+` <b>(≥${min} chữ)</b>`});return story(min);};
  const gen=(kind,n,part)=>{
    let out=[];
    if(kind==='ldlg')out=take(lis.filter(x=>x.k!=='Đoạn văn').concat(lx.filter(q=>q.t==='mc'&&q.audio)),n);
    else if(kind==='ltext')out=take(lis.filter(x=>x.k==='Đoạn văn'),n);
    else if(kind==='rq')out=take(lx.filter(q=>q.t==='mc'&&!q.audio),n);
    else if(kind==='word')out=take(ORDER_X.filter(x=>x.lv===lv).concat(lx.filter(q=>q.t==='order')),n);
    else if(kind==='rtext'){for(const R of shuffle(READ.filter(x=>x.lv===lv))){if(out.length>=n)break;
      R.qs.slice(0,n-out.length).forEach((q,j)=>out.push({t:'mc',q:(j===0?`<div class="ex han" style="white-space:pre-wrap;line-height:1.9">${esc(R.zh)}</div>`:'<span class="mut small">(Theo đoạn văn ở câu trên)</span><br>')+esc(q[0]),o:q[1],a:0,ref:R.ref}));}}
    else if(kind==='wstory')out=[story(part.min)];
    else if(kind==='wessay')out=[essay(part.min)];
    const fb={ldlg:'lsent',ltext:'lsent',rq:'rfill',rtext:'rmatch',word:'wsent'}[kind]||kind;
    for(let t=0;out.length<n&&t<n*3;t++){const g=G[fb]&&G[fb]();if(g)out.push(g);}
    return out.map(it=>Object.assign({sk:part.sk},it));
  };
  X.sections.forEach(s=>{s.items=[];s.parts.forEach((p,pi)=>{const its=gen(p.kind,p.n,Object.assign({sk:s.sk},p));if(its[0])its[0].ph=`Phần ${pi+1} · ${p.d}`+(p.sub?` <span class="mut small">(${p.sub})</span>`:'');s.items.push(...its);});
    s.note=s.parts.map((p,pi)=>`P${pi+1}: ${p.n} câu – ${p.d}`).join(' · ')+(s.est?' · (cách chia phần là ước tính)':'');});
  return X;
}
const getExam=id=>EXAMS.find(e=>e.id===id)||(/^hsk25-[1-6]$/.test(id)?x25Shell(+id.slice(6)):null);
function vExam(id){
  const X=getExam(id);
  if(!X){set('<div class="card">Không tìm thấy đề. <a href="#exams">Danh sách đề</a></div>');return;}
  set(`<div class="crumb"><a href="#exams">Thi thử</a></div><div class="card"><span class="tag red">${esc(lvName(X.lv))}</span><h1>${esc(X.title)}</h1>${X.note?`<p class="mut">${esc(X.note)}</p>`:''}
  <div class="tw"><table><tr><th>Phần</th><th>Số câu</th><th>Thời gian</th><th>Điểm</th></tr>${X.sections.map(s=>`<tr><td>${esc(s.name)}</td><td>${s.n||s.items.length}</td><td>${Math.round(s.time/60)} phút</td><td>${s.points}</td></tr>`).join('')}</table></div>
  <p><b>${esc(X.passText||'')}</b></p><div class="warn">Mỗi phần có đồng hồ riêng, hết giờ tự nộp. Đã nộp phần nào thì không quay lại phần đó. Bài nghe phát tối đa 2 lần, không có nghe chậm.</div>
  ${(()=>{const d=loadDraft(X.id);return d?`<div class="note">📝 Bạn có bài làm dở (phần ${d.sec+1}/${X.sections.length}${d.sec<X.sections.length?` · ${d.end>Date.now()?'còn '+fmtTime(Math.ceil((d.end-Date.now())/1000)):'đã hết giờ'}`:' · chờ tự chấm'}). <button class="btn sm" id="resume">▶ Làm tiếp</button></div>`:'';})()}
  <button class="btn" id="go">Bắt đầu thi${loadDraft(X.id)?' (làm lại từ đầu)':''}</button></div>`);
  $('#go').onclick=()=>{
    clearDraft();
    const XX=X.f25?x25Build(X.lv):X;
    const E={X:XX,sec:0,items:XX.sections.map(s=>s.items.map(prep)),ans:XX.sections.map(s=>s.items.map(()=>null))};
    EXAM={hash:location.hash||'#exam/'+X.id};
    examSection(E);
  };
  const r=$('#resume');
  if(r)r.onclick=()=>{const d=loadDraft(X.id);if(!d)return vExam(id);const E={X,sec:d.sec,items:d.items,ans:d.ans};EXAM={hash:location.hash||'#exam/'+X.id};if(E.sec<X.sections.length)examSection(E,d.end);else examSelfGrade(E);};
}
/* Lưu nháp bài thi (tải lại trang / rời trang vẫn làm tiếp được; đồng hồ vẫn chạy theo mốc kết thúc) */
const DRAFT_KEY='hsk30_exam_draft';
function saveDraft(E,end){try{localStorage.setItem(DRAFT_KEY,JSON.stringify({id:E.X.id,sec:E.sec,items:E.items,ans:E.ans,end}));}catch(e){}}
function loadDraft(id){try{const d=JSON.parse(localStorage.getItem(DRAFT_KEY)||'null');const X=getExam(id);
  if(!d||d.id!==id||!X||!Array.isArray(d.items)||!Array.isArray(d.ans)||d.items.length!==X.sections.length||!(d.sec>=0&&d.sec<=X.sections.length))return null;
  d.items.forEach((a,i)=>{if(!Array.isArray(a)||!Array.isArray(d.ans[i])||a.length!==d.ans[i].length||(!X.f25&&a.length!==X.sections[i].items.length))throw 0;});return d;}catch(e){return null;}}
function clearDraft(){try{localStorage.removeItem(DRAFT_KEY);}catch(e){}}
function examSection(E,endAt){
  const s=E.X.sections[E.sec],items=E.items[E.sec],ans=E.ans[E.sec];
  const end=endAt||Date.now()+s.time*1000;   // tính theo mốc kết thúc: không bị chậm khi tab ở nền
  const keep=()=>saveDraft(E,end);keep();
  let left=Math.max(0,Math.ceil((end-Date.now())/1000));
  set(`<div class="timer" id="tm"><span>${esc(E.X.title)} · <b style="font-size:14.5px">${esc(s.name)}</b> (${E.sec+1}/${E.X.sections.length})</span><b id="tl">${fmtTime(left)}</b></div>${s.note?`<div class="note">${esc(s.note)}</div>`:''}<div id="ql"></div><div class="card center"><button class="btn" id="sub">Nộp phần ${esc(s.name)}</button></div>`);
  const ql=$('#ql');
  items.forEach((it,k)=>{
    if(it.ph)ql.append(el(`<h3 class="part">${it.ph}</h3>`));
    const box=el(`<div class="card"><div><span class="qnum">${k+1}</span></div>${it.q?`<div class="qt">${it.q}</div>`:''}</div>`);
    if(it.audio){let plays=2;const b=el(`<button class="btn sm">🔊 Nghe (còn ${plays} lượt)</button>`);b.onclick=()=>{if(plays<=0)return;plays--;say(it.audio);b.textContent=plays?`🔊 Nghe (còn ${plays} lượt)`:'🔇 Hết lượt nghe';if(!plays)b.disabled=true;};box.insertBefore(el('<div class="aud"></div>'),box.children[1]).append(b);}
    if(it.t==='mc')it.o.forEach((o,i)=>{const b=el(`<button class="opt${ans[k]===i?' sel':''}">${esc(o)}</button>`);b.onclick=()=>{ans[k]=i;$$('.opt',box).forEach(x=>x.classList.remove('sel'));b.classList.add('sel');keep();};box.append(b);});
    else if(it.t==='order'){ans[k]=null;box.append(el(`<div class="mut small">Sắp xếp thành câu đúng</div>`));orderUI(box,it,v=>{ans[k]=v;keep();});}
    else if(it.t==='fill'){const i=el('<input class="t han" placeholder="Nhập chữ Hán…">');i.value=ans[k]||'';i.oninput=()=>{ans[k]=i.value;keep();};box.append(i);}
    else if(it.t==='self'){const t=el('<textarea class="han" placeholder="Viết bài làm tại đây…"></textarea>');t.value=ans[k]||'';t.oninput=()=>{ans[k]=t.value;keep();};box.append(t);}
    ql.append(box);
  });
  let sent=false;
  const submit=()=>{if(sent)return;sent=true;clearInterval(TIMER);TIMER=null;E.sec++;if(E.sec<E.X.sections.length)examSection(E);else{saveDraft(E,0);examSelfGrade(E);}};
  $('#sub').onclick=()=>{const miss=ans.filter(a=>a===null||a==='').length;if(confirm(miss?`Còn ${miss} câu chưa làm. Nộp phần này?`:'Nộp phần này? Bạn sẽ không quay lại được.'))submit();};
  clearInterval(TIMER);
  TIMER=setInterval(()=>{left=Math.ceil((end-Date.now())/1000);const t=$('#tl');if(!t){clearInterval(TIMER);return;}t.textContent=fmtTime(Math.max(0,left));if(left<=60)$('#tm').classList.add('low');if(left<=0){toast('Hết giờ – tự động nộp phần '+s.name);submit();}},1000);
}
function examSelfGrade(E){
  const selfs=[];E.X.sections.forEach((s,si)=>E.items[si].forEach((it,k)=>{if(it.t==='self')selfs.push([si,k,it]);}));
  E.self={};
  if(!selfs.length)return examResult(E);
  set(`<h1>🧑‍🏫 Tự chấm phần tự luận</h1><p class="mut">So sánh bài làm với bài mẫu và tiêu chí, rồi chọn mức điểm cho từng câu.</p><div id="sg"></div><div class="card center"><button class="btn" id="fin" disabled>Xem kết quả</button></div>`);
  selfs.forEach(([si,k,it])=>{
    const key=si+'-'+k,box=el(`<div class="card"><span class="tag">${esc(E.X.sections[si].name)} · câu ${k+1}</span><div class="qt">${it.q}</div><div class="mut">Bài của bạn:</div><div class="ex han" style="white-space:pre-wrap">${esc(E.ans[si][k]||'(bỏ trống)')}</div><div class="mut" style="margin-top:8px">Bài mẫu:</div><div class="model han">${esc(it.a)}</div>${it.rub?`<ul class="rub">${it.rub.map(r=>`<li>${esc(r)}</li>`).join('')}</ul>`:''}<div class="grade"></div></div>`);
    [[0,'0%'],[0.5,'50%'],[0.75,'75%'],[1,'100%']].forEach(([v,l])=>{const b=el(`<button class="btn gray sm">${l}</button>`);b.onclick=()=>{E.self[key]=v;$$('.grade .btn',box).forEach(x=>x.classList.add('gray'));b.classList.remove('gray');$('#fin').disabled=Object.keys(E.self).length<selfs.length;};box.querySelector('.grade').append(b);});
    $('#sg').append(box);
  });
  $('#fin').onclick=()=>examResult(E);
}
function examResult(E){
  const X=E.X;let total=0,max=0;const secs=[],rev=[];EXAM=null;clearDraft();
  X.sections.forEach((s,si)=>{
    let got=0,all=0;
    E.items[si].forEach((it,k)=>{
      const a=E.ans[si][k],p=it.pts||1;let sc=0,your='';
      if(it.t==='mc'){sc=a===it.a?1:0;your=a===null?'':it.o[a];}
      else if(it.t==='self'){sc=E.self[si+'-'+k]||0;your=a||'';}
      else{sc=checkAns(it,a||'')?1:0;your=a||'';}
      got+=sc*p;all+=p;
      const res={ok:sc>=0.75,score:sc,your};record(Object.assign({sk:s.sk},it),res,'none');
      if(!res.ok)rev.push(Object.assign({it,sec:s.name},res));
    });
    const v=all?got/all*s.points:0;total+=v;max+=s.points;secs.push({name:s.name,sc:Math.round(v),max:s.points,p:pct(got,all)});
  });
  const p=pct(total,max);let pass,gradeName='';
  if(X.grades){const g=X.grades.slice().sort((a,b)=>a.min-b.min).filter(g=>p>=g.min).pop();pass=!!g;gradeName=g?g.name:'';}else pass=total>=X.pass;
  S.exams.push({id:X.id,title:X.title,lv:X.lv,date:Date.now(),score:Math.round(total),max,pct:p,pass,grade:gradeName||(pass?'Đạt':''),secs});
  markDay();save();
  const weak=secs.filter(s=>s.p<60);
  const refs=[...new Set(rev.map(r=>r.it.ref).filter(Boolean))];
  set(`<div class="qwrap"><div class="card center"><div style="font-size:46px">${pass?'🏆':'📚'}</div><h1>${pass?(gradeName?'Đạt – '+esc(gradeName):'ĐẠT'):'CHƯA ĐẠT'}</h1><div class="stat">${Math.round(total)}/${max} điểm · ${p}%</div><p class="mut">${esc(X.passText||'')}</p></div>
  <div class="card"><h3 style="margin-top:0">Điểm từng phần</h3><div class="tw"><table><tr><th>Phần</th><th>Điểm</th><th>Tỉ lệ</th><th></th></tr>${secs.map(s=>`<tr><td>${esc(s.name)}</td><td>${s.sc}/${s.max}</td><td>${s.p}%</td><td style="width:40%"><div class="bar ${s.p>=60?'ok':''}"><i style="width:${s.p}%"></i></div></td></tr>`).join('')}</table></div>
  ${weak.length?`<div class="warn">Phần yếu (&lt;60%): <b>${weak.map(s=>esc(s.name)).join(', ')}</b></div>`:''}
  ${refs.length?`<p>Bài nên ôn: ${refs.map(id=>{const L=LESSONS.find(l=>l.id===id);return L?`<a class="btn sm ghost" href="#lesson/${id}/xem">${id} · ${esc(L.title)}</a>`:'';}).join(' ')}</p>`:''}
  <a class="btn" href="#exam/${X.id}" data-reload>↻ Thi lại</a><a class="btn gray" href="#exams">Danh sách đề</a></div>
  <h2>Xem lại câu sai (${rev.length})</h2>${rev.map(r=>`<div class="card"><span class="tag">${esc(r.sec)}</span>${qHead(r.it,{slow:false})}<div class="small">Bạn trả lời: <b class="han">${esc(r.your||'—')}</b></div>${r.it.t!=='self'?`<div class="small">Đáp án: <b class="han">${esc(ansText(r.it))}</b></div>`:''}${explainHTML(r.it)}</div>`).join('')||'<p class="mut">Không có câu sai.</p>'}</div>`);
}

/* ---------- Test xếp lớp ---------- */
function vLevel(){
  set(`<div class="card center"><div style="font-size:44px">🎯</div><h1>Test xếp lớp</h1><p>Làm lần lượt từng cấp (1 → 7–9), mỗi cấp ${PLACE_N} câu ngẫu nhiên (ngữ pháp, nghe và từ vựng theo Đề cương thi HSK 2025). Đúng ≥${PLACE_OK}/${PLACE_N} thì lên cấp tiếp theo; chưa đạt thì dừng.</p><p class="mut">Không biết thì chọn "Không biết" – đừng đoán, để kết quả chính xác hơn.</p><button class="btn" id="go">Bắt đầu</button>${S.onb?'':'<button class="btn gray" data-onb="new">Bỏ qua, học từ đầu</button>'}</div>`);
  $('#go').onclick=()=>{
    const all=[],per={};let L=0;
    const runLv=lv=>{
      if(lv>7)return finish();
      const fixed=PLACE.filter(q=>q.lv===lv).map(q=>Object.assign({sk:q.audio?'listening':'grammar',cat:'Test xếp lớp'},q));
      const voc=sample(deckWords(lv),PLACE_N-fixed.length).map(w=>{const q=vq(w,Math.random()<0.5?'zh2vi':'vi2zh');q.o.push('Không biết');return Object.assign(q,{lv,cat:'Test xếp lớp'});});
      runQuiz(app,shuffle(fixed.concat(voc)),{fb:false,rec:false,title:`Test xếp lớp · ${lvName(lv)}`,onDone:res=>{
        all.push(...res);const k=res.filter(r=>r.ok).length;per[lv]=[k,res.length];
        if(k>=Math.min(PLACE_OK,res.length)){L=lv;runLv(lv+1);}else finish();
      }});
    };
    const finish=()=>{const res=all;
      const nk=L?knownWords(L).length:0;
      set(`<div class="qwrap"><div class="card center"><div style="font-size:46px">📊</div><h2>Trình độ ước lượng: ${L?esc(lvName(L)):'Mới bắt đầu'}</h2><p class="mut">Đúng ${res.filter(r=>r.ok).length}/${res.length} câu.</p>
      <table style="max-width:360px;margin:10px auto">${Object.entries(per).map(([lv,[k,t]])=>`<tr><td>${esc(lvName(+lv))}</td><td>${k}/${t}</td><td>${k>=Math.min(PLACE_OK,t)?'✅':'—'}</td></tr>`).join('')}</table>
      ${L&&nk?`<label class="small" style="display:block;margin:10px 0"><input type="checkbox" id="addk" checked> Thêm ${nk} từ thuộc đề cương thi (cấp 1–${L}) vào lịch ôn để kiểm tra lại – rải đều ~${Math.max(30,Math.min(180,Math.ceil(nk/25)))} ngày, ≤25 từ/ngày</label>`:''}
      <button class="btn" id="apply">${L?`Áp dụng: bỏ qua đến hết ${esc(lvName(L))}`:'Bắt đầu từ Nhập môn'}</button><button class="btn gray" id="zero">Học từ đầu</button></div>${resultsReview(res)}</div>`);
      $('#apply').onclick=()=>{const ak=$('#addk');S.place=L;S.onb='placed';let n=0;if(L>0&&ak&&ak.checked)n=addKnownWords(L);save();toast(L?'Đã mở khóa đến hết '+lvName(L)+(n?` · thêm ${n} từ vào lịch ôn`:''):'Bắt đầu từ Nhập môn');go('path');};
      $('#zero').onclick=()=>{S.onb=S.onb||'new';save();go('lesson/0-1');};
    };
    runLv(1);
  };
}
const PLACE_N=7,PLACE_OK=5;

/* ---------- Thống kê ---------- */
function vStats(){
  const sks=Object.entries(SKN).map(([k,n])=>{const s=S.sk[k]||{c:0,t:0};return [k,n,s.c,s.t,pct(s.c,s.t)];});
  const tried=sks.filter(s=>s[3]>=3).sort((a,b)=>a[4]-b[4]);
  const weakest=tried[0];
  set(`<h1>📊 Thống kê</h1>
  <div class="kpi"><div class="card"><div class="mut">Từ đã thuộc</div><div class="stat">${mastered().length}</div></div><div class="card"><div class="mut">Chữ Hán đã thuộc</div><div class="stat">${masteredChars().size}</div></div><div class="card"><div class="mut">Từ đang học</div><div class="stat">${Object.keys(S.srs).length}</div></div><div class="card"><div class="mut">Chuỗi ngày học</div><div class="stat">${calcStreak()} 🔥</div></div><div class="card"><div class="mut">Tổng ngày học</div><div class="stat">${S.days.length}</div></div><div class="card"><div class="mut">Trình độ ước lượng</div><div class="stat" style="font-size:22px">${esc(lvName(estLevel()))}</div></div></div>
  <div class="card"><h3 style="margin-top:0">Tỉ lệ đúng theo kỹ năng</h3>${sks.map(s=>`<div class="sp-between small"><span>${esc(s[1])}</span><span class="mut">${s[2]}/${s[3]} · ${s[3]?s[4]+'%':'—'}</span></div><div class="bar" style="height:7px;margin:3px 0 10px"><i style="width:${s[4]}%"></i></div>`).join('')}
  ${weakest?`<div class="warn">Kỹ năng yếu nhất: <b>${esc(weakest[1])}</b> (${weakest[4]}%). <a href="#practice">Luyện thêm ›</a></div>`:'<p class="mut small">Làm thêm bài tập để xác định kỹ năng yếu nhất.</p>'}</div>
  <div class="card"><h3 style="margin-top:0">📈 Lịch sử thi thử</h3>${examChart(S.exams)}</div>
  <div class="card"><h3 style="margin-top:0">💾 Sao lưu & chuyển máy</h3><p class="mut small">Tiến độ lưu trong trình duyệt này. Xuất dữ liệu để chuyển sang máy khác.</p>
  <button class="btn" id="exp">Xuất dữ liệu</button><button class="btn ghost" id="imp">Nhập dữ liệu</button><button class="btn gray" id="rst">Xóa toàn bộ tiến độ</button><div id="io"></div></div>`);
  $('#exp').onclick=()=>{$('#io').innerHTML=`<textarea readonly id="iot">${esc(JSON.stringify(S))}</textarea><button class="btn sm" id="cp">Sao chép</button><button class="btn sm gray" id="dl">Tải file .json</button>`;$('#iot').select();
    $('#cp').onclick=()=>{navigator.clipboard?.writeText($('#iot').value).then(()=>toast('Đã sao chép'),()=>toast('Hãy tự sao chép nội dung'));};
    $('#dl').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='hsk30-tien-do-'+today()+'.json';a.click();};};
  $('#imp').onclick=()=>{$('#io').innerHTML=`<textarea id="iot" placeholder="Dán dữ liệu JSON đã xuất vào đây"></textarea><button class="btn sm" id="ok">Nhập</button>`;
    $('#ok').onclick=()=>{try{const d=sanitizeState(JSON.parse($('#iot').value));S=d;save();applyPy();toast('Đã nhập dữ liệu');vStats();}catch(e){toast('Dữ liệu không hợp lệ');}};};
  $('#rst').onclick=()=>{if(confirm('Xóa toàn bộ tiến độ? Không thể hoàn tác.')){S=fresh();save();applyPy();go('welcome');}};
}

/* ---------- Tra từ ---------- */
let SEARCH_F=null;   // bộ lọc mở sẵn khi đi từ trang khác
function vSearch(){
  set(`<h1>🔍 Tra từ</h1><input class="t" id="sq" placeholder="Nhập chữ Hán, pinyin (không dấu cũng được), nghĩa tiếng Việt hoặc âm Hán Việt…" autocomplete="off">
  <div class="tabs"><button class="on" data-f="all">Tất cả (${WORDS.length})</button><button data-f="star">⭐ Từ khó</button>${[1,2,3,4,5,6,7].map(l=>`<button data-f="o${l}" title="Từ thuộc cấp ${offName(l)} theo Đề cương thi HSK 2025">HSK 2025 · ${offName(l)}</button>`).join('')}<button data-f="none" title="Không có trong danh sách từ của Đề cương thi HSK 2025">Ngoài đề cương</button></div><div id="sr" class="grid"></div>`);
  let f=SEARCH_F||'all';SEARCH_F=null;
  if(f!=='all')$$('[data-f]').forEach(x=>x.classList.toggle('on',x.dataset.f===f));
  const LIM=120;
  const run=()=>{
    const q=$('#sq').value.trim(),ql=q.toLowerCase(),qs=stripTone(q),qp=qs.replace(/v/g,'u').replace(/[^a-z0-9]/g,'');   // gõ "lv" = "lü"
    let r=f==='star'?WORDS.filter(w=>S.star[w.w]):f==='none'?WORDS.filter(w=>offLv(w.w)===undefined):f[0]==='o'?WORDS.filter(w=>offLv(w.w)===+f.slice(1)):WORDS;
    if(q){
      // Xếp hạng: khớp đúng > bắt đầu bằng > chứa; ưu tiên cấp thấp
      const score=w=>{
        const py=pyKey(w.py),vi=stripTone(w.vi),hv=stripTone(w.hv||''),vs=vparts(vi).map(stripTone);
        if(w.w===q)return 0;
        if(vpOf(w).includes(ql)||(w.hv||'').toLowerCase()===ql)return 1;   // khớp đúng cả dấu tiếng Việt
        if(qp&&py===qp)return 1.5;
        if(vs.includes(qs)||hv===qs)return 2;
        if(w.w.startsWith(q)||(qp&&py.startsWith(qp)))return 3;
        if(vs.some(x=>x.startsWith(qs)))return 4;
        if(w.w.includes(q)||(qp&&py.includes(qp))||vi.includes(qs)||(hv&&hv.includes(qs)))return 5;
        return -1;
      };
      r=r.map(w=>[w,score(w)]).filter(x=>x[1]>=0).sort((a,b)=>a[1]-b[1]||a[0].lv-b[0].lv||a[0].w.length-b[0].w.length).map(x=>x[0]);
    }
    $('#sr').innerHTML=(r.length>LIM?`<p class="mut small" style="grid-column:1/-1">Hiện ${LIM}/${r.length} kết quả – gõ cụ thể hơn để thu hẹp.</p>`:'')+r.slice(0,LIM).map(w=>wordCard(w).replace('<div class="r">',`<div class="r"><span class="tag">${esc(lvName(w.lv))} · <a href="#lesson/${w.lid}/xem">${w.lid}</a></span>`)).join('')||'<p class="mut">Không tìm thấy từ nào.</p>';
  };
  $('#sq').oninput=run;
  $$('[data-f]').forEach(b=>b.onclick=()=>{f=b.dataset.f;$$('[data-f]').forEach(x=>x.classList.toggle('on',x===b));run();});
  run();$('#sq').focus();
}

/* ---------- Chuẩn HSK 3.0 ---------- */
function vStd(){
  set(`<h1>📋 Chuẩn HSK 3.0 (GF 0025—2021)</h1><p class="mut">Chỉ tiêu <b>lũy kế</b> theo "Chuẩn cấp độ trình độ tiếng Trung trong giáo dục tiếng Trung quốc tế". Số liệu soạn theo hiểu biết, <b>cần đối chiếu</b> văn bản gốc / chinesetest.cn.</p>
  <div class="card tw"><table><tr><th>Cấp</th><th>Âm tiết</th><th>Chữ Hán</th><th>Từ vựng</th><th>Ngữ pháp</th><th>Chữ viết tay</th></tr>${STD.map(r=>`<tr><td><b>${r[0]}</b></td>${r.slice(1).map(v=>`<td>${v.toLocaleString('vi-VN')}</td>`).join('')}</tr>`).join('')}</table></div>
  <div class="card"><h3 style="margin-top:0">3 chặng – 9 cấp</h3><ul><li><b>Sơ cấp</b>: cấp 1–3</li><li><b>Trung cấp</b>: cấp 4–6</li><li><b>Cao cấp</b>: cấp 7–9 (thi chung một bài, xếp loại theo điểm)</li></ul>
  <p class="small mut">Ứng dụng hiện có ${WORDS.length} từ, ${LESSONS.length} bài, ${EXAMS.length} đề – đang mở rộng dần.</p></div>
  ${OFF.name?offCoverage():''}`);
}
/* Độ phủ từ vựng so với Đề cương thi HSK 2025 */
function offCoverage(){
  const have=new Set();WORDS.forEach(w=>{const k=w.w.replace(/…|\.\.\./g,'');have.add(k);have.add(k+'儿');if(k.endsWith('儿'))have.add(k.slice(0,-1));});
  let cum=0,cumHave=0;
  const rows=[1,2,3,4,5,6,7].map(l=>{
    const list=[...(OFFRAW[l]||[])];
    const ok=list.filter(b=>[b,b.replace(/[（(][^）)]*[）)]/g,''),b.replace(/[（()）]/g,'')].some(f=>have.has(f)));
    cum+=list.length;cumHave+=ok.length;
    const atLv=WORDS.filter(w=>offLv(w.w)===l&&Math.max(1,w.lv)<=l).length;
    return `<tr><td><b>${offName(l)}</b></td><td>${list.length.toLocaleString('vi-VN')}</td><td>${cum.toLocaleString('vi-VN')}</td><td>${ok.length.toLocaleString('vi-VN')} (${pct(ok.length,list.length)}%)</td><td>${atLv.toLocaleString('vi-VN')}</td><td><a href="#search" data-go="search" data-of="o${l}">Xem</a></td></tr>`;
  });
  return `<h2>📑 Đối chiếu Đề cương thi HSK 2025</h2><div class="note">Đề cương thi HSK công bố 11/2025 là cơ sở của kỳ thi HSK 3.0 từ 13/12/2026 và xếp cấp khác chuẩn GF 0025—2021 ở khoảng 40% số từ. Mỗi thẻ từ trong ứng dụng có nhãn <span class="tag ok">HSK 2025 · cấp N</span> (xanh = đúng cấp đang học, vàng = chính thức ở cấp cao hơn) hoặc <span class="tag">Ngoài đề cương</span>.</div>
  <div class="card tw"><table><tr><th>Cấp</th><th>Số từ</th><th>Lũy kế</th><th>Ứng dụng đã có</th><th>Học đúng hạn*</th><th></th></tr>${rows.join('')}</table>
  <p class="small mut">* Số từ của cấp đó đã được dạy ở cấp đó hoặc sớm hơn. Danh sách từ: bản số hóa <a href="https://github.com/krmanik/HSK-3.0" target="_blank" rel="noopener">krmanik/HSK-3.0</a> (CC BY-SA 4.0).</p></div>`;
}

/* =====================================================================
   ĐỊNH TUYẾN + SỰ KIỆN
   ===================================================================== */
function go(r){if(location.hash==='#'+r)route();else location.hash=r;}
function route(){
  // Đang thi mà rời trang → hỏi lại; nếu ở lại thì khôi phục địa chỉ bài thi
  if(EXAM&&location.hash!==EXAM.hash){
    // replaceState (không pushState): khôi phục địa chỉ mà không thêm mục thừa vào lịch sử
    if(!confirm('Bạn đang làm bài thi. Bài làm đã được lưu nháp (đồng hồ vẫn chạy) – có thể làm tiếp trong mục Thi thử. Rời trang?')){history.replaceState(null,'',EXAM.hash);return;}
    EXAM=null;
  }else if(EXAM)return;   // cùng địa chỉ bài thi (vd. bấm lại link) → giữ nguyên bài đang làm
  clearInterval(TIMER);TIMER=null;KEYH=null;
  if('speechSynthesis' in window)speechSynthesis.cancel();
  const h=decodeURIComponent(location.hash.slice(1))||'home';
  const p=h.split('/'),r=p[0];
  // Chưa chọn trình độ: chỉ trang chủ chuyển sang màn chào; link sâu vẫn mở được
  if(!S.onb&&(r==='home'||r==='')){highlight('home');return vWelcome();}
  const NAV={deck:'review',lesson:'path',intro:'path',exam:'exams',errors:'practice',level:'home',std:'home',search:'',welcome:'home'};
  highlight(NAV[r]!==undefined?NAV[r]:r);
  switch(r){
    case 'welcome':return vWelcome();
    case 'path':return vPath();
    case 'lesson':return vLesson(p[1],p[2]==='xem');
    case 'intro':return vIntro(p[1]);
    case 'review':return vReview(p[1]);
    case 'practice':return vPractice(p[1],p[2]===undefined?undefined:(isNaN(+p[2])?p[2]:+p[2]));
    case 'errors':return vErrors(p[1]);
    case 'exams':return vExams();
    case 'exam':return vExam(p[1]);
    case 'stats':return vStats();
    case 'search':return vSearch();
    case 'std':return vStd();
    case 'level':return vLevel();
    case 'deck':return vDeck(p[1]);
    default:return vHome();
  }
}
function highlight(r){$$('nav a').forEach(a=>a.classList.toggle('on',a.dataset.r===r));}
function applyPy(){document.body.classList.toggle('nopy',!!S.nopy);$('#bPy').textContent=S.nopy?'拼 Pinyin: Ẩn':'拼 Pinyin: Hiện';}
$('#bPy').onclick=()=>{S.nopy=!S.nopy;save();applyPy();toast(S.nopy?'Đã ẩn pinyin – chạm vào pinyin để xem':'Đã hiện pinyin');};

document.addEventListener('click',e=>{
  const t=e.target;
  const sy=t.closest('[data-say]');if(sy){e.preventDefault();say(sy.dataset.say,sy.dataset.rate);return;}
  const st=t.closest('[data-star]');if(st){const w=st.dataset.star;if(S.star[w])delete S.star[w];else S.star[w]=1;save();$$(`[data-star="${CSS.escape(w)}"]`).forEach(x=>x.classList.toggle('on',!!S.star[w]));toast(S.star[w]?'Đã đánh dấu từ khó ⭐':'Đã bỏ đánh dấu');return;}
  const ob=t.closest('[data-onb]');if(ob){e.preventDefault();if(ob.dataset.onb==='new'){S.onb='new';save();go('lesson/0-1');}else go('level');return;}
  const g=t.closest('[data-go]');if(g&&!g.disabled){e.preventDefault();if(g.dataset.of)SEARCH_F=g.dataset.of;go(g.dataset.go);return;}
  const lf=t.closest('[data-lvf]');if(lf){LVF=lf.dataset.lvf==='all'?'all':+lf.dataset.lvf;go('practice/'+lf.dataset.sub);return;}
  const rl=t.closest('a[data-reload]');if(rl&&rl.getAttribute('href')===location.hash){e.preventDefault();route();return;}
  if(document.body.classList.contains('nopy')){const py=t.closest('.py');if(py)py.classList.toggle('show');}
});
window.addEventListener('hashchange',route);
document.addEventListener('change',e=>{if(e.target.matches('[data-x25]')){S.exam25=e.target.checked;save();toast(S.exam25?'Đã bật chế độ ôn thi HSK 2025':'Đã tắt chế độ ôn thi HSK 2025');route();}});
// Gắn lang="zh-Hans" cho mọi chữ Hán được chèn động (font + phát âm của trình đọc màn hình)
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1)tagLang(n);}))).observe(app,{childList:true,subtree:true});
window.addEventListener('beforeunload',e=>{if(EXAM){e.preventDefault();e.returnValue='';}});
document.addEventListener('keydown',e=>{if(KEYH&&!/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)&&!e.ctrlKey&&!e.metaKey&&!e.altKey)KEYH(e);});
applyPy();route();
})();
