"use strict";
// =====================================================================
//                  GÖLGELENDİRİCİLER (GLSL ES 3.00)
// =====================================================================
const VS_SEKIL = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
layout(location=0) in vec2 k; layout(location=1) in vec2 u; layout(location=2) in vec4 c; layout(location=3) in vec4 q;
uniform vec4 gor; out vec2 uv; out vec4 rk; out vec2 yer; flat out vec4 pr;
void main(){ uv=u; rk=c; pr=q; yer=k; vec2 s=k*gor.xy+gor.zw; gl_Position=vec4(s.x/500.-1.,1.-s.y/300.,0,1); }`;

const FS_SEKIL = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
in vec2 uv; in vec4 rk; in vec2 yer; flat in vec4 pr; uniform sampler2D tex; out vec4 o;
void main(){
 int t=int(pr.x+.5); vec4 c=vec4(rk.rgb*rk.a,rk.a);
 if(t==0){o=c;return;}
 if(t==1){vec4 x=texture(tex,uv); o=vec4(x.rgb*rk.rgb,x.a)*rk.a; return;}
 if(t==6){float d=dot(uv,uv); if(d>=1.)discard; float f=(1.-d); o=vec4(c.rgb*f*f,0); return;}
 if(t==8){float d=length(uv); if(d>=1.)discard; float f=1.-smoothstep(0.,1.,d); o=c*f; return;}
 if(t==9){o=vec4(c.rgb,0); return;}
 if(t==7){float d=length(vec2(max(abs(uv.x)-pr.y,0.),uv.y))/pr.z; if(d>=1.)discard; float f=1.-d; float u=clamp((uv.x+pr.y+pr.z)/(2.*(pr.y+pr.z)),0.,1.); o=vec4(c.rgb*f*f*(pr.w>.5?u:1.),0); return;}
 float d;
 if(t==2){ vec2 r=max(pr.yz,vec2(.01)); float k=length(uv/r); float g=length(uv/(r*r)); d=k<.001?-min(r.x,r.y):k*(k-1.)/g; if(pr.w>0.) d=abs(d+pr.w*.5)-pr.w*.5; }
 else if(t==3){ d=length(vec2(max(abs(uv.x)-pr.y,0.),uv.y))-pr.z; }
 else { float w=floor(pr.w/1000.), r=min(pr.w-w*1000.,min(pr.y,pr.z)); vec2 e=abs(uv)-pr.yz+r; d=length(max(e,0.))+min(max(e.x,e.y),0.)-r; if(w>0.) d=abs(d+w*.5)-w*.5; }
 float f=max(fwidth(d),.0001); float a=clamp(.5-d/f,0.,1.); if(a<=0.)discard; o=c*a; }`;

const FS_SPRITE = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
in vec2 uv; in vec4 rk; in vec2 yer; flat in vec4 pr; uniform sampler2D tex; out vec4 o;
uniform vec2 boyut; uniform vec4 L[16]; uniform vec3 LR[16]; uniform int ln; uniform vec3 ek; uniform vec3 kenar; uniform vec4 don; uniform float hacim; uniform vec3 ortam; uniform float erit; uniform float t;
float A(vec2 p,float l){return textureLod(tex,p,l).a;}
float Y(vec2 p,float l){vec4 c=textureLod(tex,p,l);return dot(c.rgb,vec3(.3,.55,.15));}
float hs(vec2 p){return fract(sin(dot(floor(p),vec2(41.3,289.1)))*43758.5);}
void main(){
 vec4 c=texture(tex,uv); if(c.a<.004)discard;
 float s=boyut.y/300.; vec2 px=1./boyut;
 if(erit>0.){ float h=hs(uv*70.)*.5+hs(uv*31.)*.5; float e=smoothstep(erit-.02,erit+.02,h+.02); if(h<erit-.06)discard; c.rgb=mix(kenar*2.5*c.a,c.rgb,e); }
 float l1=log2(max(1.,s*7.)), l2=log2(max(1.,s*2.2)); vec2 a=px*s*8., b=px*s*2.4;
 vec2 g=vec2(A(uv+vec2(a.x,0),l1)-A(uv-vec2(a.x,0),l1),A(uv+vec2(0,a.y),l1)-A(uv-vec2(0,a.y),l1));
 vec2 h=vec2(Y(uv+vec2(b.x,0),l2)-Y(uv-vec2(b.x,0),l2),Y(uv+vec2(0,b.y),l2)-Y(uv-vec2(0,b.y),l2));
 vec2 n2=(-g*1.15-h*1.25)*hacim; n2.x*=pr.y; n2=vec2(n2.x*don.x-n2.y*don.y,n2.x*don.y+n2.y*don.x);
 vec3 N=normalize(vec3(n2,.8)); vec3 K=normalize(vec3(-.5,-.7,.75));
 float dif=max(dot(N,K),0.); float sp=pow(max(dot(N,normalize(K+vec3(0,0,1))),0.),26.);
 vec3 ton=ortam*(.42+.92*dif)*mix(1.06,.8,smoothstep(.3,1.,uv.y));
 vec3 r=c.rgb*mix(vec3(1),ton,hacim)+c.rgb*sp*.35*hacim+c.a*sp*.06*hacim;
 vec3 li=vec3(0); for(int i=0;i<ln;i++){ vec2 d=L[i].xy-yer; float m=length(d); float f=max(0.,1.-m/L[i].z); if(f<=0.)continue; li+=LR[i]*f*f*(.12+max(dot(N,normalize(vec3(d,38.))),0.)); }
 li/=1.+1.5*max(li.r,max(li.g,li.b)); r+=(c.rgb*.85+c.a*.05)*li*hacim;
 float ic=1.-A(uv,l1); r+=kenar*c.a*smoothstep(.25,.75,ic)*max(0.,N.x*.9+.25-N.y*.35)*.75*hacim;
 r+=ek*c.a; o=vec4(r*rk.rgb,c.a)*rk.a; }`;

const VS_TAM = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
out vec2 uv; void main(){ vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2); uv=p; gl_Position=vec4(p*2.-1.,0,1); }`;

// karakter dokusu: kumaş dokusu ve ince koyu dış çizgi
const FS_DOKU = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
in vec2 uv; uniform sampler2D tex; uniform sampler2D gur; uniform float res,k; out vec4 o;
float A(vec2 d){ vec2 q=uv+d*k/res; return q.x<0.||q.y<0.||q.x>1.||q.y>1.?0.:textureLod(tex,q,0.).a; }
void main(){ vec4 c=textureLod(tex,uv,0.); float n=0.;
 if(c.a<.995){ float m=max(max(max(A(vec2(1,0)),A(vec2(-1,0))),max(A(vec2(0,1)),A(vec2(0,-1)))),max(max(A(vec2(1,1)),A(vec2(-1,-1))),max(A(vec2(1,-1)),A(vec2(-1,1))))); if(m>.4333)n=.98*(1.-c.a); }
 o=vec4(c.rgb*min(1.,textureLod(gur,uv,0.).r+.6588)+vec3(.0627,.0392,.0863)*n,c.a+n); }`;

const FS_KOPYA = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
in vec2 uv; uniform sampler2D tex; out vec4 o; void main(){o=vec4(textureLod(tex,uv,0.).rgb,1);}`;

const FS_PARLAK = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
in vec2 uv; uniform sampler2D tex; uniform vec2 px; uniform float esik; out vec4 o;
void main(){ vec3 c=vec3(0); for(int i=0;i<4;i++){ vec2 d=vec2(i&1,i>>1)*2.-1.; c+=min(textureLod(tex,uv+d*px,0.).rgb,vec3(6)); } c*=.25;
 if(esik>0.){ float m=max(c.r,max(c.g,c.b)); c*=smoothstep(esik,esik+.55,m); } o=vec4(c,1); }`;

const FS_BUYUT = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
in vec2 uv; uniform sampler2D tex; uniform vec2 px; uniform float guc; out vec4 o;
void main(){ vec3 c=textureLod(tex,uv,0.).rgb*4.; vec2 d=px;
 c+=2.*(textureLod(tex,uv+vec2(d.x,0),0.).rgb+textureLod(tex,uv-vec2(d.x,0),0.).rgb+textureLod(tex,uv+vec2(0,d.y),0.).rgb+textureLod(tex,uv-vec2(0,d.y),0.).rgb);
 c+=textureLod(tex,uv+d,0.).rgb+textureLod(tex,uv-d,0.).rgb+textureLod(tex,uv+vec2(d.x,-d.y),0.).rgb+textureLod(tex,uv+vec2(-d.x,d.y),0.).rgb; o=vec4(c/16.*guc,0); }`;

const FS_HUZME = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
in vec2 uv; uniform sampler2D tex; uniform vec2 gun; out vec4 o;
void main(){ vec2 d=(gun-uv)/40.; vec2 p=uv+d*fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5); vec3 s=vec3(0); float w=1.;
 for(int i=0;i<40;i++){ vec2 q=clamp(p,0.,1.); s+=min(textureLod(tex,q,0.).rgb,vec3(1.2))*w*step(.2,q.y); w*=.955; p+=d; } o=vec4(s/20.,1); }`;

const FS_SON = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
in vec2 uv; uniform sampler2D tex; uniform sampler2D parla; uniform sampler2D huz; out vec4 o;
uniform float t,bloom,huzme,zy,yansi,isi,renkkay,vinyet,doyum; uniform vec4 sok[4]; uniform vec3 ek; uniform vec4 perde; uniform vec3 perde_r; uniform vec2 px; uniform float keskin; uniform float bulanik;
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
 vec2 p=vec2(uv.x,1.-uv.y), a=vec2(1.6667,1); vec2 k=vec2(0);
 for(int i=0;i<4;i++) if(sok[i].w>0.){ vec2 d=(p-sok[i].xy)*a; float m=length(d); float r=(m-sok[i].z)/.045; k-=d/max(m,.001)*exp(-r*r)*sok[i].w; }
 if(isi>0.) k+=vec2(sin(p.y*90.+t*5.)+sin(p.y*47.-t*3.3),cos(p.x*60.+t*4.))*.0011*isi*smoothstep(.35,.85,p.y);
 vec2 q=p+k; vec3 c;
 #define S(v) textureLod(tex,vec2((v).x,1.-(v).y),0.).rgb
 float rkk=renkkay+length(k)*.35;
 if(rkk>.0002){ vec2 d=(p-.5)*rkk; c=vec3(S(q+d).r,S(q).g,S(q-d).b); } else c=S(q);
 if(bulanik>0.){ vec3 b=vec3(0); for(int i=0;i<12;i++){ vec2 d=(p-.5)*float(i)/12.*bulanik; b+=S(q-d); } c=b/12.; }
 if(keskin>0.) c+=(c*4.-S(q+vec2(px.x,0))-S(q-vec2(px.x,0))-S(q+vec2(0,px.y))-S(q-vec2(0,px.y)))*keskin;
 c=max(c,vec3(0));
 if(yansi>0. && p.y>zy){ float d=p.y-zy; vec2 r=vec2(q.x+sin(p.y*240.-t*3.)*.0022*(1.+d*20.)+sin(p.y*90.+p.x*30.+t*2.)*.0015,zy-d*1.7); vec3 w=(S(r)*2.+S(r+vec2(0,.006))+S(r-vec2(0,.006)))*.25; c=mix(c,w*.85+c*.25,yansi*exp(-d*7.)); }
 c+=textureLod(parla,uv,0.).rgb*bloom; c+=textureLod(huz,uv,0.).rgb*huzme;
 c+=ek; float y=dot(c,vec3(.3,.59,.11)); c=mix(vec3(y),c,doyum);
 c=mix(c,c*c*(3.-2.*min(c,vec3(1))),.18);
 vec3 f=max(c-.78,0.); c=min(c,vec3(.78))+.22*(1.-exp(-f*2.6));
 vec2 v=(p-.5)*vec2(1.1,1.); c*=1.-vinyet*smoothstep(.12,.62,dot(v,v)*1.5);
 if(perde.w>0.){ float m=length((p-perde.xy)*a); float e=smoothstep(perde.z,perde.z+.02,m); c=mix(c,perde_r*exp(-(m-perde.z)*9.),e); }
 c+=(hs(gl_FragCoord.xy+fract(t)*61.)-.5)/200.; o=vec4(c,1); }`;

const FS_ARKA = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
in vec2 uv; out vec4 o; uniform sampler2D gur; uniform vec4 gor; uniform float t,kam,kay,flas,sahne; uniform int e,tur,kalite,pn,ln;
uniform vec3 ust,orta,ufuk,dag,yer,gunr; uniform vec3 gun; uniform vec4 plat[8]; uniform vec4 L[16]; uniform vec3 LR[16]; uniform vec3 ozel;
const float Z=505.;
float g1(vec2 x){vec2 i=floor(x),f=x-i;f=f*f*(3.-2.*f);return textureLod(gur,(i+f+.5)/256.,0.).r;}
float hs(float n){return fract(sin(n*127.1)*43758.5453);}
float fbm(vec2 x,int n){float a=.5,s=0.;for(int i=0;i<n;i++){s+=a*g1(x);x=mat2(1.6,1.2,-1.2,1.6)*x+7.3;a*=.5;}return s;}
float siv(vec2 x,int n){float a=.5,s=0.;for(int i=0;i<n;i++){float v=1.-abs(2.*g1(x)-1.);s+=a*v*v;x=mat2(1.6,1.2,-1.2,1.6)*x+3.1;a*=.5;}return s;}
vec3 lamba(vec2 p){vec3 s=vec3(0);for(int i=0;i<ln;i++){float f=max(0.,1.-length((L[i].xy-p))/L[i].z);s+=LR[i]*f*f;}return s;}
vec3 tas(vec2 w,vec3 rk,float olc,float tohum){ vec2 q=w*olc+tohum; int n=kalite>1?5:4; float h=siv(q,n),h2=siv(q+vec2(-.09,-.11),n); float d=clamp(.62+(h-h2)*3.6,.12,1.7);
 float b=fbm(q*.45+9.,3); vec3 c=mix(rk*.72,rk*1.28,b); float ct=smoothstep(.05,.0,abs(g1(q*1.7+fbm(q*2.,2)*2.)-.5)); return c*d*(1.-ct*.35); }
float sirt(float X,float s){ float v=siv(vec2(X*.0019+s*13.7,s*4.1),kalite>1?6:5)*1.25-.12; if(e==2&&tur<5){float k=v*4.5; v=(floor(k)+smoothstep(.0,.16,fract(k)))/4.5+.02*g1(vec2(X*.06,s));} return clamp(v,0.,1.2);}
float dagh(vec2 p,float par,float tab,float yuk,float s,float px){ if(p.y<tab-yuk*1.2-px)return 1e4; return tab-yuk*sirt(p.x+kam*par-kay*(1.-par),s); }
void dagkat(inout vec3 c,vec2 p,float par,float h,float a,float s,float sis){
 if(a<=0.)return; float X=p.x+kam*par-kay*(1.-par);
 vec3 k=tas(vec2(X,p.y*.9),dag,.013,s*7.); float dy=p.y-h;
 if(e==2&&tur<5){ float b=g1(vec2(p.y*.13+fbm(vec2(X,p.y)*.01,2)*3.,s)); k*=.7+.6*b; }
 if((e==4||e==3)&&tur!=6){ float q=siv(vec2(X,p.y)*.018+s,4); float kr=smoothstep(.0,.35,q*.9+.25-dy/(e==4?125.:62.)); float l=siv(vec2(X-6.,p.y-7.)*.018+s,4); k=mix(k,(e==4?vec3(.82,.9,1.):vec3(.86,.93,.95))*clamp(.72+(q-l)*2.2,.35,1.15),kr); }
 if(e==0&&tur<5){ float v=fbm(vec2(X*.011,p.y*.0075)+s*3.,4); float l=smoothstep(.022,.0,abs(v-.47))*smoothstep(10.,70.,dy); float nb=.7+.3*sin(t*1.3+v*40.); k+=vec3(1.9,.52,.08)*l*nb+vec3(.5,.1,.02)*smoothstep(.09,.0,abs(v-.47))*.5*smoothstep(10.,70.,dy); }
 k*=mix(vec3(1),gunr,.35); k=mix(k,ufuk,clamp(sis+.38*smoothstep(0.,190.,dy)*(1.-.4*par),0.,.93)); k+=gunr*.16*smoothstep(7.,0.,dy)*(1.-sis);
 c=mix(c,k,a); }
void agac(inout vec3 c,vec2 p,float par,float s,float px,float koyu){
 if(p.y<Z+5.-184.||p.y>Z+5.)return; float X=p.x+kam*par-kay*(1.-par), w=58.; float i0=floor(X/w);
 for(int j=-1;j<=1;j++){ float i=i0+float(j),r=hs(i+s*17.); if(r<.3)continue; float x0=(i+.2+.6*hs(i*1.7+s))*w, ht=70.+110.*hs(i*2.3+s); float u=(Z+5.-p.y)/ht; if(u<0.||u>1.02)continue;
  float dx=X-x0+sin(t*.9+i)*u*u*2.5; float gn; vec3 k;
  if(e==0||e==5){ float ns=g1(vec2(p.y*.05,i))-.5; gn=ht*.17*pow(1.-u,.8)*(1.+ns*.7)+ns*3.; float d=gn-abs(dx+ns*16.); if(d<=0.)continue; float n=(dx+ns*16.)/max(gn,.1); k=tas(vec2(X,p.y),dag*.5,.03,i)*(.55+.6*max(0.,.3-n)); if(e==0)k+=vec3(1.3,.32,.04)*smoothstep(.35,0.,u)*.35; else k+=vec3(.25,.2,.5)*smoothstep(.72,1.,abs(n))*(.25+flas); c=mix(c,k*koyu,clamp(d/px,0.,1.)); continue; }
  float ks=fract(u*7.5); gn=ht*.25*(1.03-u)*(1.12-.55*ks)+(g1(vec2(dx*.5+i*9.,p.y*.35))-.5)*7.; if(u<.09)gn=ht*.022; float d=gn-abs(dx); if(d<=0.)continue;
  float n=dx/max(gn,.1); k=(e==2?vec3(.2,.26,.11):e==3?vec3(.1,.27,.18):vec3(.12,.22,.27))*(.45+.75*(1.-ks)+.35*max(0.,.4-n)); k*=.7+.6*g1(vec2(X,p.y)*.45); if(u<.09)k=vec3(.16,.1,.07);
  if(e==4)k=mix(k,vec3(.86,.93,1.),smoothstep(.42,.12,ks)*(.5+.5*g1(vec2(X*.3,i)))*step(.09,u)); c=mix(c,mix(k,ufuk,.12)*koyu,clamp(d/px,0.,1.)); } }
void sutun(inout vec3 c,vec2 p,float par,float s,float w,float gn,float tepe,float px,float sis){
 float X=p.x+kam*par-kay*(1.-par); float i=floor(X/w), x0=(i+.5)*w, dx=X-x0; float kr=step(.62,hs(i*3.1+s)); float ty=tepe+kr*(70.+90.*hs(i+s*5.))+kr*(g1(vec2(X*.13,i))-.5)*46.;
 vec3 m=mix(vec3(.62,.58,.66),ozel,.18); if(tur==6)m=vec3(.36,.3,.62);
 if(kr<.5&&p.y>tepe-34.&&p.y<tepe-12.&&hs(i+.5+s)>.35){ vec3 k=tas(vec2(X,p.y),m,.03,s)*(.75+.35*step(p.y,tepe-29.)); c=mix(c,mix(k,ufuk,sis),1.); }
 float b=gn; if(kr<.5&&p.y<ty+14.)b=gn*1.45-max(0.,p.y-ty)*gn*.03; if(p.y>Z-18.)b=gn*1.4; if(p.y<ty-(kr<.5?12.:0.)||p.y>Z+6.)return; float d=b-abs(dx); if(d<=0.)return;
 float n=dx/b; vec3 k=tas(vec2(X,p.y),m,.035,i*3.+s); float sl=pow(max(0.,dot(normalize(vec3(n,0.,sqrt(max(0.,1.-n*n)))),normalize(vec3(-.55,0.,.7)))),.8); float yv=b==gn?.8+.2*cos(asin(clamp(n,-1.,1.))*16.):1.;
 k*=(.22+1.05*sl)*yv; k+=ozel*.35*smoothstep(.75,1.,n); k*=1.-.35*smoothstep(Z-90.,Z,p.y); c=mix(c,mix(k,ufuk,sis)+k*lamba(p)*.6,clamp(d/px,0.,1.)); }
vec3 ortu(float X,float dy,vec3 k){ if(tur>4)return k; vec3 r=e==2?vec3(.4,.48,.17):e==3?vec3(.27,.55,.25):vec3(.88,.95,1.); return r*(.55+.6*g1(vec2(X*.7,dy*.2)))*(e==4?1.05:1.15); }
float cim(float X){ if(tur>4)return 0.; if(e==4)return 4.+5.*g1(vec2(X*.05,1.)); if(e!=2&&e!=3)return 0.; float s=sin(t*1.6+X*.025)*1.3; float a=g1(vec2((X+s)*.62,5.)); float b=abs(fract((X+s)*.19)-.5)*2.; return 3.+15.*a*a+6.*b*a; }
void main(){
 vec2 p=(vec2(uv.x*1000.,(1.-uv.y)*600.)-gor.zw)/gor.xy; p.x-=kam; float px=max(.6,fwidth(p.y)*1.2);
 float X=p.x+kam, us=Z+(g1(vec2(X*.06,9.))-.5)*4., ot=cim(X); vec3 c=vec3(0);
 if(p.y-us+ot<px){                                       // zeminin örttüğü yerde gök, dağ, orman hesaplanmaz
 bool su=e==1&&tur<5; const float H0=436.;
 float h3=su?H0+px*.5:dagh(p,.5,506.,96.,4.7+float(e),px), a3=clamp((p.y-h3)/px+.5,0.,1.);
 if(a3<1.){
  float h2=dagh(p,.28,470.,190.,2.3+float(e),px), a2=clamp((p.y-h2)/px+.5,0.,1.);
  if(a2<1.){
   float h1=dagh(p,.12,440.,265.,1.+float(e),px), a1=clamp((p.y-h1)/px+.5,0.,1.);
   if(a1<1.){
 float yy=p.y/600.; c=yy<.42?mix(ust,orta,smoothstep(0.,1.,max(0.,yy)/.42)):mix(orta,ufuk,smoothstep(0.,1.,(yy-.42)/.36));
 float gx=p.x+kam*.03; vec2 gd=p-gun.xy; float gm=length(gd);
 if(tur==6){ float n=fbm(vec2(gx,p.y)*.004+t*.008,6),m=fbm(vec2(gx,p.y)*.007-t*.01+4.,5); c+=vec3(.5,.18,.95)*pow(n,2.6)*1.9+vec3(.08,.42,.9)*pow(m,3.)*2.1+vec3(1.,.5,.2)*pow(n*m*1.9,4.)*1.4; float an=atan(gd.y*1.9,gd.x),gr=length(gd*vec2(1,1.9)); c+=vec3(1.,.8,.55)*exp(-gr*.018)*(.55+.45*sin(an*2.-gr*.045+t*.25))*.8; }
 if((e==1||e>3||tur>=5)&&p.y<420.){ for(int k=0;k<2;k++){ vec2 q=vec2(gx,p.y)/(k==0?9.:17.); vec2 i=floor(q); float r=hs(i.x*.731+i.y*7.13+float(k)*3.); if(r>.9){ vec2 f=fract(q)-.5-(vec2(hs(r*91.),hs(r*37.))-.5)*.6; float b=exp(-dot(f,f)*(k==0?120.:190.)); c+=b*(r-.9)*10.*(.55+.45*sin(t*2.+r*900.))*vec3(.9,.95,1.)*smoothstep(420.,120.,p.y)*(tur==6?1.5:.9); } } }
 if(e==4&&tur<5){ for(int k=0;k<3;k++){ float f=float(k); float y0=95.+f*34.+44.*sin(gx*.0052+f*1.7+t*.13)+34.*(g1(vec2(gx*.012+t*.08,f))-.5); float d=y0-p.y; float st=.55+.75*g1(vec2(gx*.07+f*9.,t*.5)); c+=mix(vec3(.12,.95,.55),vec3(.5,.25,.95),smoothstep(10.,130.,d))*st*(d>0.?exp(-d*.018):exp(d*.13))*.42; } }
 float gr=gun.z; bool ay=e==1||e>3||tur>=6; c+=gunr*(exp(-max(0.,gm-gr)*.011)*.34+exp(-max(0.,gm-gr)*.045)*.4)*(tur==6?.0:1.);
 if(tur!=6){ float a=clamp((gr-gm)/px+.5,0.,1.); vec3 s=gunr*1.7; if(ay&&a>0.){ float n=fbm(gd*.055+30.,5); float z=sqrt(max(0.,1.-gm*gm/(gr*gr))); s=gunr*(.62+.75*n)*(.35+.75*clamp(dot(vec3(gd/gr,z),normalize(vec3(-.5,-.4,.75))),0.,1.)); } c=mix(c,s,a); }
 if(p.y<470.&&tur!=6){ float n=fbm(vec2(gx*.0034-t*.012,p.y*.0095),kalite>0?6:4); float d=smoothstep(e==5?.36:.46,.82,n)*smoothstep(-40.,60.,p.y)*smoothstep(470.,300.,p.y); if(d>0.){ float m=fbm(vec2(gx*.0034-t*.012,p.y*.0095)+(gun.xy-p)*vec2(.00012,.00035),4); float l=clamp(.45+(n-m)*3.,0.,1.3); vec3 bc=mix(mix(orta*.55,ufuk,.35),mix(ufuk,vec3(1),.3)*1.05,l)+gunr*exp(-gm*.009)*.5; if(e==0)bc=mix(vec3(.12,.05,.05),vec3(1.1,.36,.12),l*l); c=mix(c,bc,d*.8); if(e==5)c+=vec3(.75,.7,1.)*flas*d*l; } }
   }
   dagkat(c,p,.12,h1,a1,1.+float(e),.62); }
  dagkat(c,p,.28,h2,a2,2.3+float(e),.34); }
 if(su){ if(p.y>H0){ float d=(p.y-H0)/70.; float X=p.x+kam*(.3+.45*d); float y2=1./(d+.12); float w=fbm(vec2(X*.012*y2,y2*3.4+t*.35),4), w2=fbm(vec2(X*.03*y2-t*.25,y2*6.),3); vec3 s=mix(ufuk*.75,vec3(.02,.12,.2),smoothstep(0.,1.,d)); s+=vec3(.25,.5,.6)*pow(w,3.)*1.3; s+=gunr*pow(w2,3.5)*7.*exp(-abs(p.x-gun.x)/(26.+130.*d)); c=mix(c,s,clamp((p.y-H0)/px,0.,1.)); } }
 else dagkat(c,p,.5,h3,a3,4.7+float(e),.12);
 if(p.y>360.){ float sm=fbm(vec2(p.x+kam*.55+t*9.,p.y*2.6)*.006,4); c=mix(c,mix(ufuk,gunr*.7,.25),smoothstep(.38,.8,sm)*smoothstep(360.,490.,p.y)*.5); }
 if(tur==5||tur==6){ sutun(c,p,.42,3.,150.,13.,262.,px,.45); sutun(c,p,.72,8.,262.,25.,176.,px,.08); }
 else if(e!=1){ agac(c,p,.62,2.,px,.75); agac(c,p,.84,6.,px,.62); }
 else { float X=p.x+kam*.8; float h=Z+8.-62.*smoothstep(.45,.95,fbm(vec2(X*.009,2.),4)*1.45); if(p.y>h)c=mix(c,tas(vec2(X,p.y),vec3(.16,.23,.28),.022,3.)+vec3(.2,.35,.4)*smoothstep(4.,0.,p.y-h)*.4,clamp((p.y-h)/px,0.,1.)); }
 if(e==0&&tur<5) c+=vec3(.75,.17,.03)*smoothstep(330.,505.,p.y)*.24*(.85+.15*sin(t*2.));
 }
 for(int i=0;i<pn;i++){ if(p.y-us+ot>=px)break; vec4 q=plat[i]; float lx=X-q.x; if(lx<-8.||lx>q.z+8.||p.y<q.y-26.||p.y>q.y+76.)continue; float u=clamp(lx/q.z,0.,1.); float alt=q.y+15.+34.*pow(max(0.,sin(u*3.1416)),.7)*(.45+.9*g1(vec2(X*.055,float(i)+q.x)));
  float kn=min(lx,q.z-lx)+3.*(g1(vec2(p.y*.2,q.x))-.5); float cm=cim(X)*smoothstep(0.,14.,kn); float d=min(min(p.y-q.y+cm,alt-p.y),kn); if(d<=0.)continue;
  vec3 lm=lamba(p); float dy=p.y-q.y; vec3 k=tas(vec2(X,p.y),tur<5?yer:vec3(.55,.5,.6),.026,q.x)*(1.08-.75*smoothstep(0.,48.,dy)); k+=k*lm*1.2; if(dy<5.+4.*g1(vec2(X*.3,2.))&&(cm>0.))k=ortu(X,dy,k)*(.75+.5*smoothstep(8.,-6.,dy))*(1.+lm); else if(cm<=0.){ k+=mix(vec3(.3),gunr,.5)*smoothstep(4.,0.,dy)*.35; }
  if(e==0&&tur<5)k+=vec3(1.8,.45,.05)*smoothstep(.035,0.,abs(fbm(vec2(X,p.y)*.03+q.x,3)-.47))*(.7+.3*sin(t*2.+X*.05))*smoothstep(0.,14.,dy);
  if(e==4&&tur<5&&dy>10.)k+=vec3(.1,.25,.34)*smoothstep(.6,1.,siv(vec2(X,p.y*.4)*.03,3)); k+=gunr*.0; c=mix(c,k,clamp(d/px,0.,1.)); }
 if(p.y>us-ot){ vec3 lm=lamba(p); float dy=max(0.,p.y-us); float pf=1.+dy*.011; vec2 w=vec2(kam+500.+(p.x-500.)/pf,dy*1.9/pf); vec3 z=tur<5?yer:mix(yer,vec3(.44,.4,.5),.65); if(tur==6)z=vec3(.24,.18,.46);
  vec3 k=tas(w+vec2(0,900.),z,.021,5.);
  if(tur>=5){ vec2 q=vec2(w.x/64.,w.y/27.); q.x+=.5*mod(floor(q.y),2.); vec2 f=abs(fract(q)-.5); float dr=smoothstep(.5,.465,f.x)*smoothstep(.5,.44,f.y); k*=mix(.3,.88+.3*hs(floor(q.x)+floor(q.y)*13.),dr); }
  if((e==0&&tur<5)||tur==6){ float v=fbm(w*vec2(.011,.02)+3.,4); float s=smoothstep(.03,0.,abs(v-.47)); vec3 lr=tur==6?vec3(.7,.4,2.2):vec3(2.1,.58,.08); k=mix(k,lr,s*(.75+.25*sin(t*1.6+v*50.))); k+=lr*.16*smoothstep(.13,0.,abs(v-.47)); }
  if(e==4&&tur<5){ k=mix(k,vec3(.55,.74,.88)*(.7+.5*fbm(w*.03,3)),.55); k+=vec3(.3,.45,.5)*smoothstep(.018,0.,abs(fbm(w*.016,4)-.46))*.6; }
  if(e==5||e==1)k*=.8; k*=1.12-.62*smoothstep(0.,95.,dy); k+=k*lm*1.3; k+=mix(vec3(.3),gunr,.6)*smoothstep(3.5,0.,dy)*.22;
  if(ot>0.&&p.y<us+5.+5.*g1(vec2(X*.3,7.)))k=ortu(X,p.y-us,k)*(.5+.6*smoothstep(us+6.,us-ot,p.y))*(1.+lm);
  for(int i=0;i<pn;i++){ vec4 q=plat[i]; float m=abs(X-q.x-q.z*.5)/(q.z*.55); k*=1.-.4*smoothstep(1.,.3,m)*smoothstep(0.,6.,dy)*smoothstep(40.,8.,dy); }
  c=mix(c,k,clamp((p.y-us+ot)/px,0.,1.)); }
 if(e==5)c+=vec3(.55,.55,.85)*flas*.22;
 o=vec4(c*sahne,1); }`;
