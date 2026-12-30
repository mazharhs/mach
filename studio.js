/* The hangar: a small WebGL2 renderer. Every aircraft is lofted from its real length, span, height and body width.
   They show the kind of aircraft and its proportions, not a copy of any maker's drawing. */
const STUDIO=(()=>{
const lerp=(a,b,k)=>a+(b-a)*k,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),sst=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x);};
/* ---------- mesh building ---------- */
let V,I;const v=(x,y,z,a,b,c,d,m)=>(V.push(x,y,z,a,b,c,d[0],d[1],d[2],m),V.length/10-1);
const Z3=[0,0,0];
function grid(nu,nv,f,m,ax,flip){const s=V.length/10;for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const p=f(i/nu,j/nv);v(p[0],p[1],p[2],0,0,0,p[3]||ax||Z3,m);}
 for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const g=(a,b)=>{const k=(s+clamp(a,0,nu)*(nv+1)+clamp(b,0,nv))*10;return[V[k],V[k+1],V[k+2]];};const a=g(i+1,j),b=g(i-1,j),c=g(i,j+1),d=g(i,j-1),u=[a[0]-b[0],a[1]-b[1],a[2]-b[2]],w=[c[0]-d[0],c[1]-d[1],c[2]-d[2]];let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],l=Math.hypot(...n)||1;if(flip)l=-l;const k=(s+i*(nv+1)+j)*10;V[k+3]=n[0]/l;V[k+4]=n[1]/l;V[k+5]=n[2]/l;}
 for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=s+i*(nv+1)+j,b=a+nv+1;I.push(a,b,a+1,b,b+1,a+1);}}
const sp=(c,e)=>Math.sign(c)*Math.pow(Math.abs(c),e);
/* rounded block: e near .15 is a box, 1 is an ellipsoid */
function blob(x,y,z,a,b,c,m,e=.25,rz=0,n=18){const C=Math.cos(rz),S=Math.sin(rz),s=V.length/10,nu=n,nv=n*2|0;for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const u=(i/nu-.5)*Math.PI,w=j/nv*2*Math.PI,cu=Math.cos(u),su=Math.sin(u),cw=Math.cos(w),sw=Math.sin(w);const p=[a*sp(cu,e)*sp(cw,e),b*sp(su,e),c*sp(cu,e)*sp(sw,e)],q=[sp(cu,2-e)*sp(cw,2-e)/a,sp(su,2-e)/b,sp(cu,2-e)*sp(sw,2-e)/c],l=Math.hypot(...q)||1;v(x+p[0]*C-p[1]*S,y+p[0]*S+p[1]*C,z+p[2],(q[0]*C-q[1]*S)/l,(q[0]*S+q[1]*C)/l,q[2]/l,Z3,m);}for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const A=s+i*(nv+1)+j,B=A+nv+1;I.push(A,A+1,B,B,A+1,B+1);}}
/* tube through points */
function tube(P,r,m,k=9){const n=P.length;let prev=null;const R=typeof r==='function'?r:()=>r;grid(n-1,k,(u,w)=>{const i=Math.round(u*(n-1)),a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)];let d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...d)||1;d=d.map(q=>q/l);const up=Math.abs(d[2])<.9?[0,0,1]:[0,1,0];let s=[d[1]*up[2]-d[2]*up[1],d[2]*up[0]-d[0]*up[2],d[0]*up[1]-d[1]*up[0]],h=Math.hypot(...s);s=s.map(q=>q/h);const t=[s[1]*d[2]-s[2]*d[1],s[2]*d[0]-s[0]*d[2],s[0]*d[1]-s[1]*d[0]],c=Math.cos(w*6.2832)*R(u),e=Math.sin(w*6.2832)*R(u);return[P[i][0]+s[0]*c+t[0]*e,P[i][1]+s[1]*c+t[1]*e,P[i][2]+s[2]*c+t[2]*e];},m);}
const bez=(a,b,c,d,n=14)=>Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return[0,1,2].map(k=>u*u*u*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t*t*t*d[k]);});
function cyl(x,y,z,r,h,m,axis='z',k=20){const e=[[0,0],[.94,0],[1,.05],[1,.95],[.94,1],[0,1]];grid(5,k,(u,w)=>{const q=e[Math.round(u*5)],c=Math.cos(w*6.2832)*r*q[0],s=Math.sin(w*6.2832)*r*q[0],t=(q[1]-.5)*h;return axis==='z'?[x+c,y+s,z+t]:axis==='x'?[x+t,y+c,z+s]:[x+s,y+t,z+c];},m);}
/* ---------- shapes. Fractions of the length unless named. fd is the body width in metres when none is given ---------- */
const F={
j2:{wl:'s',wx:.36,sw:27,rc:.215,tc:.055,dh:5,eng:['u',1],tail:'c',nose:1.5,tcone:.30},
j4:{wx:.30,sw:37,rc:.235,tc:.06,dh:6,eng:['u',2],tail:'c',nose:1.5,tcone:.30},
r2:{wx:.42,sw:26,rc:.20,tc:.06,dh:4,eng:['r',1],tail:'t',nose:1.7,tcone:.24},
r4:{wx:.38,sw:35,rc:.22,tc:.06,dh:3,eng:['r',2],tail:'t',nose:1.6,tcone:.24},
r3:{wx:.40,sw:34,rc:.22,tc:.06,dh:3,eng:['r',1,1],tail:'t',nose:1.5,tcone:.24},
t3:{wx:.36,sw:36,rc:.225,tc:.06,dh:6,eng:['u',1,2],tail:'c',nose:1.4,tcone:.28},
p2h:{wx:.40,sw:3,rc:.105,tc:.06,dh:0,hi:1,eng:['p',1],tail:'t',nose:1.4,tcone:.32},
p2l:{wx:.34,sw:8,rc:.17,tc:.07,dh:5,eng:['p',1],tail:'c',nose:1.3,tcone:.40},
p4l:{wx:.34,sw:7,rc:.15,tc:.055,dh:5,eng:['p',2],tail:'c',nose:1.4,tcone:.36},
p4h:{wx:.36,sw:4,rc:.16,tc:.07,dh:1,hi:1,eng:['p',2],tail:'c',nose:1.2,tcone:.34,up:1},
h4:{wx:.32,sw:28,rc:.21,tc:.07,dh:-4,hi:1,eng:['u',2],tail:'t',nose:1.3,tcone:.34,up:1},
h2:{wx:.34,sw:26,rc:.2,tc:.07,dh:-4,hi:1,eng:['u',1],tail:'t',nose:1.3,tcone:.34,up:1},
biz:{wx:.44,sw:32,rc:.2,tc:.055,dh:3,eng:['r',1],tail:'t',nose:2.1,tcone:.26,wl:'b'},
dl:{wx:.24,sw:62,rc:.62,tc:.02,dh:0,eng:['d',2],tail:'f',nose:3.4,tcone:.34,ogee:1},
fj:{wx:.40,sw:42,rc:.30,tc:.07,dh:0,eng:['i',1],tail:'k',nose:3.2,tcone:.10,mil:1},
fd:{wx:.34,sw:55,rc:.50,tc:.03,dh:0,eng:['i',1],tail:'f',nose:3.2,tcone:.10,mil:1},
fw:{eng:['n',0],tail:'n',mil:1},
bip:{wx:.18,sw:0,rc:.2,tc:.2,dh:2,bi:1,eng:['x',0],tail:'c',nose:.7,tcone:.62},
gh:{wx:.27,sw:1,rc:.2,tc:.14,dh:2,hi:1,eng:['x',0],tail:'c',nose:.9,tcone:.58,ga:1},
gl:{wx:.28,sw:3,rc:.2,tc:.13,dh:6,eng:['x',0],tail:'c',nose:.9,tcone:.58,ga:1},
wf:{wx:.27,sw:9,rc:.27,tc:.13,dh:5,eng:['x',0],tail:'c',nose:.95,tcone:.52,ga:1,war:1},
sail:{wx:.34,sw:1,rc:.13,tc:.05,dh:3,mi:1,eng:['n',0],tail:'t',nose:2,tcone:.6},
boat:{wx:.32,sw:4,rc:.17,tc:.08,dh:1,hi:1,eng:['p',2],tail:'c',nose:1.3,tcone:.42,up:1,boat:1},
heli:{heli:1},tand:{heli:2},evt:{evt:1},wright:{wr:1},zep:{zep:1},drone:{wx:.42,sw:3,rc:.12,tc:.05,dh:1,eng:['n',0],tail:'v',nose:1.6,tcone:.4,push:1,mil:1}};
/* airfoil surface through stations: {x,y,z leading edge, c chord, t thickness, a roll of the section in radians} */
const AF=[];{const N=11,th=u=>5*(.2969*Math.sqrt(u)-.126*u-.3516*u*u+.2843*u*u*u-.1015*u*u*u*u);for(let i=N;i>=0;i--){const u=Math.pow(i/N,1.7);AF.push([u,th(u)*1.0+.045*Math.sin(u*Math.PI)]);}for(let i=1;i<=N;i++){const u=Math.pow(i/N,1.7);AF.push([u,-th(u)*.75+.045*Math.sin(u*Math.PI)]);}}
function surf(S0,s,m=1,sym=0){const st=S0.slice();const e=st[st.length-1];st.push({...e,x:e.x-e.c*.08,y:e.y+Math.sin(e.a||0)*e.c*.03,z:e.z+Math.cos(e.a||0)*e.c*.03,c:e.c*.8,t:.004});const n=st.length-1,k=AF.length-1;let L=0;const D=[0];for(let i=1;i<=n;i++)D.push(L+=Math.hypot(st[i].y-st[i-1].y,st[i].z-st[i-1].z));
 const Q=[];for(let i=0;i<n;i++){const p=i<n-1?4:1;for(let j=0;j<p;j++)Q.push([i,j/p]);}Q.push([n-1,1]);
 grid(Q.length-1,k,(u,w)=>{const[q,f]=Q[Math.round(u*(Q.length-1))],A=st[q],B=st[q+1],P=AF[Math.round(w*k)],h=a=>lerp(A[a]||0,B[a]||0,f),c=h('c'),y0=(sym?(P[1]-.045*Math.sin(P[0]*Math.PI)):P[1])*h('t')*c,a=h('a');return[h('x')-P[0]*c,h('y')+Math.cos(a)*y0,s*(h('z')-Math.sin(a)*y0),[lerp(D[q],D[q+1],f)/L,P[0],w<.5?1:-1]];},m,null,s<0);}
/* round body: r(s) half width, h(s) half height up, d(s) down, y(s) centre. s runs from the nose 0 to the tail 1 */
function body(L,f,m=0,nu=96,nv=44,x0=L/2){grid(nu,nv,(u,q)=>{const s=1-Math.cos(u*Math.PI*.5)*1,k=u<.5?2*u*u*.5+u*0:0;const t=u*u*(3-2*u)*.35+u*.65;const a=q*6.28318,c=Math.cos(a),e=Math.sin(a),o=f(t);return[x0-t*L,o.y+(c>0?o.h:o.d)*c,o.r*e,[t,Math.abs(q<=.5?q*2:2-q*2),e<0?-1:1]];},m,null,true);}
const wheelP=(x,y,z,r,w)=>{cyl(x,y,z,r,w,4,'z',22);cyl(x,y,z,r*.52,w*1.06,7,'z',16);};
/* turbofan: lip, cowl, fan, core and cone */
function fanjet(x,y,z,r,len,o={}){const n=28,out=[[0,.90],[.012,.965],[.05,1.0],[.22,1.055],[.5,1.03],[.78,.90],[1,.76]],inn=[[0,.90],[.02,.855],[.09,.84],[.2,.86]];
 grid(out.length*3,n,(u,q)=>{const p=mono(out)(u),a=q*6.28318;return[x-u*len,y+Math.cos(a)*p*r,z+Math.sin(a)*p*r,[u,q,0]];},11,null,true);
 grid(inn.length*2,n,(u,q)=>{const v=u*.2,p=mono(inn)(v),a=q*6.28318;return[x-v*len,y+Math.cos(a)*p*r,z+Math.sin(a)*p*r,[v,q,1]];},3);
 grid(4,n,(u,q)=>{const a=q*6.28318;return[x-.17*len,y+Math.cos(a)*u*r*.86,z+Math.sin(a)*u*r*.86,[a,u,o.n||22]];},5,null,true);
 cyl(x-.10*len,y,z,r*.2,.02*len,2,'x',14);grid(5,14,(u,q)=>{const a=q*6.28318,p=Math.sqrt(1-u*u)*.24;return[x-.17*len+u*.13*len,y+Math.cos(a)*p*r,z+Math.sin(a)*p*r,[a,u,0]];},15);
 grid(6,n,(u,q)=>{const p=lerp(.62,.40,u),a=q*6.28318;return[x-(.82+u*.38)*len,y+Math.cos(a)*p*r,z+Math.sin(a)*p*r];},10,null,true);grid(5,16,(u,q)=>{const p=lerp(.30,.03,u),a=q*6.28318;return[x-(1.12+u*.28)*len,y+Math.cos(a)*p*r,z+Math.sin(a)*p*r];},2,null,true);
 cyl(x-.55*len,y,z,r*.42,len*.8,13,'x',18);}
function disc(x,y,z,r,n,axis='x',m=6){grid(4,40,(u,q)=>{const a=q*6.28318,c=Math.cos(a)*u*r,s=Math.sin(a)*u*r;return axis==='x'?[x,y+c,z+s,[a,u,n]]:axis==='y'?[x+c,y,z+s,[a,u,n]]:[x+c,y+s,z,[a,u,n]];},m);}
function propeng(x,y,z,r,len,pr,n=6){body(len,s=>{const p=s<.18?Math.sqrt(1-Math.pow(1-s/.18,2))*.92+.02:s<.55?1:lerp(1,.18,sst(.5,1,s));return{r:r*p*.85,h:r*p,d:r*p*1.1,y:y+(s>.55?r*.3*sst(.55,1,s):0)};},11,26,24,x);const k=V.length/10;for(let i=k-27*25;i<k;i++)V[i*10+2]+=z;grid(6,16,(u,q)=>{const a=q*6.28318,p=Math.sqrt(1-u*u)*.42;return[x+.02*len+u*.17*len,y+Math.cos(a)*p*r,z+Math.sin(a)*p*r,[a,u,0]];},15);disc(x+.06*len,y,z,pr,n);cyl(x-.35*len,y,z,r*.5,len*.45,13,'x',14);}
/* ---------- one aircraft ---------- */
function plane(d){const o=Object.assign({},F[d.shape]||F.j2,d.o||{}),mx=Math.max(d.L*(o.zep?1.22:1),d.W*.86,o.evt?9.5:0),k=10/mx,L=d.L*k,W=d.W*k,H=d.H*k;
 if(o.heli)return copter(d,o,k,L,W,H);if(o.evt)return evtol(d,k,L,W,H);if(o.wr)return flyer(d,k,L,W,H);if(o.zep)return zeppelin(d,k,L,W,H);if(d.shape==='fw')return wingy(d,o,k,L,W,H);
 const R=(o.fd||d.L*.1)/2*k,ry=o.ry||1,nl=o.nose*2*R,tl=o.tcone*L,X=L/2,ga=o.ga,mil=o.mil;const er=(o.ed||(o.fd||d.L*.1)*.55)/2*k;
 /* how high it stands */
 const clr=o.boat?R*1.0:o.hi?(o.eng[0]==='p'||ga?R*(ga?1.9:1.35):R*1.45):o.eng[0]==='u'?Math.max(R*1.45,er*2.35+.05):o.eng[0]==='p'?R*1.75:ga?R*1.75:R*1.6;const cy=clr+R*(ry-1)*.8;
 const hump=s=>{const z=o.hump;return z?R*z[0]*sst(z[1],z[2],s)*(1-sst(z[3],z[4],s)):0;};const up=o.up?.75:.42;
 const fr=s=>{const xn=s*L/nl,xt=(1-s)*L/tl;let p=1;if(xn<1)p=Math.pow(Math.max(0,1-Math.pow(1-xn,mil?1.5:2.05)),mil?.78:.56);let q=1;if(xt<1)q=mil?lerp(.72,1,sst(0,1,xt)):o.tb?lerp(o.tb,1,Math.pow(sst(0,1,xt),.8)):Math.max(.03,Math.pow(Math.sin(Math.min(1,xt)*Math.PI/2),.92));return[p,q,xn,xt];};
 const cyA=s=>{const[p,q,xn,xt]=fr(s);return cy+(xt<1&&!mil?R*ry*up*(1-q):0)-(xn<1&&!mil?R*(o.drp??.24)*(1-p):0);};
 const FB=s=>{const[p,q]=fr(s),r=R*p*q;return{r:r*(o.rz||1),h:r*ry+hump(s),d:r*(o.boat?1.15:o.ryd||ry),y:cyA(s)};};
 body(L,FB,0);
 /* wing */
 const b=W/2,rc=o.rc*L*(o.rck||1),tc=Math.max(o.tc*L,.05),sw=Math.tan(o.sw*Math.PI/180),dh=Math.tan(o.dh*Math.PI/180),xr=X-o.wx*L,wy=o.hi?cy+R*ry*(o.eng[0]==='p'&&!ga?1.02:.93):o.mi?cy:mil?cy-R*.05:cy-R*ry*.62,t0=o.hi?.13:mil?.05:.125;let ST=[];
 if(o.ogee){const N=11;for(let i=0;i<=N;i++){const u=i/N,z=lerp(R*.3,b,u),le=u<.34?lerp(0,.42,Math.pow(u/.34,.8)):lerp(.42,.93,Math.pow((u-.34)/.66,1.12));ST.push({x:xr-le*rc,y:wy+z*dh-u*u*.05,z,c:Math.max(rc*(1-le)*(1-.10*u),tc),t:lerp(.032,.02,u)});}}
 else{const kn=o.kn||(o.eng[0]==='u'?.32:0),sr=o.srk||0;const xl=z=>xr-z*sw;if(sr)ST.push({x:xr+sr*L,y:wy,z:R*.35,c:rc+sr*L,t:t0*.6});ST.push({x:xl(R*.5),y:wy,z:sr?R*1.5:R*.35,c:rc,t:t0});if(kn){const z=b*kn,te=xr-rc*.98;ST.push({x:xl(z),y:wy+z*dh,z,c:Math.max(xl(z)-te+(kn*.0)*rc,tc*1.4),t:t0*.9});}
  const e=o.wl==='r'?.9:o.wl==='s'||o.wl==='b'?.965:.985;ST.push({x:xl(b*.7),y:wy+b*.7*dh+b*.012,z:b*.7,c:kn?lerp(ST[ST.length-1].c,tc,(.7-kn)/(1-kn)):lerp(rc,tc,.7),t:t0*.85});ST.push({x:xl(b*e),y:wy+b*e*dh+b*.03,z:b*e,c:tc,t:t0*.75});const T=ST[ST.length-1];
  if(o.wl==='r')ST.push({x:T.x-tc*1.5,y:T.y+b*.012,z:b,c:tc*.22,t:.08});else if(o.wl==='s'||o.wl==='b'){const h=o.wh?o.wh*k:b*.105;ST.push({x:T.x-tc*.18,y:T.y+h*.12,z:b*.985,c:tc*.86,t:.09,a:.55});ST.push({x:T.x-tc*.42,y:T.y+h*.38,z:b*.997,c:tc*.7,t:.085,a:1.2});ST.push({x:T.x-tc*1.05,y:T.y+h,z:b*1.004,c:tc*.34,t:.08,a:1.4});}
  else if(o.wl==='f')for(const s of[-1,1])surf([{x:T.x-tc*.1,y:T.y-b*.035,z:b*.99,c:tc*.5,t:.05,a:1.57},{x:T.x+tc*.04,y:T.y,z:b*.99,c:tc*.9,t:.05,a:1.57},{x:T.x-tc*.35,y:T.y+b*.045,z:b*.99,c:tc*.45,t:.05,a:1.57}],s,14,1);}
 const WY=o.wy||0;for(const s of[-1,1]){surf(ST,s,o.wp?16:1);if(o.bi){const g=o.bi===3?[1.55,3.0]:[Math.max(2.3*R,rc*1.05)/R];for(const q of g)surf(ST.map(p=>({...p,y:p.y+q*R,x:p.x+rc*.12,z:p.z<R?0:p.z})),s,o.wp?16:1);const top=g[g.length-1]*R;for(const f of[.18,.55,.86].slice(0,o.st||3)){const z=b*f;for(const e of[.12,.68])tube([[xr-rc*e,wy+z*dh,s*z],[xr-rc*(e-.12),wy+top+z*dh,s*z]],.014,7);}for(const[a,c]of[[.18,.55],[.55,.86]].slice(0,(o.st||3)-1)){tube([[xr-rc*.4,wy+b*a*dh,s*b*a],[xr-rc*.3,wy+top+b*c*dh,s*b*c]],.004,7);tube([[xr-rc*.4,wy+b*c*dh,s*b*c],[xr-rc*.3,wy+top+b*a*dh,s*b*a]],.004,7);}}
  if(ga&&o.hi&&o.strut!==0)tube([[xr-rc*.35,cy-R*.75,s*R*.9],[xr-rc*.4,wy+b*.02,s*b*.48]],.03,1);
  /* flap track fairings */if(o.eng[0]==='u'&&!o.hi||o.eng[0]==='r'&&d.L>25)for(const f of[.26,.46,.64,.8]){const z=b*f,x=xr-z*sw-lerp(rc*.9,tc,f)*.86;blob(x-.05,wy+z*dh-.035,s*z,.16,.035,.022,1,.8,0,8);}}
 if(!o.hi&&!mil&&!ga&&o.eng[0]!=='x'&&!o.ogee)body(rc*1.5,s=>{const p=Math.pow(Math.sin(s*Math.PI),.5);return{r:R*1.06*p,h:R*.45*p,d:R*.42*p,y:cy-R*ry*.62};},0.4,26,20,xr+rc*.24);
 /* engines */
 const[et,en,ec]=o.eng;const nr=er,nl2=nr*2*(o.el||1.65);const LEat=z=>{let i=0;while(i<ST.length-2&&z>ST[i+1].z)i++;const A=ST[i],B=ST[i+1],f=clamp((z-A.z)/((B.z-A.z)||1),0,1);return[lerp(A.x,B.x,f),lerp(A.y,B.y,f),lerp(A.c,B.c,f)];};
 for(const s of[-1,1]){if(et==='u'){const pos=Array.isArray(o.ep)?o.ep:en===2?[.36,.66]:[o.ep||.33];for(const f of pos){const z=b*f,[lx,ly]=LEat(z),x=lx+nl2*(o.ef??.72),y=o.hi?ly-nr*1.25:ly-nr*(o.gu??1.02)-.02;fanjet(x,y,s*z,nr,nl2);surf([{x:x-nl2*.32,y:y+nr*.86,z:s*z*s,c:nl2*1.05,t:.09,a:1.57},{x:lx+.1,y:ly+.02,z:z,c:nl2*.95,t:.09,a:1.57}],s,1,1);}}
  if(et==='p'){const pos=Array.isArray(o.ep)?o.ep:en===2?[.30,.58]:[o.ep||.27];for(const f of pos){const z=b*f,[lx,ly,lc]=LEat(z),len=lc*1.5;propeng(lx+len*.42,ly-(o.hi?nr*.55:nr*.05),s*z,nr,len,(o.pd||3.9)/2*k,o.pn||4);}}
  if(et==='r')for(let i=0;i<en;i++){const x=X-L*(o.rx||.70)+nl2*.3,z=R+nr*(1.12+i*2.05),y=cyA(.8)+R*.34;fanjet(x,y,s*z,nr,nl2*1.18);blob(x-nl2*.55,y,s*(R+nr*.2+i*nr),nl2*.36,.035,nr*(.8+i),1,.4,0,8);}
  if(et==='d'){for(const f of[0,1]){const z=b*(.40+f*.17),x=xr-rc*(.70+f*.05),y=wy-.17;blob(x-.55,y,s*z,.85,.15,.17,1,.14);blob(x+.31,y,s*z,.02,.11,.13,2,.1);cyl(x-1.45,y,s*z,.12,.24,10,'x',18);cyl(x-1.55,y,s*z,.09,.1,13,'x',18);}}}
 if(et==='p'&&ec===0){cyl(X-nl*.10,cyA(.02),0,R*.72,nl*.35,2,'x',22);grid(5,14,(u,q)=>{const a=q*6.28318,p=Math.sqrt(1-u*u)*.2;return[X+u*R*.5,cyA(0)+Math.cos(a)*p*R,Math.sin(a)*p*R,[a,u,0]];},15);disc(X+R*.2,cyA(0),0,(o.pd||2.7)/2*k,o.pn||2);}
 if(ec===1){/* engine in the tail, air through a duct */const x=X-L*.80,y=cyA(.86)+R*ry*.72;body(L*.20,s=>{const p=Math.sin(Math.min(1,s*1.2+.2)*Math.PI*.55);return{r:nr*.85*p,h:nr*.95,d:nr,y:y+nr*.5-s*nr*.9};},0.4,16,18,x+L*.02);disc(x+L*.021,y+nr*.5,0,nr*.75,0,'x',2);cyl(X-L*.985,cyA(.985),0,nr*.7,.22,10,'x',20);}
 if(ec===2){const x=X-L*.78,y=cyA(.86)+R*ry*.6+nr*1.25;fanjet(x,y,0,nr,nl2*1.25);blob(x-nl2*.6,y-nr*1.0,0,nl2*.6,nr*.5,.07,1,.5,0,8);}
 if(et==='x'){const n=o.pn||2;if(o.rad){cyl(X-nl*.12,cy,0,R*1.05,nl*.5,2,'x',24);for(let i=0;i<9;i++){const a=i/9*6.283;blob(X-nl*.02,cy+Math.cos(a)*R*.62,Math.sin(a)*R*.62,.05,R*.2,R*.12,10,.4,0,6);}}grid(6,16,(u,q)=>{const a=q*6.28318,p=Math.sqrt(1-u*u)*.32;return[X-.03+u*R*.75,cyA(0)+Math.cos(a)*p*R,Math.sin(a)*p*R,[a,u,0]];},15);disc(X+R*.16,cyA(0),0,(o.pd||1.9)/2*k,n);blob(X-nl*.55,cy-R*.05,0,nl*.42,R*.42,R*.5,13,.4,0,8);}
 if(o.push)disc(X-L-.02,cyA(1),0,(o.pd||2.6)/2*k,o.pn||3);
 if(et==='i'){const two=o.je!==1;for(const s of two?[-1,1]:[0]){const z=two?s*R*(o.js||.62):0;cyl(X-L*.985,cyA(1)-0,z,R*(two?.44:.62),L*.07,10,'x',22);cyl(X-L*1.012,cyA(1),z,R*(two?.36:.5),L*.03,13,'x',22);}
  if(o.in!=='n')for(const s of o.in==='c'?[0]:[-1,1]){const cxx=X-L*(o.ix||.34);if(o.in==='c'){blob(cxx-L*.10,cy-R*.95,0,L*.13,R*.42,R*.62,1,.28);blob(cxx+L*.032,cy-R*.97,0,.012,R*.3,R*.5,2,.28);}else{blob(cxx-L*.17,cy-R*.12,s*R*1.12,L*.21,R*.56,R*.42,1,.2);blob(cxx+L*.042,cy-R*.12,s*R*1.12,.012,R*.44,R*.3,2,.2);}}}
 /* cockpit or canopy */
 if(mil&&!o.push&&!o.bomb||o.war||et==='x'&&o.can){const cx=X-L*(o.cx||(mil?.24:.40));blob(cx,cy+R*(mil?.80:.88),0,L*(mil?.095:.085),R*(mil?.62:.62),R*.52,8,.95);if(!mil)blob(cx-L*.12,cy+R*.72,0,L*.12,R*.4,R*.42,0.4,.9);}
 if(o.open){for(const x of o.open===2?[.34,.44]:[.40]){blob(X-L*x,cy+R*1.02,0,R*.55,.02,R*.5,2,.8);blob(X-L*x-R*.35,cy+R*1.15,0,R*.12,R*.35,R*.4,0.4,.6);grid(4,8,(u,q)=>[X-L*x+R*.55-u*.06,cy+R*(.95+u*.45),lerp(-.4,.4,q)*R],8);}}
 /* tail */
 const ty=cyA(.92)+R*ry*.55,th=o.th?o.th*k:Math.max(H-ty-0,R*2)*1.0,fc=o.fc?o.fc*k:th*(ga||o.bi||o.war?.95:o.eng[0]==='p'?.8:1.06);const tx=X-L+(mil?L*.12:0);
 const fin=(z,a,h,c,x,m=14,sws=.8)=>surf([{x:x+c+(ga?.0:.0),y:ty-R*.35,z,c:c*1.12,t:.1,a:1.57},{x:x+c-h*sws*.12,y:ty+h*.12,z:z,c:c,t:.1,a:1.57},{x:x+c-h*sws+0,y:ty+h*Math.cos(a),z:z+h*Math.sin(a),c:c*.42,t:.09,a:1.57}],1,m,1);
 const sws=o.fs??(ga||o.bi?.45:o.eng[0]==='p'?.5:mil?.95:.78);
 if(o.tail==='tt'||o.tail==='k2'){for(const s of[-1,1]){const z=o.tail==='tt'?s*b*.19:s*R*1.1;if(o.tail==='tt'){surf([{x:tx+fc*.75,y:ty+R*.3-th*.32,z:z*s,c:fc*.5,t:.09,a:1.57},{x:tx+fc*.95,y:ty+R*.4,z:z*s,c:fc*.95,t:.09,a:1.57},{x:tx+fc*.7,y:ty+R*.4+th*.55,z:z*s,c:fc*.5,t:.09,a:1.57}],s,14,1);}else surf([{x:tx+fc*.95,y:ty-R*.2,z:z*s,c:fc*1.05,t:.05,a:1.57},{x:tx+fc*.95-th*.75,y:ty+th*Math.cos(o.cant||0),z:z*s+th*Math.sin(o.cant||0),c:fc*.42,t:.05,a:1.57}],s,14,1);}}
 else if(o.tail==='v')for(const s of[-1,1])surf([{x:tx+fc*.8,y:ty,z:R*.2,c:fc*.7,t:.08,a:.75},{x:tx+fc*.4,y:ty+th*.8,z:th*.8,c:fc*.4,t:.08,a:.75}],s,14,1);
 else if(o.tail!=='n'){if(o.tail==='3'){for(const s of[-1,0,1])surf([{x:tx+fc*.8,y:ty+R*.1-(s?th*.12:0),z:s*b*.17,c:fc*.8,t:.09,a:1.57},{x:tx+fc*.62,y:ty+R*.1+th*(s?.42:.5),z:s*b*.17,c:fc*.42,t:.09,a:1.57}],1,14,1);}else{fin(0,0,th,fc,tx,14,sws);if(!mil&&!ga&&d.L>16&&o.tail!=='f')surf([{x:tx+fc*1.75,y:ty-R*.2,z:0,c:fc*.9,t:.06,a:1.57},{x:tx+fc*.92,y:ty+th*.16,z:0,c:fc*.25,t:.06,a:1.57}],1,14,1);}}
 const hs=(o.hs?o.hs*k/2:b*(ga||o.bi?.34:mil?.52:o.eng[0]==='p'?.33:.36)),hc=hs*(mil?.62:ga?.55:.52);const T=o.tail;
 if(T==='c'||T==='t'||T==='k'||T==='tt'||T==='k2'||T==='3'){const y=T==='t'?ty+th*.94:mil?cy-R*.05:T==='tt'||T==='3'?ty+R*.35:cyA(.93)+R*.25,x=T==='t'?tx+fc*1.0-th*sws+hc*.35:tx+hc*(mil?1.15:1.05),s0=T==='t'?.02:mil?R*.9:R*.1,hsw=mil?.7:ga||o.bi?.12:Math.max(.12,sw*.9)*.75;for(const s of[-1,1])surf([{x,y,z:s0,c:hc,t:.09},{x:x-hs*hsw,y:y+hs*(T==='t'?-.03:mil?0:.07),z:hs,c:hc*.42,t:.08}],s,mil?1:1,1);if(T==='t')blob(x-hc*.4,y,0,hc*.6,.045,.045,14,.9,0,8);}
 if(o.can2)for(const s of[-1,1])surf([{x:X-L*.27,y:cy+R*.25,z:R*.7,c:L*.09,t:.05},{x:X-L*.36,y:cy+R*.35,z:R*.7+L*.13,c:L*.03,t:.05}],s,1,1);
 /* gear */
 if(!o.boat){const wr=clamp((o.eng[0]==='x'?.32:d.kg>2e5?.66:d.kg>5e4?.56:d.kg>1.5e4?.45:.36)*k,.045,.4),drag=o.bi||o.war||o.drag;
  const mainx=(o.gx?X-L*o.gx:xr-rc*(drag?.12:o.eng[0]==='p'&&!o.hi?.35:.80)),nx=X-(drag?L*.955:Math.max(L*.075,nl*.62)),mz=o.gz?o.gz*k/2:drag?R*1.5:o.hi&&!ga?R*1.05:ga?R*1.6:Math.max(R*1.35,b*.12);
  const ax=d.kg>1.4e5?2:d.kg>9e3||d.L>16?1:0,nb=o.nb||(d.kg>1.6e5?d.kg>2.9e5?3:2:1);for(const s of[-1,1]){const pr=nb===1?[0]:nb===2?[-.95,.95]:[-1.95,0,1.95];for(const p of pr)for(const w of ax?[-.62,.62]:[0])wheelP(mainx+p*wr*1.06,wr,s*mz+w*wr,wr,wr*.55);tube([[mainx,wr,s*mz],[mainx+.03,o.hi?cy-R*.5:wy+.02,s*(ga||drag?R*.6:mz*.96)]],wr*.2,7);if(nb>1)tube([[mainx-wr*pr.length*.6,wr,s*mz],[mainx+wr*pr.length*.6,wr,s*mz]],wr*.2,7);if(!ga&&!drag)blob(mainx-.02,(wr*2+cy-R)/2+.04,s*(mz+wr*1.05),wr*1.0,Math.max(.03,(cy-R*.8-wr*2)*.5),.008,7,.2,0,6);}
  if((d.kg>3.5e5||o.belly)&&!o.hi)for(const s of[-1,1]){for(const p of[-.95,.95])for(const w of[-.5,.5])wheelP(mainx-wr*3.4+p*wr,wr,s*R*.55+w*wr,wr,wr*.5);tube([[mainx-wr*3.4,wr,s*R*.55],[mainx-wr*3.4,cy-R*.6,s*R*.55]],wr*.2,7);}
  const nw=drag?wr*.4:wr*.78;for(const w of ax?[-.5,.5]:[0])wheelP(nx,nw,w*nw*1.1,nw,nw*.5);tube([[nx,nw,0],[nx+.02,drag?cyA(.94)-R*.2:cy-R*.6,0]],nw*.22,7);}
 else{for(const s of[-1,1]){const z=b*.72,y=wy+z*dh;blob(xr-rc*.35,y-R*1.05,s*z,.34,.13,.12,1,.8);tube([[xr-rc*.35,y-R*.9,s*z],[xr-rc*.35,y,s*z]],.02,7);}}
 if(o.radome){cyl(X-L*.66,cy+R*2.5,0,(9.1/2)*k,.18,2,'y',36);for(const s of[-1,1])tube([[X-L*.66,cy+R,s*.12],[X-L*.66,cy+R*2.5,s*.12]],.05,1);}
 if(o.belu)0;
 /* what the x-ray shows */
 const seats=d.seat||0,c0=nl*1.02,c1=L-tl*.86;if(seats>8&&!mil&&!o.cargo){const ab=clamp(Math.round((o.fd||3)*(ry>1.1?1.35:1)/.62),2,10),rows=clamp(Math.round(seats/ab*(o.dd?.55:1)),3,30),dz=R*1.66/ab;for(let q=0;q<(o.dd?2:1);q++)for(let i=0;i<rows;i++)for(let j=0;j<ab;j++){const z=(j-(ab-1)/2)*dz;if(ab>4&&(ab>7?(j===2||j===ab-3)&&0:0))continue;const x=X-lerp(c0,c1,(i+.5)/rows),y=cy-R*.18+q*R*.95-(o.dd?R*.35:0);blob(x,y,z,(c1-c0)/rows*.28,.03,dz*.38,17,.3,0,4);blob(x-(c1-c0)/rows*.26,y+.07,z,.018,.075,dz*.36,17,.3,0,4);}}
 else if(o.cargo)for(let i=0;i<Math.max(3,Math.round((c1-c0)/(R*1.5)));i++)blob(X-c0-R*.8-i*R*1.5,cy-R*.1,0,R*.62,R*.55,R*.7,17,.2,0,8);
 if(!o.ogee&&ST.length>2)for(const s of[-1,1]){const Q=ST.slice(0,o.bi||ga?3:4).filter(p=>p.z<b*.93);surf(Q.map(p=>({...p,x:p.x-p.c*.2,c:p.c*.45,t:p.t*.8,z:Math.max(p.z,R*.4)})),s,12,1);}else surf(ST.slice(0,8).map(p=>({...p,x:p.x-p.c*.15,c:p.c*.6,t:p.t*.7})),1,12,1),surf(ST.slice(0,8).map(p=>({...p,x:p.x-p.c*.15,c:p.c*.6,t:p.t*.7})),-1,12,1);
 for(const s of[-1,1])tube([[xr-rc*.35,wy,s*R*.3],[xr-b*.92*sw-tc*.4,wy+b*.92*dh,s*b*.92]],.03,18);cyl(X-L*.95,cyA(.95),0,R*.25,L*.03,13,'x',12);
 return{L,W,H:Math.max(H,cy+R),R:R/k,Lm:d.L,r:R,wx:xr-rc*.6-b*.4*sw,wc:rc*.32,by:cy,lift:.6,lv:o.lv??(mil||o.war?4:ga?6:o.bi?7:d.yr<1957&&!o.war?2:d.yr<1957?4:0),win:o.nw?0:mil||ga||o.war||o.bi||d.shape==='sail'?0:o.cargo?0:o.dd?2:o.hump?3:1,c0:o.cwl??(o.dd?.30:.27),c1:nl*(o.cwe||.55)/k,rx:mil||o.war||et==='x'&&o.can?X-L*(o.cx||(mil?.24:.40)):X,ry:cy,cw:mil||o.nc||et==='x'&&(o.war||o.open||o.can)||d.shape==='sail'?0:ga?2:1,cy:o.cwh??.34};}
function copter(d,o,k,L,W,H){const R=(o.fd||1.6)/2*k,rr=W/2,cy=R*1.75,Lf=L*(o.heli===2?.98:.86),X=L*.46;const fl=o.fl||.52;body(Lf,s=>{const n=s/.26,p=n<1?Math.pow(1-Math.pow(1-n,2.1),.58):1,q=o.heli===2?1-.35*sst(.8,1,s):s<fl?1:lerp(1,.16,sst(fl,fl+.2,s))*(1-.25*sst(.7,1,s));return{r:R*p*q,h:R*1.02*p*q,d:R*1.02*p*q,y:cy+(s>fl&&o.heli!==2?R*.62*sst(fl,fl+.2,s):0)-R*.12*(1-p)};},0,96,40,X);
 const hy=Math.max(cy+R*1.35,H*.9),hx=o.heli===2?[X-Lf*.12,X-Lf*.88]:[X-Lf*.33];hx.forEach((x,i)=>{const y=hy+(o.heli===2&&i?R*.7:0);blob(x-R*.25,cy+R*1.05+(o.heli===2&&i?R*.4:0),0,o.heli===2?R*.55:R*1.25,R*(o.heli===2&&i?.9:.42),R*.55,0.4,.6);tube([[x,cy+R,0],[x,y+.03,0]],.05,7);cyl(x,y,0,.13,.08,7,'y',16);disc(x,y+.02,0,o.heli===2?rr*1:rr,o.pn||4,'y',19);});
 if(o.heli!==2){const tx=X-Lf;surf([{x:tx+R*1.2,y:cy+R*.5,z:0,c:R*1.1,t:.1,a:1.57},{x:tx+R*.35,y:cy+R*2.2,z:0,c:R*.7,t:.1,a:1.57}],1,14,1);for(const s of[-1,1])surf([{x:tx+R*1.9,y:cy+R*.62,z:0,c:R*.6,t:.1},{x:tx+R*1.8,y:cy+R*.62,z:R*1.2,c:R*.5,t:.1}],s,1,1);disc(tx+R*.1,cy+R*1.7,R*.16,rr*.18,o.tn||4,'z',19);}
 if(o.skid)for(const s of[-1,1]){tube(bez([X-R*.6,.16,s*R*1.15],[X-R*1.1,.03,s*R*1.15],[X-R*1.3,.03,s*R*1.15],[X-Lf*.5,.03,s*R*1.15]),.035,7);for(const x of[X-R*1.5,X-Lf*.42])tube(bez([x,.03,s*R*1.15],[x,cy*.4,s*R*1.0],[x,cy-R*.9,s*R*.7],[x,cy-R*.85,0]),.028,7);}else{const w=R*.36;for(const s of[-1,1])wheelP(X-Lf*.44,w,s*R*1.15,w,w*.5),tube([[X-Lf*.44,w,s*R*1.15],[X-Lf*.42,cy-R*.4,s*R*.8]],.035,7);wheelP(X-R*.9,w*.8,0,w*.8,w*.45);tube([[X-R*.9,w,0],[X-R*.9,cy-R*.5,0]],.035,7);}
 for(let i=0;i<Math.min(8,Math.ceil((d.seat||4)/2));i++)for(const s of[-1,1]){blob(X-R*1.4-i*Math.min(R*.8,Lf*.3/4),cy-R*.35,s*R*.42,R*.22,.04,R*.26,17,.3,0,4);blob(X-R*1.62-i*Math.min(R*.8,Lf*.3/4),cy-R*.05,s*R*.42,.03,R*.3,R*.25,17,.3,0,4);}blob(hx[0]-R*.6,cy+R*.95,0,R*.7,R*.28,R*.4,13,.4);blob(X-Lf*.34,cy-R*.7,0,R*1.1,R*.2,R*.6,12,.3);
 return{L,W:W*.98,H,R:R/k,Lm:Lf/k,r:R,wx:0,wc:.01,by:cy,lift:.8,lv:o.lv??5,win:o.hw??0,c0:0,c1:Lf*.17/k,cw:3,cy:1,rx:X,ry:cy};}
function evtol(d,k,L,W,H){const R=.75*k,cy=R*1.7,X=L/2,b=W/2;body(L*.94,s=>{const n=s/.3,p=n<1?Math.pow(1-Math.pow(1-n,2.1),.55):1,q=1-.86*sst(.45,1,s);return{r:R*p*q,h:R*p*q,d:R*p*q,y:cy+R*.5*sst(.45,1,s)};},0,80,36,X);for(const s of[-1,1]){surf([{x:X-L*.32,y:cy+R*.9,z:0,c:L*.17,t:.13},{x:X-L*.37,y:cy+R*1.0,z:b*.95,c:L*.09,t:.12},{x:X-L*.41,y:cy+R*.75,z:b,c:L*.05,t:.1,a:-.7}],s,1);surf([{x:X-L*.86,y:cy+R*.6,z:0,c:L*.12,t:.1,a:.6},{x:X-L*.96,y:cy+R*2.4,z:b*.32,c:L*.06,t:.1,a:.6}],s,14,1);const pr=1.45*k;for(const[x,y,z]of[[X-L*.26,cy+R*1.0,b*.42],[X-L*.28,cy+R*1.05,b*.97],[X-L*.86,cy+R*2.45,b*.33]]){body(L*.2,q=>{const p=Math.pow(Math.sin(clamp(q*.96+.04,0,1)*Math.PI),.6)*.16*R/.6;return{r:p,h:p,d:p,y};},11,16,14,x+L*.06);const n=V.length/10;for(let i=n-17*15;i<n;i++)V[i*10+2]+=s*z;disc(x+L*.065,y,s*z,pr,5);cyl(x-.02,y,s*z,.09,.16,13,'x',12);}for(let i=0;i<4;i++)blob(X-L*.36-i*.12,cy+R*.92,s*b*(.12+.06*i),.1,.035,.16,12,.2,0,6);}
 const w=.2*k;for(const s of[-1,1]){wheelP(X-L*.5,w,s*R*1.1,w,w*.6);tube([[X-L*.5,w,s*R*1.1],[X-L*.46,cy-R*.4,s*R*.6]],.03,7);}wheelP(X-L*.14,w,0,w,w*.6);tube([[X-L*.14,w,0],[X-L*.14,cy-R*.5,0]],.03,7);for(let i=0;i<2;i++)for(const s of[-1,1]){blob(X-L*(.24+i*.1),cy-R*.4,s*R*.4,.13,.03,R*.3,17,.3,0,5);blob(X-L*(.24+i*.1)-.13,cy-R*.1,s*R*.4,.03,R*.32,R*.28,17,.3,0,5);}return{L,W,H,R:.75,Lm:L*.94/k,r:R,wx:0,wc:.4,by:cy,lift:.8,lv:5,win:0,c0:0,c1:L*.26/k,cw:3,cy:0,rx:X,ry:cy};}
function flyer(d,k,L,W,H){const b=W/2,rc=1.98*k,y0=.55*k,y1=y0+1.85*k,x0=.4;for(const y of[y0,y1])for(const s of[-1,1])surf([{x:x0,y,z:0,c:rc,t:.045},{x:x0,y:y-.03,z:b*.8,c:rc,t:.045},{x:x0-.08,y:y-.06,z:b,c:rc*.8,t:.04}],s,16);for(let i=0;i<9;i++){const z=lerp(-b*.95,b*.95,i/8);for(const e of[.06,.8])tube([[x0-rc*e,y0,z],[x0-rc*e,y1,z]],.018,20);if(i<8){const z2=lerp(-b*.95,b*.95,(i+1)/8);tube([[x0-rc*.06,y0,z],[x0-rc*.06,y1,z2]],.004,7);tube([[x0-rc*.06,y1,z],[x0-rc*.06,y0,z2]],.004,7);}}
 for(const s of[-1,1]){for(const y of[y0+.1,y0+.75])surf([{x:x0+2.6*k,y,z:0,c:.75*k,t:.05},{x:x0+2.6*k,y,z:.95*k,c:.7*k,t:.05}],s,16,1);tube(bez([x0-rc,.10,s*.6*k],[x0,.06,s*.6*k],[x0+1.6*k,.05,s*.6*k],[x0+2.7*k,y0+.75,s*.55*k],16),.02,20);tube([[x0,y0,s*.6*k],[x0+2.4*k,y0+.1,s*.6*k]],.015,20);surf([{x:x0-3.0*k,y:y0+.1,z:s*.32*k*s,c:.55*k,t:.05,a:1.57},{x:x0-3.0*k,y:y1-.1,z:.32*k,c:.55*k,t:.05,a:1.57}],s,16,1);for(const y of[y0+.2,y1-.2])tube([[x0-rc,y,s*.3*k],[x0-3.1*k,y,s*.32*k]],.012,20);disc(x0-rc-.18,(y0+y1)/2,s*1.55*k,1.3*k,2);tube([[x0-rc*.3,(y0+y1)/2,s*1.55*k],[x0-rc-.2,(y0+y1)/2,s*1.55*k]],.02,7);}
 blob(x0-rc*.5,y0+.18,.45*k,.32,.15,.13,10,.3);blob(x0-rc*.35,y0+.13,-.35*k,.5,.08,.13,2,.8);blob(x0-rc*.35+.55,y0+.18,-.35*k,.09,.09,.09,6.2,1);cyl(x0-.05,y1-.35,.2,.06,.5,3,'y',14);return{L,W,H,R:.4,Lm:d.L,r:.5,wx:0,wc:.6,by:1,lift:.8,lv:7,win:0,c0:0,c1:0,cw:0,cy:0,rx:0,ry:1};}
function zeppelin(d,k,L,W,H){const R=W/2,cy=R*1.12,X=L/2;body(L,s=>{const p=Math.pow(Math.sin(Math.pow(s,.72)*Math.PI),.62);return{r:R*p,h:R*p,d:R*p,y:cy};},0,90,48);for(const a of[0,1,2,3]){const q=a*1.5708+.0;const c=Math.cos(q),e=Math.sin(q);const S1=[{x:-X+L*.17,y:cy+c*R*.35,z:e*R*.35,c:L*.13,t:.06,a:1.57-q*1},{x:-X+L*.12,y:cy+c*R*1.02,z:e*R*1.02,c:L*.07,t:.05,a:1.57-q}];surf(S1,1,14,1);}blob(X-L*.17,cy-R*.99,0,.42,.13,.16,0.4,.4);for(const s of[-1,1])for(const x of[.02,-.16]){const y=cy-R*.78,z=s*R*.82;body(.5,q=>{const p=Math.pow(Math.sin(clamp(q,.02,1)*Math.PI),.6)*.09;return{r:p,h:p,d:p,y};},11,14,12,L*x);const n=V.length/10;for(let i=n-15*13;i<n;i++)V[i*10+2]+=z;disc(L*x-.55,y,z,.3,4);tube([[L*x-.25,y,z],[L*x-.25,cy-R*.6,s*R*.7]],.015,7);}for(let i=0;i<12;i++)blob(lerp(X*.72,-X*.66,i/11),cy,0,L/30,R*.55,R*.55,12,.6,0,8);return{L,W,H,R:R/k,Lm:d.L,r:R,wx:0,wc:.01,by:cy,lift:.6,lv:3,win:0,c0:0,c1:0,cw:0,cy:0};}
/* flying wing and blended body */
function wingy(d,o,k,L,W,H){const b=W/2,cy=H*.5+.12,X=L/2,sw=Math.tan((o.sw||35)*Math.PI/180),n=o.bwb;const S1=n?[{x:X,y:cy,z:0,c:L*.86,t:.17},{x:X-L*.10,y:cy,z:b*.10,c:L*.76,t:.17},{x:X-L*.38,y:cy,z:b*.26,c:L*.42,t:.14},{x:X-L*.55,y:cy+.03,z:b*.42,c:L*.22,t:.12},{x:X-L*.80,y:cy+.10,z:b*.96,c:L*.08,t:.10},{x:X-L*.85,y:cy+.3,z:b,c:L*.05,t:.09,a:1.2}]:[{x:X,y:cy,z:0,c:L*.84,t:.16},{x:X-b*.12*sw,y:cy,z:b*.12,c:L*.72,t:.14},{x:X-b*.3*sw,y:cy,z:b*.3,c:L*.40,t:.12},{x:X-b*.34*sw,y:cy,z:b*.36,c:L*.33,t:.1},{x:X-b*.97*sw,y:cy,z:b*.94,c:L*.24,t:.08},{x:X-b*sw,y:cy,z:b,c:L*.04,t:.05}];for(const s of[-1,1]){surf(S1,s,0.4);if(n){fanjet(X-L*.66,cy+L*.10,s*b*.12,(o.ed||2)*k/2,(o.ed||2)*k*1.1);surf([{x:X-L*.75,y:cy+.02,z:b*.3,c:L*.14,t:.09,a:1.57},{x:X-L*.86,y:cy+L*.12,z:b*.32,c:L*.07,t:.09,a:1.57}],s,14,1);}else{blob(X-L*.48,cy+L*.055,s*b*.15,L*.17,Math.min(L*.035,b*.032),b*.055,0.4,.6);blob(X-L*.32,cy+L*.06,s*b*.15,.03,L*.02,b*.045,2,.4);}surf(S1.slice(2,5).map(p=>({...p,x:p.x-p.c*.2,c:p.c*.5,t:p.t*.7})),s,12,1);const w=.55*k;for(const p of[-1,1])for(const q of[-.5,.5])wheelP(-L*.06+p*w,w,s*b*.16+q*w,w,w*.6);tube([[-L*.06,w,s*b*.16],[-L*.06,cy,s*b*.16]],.06,7);}blob(X-L*.17,cy+L*.05,0,L*.10,Math.min(L*.045,b*.075),b*.05,0.4,.8);blob(X-L*.115,cy+L*.068,0,L*.05,L*.024,b*.042,8,.8);const w=.45*k;wheelP(X-L*.2,w,0,w,w*.6);tube([[X-L*.2,w,0],[X-L*.2,cy,0]],.05,7);if(n)for(let i=0;i<10;i++)for(let j=0;j<14;j++){const z=(j-6.5)*b*.022;if(Math.abs(z)>b*.04+i*b*.013)continue;blob(X-L*(.2+i*.045),cy+.06,z,.08,.05,b*.008,17,.3,0,4);}return{L,W,H,R:1,Lm:d.L,r:.6,wx:-L*.1,wc:L*.2,by:cy,lift:.6,lv:n?5:4,win:0,c0:0,c1:0,cw:0,cy:0,rx:X-L*.115,ry:cy+L*.045,rr:L*.034};}
function build(d){V=[];I=[];const o=plane(d);o.v=new Float32Array(V);o.i=new Uint32Array(I);o.d=d;V=I=null;return o;}
function mono(P){const n=P.length,X=P.map(p=>p[0]),Y=P.map(p=>p[1]);return x=>{let i=0;while(i<n-2&&x>X[i+1])i++;const t=clamp((x-X[i])/(X[i+1]-X[i]),0,1);return lerp(Y[i],Y[i+1],t);};}
/* ---------- shaders ---------- */
const ENV=`uniform vec4 uL;uniform vec3 ac;
float bx(vec2 q,vec2 c,vec2 h,float s){vec2 d=abs(q-c)-h;return (1.-smoothstep(0.,s,d.x))*(1.-smoothstep(0.,s,d.y));}
vec3 env(vec3 d,float r){vec3 c=mix(vec3(.012,.013,.016),vec3(.05,.052,.06),smoothstep(-.25,.5,d.y));c+=ac*.10*exp(-pow(d.y*3.2,2.));float s=.05+r*1.6;
 if(d.y>.02){vec2 q=d.xz/d.y;float k=smoothstep(.02,.2,d.y);c+=vec3(1.,.985,.96)*3.6*bx(q,vec2(.1,0.),vec2(2.7,.30),s)*uL.x*k;c+=vec3(.86,.93,1.)*2.0*(bx(q,vec2(0.,1.75),vec2(3.4,.13),s)+bx(q,vec2(0.,-1.75),vec2(3.4,.13),s))*uL.y*k;c+=vec3(1.)*.9*bx(q,vec2(4.6,0.),vec2(.3,1.5),s)*uL.z*k;c+=vec3(1.)*.8*bx(q,vec2(-4.6,0.),vec2(.3,1.5),s)*uL.z*k;}
 float w=abs(d.z);if(w>.05){vec2 q=d.xy/w;c+=mix(vec3(1.),ac,.35)*.75*bx(q,vec2(0.,.42),vec2(2.4,.035),s*.4)*uL.z*smoothstep(.05,.4,w);}
 if(d.y<0.)c*=mix(1.,.35,smoothstep(0.,-.4,d.y));return c;}`;
const VS=`#version 300 es
layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec4 a;uniform mat4 M;uniform vec4 pos;uniform float flip,yw,bank,pitch,by;uniform vec3 eye;out vec3 vp,vo,vn,vd;out vec4 va;flat out float vm;
void main(){vec3 q=p,m=n;vo=q;va=a;vm=a.w;q.y-=by;float c=cos(bank),s=sin(bank);q.yz=vec2(q.y*c-q.z*s,q.y*s+q.z*c);m.yz=vec2(m.y*c-m.z*s,m.y*s+m.z*c);c=cos(pitch);s=sin(pitch);q.xy=vec2(q.x*c-q.y*s,q.x*s+q.y*c);m.xy=vec2(m.x*c-m.y*s,m.x*s+m.y*c);q.y+=by;
 float cy=cos(yw),sy=sin(yw);q.xz=vec2(q.x*cy-q.z*sy,q.x*sy+q.z*cy);m.xz=vec2(m.x*cy-m.z*sy,m.x*sy+m.z*cy);vec3 w=q+pos.xyz;w.y*=flip;m.y*=flip;vp=w;vn=m;vec3 d=w-eye;d.y*=flip;d.xz=vec2(d.x*cy+d.z*sy,-d.x*sy+d.z*cy);c=cos(pitch);s=sin(pitch);d.xy=vec2(d.x*c+d.y*s,-d.x*s+d.y*c);c=cos(bank);s=sin(bank);d.yz=vec2(d.y*c+d.z*s,-d.y*s+d.z*c);vd=d;gl_Position=M*vec4(w,1.);}`;
const FS=`#version 300 es
precision highp float;in vec3 vp,vo,vn,vd;in vec4 va;flat in float vm;out vec4 o;uniform vec3 eye,paint,paint2;uniform vec4 fus,cab,room;uniform float ph,xr,mir,tm,fly,wash;${ENV}
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
float ln(float x,float c,float w){return 1.-smoothstep(w,w+max(fwidth(x)*1.2,.0015),abs(x-c));}
float rb(vec2 q,vec2 h,float r){vec2 d=abs(q)-h+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}
vec3 skye(vec3 d,float r){float h=d.y;vec3 c=mix(vec3(.55,.68,.86),vec3(.10,.24,.52),smoothstep(0.,.8,h));c=mix(c,vec3(1.,.78,.55),exp(-abs(h)*6.)*.6);c=mix(c,vec3(.62,.66,.74),smoothstep(0.,-.25,h));vec3 s=normalize(vec3(-.5,.42,.6));c+=vec3(1.,.86,.62)*pow(max(0.,dot(d,s)),mix(260.,14.,r))*mix(5.,.7,r);return c;}
/* looking in through the glass: ray p,d in a cabin. ce middle, hf half size, sill height of the glass foot. returns colour, a = how much sky shows through */
float ell(vec3 p,vec3 d,vec3 c,vec3 r){vec3 q=(p-c)/r,e=d/r;float a=dot(e,e),b=dot(q,e),h=b*b-a*(dot(q,q)-1.);return h<0.?1e5:(-b-sqrt(h))/a;}
vec4 inside(vec3 p,vec3 d,vec3 ce,vec3 hf,float sill,float kind){d=normalize(d);vec3 q=p-ce;vec3 inv=1./(d+vec3(1e-5));vec3 t3=(hf*sign(d)-q)*inv;t3=max(t3,vec3(.001));float tb=min(t3.x,min(t3.y,t3.z));vec3 h=q+d*tb;vec4 c;
 bool wide=kind<1.5;vec3 warm=vec3(1.,.86,.66);
 if(tb==t3.y)c=h.y>0.?vec4(vec3(.40,.43,.46),0.):vec4(vec3(.10,.115,.13),0.);
 else if(tb==t3.x)c=d.x<0.?vec4(mix(vec3(.17,.20,.235),vec3(.34,.37,.40),smoothstep(-.6,.8,h.y/hf.y)),0.):vec4(vec3(.16,.2,.25),wide?.5:.9);
 else c=vec4(mix(vec3(.16,.19,.22),vec3(.30,.34,.38),smoothstep(-.4,.7,h.y/hf.y)),h.y+ce.y>sill?.9:0.);
 /* instrument panel */float xp=ce.x+hf.x*(wide?.38:.52),tp=(xp-p.x)*inv.x;if(tp>0.&&tp<tb){vec3 g=p+d*tp;if(g.y<sill+hf.y*.04){vec2 u=vec2(g.z/hf.z,(g.y-sill)/hf.y);c=vec4(vec3(.07,.08,.095),0.);vec2 f=vec2(fract(u.x*2.6+.5),fract(-u.y*2.2));float sc=step(.16,f.x)*step(f.x,.84)*step(.2,f.y)*step(f.y,.85);c.rgb+=sc*mix(vec3(.10,.42,.62),vec3(.55,.36,.12),step(.62,fract(sin(floor(u.x*2.6+.5)*12.9)*43.)))*1.1;tb=tp;}}
 /* two pilots, or one in a fighter */for(int i=0;i<2;i++){float s=kind>3.5?0.:(i==0?-1.:1.)*hf.z*.44;if(kind>3.5&&i==1)break;float u=kind>3.5?hf.z*1.75:hf.z;vec3 b=vec3(ce.x-hf.x*(kind>3.5?.10:.30),kind>3.5?sill-hf.y*.25:sill,s);
  float a=ell(p,d,b+vec3(-u*.16,-u*.10,0.),vec3(u*.13,u*.52,u*.27));if(a>0.&&a<tb){tb=a;c=vec4(vec3(.19,.22,.26)+.06*d.y,0.);}
  a=ell(p,d,b+vec3(0.,-u*.20,0.),vec3(u*.17,u*.30,u*.25));if(a>0.&&a<tb){tb=a;vec3 g=p+d*a;c=vec4(kind>3.5?vec3(.24,.27,.17):vec3(.72,.75,.80)*(.8+.4*(g.y-b.y)/u),0.);}
  a=ell(p,d,b+vec3(u*.02,u*.20,0.),vec3(u*.135,u*.165,u*.13));if(a>0.&&a<tb){tb=a;vec3 g=(p+d*a-b)/u;c=vec4(kind>3.5?(g.x>.06&&g.y<.27&&g.y>.13?vec3(.9,.62,.22):vec3(.80,.82,.84)):g.y>.25||g.x<-.02?vec3(.10,.09,.09):vec3(.62,.44,.33),0.);}}
 c.rgb*=c.rgb*.55+.62;return c;}
void main(){float m=vm;if((m>11.5&&m<13.5||m>16.5&&m<18.5)&&xr<.02)discard;if(fly>.5&&(m>3.5&&m<4.5||m>6.5&&m<7.5))discard;
 bool shell=m<1.5||m>10.5&&m<11.5||m>13.5&&m<14.5||m>7.5&&m<8.5;if(ph>.5){if(ph<1.5?shell:!shell)discard;}
 vec3 n=normalize(vn),v=normalize(eye-vp);float nv=dot(n,v);if(nv<0.){n=-n;nv=-nv;}nv=clamp(nv,0.,1.);
 vec3 col=vec3(.86,.87,.89);float me=0.,ro=.14,cc=1.,spec=.04;vec3 em=vec3(0.);bool glass=false;float lv=fus.z;float L=fus.y;vec3 white=vec3(.80,.815,.835);
 if(m<.2){/* fuselage: s from the nose, angle 0 top to 1 belly */
  float x=va.x*L,a=va.y,R=fus.x;float y=cos(a*3.14159);
  if(lv<.5){col=white;float b=smoothstep(.0,.02,a-(.70-.10*smoothstep(.55,1.,va.x)));float sweep=smoothstep(0.,.006,va.x-(.80-.20*(a-.1)));col=mix(col,vec3(.50,.52,.55),b);col=mix(col,paint,sweep);}
  else if(lv<1.5){col=paint;col=mix(col,vec3(.55),smoothstep(.0,.02,a-.8)*.4);}
  else if(lv<2.5){/* old airliner: polished metal, white roof, cheat line */col=vec3(.72,.74,.77);me=1.;ro=.16;if(a<.40){col=white;me=0.;ro=.14;}float st=smoothstep(.055,.05,abs(a-.44-.10*smoothstep(.12,.0,va.x)));if(st>.5){col=paint;me=0.;ro=.14;}if(abs(a-.515)<.006){col=paint;me=0.;}}
  else if(lv<3.5){col=vec3(.66,.68,.71);me=.85;ro=.26;float ri=ln(fract(va.x*24.),.5,.012)+ln(fract(a*8.),.5,.008);col*=1.-.25*ri;}
  else if(lv<4.5){col=paint;ro=.5;cc=.3;float q=ns(vo.xz*1.1+vec2(3.,vo.y*1.4))*.6+ns(vo.xz*2.6)*.4;if(paint.g>paint.b*1.25)col=mix(paint,paint*vec3(.42,.52,.45),smoothstep(.47,.52,q));else col=mix(paint,paint*.72,smoothstep(.5,.56,q)*.7);if(a>.68)col=mix(col,vec3(.45,.49,.53),smoothstep(.68,.72,a));}
  else if(lv<5.5){col=mix(paint2*.86,paint,smoothstep(.0,.015,a-.47-.12*sin(va.x*5.)));}
  else if(lv<6.5){col=white;float w=smoothstep(.0,.012,a-.52-.07*va.x),w2=smoothstep(.04,.035,abs(a-.47-.07*va.x));col=mix(col,paint,max(w,0.));col=mix(col,paint*.4+.02,w2*(1.-w));}
  else{col=paint2;ro=.65;cc=.18;}
  /* panel lines */
  float px=max(fwidth(x),.001);if(lv<6.5){float g=ln(fract(x/3.2),.5,.0022)*.22;col*=1.-g*(1.-smoothstep(.02,.12,px));}
  float side=abs(vo.z);
  /* windows */
  if(fus.w>.5&&x>max(cab.y*1.5,R*2.2)&&va.x<.835-.02*fus.x){float pit=.533,rows=fus.w>1.5&&fus.w<2.5?2.:1.;for(float r=0.;r<rows;r++){float ac0=rows>1.5?(r<.5?.545:.315):.415;float dy=(a-ac0)*3.14159*R;vec2 q=vec2((fract(x/pit)-.5)*pit,dy);float d=rb(q,vec2(.125,.185),.11);float vis=1.-smoothstep(.10,.34,px);float gl=(1.-smoothstep(0.,.02+px*.6,d))*vis;float rim=(1.-smoothstep(.02,.045+px*.6,d))*vis;col=mix(col,col*.62,rim*.6);float lit=step(.35,hs(vec2(floor(x/pit),r+sign(vo.z)*7.)));if(gl>.5){col=vec3(.012,.016,.022);me=0.;ro=.05;em+=vec3(1.,.80,.50)*lit*mix(.55,.12,fly);}if(vis<.5&&abs(dy)<.2){col=mix(col,vec3(.05,.055,.06),.78*(1.-vis));em+=vec3(1.,.8,.5)*.05*(1.-vis);}}}
  if(fus.w>2.5&&x>cab.y*1.18&&va.x<.30){float dy=(a-.245)*3.14159*R;vec2 q=vec2((fract(x/.533)-.5)*.533,dy);if(rb(q,vec2(.125,.18),.11)<0.){col=vec3(.012,.016,.022);em+=vec3(1.,.8,.5)*.4*step(.4,hs(vec2(floor(x/.533),3.)));}}
  /* doors */
  if(fus.w>.5&&R>1.){for(int i=0;i<3;i++){float dx=i==0?max(R*2.6,cab.y*1.45):i==1?L*.52:L*.80;float dy=(a-.46)*3.14159*R;float d=abs(rb(vec2(x-dx,dy),vec2(.5,.95),.18));col*=1.-.55*(1.-smoothstep(.02,.03+px,d));if(rb(vec2(x-dx,dy),vec2(.48,.92),.18)<0.&&em.x>0.){em=vec3(0.);col=lv<1.5?(lv<.5?white:paint):col;}}}
  /* flight deck glass */
  if(cab.z>.5){float r1=room.w,h=(vo.y-room.y)/r1,za=abs(vo.z)/r1,seal=0.;
   if(cab.z<1.5){/* airliner: two windscreens in front, two side panes each side, in a band of even height */float lo=cab.x,hi=lo+cab.w,xe=cab.y,pz=.50,e0=x/R;float xn=xe/R;float x1=xn*.60;
     float tl=(h-lo)/(hi-lo);if(tl>-.2&&tl<1.25&&x<xe*1.1&&a<.5){float ed=1e3;float zc=pz+.05*(1.-tl);/* pane 1 between the middle post and the corner post */
      float up=hi-.05*smoothstep(.2,1.,e0/xn),dn=lo+.03*smoothstep(.3,1.,e0/xn);float ver=min(up-h,h-dn);float ny=max(.35,length(vec2(1.)));
      float A=min(ver,min(za-.030,zc-za));float xs=e0+.22*(tl-.5);float side=za-zc-.055;float B=min(ver,min(side,x1-xs));float Q=min(ver-.02*smoothstep(x1,xn,xs),min(xs-x1-.055,min(side,xn-xs-.32*max(0.,tl-.55))));float dd=max(A,max(B,Q));float fw=max(fwidth(h),.002);
      if(dd>.012)glass=true;else if(dd>-.022){seal=1.;}}}
   else if(cab.z<2.5){/* light aircraft */float k2=va.x;float A=min(min(a-.03,.40-a),min((k2-.205-a*.10)*3.,(.292-k2+.05*(a-.2))*3.));float side=min(a-.17,.455-a);float B=min(side,min((k2-.312-.03*(a-.2))*3.,(.400-k2)*3.)),Q=min(side,min((k2-.412)*3.,(.50-.10*(a-.17)-k2)*3.));A=min(A,min(a-.03,(k2-.205-a*.10)*3.));float dd=max(A,max(B,Q));if(dd>.010)glass=true;else if(dd>-.010)seal=1.;}
   else{/* helicopter and air taxi: a bubble with thin bars */float k2=x/cab.y;float lim=.66-.20*k2;float A=min(min(k2-.10,.62-k2)*.8,min(a-.018,lim-a));float B=min(min(k2-.67,1.02-k2-.25*max(0.,a-.35))*.8,min(a-.20,.53-a));float bar=abs(a-.40-.06*k2)-.010;A=min(A,k2>.30?bar:1.);float dd=max(A,B);if(fus.w<.5&&cab.w>.5){float g=(x-cab.y*1.12)/(cab.y*.60);float f=fract(g);dd=max(dd,min(min(f-.06,.94-f)*.5,min(min(a-.25,.50-a),min(g,2.-g))));}if(dd>.006)glass=true;else if(dd>-.012)seal=1.;}
   if(seal>.5){col=mix(col*.4,vec3(.07,.08,.09),.6);me=0.;ro=.4;cc=.4;em=vec3(0.);}}
  if(va.x<.012&&lv<4.&&lv>.5)col=vec3(.05);
 }else if(m<.5){col=lv<.5||lv>1.5&&lv<2.5?white*.86:lv<3.5&&lv>2.5?vec3(.66,.68,.71):lv>4.5&&lv<6.5?paint:paint;if(lv>3.5&&lv<4.5){ro=.5;cc=.3;float q=ns(vo.xz*1.1+3.);col=mix(paint,paint*.72,smoothstep(.5,.56,q)*.7);if(paint.g>paint.b*1.25)col=mix(paint,paint*vec3(.42,.52,.45),smoothstep(.47,.52,q));}if(lv>1.5&&lv<2.5){me=1.;col=vec3(.72,.74,.77);}}
 else if(m<1.5){/* wing: span and chord */float s=va.x,c=va.y;col=vec3(.56,.58,.61);me=.35;ro=.3;cc=.6;if(lv>3.5&&lv<4.5){col=paint;me=0.;ro=.5;cc=.3;float q=ns(vo.xz*1.1+vec2(3.,0.))*.6+ns(vo.xz*2.6)*.4;if(paint.g>paint.b*1.25)col=mix(paint,paint*vec3(.42,.52,.45),smoothstep(.47,.52,q));else col=mix(paint,paint*.72,smoothstep(.5,.56,q)*.7);if(va.z<0.)col=vec3(.45,.49,.53);}
  if(lv>1.5&&lv<2.5){col=vec3(.72,.74,.77);me=1.;ro=.2;}if(lv>4.5&&lv<6.5){col=lv<5.5?paint2*.86:white;me=0.;ro=.16;cc=1.;if(s>.86)col=paint;}
  float le=smoothstep(.055,.05,c);if(lv<2.5&&le>.5){col=vec3(.80);me=1.;ro=.08;}
  float w=.0035;float li=0.;if(c>.70)li=max(li,max(ln(s,.33,w),max(ln(s,.62,w),ln(s,.90,w))));li=max(li,ln(c,.72,.006)*step(s,.92)*step(.06,s));li=max(li,ln(c,.16,.004)*step(s,.95));col*=1.-.45*li;if(c<.72&&c>.16)col*=1.-.08*ln(fract(s*9.),.5,.02);}
 else if(m<2.5){col=vec3(.017);ro=.45;cc=.25;}
 else if(m<3.5){col=vec3(.80,.81,.83);me=1.;ro=.07;cc=.2;if(va.x>.06)col*=.55;}
 else if(m<4.5){col=vec3(.013);ro=.75;cc=.05;}
 else if(m<5.5){float r=va.y,an=va.x,N=va.z;float b=fract(an*N/6.2832+r*r*1.15-tm*1.6);col=mix(vec3(.02,.022,.025),vec3(.36,.38,.42),smoothstep(.0,.75,b)*smoothstep(1.,.86,b));me=.9;ro=.25;col*=smoothstep(1.02,.75,r)*.8+.2;if(r<.05)col=vec3(.02);}
 else if(m<6.1){float r=va.y,N=max(va.z,2.),q=va.x*N/6.2832-tm*(fly>.5?7.:.55);float b=abs(fract(q)-.5)*6.2832/N*r;float w=mix(.055,.075,sin(r*3.14))*(1.-smoothstep(.86,1.,r)*.6)*(N>4.5?.62:1.);if(fly>.5){float a=.16+.12*smoothstep(.5,0.,abs(fract(q)-.5));if(fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))>a||r<.1)discard;}else if(b>w||r>.995)discard;col=r>.93?vec3(.85,.6,.05):r>.88?vec3(.03):vec3(.05,.052,.058);ro=.3;cc=.7;if(lv>6.5){col=vec3(.32,.16,.06);}}
 else if(m<6.5){col=vec3(.12,.07,.04);ro=.6;cc=.2;}
 else if(m<7.5){col=vec3(.58,.60,.63);me=.9;ro=.25;cc=.2;}
 else if(m<8.5){glass=true;}
 else if(m<10.5){col=vec3(.30,.29,.29);me=1.;ro=.28;cc=.1;}
 else if(m<11.5){col=lv<.5?white:lv>1.5&&lv<2.5?vec3(.72,.74,.77):lv>3.5&&lv<4.5?paint:lv<1.5?paint:white;if(lv>1.5&&lv<2.5){me=1.;ro=.16;}if(va.x<.05&&lv<3.5){col=vec3(.82);me=1.;ro=.06;}col*=1.-.5*ln(va.x,.30,.004)-.5*ln(va.x,.62,.004);if(lv<.5)col=mix(col,paint,smoothstep(.30,.302,va.x)*smoothstep(.62,.618,va.x));}
 else if(m<12.5){col=vec3(.03,.16,.34);em=vec3(.05,.55,1.)*(.20+.5*pow(.5+.5*sin(tm*2.2-vo.z*1.6),6.))*xr;}
 else if(m<13.5){col=vec3(.9,.28,.02);em=vec3(1.,.32,.04)*(.35+.25*sin(tm*9.+vo.x*4.))*xr;}
 else if(m<14.5){/* tail colours */float s=va.x;col=paint;if(lv>1.5&&lv<2.5){col=mix(vec3(.72,.74,.77),paint,step(.30,s)*step(s,.78));me=s>.3&&s<.78?0.:1.;}if(lv>6.5){col=paint;ro=.6;cc=.2;}if(lv>3.5&&lv<4.5){ro=.5;cc=.3;}if(lv<.5){col=mix(col,min(paint*1.9+.05,vec3(1.)),smoothstep(.004,.0,abs(va.y-.62+.5*s)-.10));}col*=1.-.5*ln(va.y,.68,.006)*step(.1,s);}
 else if(m<15.5){float q=fract(va.x/6.2832+va.y*1.2-tm*.55);col=va.y>.0?mix(vec3(.02),vec3(.85),step(.82,q)):vec3(.2);if(lv>3.5)col=vec3(.03);ro=.2;}
 else if(m<16.5){/* cloth */col=paint2;ro=.8;cc=.06;float r=ln(fract(va.x*(lv>6.5?16.:12.)),.5,.03);col*=1.-.22*r;col*=.93+.1*ns(vo.xz*5.);}
 else if(m<17.5){col=ac*.45+.06;em=ac*.16*xr;ro=.6;cc=.1;}
 else if(m<18.5){col=vec3(.6);em=vec3(.25,.28,.32)*xr;}
 else if(m<19.5){float r=va.y,N=va.z,q=va.x*N/6.2832-tm*(fly>.5?5.:.22);float b=abs(fract(q)-.5)*6.2832/N*r;if(fly>.5){if(fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))>.20+.16*smoothstep(.5,0.,abs(fract(q)-.5))||r<.05)discard;}else if(b>.030||r>.995)discard;col=r>.94?vec3(.85,.6,.05):vec3(.06,.062,.07);ro=.35;cc=.6;}
 else{col=vec3(.42,.25,.11);ro=.55;cc=.3;}
 vec3 r=reflect(-v,n);float F=pow(1.-nv,5.);vec3 c;
 if(xr>.02&&(shell||glass)){float f=pow(1.-nv,2.0);vec3 e=env(r,.05);o=vec4((ac*.55+.25)*f*1.15+e*.16*f,clamp(f*.55,0.,1.));o*=xr;if(xr>.98)return;}
 vec3 E0=fly>.01?mix(env(r,ro*.18),skye(r,ro),fly):env(r,ro*.18),E1=fly>.01?mix(env(r,.35+ro),skye(r,.8)*.8,fly):env(r,.35+ro);
 if(glass){vec3 e=fly>.01?mix(env(r,0.),skye(r,.02),fly):env(r,0.);float r1=room.w,kd=m>7.5&&m<8.5?4.:cab.z;vec3 d=vd,hf,ce;float sill;
  if(kd>3.5){hf=vec3(r1*2.3,r1*.62,r1*.50);ce=vec3(room.x,room.y+r1*.80,0.);sill=ce.y+r1*.06;}
  else if(kd<1.5){float R1=r1,xb=room.x-cab.y/fus.x*r1;hf=vec3((room.x-xb)*.52,r1*.62,r1*.86);ce=vec3(xb+hf.x*.98,room.y+(cab.x+.02)*r1,0.);sill=room.y+(cab.x-.04)*r1;}
  else if(kd<2.5){float ln2=fus.y/fus.x*r1;hf=vec3(ln2*.155,r1*.85,r1*.88);ce=vec3(room.x-ln2*.36,room.y+r1*.15,0.);sill=room.y+r1*.18;}
  else{float ln2=cab.y/fus.x*r1;hf=vec3(ln2*.56,r1*.90,r1*.92);ce=vec3(room.x-ln2*.62,room.y,0.);sill=room.y-r1*.10;}
  vec4 q=inside(vo,d,ce,hf,sill,kd);vec3 thru=mix(vec3(.13,.185,.25),fly>.01?skye(normalize(vp-eye),.6)*.8:vec3(.13,.185,.25),fly);vec3 in3=mix(q.rgb,thru,q.a)*mix(.80,1.05,fly);
  vec3 tint=vec3(.80,.93,1.);float sh=smoothstep(-.2,1.,n.y);c=in3*tint*(.62+.38*nv)+vec3(.022,.040,.060)*(.5+sh);c=mix(c,e,.10+.80*F)+e*.10+vec3(.10,.13,.17)*pow(1.-nv,2.5)*uL.x;c*=mix(uL.x*.92+.08,1.,fly);}
 else{float up=n.y*.5+.5;vec3 amb=mix(vec3(.10,.105,.115)*up+.02,vec3(.26,.33,.44)*up+vec3(.13,.12,.12),fly);float key=max(0.,dot(n,normalize(mix(vec3(.15,1.,.35),vec3(-.5,.62,.6),fly))))*mix(uL.x,1.5,fly);float rimk=max(0.,dot(n,normalize(vec3(.2,.35,sign(eye.z)*1.))))*uL.z*(1.-fly*.7);
  c=col*(amb+key*.62+rimk*.30)*(1.-me*.55);c+=mix(vec3(spec),col*1.1,me)*E1*(me*.95+.05);c+=E0*(.045+.955*F)*cc*(1.-step(.4,ro)*.6);}
 float ao=mix(smoothstep(-.02,.6,vo.y+(n.y>0.?.4:0.)),1.,fly);c*=mix(.45,1.,ao);c+=em;
 c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));if(mir>.5){float k=exp(vp.y*1.1);c*=k*.55;}o=xr>.02&&(shell||glass)?o+vec4(c,1.)*(1.-xr):vec4(c,1.);}`;
const BGV=`#version 300 es
layout(location=0)in vec3 p;uniform mat4 M;out vec3 w;void main(){w=p;gl_Position=M*vec4(p,1.);}`;
const FLF=`#version 300 es
precision highp float;in vec3 w;out vec4 o;uniform vec3 eye;uniform vec4 foot[4];uniform vec2 fy;uniform float go,road,tm,fly;${ENV}
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){float sh=0.;for(int i=0;i<4;i++){if(foot[i].z<=0.)continue;vec2 e=w.xz-foot[i].xy;float a=i<2?fy.x:fy.y;e=vec2(e.x*cos(a)+e.y*sin(a),-e.x*sin(a)+e.y*cos(a));vec2 q=abs(e)-foot[i].zw*vec2(.93,.86);float d=length(max(q,0.))+min(max(q.x,q.y),0.);sh=max(sh,exp(-max(d,0.)*4.)*.62);sh=max(sh,exp(-max(d,0.)*1.3)*.4);}
 float r=length(w.xz*vec2(.55,1.));vec3 c=vec3(.028,.029,.033)*exp(-r*.32)*uL.x*2.2+ac*.05*exp(-r*.36)*uL.z;float al=mix(.70,.9,smoothstep(1.,9.,r))*(1.-smoothstep(9.,34.,length(w.xz)));
 float gr=hs(floor(w.xz*vec2(260.)));c*=.9+.2*gr;
 if(road>.01){float X=w.x+go;float ed=0.;for(int i=-1;i<2;i++){float zz=w.z-float(i)*3.2;float dash=i==0?step(.5,fract(X/7.)):1.;ed=max(ed,(1.-smoothstep(.05,.075,abs(zz)))*dash);}c+=vec3(.55)*ed*road*exp(-abs(w.x)*.06);float st=step(.985,hs(vec2(floor(w.z*24.),floor(X*.12))));c+=vec3(.05)*st*road;al=mix(al,.93,road)*(1.-smoothstep(9.,46.,length(w.xz)));}
 c*=1.-sh;al=mix(al,1.,sh*.85);float f=exp(-r*.10);vec3 e=c;e=pow(clamp(e,0.,1.),vec3(1./2.2));o=vec4(e*f,al*(1.-fly));}`;
const SKF=`#version 300 es
precision highp float;in vec3 w;out vec4 o;uniform vec2 R;uniform float hz,road,tm,go,fly,yaw,pit;uniform vec4 bg;${ENV}
float hs(float p){return fract(sin(p*91.7)*4375.5);}
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=p*2.03+17.;a*=.5;}return s;}
vec3 sky(vec2 u,float a){float f=.45;vec3 d=normalize(vec3((u.x-.5)*a*f,(u.y-hz)*f,-1.));float cp=cos(-pit),sp=sin(-pit);d.yz=vec2(d.y*cp-d.z*sp*-1.*-1.,d.z*cp+d.y*sp);float cy=cos(yaw-1.5708),sy=sin(yaw-1.5708);d.xz=vec2(d.x*cy-d.z*sy*-1.*-1.,d.x*sy+d.z*cy);
 vec3 c=mix(vec3(.62,.70,.82),vec3(.07,.17,.40),smoothstep(0.,.55,d.y));c=mix(c,vec3(1.,.66,.38),exp(-abs(d.y)*7.)*.75);vec3 s=normalize(vec3(-.5,.16,.6));float sd=max(0.,dot(d,s));c+=vec3(1.,.72,.42)*(pow(sd,900.)*6.+pow(sd,40.)*.5+pow(sd,6.)*.18);
 if(d.y<-.005){vec2 q=d.xz/-d.y;q.x-=tm*.55;float n=fb(q*.55),n2=fb(q*.55+vec2(.12,-.10));float cl=smoothstep(.34,.66,n);float li=clamp(.62+(n-n2)*3.,.25,1.25);vec3 cc=mix(vec3(.36,.40,.52),vec3(1.05,.90,.78),li);vec3 sea=mix(vec3(.05,.10,.20),vec3(.16,.22,.34),exp(d.y*3.));float k=exp(d.y*1.0)*0.+smoothstep(0.,-.10,d.y);c=mix(c,mix(sea,cc,cl),k);}
 else{vec2 q=d.xz/(d.y+.08);q.x-=tm*.03;float n=fb(q*vec2(.5,1.4));c+=vec3(1.,.86,.74)*smoothstep(.55,.9,n)*.22*smoothstep(.02,.3,d.y);}
 return c;}
void main(){vec2 u=gl_FragCoord.xy/R;float a=R.x/R.y;if(bg.a>.5){o=vec4(bg.rgb,1.);return;}vec2 q=vec2((u.x-.5)*a,u.y-hz);float g=exp(-dot(q*vec2(1.5,2.4),q*vec2(1.5,2.4))*3.);vec3 c=vec3(.006)+ac*.115*g*uL.z+vec3(.03,.031,.036)*exp(-abs(q.y)*7.)*uL.x;
 if(fly>.003){vec3 s=sky(u,a);s*=mix(1.,.55,smoothstep(.55,.15,u.y));c=mix(c,s*.62,fly);}
 c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5)-.5)/255.*1.6;o=vec4(pow(c,vec3(1./2.2)),1.);}`;
/* ---------- renderer ---------- */
let g,cv,P,PF,PS,raf=0,on=false,last=0,q0;const cars=[null,null];
const S={fly:0,tfly:0,bank:0,yaw:.62,ty:.62,pit:.1,tp:.1,zoom:1,tz:1,cy:.42,tcy:.42,cx:0,L:[1,1,1],acc:[1,.85,.1],tac:[1,.85,.1],xr:0,txr:0,lamps:1,tl:1,road:0,troad:0,go:0,sp:0,tsp:0,idle:0,look:null,vy:0,dirty:0,race:0,fit:1,tw:0,wide:0};
const mul=(a,b)=>{const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s;}return o;};
const prog=(v,f)=>{const s=(t,c)=>{const o=g.createShader(t);g.shaderSource(o,c);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));return o;},p=g.createProgram();g.attachShader(p,s(g.VERTEX_SHADER,v));g.attachShader(p,s(g.FRAGMENT_SHADER,f));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));const u={},n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=g.getActiveUniform(p,i).name.replace('[0]','');u[a]=g.getUniformLocation(p,a);}return{p,u};};
function upload(o,old){const b=old||{a:g.createVertexArray(),v:g.createBuffer(),i:g.createBuffer()};g.bindVertexArray(b.a);g.bindBuffer(g.ARRAY_BUFFER,b.v);g.bufferData(g.ARRAY_BUFFER,o.v,g.DYNAMIC_DRAW);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,b.i);g.bufferData(g.ELEMENT_ARRAY_BUFFER,o.i,g.DYNAMIC_DRAW);for(const[l,n,f]of[[0,3,0],[1,3,12],[2,4,24]]){g.enableVertexAttribArray(l);g.vertexAttribPointer(l,n,g.FLOAT,false,40,f);}g.bindVertexArray(null);b.n=o.i.length;return b;}
const hex=h=>[1,3,5].map(i=>Math.pow(parseInt(h.slice(i,i+2),16)/255,2.2));
function setup(){g=cv.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance'});if(!g)throw Error('no webgl2');P=prog(VS,FS);PF=prog(BGV,FLF);PS=prog('#version 300 es\nlayout(location=0)in vec3 p;out vec3 w;void main(){w=p;gl_Position=vec4(p.xy,1.,1.);}',SKF);const q=(a)=>{const v=g.createVertexArray(),b=g.createBuffer();g.bindVertexArray(v);g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array(a),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,3,g.FLOAT,false,0,0);g.bindVertexArray(null);return v;};q0={f:q([-60,0,-60,60,0,-60,-60,0,60,60,0,60]),s:q([-1,-1,0,3,-1,0,-1,3,0])};cars.forEach(c=>{if(c)c.gl=upload(c.o);});}
function put(i,d,opt={}){const o=build(d,opt.mix);const c=cars[i]&&cars[i].gl;let k={yaw:0,o,d,gl:g?upload(o,c):null,x:opt.x??(cars[i]?cars[i].x:0),tx:opt.tx??0,z:opt.z??(cars[i]?cars[i].z:0),roll:cars[i]?cars[i].roll:0,paint:hex(opt.col||d.col||'#c8102e'),paint2:hex(opt.col2||d.col2||'#e9edf2')};cars[i]=k;S.dirty=1;if(calm.matches)kick();return k;}
function clear(i){const c=cars[i];if(c&&c.gl&&g){g.deleteBuffer(c.gl.v);g.deleteBuffer(c.gl.i);g.deleteVertexArray(c.gl.a);}cars[i]=null;}
let swp=null;function swap(d,dir=1){if(calm.matches||!cars[0]){put(0,d,{x:0});return;}swp={d,dir,t:0,out:1};S.troad=.6;}
function M4(q){const{w,h}=q,asp=w/h;const c=cars[0],o=c?c.o:{L:4.5,W:1.8,H:1.5};let L=o.L,H=o.H,W=o.W;if(!S.race&&S.mk&&cars[1]){const b=cars[1].o,k=S.mk;L=lerp(L,b.L,k);H=lerp(H,b.H,k);W=lerp(W,b.W,k);}if(S.race&&cars[1]){L=Math.max(L,cars[1].o.L)+S.race*0;H=Math.max(H,cars[1].o.H);W=4.2;L+=S.gap||0;}
 const fov=.42,th=Math.tan(fov/2);const y=S.yaw,hw=Math.max(Math.abs(Math.cos(y))*W/2*.94,Math.abs(Math.sin(y))*L/2)+.12*Math.min(W,L)+Math.max(0,W-L)*.12;let D=hw/(th*Math.min(asp,1.75)*.95);D+=(Math.abs(Math.sin(y))*W/2+Math.abs(Math.cos(y))*L/2)*.42;D=Math.max(D,(H*1.25)/(th*(S.room||.56)*2)*1.0+1);S.fit+=(D-S.fit)*(S.snap?1:S.kf||1);D=S.fit*S.zoom;const T=[(S.tgx||0),H*.46,S.race?S.midz||0:0];const e=[T[0]+D*Math.cos(S.pit)*Math.cos(y),T[1]+D*Math.sin(S.pit),T[2]+D*Math.cos(S.pit)*Math.sin(y)];if(e[1]<.12&&S.fly<.4)e[1]=.12;
 const f=T.map((v,i)=>v-e[i]),l=Math.hypot(...f),F=f.map(v=>v/l),R=(()=>{const r=[F[1]*0-F[2]*1,F[2]*0-F[0]*0,F[0]*1-F[1]*0];const m=Math.hypot(...r);return r.map(v=>v/m);})(),U=[R[1]*F[2]-R[2]*F[1],R[2]*F[0]-R[0]*F[2],R[0]*F[1]-R[1]*F[0]];
 const Vw=new Float32Array([R[0],U[0],-F[0],0,R[1],U[1],-F[1],0,R[2],U[2],-F[2],0,-(R[0]*e[0]+R[1]*e[1]+R[2]*e[2]),-(U[0]*e[0]+U[1]*e[1]+U[2]*e[2]),F[0]*e[0]+F[1]*e[1]+F[2]*e[2],1]);const n=.15,z=160,p=new Float32Array([1/(th*asp),0,0,0,0,1/th,0,0,S.cx||0,-(1-2*S.cy),-(z+n)/(z-n),-1,0,0,-2*z*n/(z-n),0]);return{m:mul(p,Vw),e,D};}
function drawCar(c,mt,flip){const{u}=P,o=c.o;g.uniformMatrix4fv(u.M,false,mt.m);g.uniform3fv(u.eye,mt.e);g.uniform4f(u.pos,c.x,(c.y||0)+S.fly*(o.lift||0),c.z,0);g.uniform1f(u.flip,flip);g.uniform1f(u.yw,c.yaw||0);g.uniform1f(u.bank,(c.bank||0)+S.bank);g.uniform1f(u.pitch,S.pch||0);g.uniform1f(u.by,o.by);g.uniform1f(u.mir,flip<0?1:0);g.uniform3fv(u.paint,c.paint);g.uniform3fv(u.paint2,c.paint2);g.uniform4f(u.fus,o.R,o.Lm,o.lv,o.win);g.uniform4f(u.cab,o.c0,o.c1,o.cw,o.cy);g.uniform4f(u.room,o.rx||0,o.ry||0,0,o.rr||o.r);g.uniform1f(u.xr,S.xr);g.uniform1f(u.fly,S.fly);g.uniform1f(u.wash,S.wash||0);g.bindVertexArray(c.gl.a);const go=p=>{g.uniform1f(u.ph,p);g.drawElements(g.TRIANGLES,c.gl.n,g.UNSIGNED_INT,0);};if(S.xr>.02){go(1);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.depthMask(false);go(2);g.depthMask(true);g.disable(g.BLEND);}else go(0);}
function frame(t){if(!g||g.isContextLost())return;const D=Math.min(devicePixelRatio||1,2)*(S.q||1),w=cv.clientWidth,h=cv.clientHeight;if(!w)return;const W=Math.round(w*D),H=Math.round(h*D);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;}g.viewport(0,0,W,H);const mt=M4({w,h});const lights=p=>{g.uniform4f(p.u.uL,S.L[0],S.L[1],S.L[2],0);g.uniform3fv(p.u.ac,S.acc);if(p.u.tm)g.uniform1f(p.u.tm,t);};
 g.disable(g.DEPTH_TEST);g.useProgram(PS.p);lights(PS);g.uniform2f(PS.u.R,W,H);g.uniform1f(PS.u.hz,1-S.cy);g.uniform1f(PS.u.road,S.road);g.uniform1f(PS.u.go,S.go);g.uniform1f(PS.u.fly,S.fly);g.uniform1f(PS.u.yaw,S.yaw);g.uniform1f(PS.u.pit,S.pit);g.uniform4f(PS.u.bg,...(S.bg||[0,0,0,0]));g.bindVertexArray(q0.s);g.drawArrays(g.TRIANGLES,0,3);g.clear(g.DEPTH_BUFFER_BIT);g.enable(g.DEPTH_TEST);
 g.useProgram(P.p);lights(P);if(S.fly<.5&&!S.bg)for(const c of cars)if(c&&c.gl)drawCar(c,mt,-1);g.clear(g.DEPTH_BUFFER_BIT);
 g.useProgram(PF.p);lights(PF);g.uniformMatrix4fv(PF.u.M,false,mt.m);g.uniform3fv(PF.u.eye,mt.e);const ft=[];for(const c of cars)c&&c.gl?ft.push(c.x,c.z,c.o.L*.47,c.o.r*.8,c.x+c.o.wx*Math.cos(c.yaw||0),c.z+c.o.wx*Math.sin(c.yaw||0),c.o.wc,c.o.W*.46):ft.push(0,0,0,0,0,0,0,0);g.uniform4fv(PF.u.foot,ft);g.uniform2f(PF.u.fy,cars[0]&&cars[0].yaw||0,cars[1]&&cars[1].yaw||0);g.uniform1f(PF.u.go,S.go);g.uniform1f(PF.u.road,S.road);g.uniform1f(PF.u.fly,S.fly);if(S.fly<.99&&!S.bg){g.enable(g.BLEND);g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA);g.bindVertexArray(q0.f);g.drawArrays(g.TRIANGLE_STRIP,0,4);g.disable(g.BLEND);}
 g.useProgram(P.p);for(const c of cars)if(c&&c.gl){if(S.xr>.5){/* inner parts first, then the shell as light */g.uniform1f(P.u.busy,1);}drawCar(c,mt,1);}S.mt=mt;}
function step(n){raf=0;if(!on||S.hold)return;const dt=Math.min(.05,(n-last)/1000||.016);last=n;const cm=calm.matches,k=cm?1:1-Math.exp(-dt*5),ks=cm?1:1-Math.exp(-dt*3);S.kf=k;
 if(!S.drag){if(S.vy){S.ty+=S.vy*dt;S.vy*=Math.exp(-dt*2.4);if(Math.abs(S.vy)<.02)S.vy=0;}if(S.tw&&!cm&&n>S.idle)S.ty+=S.tw*dt;}
 S.yaw+=(S.ty-S.yaw)*k;S.pit+=(S.tp-S.pit)*k;S.zoom+=(S.tz-S.zoom)*ks;S.cy+=(S.tcy-S.cy)*k;S.xr+=(S.txr-S.xr)*k;if(Math.abs(S.txr-S.xr)<.02)S.xr=S.txr;S.lamps+=(S.tl-S.lamps)*k;S.road+=(S.troad-S.road)*ks;S.fly+=(S.tfly-S.fly)*(cm?1:1-Math.exp(-dt*2.2));if(Math.abs(S.tfly-S.fly)<.004)S.fly=S.tfly;S.bank=cm?0:S.fly*(Math.sin(n/2300)*.13+Math.sin(n/5100)*.08);S.pch=cm?0:S.fly*(.05+Math.sin(n/3100)*.03);S.acc=S.acc.map((v,i)=>v+(S.tac[i]-v)*ks);
 if(swp){swp.t+=dt;const c=cars[0],o=c.o.L*.5+6,dir=swp.dir;if(swp.out){c.x+=dt*(6+swp.t*70)*dir*-1*(Math.sin(S.yaw)>=0?1:-1)*0+dt*(6+swp.t*70);c.roll+=dt*(6+swp.t*70);if(swp.t>.34){const r=c.roll;put(0,swp.d,{x:-11});cars[0].roll=r;swp.out=0;swp.t=0;}}else{const s=c.x*(1-Math.exp(-dt*5.2));c.x-=s;c.roll-=s;if(Math.abs(c.x)<.01){c.x=0;swp=null;S.troad=S.race?1:0;}}}
 if(S.hook)S.hook(dt,n);S.sp+=(S.tsp-S.sp)*ks;if(S.sp){S.go+=S.sp*dt;for(const c of cars)if(c)c.roll+=S.sp*dt;}frame(cm?8:n/1000);if(on)raf=requestAnimationFrame(step);}
const kick=()=>{if(on&&!raf){last=performance.now();raf=requestAnimationFrame(step);}};
document.addEventListener('visibilitychange',()=>{cancelAnimationFrame(raf);raf=0;kick();});
function bind(el,tap){let s=null;const ps=new Map();el.addEventListener('pointerdown',e=>{ps.set(e.pointerId,[e.clientX,e.clientY]);try{el.setPointerCapture(e.pointerId);}catch{}S.drag=1;S.vy=0;s={x:e.clientX,y:e.clientY,yaw:S.ty,p:S.tp,z:S.tz,lx:e.clientX,t:performance.now(),v:0,m:0,ax:0,d:0};if(ps.size>1){const a=[...ps.values()];s.d=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]);}});
 el.addEventListener('pointermove',e=>{if(!s||!ps.has(e.pointerId))return;ps.set(e.pointerId,[e.clientX,e.clientY]);if(ps.size>1&&s.d){const a=[...ps.values()],d=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]);S.tz=clamp(s.z*s.d/d,.45,1.4);s.m=1;return;}const dx=e.clientX-s.x,dy=e.clientY-s.y;if(!s.m){if(Math.hypot(dx,dy)<7)return;s.m=1;s.ax=Math.abs(dx)>=Math.abs(dy)?1:2;}if(s.ax===1||!el.dataset.close){S.ty=s.yaw+dx*.0085;S.tp=clamp(s.p+(s.ax===1&&el.dataset.close?0:dy*.004),S.fly>.5?-.6:.02,1.35);}const n=performance.now();s.v=.6*s.v+.4*(e.clientX-s.lx)*.0085/Math.max(8,n-s.t)*1000;s.lx=e.clientX;s.t=n;S.idle=n+5000;});
 const up=e=>{if(!ps.delete(e.pointerId))return;if(ps.size)return;S.drag=0;if(!s)return;const dy=e.clientY-s.y;if(!s.m&&e.type==='pointerup')tap&&tap(e);else if(s.ax===2&&el.dataset.close&&dy>70)el.dispatchEvent(new CustomEvent('down'));else if(s.ax===2&&el.dataset.close&&dy<-60)el.dispatchEvent(new CustomEvent('up'));else if(performance.now()-s.t<90&&s.ax===1)S.vy=clamp(s.v,-5,5);s=null;};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);}
return{S,F,cars,build,put,flip2(){const a=cars[0];cars[0]=cars[1];cars[1]=a;S.dirty=1;},clear,swap,bind,hex,kick,frame,step,get ok(){return!!g;},init(c){cv=c;try{setup();}catch(e){console.warn(e);g=null;}c.addEventListener('webglcontextlost',e=>e.preventDefault());c.addEventListener('webglcontextrestored',()=>{setup();kick();});},run(v){on=v;if(v)kick();else{cancelAnimationFrame(raf);raf=0;}},view(o){for(const k in o)S[k]=o[k];}};})();
