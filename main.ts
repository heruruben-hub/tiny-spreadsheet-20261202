fs=require('fs'),I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output'
E=c=>({e:c})
J=v=>v&&v.e
F=x=>Number.isFinite(x)?x:E(z)
H=v=>J(v)?v:Math.trunc(v)
Z=Date.UTC(1899,11,30)
y='#VALUE!',z='#NUM!',d='#DIV/0!',e='#N/A',f='#REF!'
R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
T=s=>{s=s.trim();let o=[],i=0,m;while(i<s.length){R.lastIndex=i;m=R.exec(s);if(!m)throw 0;i=R.lastIndex;m[1]!==undefined?o.push(['n',+m[1]]):m[2]!==undefined?o.push(['s',m[2].slice(1,-1).replaceAll('""','"')]):m[3]!==undefined?o.push(['r',m[3].replaceAll('$','')]):m[4]!==undefined?o.push(['w',m[4].toUpperCase()]):o.push(['o',m[5]])}return o}

P=s=>{let t=T(s),i=0,q=v=>t[i]&&t[i][0]=='o'&&t[i][1]==v,x=v=>{if(!q(v))throw 0;i++},d=s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)}),b=(n,o)=>()=>{let a=n();while(t[i]&&t[i][0]=='o'&&o.includes(t[i][1])){let p=t[i++][1];a=['b',p,a,n()]}return a},g=()=>{let e=t[i++];if(!e)throw 0;if(e[0]=='n'||e[0]=='s')return e[1];if(e[0]=='r'){let p=e[1].split(':'),u=d(p[0]),v=p[1]&&d(p[1]);return v?['g',Math.min(u.c,v.c),Math.min(u.r,v.r),Math.max(u.c,v.c),Math.max(u.r,v.r)]:['r',u.c,u.r]}if(e[0]=='w'){if(q('(')){i++;let a=[];if(!q(')')){a.push(j());while(q(',')){i++;a.push(j())}}x(')');return['f',e[1],a]}if(e[1]=='TRUE')return!0;if(e[1]=='FALSE')return!1;return['m',e[1]]}if(e[0]=='o'&&e[1]=='('){let a=j();x(')');return a}throw 0},u=()=>{if(q('-')||q('+')){let o=t[i++][1];return['u',o,u()]}return g()},k=()=>{let a=u();while(q('%')){i++;a=['p',a]}return a},j=b(b(b(b(b(k,'^'),'*/'),'+-'),'&'),'=<><><=>='),a=j();if(i<t.length)throw 0;return a}

W=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
N=v=>typeof v=='number'?v:v===null?0:J(v)?v:typeof v=='boolean'?v?1:0:(m=W.exec(v))?m[2]=='%'?+m[1]/100:+m[1]:E(y)
S=v=>typeof v=='string'?v:v===null?'':J(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v==0?'0':String(Number(v.toPrecision(15)))
B=v=>typeof v=='boolean'?v:J(v)?v:v===null?!1:typeof v=='number'?v!=0:(v=v.toUpperCase())=='TRUE'?!0:v=='FALSE'?!1:E(y)
K=v=>typeof v=='number'?0:typeof v=='string'?1:2
q=(a,b)=>{if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':!1;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':!1;let c=K(a),d=K(b);if(c!=d)return c<d?-1:1;if(c==1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}a=+a;b=+b;return a<b?-1:a>b?1:0}
L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||J(x)||K(x)!=K(v))continue;let c=q(x,v);if(t==0){if(c==0)return k}else if(t==1?c<=0:c>=0)f=k;else break}return f}

Q=n=>!Array.isArray(n)?null:n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null
C=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o}
M=a=>{let o=[];for(let x of a){let q=Q(x);if(q){for(let v of C(q)){if(J(v))return[v];if(typeof v=='number')o.push(v)}}else{let v=N(A(x));if(J(v))return[v];o.push(v)}}return o}
G=(a,l)=>{if(a.length<1||a.length>2)return E(y);let t=S(A(a[0]));if(J(t))return t;let n=a.length==2?H(N(A(a[1]))):1;if(J(n))return n;if(n<0)return E(y);return l?t.slice(0,n):n==0?'':t.slice(-n)}
U=(a,k)=>{if(a.length!=1)return E(y);let n=N(A(a[0]));if(J(n))return n;if((n=Math.floor(n))<61||n>2958465)return E(z);let d=new Date(Z+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
$={__proto__:null,
SUM:a=>{let s=0;for(let v of M(a)){if(J(v))return v;s+=v}return F(s)},
AVERAGE:a=>{let s=0,n=0;for(let v of M(a)){if(J(v))return v;s+=v;n++}return n?F(s/n):E(d)},
MIN:a=>{let m=0,f=0;for(let v of M(a)){if(J(v))return v;if(!f||v<m){m=v;f=1}}return m},
MAX:a=>{let m=0,f=0;for(let v of M(a)){if(J(v))return v;if(!f||v>m){m=v;f=1}}return m},
COUNT:a=>{let n=0;for(let x of a){let q=Q(x);if(q){for(let v of C(q))if(typeof v=='number')n++;continue}let v=A(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||typeof v=='string'&&!J(N(v)))n++}return n},
IF:a=>{if(a.length<2||a.length>3)return E(y);let c=B(A(a[0]));if(J(c))return c;return c?A(a[1]):a.length==3?A(a[2]):!1},
VLOOKUP:a=>{if(a.length<3||a.length>4)return E(y);let v=A(a[0]);if(J(v))return v;if(v===null)return E(e);let q=Q(a[1]);if(!q)return E(y);let c=H(N(A(a[2])));if(J(c))return c;let p=a.length==4?B(A(a[3])):!0;if(J(p))return p;if(c<1)return E(y);if(c>q[3]-q[1]+1)return E(f);let k=L(v,C(['g',q[1],q[2],q[1],q[4]]),p?1:0);return k<0?E(e):V(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return E(y);let q=Q(a[0]);if(!q)return E(y);let r=H(N(A(a[1])));if(J(r))return r;let c=1;if(a.length==3){c=H(N(A(a[2])));if(J(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return E(y);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return E(f);return V(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)return E(y);let v=A(a[0]);if(J(v))return v;if(v===null)return E(e);let q=Q(a[1]);if(!q)return E(y);let t=1;if(a.length==3){t=H(N(A(a[2])));if(J(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return E(e);let k=L(v,C(q),t);return k<0?E(e):k+1},
CONCAT:a=>{let s='';for(let x of a){let q=Q(x);for(let v of q?C(q):[A(x)]){let t=S(v);if(J(t))return t;s+=t}}return s},
LEFT:a=>G(a,!0),
RIGHT:a=>G(a,!1),
LEN:a=>{if(a.length!=1)return E(y);let t=S(A(a[0]));return J(t)?t:t.length},
DATE:a=>{if(a.length!=3)return E(y);let p=[];for(let x of a){let v=H(N(A(x)));if(J(v))return v;p.push(v)}if(p[0]<1900||p[0]>9999)return E(z);let s=(Date.UTC(p[0],p[1]-1,p[2])-Z)/864e5;return Number.isFinite(s)&&s>=61&&s<=2958465?s:E(z)},
YEAR:a=>U(a,0),
MONTH:a=>U(a,1),
DAY:a=>U(a,2)}
D=(o,a,b)=>{if(o=='&'){let s=S(a);if(J(s))return s;let t=S(b);return J(t)?t:s+t}if(o=='='||o=='<>'||o=='<'||o=='>'||o=='<='||o=='>='){if(J(a))return a;if(J(b))return b;let c=q(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}let x=N(a);if(J(x))return x;let y=N(b);if(J(y))return y;if(o=='/')return y==0?E(d):F(x/y);if(o=='^'&&x==0&&y==0)return E(z);if(o=='^'&&x==0&&y<0)return E(d);let p=Math.pow(x,y);return o=='^'?(Number.isNaN(p)?E(z):F(p)):F(o=='+'?x+y:o=='-'?x-y:x*y)}
A=n=>{if(!Array.isArray(n))return n;switch(n[0]){case'r':return V(n[1],n[2]);case'g':return E(y);case'm':return E('#NAME?');case'u':{let v=A(n[2]);if(n[1]=='+')return v;let x=N(v);return J(x)?x:x==0?0:-x}case'p':{let x=N(A(n[1]));return J(x)?x:x/100}case'f':{let f=$[n[1]];return f===undefined?E('#NAME?'):f(n[2])}case'b':return D(n[1],A(n[2]),A(n[3]))}}
w=(n,a)=>{if(!Array.isArray(n))return;if(n[0]=='r')a(n[1],n[2],n[1],n[2]);else if(n[0]=='g')a(n[1],n[2],n[3],n[4]);else if(n[0]=='b'){w(n[2],a);w(n[3],a)}else if(n[0]=='u')w(n[2],a);else if(n[0]=='p')w(n[1],a);else if(n[0]=='f')for(let x of n[2])w(x,a)}
k=s=>s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s
X=t=>{at=new Map;let o=[];for(let l of t.split('\n')){if(!l)continue;let b=l.indexOf('\t'),m=/^([A-Z])([1-9]\d{0,2})$/.exec(l.slice(0,b)),c=m[1].charCodeAt(0)-64,r=+m[2],d=l.slice(b+1),f=d[0]=='=',e={c,r,ref:m[0],f,a:f?P(d.slice(1)):null,v:f?void 0:k(d),i:!1};at.set(r*32+c,e);o.push(e)}let y=o.filter(e=>e.f),p=new Map;for(let f of y){let s=new Set;w(f.a,(a,b,c,d)=>{for(let g of y)if(g.c>=a&&g.c<=c&&g.r>=b&&g.r<=d)s.add(g)});p.set(f,s)}for(let f of y){let s=new Set([f]),q=[...p.get(f)];while(q.length){let x=q.pop();if(x===f){f.i=!0;break}if(s.has(x))continue;s.add(x);q.push(...p.get(x))}}V=(c,r)=>{let x=at.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(x.i)return E('#CIRC!');if(x.v==null){let v=A(x.a);x.v=v??0}return x.v};let n=e=>J(e)?e.e:typeof e=='boolean'?e?'TRUE':'FALSE':typeof e=='string'?JSON.stringify(e):e===null?'0':String(e==0?0:e);return y.map(e=>e.ref+'\t'+n(V(e.c,e.r)))}
for(let id of fs.readdirSync(I).filter(x=>x[0]=='i')){let d=I+'/'+id;fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',X(fs.readFileSync(d+'/workbook.txt','utf8')).join('\n')+'\n')}
