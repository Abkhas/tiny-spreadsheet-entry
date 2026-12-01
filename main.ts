import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as w}from'node:fs'
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output'
const K=/ *(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
const R=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/
const $0={e:'#DIV/0!'},$1={e:'#VALUE!'},$2={e:'#REF!'},$3={e:'#NAME?'},$4={e:'#N/A'},$5={e:'#NUM!'},$6={e:'#CIRC!'}
const isE=v=>v?.e
const nn=v=>typeof v=='number',nb=v=>typeof v=='boolean',ns=v=>typeof v=='string'
const C=s=>[s.charCodeAt()-64,+s.slice(1)]
const E=(q,f)=>{for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)f(c,r)}
function W(text){
const M=new Map(),od=[],Fs=[],T1='TRUE',F1='FALSE'
const rk=v=>nn(v)?0:ns(v)?1:2
const N=v=>{if(nn(v)||v==null)return v||0;if(isE(v))throw v;if(nb(v))return+v;const m=R.exec(v);if(!m)throw $1;return+m[1]/100**!!m[4]}
const T=v=>{if(ns(v))return v;if(v==null)return'';if(isE(v))throw v;return nb(v)?v?T1:F1:''+ +v.toPrecision(15)}
const B=v=>{if(nb(v))return v;if(isE(v))throw v;if(v==null)return false;if(nn(v))return!!v;const u=v.toUpperCase();if(u!=T1&&u!=F1)throw $1;return u==T1}
const Fi=x=>isFinite(x)?x:$5
const Ex=(a,h)=>{const x=U(a);return x.reduce((m,y)=>h?y>m?y:m:y<m?y:m,x[0]??0)}
const Z=v=>nn(v)?0:ns(v)?'':false
const Od=(a,b)=>{
if(a==null||b==null){if(a==null&&b==null)return 0;a=a??Z(b);b=b??Z(a)}
const x=rk(a),y=rk(b)
if(x!=y)return x<y?-1:1
if(x==1){const u=a.toLowerCase(),w=b.toLowerCase();return u<w?-1:u>w?1:0}
return a<b?-1:a>b?1:0}
const G=(c,r)=>{
const x=M.get(r*32+c)
if(!x||!x.f)return x?x.v:null
if(x.c)return $6
if(x.u==null)try{x.u=x.a()??0}catch(w){x.u=w}
return x.u}
const Q=n=>n.q||null
const A=q=>{const o=[];E(q,(c,r)=>o.push(G(c,r)));return o}
const U=a=>a.flatMap(n=>{const q=Q(n);if(!q)return N(n());return A(q).filter(v=>{if(isE(v))throw v;return nn(v)})})
const L=(v,l,t)=>{let f=-1;for(const[k,x]of l.entries()){if(x==null||isE(x)||rk(x)!=rk(v))continue;const o=Od(x,v);if(t==0){if(o==0)return k}else if(o*t<=0)f=k;else break}return f}
const H=v=>Math.trunc(v)
const H2=n=>H(N(n()))
const J=(a,l,h)=>a.length>=l&&a.length<=h
const Y=(o,a,b)=>{
if(o=='&')return T(a)+T(b)
if(o>'/'&&o<'^'){
if(isE(b))return b
const d=Od(a,b)
return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<1:d>-1}
const x=N(a),y=N(b)
if(o=='/')return y==0?$0:Fi(x/y)
if(o=='^'){if(x==0)return y==0?$5:y<0?$0:0;return Fi(x**y)}
return Fi(o=='+'?x+y:o=='-'?x-y:x*y)}
const Sd=(a,l)=>{if(!J(a,1,2))return $1;const t=T(a[0]());const n=a[1]?H2(a[1]):1;return n<0?$1:l?t.slice(0,n):n?t.slice(-n):''}
const Pt=(a,k)=>{if(!J(a,1,1))return $1;const n=H2(a[0]);if(n<61||n>2958465)return $5;const d=new Date((n-25569)*864e5);return k?k>1?d.getUTCDate():d.getUTCMonth()+1:d.getUTCFullYear()}
const F={
SUM:a=>Fi(U(a).reduce((s,y)=>s+y,0)),
AVERAGE:a=>{const x=U(a);return x.length?Fi(x.reduce((s,y)=>s+y,0)/x.length):$0},
MIN:a=>Ex(a,0),MAX:a=>Ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=Q(x);if(q)n+=A(q).filter(nn).length;else{const v=x();n+=nn(v)||nb(v)||ns(v)&&R.test(v)}}return n},
IF:a=>J(a,2,3)?B(a[0]())?a[1]():a.length==3?a[2]():false:$1,
VLOOKUP:a=>{
if(!J(a,3,4))return $1
const v=a[0]();if(isE(v))return v;if(v==null)return $4
const q=Q(a[1]);if(!q)return $1
const c=H2(a[2]),p=a.length<4||B(a[3]())
if(c<1)return $1
if(c>q[2]-q[0]+1)return $2
q[2]=q[0]
const k=L(v,A(q),p?1:0)
if(k<0)return $4
return G(q[0]+c-1,q[1]+k)},
INDEX:a=>{
if(!J(a,2,3))return $1
const q=Q(a[0]);if(!q)return $1
let r=H2(a[1]),c=1
if(a.length==3)c=H2(a[2]);else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}
if(r<1||c<1)return $1
if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return $2
return G(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{
if(!J(a,2,3))return $1
const v=a[0]();if(isE(v))return v;if(v==null)return $4
const q=Q(a[1]);if(!q)return $1
const t=a.length==3?Math.sign(H2(a[2])):1
if(q[1]!=q[3]&&q[0]!=q[2])return $4
const k=L(v,A(q),t)
return k<0?$4:k+1},
CONCAT:a=>a.flatMap(n=>{const q=Q(n);return q?A(q):[n()]}).map(T).join(''),
LEFT:a=>Sd(a,1),RIGHT:a=>Sd(a,0),
LEN:a=>J(a,1,1)?T(a[0]()).length:$1,
DATE:a=>{
if(!J(a,3,3))return $1
const[y,m,d]=a.map(H2)
if(y<1900||y>9999)return $5
const s=Date.UTC(y,m-1,d)/864e5+25569
if(!(s>=61&&s<=2958465))return $5
return s},
YEAR:a=>Pt(a,0),MONTH:a=>Pt(a,1),DAY:a=>Pt(a,2)}
const P=s=>{
const t=[];let m,i=0,S=[];K.lastIndex=0
while(K.lastIndex<s.length&&(m=K.exec(s)))t.push(m)
const op=v=>t[i]?.[5]==v
const bin=(n,o)=>()=>{let a=n();while(o.includes(t[i]?.[5])){const p=t[i++][5],l=a,r=n();a=()=>{const x=l();if(isE(x))return x;return Y(p,x,r())}}return a}
const pr=()=>{
const x=t[i++]
if(x[1])return()=>+x[1]
if(x[2])return()=>x[2].slice(1,-1).replaceAll('""','"')
if(x[3]){const[a,b=a]=x[3].replaceAll('$','').split(':').map(C);const q=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];S.push(q);const f=()=>q[0]==q[2]&&q[1]==q[3]?G(q[0],q[1]):$1;f.q=q;return f}
if(x[4]){
const w=x[4].toUpperCase()
if(!op('('))return()=>w==T1?true:w==F1?false:$3
const a=[]
for(i++;!op(')');op(',')&&i++)a.push(cm())
i++
const f=F[w];return()=>f?f(a):$3}
const y=cm();i++;return y}
const un=()=>{let a;if(op('-')||op('+')){const s=t[i++][5],u=un();a=()=>s=='+'?u():-N(u())||0}else a=pr();for(;op('%');i++){const p=a;a=()=>N(p())/100}return a}
let cm=un
for(const o of['^','*/','+-','&','<=<> >='])cm=bin(cm,o)
return[cm(),S]}
for(const ln of text.split('\n')){
if(!ln)continue
const[f,s]=ln.split('\t'),[c,r]=C(f),x={}
if(s[0]=='='){const[th,qs]=P(s.slice(1));x.a=th;x.r=qs;x.f=1;od.push(f);Fs.push(x)}
else x.v=s[0]=="'"?s.slice(1):s==T1?true:s==F1?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s
M.set(r*32+c,x)}
for(const f of Fs){const d=new Set;for(const q of f.r)E(q,(c,r)=>{const y=M.get(r*32+c);y&&y.f&&d.add(y)});f.d=d}
for(const f of Fs){const s=new Set;const k=x=>[...x.d].some(y=>y==f||!s.has(y)&&(s.add(y),k(y)));f.c=k(f)}
const fm=v=>isE(v)?v.e:ns(v)?JSON.stringify(v):nb(v)?v?T1:F1:''+(v||0)
return od.map(f=>f+'\t'+fm(G(...C(f)))+'\n').join('')}
for(const id of b(I)){
const d=O+'/'+id
a(d,{recursive:true})
w(d+'/values.txt',W(c(I+'/'+id+'/workbook.txt','utf8')))}
