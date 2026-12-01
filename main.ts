import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:J='/output'}=process.env;
const T=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const V={e:'#VALUE!'},D0={e:'#DIV/0!'},RF={e:'#REF!'},NA={e:'#N/A'},NM={e:'#NUM!'},CI={e:'#CIRC!'},NQ={e:'#NAME?'};
const X=v=>v&&v.e,F=x=>isFinite(x)?x:NM;
let m;
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>v===+v?v:v===null?0:X(v)?v:v===!!v?+v:(m=NR.exec(v))?+m[1]/100**!!m[2]:V;
const S=v=>''+v===v?v:v===null?'':X(v)?v:v===!!v?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const B=v=>v===!!v?v:X(v)?v:v===+v||v===null?!!v:(v=v.toUpperCase())==='TRUE'?!0:v==='FALSE'?!1:V;
const R=v=>v===null||X(v)?3:v===+v?0:''+v===v?1:2;
const Z=v=>v===+v?0:''+v===v?'':!1;
const O=(a,b)=>{if(a===null)a=Z(b);if(b===null)b=Z(a);const x=R(a),y=R(b);if(x!==y)return x-y;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)};
const L=(v,l,t)=>{let f=-1,k=0;const q=R(v);for(const x of l){const r=R(x);if(r!==3&&r===q){const o=O(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}k++}return f};
const EM=Date.UTC(1899,11,30);
const DT=(y,mo,d)=>(Date.UTC(y,mo-1,d)-EM)/864e5;
const CV=s=>new Date(EM+s*864e5).toISOString().slice(0,10).split('-').map(Number);
const E=(a,l,h)=>a.length<l||a.length>h;
function P(s){const t=[...s.matchAll(T)];let i=0;
const op=v=>t[i]?.[5]===v;
const lv=o=>o==='^'?5:'*/'.includes(o)?4:'+-'.includes(o)?3:o==='&'?2:o&&o[1]||'=<>'.includes(o)?1:0;
const prim=()=>{const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replace(/""/g,'"')];if(x[3]){const[p,q=p]=x[3].replace(/\$/g,'').split(':').map(at);return['g',[...p,...q],p===q]}if(x[4]){const w=x[4].toUpperCase(),a=[];if(!op('('))return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['m',w];for(i++;!op(')');op(',')&&i++)a.push(ex(0));i++;return['f',w,a]}const e=ex(0);i++;return e};
const un=()=>(op('-')||op('+')?['n',t[i++][5],un()]:prim());
const pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};
function ex(p){let a=pc(),o,l;while((o=t[i])&&(l=lv(o[5]))&&l>=p){i++;a=['b',o[5],a,ex(l+1)]}return a}
return ex(0)}
function W(t){const C=new Map(),O2=[];
for(const l of t.split('\n'))if(l){const[f,s]=l.split('\t'),[c,r]=at(f),x={c,r};if(s[0]==='='){x.a=P(s.slice(1));O2.push(f)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:+s==s&&s?+s:s;C.set(r*32+c,x)}
const Fs=[...C.values()].filter(x=>x.a);
function w(n,d){if(Array.isArray(n)){if(n[0]===+n[0]){for(const g of Fs)if(g.c>=n[0]&&g.c<=n[2]&&g.r>=n[1]&&g.r<=n[3])d.push(g)}else for(const c of n)w(c,d)}}
for(const f of Fs){f.d=[];w(f.a,f.d)}
const K=new Set();
for(const f of Fs){const e=new Set([f]),s=[...f.d];while(s.length){const x=s.pop();if(x===f){K.add(f);break}if(!e.has(x)){e.add(x);s.push(...x.d)}}}
const get=(c,r)=>{const x=C.get(r*32+c);return!x?null:!x.a?x.v:K.has(x)?CI:x.v??(x.v=ev(x.a)??0)};
const Q=n=>n[0]==='g'?n[1]:null;
const A=(q,e=q[2])=>{const o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=e;c++)o.push(get(c,r));return o};
const U=a=>{const o=[];for(const n of a){const q=Q(n);if(q)for(const v of A(q)){if(X(v))return v;v===+v&&o.push(v)}else{const v=N(ev(n));if(X(v))return v;o.push(v)}}return o};
const Z=v=>{v=N(ev(v));return X(v)?v:Math.trunc(v)};
const Cf=(a,f)=>{const x=U(a);return X(x)?x:f(x)};
function H(a,l){if(E(a,1,2))return V;const t=S(ev(a[0]));if(X(t))return t;let n=a[1]?Z(a[1]):1;if(X(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n)}
function Pt(a,k){if(a.length!==1)return V;let n=N(ev(a[0]));if(X(n))return n;if((n=Math.floor(n))<61||n>2958465)return NM;return CV(n)[k]}
const FN={
SUM:a=>Cf(a,x=>F(x.reduce((s,v)=>s+v,0))),AVERAGE:a=>Cf(a,x=>x.length?F(x.reduce((s,v)=>s+v,0)/x.length):D0),MIN:a=>Cf(a,x=>x.length?x.reduce((s,v)=>v<s?v:s):0),MAX:a=>Cf(a,x=>x.length?x.reduce((s,v)=>v>s?v:s):0),
COUNT:a=>a.reduce((n,x)=>{const q=Q(x);if(q)return n+A(q).filter(v=>v===+v).length;const v=ev(x);return n+(v===+v||v===!!v||''+v===v&&!X(N(v))?1:0)},0),
IF:a=>{if(E(a,2,3))return V;const c=B(ev(a[0]));if(X(c))return c;return c?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP:a=>{if(E(a,3,4))return V;const v=ev(a[0]);if(X(v))return v;if(v===null)return NA;const q=Q(a[1]);if(!q)return V;const c=Z(a[2]);if(X(c))return c;const p=!a[3]||B(ev(a[3]));if(X(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return RF;const k=L(v,A(q,q[0]),p?1:0);if(k<0)return NA;return get(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(E(a,2,3))return V;const q=Q(a[0]);if(!q)return V;let r=Z(a[1]);if(X(r))return r;let c=1;if(a[2]){c=Z(a[2]);if(X(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return RF;return get(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(E(a,2,3))return V;const v=ev(a[0]);if(X(v))return v;if(v===null)return NA;const q=Q(a[1]);if(!q)return V;let t=1;if(a[2]){t=Z(a[2]);if(X(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return NA;const k=L(v,A(q),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(const n of a){const q=Q(n);for(const v of q?A(q):[ev(n)]){const t=S(v);if(X(t))return t;s+=t}}return s},
LEFT:a=>H(a,1),RIGHT:a=>H(a,0),LEN:a=>{if(a.length!==1)return V;const t=S(ev(a[0]));return X(t)?t:t.length},
DATE:a=>{if(a.length!==3)return V;const z=a.map(Z);for(const v of z)if(X(v))return v;const[y,mo,d]=z,s=DT(y,mo,d);if(!(s>=61&&s<=2958465))return NM;return s},YEAR:a=>Pt(a,0),MONTH:a=>Pt(a,1),DAY:a=>Pt(a,2)};
function Y(o,a,b){if(o==='&'){const s=S(a);if(X(s))return s;const t=S(b);return X(t)?t:s+t}
if(o[1]||'=<>'.includes(o)){if(X(a))return a;if(X(b))return b;const c=O(a,b);return o==='='?c===0:o[0]==='<'?(o[1]==='>'?c!==0:o[1]?c<=0:c<0):o[1]?c>=0:c>0}
const x=N(a),y=N(b);if(X(x))return x;if(X(y))return y;
let p;return o==='+'?F(x+y):o==='-'?F(x-y):o==='*'?F(x*y):o==='/'?y===0?D0:F(x/y):x===0&&y===0?NM:x===0&&y<0?D0:(p=x**y)!==p?NM:F(p)}
const EV={l:n=>n[1],g:n=>n[2]?get(n[1][0],n[1][1]):V,m:n=>NQ,n:n=>{const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return X(x)?x:-x||0},p:n=>{const x=N(ev(n[1]));return X(x)?x:x/100},f:n=>{const f=FN[n[1]];return f?f(n[2]):NQ},b:n=>Y(n[1],ev(n[2]),ev(n[3]))};
function ev(n){return EV[n[0]](n)}
const fmt=v=>''+v===v?JSON.stringify(v):v===!!v?v?'TRUE':'FALSE':v.e||''+v;
return O2.map(f=>f+'\t'+fmt(get(...at(f)))+'\n').join``}
for(const id of fs.readdirSync(I)){const d=J+'/'+id;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
