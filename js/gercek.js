"use strict";
// =====================================================================
//   2. OYUN: GERÇEKÇİ ÇİZİM MOTORU
//   Fizik tabanlı ışık (doğrusal renk, GGX), arenadan üretilen yansıma
//   küpü, gerçek insan gövdeleri, kumaş, zırh, deri, saç ve göz.
//   Modeller MakeHuman, zeminler Poly Haven (ikisi de CC0, kamu malı).
//   Oyunun kuralları 1. oyunla aynıdır: burada yalnız çizim değişir.
// =====================================================================
const G2_KEMIK = 30, G2_YER = "marble_01 old_wood_floor metal_plate_02 cobblestone_floor_08 castle_brick_02_red medieval_blocks_03 rock_wall_08 rock_face_03 forest_floor sand_02 snow_02 volcanic_rock_tiles bark_brown_02 rusty_metal_02 fabric_leather_02 denim_fabric rough_linen velour_velvet concrete_wall_008 plank_flooring_02".split(" ");
const DK = { MERMER: 0, AHSAP: 1, METAL: 2, ARNAVUT: 3, TUGLA: 4, BLOK: 5, KAYA: 6, YUZ: 7, ORMAN: 8, KUM: 9, KAR: 10, VOLKAN: 11, KABUK: 12, PAS: 13, DERI: 14, KOT: 15, KETEN: 16, KADIFE: 17, BETON: 18, DOSEME: 19 };

// ---------------- gölgelendiriciler ----------------
const G2_ORTAK = `
uniform samplerCube env; uniform sampler2DShadow gol; uniform vec3 kam, K, ortam, gun, sis; uniform vec4 S[3]; uniform vec4 L[10]; uniform vec3 LR[10]; uniform vec4 ayak[4];
uniform float t, sisk, golge, envk, lin; uniform int ln, kal;
vec3 dl(vec3 c){ return c*c*(c*.305306+.682171)+c*.0125229; }
float G(vec3 P,vec3 n){ if(golge<.5) return 1.; vec4 q=vec4(P+n*7.,1.); vec3 u=vec3(dot(S[0],q),dot(S[1],q),dot(S[2],q)); if(u.x<=.01||u.y<=.01||u.x>=.99||u.y>=.99||u.z>=1.) return 1.; u.z-=.0022; float a=texture(gol,u);
 if(kal>0){ float r=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283, e=.0013; vec2 d=vec2(cos(r),sin(r))*e, f=vec2(-d.y,d.x); a=(a+texture(gol,u+vec3(d,0))+texture(gol,u+vec3(-d,0))+texture(gol,u+vec3(f,0))+texture(gol,u+vec3(-f,0)))*.2; }
 vec2 k=smoothstep(.5,.4,abs(u.xy-.5)); return mix(1.,a,k.x*k.y); }
float GG(float nh,float a){ a*=a; float d=nh*nh*(a-1.)+1.; return a/(3.14159*d*d); }
float VV(float nl,float nv,float a){ float k=a*.5+.0001; return .25/((nl*(1.-k)+k)*(nv*(1.-k)+k)); }
vec3 YM(float nv,float r,vec3 f0){ vec4 q=r*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04); float a=min(q.x*q.x,exp2(-9.28*nv))*q.x+q.y; vec2 b=vec2(-1.04,1.04)*a+q.zw; return f0*b.x+b.y; }
vec3 CV(vec3 d,float r){ return envk>.5?textureLod(env,d,r).rgb:dl(sis)*.5+ortam*ortam*.12; }
vec3 SPT(vec3 n,vec3 v,vec3 l,float r,vec3 f0){ vec3 h=normalize(l+v); float nl=max(dot(n,l),0.), nv=max(dot(n,v),.05), nh=max(dot(n,h),0.), vh=max(dot(v,h),0.), a=max(r*r,.02); return (f0+(1.-f0)*pow(1.-vh,5.))*(GG(nh,a)*VV(nl,nv,a)*nl); }
vec3 SIS(vec3 r,vec3 P,float uz){ float fs=1.-exp(-pow(uz*sisk,1.35)); float al=(1.-exp(-uz*.0011))*exp(min(0.,P.y+20.)*.012)*.16; vec3 s=dl(sis); return mix(r,s,clamp(fs+al,0.,1.)); }
vec4 CIK(vec3 r,float al){ r=max(r,vec3(0)); if(lin>1.5){ r*=1.15; r=clamp((r*(2.51*r+.03))/(r*(2.43*r+.59)+.14),0.,1.); } if(lin<.5||lin>1.5) r=pow(r,vec3(.4545)); return vec4(r*al,al); }
float AYAK(vec3 P){ float a=1.; for(int i=0;i<4;i++) if(ayak[i].w>0.){ vec3 d=P-ayak[i].xyz; float m=length(d*vec3(1.,.7,1.))/ayak[i].w; a*=1.-.72*exp(-m*m*2.6); } return a; }
`;

const FS_3G = _KESIT + `precision highp sampler2DArray; precision highp samplerCube;
in vec3 N; in vec3 P; in vec4 rk; in vec3 yp; in float kt; out vec4 o;
uniform sampler2D det; uniform sampler2DArray rd, nd; uniform vec3 ton, ek, kenar, suk; uniform float tur, zem, parlak, erit, acik, alfa, dokk, kuru; uniform float yt;` + G2_ORTAK + `
void doku(vec2 u,float k,inout vec3 c,inout vec3 nr,float w){ c+=texture(rd,vec3(u,k)).rgb*w; nr+=texture(nd,vec3(u,k)).rgb*w; }
void main(){
 vec3 n=normalize(N), g=n, vd=kam-P; float uz=length(vd); vd/=uz; if(tur<.5&&dot(n,vd)<0.) n=-n;
 float met=rk.a<.495?min(1.,rk.a/.41):0., isi=rk.a>.5?min(1.,(rk.a-.5)*2.2):0., ao=1., rf=.62; bool su=tur>.5&&rk.a>.4&&rk.a<.495&&abs(rk.a-.455)<.012;
 if(erit>0.){ float e=texture(det,yp.xy*.006+yp.zz*.003).r; if(e<erit) discard; isi=max(isi,smoothstep(erit+.09,erit,e)); }
 vec3 a=dl(clamp(rk.rgb*ton,0.,2.)), r=vec3(0), OR=ortam*ortam, GU=gun*gun*1.7;
 if(su){
  vec2 q=P.xz*vec2(.0011,.0014); vec4 d1=texture(det,q+vec2(t*.011,t*.017)), d2=texture(det,q*1.7-vec2(t*.013,-t*.009)), d3=texture(det,q*5.3+vec2(t*.03,t*.021)); float h=d1.r+d2.r-1.; vec2 e=d1.gb+d2.gb-1.+(d3.gb-.5)*.6;
  if(suk.r>.9){ float s=smoothstep(-.16,.2,h+(d3.r-.5)*.35); r=mix(vec3(7.,1.1,.05),vec3(.012,.005,.004),s)+vec3(1.6,.2,.01)*pow(1.-s,2.)*(.8+.4*sin(t+P.x*.01)); }
  else { vec3 m=normalize(vec3(e.x*.42,-1.,e.y*.42)); float nv=max(dot(m,vd),0.), fr=.02+.98*pow(1.-nv,5.); vec3 y=reflect(-vd,m); y.y=-abs(y.y); r=mix(dl(suk)*(.5+OR),CV(y,.6),fr)+GU*SPT(m,vd,K,.13,vec3(.02))*.8+vec3(.4,.45,.5)*OR*smoothstep(.36,.6,h+(d3.r-.5)*.5)*.5; }
  isi=0.; r=SIS(r,P,uz); o=CIK(r,1.); return;
 }
 if(tur>.5&&dokk>.5&&isi<.6){
  int ki=int(kt+.5); float k=float(ki), ol=ki==0?.0030:ki==1||ki==19?.0042:ki==2||ki==13?.0050:ki==3?.0046:ki==4||ki==5?.0044:ki==12?.0060:ki>=14&&ki<=17?.0090:.0034;
  bool yr=tur>1.5; vec3 an=pow(abs(g),vec3(6.)); an/=an.x+an.y+an.z; vec3 c=vec3(0), nr=vec3(0), mz; vec3 q=P*ol;
  float e1=an.x, e2=an.y, e3=an.z; vec3 T=vec3(0);
  vec2 uy=q.xz, ux=vec2(q.z,q.y), uz2=q.xy; if(yr) { e2=1.; e1=e3=0.; }
  if(ki==2&&!yr){ ux*=.8; uz2*=.8; }
  if(e2>.12){ vec3 m=vec3(0); doku(uy,k,c,m,e2); nr.z+=m.z; m.xy-=.5*e2; T+=vec3(m.x,0,m.y); }
  if(e1>.12){ vec3 m=vec3(0); doku(ux,k,c,m,e1); nr.z+=m.z; m.xy-=.5*e1; T+=vec3(0,m.y,m.x); }
  if(e3>.12){ vec3 m=vec3(0); doku(uz2,k,c,m,e3); nr.z+=m.z; m.xy-=.5*e3; T+=vec3(m.x,m.y,0); }
  float tp=(e2>.12?e2:0.)+(e1>.12?e1:0.)+(e3>.12?e3:0.); c/=tp; nr/=tp; T/=tp;
  vec3 c2=c; float l2=texture(det,(yr?P.xz:abs(g.y)>.6?P.xz:abs(g.x)>.6?P.zy:P.xy)*.0011).r;
  if(yr&&kal>0){ vec3 f1=texture(rd,vec3(uy*.31+.37,k)).rgb; c=mix(c,f1,.38); }                // uzaktan görünen tekrarı kırar
  vec3 oz=textureLod(rd,vec3(.5,.5,k),9.).rgb; float lo=max(.02,dot(oz,vec3(.33)));
  vec3 tl=dl(c), al=a*dot(vec3(1),vec3(.333))/1.; float kr=ki==8||ki==9||ki==10?.30:ki==0?.75:ki==2?.8:ki>=6&&ki<=7?.62:ki==11?.45:.6;
  vec3 bo=a/max(.06,dot(a,vec3(.3,.59,.11))); bo=mix(vec3(1),bo,.75);
  a=mix(tl,tl/max(vec3(.02),dl(oz))*a*.62,kr); if(ki==8&&!yr) a=dl(clamp(rk.rgb*ton,0.,2.))*(.35+.75*clamp(dot(c,vec3(.33))/lo,0.,2.)); a*=mix(.62,1.22,l2);
  n=normalize(g+T*(kal>0?2.1:1.5)*(yr?1.-parlak*1.2:1.)); rf=clamp(nr.z,.08,1.); if(ki==2||ki==13||met>.5) { met=max(met,.55)*(ki==13?smoothstep(.75,.35,rf):1.); rf=clamp(rf*.8,.16,.9); } else met=0.;
  if(yr){ float is=smoothstep(.42,.62,l2+(texture(det,P.xz*.0004+.3).r-.5)*.5); if(parlak>0.||kuru<.5){ float w=is*(parlak>0.?1.:.0); rf=mix(rf,.09,w*.9); a*=mix(1.,.55,w); n=normalize(mix(n,g,w*.85)); } if(parlak>0.) rf=min(rf,.42); }
  if(zem>.5&&yr&&ki==0){ vec2 z=abs(fract(P.xz/170.)-.5), w=fwidth(P.xz/170.)+.004; float cz=smoothstep(.5,.5-w.x,z.x)*smoothstep(.5,.5-w.y,z.y); a*=mix(.25,1.,cz); vec2 fl=floor(P.xz/170.); a*=mod(fl.x+fl.y,2.)>.5?1.:.34; rf=mix(.8,rf,cz); }
  if(an.y<.62) ao*=mix(.42,1.,smoothstep(6.,-130.,P.y)); else if(!yr) ao*=.92;
 } else if(tur<.5){ rf=met>.3?.32:.5; a*=.85; vec4 d=texture(det,(yp.xy+yp.zz*.6)*.0085); a*=.8+.4*d.r; vec2 b=(d.gb-.5)*.3; n=normalize(n+vec3(b,0)); }
 else { rf=.55; }
 if(tur>.5) ao*=AYAK(P);
 float nv=max(dot(n,vd),.02), gg=G(P,g); if(kal>0&&acik>.5) gg*=mix(1.,.45,smoothstep(.46,.72,texture(det,(P.xz+vec2(P.y,0)*.5)*.00016+t*vec2(.0036,.0014)).r));
 vec3 f0=mix(vec3(.04),a,met), df=a*(1.-met);
 vec3 ir=CV(n,5.2)*.85+OR*mix(vec3(.10,.095,.10),vec3(.17,.18,.2),.5-.5*n.y); r=df*ir*ao;
 float nk=max(dot(n,K),0.); if(nk>0.&&gg>0.) r+=(df*.3183*nk*2.6+SPT(n,vd,K,rf,f0)*2.4)*GU*gg;
 for(int i=0;i<ln;i++){ vec3 q=L[i].xyz-P; float m=length(q), w=max(0.,1.-m/L[i].w); if(w>0.){ q/=m; w*=w; w*=1.+1.6*w; vec3 c=LR[i]*(.4+.6*LR[i])*w*1.7; r+=c*(df*(.05+.95*max(dot(n,q),0.))*.62+SPT(n,vd,q,max(rf,.12),f0)*1.3)*mix(1.,ao,.6); } }
 vec3 y=reflect(-vd,n); float ys=envk; r+=CV(y,rf*5.5)*YM(nv,rf,f0)*ao*(met>.3?1.25:.9);
 r+=dl(clamp(ek,0.,4.))+dl(kenar)*.5*pow(1.-nv,3.);
 if(isi>.1&&isi<.6&&tur>.5){ float d=texture(det,(P.xy+P.zz*.7)*.0045).r, e=texture(det,(P.zy-P.xx*.6)*.011).a; vec3 ic=dl(clamp(rk.rgb*ton,0.,1.)); r=r*.5+ic*(.10+.55*d*d+1.5*pow(1.-nv,3.)+.5*smoothstep(.6,.95,e))+CV(y,.7)*(.05+.7*pow(1.-nv,4.)); }
 else r=mix(r,dl(rk.rgb*ton)*(3.4+.35*sin(t*2.+P.x*.02)),isi);
 r=mix(r,SIS(r,P,uz),1.-isi*.55);
 float al=alfa; if(tur>1.5&&parlak>0.) al=1.-parlak*(.25+1.6*pow(1.-max(dot(vec3(0,-1,0),vd),0.),3.))*smoothstep(.5,.1,rf);
 o=CIK(r,al); }`;

const VS_3G = VS_3.replace("out vec3 yp;", "out vec3 yp; out float kt;").replace("rk=c; yp=p;", "rk=c; yp=p; kt=kemikli>.5?0.:b;");

const VS_K2 = _KESIT + `
layout(location=0) in vec3 p; layout(location=1) in vec4 n; layout(location=2) in vec2 u; layout(location=3) in vec4 b; layout(location=4) in vec4 w;
uniform vec4 V[4]; uniform vec4 kem[${G2_KEMIK * 3}]; uniform float t, ay, sis_; uniform vec4 uvk; out vec3 N; out vec3 P; out vec2 uv; out vec3 yp; out float fx;
void main(){ vec4 a=vec4(0),c=vec4(0),d=vec4(0); for(int i=0;i<4;i++) if(w[i]>0.){ int k=int(b[i]+.5)*3; a+=kem[k]*w[i]; c+=kem[k+1]*w[i]; d+=kem[k+2]*w[i]; }
 vec4 q=vec4(p+n.xyz*sis_,1.); P=vec3(dot(a,q),dot(c,q),dot(d,q)); N=vec3(dot(a.xyz,n.xyz),dot(c.xyz,n.xyz),dot(d.xyz,n.xyz))+vec3(0,0,1e-9); fx=n.w; float f=sis_>0.?0.:n.w*n.w; P.x+=f*13.*sin(t*2.3+P.y*.02+P.z*.012); P.z+=f*13.*sin(t*1.9+P.x*.016);
 uv=uvk.xy+u*uvk.zw; yp=p; vec4 h=vec4(P.x,P.y*ay,P.z,1.); gl_Position=vec4(dot(V[0],h),dot(V[1],h),dot(V[2],h),dot(V[3],h)); }`;
const VS_KD2 = _KESIT + `
layout(location=0) in vec3 p; layout(location=2) in vec2 u; layout(location=3) in vec4 b; layout(location=4) in vec4 w; uniform vec4 kem[${G2_KEMIK * 3}]; uniform vec4 S[3]; uniform vec4 uvk; out vec2 uv;
void main(){ vec4 a=vec4(0),c=vec4(0),d=vec4(0); for(int i=0;i<4;i++) if(w[i]>0.){ int k=int(b[i]+.5)*3; a+=kem[k]*w[i]; c+=kem[k+1]*w[i]; d+=kem[k+2]*w[i]; } vec4 q=vec4(p,1.), P=vec4(dot(a,q),dot(c,q),dot(d,q),1.); uv=uvk.xy+u*uvk.zw; gl_Position=vec4(dot(S[0],P)*2.-1.,dot(S[1],P)*2.-1.,dot(S[2],P)*2.-1.,1.); }`;
const FS_KD2 = _KESIT + `in vec2 uv; uniform sampler2D rk; uniform float kes; out vec4 o; void main(){ if(kes>0.&&texture(rk,vec2(uv.x,1.-uv.y)).a<kes) discard; o=vec4(1); }`;

// tur: 0 deri, 1 kumaş/metal, 2 saç, 3 göz, 4 kaya deri
const FS_K2 = _KESIT + `precision highp samplerCube;
in vec3 N; in vec3 P; in vec2 uv; in vec3 yp; in float fx; out vec4 o; uniform sampler2D rk, nr, det, pr; uniform vec3 ton, ek, kenar, boya, isik, catlak, arkaR, anaR; uniform vec4 mal; uniform float tur, alfa, erit, nvar, boyak, kes, hasar, buz, kabuk;` + G2_ORTAK + `
void main(){
 vec2 u=vec2(uv.x,1.-uv.y); vec4 c=texture(rk,u); float isi=0.;
 if(kabuk>0.){ float s=texture(det,yp.xy*vec2(9.7,1.1)+yp.z*4.1).r*.62+texture(det,yp.xz*vec2(12.3,10.1)+yp.y*1.5).r*.38; if(s<.24+kabuk*.34+(1.-smoothstep(.0,.55,fx))*.42) discard; c=vec4(vec3(.5)*(.3+.6*kabuk)*(.55+.8*s),1.); }
 else if(kes>0.){ if(c.a<kes) discard; c.rgb/=max(c.a,.05); }
 if(erit>0.){ float e=texture(det,yp.xy*.09+yp.zz*.05).r; if(e<erit) discard; isi=smoothstep(erit+.09,erit,e); }
 vec3 vd=kam-P; float uz=length(vd); vd/=uz; vec3 n=normalize(N); if(dot(n,vd)<0.) n=-n; vec3 g=n; float rf=mal.x, met=mal.y;
 vec3 a=dl(c.rgb); if(boyak>0.&&kabuk<=0.){ float l=dot(a,vec3(.3,.59,.11)), m=max(.012,dot(dl(textureLod(rk,vec2(.5),9.).rgb),vec3(.3,.59,.11))); a=mix(a,dl(boya)*(tur>1.5&&tur<2.5?.28+.85*sqrt(l):min(1.7,mix(1.,l/m,.8))),boyak); } else if(kabuk>0.) a=dl(boya)*c.r*2.; a*=dl(ton);
 vec3 dx=dFdx(P), dy=dFdy(P); vec2 ux=dFdx(uv), uy=dFdy(uv); vec3 T=dx*uy.y-dy*ux.y, B=dy*ux.x-dx*uy.x; float q=inversesqrt(max(dot(T,T),dot(B,B))+1e-20); T*=q; B*=q; if(dot(cross(dx,dy),n)*(ux.x*uy.y-ux.y*uy.x)<0.){}
 float sg=sign(ux.x*uy.y-ux.y*uy.x); T*=sg; B*=sg;
 if(nvar>.5){ vec3 m=texture(nr,u).rgb; vec2 e=(m.xy-.5)*2.*mal.z; n=normalize(n+T*e.x+B*e.y); if(tur>.5) rf=clamp(mix(rf,m.z,.6)*(.6+rf*.7),.12,1.); }
 float ince=texture(det,uv*vec2(23.,23.)).r; if(tur<.5||tur>3.5){ vec4 d=texture(det,uv*38.); n=normalize(n+(T*(d.g-.5)+B*(d.b-.5))*(tur>3.5?1.1:.22)*smoothstep(900.,150.,uz)); rf+=(d.r-.5)*.22; }
 else if(tur<1.5){ vec4 d=texture(det,yp.xy*2.1+yp.zz*1.3); n=normalize(n+(T*(d.g-.5)+B*(d.b-.5))*.16*(1.-met*.7)*smoothstep(700.,150.,uz)); rf=clamp(rf+(texture(det,yp.xy*.23+yp.zy*.17).r-.5)*.4*(met>.5?1.:.5),.1,1.); if(met>.5){ float ky=texture(det,yp.xy*.41+yp.zx*.3).r; a*=.55+.75*ky; } }
 if(tur>3.5){ vec4 d=texture(det,yp.xy*.16+yp.z*.11), d2=texture(det,yp.zy*.5+yp.x*.3); a=dl(boya)*(.3+.9*d.r)*(.6+.8*d2.r); n=normalize(n+vec3(d.gb-.5,0)*1.3+vec3(0,d2.gb-.5)*.8); rf=.85; float ck=smoothstep(.62,.95,d.a)+smoothstep(.8,1.,d2.a)*.4; isi=0.; a*=1.-.7*min(1.,ck); }
 float ck=0.; if(dot(catlak,vec3(1))>0.){ vec4 d=texture(det,yp.xy*.085+yp.zz*.05); vec4 d2=texture(det,yp.zy*.21+yp.xx*.1); ck=smoothstep(.55,.98,d.a)*smoothstep(.35,.7,d2.r); a*=1.-.8*smoothstep(.2,.9,d.a); }
 if(buz>0.){ float f=texture(det,yp.xy*.24+yp.zz*.15).r; float b=smoothstep(.62-buz*.4,.8,f+max(0.,-n.y)*.2); a=mix(a,vec3(.62,.8,.95),b*.8); rf=mix(rf,.18,b*.7); a=mix(a,a*vec3(.55,.8,1.15),buz*.6); }
 if(hasar>0.&&tur<1.5){ float h=texture(det,yp.xy*.31+yp.zx*.17).r, k=smoothstep(.78-hasar*.24,.86-hasar*.2,h); a=mix(a,vec3(.16,.012,.01),k*.8); rf=mix(rf,.22,k*.7); a*=1.-hasar*.18*texture(det,yp.xy*.13).r; }
 float nv=max(dot(n,vd),.04), gg=G(P,g); vec3 OR=ortam*ortam, GU=gun*gun*1.7, f0=tur<.5?vec3(.028):mix(vec3(.04),a,met), df=a*(1.-met), r;
 float ao=mix(.5,1.,smoothstep(-.75,.25,-g.y))*(tur>1.5&&tur<2.5?mix(.42,1.,smoothstep(.02,.4,c.g))*(kabuk>0.?.35+.65*kabuk:1.):1.);
 vec3 ir=CV(n,5.2)*.95+OR*mix(vec3(.07,.065,.07),vec3(.15,.16,.18),.5-.5*n.y); r=df*ir*ao;
 #define WR(l) (tur<.5?pow(clamp((vec3(dot(n,l))+vec3(.42,.18,.1))/vec3(1.42,1.18,1.1),0.,1.),vec3(1.6))*vec3(1.05,1.,1.):vec3(max(dot(n,l),0.)))
 vec3 hT=normalize(vec3(.02,1.,.05)-g*g.y+T*.12);
 #define SP(l) (tur>1.5&&tur<2.5?vec3(1.)*(a*2.2+.05)*(pow(max(0.,sqrt(max(0.,1.-pow(dot(hT,normalize(l+vd))+(c.g-.3)*.3+(ince-.5)*.22,2.)))),46.)*.20)*max(0.,dot(g,l)*.85+.15):tur<.5?SPT(n,vd,l,rf,f0)*.8+SPT(n,vd,l,rf*.62,f0)*.55:SPT(n,vd,l,rf,f0))
 r+=(df*.66*WR(K)+SP(K)*1.9)*GU*gg;
 vec3 A=normalize(vd+vec3(vd.z,0,-vd.x)*.95+vec3(0,-.75,0)), R1=normalize(-vd*.75+vec3(-vd.z,0,vd.x)*.9+vec3(0,-.45,0)), R2=normalize(-vd*.8+vec3(vd.z,0,-vd.x)*1.1+vec3(0,-.2,0));
 r+=(df*.8*WR(A)+SP(A)*1.6)*anaR; r+=(df*.7*max(dot(n,R1),0.)+SP(R1)*2.6+df*.35*max(dot(n,R2),0.)+SP(R2)*1.1)*arkaR;
 for(int i=0;i<ln;i++){ vec3 w3=L[i].xyz-P; float m=length(w3), w=max(0.,1.-m/L[i].w); if(w>0.){ w3/=m; w*=w; vec3 k=LR[i]*(.4+.6*LR[i])*w*1.5; r+=k*(df*(.04+.8*WR(w3))+SP(w3)*1.5); } }
 vec3 y=reflect(-vd,n); r+=CV(y,rf*5.5)*YM(nv,rf,f0)*ao*(tur>1.5&&tur<2.5?.08:1.);
 if(tur>2.5&&tur<3.5){ r+=CV(reflect(-vd,g),.4)*.09+SPT(g,vd,A,.07,vec3(.04))*(anaR+.3)*1.4; r+=isik*pow(dot(c.rgb,vec3(.33)),1.3)*1.15; }
 if(tur<.5) r+=a*vec3(.9,.22,.12)*pow(1.-nv,3.)*.12*(OR+GU*.2);
 r+=isik*(tur>.5&&tur<1.5?mal.w*smoothstep(.25,.8,dot(c.rgb,vec3(.33))):0.)+catlak*ck*(3.+1.2*sin(t*3.+yp.y*2.));
 r+=dl(clamp(ek,0.,4.))*(.05+.55*pow(1.-nv,1.6))+dl(kenar)*(tur>1.5&&tur<2.5?.06:.22)*pow(1.-nv,3.5); r=mix(r,dl(kenar)*4.+.5,isi);
 r=SIS(r,P,uz); o=CIK(r,alfa*(kes>0.&&kal>0?clamp((c.a-kes)/max(fwidth(c.a),.001)+.6,0.,1.):1.)); if(lin<.5&&alfa>.99) o.a=1.; }`;

const FS_GOK2 = FS_GOK3.replace("void main(){", `uniform float lin; float FB(vec2 p){ float a=0.,k=.5; for(int i=0;i<5;i++){ a+=texture(det,p).r*k; p=p*2.13+.17+t*.0006*float(i); k*=.5; } return a; }
vec3 dl(vec3 c){ return pow(max(c,vec3(0)),vec3(2.2)); }
void main(){ if(bosluk<.5){
 vec2 q=(uv*2.-1.)*tn; vec3 d=normalize(F+R*q.x+U*q.y); float y=-d.y, s=max(dot(d,K),0.); vec3 r=mix(dl(ufuk),dl(orta),smoothstep(-.02,.3,y)); r=mix(r,dl(ust),smoothstep(.2,.9,y)); vec3 G=dl(gun);
 if(gece<.5) r+=G*(pow(s,1800.)*24.+pow(s,60.)*.35+pow(s,8.)*.12); else { r+=vec3(.75,.85,1.)*(smoothstep(.99935,.9995,s)*2.6+pow(s,90.)*.12); vec3 g=floor(d*230.); float h=fract(sin(dot(g,vec3(12.98,78.23,37.71)))*43758.54); r+=step(.9975,h)*vec3(.5,.6,.7)*(.4+.6*sin(t*2.+h*900.))*smoothstep(0.,.25,y); }
 if(y>.005){ vec2 b=d.xz/(y+.13)*.075; float a=FB(b+t*.0012), e=FB(b*.6+K.xz*.02+t*.0012+.03); float c=smoothstep(.44,.66,a)*smoothstep(.0,.16,y); float ik=clamp((e-a)*2.4+.55,.12,1.3); vec3 bl=(dl(orta)*.55+dl(ufuk)*.35)*(.45+ik*.7)+G*(ik*.35+pow(s,14.)*1.5*(1.-c*.7)); r=mix(r,bl,c*(gece>.5?.7:.92)); }
 float az=atan(d.x,d.z); for(int i=0;i<3;i++){ float f=float(i), m=(texture(det,vec2(az*(.16+f*.07)+f*.31,.13+f*.2)).r*.75+texture(det,vec2(az*(.7+f*.2),.5+f*.1)).r*.22-.42)*(.62-f*.15)-.01-f*.018; float k=smoothstep(m+.0035,m-.0035,y); vec3 mr=mix(dl(ufuk)*.85,(dl(orta)+dl(ufuk))*vec3(.13,.14,.17),.35+f*.22); mr*=.8+.5*texture(det,vec2(az*1.7,y*3.+f)).r; r=mix(r,mr,k); }
 r=mix(r,dl(ufuk),smoothstep(.05,-.03,y)*.8); o=vec4(lin>.5?r:pow(r,vec3(.4545)),1.); return; }`).replace("o=vec4(r,1.); }", "o=vec4(lin>.5?dl(r):r,1.); }");

/** son işlem: ACES eğrisi, sinema renkleri, film greni */
const FS_SON2 = FS_SON.replace("float rkk=renkkay+length(k)*.35;", "float rkk=renkkay*.3+length(k)*.3;").replace("w=-keskin*", "w=-keskin*.55*").replace("rgb*bloom;", "rgb*bloom*.5;").replace("rgb*huzme;", "rgb*huzme*.7;").replace("c+=ek; float y=", `c=pow(min(max(c,vec3(0)),vec3(9.)),vec3(2.2)); { float m=max(c.r,max(c.g,c.b)); if(m>1.) c*=(1.+log(m)*.62)/m; } c+=ek*ek; float yl=dot(c,vec3(.25,.6,.15)); c=mix(vec3(yl),c,doyum*.94); c*=mix(vec3(.90,1.0,1.13),vec3(1.07,1.0,.9),smoothstep(.0,.5,yl));
 c*=1.18; c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14); c=pow(clamp(c,0.,1.),vec3(.4545)); c=mix(c,c*c*(3.-2.*c),.22);
 { vec2 v=(p-.5)*vec2(1.15,1.); c*=1.-(vinyet+.12)*smoothstep(.1,.62,dot(v,v)*1.5); if(perde.w>0.){ float m=length((p-perde.xy)*a); float e=smoothstep(perde.z,perde.z+.02,m); c=mix(c,perde_r*exp(-(m-perde.z)*9.),e); } c+=(hs(gl_FragCoord.xy+fract(t)*61.)-.5)*.022*(1.-min(yl,1.)*.6); o=vec4(c,1); return; }
 float y=`);

const FS_FX2 = FS_FX.replace("o=vec4(c*a,op*min(1.,a)); }", "float mk=max(c.r,max(c.g,c.b)); c*=(k==2?.8:.62)/(1.+max(0.,mk*a-1.)*.55); o=vec4(c*a,op*min(1.,a)); }");
{ const once = U3.programlar;
  U3.programlar = () => ({ ...once(), p_uc3: [VS_3G, FS_3G], p_kisi2: [VS_K2, FS_K2], p_kisid2: [VS_KD2, FS_KD2], p_gok3: [VS_TAM, FS_GOK2], p_son: [VS_TAM, FS_SON2], p_fx: [VS_FX, FS_FX2] }); }

// ---------------- dosya paketleri ----------------
{ const k0 = Motor.prototype.kare_basla; Motor.prototype.kare_basla = function (t) { this.kare_no = (this.kare_no || 0) + 1; return k0.call(this, t); }; }
const G2 = {
  dokular: new Map(), kisiler: new Map(), bekleyen: 0, hazir: false, mobil: false,

  async ac(ad) {
    const e = document.getElementById("v_" + ad), s = e ? e.textContent.trim() : VARLIK[ad]; let v;
    if (Uint8Array.fromBase64) v = Uint8Array.fromBase64(s); else { const h = atob(s); v = new Uint8Array(h.length); for (let i = 0; i < h.length; i++) v[i] = h.charCodeAt(i); }
    if (e) e.remove(); else delete VARLIK[ad]; return v;
  },
  async yukle(ilerle = () => {}) {
    let v = await this.ac("model"); ilerle(0.2);
    v = new Uint8Array(await new Response(new Blob([v]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
    const n = new DataView(v.buffer).getUint32(0, true); this.ham = v.subarray(4 + n); this.md = JSON.parse(new TextDecoder().decode(v.subarray(4, 4 + n)));
    this.paket = {}; for (const ad of ["doku_kisi", "doku_yer"]) { ilerle(ad === "doku_kisi" ? 0.35 : 0.6); const b = await this.ac(ad), m = new DataView(b.buffer, b.byteOffset).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(b.subarray(4, 4 + m))); for (const a in h) this.paket[a] = b.subarray(4 + m + h[a][0], 4 + m + h[a][0] + h[a][1]); }
    ilerle(0.85); this.model_ac();
  },
  /** iki düzleme ayrılmış 16 bitlik dizi */
  dizi([o, n, t], fark = false) {
    if (t === "B") return this.ham.subarray(o, o + n);
    const r = t === "h" ? new Int16Array(n) : new Uint16Array(n); let s = 0;
    for (let i = 0; i < n; i++) { const v = this.ham[o + i] | this.ham[o + n + i] << 8; r[i] = fark ? s = s + v & 65535 : v; }
    return r;
  },
  model_ac() {
    const m = this.md, T = this.dizi(m.taban), n = m.nv; this.taban = new Float32Array(T.length); for (let i = 0; i < T.length; i++) this.taban[i] = T[i] / m.olcek;
    this.KN = Object.fromEntries(m.ad.map((a, i) => [a, i])); this.pc = {}; this.bc = {};
  },
  parca(ad) {
    return this.pc[ad] ??= (() => { const e = this.md.parca[ad], q = { ...e, kv: this.dizi(e.kv, true), u: this.dizi(e.u, true), uv: this.dizi(e.uv), kb: this.dizi(e.kb), ka: this.dizi(e.ka) }; if (e.r) { const R = this.md.parca[ad].r, n = e.n, h = this.dizi(R), r = new Uint16Array(h.length); for (let k = 0; k < 3; k++) { let s = 0; for (let i = 0; i < n; i++) r[k * n + i] = s = s + h[k * n + i] & 65535; } q.r = r; q.a = this.dizi(e.a); q.o = this.dizi(e.o); } if (e.sil) q.sil = this.dizi(e.sil); return q; })();
  },
  bicim(ad) { return this.bc[ad] ??= (() => { const e = this.md.bicim[ad]; if (!e) throw new Error("biçim yok: " + ad); return { i: this.dizi(e.i, true), d: this.dizi(e.d), m: e.m / 32000 }; })(); },

  // ---------------- dokular ----------------
  /** renk dokusu; çözülene kadar 1x1 düz renk */
  doku(ad, srgb = false, alfa = false) {
    let d = this.dokular.get(ad); if (d) { d.son = M.kare_no; return d; }
    if (this.dokular.size > (this.mobil ? 20 : 46)) for (const [a, e] of this.dokular) if (e.hazir && a !== "beyaz" && performance.now() - (e.an || 0) > 9000 && M.kare_no - (e.son || 0) > 240) { gl.deleteTexture(e.no); ekran.tex = null; this.dokular.delete(a); }   // uzun süredir görünmeyenler
    d = { no: gl.createTexture(), hazir: false, son: M.kare_no, an: performance.now() }; this.dokular.set(ad, d);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, d.no); ekran.tex = null; gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(ad === "beyaz" ? [255, 255, 255, 255] : ad.endsWith("_n") ? [128, 128, 180, 255] : [120, 100, 90, 255]));
    if (!this.paket[ad]) { d.hazir = true; return d; }
    this.bekleyen++;
    this.coz(ad, this.mobil ? 1024 : 2048, alfa).then(im => {
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, d.no); ekran.tex = null; gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); im.close?.();
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      const an = gl.getExtension("EXT_texture_filter_anisotropic"); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, this.mobil ? 2 : 6);
      d.hazir = true;
    }).catch(h => { d.hazir = true; console.error("doku", ad, h); }).finally(() => { this.bekleyen--; });
    return d;
  },
  async coz(ad, enb, alfa = false) {
    const b = new Blob([this.paket[ad]], { type: "image/webp" }), s = { premultiplyAlpha: alfa ? "premultiply" : "none", colorSpaceConversion: "none" };
    let im = await createImageBitmap(b, s); if (im.width > enb) { im.close(); im = await createImageBitmap(b, { ...s, resizeWidth: enb, resizeHeight: enb, resizeQuality: "high" }); }
    return im;
  },
  /** zemin ve duvar dokuları: iki doku dizisi (renk; eğim + pürüz) */
  async zeminler(ilerle = () => {}) {
    const b = this.mobil ? 512 : M.ayar.detay > 1 ? 1024 : 512, kat = Math.log2(b) + 1; this.yer = [];
    for (let k = 0; k < 2; k++) { const t = gl.createTexture(); this.yer.push(t); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D_ARRAY, t); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, kat, gl.RGBA8, b, b, G2_YER.length); }
    let n = 0; const Q = G2_YER.flatMap((a, i) => [["z_" + a, 0, i], ["z_" + a + "_n", 1, i]]);
    await Promise.all([0, 1, 2, 3].map(async () => { while (Q.length) { const [ad, k, i] = Q.shift(), im = await this.coz(ad, b); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.yer[k]); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, im.width, im.height, 1, gl.RGBA, gl.UNSIGNED_BYTE, im); im.close(); if (!/linen|leather|velvet|rusty/.test(ad)) delete this.paket[ad]; ilerle(++n / 40); } }));
    const an = gl.getExtension("EXT_texture_filter_anisotropic");
    for (const t of this.yer) { gl.bindTexture(gl.TEXTURE_2D_ARRAY, t); gl.generateMipmap(gl.TEXTURE_2D_ARRAY); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.REPEAT); if (an) gl.texParameterf(gl.TEXTURE_2D_ARRAY, an.TEXTURE_MAX_ANISOTROPY_EXT, this.mobil ? 2 : 8); }
    gl.activeTexture(gl.TEXTURE0);
  },
};
