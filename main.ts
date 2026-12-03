import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[D,V,R,M,A,U,K]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(e=>({e}));
const E=v=>v&&v.e;
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const G=s=>[s.charCodeAt()-64,+s.slice(1)];
function P(s){const t=[];let m,i=0;TOK.lastIndex=0;while(TOK.lastIndex<s.length&&(m=TOK.exec(s)))t.push(m);
const o=v=>t[i]?.[5]===v,b=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a},p=()=>{const u=t[i++];
if(u[1])return['l',+u[1]];
if(u[2])return['l',u[2].slice(1,-1).replaceAll('""','"')];
if(u[3]){const[g,h=g]=u[3].replace(/\$/g,'').split(':').map(G),s=(x,y)=>x>y?[y,x]:[x,y],[c1,c2]=s(g[0],h[0]),[r1,r2]=s(g[1],h[1]);return['g',{c1,r1,c2,r2},g===h]}
if(u[4]){const w=u[4].toUpperCase(),a=[];if(!o('('))return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['m',w];for(i++;!o(')');o(',')&&i++)a.push(C());i++;return['f',w,a]}
const e=C();i++;return e};
const u=()=>(o('-')||o('+')?['n',t[i++][5],u()]:p()),q=()=>{let a=u();for(;o('%');i++)a=['p',a];return a};let C=q;for(const x of['^','*/','+-','&','=<>'+'<=>='])C=b(C,x);return C()}
const Y=-2209161600000;
let m;
const N=v=>typeof v=='number'?v:v===null?0:E(v)?v:typeof v=='boolean'?v?1:0:(m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v))?+m[1]/(m[2]?100:1):V;
const T=v=>typeof v=='string'?v:v===null?'':E(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v===0?'0':''+(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:E(v)?v:v===null?false:typeof v=='number'?v!==0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:V;
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Q=(a,b)=>{if(a===null)a=[0,'',false][k(b)];else if(b===null)b=[0,'',false][k(a)];const x=k(a),y=k(b);if(x!==y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();else a=+a,b=+b;return a<b?-1:a>b?1:0};
const F=x=>Number.isFinite(x)?x:U;
const H=v=>E(v)?v:Math.trunc(v);
function W(text){
const S=new Map();
for(const l of text.split('\n')){if(!l)continue;const[ref,s]=l.split('\t'),[c,r]=G(ref),x={c,r,R:ref};if(s[0]=='='){x.a=P(s.slice(1));x.f=1}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;S.set(r*32+c,x)}
const fs=[...S.values()].filter(x=>x.f);
for(const f of fs){const s=new Set();const ch=n=>n[0]=='b'?[n[2],n[3]]:n[0]=='f'?n[2]:n[0]<'n'?[]:[n[n[0]=='n'?2:1]];const u=n=>{if(n[0]=='g'){const q=n[1];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++){const x=S.get(r*32+c);x&&x.f&&s.add(x)}}else for(const c of ch(n))u(c)};u(f.a);f.d=[...s]}
const C=new Set();
for(const f of fs){const s=new Set([f]),t=[...f.d];let h=0;while(t.length){const x=t.pop();if(x===f){h=1;break}if(s.has(x))continue;s.add(x);t.push(...x.d)}if(h)C.add(f)}
const g=(c,r)=>{const x=S.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(C.has(x))return K;x.v??=e(x.a)??0;return x.v};
const y=n=>n[0]=='g'?(n[2]?{c1:n[1].c1,r1:n[1].r1,c2:n[1].c1,r2:n[1].r1}:n[1]):null;
const j=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(g(c,r));return o};
const w=a=>{const o=[];for(const n of a){const q=y(n);if(q){for(const v of j(q)){if(E(v))return v;if(typeof v=='number')o.push(v)}}else{const v=N(e(n));if(E(v))return v;o.push(v)}}return o};
const st=(a,b)=>a!==null&&b!==null&&!E(a)&&!E(b)&&k(a)==k(b);
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!st(x,v))continue;const o=Q(x,v);if(!t){if(!o)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const J=n=>H(N(e(n)));
const X=(a,k)=>{let n=N(e(a[0]));if(E(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;const t=new Date(Y+n*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]};
const Z=(a,l)=>{const t=T(e(a[0]));if(E(t))return t;const n=a.length==2?J(a[1]):1;if(E(n))return n;if(n<0)return V;return l?t.slice(0,n):n?t.slice(-n):''};
const ex=(a,h)=>{const x=w(a);if(E(x))return x;let m=x.length?x[0]:0;for(const y of x)if(h?y>m:y<m)m=y;return m};
const Fn={
SUM:a=>{const x=w(a);return E(x)?x:F(x.reduce((s,y)=>s+y,0))},
AVERAGE:a=>{const x=w(a);return E(x)?x:x.length?F(x.reduce((s,y)=>s+y,0)/x.length):D},
MIN:a=>ex(a,0),
MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=y(x);if(q){for(const v of j(q))typeof v=='number'&&n++}else{const v=e(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||typeof v=='string'&&!E(N(v)))n++}}return n},
IF:a=>{const c=B(e(a[0]));return E(c)?c:c?e(a[1]):a.length==3?e(a[2]):false},
VLOOKUP:a=>{const v=e(a[0]);if(E(v))return v;if(v===null)return A;const q=y(a[1]);if(!q)return V;const c=J(a[2]);if(E(c))return c;const p=a.length==4?B(e(a[3])):1;if(E(p))return p;if(c<1)return V;if(c>q.c2-q.c1+1)return R;const k=L(v,j({...q,c2:q.c1}),p?1:0);return k<0?A:g(q.c1+c-1,q.r1+k)},
INDEX:a=>{const q=y(a[0]);if(!q)return V;let r=J(a[1]);if(E(r))return r;let c=1;if(a.length==3){c=J(a[2]);if(E(c))return c}else if(q.r1==q.r2&&q.c2>q.c1){c=r;r=1}if(r<1||c<1)return V;if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return R;return g(q.c1+c-1,q.r1+r-1)},
MATCH:a=>{const v=e(a[0]);if(E(v))return v;if(v===null)return A;const q=y(a[1]);if(!q)return V;let t=1;if(a.length==3){t=J(a[2]);if(E(t))return t;t=Math.sign(t)}if(q.r1!=q.r2&&q.c1!=q.c2)return A;const k=L(v,j(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const n of a){const q=y(n);for(const v of q?j(q):[e(n)]){const t=T(v);if(E(t))return t;s+=t}}return s},
LEFT:a=>Z(a,1),
RIGHT:a=>Z(a,0),
LEN:a=>{const t=T(e(a[0]));return E(t)?t:t.length},
DATE:a=>{const p=a.map(J);for(const x of p)if(E(x))return x;const[y,m,d]=p;if(y<1900||y>9999)return U;const s=Math.round((Date.UTC(y,m-1,d)-Y)/864e5);return s<61||s>2958465?U:s},
YEAR:a=>X(a,0),
MONTH:a=>X(a,1),
DAY:a=>X(a,2)};
const e=n=>{const k=n[0];if(k=='l')return n[1];if(k=='g')return n[2]?g(n[1].c1,n[1].r1):V;if(k=='m')return M;if(k=='n'){if(n[1]=='+')return e(n[2]);const x=N(e(n[2]));return E(x)?x:-x||0}if(k=='p'){const x=N(e(n[1]));return E(x)?x:x/100}if(k=='f'){const f=Fn[n[1]];return f?f(n[2]):M}return z(n[1],e(n[2]),e(n[3]))};
function z(op,a,b){if(op=='&'){const s=T(a);if(E(s))return s;const t=T(b);return E(t)?t:s+t}if('<=>'.includes(op[0])){if(E(a))return a;if(E(b))return b;const o=Q(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}const x=N(a);if(E(x))return x;const y=N(b);if(E(y))return y;if(op=='+')return F(x+y);if(op=='-')return F(x-y);if(op=='*')return F(x*y);if(op=='/')return y==0?D:F(x/y);if(!x&&!y)return U;if(!x&&y<0)return D;const p=Math.pow(x,y);return Number.isNaN(p)?U:F(p)}
const fmt=v=>typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):E(v)?v.e:''+(v||0);
return fs.map(x=>`${x.R}\t${fmt(g(x.c,x.r))}\n`).join('')}
for(const id of b(I).sort()){a(`${O}/${id}`,{recursive:true});d(`${O}/${id}/values.txt`,W(c(`${I}/${id}/workbook.txt`,'utf8')))}
