import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs'
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output'
const K=/ *(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
const R=/^ *([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?) *(%?) *$/
const $0={e:'#DIV/0!'},$1={e:'#VALUE!'},$2={e:'#REF!'},$3={e:'#NAME?'},$4={e:'#N/A'},$5={e:'#NUM!'},$6={e:'#CIRC!'}
const isE=v=>v&&v.e
function P(s){
const t=[];let m,i=0;K.lastIndex=0
while(K.lastIndex<s.length&&(m=K.exec(s)))t.push(m)
const op=v=>t[i]?.[5]==v
const bin=(n,o)=>()=>{let a=n();while(o.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a}
const pr=()=>{
const x=t[i++]
if(x[1])return['l',+x[1]]
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')]
if(x[3]){const[a,b=a]=x[3].replaceAll('$','').split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]);return['g',[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]]}
if(x[4]){
const w=x[4].toUpperCase()
if(!op('('))return['l',w=='TRUE'?true:w=='FALSE'?false:$3]
const a=[]
for(i++;!op(')');op(',')&&i++)a.push(cm())
i++
return['f',w,a]}
const y=cm();i++;return y}
const un=()=>{let a=op('-')||op('+')?['n',t[i++][5],un()]:pr();for(;op('%');i++)a=['p',a];return a}
let cm=un
for(const o of'^|*/|+-|&|= <> < > <= >='.split('|'))cm=bin(cm,o)
return cm()}
function W(text){
const M=new Map(),od=[],Fs=[]
for(const ln of text.split('\n')){
if(!ln)continue
const[f,s]=ln.split('\t'),c=f.charCodeAt(0)-64,r=+f.slice(1),x={}
if(s[0]=='='){x.a=P(s.slice(1));x.f=1;od.push(f);Fs.push(x)}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s
M.set(r*32+c,x)}
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2
const N=v=>{if(typeof v=='number')return v;if(v==null)return 0;if(isE(v))throw v;if(typeof v=='boolean')return v?1:0;const m=R.exec(v);if(!m)throw $1;return m[4]?+m[1]/100:+m[1]}
const T=v=>{if(typeof v=='string')return v;if(v==null)return '';if(isE(v))throw v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return ''+ +v.toPrecision(15)}
const B=v=>{if(typeof v=='boolean')return v;if(isE(v))throw v;if(v==null)return false;if(typeof v=='number')return v!=0;const u=v.toUpperCase();if(u!='TRUE'&&u!='FALSE')throw $1;return u=='TRUE'}
const Fi=x=>Number.isFinite(x)?x:$5
const Ex=(a,h)=>{const x=U(a);let m=x.length?x[0]:0;for(const y of x)if(h?y>m:y<m)m=y;return m}
const Z=v=>typeof v=='number'?0:typeof v=='string'?'':false
const Od=(a,b)=>{
if(a==null||b==null){if(a==null&&b==null)return 0;if(a==null)a=Z(b);else b=Z(a)}
const x=rk(a),y=rk(b)
if(x!=y)return x<y?-1:1
if(x==1){const u=a.toLowerCase(),w=b.toLowerCase();return u<w?-1:u>w?1:0}
return a<b?-1:a>b?1:0}
const G=(c,r)=>{
const x=M.get(r*32+c)
if(!x)return null
if(!x.f)return x.v
if(x.c)return $6
if(x.u==null){try{x.u=ev(x.a);if(x.u===null)x.u=0}catch(w){x.u=w}}
return x.u}
const K2=(n,S)=>{
if(n[0]=='g'){const q=n[1];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const x=M.get(r*32+c);if(x&&x.f)S.add(x)}}
else if(n[0]!='l'){const c=n[0]=='b'?[n[2],n[3]]:n[0]=='f'?n[2]:[n[2]||n[1]];for(const a of c)K2(a,S)}}
for(const f of Fs){const s=new Set();K2(f.a,s);f.d=s}
for(const f of Fs){const s=new Set;const d=x=>{for(const y of x.d){if(y==f)return 1;if(!s.has(y)){s.add(y);if(d(y))return 1}}return 0};f.c=d(f)}
const Q=n=>n[0]=='g'?n[1]:null
const A=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(G(c,r));return o}
const U=a=>{const o=[];for(const n of a){const q=Q(n);if(q){for(const v of A(q)){if(isE(v))throw v;typeof v=='number'&&o.push(v)}}else o.push(N(ev(n)))}return o}
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||isE(x)||rk(x)!=rk(v))continue;const o=Od(x,v);if(t==0){if(o==0)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f}
const H=v=>Math.trunc(v)
const J=(a,l,h)=>a.length>=l&&a.length<=h
const Y=(o,a,b)=>{
if(o=='&')return T(a)+T(b)
if(/^[=<>]/.test(o)){
if(isE(b))return b
const d=Od(a,b)
return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<1:d>-1}
const x=N(a),y=N(b)
if(o=='+')return Fi(x+y)
if(o=='-')return Fi(x-y)
if(o=='*')return Fi(x*y)
if(o=='/')return y==0?$0:Fi(x/y)
if(x==0)return y==0?$5:y<0?$0:0
return Fi(x**y)}
const Sd=(a,l)=>{if(!J(a,1,2))return $1;const t=T(ev(a[0]));const n=a.length==2?H(N(ev(a[1]))):1;if(n<0)return $1;return l?t.slice(0,n):n?t.slice(-n):''}
const Pt=(a,k)=>{if(!J(a,1,1))return $1;const n=Math.floor(N(ev(a[0])));if(n<61||n>2958465)return $5;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const F={
SUM:a=>{const x=U(a);let s=0;for(const y of x)s+=y;return Fi(s)},
AVERAGE:a=>{const x=U(a);if(!x.length)return $0;let s=0;for(const y of x)s+=y;return Fi(s/x.length)},
MIN:a=>Ex(a,0),MAX:a=>Ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=Q(x);if(q){for(const v of A(q))n+=typeof v=='number'}else{const v=ev(x);n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&R.test(v)}}return n},
IF:a=>{if(!J(a,2,3))return $1;const c=B(ev(a[0]));return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{
if(!J(a,3,4))return $1
const v=ev(a[0]);if(isE(v))return v;if(v==null)return $4
const q=Q(a[1]);if(!q)return $1
const c=H(N(ev(a[2])));const p=a.length==4?B(ev(a[3])):true
if(c<1)return $1
if(c>q[2]-q[0]+1)return $2
q[2]=q[0]
const k=L(v,A(q),p?1:0)
if(k<0)return $4
return G(q[0]+c-1,q[1]+k)},
INDEX:a=>{
if(!J(a,2,3))return $1
const q=Q(a[0]);if(!q)return $1
let r=H(N(ev(a[1]))),c=1
if(a.length==3)c=H(N(ev(a[2])));else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}
if(r<1||c<1)return $1
if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return $2
return G(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{
if(!J(a,2,3))return $1
const v=ev(a[0]);if(isE(v))return v;if(v==null)return $4
const q=Q(a[1]);if(!q)return $1
let t=1
if(a.length==3)t=Math.sign(H(N(ev(a[2]))))
if(q[1]!=q[3]&&q[0]!=q[2])return $4
const k=L(v,A(q),t)
return k<0?$4:k+1},
CONCAT:a=>{let s='';for(const n of a){const q=Q(n);for(const v of q?A(q):[ev(n)])s+=T(v)}return s},
LEFT:a=>Sd(a,1),RIGHT:a=>Sd(a,0),
LEN:a=>{if(!J(a,1,1))return $1;return T(ev(a[0])).length},
DATE:a=>{
if(!J(a,3,3))return $1
const[y,m,d]=a.map(n=>H(N(ev(n))))
if(y<1900||y>9999)return $5
const s=Date.UTC(y,m-1,d)/864e5+25569
if(!(s>=61&&s<=2958465))return $5
return s},
YEAR:a=>Pt(a,0),MONTH:a=>Pt(a,1),DAY:a=>Pt(a,2)}
const ev=n=>{
const k=n[0]
if(k=='l')return n[1]
if(k=='g'){const q=n[1];return q[0]==q[2]&&q[1]==q[3]?G(q[0],q[1]):$1}
if(k=='n'){const v=ev(n[2]);if(n[1]=='+')return v;const x=N(v);return x==0?0:-x}
if(k=='p')return N(ev(n[1]))/100
if(k=='f'){const f=F[n[1]];return f?f(n[2]):$3}
const a=ev(n[2]);if(isE(a))return a;return Y(n[1],a,ev(n[3]))}
const fm=v=>isE(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):String(v==0?0:v)
return od.map(f=>f+'\t'+fm(G(f.charCodeAt(0)-64,+f.slice(1)))+'\n').join('')}
for(const id of readdirSync(I)){
const d=O+'/'+id
mkdirSync(d,{recursive:true})
writeFileSync(d+'/values.txt',W(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
