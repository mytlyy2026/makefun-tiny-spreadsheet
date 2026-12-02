import fs from'node:fs';const[DIV,VAL,REF,NAM,NA,NUM,CIR]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(e=>({e}));
const iE=v=>v&&typeof v==='object';const K=(c,r)=>r*32+c;const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const DF=[0,'',false];let L,A,C,Z;
function tn(v){if(iE(v))return v;if(v===null)return 0;if(typeof v==='number')return v;if(typeof v==='boolean')return v?1:0;
let s=v.trim();if(!/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?%?$/.test(s))return VAL;
return s.endsWith('%')?+s.slice(0,-1)/100:+s;
}
function tt(v){if(iE(v))return v;if(v===null)return'';if(typeof v==='string')return v;if(typeof v==='boolean')return v?'TRUE':'FALSE';return String(+v.toPrecision(15));
}function tb(v){if(iE(v))return v;if(v===null)return false;if(typeof v==='boolean')return v;if(typeof v==='number')return v!==0;
let u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:VAL;
}function cp(a,b){
if(a===null)a=DF[rk(b)];if(b===null)b=DF[rk(a)];
let x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;
if(x===1){a=a.toLowerCase();b=b.toLowerCase();}if(x===2){a=a?1:0;b=b?1:0;}
return a<b?-1:a>b?1:0;
}function lx(src){
let ts=[],re=/(\d+(?:\.\d+)?)|"((?:[^"]|"")*)"|(\$?[A-Za-z]+\$?\d*)|(<\>|<=|>=|.)/g,m;
while((m=re.exec(src))){
let g=m[1]?['n',+m[1]]:m[2]!==undefined?['s',m[2].replace(/""/g,'"')]:m[3]?['w',m[3]]:m[4]>' '?['o',m[4]]:null;
if(g)ts.push(g);}return ts;}function ar(w){
let m=/^\$?([A-Za-z])\$?(\d+)$/.exec(w);return m?[m[1].toUpperCase().charCodeAt(0)-65,+m[2]]:null;
}function ps(ts){let p=0;const isOp=v=>ts[p]?.[1]===v&&ts[p][0]==='o';
function expr(min){let l=unaLv();
for(;;){
let t=ts[p],o=t&&t[0]==='o'?t[1]:null,i='&+-*/^'.indexOf(o),pr=i>=0?(i===0?2:i<3?3:i<5?4:5):o&&'=<>'.includes(o[0])?1:0;
if(pr<min)return l;
p++;l=['o',t[1],l,expr(pr+1)];
}
}
function unaLv(){
if(isOp('-')){p++;return['u',unaLv()];}
if(isOp('+')){p++;return unaLv();}let t=ts[p++],x;
if(t[0]==='n'||t[0]==='s')x=['v',t[1]];
else if(t[0]==='o'){x=expr(1);p++;}
else{
let up=t[1].toUpperCase();
if(up==='TRUE'||up==='FALSE')x=['v',up==='TRUE'];
else{
let w=ar(t[1]);
if(w){
if(isOp(':')){p++;let q=ar(ts[p++][1]);x=['r',Math.min(w[0],q[0]),Math.min(w[1],q[1]),Math.max(w[0],q[0]),Math.max(w[1],q[1])];}
else x=['r',w[0],w[1]];
}
else if(isOp('(')){p++;let a=[];while(!isOp(')')){a.push(expr(1));if(!isOp(','))break;p++;}p++;x=['f',up,a];}
else x=['v',NAM];
}
}
while(isOp('%')){p++;x=['u',x,1];}return x;
}return expr(1);
}
function cv(k){let v=C.get(k);if(v!==undefined)return v;v=Z.has(k)?CIR:A.has(k)?ev(A.get(k)):L.get(k)??null;C.set(k,v);return v;}function bd(nd){return nd.length===3?[nd[1],nd[2],nd[1],nd[2]]:nd.slice(1,5);}function rc(nd){
if(nd[0]!=='r')return null;
let[c1,r1,c2,r2]=bd(nd),out=[];
for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)out.push(cv(K(c,r)));return out;}function ia(nd){let n=tn(ev(nd));return iE(n)?n:Math.trunc(n);}function ev(nd){
let t=nd[0];
if(t==='v')return nd[1];
if(t==='r')return nd.length===3?cv(K(nd[1],nd[2])):VAL;
if(t==='u'){let n=tn(ev(nd[1]));return iE(n)?n:nd[2]?n/100:-n;}
if(t==='o'){
let op=nd[1],a=ev(nd[2]);
if(iE(a))return a;
let b=ev(nd[3]);
if(iE(b))return b;
if(op==='&')return tt(a)+tt(b);
let ci=['=','<>','<','>','<=','>='].indexOf(op);
if(ci>=0){let c=cp(a,b);return[c===0,c!==0,c<0,c>0,c<=0,c>=0][ci];}
let x=tn(a),y=tn(b);if(iE(x))return x;if(iE(y))return y;
let r=op==='+'?x+y:op==='-'?x-y:op==='*'?x*y:op==='/'?x/y:Math.pow(x,y);
if(op==='/'&&y===0)return DIV;
if(op==='^'&&x===0)return y===0?NUM:y<0?DIV:0;
return Number.isFinite(r)?r:NUM;
}let f=FN[nd[1]];return f?f(nd[1],nd[2]):NAM;
}function lk(list,v,t){let f=-1;
for(let i=0;i<list.length;i++){
let cell=list[i];
if(cell===null||iE(cell)||typeof cell!==typeof v)continue;
let c=cp(cell,v);
if(t===1&&c>0||t===-1&&c<0)break;
if(t===0&&c===0)return i;if(t!==0)f=i;
}
return f;
}function lkHead(a){let v=ev(a[0]);
if(iE(v))return v;
if(v===null)return NA;if(a[1][0]!=='r')return VAL;
return[v,...bd(a[1])];
}
const FN={SUM:ag,AVERAGE:ag,MIN:ag,MAX:ag,COUNT:ag,CONCAT:ag,
IF:(nm,a)=>{
if(a.length<2||a.length>3)return VAL;
let c=tb(ev(a[0]));if(iE(c))return c;
return c?ev(a[1]):a.length===3?ev(a[2]):false;
},
VLOOKUP:(nm,a)=>{
if(a.length<3||a.length>4)return VAL;
let hd=lkHead(a);if(hd.e)return hd;
let[v,c1,r1,c2,r2]=hd;
let col=ia(a[2]);if(iE(col))return col;
let ap=a.length===4?tb(ev(a[3])):true;if(iE(ap))return ap;
if(col<1)return VAL;if(col>c2-c1+1)return REF;
let hit=lk(rc(['r',c1,r1,c1,r2]),v,ap?1:0);return hit<0?NA:cv(K(c1+col-1,r1+hit));
},
INDEX:(nm,a)=>{
if(a.length<2||a.length>3)return VAL;
if(a[0][0]!=='r')return VAL;
let[c1,r1,c2,r2]=bd(a[0]),w=c2-c1+1,h=r2-r1+1;
let a2=ia(a[1]);if(iE(a2))return a2;
let row=a.length===2&&h===1&&w>1?1:a2,col=a.length===2?(h===1&&w>1?a2:1):ia(a[2]);
if(iE(col))return col;
if(row<1||col<1)return VAL;if(row>h||col>w)return REF;return cv(K(c1+col-1,r1+row-1));
},
MATCH:(nm,a)=>{
if(a.length<2||a.length>3)return VAL;
let hd=lkHead(a);if(hd.e)return hd;
let[v,c1,r1,c2,r2]=hd,t=1;
if(a.length===3){let n=ia(a[2]);if(iE(n))return n;t=n>0?1:n<0?-1:0;}
if(c2-c1+1>1&&r2-r1+1>1)return NA;let hit=lk(rc(a[1]),v,t);return hit<0?NA:hit+1;
},
LEFT:tf,RIGHT:tf,LEN:tf,
DATE:(nm,a)=>{
if(a.length!==3)return VAL;
let ys=[];
for(let x of a){let n=ia(x);if(iE(n))return n;ys.push(n);}
if(ys[0]<1900||ys[0]>9999)return NUM;
let ser=Date.UTC(ys[0],ys[1]-1,ys[2])/864e5+25569;return ser>=61&&ser<=2958465?ser:NUM;
},
YEAR:yf,MONTH:yf,DAY:yf};function ag(nm,a){if(!a.length)return VAL;
if(nm==='CONCAT'){let s='';for(let x of a){let vs=rc(x)||[ev(x)];for(let v of vs){if(iE(v))return v;s+=tt(v);}}return s;}
let nums=[],k=0;
for(let x of a){
let cells=rc(x);
if(cells)for(let v of cells){
if(nm==='COUNT'){if(typeof v==='number')k++;}
else{if(iE(v))return v;if(typeof v==='number')nums.push(v);}
}
else{let v=ev(x);
if(nm==='COUNT'){if(!iE(v)&&v!==null&&(typeof v!=='string'||!iE(tn(v))))k++;}
else{let n=tn(v);if(iE(n))return n;nums.push(n);}
}
}if(nm==='COUNT')return k;let sm=0,mn=Infinity,mx=-Infinity;
for(let n of nums){sm+=n;if(n<mn)mn=n;if(n>mx)mx=n;}if(nm==='SUM'||nm==='AVERAGE'){if(!Number.isFinite(sm))return NUM;return nm==='SUM'?sm:nums.length?sm/nums.length:DIV;}
return nums.length?(nm==='MIN'?mn:mx):0;
}function tf(nm,a){
let v=(nm==='LEN'?a.length===1:a.length&&a.length<=2)?ev(a[0]):VAL;
if(iE(v))return v;
let s=tt(v);
if(nm==='LEN')return s.length;
let n=1;
if(a.length===2){n=ia(a[1]);if(iE(n))return n;}
if(n<0)return VAL;return nm==='LEFT'?s.slice(0,n):s.slice(Math.max(0,s.length-n));
}function yf(nm,a){if(a.length!==1)return VAL;
let n=tn(ev(a[0]));
if(iE(n))return n;
let s=Math.floor(n);if(!(s>=61&&s<=2958465))return NUM;
let d=new Date((s-25569)*864e5);return nm==='YEAR'?d.getUTCFullYear():nm==='MONTH'?d.getUTCMonth()+1:d.getUTCDate();
}function fz(){
let eg={};
for(let[k,ast]of A){
let s=new Set(),st=[ast];
while(st.length){let nd=st.pop();if(nd[0]==='r'){let[a,b,c,d]=bd(nd);for(let r=b;r<=d;r++)for(let q=a;q<=c;q++){let kk=K(q,r);if(A.has(kk))s.add(kk);}}for(let x of nd)if(Array.isArray(x))st.push(x);}
eg[k]=s;
}
let out=new Set();for(let k of A.keys()){
let seen=new Set(),st=[...eg[k]];
while(st.length){let x=st.pop();if(x===k){out.add(k);break;}if(!seen.has(x)){seen.add(x);st.push(...eg[x]);}}
}return out;}function rb(text){
L=new Map();A=new Map();C=new Map();
let order=[];for(let line of text.split('\n')){
if(!line)continue;
let tab=line.indexOf('\t'),ref=line.slice(0,tab),content=line.slice(tab+1);
let k=K(ref.charCodeAt(0)-65,+ref.slice(1));
if(content[0]==='='){A.set(k,ps(lx(content.slice(1))));order.push([ref,k]);}
else L.set(k,content[0]==="'"?content.slice(1):content==='TRUE'?true:content==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(content)?+content:content);
}
Z=fz();let out='';
for(let[ref,k]of order){let v=cv(k);out+=ref+'\t'+(v===null?'0':iE(v)?v.e:typeof v==='number'?String(v):typeof v==='boolean'?(v?'TRUE':'FALSE'):JSON.stringify(v))+'\n';}return out;}
for(let n=1;n<=10;n++){
let id='i'+('00'+n).slice(-3),o='/output/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',rb(fs.readFileSync('/input/'+id+'/workbook.txt','utf8')));
}
