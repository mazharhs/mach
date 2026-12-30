/* The Mach mark: a jet, and the spinning air that leaves its two engines.
   Drawn on the graphics chip, and in a worker of its own, so nothing the app does can make it stutter.
   This one file is both the page side (LOGO.start) and the worker side. */
(()=>{
const T=6.283185,S=Math.sin,C=Math.cos,mix=(a,b,f)=>a+(b-a)*f,hs=n=>{const s=S(n*127.1+11.7)*43758.5453;return s-Math.floor(s);};
/* ---- the jet: a sculpted mesh, kept in jet.js. 16 bytes a point: place, seam position, normal, part, soft shadow ---- */
const jet=()=>{const b=atob(self.JETMESH),n=b.length,u=new Uint8Array(n);for(let i=0;i<n;i++)u[i]=b.charCodeAt(i);const d=new DataView(u.buffer),nv=d.getUint32(0,true),nf=d.getUint32(4,true);return{v:u.slice(8,8+nv*16),f:new Uint16Array(u.slice(8+nv*16,8+nv*16+nf*6).buffer),n:nf*3};};
const HEAD=`#version 300 es
precision highp float;uniform vec4 cam,lens;uniform vec2 climb;/* cam: sin and cos of turn, sin and cos of tilt. lens: middle x, middle y, scale, distance */
vec4 see(vec3 p){float X=p.x*cam.y-p.z*cam.x,Z=p.x*cam.x+p.z*cam.y,Y=p.y*cam.w+Z*cam.z,Q=Z*cam.w-p.y*cam.z,k=lens.w/(lens.w+Q);vec2 s=vec2(X*climb.y-Y*climb.x,X*climb.x+Y*climb.y);return vec4(lens.x*2.-1.+s.x*lens.z*k*2.,1.-lens.y*2.+s.y*lens.z*k*2.,Q*.2,k);}
`;
const LV=HEAD+`layout(location=0)in vec2 q;layout(location=1)in vec4 s;/* q: along, side. s: two chances, colour, ring (or -1 for the trail) */
uniform float v[6],t,px,gain,wide,big;uniform vec4 ex;/* where the engines end, how far the air goes, half the gap between them, size */out vec4 c;out float d,hw;
float wob(float u,float j){return sin(u*1.7+j*2.4)*.5+sin(u*3.9+j*5.1)*.3+sin(u*8.3+j*1.3)*.2;}
vec3 ring(float e){int k=int(s.w);float w=v[k],a=e*6.283185,i=s.w,m=smoothstep(.02,.34,w),tb=(.007+.066*pow(w,.9))*big,R=(.034+.44*smoothstep(-.12,1.15,w)*pow(w,.45))*big,g=s.x*6.283185+a+t*2.6-w*5.,rr=tb*(.20+.85*s.y)*(1.+.22*sin(a*3.+i*2.+t*.6+s.x*2.)*w),r=R*(1.+.035*w*sin(a*3.+t+i))+cos(g)*rr;return vec3(ex.x-w*ex.y+sin(g)*rr,cos(a)*r+ex.w,sin(a)*r+(k%2==0?1.:-1.)*ex.z*(1.-m));}
/* the hot stream of each engine, and long threads that corkscrew round it */
vec3 trail(float k){float side=s.x<.5?-1.:1.;if(s.w>-1.5){float u=t*3.4-k*6.,o=pow(max(k,0.),.8),rr=(.010+.050*o)*(.45+.65*s.y)*(1.+.35*wob(u*.9,s.y*9.)),g=s.x*37.7+wob(u*.45,s.y*9.+3.)*1.1;return vec3(ex.x+.02-k*ex.y*1.05,ex.w+sin(g)*rr+.02*k*wob(u*.6,9.),cos(g)*rr+side*ex.z*(1.-smoothstep(0.,.5,k)));}
 float rr=(.032+.43*smoothstep(-.12,1.15,k)*pow(max(k,0.),.45))*big*(.93+.14*s.y),g=(floor(s.x*3.)/3.)*6.283185+fract(s.x*3.)*(.25+.55*k)+k*11.-t*2.2;rr*=1.+.04*wob(k*4.-t*1.4,s.y*3.);return vec3(ex.x-k*ex.y,ex.w+sin(g)*rr,cos(g)*rr);}
void main(){bool R=s.w>-.5;vec4 a=see(R?ring(q.x):trail(q.x)),b=see(R?ring(q.x+.004):trail(q.x+.004));vec2 n=normalize((b.xy-a.xy)*1e3+vec2(1e-6,0.));n=vec2(-n.y,n.x);
 float w=wide*a.w*(R?1.:.6+.8*s.y),al;if(R){float x=v[int(s.w)];al=(.35+.65*smoothstep(0.,.22,x))*smoothstep(0.,.03,x)*pow(max(0.,1.-x),1.05)*gain*(.5+.7*s.x)*(.26+.74*smoothstep(.0,.36,x));}else al=(s.w>-1.5?.46:.03+.15*smoothstep(.02,.30,q.x))*pow(max(0.,1.-q.x),1.25)*min(1.,q.x*40.);
 vec3 k=s.z<.5?vec3(1.):s.z<1.5?vec3(.588,.839,1.):s.z<2.5?vec3(.627,.51,1.):s.z<3.5?vec3(1.,.431,.549):vec3(1.,.667,.353);al*=min(1.,w);w=max(w,1.);hw=w*.5;d=q.y*(hw+1.);gl_Position=vec4(a.xy+n*d*2./px,a.z,1.);c=vec4(k,al);}`;
const LF=`#version 300 es
precision highp float;in vec4 c;in float d,hw;uniform float px,dim;out vec4 o;void main(){float r=length(gl_FragCoord.xy/px-.5);float a=c.a*clamp(hw+.5-abs(d),0.,1.)*dim*(1.-smoothstep(.40,.5,r));o=vec4(c.rgb*a,a*max(c.r,max(c.g,c.b)));}`;
/* the jet. one paint from nose to tail. it is lit by a studio light, by the rings themselves as they pass, and it mirrors them */
const JT=`uniform vec4 at;/* height, sin and cos of the roll, size */
vec3 turn(vec3 a){return vec3(a.x,a.y*at.z-a.z*at.y,a.y*at.y+a.z*at.z);}`;
const JV=HEAD+JT+`layout(location=0)in vec3 p;layout(location=1)in vec2 q;layout(location=2)in vec3 n;layout(location=3)in vec2 k;uniform mat4 sun;out vec3 N,W,O,H;out vec2 Q;out float A;flat out float K;
void main(){O=p*1.31068;/* 32767/25000 */Q=q*2.18450;W=turn(O)*at.w+vec3(.50,at.x,0.);N=turn(n);K=k.x;A=k.y/255.;H=(sun*vec4(W,1.)).xyz*.5+.5;gl_Position=vec4(see(W).xyz,1.);}`;
const JF=HEAD+`precision highp sampler2DShadow;in vec3 N,W,O,H;in vec2 Q;in float A;flat in float K;uniform float v[6];uniform vec4 ex,rg;/* rg: rings, 0, detail, time */uniform sampler2DShadow sh;out vec4 o;
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
float ln(float x,float c,float w){float f=fwidth(x)*.75;return(1.-smoothstep(w,w+f,abs(x-c)))*min(1.,(w+.0006)/(f+.0004)+.25);}
float box(vec2 q,vec2 c,vec2 h,float s){vec2 d=smoothstep(h+s,h-s,abs(q-c));return d.x*d.y;}
const vec3 AIR=vec3(.80,.70,1.),ICE=vec3(.58,.78,1.);
vec3 studio(vec3 d,float r,vec3 p){vec3 c=mix(vec3(.020,.018,.030),vec3(.10,.10,.145),smoothstep(-.35,.95,d.y));float s=.05+r*.9;
 if(d.y>.02){vec2 q=d.xz/d.y+(p.xz-vec2(.50,0.))*1.25;c+=vec3(1.,.985,.97)*2.5*box(q,vec2(-.30,-.62),vec2(.95,.34),s+.10)*smoothstep(.02,.22,d.y);c+=vec3(.80,.86,1.)*1.1*box(q,vec2(.35,.95),vec2(1.9,.12),s)*smoothstep(.02,.2,d.y);}
 c+=vec3(.70,.62,.95)*.34*exp(-pow((d.y-.02)/(.09+r*.4),2.));return c;}
void main(){vec3 n=normalize(N),f=vec3(cam.x*cam.w,-cam.z,cam.y*cam.w),E=normalize(-f*lens.w-W);if(dot(n,E)<0.&&K>3.5&&K<5.5)n=-n;float nv=clamp(dot(n,E),.03,1.);
 float line=0.,edge=0.,det=rg.z;vec3 al=vec3(.062,.052,.112);float ro=.27,me=.82;vec3 em=vec3(0.);
 float w1=ns(O.xz*vec2(9.,26.)+O.y*17.),w2=ns(O.xz*vec2(46.,90.)+O.y*60.),st=ns(vec2(O.x*3.,O.z*34.+O.y*30.));al*=.90+.13*w1+.05*w2;ro+=.11*(w1-.5)+.05*(st-.5);{/* thin sheet metal is never quite flat */vec2 e=vec2(.012,0.);vec2 z=O.xz*vec2(6.,9.)+O.y*7.;float a=ns(z);n=normalize(n+vec3(ns(z+vec2(.35,0.))-a,0.,ns(z+vec2(0.,.35))-a)*(K<1.5||K>5.5?.030:0.));}
 float W1=.0010;if(K<.5){float x=O.x;if(Q.x<1.5){for(int i=0;i<9;i++){float c=i==0?.925:i==1?.845:i==2?.60:i==3?.36:i==4?.17:i==5?-.06:i==6?-.30:i==7?-.56:-.79;line=max(line,ln(x,c,W1));}float a=abs(Q.y-.5);if(x<.36)line=max(line,ln(a,.20,.0022)*step(-.79,x));if(x>.36&&x<.845)line=max(line,ln(a,.33,.002));/* a few service doors */vec2 q=vec2(x,abs(O.z));vec2 d1=abs(q-vec2(.04,.085))-vec2(.052,.026),d2=abs(q-vec2(-.18,.105))-vec2(.060,.022),d3=abs(q-vec2(-.44,.045))-vec2(.070,.020);float b=min(abs(max(d1.x,d1.y)),min(abs(max(d2.x,d2.y)),abs(max(d3.x,d3.y))));if(n.y>.2||n.y<-.2)line=max(line,.8*ln(b,0.,W1));}else line=max(line,ln(x,.30,W1));}
 else if(K<1.5){float s=Q.x,c=Q.y;bool tail=O.x<-.62&&abs(O.z)<.40&&abs(O.z)>.11&&O.x<-.62-(abs(O.z)-.12)*.2&&abs(O.z)*.6+.0<.25&&O.x<-.655;if(!tail){float g=ln(c,.80,.0030)*step(.26,s)*step(s,.90);g=max(g,.9*ln(c,.10,.0028)*step(.20,s)*step(s,.95));g=max(g,max(ln(s,.26,.0018),max(ln(s,.58,.0018),ln(s,.90,.0018)))*step(.80,c));g=max(g,.55*max(ln(s,.36,.0014),max(ln(s,.50,.0014),ln(s,.70,.0014)))*step(.10,c)*step(c,.80));g=max(g,.45*ln(c,.42,.0022)*step(.24,s));line=max(line,g);}else line=max(line,.7*ln(s,.22,.004));edge=smoothstep(.030,.0,c);}
 else if(K>5.5){float s=Q.x,c=Q.y;line=max(line,max(ln(c,.70,.004)*step(.18,s)*step(s,.86),max(ln(s,.18,.004),ln(s,.86,.004))*step(.70,c)));line=max(line,.5*ln(c,.16,.004));edge=smoothstep(.04,.0,c);}
 line*=det;
 bool glass=false;if(K>1.5&&K<2.5){float a=abs(Q.y-.5),fr=max(smoothstep(.448,.456,a),max(ln(Q.x,.335,.010),smoothstep(.955,.965,Q.x)));if(fr<.5)glass=true;line=max(line,det*(ln(a,.452,.003)));}
 if(K>2.5&&K<3.5){float a=Q.y*26.,p=abs(fract(a)-.5);if(Q.x>.52){line=max(line,.85*smoothstep(.43,.5,p));al*=.86;}else al*=.95;ro=.30;me=.85;line=max(line,ln(Q.x,.43,.02));}
 if(K>4.5&&K<5.5){al=vec3(.020,.019,.026);ro=.7;me=0.;}
 float ao=mix(1.,A,.92);if(K>4.5&&K<5.5)ao*=ao;
 al*=1.-.58*line;ro=clamp(ro+.2*line+edge*-.08,.16,.9);al=mix(al,al*1.35,edge*.6);
 if(glass){al=vec3(.012,.011,.018);ro=.05;me=0.;}
 vec3 L=normalize(vec3(-.35,.85,-.45));float nl=max(0.,dot(n,L)),sd=1.;if(det>.5){sd=0.;float bi=.0045+.010*(1.-nl);for(int i=0;i<9;i++){vec2 j=vec2(float(i%3)-1.,float(i/3)-1.)*1.3/1024.;sd+=texture(sh,vec3(H.xy+j,H.z-bi));}sd/=9.;}
 vec3 f0=mix(vec3(.045),mix(al*3.4,vec3(.50,.47,.74),.34+.40*pow(1.-nv,2.)),me),df=al*(1.-me*.62);float fr=pow(1.-nv,5.);vec3 F=f0+(max(vec3(1.-ro),f0)-f0)*fr;
 vec3 c=df*(mix(vec3(.055,.050,.080),vec3(.20,.20,.265),n.y*.5+.5)*ao+vec3(.80,.78,.95)*pow(nv,1.5)*.62*ao+vec3(1.,.985,.96)*nl*sd*1.15*(.72+.5*smoothstep(-.4,1.2,W.x)));
 vec3 h=normalize(L+E);float nh=max(0.,dot(n,h)),a2=ro*ro*ro*ro,dn=nh*nh*(a2-1.)+1.;c+=F*vec3(1.,.985,.96)*min(14.,a2/(3.1416*dn*dn))*nl*sd*.55;
 vec3 r=reflect(-E,n);float so=clamp(pow(nv+ao,2.)-1.+ao,0.,1.);so=mix(so,1.,glass?.6:0.);vec3 rf=studio(r,ro,W)*(K>5.5?.66:1.)*mix(.55,1.,sd);
 /* the rings: near ones light the paint, and every one is mirrored in it */
 for(int i=0;i<6;i++){if(float(i)>=rg.x)break;float a=v[i],I=smoothstep(0.,.10,a)*pow(1.-a,1.1),X=ex.x-a*ex.y,R=.034+.44*smoothstep(-.12,1.15,a)*pow(a,.45),tb=.03+.08*a;vec3 tint=mix(AIR,ICE,.5+.5*sin(float(i)*2.1+atan(W.y,W.z)));
  float y=max(length(W.yz),.02);vec3 to=vec3(X-W.x,W.yz*(R/y-1.));float d=dot(to,to);vec3 l=to/sqrt(d);float g=(dot(n,l)*.8+.2);c+=df*tint*max(0.,g)*I*.155/(d+.035)*mix(.45,1.,ao);
  vec3 hh=normalize(l+E);float ss=pow(max(0.,dot(n,hh)),mix(90.,14.,ro));c+=F*tint*ss*I*.10/(d+.03);
  if(abs(r.x)>.02){float t=(X-W.x)/r.x;if(t>0.){vec3 z=W+r*t;float e=(length(z.yz)-R)/(tb*.75+ro*t*.55+.012);rf+=tint*I*2.1*exp(-e*e)/(1.+ro*6.*t);}}}
 c+=(rf+vec3(.30,.29,.36)*(1.-ro)*smoothstep(-.2,.9,dot(r,E))*(glass?.15:1.))*F*so*(glass?1.7:1.35);if(glass){c+=vec3(.010,.009,.016)*(.4+.6*n.y);c+=vec3(.52,.50,.66)*.16*pow(1.-nv,3.);}
 /* warm light from the engines, on the tail only */
 {float x=smoothstep(-.70,-1.02,O.x);c+=vec3(.14,.12,.17)*vec3(1.,.50,.30)*x*.16*(1.-abs(n.y)*.4);}
 if(K>3.5&&K<4.5){vec2 z=vec2(O.y+.002,abs(O.z)-.0745);float q=length(z)/.045,d=smoothstep(-1.045,-.925,O.x),an=atan(z.y,z.x),ho=smoothstep(.62,.0,q)*1.25+.42*(1.-smoothstep(.04,.07,abs(q-.74)))+.10;ho*=1.-.45*smoothstep(.80,1.,abs(cos(an*6.)))*smoothstep(.25,.5,q);vec3 wall=vec3(.020,.017,.022)+vec3(1.9,.62,.17)*pow(d,2.6)*(.72+.28*cos(an*24.))+vec3(1.6,1.2,.8)*pow(d,7.);c=(O.x>-.922?mix(vec3(1.5,.42,.10),vec3(3.4,2.1,1.2),clamp(ho*.75,0.,1.))*ho:wall)*(.95+.05*sin(rg.w*31.));}
 c+=al*AIR*.045*pow(1.-nv,2.);if(K>5.5)c*=1.+.75*(1.-smoothstep(.0,.30,nl*sd));c*=det>.5?1.05:1.5;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));c+=(hs(gl_FragCoord.xy)-.5)/255.;o=vec4(c,1.);}`;
/* what the studio light sees, for true shadows of fins and wings on the body */
const SV=`#version 300 es
precision highp float;`+JT+`layout(location=0)in vec3 p;uniform mat4 sun;void main(){gl_Position=sun*vec4(turn(p*1.31068)*at.w+vec3(.50,at.x,0.),1.);}`,SF=`#version 300 es
precision mediump float;out vec4 o;void main(){o=vec4(1.);}`;
const GV=`#version 300 es
layout(location=0)in vec2 q;out vec2 u;void main(){u=q;gl_Position=vec4(q,0.,1.);}`;
/* soft light, with a little grain so that no rings of colour show */
const GF=`#version 300 es
precision highp float;in vec2 u;uniform vec4 g,k;uniform float px;out vec4 o;void main(){float d=length(u-g.xy)/g.z,a=g.w<.5?1.-smoothstep(0.,1.,d):(d<.4?mix(1.,.32,d/.4):.32*max(0.,1.-(d-.4)/.6));float n=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))-.5;a*=k.a;vec3 c=k.rgb*a+n/255.*step(.002,a);c=max(c,0.);o=vec4(c,max(c.r,max(c.g,c.b)));}`;
function engine(cv,small){const g=cv.getContext('webgl2',{alpha:true,antialias:true,stencil:true,depth:true,premultipliedAlpha:true,powerPreference:'high-performance'});if(!g)return null;
 const prog=(v,f)=>{const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(h));g.attachShader(p,h);}g.linkProgram(p);const u={};for(let i=0,n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i<n;i++){const a=g.getActiveUniform(p,i).name.replace('[0]','');u[a]=g.getUniformLocation(p,a);}return{p,u};};
 const PL=prog(LV,LF),PJ=prog(JV,JF),PG=prog(GV,GF),PS=small?null:prog(SV,SF),buf=(d)=>{const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,d,g.STATIC_DRAW);};
 const K=small?4:6,M=small?8:72,E=small?72:120,ST=[],SD=[];for(let e=0;e<=E;e++)ST.push(e/E,-1,e/E,1);for(let i=0;i<K;i++)for(let j=0;j<M;j++)SD.push(hs(j),hs(j+20),(i+j)%4,i);for(let j=0;j<(small?6:16);j++)SD.push((j%2?.5:0)+hs(j)*.5,hs(j+40),j%4<2?4:0,-1);for(let j=0;j<(small?5:30);j++)SD.push(hs(j+90),hs(j+130),j%4,-2);const NI=SD.length/4;
 const vl=g.createVertexArray();g.bindVertexArray(vl);buf(new Float32Array(ST));g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);buf(new Float32Array(SD));g.enableVertexAttribArray(1);g.vertexAttribPointer(1,4,g.FLOAT,false,0,0);g.vertexAttribDivisor(1,1);
 const JD=jet(),vj=g.createVertexArray();g.bindVertexArray(vj);buf(JD.v);[[0,3,g.SHORT,true,0],[1,2,g.UNSIGNED_SHORT,true,6],[2,3,g.BYTE,true,10],[3,2,g.UNSIGNED_BYTE,false,13]].forEach(([i,n,t,m,o])=>{g.enableVertexAttribArray(i);g.vertexAttribPointer(i,n,t,m,16,o);});g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,JD.f,g.STATIC_DRAW);g.bindVertexArray(null);
 /* the shadow picture, and the light's own view of the jet */
 const SZ=1024,tx=g.createTexture();g.bindTexture(g.TEXTURE_2D,tx);g.texStorage2D(g.TEXTURE_2D,1,g.DEPTH_COMPONENT24,small?1:SZ,small?1:SZ);for(const[k,v]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_COMPARE_MODE,g.COMPARE_REF_TO_TEXTURE],[g.TEXTURE_COMPARE_FUNC,g.LEQUAL]])g.texParameteri(g.TEXTURE_2D,k,v);const fb=g.createFramebuffer();if(!small){g.bindFramebuffer(g.FRAMEBUFFER,fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,tx,0);g.drawBuffers([g.NONE]);g.readBuffer(g.NONE);g.bindFramebuffer(g.FRAMEBUFFER,null);}
 const SUN=(()=>{const l=Math.hypot(.35,.85,.45),L=[-.35/l,.85/l,-.45/l],U=[1,0,0],k=L[0],b=Math.hypot(1-k*k,k*L[1],k*L[2]),a=[(1-k*L[0])/b,-k*L[1]/b,-k*L[2]/b],c=[L[1]*a[2]-L[2]*a[1],L[2]*a[0]-L[0]*a[2],L[0]*a[1]-L[1]*a[0]],m=[.50,0,0],q=1.25,d=(u,s)=>-(u[0]*m[0])*s;return new Float32Array([a[0]*q,c[0]*q,-L[0]*.9,0,a[1]*q,c[1]*q,-L[1]*.9,0,a[2]*q,c[2]*q,-L[2]*.9,0,d(a,q),d(c,q),d(L,-.9),1]);})();
 const vg=g.createVertexArray();g.bindVertexArray(vg);buf(new Float32Array([-1,-1,3,-1,-1,3]));g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
 const TL=small?.42:.10,cx=small?.60:.575,cy=small?.43:.485,sc=small?.50:.42,SZJ=small?.80:.82,EX=.50-SZJ*1.035;g.enable(g.BLEND);
 return{size(w){if(w&&cv.width!==w){cv.width=w;cv.height=w;}},free(){const x=g.getExtension('WEBGL_lose_context');x&&x.loseContext();},
 draw(t){const w=cv.width,ya=.86+.08*S(t*.4),pi=.24,D=4.2;const a=.25*S(t*.7),at=P=>g.uniform4f(P.u.at,.02*S(t*1.4),S(a),C(a),SZJ),vs=[0,1,2,3,4,5].map(i=>((i+t*(small?.62:.95))%K)/K),exh=P=>g.uniform4f(P.u.ex,EX,small?1.3:1.6,.0745*SZJ,.02*S(t*1.4));if(!small){g.bindFramebuffer(g.FRAMEBUFFER,fb);g.viewport(0,0,SZ,SZ);g.depthMask(true);g.clear(g.DEPTH_BUFFER_BIT);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.disable(g.STENCIL_TEST);g.useProgram(PS.p);g.uniformMatrix4fv(PS.u.sun,false,SUN);at(PS);g.bindVertexArray(vj);g.drawElements(g.TRIANGLES,JD.n,g.UNSIGNED_SHORT,0);g.bindFramebuffer(g.FRAMEBUFFER,null);}g.viewport(0,0,w,w);g.clearColor(0,0,0,0);g.stencilMask(255);g.depthMask(true);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT|g.STENCIL_BUFFER_BIT);
  const eye=P=>{g.useProgram(P.p);g.uniform4f(P.u.cam,S(ya),C(ya),S(pi),C(pi));g.uniform4f(P.u.lens,cx,cy,sc,D);g.uniform2f(P.u.climb,S(TL),C(TL));},glow=(x,y,r,kind,R,G,B,a)=>{g.useProgram(PG.p);g.uniform4f(PG.u.g,x,y,r,kind);g.uniform4f(PG.u.k,R,G,B,a);g.bindVertexArray(vg);g.drawArrays(g.TRIANGLES,0,3);};
  const lines=dim=>{eye(PL);g.uniform1fv(PL.u.v,vs);g.uniform1f(PL.u.t,t%7200);g.uniform1f(PL.u.px,w);exh(PL);g.uniform1f(PL.u.gain,small?.55:.185);g.uniform1f(PL.u.wide,small?w/54*.95:w/420*1.15);g.uniform1f(PL.u.dim,dim);g.uniform1f(PL.u.big,small?1.35:1);g.bindVertexArray(vl);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,ST.length/2,NI);};
  g.disable(g.DEPTH_TEST);g.disable(g.STENCIL_TEST);g.blendFunc(g.ONE,g.ONE);if(!small)glow(0,0,1,0,.47,.31,.75,.17);lines(1);
  {const X=EX+.02,x=X*C(ya),Z=X*S(ya),k=D/(D+Z*C(pi));const Y=Z*S(pi);glow(cx*2-1+(x*C(TL)-Y*S(TL))*sc*k*2,1-cy*2+(x*S(TL)+Y*C(TL))*sc*k*2,.27*sc*k*2,1,1,.63,.43,.62);}
  g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.enable(g.STENCIL_TEST);g.stencilFunc(g.ALWAYS,1,255);g.stencilOp(g.KEEP,g.KEEP,g.REPLACE);g.blendFunc(g.ONE,g.ZERO);eye(PJ);at(PJ);g.uniform1fv(PJ.u.v,vs);exh(PJ);g.uniform4f(PJ.u.rg,K,0,small?0:1,t%60);g.uniformMatrix4fv(PJ.u.sun,false,SUN);g.uniform1i(PJ.u.sh,0);g.bindTexture(g.TEXTURE_2D,tx);g.bindVertexArray(vj);g.drawElements(g.TRIANGLES,JD.n,g.UNSIGNED_SHORT,0);
  g.depthMask(false);g.stencilFunc(g.EQUAL,1,255);g.stencilOp(g.KEEP,g.KEEP,g.KEEP);g.blendFunc(g.ONE,g.ONE);lines(.05);}};}
/* one steady clock. a late frame is simply later, it never slows the flight down */
function run(cv,small,size,still,first){let e;try{e=engine(cv,small);}catch(x){e=null;}if(!e)return null;let dead=0,hid=0,t0=0;e.size(size);const raf=self.requestAnimationFrame?f=>self.requestAnimationFrame(f):f=>setTimeout(()=>f(performance.now()),16);
 const f=n=>{if(dead)return;if(!hid){if(!t0)t0=n-(small?4000:2600);e.draw((n-t0)/1000);if(first){first();first=null;}}raf(f);};if(still){e.draw(5.2);first&&first();}else raf(f);return{size(w){e.size(w);if(still)e.draw(5.2);},hide(v){hid=v;},stop(){dead=1;e.free();}};}
if(typeof document==='undefined'){const L={};let ok=0;try{ok=!!new OffscreenCanvas(1,1).getContext('webgl2');}catch(e){}postMessage(ok?'yes':'no');if(ok)try{importScripts('jet.js');}catch(e){}onmessage=({data:m})=>{if(m.cv)L[m.id]=run(m.cv,m.small,m.size,m.still,()=>postMessage({first:m.id}));else if('hide'in m)for(const k in L)L[k]&&L[k].hide(m.hide);else if(L[m.id]){m.size?L[m.id].size(m.size):(L[m.id].stop(),delete L[m.id]);}};return;}
let W=null,state='wait',Q=[],id=0;const SEEN={},settle=s=>{if(state!=='wait'||settle.done)return;state=s;const go=()=>{Q.forEach(f=>f());Q=[];};if(s==='worker')go();else{const j=document.createElement('script');j.src='jet.js';j.onload=()=>{state='page';go();};state='wait';document.head.append(j);settle.done=1;}};
try{if(!HTMLCanvasElement.prototype.transferControlToOffscreen)throw 0;W=new Worker('logo.js');W.onmessage=e=>e.data.first?SEEN[e.data.first]&&SEEN[e.data.first]():settle(e.data==='yes'?'worker':'page');W.onerror=()=>settle('page');setTimeout(()=>settle.done||settle('page'),1500);}catch(e){settle('page');}
const all=new Set();document.addEventListener('visibilitychange',()=>{const h=document.hidden;if(state==='worker')W.postMessage({hide:h});all.forEach(r=>r.hide(h));});
window.LOGO={start(cv,{small=false,still=false}={}){const my=++id;let run1=null,gone=0,ro;cv.style.opacity=0;const seen=SEEN[my]=()=>{cv.style.transition='opacity .6s';cv.style.opacity=1;delete SEEN[my];};const size=()=>Math.round((cv.clientWidth||(small?54:390))*Math.min(devicePixelRatio||1,small?3:2));
 const go=()=>{if(gone)return;if(state==='worker'){const o=cv.transferControlToOffscreen();W.postMessage({id:my,cv:o,small,still,size:size()},[o]);}else{run1=run(cv,small,size(),still,seen);run1&&all.add(run1);}ro=new ResizeObserver(()=>{const s=size();run1?run1.size(s):state==='worker'&&W.postMessage({id:my,size:s});});ro.observe(cv);};
 state==='wait'?Q.push(go):go();return()=>{gone=1;ro&&ro.disconnect();if(run1){run1.stop();all.delete(run1);}else if(state==='worker')W.postMessage({id:my});};},how:()=>state};
})();
