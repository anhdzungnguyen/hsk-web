// Gắn ?v=<hash nội dung> cho mọi file js/css/data trong index.html: node tools/bump.js
// File không đổi thì giữ nguyên hash → trình duyệt dùng lại cache (immutable); file đổi thì tải bản mới.
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const root=path.join(__dirname,'..'),idx=path.join(root,'index.html');
let html=fs.readFileSync(idx,'utf8'),n=0;
html=html.replace(/((?:src|href)=")((?:js|css|data)\/[^"?]+)(?:\?v=[^"]*)?"/g,(m,a,f)=>{
  const h=crypto.createHash('sha1').update(fs.readFileSync(path.join(root,f))).digest('hex').slice(0,10);
  n++;return `${a}${f}?v=${h}"`;
});
fs.writeFileSync(idx,html);
console.log(`Đã gắn hash cho ${n} file trong index.html`);
