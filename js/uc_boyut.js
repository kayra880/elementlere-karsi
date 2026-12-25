"use strict";
// =====================================================================
//   3D SAHNE: kamera, ışık, gölge, iskelet duruşları, kuklalar
//   Dövüş z=0 düzlemindedir; o düzlem 2B koordinatlarla birebir çakışır.
// =====================================================================
const KAM_D = 900, UFUK_Y = 332;                            // kameranın uzaklığı, göz hizası
const ISIK_YON = (() => { const v = [0.42, -0.80, 0.45], u = Math.hypot(...v); return v.map(q => q / u); })();
const _KESIT = "#version 300 es\nprecision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DShadow;\n";

const VS_UC = (kemikli) => _KESIT + `
layout(location=0) in vec3 p; layout(location=1) in vec4 n; layout(location=2) in vec4 c; layout(location=3) in float b;
uniform vec4 kem[${kemikli ? KEMIK_SAYI * 3 : 3}]; uniform vec4 gor; uniform vec2 goz; uniform float t, ruz, ln; uniform vec4 L[12]; uniform vec3 LR[12];
out vec3 N; out vec3 P; out vec3 li; out vec4 rk; out vec3 yp;
void main(){
 int i=${kemikli ? "int(b+.5)*3" : "0"}; vec4 q=vec4(p,1.);
 if(n.w>0.) q.x+=0.;
 P=vec3(dot(kem[i],q),dot(kem[i+1],q),dot(kem[i+2],q));
 N=normalize(vec3(dot(kem[i].xyz,n.xyz),dot(kem[i+1].xyz,n.xyz),dot(kem[i+2].xyz,n.xyz))+vec3(0,0,1e-6));
 float f=n.w*n.w; P.x+=f*(ruz+${kemikli ? "9." : "7."}*sin(t*2.6+P.y*.03+P.z*.05+P.x*.01)); P.z+=f*5.*sin(t*2.1+P.x*.04);
 li=vec3(0); int k=int(ln); for(int j=0;j<k;j++){ vec3 d=vec3(L[j].xy,34.)-P; float m=length(d), a=max(0.,1.-m/L[j].z); if(a>0.) li+=LR[j]*a*a*(.16+.9*max(dot(N,d/m),0.)); }
 li/=1.+.6*max(li.r,max(li.g,li.b)); rk=c; yp=p;
 vec2 s=P.xy*gor.xy+gor.zw, v=vec2(goz.x/500.-1.,1.-goz.y/300.), o=vec2(s.x/500.-1.,1.-s.y/300.); float w=max(.02,1.-P.z/${KAM_D}.);
 gl_Position=vec4(o+v*(w-1.),1.0084*w-.1008,w); }`;

// karakter, eşya
const FS_KUKLA = _KESIT + `
in vec3 N; in vec3 P; in vec3 li; in vec4 rk; in vec3 yp; out vec4 o;
uniform sampler2D det; uniform sampler2DShadow gol; uniform vec4 golp; uniform vec3 K, ortam, gunr, ton, ek, kenar; uniform float alfa, dok, golge, kal;
float G(vec3 P,float pay){ if(golge<.5||P.y>509.||abs(P.z)>240.) return 1.; float s=(505.-P.y)/(-K.y); vec2 q=vec2(P.x-K.x*s,P.z-K.z*s); vec3 u=vec3((q-golp.xy)*golp.zw,1.-(505.-P.y)/700.-pay);
 if(u.x<=0.||u.y<=0.||u.x>=1.||u.y>=1.) return 1.; float a=texture(gol,u); if(kal>1.5){ vec2 e=vec2(golp.z,golp.w)*2.2; a=(a+texture(gol,u+vec3(e.x,e.y,0))+texture(gol,u+vec3(-e.x,e.y,0))+texture(gol,u+vec3(e.x,-e.y,0))+texture(gol,u+vec3(-e.x,-e.y,0)))*.2;
  if(kal>2.5){ e*=1.9; a=a*.55+.1125*(texture(gol,u+vec3(e.x,0,0))+texture(gol,u+vec3(-e.x,0,0))+texture(gol,u+vec3(0,e.y,0))+texture(gol,u+vec3(0,-e.y,0))); } }
 return mix(1.,a,smoothstep(240.,170.,abs(P.z))); }
void main(){
 vec3 n=normalize(N); float met=rk.a<.495?min(1.,rk.a/.41):0., isi=rk.a>.5?min(1.,(rk.a-.5)*2.2):0.;
 float g=G(P+n*6.,.011); vec4 d=texture(det,yp.xy*dok+yp.zz*dok*.6); n=normalize(n+vec3((d.gb-.5)*.16*(1.-isi),0.));
 vec3 a=rk.rgb*ton*mix(1.,.90+.20*d.r,1.-isi);
 float nk=dot(n,K), dif=max(0.,(nk+.18)/1.18); vec3 hem=mix(vec3(.30,.27,.31),vec3(.62,.64,.72),.5-.5*n.y);
 vec3 h=normalize(K+vec3(0,0,1)); float nh=max(dot(n,h),0.), kn=1.-max(n.z,0.);
 vec3 r=a*(ortam*(hem*mix(.8,1.,g)+.86*dif*mix(.12,1.,g))+li);
 r+=(mix(vec3(.10),a*1.25,met)*pow(nh,mix(16.,46.,met))*mix(1.,1.5,met))*ortam*mix(.25,1.,g);
 float ay=-reflect(vec3(0,0,-1),n).y; r=mix(r,a*(.28+1.15*smoothstep(-.35,.75,ay)+.35*smoothstep(-.2,-.9,ay))*ortam+a*li,met*.6);
 float ar=pow(kn,2.6); r+=(gunr*.55*max(0.,.35+n.x*.8-n.y*.35)+kenar*.35*max(0.,.5-n.x*.6))*ar;
 r=mix(r,rk.rgb*ton*1.75,isi); r+=ek; o=vec4(r,1.)*alfa; }`;

// zemin, kaya, ağaç, platform
const FS_ARENA = _KESIT + `
in vec3 N; in vec3 P; in vec3 li; in vec4 rk; in vec3 yp; out vec4 o;
uniform sampler2D det; uniform sampler2DShadow gol; uniform vec3 K, ortam, gunr, sis, ton; uniform vec4 catlak, golp; uniform float t, karo, golge, sisk, kal, flas, acik; uniform vec3 suk;
float G(vec3 P,float pay){ if(golge<.5||P.y>509.||abs(P.z)>240.) return 1.; float s=(505.-P.y)/(-K.y); vec2 q=vec2(P.x-K.x*s,P.z-K.z*s); vec3 u=vec3((q-golp.xy)*golp.zw,1.-(505.-P.y)/700.-pay);
 if(u.x<=0.||u.y<=0.||u.x>=1.||u.y>=1.) return 1.; float a=texture(gol,u); if(kal>1.5){ vec2 e=vec2(golp.z,golp.w)*2.2; a=(a+texture(gol,u+vec3(e.x,e.y,0))+texture(gol,u+vec3(-e.x,e.y,0))+texture(gol,u+vec3(e.x,-e.y,0))+texture(gol,u+vec3(-e.x,-e.y,0)))*.2;
  if(kal>2.5){ e*=1.9; a=a*.55+.1125*(texture(gol,u+vec3(e.x,0,0))+texture(gol,u+vec3(-e.x,0,0))+texture(gol,u+vec3(0,e.y,0))+texture(gol,u+vec3(0,-e.y,0))); } }
 return mix(1.,a,smoothstep(240.,170.,abs(P.z))); }
void main(){
 vec3 n=normalize(N); float isi=rk.a>.5?min(1.,(rk.a-.5)*2.2):0.; bool su=rk.a>.4&&rk.a<.495, yer=n.y<-.6; vec3 a=rk.rgb*ton, r;
 float uz=clamp(1.-exp((P.z+90.)*sisk),0.,.96), g=G(P,.006);
 if(kal>.5&&acik>.5){ float b=texture(det,(P.xz+vec2(P.y,0)*.5)*.00034+t*vec2(.0052,.002)).r; g*=mix(1.,.62,smoothstep(.46,.72,b)); uz=min(.96,uz+.34*smoothstep(425.,515.,P.y)*smoothstep(-170.,-620.,P.z)*texture(det,P.xz*vec2(.0007,.0012)+t*vec2(.007,.001)).r); }
 if(su){
  vec2 q=P.xz*vec2(.0021,.0036); vec4 d1=texture(det,q+vec2(t*.011,t*.017)), d2=texture(det,q*1.7-vec2(t*.013,-t*.009)); float h=d1.r+d2.r-1.; vec2 e=d1.gb+d2.gb-1.;
  if(suk.r>.9){ float s=smoothstep(-.12,.22,h+e.x*.4); r=mix(vec3(2.1,.62,.08),vec3(.16,.05,.04),s)+vec3(.5,.12,.02)*(1.-s); }
  else { float fr=.25+.6*smoothstep(-60.,-900.,P.z); r=mix(suk,sis,fr)*(.8+.7*h)+gunr*pow(max(0.,e.x*.9+e.y*.7+.42),7.)*1.5+li*.6+vec3(.5,.6,.65)*smoothstep(.27,.5,h)*.55; r*=mix(.7,1.,g); }
 } else {
  vec2 u=yer?P.xz:abs(n.x)>.7?P.zy:P.xy; vec4 d=texture(det,u*.0026), d2=texture(det,u*.00071+.31); float h=d.r*.6+d2.r*.4;
  if(kal>.5){ vec4 d3=texture(det,u*.0107+.17); h=h*.72+d3.r*.28; d.gb=mix(d.gb,d3.gb,.45); }
  vec2 b=(d.gb-.5)*1.5*(1.-isi); n=normalize(n+(yer?vec3(b.x,0,b.y):vec3(b,0)));
  a*=.42+1.16*h; a*=1.-.35*smoothstep(.62,.95,d.a); if(!yer) a*=mix(.55,1.,smoothstep(512.,440.,P.y));
  if(karo>0.&&yer){ vec2 q=vec2(P.x/92.,P.z/74.); q.x+=.5*mod(floor(q.y),2.); vec2 f=abs(fract(q)-.5), w=fwidth(q)*1.2+.012; float c=smoothstep(.5,.5-w.x,f.x)*smoothstep(.5,.5-w.y,f.y); a*=mix(.38,.86+.3*fract(sin(dot(floor(q),vec2(12.9,78.2)))*43758.5),c); }
  float dif=max(0.,(dot(n,K)+.12)/1.12); vec3 hem=mix(vec3(.26,.24,.27),vec3(.60,.63,.72),.5-.5*n.y);
  r=a*(ortam*(hem*mix(.72,1.,g)+.95*dif*g)+li*1.25);
  if(!yer&&kal>.5) r+=ortam*pow(max(0.,dot(n,normalize(K+vec3(0,0,1.)))),18.)*.13*g*(.4+h);
  if(yer&&kal>.5) r+=gunr*pow(max(0.,dot(n,normalize(K+vec3(0,-.25,.9)))),24.)*.07*g;
  if(catlak.a>0.&&yer){ float s=smoothstep(.62,.93,d2.a)*smoothstep(-900.,-60.,P.z)*catlak.a; r=mix(r,catlak.rgb*(.75+.3*sin(t*1.6+P.x*.011)),s); r+=catlak.rgb*.10*smoothstep(.2,.9,d2.a)*catlak.a; }
  r+=gunr*.22*pow(1.-max(n.z,0.),3.)*(yer?0.:1.); r=mix(r,rk.rgb*(1.45+.25*sin(t*2.+P.x*.02)),isi);
 }
 r=mix(r,sis,uz*(1.-isi*.6)); r+=vec3(.5,.5,.8)*flas*.18; o=vec4(r,1); }`;

const VS_DERIN = _KESIT + `
layout(location=0) in vec3 p; layout(location=3) in float b; uniform vec4 kem[${KEMIK_SAYI * 3}]; uniform vec4 golp; uniform vec3 K;
void main(){ int i=int(b+.5)*3; vec4 q=vec4(p,1); vec3 P=vec3(dot(kem[i],q),dot(kem[i+1],q),dot(kem[i+2],q)); float s=(505.-P.y)/(-K.y);
 gl_Position=vec4((vec2(P.x-K.x*s,P.z-K.z*s)-golp.xy)*golp.zw*2.-1.,1.-(505.-P.y)/350.,1); }`;
const FS_DERIN = _KESIT + "void main(){}";
const FS_GOK = _KESIT + "in vec2 uv; uniform sampler2D tex; uniform vec4 kes; uniform vec3 ek; out vec4 o; void main(){ o=vec4(texture(tex,uv*kes.xy+kes.zw).rgb*(1.+ek)+ek*.12,1); }";

// ---------------- 3x4 matrisler (satır satır) ----------------
const m_carp = (a, b) => { const c = new Float32Array(12); for (let i = 0; i < 12; i += 4) for (let j = 0; j < 4; j++) c[i + j] = a[i] * b[j] + a[i + 1] * b[4 + j] + a[i + 2] * b[8 + j] + (j === 3 ? a[i + 3] : 0); return c; };
const m_otele = (x, y, z) => [1, 0, 0, x, 0, 1, 0, y, 0, 0, 1, z];
const m_olcek = (x, y, z) => [x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0];
const m_z = a => { const c = Math.cos(a), s = Math.sin(a); return [c, -s, 0, 0, s, c, 0, 0, 0, 0, 1, 0]; };
const m_y = a => { const c = Math.cos(a), s = Math.sin(a); return [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0]; };
const m_nokta = (m, x, y, z) => [m[0] * x + m[1] * y + m[2] * z + m[3], m[4] * x + m[5] * y + m[6] * z + m[7], m[8] * x + m[9] * y + m[10] * z + m[11]];
const m_dizi = (...L) => L.reduce((a, b) => m_carp(a, b));

// ---------------- duruşlar ----------------
// sıra: 0 eğim, 1 dx, 2 dy, 3 burulma, 4 baş eğimi, 5-7 sağ el, 8-10 sağ dirsek, 11-13 sol el, 14-16 sol dirsek,
// 17-19 sağ ayak, 20-22 sağ diz, 23-25 sol ayak, 26-28 sol diz, 29-30 ayak açıları, 31 bilek   (x ileri, y aşağı, z yana)
function durus(rig, poz, t = 0) {
  const o = rig.omuz * 0.8, h = rig.kalca * 0.8, dr = DURUS[poz], sal = [4, 7, 32, 36].includes(poz) || poz >= 20 && poz < 30;
  const v = (eg, dx, dy, bur, bas, es, ds, el, dl, as, zs, al, zl, fs = 0, fl = 0, bilek = 0) => [eg, dx, dy, bur, bas, ...es, ...ds, ...el, ...dl, ...as, ...zs, ...al, ...zl, fs, fl, bilek];
  const n = Math.sin(t * 2.6) * 1.2;
  if (dr) {
    const q = (p, z) => [p[0] - 150, p[1], z], b = poz === 32 ? 34 : poz === 33 ? -34 : poz === 36 ? 18 : 0;
    return v(dr.egim, dr.dx, dr.dy, b, -dr.egim * 0.55, q(dr.ksag[1], -o * 0.7), q(dr.ksag[0], -o * 1.2), q(dr.ksol[1], o * 0.7), q(dr.ksol[0], o * 1.2), q(dr.sag[1], -h), q(dr.sag[0], -h), q(dr.sol[1], h), q(dr.sol[0], h), poz === 34 ? -50 : poz === 35 ? 50 : 0, poz === 35 ? 50 : poz === 37 || poz === 38 ? 35 : 0, poz === 36 ? -20 : dr.egim * 0.6);
  }
  const vur = (bas) => [[64, 124 + bas, -o * 0.45], [30, 140, -o - 8], [14, 166 + bas, o * 0.9], [-14, 166, o + 12]];
  if (poz >= 10 && poz < 30) {                              // koşu
    const f = (poz % 10) * Math.PI / 4, ay = g => { const k = Math.max(0, Math.cos(g)); return [[Math.sin(g) * 36 - k * 14, 272 - k * 27, 0], [Math.sin(g) * 21 + 13, 235 - k * 14, 0], k * 48 - Math.max(0, Math.sin(g)) * 16]; };
    const [as, zs, fs] = ay(f + Math.PI), [al, zl, fl] = ay(f), s = Math.sin(f);
    as[2] = zs[2] = -h; al[2] = zl[2] = h;
    const E = sal ? vur(0) : [[20 + s * 26, 160 - Math.abs(s) * 5 - s * 8, -o * 0.75], [-14 + s * 16, 164, -o - 12], [20 - s * 26, 160 - Math.abs(s) * 5 + s * 8, o * 0.75], [-14 - s * 16, 164, o + 12]];
    return v(sal ? 9 : 13, 2, 2 - Math.abs(Math.cos(f)) * 4, sal ? 26 : s * 13, -8, ...E, as, zs, al, zl, fs, fl, sal ? 12 : 0);
  }
  if (poz === 5 || poz === 6 || poz === 7) {
    const y = poz === 6;
    const E = poz === 7 ? vur(-4) : y ? [[24, 122, -o - 22], [2, 146, -o - 20], [-2, 118, o + 24], [-14, 142, o + 20]] : [[30, 148, -o - 6], [6, 166, -o - 16], [-20, 170, o + 10], [-24, 150, o + 14]];
    return v(y ? -4 : 10, 0, -4, poz === 7 ? 26 : 8, y ? 10 : -6, ...E, y ? [14, 268, -h] : [14, 246, -h], y ? [26, 234, -h] : [36, 218, -h], y ? [-14, 262, h] : [-24, 262, h], y ? [10, 232, h] : [6, 236, h], y ? 14 : 28, y ? 26 : 48, poz === 7 ? 12 : 0);
  }
  if (poz === 4) return v(12, 10, 6, 30, -8, ...vur(0), [32, 272, -h - 3], [34, 236, -h - 2], [-26, 271, h + 4], [-2, 238, h + 4], 0, 8, 12);
  // dur: hafif dövüş duruşu
  const E = rig.elde ? [[17, 193 + n, -o - 9], [0, 168, -o - 14], [13, 184 + n, o + 8], [-6, 166, o + 14]] : [[31, 154 + n, -o * 0.62], [10, 172, -o - 6], [36, 148 + n, o * 0.5], [12, 170, o + 8]];
  return v(5, 0, 3 + n * 0.5, rig.elde ? 0 : -14, -3, ...E, [13, 272, -h - 4], [18, 236, -h - 3], [-13, 272, h + 4], [3, 237, h + 4]);
}

/** iki kemikli kol / bacak: uçlar a ve b, orta nokta ipucu yönünde bükülür */
function ik(a, b, ip, l1, l2) {
  let d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], u = Math.hypot(...d) || 1e-3;
  const en = (l1 + l2) * 0.997;
  d = d.map(v => v / u);
  if (u > en) { u = en; b = a.map((v, i) => v + d[i] * u); }
  u = Math.max(u, Math.abs(l1 - l2) + 0.5);
  const x = (l1 * l1 - l2 * l2 + u * u) / (2 * u), y = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  let e = [ip[0] - a[0], ip[1] - a[1], ip[2] - a[2]];
  const k = e[0] * d[0] + e[1] * d[1] + e[2] * d[2];
  e = e.map((v, i) => v - d[i] * k);
  let q = Math.hypot(...e);
  if (q < 0.01) { e = [d[1], -d[0], 0]; q = Math.hypot(...e) || 1; }
  return [a.map((v, i) => v + d[i] * x + e[i] / q * y), b];
}

/** a noktasında başlayan, y ekseni b'ye bakan kemik */
function m_kemik(a, b) {
  let y = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], u = Math.hypot(...y) || 1;
  y = y.map(v => v / u);
  let x = [y[1], -y[0], 0];
  u = Math.hypot(...x);
  x = u < 0.05 ? [1, 0, 0] : x.map(v => v / u);
  const z = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]];
  return [x[0], y[0], z[0], a[0], x[1], y[1], z[1], a[1], x[2], y[2], z[2], a[2]];
}

/** duruş dizisinden kemik matrisleri (dünya: W) */
function iskelet(rig, v, sal, W, agiz = 0, ruz = 0) {
  const R = radyan, KM = new Float32Array(KEMIK_SAYI * 12), koy = (k, m) => KM.set(m_carp(W, m), k * 12), et = rig.etek ?? 1;
  const [LU, LO, LB, LA] = rig.L, kol = (LU + LO) / 65, oy = rig.omuzY || 136, dev = rig.dev;
  const M0 = [0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, 150];       // çizim uzayı -> ileri/yan
  const govde = m_dizi(m_otele(v[1], 200 + v[2], 0), m_z(R(v[0])), m_y(R(v[3])), m_otele(0, -200, 0), M0);
  koy(K.GOVDE, govde);
  koy(K.KOK, M0);
  const bas = m_dizi(govde, m_otele(150, 112, 0), [1, 0, 0, 0, 0, Math.cos(R(-v[4])), Math.sin(R(-v[4])), 0, 0, -Math.sin(R(-v[4])), Math.cos(R(-v[4])), 0], m_otele(-150, -112, 0));
  koy(K.BAS, bas);
  koy(K.AGIZ, m_dizi(bas, m_otele(0, dev ? 96 : 102, 0), m_olcek(1, 0.25 + agiz * 1.5, 1)));
  koy(K.ETEK, m_dizi(m_otele(v[1], 200 + v[2], 0), m_z(R(v[0] * 0.35)), m_y(R(v[3] * 0.3)), m_otele(0, -200, 0), M0));
  const sr = sinirla(ruz * 0.9, -14, 46);
  koy(K.PEL, m_dizi(govde, m_otele(0, 118, 0), [1, 0, 0, 0, 0, Math.cos(R(sr)), Math.sin(R(sr)), 0, 0, -Math.sin(R(sr)), Math.cos(R(sr)), 0], m_otele(0, -118, 0)));
  const el = (i, yon) => {
    const om = m_nokta(govde, 150 - yon * rig.omuz, oy, 0), h = [v[i] * kol, oy + (v[i + 1] - 136) * kol, v[i + 2]], d = [v[i + 3] * kol, oy + (v[i + 4] - 136) * kol, v[i + 5]];
    const [dirsek, e] = ik(om, h, d, LU, LO);
    return [om, dirsek, e];
  };
  for (const [i, yon, U, O, E, S0, S1] of [[5, -1, K.UKS, K.OKS, K.ELS, K.SIL0, K.SIL1], [11, 1, K.UKL, K.OKL, K.ELL, K.SOL0, K.SOL1]]) {
    const [om, d, e] = el(i, yon);
    koy(U, m_kemik(om, d)); koy(O, m_kemik(d, e));
    const el_ = m_kemik(d, e); el_[3] = e[0]; el_[7] = e[1]; el_[11] = e[2];
    koy(E, el_);
    const s = m_carp([1, 0, 0, e[0], 0, 1, 0, e[1], 0, 0, 1, e[2]], m_z(R(yon < 0 ? v[31] : v[0] * 0.5)));
    koy(S0, sal ? m_olcek(0, 0, 0) : s); koy(S1, sal ? s : m_olcek(0, 0, 0));
  }
  const bo = (LB + LA) / 73;
  for (const [i, yon, U, A, F, fi] of [[17, -1, K.UBS, K.ABS, K.AYS, 29], [23, 1, K.UBL, K.ABL, K.AYL, 30]]) {
    const a = R(v[0]) * 0.35, kal = [v[1] + Math.sin(a) * 0, 201 + v[2], yon * rig.kalca * 0.92], [d, f] = ik(kal, [v[i] * bo * et, v[i + 1], v[i + 2]], [v[i + 3] * bo * et + 4, v[i + 4], v[i + 5]], LB, LA);
    koy(U, m_kemik(kal, d)); koy(A, m_kemik(d, f));
    koy(F, m_carp([1, 0, 0, f[0], 0, 1, 0, f[1], 0, 0, 1, f[2]], m_z(R(v[fi]))));
  }
  return KM;
}

// ---------------- kukla: eski 2B resmin yerini alan 3D karakter ----------------
class Kukla {
  constructor(ad, cizici, w, h, poz, ters, kenar) {
    this.ad = ad; this.cizici = cizici; this.w = w; this.h = h; this.poz = poz; this.ters = ters; this.kenar = kenar;
    this.ton = [1, 1, 1]; this.ek = [0, 0, 0]; this.alfa = 1; this.alt = false; this.hacim = 0.9; this.sahip = null; this.donme = 0; this.hayalet = null;
  }
  copy() { return Object.assign(new Kukla(this.ad, this.cizici, this.w, this.h, this.poz, this.ters, this.kenar), { ton: this.ton, ek: this.ek, alfa: this.alfa, alt: this.alt, sahip: this.sahip, donme: this.donme, hayalet: this.hayalet }); }
}
for (const k of ["get_width", "get_height", "get_size", "get_rect", "fill", "set_alpha"]) Kukla.prototype[k] = HD.prototype[k];

const _YONLER = [];
for (let x = -1; x < 2; x++) for (let y = -1; y < 2; y++) for (let z = -1; z < 2; z++) if (x || y || z) _YONLER.push([x, y, z]);

/** üç boyutlu çizimin tamamı */
const U3 = {
  modeller: new Map(), portreler: new Map(), arenalar: new Map(), golgeci: [], onceki: [], S: null, butce: 0, konusan: null, agiz: 0, hazir: false,

  programlar() { return { p_kukla: [VS_UC(true), FS_KUKLA], p_arena: [VS_UC(false), FS_ARENA], p_derin: [VS_DERIN, FS_DERIN], p_gok: [VS_TAM, FS_GOK] }; },

  /** ortak doku: R yükseklik, GB eğim, A çatlak; kenarları birbirine uyar */
  kur() {
    const n = M.ayar.detay ? 1024 : 512, h = new Float32Array(n * n), r = new Rastgele(31), egim = 900 * n / 512;
    for (let o = 0, pay = 0.5, hu = 8; o < (n > 512 ? 7 : 6); o++, pay *= 0.55, hu *= 2) {
      const ham = r.randbytes(hu * hu), c = n / hu;
      for (let y = 0; y < n; y++) {
        const j = Math.floor(y / c), fy = y / c - j, sy = fy * fy * (3 - 2 * fy), a = j * hu, b = (j + 1) % hu * hu;
        for (let x = 0; x < n; x++) { const i = Math.floor(x / c), fx = x / c - i, sx = fx * fx * (3 - 2 * fx), i2 = (i + 1) % hu, u = ham[a + i] + (ham[a + i2] - ham[a + i]) * sx, w = ham[b + i] + (ham[b + i2] - ham[b + i]) * sx; h[y * n + x] += (u + (w - u) * sy) / 255 * pay; }
      }
    }
    let mn = 9, mx = 0;
    for (const v of h) { if (v < mn) mn = v; if (v > mx) mx = v; }
    for (let i = 0; i < h.length; i++) h[i] = sinirla(((h[i] - mn) / (mx - mn) - 0.5) * 1.35 + 0.5, 0, 1);
    const v = new Uint8Array(n * n * 4);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const i = y * n + x, a = h[y * n + (x + 1) % n] - h[y * n + (x + n - 1) % n], b = h[((y + 1) % n) * n + x] - h[((y + n - 1) % n) * n + x], q = 1 - Math.min(1, Math.abs(h[i] - 0.5) * 17);
      v[i * 4] = h[i] * 255; v[i * 4 + 1] = sinirla(127.5 - a * egim, 0, 255); v[i * 4 + 2] = sinirla(127.5 - b * egim, 0, 255); v[i * 4 + 3] = q * 255;
    }
    this.det = new Doku({ veri: v, en: n, boy: n }, true);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    const an = gl.getExtension("EXT_texture_filter_anisotropic");
    if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, M.ayar.detay ? 8 : 2);
    this.golge_boy = 0;
    this.hazir = true;
  },

  /** ayara göre gölge dokusu */
  golge_kur() {
    const n = [0, 1024, 2048, 3072][M.ayar.golge ?? 1] || 0;
    if (n === this.golge_boy) return;
    if (this.gol_fbo) { gl.deleteFramebuffer(this.gol_fbo); gl.deleteTexture(this.gol_doku); this.gol_fbo = null; }
    this.golge_boy = n;
    const m = n || 4;
    this.gol_doku = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.gol_doku); ekran.tex = null;
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT16, m, m / 2, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_SHORT, null);
    for (const [k, q] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]]) gl.texParameteri(gl.TEXTURE_2D, k, q);
    this.gol_fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.gol_fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.gol_doku, 0);
    gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE);
  },

  /** köşeleri ekran kartına yollar */
  yukle(o) {
    const q = o.paket(), vao = gl.createVertexArray(), vb = gl.createBuffer(), ib = gl.createBuffer();
    ekran.bosalt();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, vb);
    gl.bufferData(gl.ARRAY_BUFFER, q.a, gl.STATIC_DRAW);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0);
    gl.vertexAttribPointer(1, 4, gl.BYTE, true, 24, 12);
    gl.vertexAttribPointer(2, 4, gl.UNSIGNED_BYTE, true, 24, 16);
    gl.vertexAttribPointer(3, 1, gl.UNSIGNED_BYTE, false, 24, 20);
    for (let i = 0; i < 4; i++) gl.enableVertexAttribArray(i);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, q.i, gl.STATIC_DRAW);
    gl.bindVertexArray(M.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, M.vbo);
    return { vao, vb, ib, n: q.n, tip: q.i instanceof Uint32Array ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT, kose: o.p.length / 3 };
  },
  sil(m) { gl.deleteVertexArray(m.vao); gl.deleteBuffer(m.vb); gl.deleteBuffer(m.ib); },

  /** isabet için her parçanın uç noktaları */
  _uclar(o) {
    const c = [];
    for (const [a, b] of o.vur) {
      const G = new Map();
      for (let i = a; i < b; i++) { const k = o.b[i]; if (k === K.PEL) continue; if (!G.has(k)) G.set(k, []); G.get(k).push(i); }
      for (const [k, L] of G) {
        const S = new Set();
        for (const y of _YONLER) { let en = -1e9, q = 0; for (const i of L) { const s = o.p[i * 3] * y[0] + o.p[i * 3 + 1] * y[1] + o.p[i * 3 + 2] * y[2]; if (s > en + 0.01) { en = s; q = i; } } S.add(q); }
        const p = [...S].map(i => [o.p[i * 3], o.p[i * 3 + 1], o.p[i * 3 + 2]]);
        const boy = Math.max(...p.map(v => v[0])) - Math.min(...p.map(v => v[0])) + Math.max(...p.map(v => v[1])) - Math.min(...p.map(v => v[1]));
        if (boy > 12) c.push({ k, p });
      }
    }
    return c;
  },

  model(g, zorla = true) {
    let m = this.modeller.get(g.ad);
    if (!m) {
      const t = performance.now();
      if (!zorla && this.butce <= 0 && !window.TEST_BEKLE) return null;
      const o = new Orgu();
      g.cizici(new Tuval3(o), 0);
      o.hit();
      m = this.yukle(o);
      m.rig = o.rig || { omuz: 35, omuzY: 136, kalca: 14, L: [34, 31, 38, 35] };
      m.rig.elde = !g.ad.startsWith("kah");
      m.uc = this._uclar(o);
      this.modeller.set(g.ad, m);
      this.butce -= performance.now() - t;
    }
    return m;
  },

  /** yumuşak geçişli duruş; sahibi yoksa doğrudan */
  _durus(m, g, a) {
    const v = durus(m.rig, g.poz, M.t), sal = [4, 7, 32, 36].includes(g.poz) || g.poz >= 20 && g.poz < 30, s = g.sahip;
    if (g.hayalet) return g.hayalet;
    if (!s) return { v, sal, a, ruz: 0 };
    let q = s.k3;
    const dt = q ? sinirla(mod(M.t - q.t, 3600), 0, 0.1) : 0;
    if (!q || q.ad !== g.ad) q = s.k3 = { ad: g.ad, v, sal, a, t: M.t, ruz: 0, x: null };
    else if (dt > 0) {
      const hz = 1 - Math.exp(-dt * (g.poz >= 10 && g.poz < 30 ? 34 : g.poz === 35 ? 40 : 21));
      if (sal && !q.sal) q.v[31] = -80;
      q.v = q.v.map((e, i) => e + (v[i] - e) * hz);
      q.a += (a - q.a) * (1 - Math.exp(-dt * 16)); q.sal = sal; q.t = M.t;
    }
    q.agirlik = dt;
    return q;
  },

  /** yerel (300'lük) uzaydan düzleme */
  _dunya(g, x, y, sx, sy, aci, a) {
    const kx = g.w / 300, ky = g.h / 300, c = Math.cos(a), s = Math.sin(a), r = radyan(aci), ca = Math.cos(r), sa = Math.sin(r), kz = (kx * Math.abs(sx) + ky) / 2;
    // döndür (y ekseni) -> ölçekle -> düzlemde döndür -> taşı
    const A = [c * kx * sx, 0, -s * kx * sx, 0, 0, ky * sy, 0, -150 * ky * sy, s * kz, 0, c * kz, 0];
    return m_carp([ca, -sa, 0, x, sa, ca, 0, y, 0, 0, 1, 0], A);
  },

  _aci(g) { const b = M.sahnede && !g.ters && !g.sahip ? 48 : 33; return radyan(g.ters ? 180 - b : b) + (g.donme || 0); },

  /** sahnedeki karakter; portre değil gerçek 3D */
  kukla_ciz(g, x, y, sx = 1, sy = 1, aci = 0) {
    if (!M.sahnede) return this.portre_ciz(g, x, y, sx, sy, aci);
    const m = this.model(g), D = this._durus(m, g, this._aci(g)), s = g.sahip;
    if (s && D.agirlik > 0) {
      const v = D.x === null ? 0 : (x - D.x) / D.agirlik; D.x = x;
      const ile = v * (Math.cos(D.a) > 0 ? 1 : -1);
      D.ruz += (sinirla(ile * 0.11, -20, 52) - D.ruz) * (1 - Math.exp(-D.agirlik * 8));
    } else if (s && D.x === null) D.x = x;
    const S = this.S, e = ekran.gor, q = e[0] / S.gor[0];
    const W3 = m_dizi([q, 0, 0, (e[2] - S.gor[2]) / S.gor[0], 0, q, 0, (e[3] - S.gor[3]) / S.gor[1], 0, 0, q, 0], this._dunya(g, x, y, sx, sy, aci, D.a + (s ? g.donme : 0)));
    const agiz = this.konusan === g.ad ? this.agiz : 0;
    const KM = iskelet(m.rig, D.v, D.sal, W3, agiz, D.ruz);
    this._cizdir(M.p_kukla, m, KM, g, -Math.cos(D.a) * sinirla(D.ruz, -20, 60) * q * 0.7, 0.011);
    if (g.alfa >= 1 && S.arena) this.golgeci.push([m, KM]);
  },

  _cizdir(p, m, KM, g, ruz = 0, dok = 0.012) {
    ekran.bosalt();
    M.kullan(p);
    gl.uniform4fv(p.yer("kem"), KM);
    gl.uniform3fv(p.yer("ton"), g.ton);
    if (p === M.p_kukla) {
      gl.uniform3fv(p.yer("ek"), g.ek); gl.uniform3fv(p.yer("kenar"), g.kenar || [0, 0, 0]);
      gl.uniform1f(p.yer("alfa"), g.alfa); gl.uniform1f(p.yer("dok"), dok);
    }
    gl.uniform1f(p.yer("ruz"), ruz);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.det.no); ekran.tex = null;
    gl.enable(gl.DEPTH_TEST);
    const say = g.alfa < 1;
    if (say) gl.depthMask(false); else gl.disable(gl.BLEND);
    gl.bindVertexArray(m.vao);
    gl.drawElements(gl.TRIANGLES, m.n, m.tip, 0);
    gl.bindVertexArray(M.vao);
    if (say) gl.depthMask(true); else gl.enable(gl.BLEND);
    gl.disable(gl.DEPTH_TEST);
  },

  /** eşya: mermi, kasa, moloz, kapı */
  esya(ad) {
    let m = this.modeller.get("e:" + ad);
    if (!m) { const o = new Orgu(); ESYALAR[ad](o); o.b.fill(0); m = this.yukle(o); this.modeller.set("e:" + ad, m); }
    return m;
  },
  esya_ciz(ad, x, y, k, aci = 0, { ton = [1, 1, 1], z = 0, ky = k, kz = k, donme = 0, egim = 0, ek = [0, 0, 0], golge = false, kenar = [0, 0, 0] } = {}) {
    if (!M.sahnede) return;
    const m = this.esya(ad), S = this.S, e = ekran.gor, q = e[0] / S.gor[0];
    const G = m_dizi([q, 0, 0, (e[2] - S.gor[2]) / S.gor[0], 0, q, 0, (e[3] - S.gor[3]) / S.gor[1], 0, 0, q, 0], m_otele(x, y, z), m_z(aci), m_y(donme), [1, 0, 0, 0, 0, Math.cos(egim), -Math.sin(egim), 0, 0, Math.sin(egim), Math.cos(egim), 0], m_olcek(k, ky, kz));
    const KM = new Float32Array(KEMIK_SAYI * 12); KM.set(G);
    this._cizdir(M.p_kukla, m, KM, { ton, ek, alfa: 1, kenar }, 0, ad.startsWith("kasa") ? 0.9 : ad === "moloz" ? 0.5 : 0.02);
    if (golge && S.arena) this.golgeci.push([m, KM]);
  },

  // ---------------- menülerdeki karakter resimleri ----------------
  portre(g) {
    const ist = Math.max(g.w, g.h) * ekran.net_k * Math.abs(ekran.gor[0]) * 1.1, res = DOKU_BOY.find(v => v >= ist) ?? DOKU_BOY.at(-1), poz = Math.round(g.poz * 4) / 4;
    const ak = this.konusan === g.ad ? Math.round(this.agiz * 3) : 0, k = `${g.ad}|${poz}|${g.ters}|${res}|${ak}`;
    let d = this.portreler.get(k);
    if (d) { this.portreler.delete(k); this.portreler.set(k, d); return d; }
    const m = this.model(g, false);
    if (!m) return null;
    ekran.bosalt();
    const fbo = gl.getParameter(gl.DRAW_FRAMEBUFFER_BINDING), vp = gl.getParameter(gl.VIEWPORT), kesik = gl.isEnabled(gl.SCISSOR_TEST);
    if (kesik) gl.disable(gl.SCISSOR_TEST);
    d = new Doku(null, false, res, res);
    const f = M._fbo(d), ms = gl.createFramebuffer(), R = [gl.createRenderbuffer(), gl.createRenderbuffer()];
    gl.bindFramebuffer(gl.FRAMEBUFFER, ms);
    const orn = Math.min(4, gl.getParameter(gl.MAX_SAMPLES));
    [[gl.RGBA8, gl.COLOR_ATTACHMENT0], [gl.DEPTH_COMPONENT24, gl.DEPTH_ATTACHMENT]].forEach(([b, y], i) => { gl.bindRenderbuffer(gl.RENDERBUFFER, R[i]); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, orn, b, res, res); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, y, gl.RENDERBUFFER, R[i]); });
    gl.viewport(0, 0, res, res);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const SS = this.S, sah = M.sahnede;
    this.kamera_kur({ gor: [1000 / 300, 2, 0, 0], goz: [500, 260], ortam: [1.12, 1.1, 1.16], gunr: [0.9, 0.85, 1], isiklar: [], arena: null });
    const D = durus(m.rig, poz, 0.6), a = radyan(g.ters ? 180 - 48 : 48);
    // 300'lük kare hedefe tam oturur; z ölçeği kare boyuna göre
    const W3 = m_dizi(m_otele(150, 150, 0), m_olcek(1, 1, 1), this._dunya({ w: 300, h: 300 }, 0, 0, 1, 1, 0, a));
    this._cizdir(M.p_kukla, m, iskelet(m.rig, D, [4, 7, 32, 36].includes(poz) || poz >= 20 && poz < 30, W3, ak / 3), { ton: [1, 1, 1], ek: [0, 0, 0], alfa: 1, kenar: g.kenar }, 0, 0.011);
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, ms); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, f);
    gl.blitFramebuffer(0, 0, res, res, 0, 0, res, res, gl.COLOR_BUFFER_BIT, gl.NEAREST);
    gl.bindTexture(gl.TEXTURE_2D, d.no); ekran.tex = null;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.deleteFramebuffer(f); gl.deleteFramebuffer(ms); R.forEach(r => gl.deleteRenderbuffer(r));
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.viewport(...vp);
    if (kesik) gl.enable(gl.SCISSOR_TEST);
    if (SS && sah) this.kamera_kur(SS);
    if (this.portreler.size > 150) { const [e, q] = this.portreler.entries().next().value; this.portreler.delete(e); q.sil(); }
    this.portreler.set(k, d);
    return d;
  },
  portre_ciz(g, x, y, sx, sy, aci) {
    const d = this.portre(g);
    if (!d) return;
    if (d.no !== ekran.tex) { ekran.bosalt(); ekran.tex = d.no; }
    const r = radyan(aci), ca = Math.cos(r), sa = Math.sin(r), w = g.w * sx / 2, h = g.h * sy / 2, X = (a, b) => x + a * ca - b * sa, Y = (a, b) => y + a * sa + b * ca, t = g.ton, e = g.ek;
    ekran.dort(X(-w, -h), Y(-w, -h), X(w, -h), Y(w, -h), X(w, h), Y(w, h), X(-w, h), Y(-w, h), 0, 1, 1, 1, 1, 0, 0, 0, (t[0] + e[0]) * 255, (t[1] + e[1]) * 255, (t[2] + e[2]) * 255, g.alfa, 1, 0, 0, 0);
  },

  // ---------------- isabet: görünen parçaların dış çizgileri ----------------
  /** b: boss; gövde parçalarının düzlemdeki dışbükey çokgenleri */
  parcalar(b, g) {
    const m = this.model(g), D = b.k3 && b.k3.ad === g.ad ? b.k3 : { v: durus(m.rig, g.poz, 0), sal: g.poz === 4, a: this._aci(g) };
    if (b.parca3 && b.parca3.t === M.t && b.parca3.x === b.x && b.parca3.y === b.y) return b.parca3.L;
    const KM = iskelet(m.rig, D.v, D.sal, this._dunya(g, b.x, b.y, 1, 1, 0, D.a)), L = [];
    for (const { k, p } of m.uc) {
      const j = k * 12;
      if (KM[j] === 0 && KM[j + 5] === 0 && KM[j + 4] === 0) continue;
      const n = p.map(([x, y, z]) => [KM[j] * x + KM[j + 1] * y + KM[j + 2] * z + KM[j + 3], KM[j + 4] * x + KM[j + 5] * y + KM[j + 6] * z + KM[j + 7]]);
      const h = kabuk(n);
      if (h.length > 2) L.push(h);
    }
    b.parca3 = { t: M.t, x: b.x, y: b.y, L };
    return L;
  },
  degdi(b, g, x, y, r) { return this.parcalar(b, g).some(h => cokgen_uzak(h, x, y) < r); },

  /** gövde kutusu: silah, pelerin, kanat sayılmaz */
  olcu(g, boy) {
    const m = this.model(g), KM = iskelet(m.rig, durus(m.rig, 0, 0), false, this._dunya(g, 0, 0, 1, 1, 0, this._aci(g)));
    const kut = (kem) => { const u = m.uc.find(q => q.k === kem), j = kem * 12; let a = 1e9, b = -1e9, c = 1e9; for (const [x, y, z] of u.p) { const X = KM[j] * x + KM[j + 1] * y + KM[j + 2] * z + KM[j + 3], Y = KM[j + 4] * x + KM[j + 5] * y + KM[j + 6] * z + KM[j + 7]; a = Math.min(a, X); b = Math.max(b, X); c = Math.min(c, Y); } return [(b - a) / 2, c]; };
    const hw = sinirla(kut(K.GOVDE)[0], boy * 0.13, boy * 0.25), ust = (dolu(m.rig.dev) ? 38 : 48) / 300 * boy - boy / 2, alt = boy * AYAK;
    return [hw, (alt - ust) / 2, (alt + ust) / 2];
  },

  // ---------------- sahne ----------------
  /** kamera ve ışıkları iki programa da yazar */
  kamera_kur(S) {
    this.S = S;
    for (const p of S.arena ? [M.p_kukla, M.p_arena] : [M.p_kukla]) {
      M.kullan(p);
      gl.uniform4fv(p.yer("gor"), S.gor);
      gl.uniform2fv(p.yer("goz"), S.goz);
      gl.uniform1f(p.yer("t"), M.t);
      gl.uniform3fv(p.yer("K"), ISIK_YON);
      gl.uniform3fv(p.yer("ortam"), S.ortam); gl.uniform3fv(p.yer("gunr"), S.gunr);
      gl.uniform1i(p.yer("det"), 0);
      if (p === M.p_kukla) {                                // karakterlere düşen gölge
        gl.uniform1i(p.yer("gol"), 1); gl.uniform1f(p.yer("kal"), Math.min(1, M.ayar.detay)); gl.uniform4fv(p.yer("golp"), this.golp || [0, 0, 1, 1]);
        gl.uniform1f(p.yer("golge"), S.arena && S.golgeli && this.golge_boy && M.ayar.detay ? 1 : 0);
      }
    }
    this.isik(S.isiklar, S.gor);
  },
  /** nokta ışıklar; e: listenin görünümü */
  isik(isiklar, e = null) {
    const S = this.S, g = e || S.gor, q = g[0] / S.gor[0], ox = (g[2] - S.gor[2]) / S.gor[0], oy = (g[3] - S.gor[3]) / S.gor[1];
    const guc = q => q[2] * Math.max(q[3][0], q[3][1], q[3][2]), L = isiklar.slice().sort((a, b) => guc(b) - guc(a)).slice(0, M.ayar.detay ? 12 : 6);
    const A = new Float32Array(48), B = new Float32Array(36);
    L.forEach(([x, y, r, c], i) => { A.set([x * q + ox, y * q + oy, r * q * 1.15, 0], i * 4); B.set([c[0] / 255, c[1] / 255, c[2] / 255], i * 3); });
    for (const p of S.arena ? [M.p_kukla, M.p_arena] : [M.p_kukla]) { M.kullan(p); gl.uniform4fv(p.yer("L"), A); gl.uniform3fv(p.yer("LR"), B); gl.uniform1f(p.yer("ln"), L.length); }
  },

  golge_ciz(kam) {
    this.golge_kur();
    this.golp = [kam - 220, -230, 1 / 1440, 1 / 460];
    if (!this.golge_boy) return;
    const p = M.p_derin;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.gol_fbo);
    gl.viewport(0, 0, this.golge_boy, this.golge_boy / 2);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    M.kullan(p);
    gl.uniform4fv(p.yer("golp"), this.golp); gl.uniform3fv(p.yer("K"), ISIK_YON);
    gl.enable(gl.DEPTH_TEST);
    for (const [m, KM] of this.onceki) { gl.uniform4fv(p.yer("kem"), KM); gl.bindVertexArray(m.vao); gl.drawElements(gl.TRIANGLES, m.n, m.tip, 0); }
    gl.bindVertexArray(M.vao);
    gl.disable(gl.DEPTH_TEST);
  },

  /** savaş alanının tamamı: açık olan çerçeveye çizilir (derinlik temizlenmiş olmalı) */
  arena_ciz(e, tur, kam, gor, plat, flas, sag = 1000) {
    const A = this.arena(e, tur), p = M.p_arena, S = this.S, [, , ufuk, , , gun] = arena_renk(e, tur, S.ozel);
    M.kullan(p);
    gl.uniform3fv(p.yer("sis"), ufuk.map(v => v * S.sahne)); gl.uniform4fv(p.yer("catlak"), A.catlak); gl.uniform3fv(p.yer("suk"), A.suk);
    gl.uniform1f(p.yer("karo"), A.karo); gl.uniform1f(p.yer("acik"), tur < 5 ? 1 : 0); gl.uniform1f(p.yer("sisk"), A.sisk); gl.uniform1f(p.yer("kal"), M.ayar.detay); gl.uniform1f(p.yer("flas"), flas);
    gl.uniform1f(p.yer("golge"), this.golge_boy && S.golgeli ? 1 : 0); gl.uniform4fv(p.yer("golp"), this.golp || [0, 0, 1, 1]);
    gl.uniform3fv(p.yer("gunr"), gun);
    gl.uniform1i(p.yer("gol"), 1);
    if (!this.gol_doku) this.golge_kur();
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.gol_doku);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.det.no); ekran.tex = null;
    gl.uniform3f(p.yer("ton"), 1, 1, 1); gl.uniform1f(p.yer("ruz"), 0);
    gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
    const ciz = (m, x = 0, y = 0, ay = 1) => { gl.uniform4fv(p.yer("kem"), [ay, 0, 0, x, 0, 1, 0, y, 0, 0, 1, 0]); gl.bindVertexArray(m.vao); gl.drawElements(gl.TRIANGLES, m.n, m.tip, 0); };
    const kose = (x, w) => { const s = x * gor[0] + gor[2]; return S.goz[0] + (s - S.goz[0]) / w; };
    for (const q of A.parca) {                              // görünmeyen parçalar atlanır
      const w0 = 1 - q.z1 / KAM_D, w1 = 1 - q.z0 / KAM_D;
      if (Math.min(kose(q.x0, w0), kose(q.x0, w1)) > 1010 || Math.max(kose(q.x1, w0), kose(q.x1, w1)) < -10) continue;
      ciz(q.m);
    }
    for (const r of plat) { const m = this.platform(e, tur, r.w ?? r[2]); ciz(m, r.x ?? r[0], r.y ?? r[1]); if (S.golgeli) this.golgeci.push([m, new Float32Array(KEMIK_SAYI * 12).map((_, i) => [1, 0, 0, r.x ?? r[0], 0, 1, 0, r.y ?? r[1], 0, 0, 1, 0][i % 12])]); }
    if (S.duvar) { const m = this.duvar(e, tur); ciz(m, 0); ciz(m, sag, 0, -1); }
    gl.bindVertexArray(M.vao);                              // gölge dokusu 1. birimde kalır: karakterler de okur, sahne_bitir bırakır
    gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND);
  },

  arena(e, tur) {
    const k = (tur >= 5 ? tur : 0) + "," + e;
    let A = this.arenalar.get(k);
    if (!A) {
      if (this.arenalar.size > 5) { const [q, B] = this.arenalar.entries().next().value; B.parca.forEach(p => this.sil(p.m)); this.arenalar.delete(q); }
      this.arenalar.set(k, A = tur >= 10 ? arena2_kur(tur - 10) : arena_kur(e, tur));
    }
    return A;
  },
  platform(e, tur, en) {
    const k = `p:${e},${tur >= 5 ? tur : 0},${en}`;
    let m = this.modeller.get(k);
    if (!m) { const o = new Orgu(); platform_orgu(o, e, tur, en); o.b.fill(0); this.modeller.set(k, m = this.yukle(o)); }
    return m;
  },
  duvar(e, tur) {
    const k = `d:${e},${tur >= 5 ? tur : 0}`;
    let m = this.modeller.get(k);
    if (!m) { const o = new Orgu(); duvar_orgu(o, e, tur); o.b.fill(0); this.modeller.set(k, m = this.yukle(o)); }
    return m;
  },
};

/** dışbükey kabuk */
function kabuk(n) {
  n = n.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const yon = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), yar = L => { const c = []; for (const p of L) { while (c.length > 1 && yon(c.at(-2), c.at(-1), p) <= 0) c.pop(); c.push(p); } c.pop(); return c; };
  return [...yar(n), ...yar(n.reverse())];
}
function cokgen_uzak(h, x, y) {
  let ic = true, en = 1e9;
  for (let i = 0, o = h.length - 1; i < h.length; o = i++) {
    const a = h[o], ux = h[i][0] - a[0], uy = h[i][1] - a[1];
    if (ux * (y - a[1]) - uy * (x - a[0]) < 0) ic = false;
    const t = Math.max(0, Math.min(1, ((x - a[0]) * ux + (y - a[1]) * uy) / (ux * ux + uy * uy || 1)));
    en = Math.min(en, Math.hypot(a[0] + ux * t - x, a[1] + uy * t - y));
  }
  return ic ? 0 : en;
}

// =====================================================================
//                         ARENA MODELLERİ
// =====================================================================
/** gök üst, orta, ufuk, dağ, zemin, güneş */
function arena_renk(e, tur, ozel = [1, 0.85, 0.5]) {
  let [ust, orta, ufuk, dag, yer, gun] = TEMA[e];
  if (tur === 5) {
    [ust, orta, ufuk] = [[ust, 0.15], [orta, 0.4], [ufuk, 1]].map(([r, k]) => r.map((a, i) => a * 0.62 + ozel[i] * 0.2 * k));
  } else if (tur === 6) {
    [ust, orta, ufuk, dag, gun] = [[0.008, 0.004, 0.04], [0.05, 0.025, 0.15], [0.3, 0.14, 0.46], [0.16, 0.1, 0.32], [0.8, 0.6, 1]];
  } else if (tur === 7) {
    [ust, orta, ufuk, dag, yer, gun] = [[0.02, 0.014, 0.075], [0.11, 0.06, 0.24], [0.52, 0.2, 0.4], [0.2, 0.13, 0.34], [0.13, 0.09, 0.2], [0.95, 0.88, 1]];
  }
  return [ust, orta, ufuk, dag, yer, gun];
}
const _r255 = (c, k = 1) => c.map(v => v * 255 * k);
const SU = 116;                                             // su ve lav malzemesi

function yer_rengi(e, tur) { return tur === 5 ? [150, 142, 158] : tur === 6 ? [92, 74, 160] : [[112, 82, 78], [106, 128, 134], [172, 126, 82], [96, 138, 72], [150, 172, 192], [96, 94, 128]][e]; }
function tas_rengi(e, tur) { return tur === 5 ? [172, 164, 180] : tur === 6 ? [112, 92, 190] : [[92, 66, 64], [92, 112, 122], [178, 124, 82], [128, 132, 122], [122, 148, 176], [86, 80, 118]][e]; }

function arena_kur(e, tur) {
  const r = new Rastgele(100 + e * 7 + tur), T = tur >= 5 ? tur : 0, yer = yer_rengi(e, T), tas = tas_rengi(e, T), ada = e === 1 && !T, parca = [];
  const X0 = -1200, X1 = 3600, EN = 800, ham = r.randbytes(64 * 64);
  const gur = (x, z) => { const u = x / 210 + 64, v = z / 210 + 64, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, q = (p, s) => ham[(s & 63) * 64 + (p & 63)] / 255, f = a * a * (3 - 2 * a), g = b * b * (3 - 2 * b); return (q(i, j) * (1 - f) + q(i + 1, j) * f) * (1 - g) + (q(i, j + 1) * (1 - f) + q(i + 1, j + 1) * f) * g; };
  const yuk = (x, z) => {                                   // zemin yüksekliği: dövüş şeridi düz
    if (T === 5) return 505;
    const g = sinirla((-z - 120) / 420, 0, 1), o = sinirla((z - 130) / 200, 0, 1), n = gur(x, z) + gur(x * 2.7 + 90, z * 2.7) * 0.35;
    return 505 - g * g * (3 - 2 * g) * Math.max(0, n - 0.42) * (ada ? 30 : 110) + o * 22 * n + (ada ? sinirla((-z - 190) / 60, 0, 1) * 34 : 0);
  };
  const Z = ada ? [400, 250, 150, 90, 50, 20, -20, -60, -100, -150, -200, -260] : [400, 250, 150, 90, 50, 20, -20, -60, -110, -170, -250, -350, -480, -660, -900, -1220, -1680];
  const bitir = (o, x0, x1, z0, z1) => { if (o.i.length) { o.b.fill(0); parca.push({ m: U3.yukle(o), x0, x1, z0, z1 }); } };
  for (let bx = X0; bx < X1; bx += EN) {
    const o = new Orgu(), nx = 18, st = nx + 1;
    for (const z of Z) for (let i = 0; i <= nx; i++) {
      const x = bx + i * EN / nx, y = yuk(x, z), k = 0.82 + gur(x * 1.9, z * 1.9) * 0.36;
      o.renk(yer.map((v, j) => v * k * (e === 3 && !T ? [1.05 - (gur(x, z) - 0.5) * 0.5, 1, 0.92][j] : 1)), 0);
      o.nokta(x, y, z, (yuk(x + 8, z) - yuk(x - 8, z)) / 16, -1, (yuk(x, z + 8) - yuk(x, z - 8)) / 16);
    }
    for (let j = 0; j < Z.length - 1; j++) for (let i = 0; i < nx; i++) { const q = j * st + i; o.i.push(q, q + 1, q + st, q + 1, q + st + 1, q + st); }
    if (ada || e === 0 && !T) {                             // deniz / lav gölü
      const s = o.p.length / 3, zz = ada ? [-170, -260, -400, -640, -1000, -1700, -3200] : [-300, -480, -760, -1220, -1700], sy = ada ? 519 : 498;
      o.renk(ada ? [40, 110, 140] : [255, 120, 30], SU);
      for (const z of zz) for (let i = 0; i <= 8; i++) o.nokta(bx + i * EN / 8, sy, z, 0, -1, 0);
      for (let j = 0; j < zz.length - 1; j++) for (let i = 0; i < 8; i++) { const q = s + j * 9 + i; o.i.push(q, q + 1, q + 9, q + 1, q + 10, q + 9); }
    }
    bitir(o, bx, bx + EN, ada ? -3200 : -1680, 400);
  }
  // ---- süsler ----
  const kaya = (o, x, z, b, c = tas, t = r.randint(1, 9999)) => { o.renk(c.map(v => v * r.uniform(0.85, 1.12)), 0); o.kaya(x, yuk(x, z) - b * 0.32, z, b * r.uniform(0.8, 1.35), b * r.uniform(0.6, 1), b * r.uniform(0.7, 1.1), t, b > 40 ? 9 : 7, 0.3); };
  const cam = (o, x, z, h, kar) => {
    const y = yuk(x, z); o.renk([92, 64, 46], 0); o.koni(x, y + 6, z, y - h * 0.3, h * 0.05, h * 0.03, 6);
    for (let i = 0; i < 5; i++) { const a = y - h * (0.14 + i * 0.17), w = h * (0.25 - i * 0.043); o.flex = (_, q) => sinirla((y - q) / h, 0, 1) * 0.3; o.renk(kar ? karistir([64, 104, 104], [196, 212, 228], 0.3 + i * 0.11) : [42 + i * 7, 96 + i * 11, 58 + i * 3], 0); const W_ = w * r.uniform(0.92, 1.08); o.koni(x, a, z, a - h * 0.27, W_ * (M.ayar.detay ? 0.9 : 1), 0.5, 8, r.uniform(-2, 2)); if (M.ayar.detay) o.igne(x, a, z, a - h * 0.27, W_, z > -420 ? 17 : 11, i + Math.round(Math.abs(x))); o.flex = null; }
  };
  const agac = (o, x, z, h, c = [86, 144, 62]) => {
    const y = yuk(x, z), ex = r.uniform(-0.1, 0.1) * h; o.renk([104, 78, 56], 0);
    o.koni(x, y + 6, z, y - h * 0.58, h * 0.06, h * 0.035, 7, ex); o.kapsul([x + ex * 0.6, y - h * 0.4, z], [x + h * 0.17, y - h * 0.62, z + 8], h * 0.025, h * 0.015, 5); o.kapsul([x + ex * 0.6, y - h * 0.38, z], [x - h * 0.17, y - h * 0.58, z - 6], h * 0.025, h * 0.015, 5);
    o.flex = (_, q) => sinirla((y - q) / h, 0, 1) * 0.26;
    for (const [dx, dy, dz, s] of [[0, 0.8, 0, 0.27], [0.19, 0.67, 0.07, 0.2], [-0.2, 0.65, -0.05, 0.21], [0.06, 0.62, 0.16, 0.19], [-0.07, 0.94, 0.03, 0.16]]) { o.renk(c.map(v => v * (0.7 + dy * 0.42) * r.uniform(0.92, 1.08)), 0); const t = r.randint(1, 9999); if (M.ayar.detay) o.yaprak(x + ex + dx * h, y - dy * h, z + dz * h, s * h, s * h * 0.8, s * h, z > -420 ? 110 : 60, h * (z > -420 ? 0.05 : 0.066), t); else o.kaya(x + ex + dx * h, y - dy * h, z + dz * h, s * h, s * h * 0.8, s * h, t, 7, 0.22); }
    o.flex = null;
  };
  const dikit = (o, x, z, h, c = tas) => { o.renk(c.map(v => v * r.uniform(0.8, 1.05)), 0); const w = h * r.uniform(0.14, 0.22); o.yuzey(7, 5, (u, v) => { const a = u * TAU, q = Math.round(v * 5), g = [1.25, 0.95, 0.8, 0.55, 0.32, 0.02][q] * w * (1 + 0.28 * Math.sin(a * 3 + q * 2.1 + x)); return [x + Math.cos(a) * g + v * h * 0.08 * Math.sin(x), yuk(x, z) + 8 - v * h, z + Math.sin(a) * g]; }); };
  const kristal = (o, x, z, h, c, m = 150) => { for (let i = 0; i < 4; i++) { const a = i * 1.7 + x, w = h * 0.09 * (1 - i * 0.13), s = h * (1 - i * 0.2), e_ = i ? 0.38 : 0.06; o.renk(c.map(v => v * (1 - i * 0.08)), m); const bx = x + Math.cos(a) * w * 1.6 * (i ? 1 : 0), bz = z + Math.sin(a) * w * 1.6 * (i ? 1 : 0), y = yuk(x, z) + 6; o.yuzey(6, 3, (u, v) => { const q = Math.round(v * 3), g = [0.8, 1, 0.85, 0.02][q] * w, f = [0, 0.3, 0.78, 1][q], b = u * TAU; return [bx + Math.cos(a) * e_ * s * f + Math.cos(b) * g, y - s * f, bz + Math.sin(a) * e_ * s * f + Math.sin(b) * g]; }); } };
  const sutun = (o, x, z, h, g, kirik = false) => {
    const y = yuk(x, z), H_ = kirik ? h * r.uniform(0.35, 0.7) : h; o.renk(tas.map(v => v * 0.92), 0);
    o.kutu3(x - g * 1.6, y - 14, z - g * 1.6, x + g * 1.6, y + 4, z + g * 1.6); o.renk(tas, 0); o.kutu3(x - g * 1.35, y - 26, z - g * 1.35, x + g * 1.35, y - 14, z + g * 1.35);
    o.yuzey(24, 4, (u, v) => { const a = u * TAU, k = g * (1.02 - v * 0.14) * (1 - 0.055 * (Math.cos(a * 12) > 0 ? 1 : 0)); return [x + Math.cos(a) * k, y - 26 - v * (H_ - 26) + (kirik && v === 1 ? Math.sin(a * 3) * 12 : 0), z + Math.sin(a) * k]; });
    if (!kirik) { o.renk(tas.map(v => v * 1.05), 0); o.koni(x, y - H_ + 4, z, y - H_ - 14, g * 0.95, g * 1.45, 16); o.kutu3(x - g * 1.6, y - H_ - 28, z - g * 1.6, x + g * 1.6, y - H_ - 14, z + g * 1.6); }
    else { o.renk(tas.map(v => v * 0.85), 0); o.kaya(x, y - H_ + 2, z, g * 0.8, 9, g * 0.8, r.randint(1, 999), 8, 0.3); }
  };
  const mesale = (o, x, z, c) => { const y = yuk(x, z); o.renk([80, 72, 84], 60); o.koni(x, y + 2, z, y - 62, 7, 4, 8); o.koni(x, y - 58, z, y - 74, 5, 17, 10); o.renk(c, 240); o.flex = (_, q) => sinirla((y - 74 - q) / 30, 0, 1); o.elipsoid(x, y - 82, z, 11, 14, 11, 9); o.koni(x, y - 84, z, y - 116, 9, 0.5, 8); o.flex = null; };
  const ot = (o, x, z, h, c) => { const y = yuk(x, z); for (let i = 0; i < 5; i++) { const a = r.uniform(0, TAU), w = h * 0.09, dx = Math.cos(a) * h * 0.35, px = x + r.uniform(-7, 7), pz = z + r.uniform(-6, 6); o.renk(c.map(v => v * r.uniform(0.7, 1.15)), 0); const n0 = o.nokta(px - w, y + 2, pz, 0, -0.8, 0.6), n1 = o.nokta(px + w, y + 2, pz, 0, -0.8, 0.6); o.flex = () => 0.55; const n2 = o.nokta(px + dx, y - h * r.uniform(0.7, 1.1), pz + Math.sin(a) * h * 0.2, 0, -0.9, 0.5); o.flex = null; o.i.push(n0, n1, n2); } };
  const kaktus = (o, x, z, h) => { const y = yuk(x, z), g = h * 0.09; o.renk([86, 132, 72], 0); o.kapsul([x, y, z], [x, y - h, z], g, g * 0.9, 9); for (const [s, a] of [[1, 0.45], [-1, 0.62]]) { o.kapsul([x, y - h * a, z], [x + s * h * 0.22, y - h * a, z], g * 0.65, g * 0.65, 7); o.kapsul([x + s * h * 0.22, y - h * a, z], [x + s * h * 0.22, y - h * (a + 0.27), z], g * 0.65, g * 0.55, 7); } };
  const mesa = (o, x, z, h) => { const w = h * r.uniform(0.7, 1.1), y = yuk(x, z); o.yuzey(14, 7, (u, v) => { const q = Math.round(v * 7), a = u * TAU, g = [1.35, 1.12, 1.16, 0.95, 0.98, 0.86, 0.84, 0.01][q] * w * (1 + 0.14 * Math.sin(a * 3 + x) + 0.07 * Math.sin(a * 7 + q)); return [x + Math.cos(a) * g, y + 10 - Math.min(1, v * 1.16) * h, z + Math.sin(a) * g * 0.7]; }, true, (u, v) => karistir([198, 128, 78], [150, 82, 56], 0.5 + 0.5 * Math.sin(v * 19))); };

  const cok = M.ayar.detay > 0 ? 1 : 0.65;
  for (let bx = X0; bx < X1; bx += EN) for (const [za, zb, yogun] of [[-190, -420, 1], [-420, -1500, 1.5]]) {
    const o = new Orgu(), n = Math.round(7 * yogun * cok), yer_ = () => [bx + r.uniform(0, EN), r.uniform(zb, za)], cift = (k, f) => { for (let i = 0; i < Math.round(n * k); i++) f(...yer_()); };
    if (T === 5) {
      const uz = yogun > 1;
      for (let x = bx; x < bx + EN; x += uz ? 270 : 400) { sutun(o, x + 60, uz ? -640 : -270, uz ? 380 : 330, uz ? 26 : 24, r.random() < 0.3); if (!uz) mesale(o, x + 260, -210, [255, 170, 70]); }
      if (!uz) { o.renk(tas.map(v => v * 0.9), 0); o.kutu3(bx, 484, -780, bx + EN, 506, -360); o.renk(tas.map(v => v * 0.98), 0); o.kutu3(bx, 463, -780, bx + EN, 485, -410); }
      cift(0.7, (x, z) => kaya(o, x, z, r.uniform(8, 20)));
    } else if (T === 6) {
      cift(0.9, (x, z) => { const b = r.uniform(22, 70); o.renk(tas.map(v => v * r.uniform(0.7, 1.1)), 0); o.kaya(x, r.uniform(60, 400), z, b, b * 0.7, b, r.randint(1, 9999), 9, 0.32); });
      cift(0.8, (x, z) => kristal(o, x, z, r.uniform(50, 150), r.choice([[150, 110, 255], [90, 200, 255], [255, 120, 230]])));
      cift(0.6, (x, z) => dikit(o, x, z, r.uniform(90, 210)));
    } else if (e === 0) {
      cift(1.5, (x, z) => dikit(o, x, z, r.uniform(80, 230))); cift(1.1, (x, z) => kaya(o, x, z, r.uniform(16, 46)));
      cift(0.35, (x, z) => kristal(o, x, z, r.uniform(30, 70), [255, 120, 40], 200));
    } else if (e === 1) {
      if (yogun === 1) { cift(1, (x, z) => { z = r.uniform(-250, -190); kaya(o, x, z, r.uniform(14, 34)); }); cift(0.4, (x) => kristal(o, x, r.uniform(-240, -180), r.uniform(26, 60), [90, 230, 230], 140)); } else cift(0.9, (x, z) => { const b = r.uniform(26, 90); o.renk(tas.map(v => v * r.uniform(0.7, 1)), 0); o.kaya(x, 515, z, b * 0.9, b * r.uniform(0.8, 1.7), b * 0.8, r.randint(1, 9999), 9, 0.3); });
    } else if (e === 2) {
      cift(0.7, (x, z) => kaktus(o, x, z, r.uniform(60, 130))); cift(1.1, (x, z) => kaya(o, x, z, r.uniform(12, 40))); if (yogun > 1) cift(0.45, (x, z) => mesa(o, x, Math.min(z, -620), r.uniform(150, 300)));
      cift(1.2, (x, z) => ot(o, x, z, r.uniform(14, 26), [170, 150, 80]));
    } else if (e === 3) {
      cift(1.0, (x, z) => agac(o, x, z, r.uniform(130, 230), r.choice([[86, 144, 62], [106, 156, 58], [70, 130, 74]]))); cift(0.8, (x, z) => cam(o, x, z, r.uniform(140, 250), false)); cift(0.7, (x, z) => kaya(o, x, z, r.uniform(12, 34)));
      cift(yogun > 1 ? 2.5 : 5, (x, z) => ot(o, x, z, r.uniform(14, 28), [104, 168, 74]));
    } else if (e === 4) {
      cift(1.7, (x, z) => cam(o, x, z, r.uniform(120, 240), true)); cift(0.8, (x, z) => kristal(o, x, z, r.uniform(40, 120), [170, 225, 255], 60)); cift(0.7, (x, z) => kaya(o, x, z, r.uniform(14, 40), [176, 196, 214]));
    } else {
      cift(1.6, (x, z) => dikit(o, x, z, r.uniform(90, 260), [72, 66, 104])); cift(0.6, (x, z) => kristal(o, x, z, r.uniform(40, 110), [150, 140, 255], 170)); cift(0.9, (x, z) => kaya(o, x, z, r.uniform(14, 40)));
    }
    bitir(o, bx - 100, bx + EN + 100, zb - 80, za + 60);
  }
  // dövüş şeridinin hemen arkası ve önü: küçük ayrıntılar
  for (let bx = X0; bx < X1; bx += EN) {
    const o = new Orgu(), ek = Math.round(16 * cok);
    for (let i = 0; i < ek; i++) { const on = i % 3 === 0, x = bx + r.uniform(0, EN), z = on ? r.uniform(110, 250) : r.uniform(-175, -95); if (T !== 5 || i % 4 === 0) kaya(o, x, z, on ? r.uniform(4, 9) : r.uniform(4, 13)); }
    if (!T && (e === 3 || e === 2)) for (let i = 0; i < 70 * cok; i++) ot(o, bx + r.uniform(0, EN), i % 3 ? r.uniform(-190, -46) : r.uniform(70, 260), r.uniform(7, 15), e === 3 ? [110, 176, 78] : [182, 158, 86]);
    bitir(o, bx, bx + EN, -190, 260);
  }
  return { parca, karo: T === 5 ? 1 : 0, sisk: [0.0011, 0.0009, 0.0009, 0.0009, 0.0010, 0.0013][e], suk: e === 0 ? [1, 0.4, 0.1] : [0.05, 0.24, 0.32],
    catlak: T === 6 ? [0.75, 0.42, 2.2, 0.9] : e === 0 && !T ? [2.1, 0.58, 0.09, 1] : e === 4 && !T ? [0.62, 0.86, 1, 0.35] : e === 5 && !T ? [0.5, 0.42, 1.5, 0.35] : [0, 0, 0, 0] };
}

/** havada duran kaya / mermer basamak: üstü düz, altı pürüzlü */
function platform_orgu(o, e, tur, en) {
  const r = new Rastgele(en + e), T = tur >= 10 ? 5 : tur >= 5 ? tur : 0, tas = tas_rengi(e, T), yer = yer_rengi(e, T);
  if (T === 5) {
    o.renk(tas, 0); o.kutu3(0, 0, -54, en, 14, 34); o.renk(tas.map(v => v * 0.85), 0); o.kutu3(8, 14, -46, en - 8, 24, 27);
    o.renk([225, 180, 90], METAL); o.kutu3(-1, 5, 33, en + 1, 9, 36);
    o.renk(tas.map(v => v * 0.75), 0); for (const x of [0.25, 0.75]) o.kutu3(en * x - 20, 23, -30, en * x + 20, 28, 14);
    return;
  }
  const f = Array.from({ length: 80 }, () => r.uniform(0.78, 1.15));
  o.renk(tas, 0);
  o.yuzey(20, 5, (u, v) => {                                // gövde: aşağı doğru daralan kaya
    const a = u * TAU, q = Math.round(v * 5), g = [1, 1.0, 0.95, 0.8, 0.55, 0.02][q], c = Math.cos(a), s = Math.sin(a), k = q ? f[(Math.round(u * 20) % 20) + (q - 1) * 16] : 1;
    return [en / 2 + Math.sign(c) * Math.abs(c) ** 0.45 * en / 2 * g * (q > 1 ? k : 1), [1, 6, 12, 18, 23, 26][q] * (q > 1 && q < 5 ? Math.min(k, 1.05) : 1), -10 + Math.sign(s) * Math.abs(s) ** 0.6 * 44 * g * (q > 1 ? k : 1)];
  }, true, (u, v) => v < 0.25 ? tas : tas.map(q => q * (1 - v * 0.45)));
  const ust = o.p.length / 3, n = 14;                       // düz üst yüz
  o.renk(e === 3 || e === 4 ? yer.map(v => Math.min(255, v * 1.06)) : tas.map(v => v * 1.12), 0);
  o.nokta(en / 2, 0, -10, 0, -1, 0);
  for (let i = 0; i <= n * 2; i++) { const a = i / n / 2 * TAU, c = Math.cos(a), s = Math.sin(a); o.nokta(en / 2 + Math.sign(c) * Math.abs(c) ** 0.45 * en / 2, 0, -10 + Math.sign(s) * Math.abs(s) ** 0.6 * 44, 0, -1, 0); if (i) o.i.push(ust, ust + i, ust + i + 1); }
  if (e === 3 || e === 4) for (let i = 0; i < en / 7; i++) {  // sarkan çim / kar
    const x = r.uniform(4, en - 4), w = r.uniform(4, 9); o.renk(yer.map(v => Math.min(255, v * r.uniform(0.9, 1.12))), 0); o.elipsoid(x, 2, 29, w, e === 4 ? r.uniform(4, 9) : r.uniform(2, 4), 6, 7);
  }
  if (e === 3 && M.ayar.detay) for (let i = 0; i < en * 1.1; i++) {  // çim telleri
    const x = r.uniform(3, en - 3), on = i % 3 > 0, z = on ? r.uniform(24, 34) : r.uniform(-30, 20), h = r.uniform(5, 11), y = on && i % 2 ? h * 0.9 : -h, k = r.uniform(-4, 4);
    o.renk([104, 172, 74].map(v => v * r.uniform(0.7, 1.15)), 0);
    const a = o.nokta(x - 1.6, 1, z, 0, -0.8, 0.6), b = o.nokta(x + 1.6, 1, z, 0, -0.8, 0.6), c = o.nokta(x + k, y, z + (on ? 4 : 0), 0, -0.6, 0.8); o.i.push(a, b, c);
  }
  if (e === 0 || e === 5 || T === 6) for (let i = 0; i < 3; i++) { const x = en * (0.25 + i * 0.25); o.renk(e === 0 && !T ? [255, 120, 40] : [150, 130, 255], 190); o.kapsul([x, 12, 32], [x + r.uniform(-12, 12), 22, 29], 1.7, 0.8, 5); }
}

/** iki yandaki taş duvar (sol taraf için; sağ taraf aynalanır) */
function duvar_orgu(o, e, tur) {
  const r = new Rastgele(8 + e), T = tur >= 10 ? 5 : tur >= 5 ? tur : 0, tas = tas_rengi(e, T);
  for (let i = 0; i < 11; i++) for (let j = 0; j < 2; j++) {
    const y = 512 - i * 46, x1 = 11 + r.uniform(-3, 5), z0 = j ? -62 : -8, k = r.uniform(0.62, 0.92);
    o.renk(tas.map(v => v * k), 0);
    o.kutu3(-70 - r.uniform(0, 14), y - 44, z0 + 1, x1, y, z0 + 53);
    o.renk(tas.map(v => v * k * 1.12), 0); o.kutu3(-66, y - 46, z0 + 3, x1 - 3, y - 43.5, z0 + 51);
  }
}
