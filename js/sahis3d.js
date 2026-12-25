"use strict";
// =====================================================================
//   1. ŞAHIS ÇİZİM MOTORU: perspektif kamera, piksel ışığı, gölge,
//   zemin yansıması, gökyüzü, derinlikli efektler, eller
//   Dünya: x, z yatay; y aşağı (zemin 0, yukarısı eksi); 100 birim = 1 m
// =====================================================================
const VS_3 = _KESIT + `
layout(location=0) in vec3 p; layout(location=1) in vec4 n; layout(location=2) in vec4 c; layout(location=3) in float b;
uniform vec4 V[4]; uniform vec4 kem[${KEMIK_SAYI * 3}]; uniform float t, ruz, ay, kemikli;
invariant gl_Position; out vec3 N; out vec3 P; out vec4 rk; out vec3 yp;
void main(){
 int i=kemikli>.5?int(b+.5)*3:0; vec4 q=vec4(p,1.);
 P=vec3(dot(kem[i],q),dot(kem[i+1],q),dot(kem[i+2],q)); N=vec3(dot(kem[i].xyz,n.xyz),dot(kem[i+1].xyz,n.xyz),dot(kem[i+2].xyz,n.xyz))+vec3(0,0,1e-6);
 float f=n.w*n.w; P.x+=f*(ruz+13.*sin(t*2.3+P.y*.02+P.z*.012+P.x*.008)); P.z+=f*9.*sin(t*1.9+P.x*.016);
 rk=c; yp=p; vec4 h=vec4(P.x,P.y*ay,P.z,1.); gl_Position=vec4(dot(V[0],h),dot(V[1],h),dot(V[2],h),dot(V[3],h)); }`;

const FS_3 = _KESIT + `
in vec3 N; in vec3 P; in vec4 rk; in vec3 yp; out vec4 o;
uniform sampler2D det; uniform sampler2DShadow gol;
uniform vec3 kam, K, ortam, gun, sis, ton, ek, kenar, suk; uniform vec4 S[3]; uniform vec4 L[10]; uniform vec3 LR[10];
uniform float t, sisk, alfa, golge, tur, zem, parlak, erit, acik; uniform int ln, kal;
float G(vec3 n){ if(golge<.5) return 1.; vec4 q=vec4(P+n*7.,1.); vec3 u=vec3(dot(S[0],q),dot(S[1],q),dot(S[2],q)); if(u.x<=.01||u.y<=.01||u.x>=.99||u.y>=.99||u.z>=1.) return 1.; u.z-=.0022;
 float a=texture(gol,u); if(kal>0){ float e=.0011; a=(a*2.+texture(gol,u+vec3(e,e*.4,0))+texture(gol,u+vec3(-e,-e*.4,0))+texture(gol,u+vec3(e*.4,-e,0))+texture(gol,u+vec3(-e*.4,e,0)))/6.; if(kal>2){ e=.0019; a=a*.55+.1125*(texture(gol,u+vec3(e,-e,0))+texture(gol,u+vec3(-e,e,0))+texture(gol,u+vec3(e,e,0))+texture(gol,u+vec3(-e,-e,0))); } }
 vec2 k=smoothstep(.5,.4,abs(u.xy-.5)); return mix(1.,a,k.x*k.y); }
float R1(vec2 v){ return fract(sin(dot(v,vec2(12.9898,78.233)))*43758.5453); }
void main(){
 vec3 n=normalize(N), vd=kam-P; float uz=length(vd); vd/=uz; if(tur<.5&&dot(n,vd)<0.) n=-n;
 float met=rk.a<.495?min(1.,rk.a/.41):0., isi=rk.a>.5?min(1.,(rk.a-.5)*2.2):0.; bool su=tur>.5&&rk.a>.4&&rk.a<.495&&abs(rk.a-.455)<.012;
 if(erit>0.){ float e=texture(det,yp.xy*.006+yp.zz*.003).r; if(e<erit) discard; isi=max(isi,smoothstep(erit+.09,erit,e)); }
 vec3 a=rk.rgb*ton, r;
 if(su){
  vec2 q=P.xz*vec2(.0011,.0014); vec4 d1=texture(det,q+vec2(t*.011,t*.017)), d2=texture(det,q*1.7-vec2(t*.013,-t*.009)); float h=d1.r+d2.r-1.; vec2 e=d1.gb+d2.gb-1.;
  if(suk.r>.9){ float s=smoothstep(-.12,.22,h+e.x*.4); r=mix(vec3(2.3,.66,.09),vec3(.15,.045,.035),s)+vec3(.6,.13,.02)*(1.-s); }
  else { vec3 m=normalize(vec3(e.x*.5,-1.,e.y*.5)); float fr=.06+.94*pow(1.-max(dot(m,vd),0.),4.); r=mix(suk,sis*1.15,fr)*(.85+.4*h)+gun*pow(max(dot(reflect(-vd,m),K),0.),60.)*2.2+vec3(.5,.6,.65)*smoothstep(.3,.5,h)*.35; }
 } else {
  vec3 an=abs(n); vec2 u=an.y>.62?P.xz:an.x>an.z?P.zy:P.xy; float pr=parlak; bool yer=tur>1.5;
  if(tur<.5) u=yp.xy+yp.zz*.6;
  vec4 d=texture(det,u*(tur<.5?.0085:.0021)), d2=texture(det,u*.00063+.31); float h=d.r*.65+d2.r*.35;
  if(kal>0&&tur>.5){ vec4 d3=texture(det,u*.0093+.17); h=h*.7+d3.r*.3; d.gb=mix(d.gb,d3.gb,.5); }
  vec2 b=(d.gb-.5)*(tur<.5?.18:.95)*(1.-isi)*(1.-met*.6)*(yer?1.-parlak*2.:1.); n=normalize(n+(an.y>.62?vec3(b.x,0,b.y):an.x>an.z?vec3(0,b.y,b.x):vec3(b,0)));
  if(tur<.5) a*=mix(1.,.9+.2*d.r,1.-isi); else a*=(yer&&zem>0.?.78+.44*h:.52+.96*h);
  if(yer&&zem>.5){
   vec2 q,f,w; float c=1.;
   if(zem<1.5){ q=P.xz/130.; f=abs(fract(q)-.5); w=fwidth(q)+.006; c=smoothstep(.5,.5-w.x,f.x)*smoothstep(.5,.5-w.y,f.y); vec2 g=floor(q); float s=mod(g.x+g.y,2.); a*=mix(vec3(.62,.54,.5),vec3(1.08),s)*(.92+.16*R1(g)); a=mix(a,a*1.35,smoothstep(.75,.95,d2.a)*.4); pr*=c; a*=mix(.55,1.,c); }
   else if(zem<2.5){ q=vec2(P.x/34.,P.z/300.); q.y+=.37*floor(q.x); f=abs(fract(q)-.5); w=fwidth(q)+vec2(.03,.004); c=smoothstep(.5,.5-w.x,f.x)*smoothstep(.5,.5-w.y,f.y); float k=R1(floor(q)); a*=(.72+.5*k)*mix(.35,1.,c); a*=.86+.28*texture(det,vec2(P.x*.02+k,P.z*.0013)).r; pr*=c; }
   else if(zem<3.5){ q=P.xz/190.; f=abs(fract(q)-.5); w=fwidth(q)+.01; c=smoothstep(.5,.5-w.x,f.x)*smoothstep(.5,.5-w.y,f.y); a*=(.85+.25*R1(floor(q)))*mix(.3,1.,c); vec2 z=fract(P.xz/19.)-.5; a*=1.+.16*smoothstep(.22,.1,abs(z.x+z.y))*smoothstep(.36,.3,abs(z.x-z.y)); met=.55; pr*=c; }
   else { q=P.xz/vec2(56.,40.); q.x+=.5*mod(floor(q.y),2.); f=abs(fract(q)-.5); w=fwidth(q)+.05; c=smoothstep(.5,.5-w.x,f.x)*smoothstep(.5,.5-w.y,f.y); a*=(.74+.42*R1(floor(q)))*mix(.42,1.,c); vec2 e=(fract(q)-.5)*c; n=normalize(n+vec3(e.x*.35,0,e.y*.35)); pr*=c; }
  }
  if(tur>.5&&an.y<.62) a*=mix(.6,1.,smoothstep(4.,-80.,P.y));
   float g=G(n); if(kal>0&&acik>.5) g*=mix(1.,.6,smoothstep(.46,.72,texture(det,(P.xz+vec2(P.y,0)*.5)*.00016+t*vec2(.0036,.0014)).r)); float nk=dot(n,K), dif=max(0.,(nk+(tur<.5?.18:.06))/(tur<.5?1.18:1.06)); vec3 hem=mix(vec3(.40,.37,.40),vec3(.74,.76,.84),.5-.5*n.y);
  r=a*(ortam*hem*(tur>.5?mix(.8,1.,g):1.)+gun*dif*g*.95);
  float nv=max(dot(n,vd),0.), us=mix(tur<.5?20.:26.,60.,max(met,pr*2.)); vec3 yn=reflect(-vd,n), sp=mix(vec3(.07+pr*.5),a*1.3,met);
  r+=sp*pow(max(dot(n,normalize(K+vd)),0.),us)*gun*g*(1.+met);
  for(int i=0;i<ln;i++){ vec3 q=L[i].xyz-P; float m=length(q), w=max(0.,1.-m/L[i].w); if(w>0.){ q/=m; w*=w; r+=LR[i]*w*(a*(.16+1.5*max(dot(n,q),0.))+sp*pow(max(dot(n,normalize(q+vd)),0.),us)*1.6); } }
  if(met>0.){ float ay=-yn.y; r=mix(r,a*(ortam*(.25+1.1*smoothstep(-.3,.7,ay)+.3*smoothstep(-.2,-.9,ay)))+r*.55,met*.62); }
  float kn=pow(1.-nv,tur<.5?2.8:4.); r+=(tur<.5?kenar*.55+gun*.18*max(0.,.4-n.y):ortam*(.05+pr*.4)*a)*kn; r+=ek;
  r=mix(r,rk.rgb*ton*(1.75+.2*sin(t*2.+P.x*.02)),isi);
 }
 float fs=1.-exp(-pow(uz*sisk,1.35)); r=mix(r,sis,clamp(fs,0.,1.)*(1.-isi*.55));
 float al=alfa; if(tur>1.5&&parlak>0.) al=1.-parlak*(.35+.65*pow(1.-max(dot(vec3(0,-1,0),vd),0.),2.))*(1.-clamp(fs*1.5,0.,1.));
 o=vec4(r*al,al); }`;

const VS_D3 = _KESIT + `
layout(location=0) in vec3 p; layout(location=3) in float b; uniform vec4 kem[${KEMIK_SAYI * 3}]; uniform vec4 S[3]; uniform float kemikli;
void main(){ int i=kemikli>.5?int(b+.5)*3:0; vec4 q=vec4(p,1.); vec4 P=vec4(dot(kem[i],q),dot(kem[i+1],q),dot(kem[i+2],q),1.); gl_Position=vec4(dot(S[0],P)*2.-1.,dot(S[1],P)*2.-1.,dot(S[2],P)*2.-1.,1.); }`;

const FS_GOK3 = _KESIT + `
in vec2 uv; out vec4 o; uniform sampler2D det; uniform vec3 R,U,F,K,ust,orta,ufuk,gun; uniform vec2 tn; uniform float t,gece,bosluk; uniform int kal;
float H1(vec3 p){ return fract(sin(dot(p,vec3(12.98,78.23,37.71)))*43758.54); }
void main(){
 vec2 q=(uv*2.-1.)*tn; vec3 d=normalize(F+R*q.x+U*q.y); float y=-d.y; vec3 r=mix(ufuk,orta,smoothstep(-.02,.34,y)); r=mix(r,ust,smoothstep(.25,.95,y));
 float s=max(dot(d,K),0.); if(gece<.5) r+=gun*(pow(s,900.)*7.+pow(s,24.)*.28+pow(s,5.)*.12); else { r+=vec3(.8,.85,1.)*smoothstep(.9987,.9992,s)*1.4+vec3(.2,.24,.4)*pow(s,40.); vec3 g=floor(d*170.); float h=H1(g); r+=step(.9965,h)*vec3(.9,.95,1.)*(.5+.5*sin(t*2.+h*900.))*smoothstep(0.,.2,y); }
 if(y>.01){ vec2 b=d.xz/(y+.16); float a=texture(det,b*.09+t*.0016).r*.6+texture(det,b*.23-t*.0022).r*.4; if(kal>0) a=a*.8+texture(det,b*.61+t*.003).r*.2; float c=smoothstep(.5,.74,a)*smoothstep(.02,.22,y); r=mix(r,mix(ufuk*1.05,vec3(1.)*dot(orta+ufuk,vec3(.36)),.4)+gun*pow(s,6.)*.4,c*(gece>.5?.45:.7)); }
 else { float a=texture(det,normalize(d.xz+1e-5)*.4).r; r=mix(r,ufuk*.75,.4*a); }
 if(bosluk>.5){ vec2 b=d.xy*.62+d.z*vec2(.41,.27); float a=texture(det,b+t*.004).r, c=texture(det,b*2.3-t*.003).r; r=vec3(.03,.012,.075)+vec3(.55,.2,1.)*pow(a,3.)*.9+vec3(1.,.55,.3)*pow(c*a,4.)*2.4+vec3(.1,.4,1.)*pow(c,5.)*.6; vec3 g=floor(d*150.); float h=H1(g); r+=step(.993,h)*vec3(1.,.95,.9)*(.6+.4*sin(t*3.+h*700.)); }
 else { float dg=texture(det,normalize(d.xz+1e-5)*.42).r*.17+texture(det,normalize(d.xz+1e-5)*1.3+.3).r*.05-.06; r=mix(mix(orta,ufuk,.55)*.62,r,smoothstep(dg-.004,dg+.004,y)); }
 o=vec4(r,1.); }`;

// efektler: 0 parıltı, 1 halka, 2 duman, 3 iz, 4 kıvılcım, 5 ışın, 6 tehlike işareti, 7 rün, 8 kalkan, 9 kesik
const VS_FX = _KESIT + `
layout(location=0) in vec3 p; layout(location=1) in vec4 u; layout(location=2) in vec4 c; uniform vec4 V[4]; out vec4 q; out vec4 rk; out float uz;
void main(){ vec4 h=vec4(p,1.); gl_Position=vec4(dot(V[0],h),dot(V[1],h),dot(V[2],h),dot(V[3],h)); uz=gl_Position.w; q=u; rk=c; }`;
const FS_FX = _KESIT + `
in vec4 q; in vec4 rk; in float uz; out vec4 o; uniform sampler2D det; uniform float t, yakin;
void main(){
 vec2 v=q.xy*2.-1.; float r=length(v), a=0., op=0.; int k=int(q.z+.5); vec3 c=rk.rgb;
 if(k==0){ a=max(0.,1.-r); a=a*a*(1.+2.*a*a); }
 else if(k==1){ float w=.05+.12*(1.-q.w); a=smoothstep(w,0.,abs(r-.86))+max(0.,1.-abs(r-.8)*3.)*.25*step(r,.86); }
 else if(k==2){ float n=texture(det,q.xy*.33+q.w).r; a=smoothstep(1.,.15,r+(.5-n)*1.1)*smoothstep(.1,.6,n+.25); op=1.; }
 else if(k==3){ a=pow(max(0.,1.-abs(v.y)),1.6)*clamp(q.x,0.,1.)*(1.-pow(clamp(q.x,0.,1.),14.)); c+=vec3(.8)*pow(max(0.,1.-abs(v.y)*2.4),2.)*q.x; }
 else if(k==4){ a=max(0.,1.-abs(v.x)*7.-abs(v.y)*.9)+max(0.,1.-abs(v.y)*7.-abs(v.x)*.9)+max(0.,.5-r); }
 else if(k==5){ float n=texture(det,vec2(q.x*q.w*.35-t*1.7,q.y*.4+t*.2)).r; float w=abs(v.y)+(n-.5)*.5; a=pow(max(0.,1.-w),2.2); c=c*(.6+.9*n)+vec3(1.6)*pow(max(0.,1.-abs(v.y)*2.1),2.); a+=max(0.,1.-abs(v.y)*3.); }
 else if(k==6){ a=step(r,1.)*(.16+.22*step(r,q.w))+smoothstep(.05,0.,abs(r-.965))*1.2+smoothstep(.03,0.,abs(r-q.w))*.8; a*=.8+.2*sin(t*18.); }
 else if(k==7){ float g=atan(v.y,v.x); a=smoothstep(.035,0.,abs(r-.93))+smoothstep(.025,0.,abs(r-.74))+smoothstep(.02,0.,abs(r-.42)); a+=step(.76,r)*step(r,.91)*step(.55,texture(det,vec2(floor((g+t*.35)*9.)*.137,floor(r*60.)*.21)).r)*.8; float m=abs(cos((g-t*.5)*3.))*r; a+=smoothstep(.03,0.,abs(m-.37))*step(r,.74)*.9; a*=step(r,1.); a*=smoothstep(q.w*6.2832-3.1416+.05,q.w*6.2832-3.1416,g); }
 else if(k==8){ vec2 h=q.xy*11., s=vec2(1.,1.732), g=mod(h,s)-s*.5, e=mod(h+s*.5,s)-s*.5; g=abs(dot(g,g)<dot(e,e)?g:e); float w=max(g.x,dot(g,vec2(.5,.866))); a=(.05+smoothstep(.43,.5,w)*.75)*smoothstep(1.,.8,r)*r*r*r+smoothstep(.06,0.,abs(r-.95))*.6; }
 else { a=pow(max(0.,1.-abs(v.y)),3.)*smoothstep(0.,.25,q.x)*smoothstep(1.,.75,q.x); c+=vec3(1.4)*pow(max(0.,1.-abs(v.y)*3.),2.); }
 a*=rk.a*smoothstep(4.,yakin,uz); if(!(a>=.003)) discard; o=vec4(c*a,op*min(1.,a)); }`;

const _prog3 = U3.programlar.bind(U3);
U3.programlar = () => ({ ..._prog3(), p_uc3: [VS_3, FS_3], p_der3: [VS_D3, FS_DERIN], p_on3: [VS_3, FS_DERIN], p_gok3: [VS_TAM, FS_GOK3], p_fx: [VS_FX, FS_FX] });

const m4 = (x, y, z, k = 1, c = 1, s = 0) => [c * k, 0, s * k, x, 0, k, 0, y, -s * k, 0, c * k, z];
const v_top = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], v_fark = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], v_boy = a => Math.hypot(a[0], a[1], a[2]);
const v_bir = a => { const u = v_boy(a) || 1; return [a[0] / u, a[1] / u, a[2] / u]; }, v_ic = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], v_kar = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const ara = (a, b, t) => a + (b - a) * t, yumusa = t => { t = sinirla(t, 0, 1); return t * t * (3 - 2 * t); };
const r1 = c => c.map(v => v / 255);

const S3 = {
  hazir: false, fx: new Float32Array(11 * 4 * 3000), fn: 0, isiklar: [], golgeci: [], golge_boy: 0, KM1: new Float32Array(KEMIK_SAYI * 12), arenalar: new Map(), eller: {},

  kur() {
    if (this.hazir) return;
    this.hazir = true;
    ekran.bosalt();
    this.vao = gl.createVertexArray(); this.vb = gl.createBuffer();
    gl.bindVertexArray(this.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.vb);
    gl.bufferData(gl.ARRAY_BUFFER, this.fx.byteLength, gl.DYNAMIC_DRAW);
    [[3, 0], [4, 12], [4, 28]].forEach(([n, k], a) => { gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, n, gl.FLOAT, false, 44, k); });
    const d = new Uint16Array(3000 * 6);
    for (let k = 0; k < 3000; k++) d.set([k * 4, k * 4 + 1, k * 4 + 2, k * 4, k * 4 + 2, k * 4 + 3], k * 6);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, d, gl.STATIC_DRAW);
    this.geri_();
  },
  geri_() { gl.bindVertexArray(M.vao); gl.bindBuffer(gl.ARRAY_BUFFER, M.vbo); },

  arena(no, sahne = false) {
    const an = no + (sahne ? 100 : 0); let A = this.arenalar.get(an);
    if (!A) {
      if (this.arenalar.size > 3) { const [k, B] = this.arenalar.entries().next().value; B.parca.forEach(p => U3.sil(p.m)); this.arenalar.delete(k); }
      A = arena3_kur(no, sahne); this.arenalar.set(an, A);
    }
    return A;
  },

  // ---------------- kamera ----------------
  kamera(x, y, z, yon, egim, yat = 0, fov = 0.64) {
    const s = Math.sin(yon), c = Math.cos(yon), sp = Math.sin(egim), cp = Math.cos(egim), F = [s * cp, -sp, c * cp];
    let R = [-c, 0, s], U = [-s * sp, -cp, -c * sp];
    if (yat) { const a = Math.cos(yat), b = Math.sin(yat); [R, U] = [R.map((v, i) => v * a + U[i] * b), U.map((v, i) => v * a - R[i] * b)]; }
    const e = [x, y, z], fx = 1 / (fov * W / H), fy = 1 / fov, yk = 7, uk = 14000, sat = (a, k, d = 0) => [a[0] * k, a[1] * k, a[2] * k, -v_ic(a, e) * k + d];
    this.kam = e; this.R = R; this.U = U; this.F = F; this.fov = fov;
    this.V = new Float32Array([...sat(R, fx), ...sat(U, fy), ...sat(F, (uk + yk) / (uk - yk), -2 * uk * yk / (uk - yk)), ...sat(F, 1)]);
  },
  /** dünya noktası -> [ekran x, y, derinlik] */
  ekrana(x, y, z) {
    const V = this.V, w = V[12] * x + V[13] * y + V[14] * z + V[15];
    if (w < 8) return null;
    return [500 + 500 * (V[0] * x + V[1] * y + V[2] * z + V[3]) / w, 300 - 300 * (V[4] * x + V[5] * y + V[6] * z + V[7]) / w, w];
  },
  gorunur(x, y, z, r) {
    const d = [x - this.kam[0], y - this.kam[1], z - this.kam[2]], w = v_ic(d, this.F);
    if (w < -r) return false;
    const kx = this.fov * W / H, a = Math.abs(v_ic(d, this.R)), b = Math.abs(v_ic(d, this.U));
    return a < w * kx + r * Math.hypot(1, kx) && b < w * this.fov + r * Math.hypot(1, this.fov);
  },

  // ---------------- gölge ----------------
  golge_kur() {
    const n = [0, 1024, 2048, 3072][M.ayar.golge ?? 1] || 0;
    if (n === this.golge_boy && this.gol) return;
    if (this.gf) { gl.deleteFramebuffer(this.gf); gl.deleteTexture(this.gol); }
    this.golge_boy = n; const m = n || 4;
    this.gol = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.gol); ekran.tex = null;
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, m, m, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
    for (const [k, q] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]]) gl.texParameteri(gl.TEXTURE_2D, k, q);
    this.gf = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, this.gf);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.gol, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE);
  },
  golge_ciz(A) {
    this.golge_kur();
    const K = this.K, X = v_bir(v_kar([0, 0, 1], K)), Y = v_kar(K, X), b = 1250, m = [this.kam[0] + this.F[0] * 600, 0, this.kam[2] + this.F[2] * 600];
    const adim = 2 * b / (this.golge_boy || 1), c = [X, Y].map(q => Math.round(v_ic(q, m) / adim) * adim);   // gölge kenarı titremesin
    this.S = new Float32Array([...X.map(v => v / (2 * b)), 0.5 - c[0] / (2 * b), ...Y.map(v => v / (2 * b)), 0.5 - c[1] / (2 * b), ...K.map(v => -v / 5200), 0.5 + v_ic(K, m) / 5200]);
    if (!this.golge_boy) return;
    const p = M.p_der3;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.gf); gl.viewport(0, 0, this.golge_boy, this.golge_boy); gl.clear(gl.DEPTH_BUFFER_BIT);
    M.kullan(p); gl.uniform4fv(p.yer("S"), this.S); gl.enable(gl.DEPTH_TEST); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(2, 4);
    gl.uniform1f(p.yer("kemikli"), 0); this.KM1.set([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0]); gl.uniform4fv(p.yer("kem"), this.KM1);
    for (const q of A.parca) if (q.tur === "sabit" && !(A.S.ic && (q.kap || q.y * 2 < -A.h + 40)) && Math.hypot(q.x - m[0], q.z - m[2]) < b * 1.5 + q.r) this._ver(q.m);
    gl.uniform1f(p.yer("kemikli"), 1);
    for (const [m2, KM] of this.golgeci) { gl.uniform4fv(p.yer("kem"), KM); this._ver(m2); }
    gl.disable(gl.POLYGON_OFFSET_FILL); gl.bindVertexArray(M.vao); gl.disable(gl.DEPTH_TEST);
  },
  _ver(m) { gl.bindVertexArray(m.vao); gl.drawElements(gl.TRIANGLES, m.n, m.tip, 0); },

  // ---------------- sahne ----------------
  /** kamera kurulduktan sonra: gölge, gök, arena. aktorler: [{m, KM, ...}] */
  basla(A, aktorler = [], { sahne = 1, karart = 0, renk = null } = {}) {
    this.kur(); ekran.bosalt();
    M.sahnede = M.cizildi = true;
    const S = this.Sp = A.S, T = TEMA[S.e];
    this.K = v_bir(S.ic ? [0.28, -0.9, 0.3] : S.no === 0 ? [0.5, -0.6, 0.6] : [0.45, -0.72, 0.52]);
    this.golgeci = aktorler.filter(a => !(a.alfa < 1) && !a.golgesiz).map(a => [a.m, a.KM]);
    this.golge_ciz(A);
    gl.bindFramebuffer(gl.FRAMEBUFFER, M.f_ms); gl.viewport(0, 0, M.sw, M.sh);
    gl.clearColor(...S.sis.map(v => v * sahne), 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, U3.det.no); ekran.tex = null;
    gl.disable(gl.BLEND);
    const p = M.p_uc3; M.kullan(p);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.gol); gl.activeTexture(gl.TEXTURE0);
    gl.uniform1i(p.yer("det"), 0); gl.uniform1i(p.yer("gol"), 1);
    gl.uniform4fv(p.yer("V"), this.V); gl.uniform4fv(p.yer("S"), this.S); gl.uniform3fv(p.yer("kam"), this.kam); gl.uniform3fv(p.yer("K"), this.K);
    const k = sahne * (1 - karart); gl.uniform3fv(p.yer("ortam"), S.ortam.map((v, i) => v * k * (renk ? renk[i] : 1))); gl.uniform3fv(p.yer("gun"), S.gun.map((v, i) => v * k * (renk ? renk[i] : 1))); gl.uniform3fv(p.yer("sis"), S.sis.map(v => v * k));
    gl.uniform3fv(p.yer("suk"), S.lav ? [1, 0.4, 0.1] : [0.03, 0.17, 0.24]);
    gl.uniform1f(p.yer("t"), M.t); gl.uniform1f(p.yer("sisk"), S.sisk); gl.uniform1f(p.yer("golge"), this.golge_boy ? 1 : 0); gl.uniform1i(p.yer("kal"), M.ayar.detay); gl.uniform1f(p.yer("zem"), S.zem); gl.uniform1f(p.yer("acik"), S.ic || S.gece || S.bosluk ? 0 : 1);
    gl.uniform3f(p.yer("ek"), 0, 0, 0); gl.uniform3f(p.yer("kenar"), 0, 0, 0); gl.uniform1f(p.yer("erit"), 0);
    // en güçlü ışıklar: savaşınkiler önce, sonra yakındaki lambalar
    const en = [4, 7, 10, 10][M.ayar.golge ?? 1], uz = q => Math.hypot(q.x - this.kam[0] - this.F[0] * 260, q.z - this.kam[2] - this.F[2] * 260);
    const L = this.isiklar.slice(0, en - 1).concat(A.lamba.filter(q => this.gorunur(q.x, q.y, q.z, q.r)).sort((a, b) => uz(a) - a.r * 0.4 - uz(b) + b.r * 0.4)).slice(0, en), a = new Float32Array(40), b = new Float32Array(30);
    L.forEach((q, i) => { const f = q.sabit ? 1 : 0.93 + 0.07 * Math.sin(M.t * 9 + q.x); a.set([q.x, q.y, q.z, q.r], i * 4); b.set(q.c.map(v => v * f * (1 - karart)), i * 3); });
    this.isik_ = { L, a, b, k: "", a2: new Float32Array(40), b2: new Float32Array(30) }; this.isik_sec(); this.ln = L.length; this.isiklar = [];
    gl.enable(gl.DEPTH_TEST);
    const parlak = M.yansima && M.ayar.yansima && M.ayar.detay > 1 ? S.parlak || 0 : 0;
    A.parca.sort((a, b) => Math.hypot(a.x - this.kam[0], a.z - this.kam[2]) - a.r - Math.hypot(b.x - this.kam[0], b.z - this.kam[2]) + b.r);  // önden arkaya: gizli noktalar boyanmaz
    gl.uniform1f(p.yer("ay"), 1); gl.uniform1f(p.yer("parlak"), 0);
    aktorler.forEach(q => { if (!(q.alfa < 1)) this.aktor_ver(q); });
    if (this.on_gecis && M.ayar.golge) this.derinlik(A);
    this._sabit(A, "sabit", 1); if (!parlak) this._sabit(A, "zemin", 2); this._sabit(A, "su", 1);
    if (parlak) {                                           // zeminin altına aynalanmış dünya: yalnız zeminin göründüğü noktalar boyanır, sade ışıkla
      this.isik_sec(); gl.uniform1i(p.yer("ln"), Math.min(3, this.ln)); gl.uniform1f(p.yer("ay"), -1); gl.uniform1i(p.yer("kal"), 0); gl.uniform1f(p.yer("golge"), 0);
      this._sabit(A, "sabit", 1, true); aktorler.forEach(q => this.aktor_ver(q)); gl.uniform1f(p.yer("ay"), 1); gl.uniform1i(p.yer("kal"), M.ayar.detay); gl.uniform1i(p.yer("ln"), this.ln); gl.uniform1f(p.yer("golge"), this.golge_boy ? 1 : 0);
    }
    if (!(S.ic && S.tavan)) {
      const p = M.p_gok3, g = S.gece ? 0.4 : 1; M.kullan(p);
      gl.uniform3fv(p.yer("R"), this.R); gl.uniform3fv(p.yer("U"), this.U); gl.uniform3fv(p.yer("F"), this.F); gl.uniform3fv(p.yer("K"), this.K); gl.uniform2f(p.yer("tn"), this.fov * W / H, this.fov);
      gl.uniform3fv(p.yer("ust"), T[0].map(v => v * g * sahne)); gl.uniform3fv(p.yer("orta"), T[1].map(v => v * g * sahne)); gl.uniform3fv(p.yer("ufuk"), S.sis.map(v => v * sahne)); gl.uniform3fv(p.yer("gun"), S.gun);
      gl.uniform1f(p.yer("t"), M.t); gl.uniform1f(p.yer("gece"), S.gece || S.e === 5 ? 1 : 0); gl.uniform1f(p.yer("bosluk"), S.bosluk ? 1 : 0); gl.uniform1i(p.yer("kal"), M.ayar.detay);
      gl.bindVertexArray(M.vao); gl.depthMask(false); gl.depthRange(1, 1); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.depthRange(0, 1); gl.depthMask(true); M.kullan(M.p_uc3);
    }
    if (parlak) { gl.enable(gl.BLEND); gl.uniform1f(p.yer("parlak"), parlak); this._sabit(A, "zemin", 2); gl.disable(gl.BLEND); gl.uniform1f(p.yer("parlak"), 0); }
    this.isik_sec();
    gl.enable(gl.BLEND);
    const say = aktorler.filter(q => q.alfa < 1);
    say.forEach(q => { gl.depthMask(false); this.aktor_ver(q); gl.depthMask(true); });
    gl.bindVertexArray(M.vao); gl.disable(gl.DEPTH_TEST);
  },
  on_gecis: true,
  /** önce yalnız derinlik: arkada kalan noktaların ışığı hiç hesaplanmaz */
  derinlik(A) {
    const p = M.p_on3; M.kullan(p); gl.colorMask(false, false, false, false);
    gl.uniform4fv(p.yer("V"), this.V); gl.uniform1f(p.yer("t"), M.t); gl.uniform1f(p.yer("ay"), 1); gl.uniform1f(p.yer("ruz"), 0); gl.uniform1f(p.yer("kemikli"), 0);
    this.KM1.set([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0]); gl.uniform4fv(p.yer("kem"), this.KM1);
    for (const q of A.parca) if (q.tur === "sabit" && this.gorunur(q.x, q.y, q.z, q.r)) this._ver(q.m);
    gl.colorMask(true, true, true, true); M.kullan(M.p_uc3);
  },
  /** yalnız o parçaya ulaşan ışıklar hesaplanır; q yoksa hepsi */
  isik_sec(q = null) {
    const I = this.isik_, p = M.p_uc3; let k = q ? "" : "*"; const D = [];
    I.L.forEach((l, i) => { if (!q || Math.hypot(l.x - q.x, l.y - q.y, l.z - q.z) < l.r + q.r) { D.push(i); if (q) k += i; } });
    if (D.length === I.L.length) k = "*";
    if (k === I.k) return;
    I.k = k; D.forEach((i, n) => { for (let j = 0; j < 4; j++) I.a2[n * 4 + j] = I.a[i * 4 + j]; for (let j = 0; j < 3; j++) I.b2[n * 3 + j] = I.b[i * 3 + j]; });
    if (D.length) { gl.uniform4fv(p.yer("L"), I.a2); gl.uniform3fv(p.yer("LR"), I.b2); }
    gl.uniform1i(p.yer("ln"), D.length);
  },
  _sabit(A, tur, t, ayna = false) {
    const p = M.p_uc3;
    gl.uniform1f(p.yer("tur"), t); gl.uniform1f(p.yer("kemikli"), 0); gl.uniform1f(p.yer("alfa"), 1); gl.uniform3f(p.yer("ton"), 1, 1, 1); gl.uniform1f(p.yer("ruz"), 0);
    this.KM1.set([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0]); gl.uniform4fv(p.yer("kem"), this.KM1);
    for (const q of A.parca) {
      if (q.tur !== tur || tur === "sabit" && !this.gorunur(q.x, ayna ? -q.y : q.y, q.z, q.r)) continue;
      if (ayna) { if (q.kap || Math.hypot(q.x - this.kam[0], q.z - this.kam[2]) - q.r > 1700) continue; } else this.isik_sec(tur === "sabit" ? q : null);
      this._ver(q.m);
    }
    if (!ayna) this.isik_sec();
  },
  aktor_ver(q) {
    const p = M.p_uc3;
    gl.uniform1f(p.yer("tur"), q.tas ? 1 : 0); gl.uniform1f(p.yer("kemikli"), q.kemikli === false ? 0 : 1); gl.uniform4fv(p.yer("kem"), q.KM);
    gl.uniform3fv(p.yer("ton"), q.ton || [1, 1, 1]); gl.uniform3fv(p.yer("ek"), q.ek || [0, 0, 0]); gl.uniform3fv(p.yer("kenar"), q.kenar || [0, 0, 0]); gl.uniform1f(p.yer("alfa"), q.alfa ?? 1); gl.uniform1f(p.yer("ruz"), q.ruz || 0); gl.uniform1f(p.yer("erit"), q.erit || 0);
    this._ver(q.m);
    gl.uniform1f(p.yer("erit"), 0); gl.uniform3f(p.yer("ek"), 0, 0, 0); gl.uniform3f(p.yer("kenar"), 0, 0, 0);
  },

  // ---------------- karakter ----------------
  /** a: {g: Kukla, x, y, z, yon: baktığı açı, boy, poz, yat: devrilme} -> çizim kaydı (kemikler dahil) */
  aktor(a, dt = 0) {
    const m = U3.model(a.g), k = a.boy / 300, sal = [4, 7, 32, 36].includes(a.poz) || a.poz >= 20 && a.poz < 30, v = durus(m.rig, a.poz, M.t);
    if (!a.v || a.v.length !== v.length) a.v = v;
    else { const hz = 1 - Math.exp(-dt * (a.poz >= 10 && a.poz < 30 ? 30 : a.yavas || 13)); if (sal && !a.sal) a.v[31] = -80; a.v = a.v.map((e, i) => e + (v[i] - e) * hz); }
    a.sal = sal;
    const f = [Math.sin(a.yon), Math.cos(a.yon)], T = [f[0] * k, 0, -f[1] * k, a.x, 0, k, 0, a.y - 280 * k, f[1] * k, 0, f[0] * k, a.z];
    let D = T;
    if (a.yat) D = m_dizi(m_otele(a.x, a.y, a.z), [f[0], 0, -f[1], 0, 0, 1, 0, 0, f[1], 0, f[0], 0], m_z(a.yat), m_olcek(k, k, k), m_otele(0, -280 + 30 * Math.abs(Math.sin(a.yat)), 0));
    const KM = iskelet(m.rig, a.v, sal, D, a.agiz || 0, a.ruz || 0);
    a.KM = KM; a.m = m;
    return { m, KM, ton: a.ton, ek: a.ek, kenar: a.kenar || a.g.kenar, alfa: a.alfa, erit: a.erit, ruz: 0, golgesiz: a.golgesiz };
  },
  /** isabet kutuları: her parça kendi kemiğinin uzayında */
  kutular(m) {
    return m.kutu3 ??= m.uc.filter(u => ![K.SIL0, K.SIL1, K.SOL0, K.SOL1, K.PEL, K.AGIZ].includes(u.k)).map(({ k, p }) => { const a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9]; for (const q of p) for (let i = 0; i < 3; i++) { a[i] = Math.min(a[i], q[i]); b[i] = Math.max(b[i], q[i]); } return { k, a, b }; });
  },
  /** ışın/mermi aktöre değdi mi: [uzaklık, kafa mı] ya da null.  p: başlangıç, d: birim yön, L: boy, r: yarıçap */
  isabet(a, p, d, L, r = 0) {
    if (!a.KM) return null;
    const boy = a.boy, mx = a.x - p[0], my = a.y - boy * 0.45 - p[1], mz = a.z - p[2], t0 = sinirla(mx * d[0] + my * d[1] + mz * d[2], 0, L);
    if (Math.hypot(mx - d[0] * t0, my - d[1] * t0, mz - d[2] * t0) > boy * 0.75 + r) return null;
    let en = null;
    for (const { k, a: A, b: B } of this.kutular(a.m)) {
      const j = k * 12, q = a.KM, s2 = q[j] ** 2 + q[j + 4] ** 2 + q[j + 8] ** 2;
      if (s2 < 1e-6) continue;
      const ol = Math.sqrt(s2), v = [p[0] - q[j + 3], p[1] - q[j + 7], p[2] - q[j + 11]], P = [], D = [];
      for (let i = 0; i < 3; i++) { P.push((q[j + i] * v[0] + q[j + 4 + i] * v[1] + q[j + 8 + i] * v[2]) / s2); D.push((q[j + i] * d[0] + q[j + 4 + i] * d[1] + q[j + 8 + i] * d[2]) / s2); }
      let u = 0, w = L; const e = r / ol + 1;
      for (let i = 0; i < 3 && u <= w; i++) {
        if (Math.abs(D[i]) < 1e-9) { if (P[i] < A[i] - e || P[i] > B[i] + e) u = 1e9; continue; }
        let g = (A[i] - e - P[i]) / D[i], h = (B[i] + e - P[i]) / D[i]; if (g > h) [g, h] = [h, g];
        u = Math.max(u, g); w = Math.min(w, h);
      }
      if (u <= w && (!en || u < en[0] - (k === K.BAS ? 6 : 0))) en = [u, k === K.BAS];
    }
    return en;
  },

  /** eşya (mermi vb.) çizim kaydı */
  esya(ad, x, y, z, k, yon = 0, egim = 0, don = 0, ek = {}) {
    const m = U3.esya(ad), KM = new Float32Array(KEMIK_SAYI * 12), c = Math.cos(yon), s = Math.sin(yon);
    // modelin +x yönü gidiş yönüdür
    KM.set(m_dizi(m_otele(x, y, z), [s, 0, -c, 0, 0, 1, 0, 0, c, 0, s, 0], m_z(-egim), [1, 0, 0, 0, 0, Math.cos(don), -Math.sin(don), 0, 0, Math.sin(don), Math.cos(don), 0], m_olcek(k, k, k)));
    return { m, KM, kemikli: false, ...ek };
  },
  /** arena eşyası, sahnelerde tek başına kullanmak için */
  parca(ad, x, z, a = 0, k = 1, ek = {}) {
    const an = "a:" + ad; let m = U3.modeller.get(an);
    if (!m) { const o = new Orgu(); o.kayit = false; ESYA3[ad][0](o, new Rastgele(7)); o.b.fill(0); U3.modeller.set(an, m = U3.yukle(o)); }
    const KM = new Float32Array(KEMIK_SAYI * 12), c = Math.cos(a), s = Math.sin(a);
    KM.set([c * k, 0, s * k, x, 0, k, 0, ek.y || 0, -s * k, 0, c * k, z]);
    return { m, KM, kemikli: false, tas: true, ...ek };
  },

  // ---------------- efekt çizimi ----------------
  _kose(p, u, v, k, w, c, a) { const F = this.fx, i = this.fn * 11; F[i] = p[0]; F[i + 1] = p[1]; F[i + 2] = p[2]; F[i + 3] = u; F[i + 4] = v; F[i + 5] = k; F[i + 6] = w; F[i + 7] = c[0]; F[i + 8] = c[1]; F[i + 9] = c[2]; F[i + 10] = a; this.fn++; },
  _dort(p0, p1, p2, p3, k, w, c, a) { if (this.fn > 11990) return; this._kose(p0, 0, 0, k, w, c, a); this._kose(p1, 1, 0, k, w, c, a); this._kose(p2, 1, 1, k, w, c, a); this._kose(p3, 0, 1, k, w, c, a); },
  /** kameraya bakan ışık; renk 0-1 (parlak için üstü) */
  nokta(x, y, z, r, c, a = 1, k = 0, w = 0, don = 0) {
    let X = this.R, Y = this.U;
    if (don) { const g = Math.cos(don), s = Math.sin(don); [X, Y] = [X.map((v, i) => v * g + Y[i] * s), Y.map((v, i) => v * g - X[i] * s)]; }
    const P = (i, j) => [x + (X[0] * i + Y[0] * j) * r, y + (X[1] * i + Y[1] * j) * r, z + (X[2] * i + Y[2] * j) * r];
    this._dort(P(-1, -1), P(1, -1), P(1, 1), P(-1, 1), k, w, c, a);
  },
  /** yere yatık daire */
  yer(x, z, r, c, a = 1, k = 6, w = 0, y = -2.5, don = 0) { const g = Math.cos(don) * r, s = Math.sin(don) * r, P = (i, j) => [x + i * g - j * s, y, z + i * s + j * g]; this._dort(P(-1, -1), P(1, -1), P(1, 1), P(-1, 1), k, w, c, a); },
  /** iki nokta arasında kameraya dönük şerit */
  serit(a, b, g, c, al_ = 1, k = 5, w = null) {
    const d = v_fark(b, a), n = v_bir(v_kar(d, v_fark(this.kam, a))), q = n.map(v => v * g);
    this._dort(v_fark(a, q), v_fark(b, q), v_top(b, q), v_top(a, q), k, w ?? v_boy(d) / Math.max(1, g * 2), c, al_);
  },
  simsek(a, b, g, c, al_ = 1, sap = 26, n = 7) { let p = a; for (let i = 1; i <= n; i++) { const q = i === n ? b : a.map((v, j) => v + (b[j] - v) * i / n + rast.uniform(-sap, sap)); this.serit(p, q, g * 2.6, c, al_ * 0.5, 9); this.serit(p, q, g, [2.2, 2.2, 2.4], al_, 9); p = q; } },
  fx_bas(V = this.V, derin = true) {
    if (!this.fn) return;
    const p = M.p_fx; M.kullan(p);
    gl.uniform4fv(p.yer("V"), V); gl.uniform1f(p.yer("t"), M.t); gl.uniform1i(p.yer("det"), 0); gl.uniform1f(p.yer("yakin"), V === this.Vel ? 34 : 230);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, U3.det.no); ekran.tex = null;
    gl.bindVertexArray(this.vao); gl.bindBuffer(gl.ARRAY_BUFFER, this.vb);
    gl.bufferData(gl.ARRAY_BUFFER, this.fx.subarray(0, this.fn * 11), gl.DYNAMIC_DRAW);
    if (derin) gl.enable(gl.DEPTH_TEST); gl.depthMask(false); gl.enable(gl.BLEND);
    gl.drawElements(gl.TRIANGLES, this.fn / 4 * 6, gl.UNSIGNED_SHORT, 0);
    gl.depthMask(true); gl.disable(gl.DEPTH_TEST); this.geri_(); this.fn = 0;
  },

  // ---------------- eller ----------------
  /** tür: acik, yumruk, isaret, kadeh; kahramana özel eldiven */
  el_modeli(kostum, tur) {
    const k = kostum + tur;
    return this.eller[k] ??= (() => {
      const [, , ten, , giysi, aks] = KARAKTER[kostum], T = renk(ten), Gy = renk(giysi), o = new Orgu(); o.kayit = false;
      const zirh = aks.includes("maske") || aks.includes("anten"), kol = koyu(Gy, 0.1), el = zirh ? acik(Gy, 0.3) : aks.includes("tac") ? acik(Gy, 0.2) : T, mt = zirh ? METAL : 0;
      // ileri +z, yukarı -y, baş parmak -x (sağ el)
      o.renk(kol, 0); o.yuzey(18, 7, (u, v) => { const a = u * TAU, g = [11.5, 11, 10.5, 10, 9.6, 9.2, 10.4, 9.6][Math.round(v * 7)] * (1 + 0.03 * Math.sin(a * 5 + v * 9)); return [Math.cos(a) * g, Math.sin(a) * g * 0.92, -62 + v * 50]; });
      o.renk(acik(Gy, 0.45), 60); o.yuzey(18, 3, (u, v) => { const a = u * TAU, g = [9.4, 11.4, 11.4, 9][Math.round(v * 3)]; return [Math.cos(a) * g, Math.sin(a) * g * 0.92, -17 + v * 9]; });
      if (zirh) for (let i = 0; i < 3; i++) { o.renk(acik(Gy, 0.35), METAL); o.elipsoid(0, -9.5, -50 + i * 12, 8, 3.4, 7, 10); }
      else { o.renk(acik(Gy, 0.6), 170); o.elipsoid(0, -10, -12.5, 3.4, 2, 3.4, 9); }
      o.renk(el, mt); o.kapsul([0, 0, -12], [0, 0, 0], 6.6, 7.2, 12);
      o.yuzey(16, 6, (u, v) => { const a = u * TAU, q = Math.round(v * 6), gx = [6.6, 8.6, 9.6, 9.8, 9.6, 8.8, 5][q], gy = [5.6, 5.6, 5.4, 5.1, 4.8, 4.4, 2.4][q], e = 0.75; return [Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** e * gx, Math.sin(a) * gy, -3 + v * 20]; });
      o.renk(el, mt); o.elipsoid(0, -0.2, 13.5, 9.2, 4.3, 5, 14); o.elipsoid(0, 0, 1, 8.4, 5.5, 5, 14);  // parmak diplerindeki boşluğu kapatır
      const parmak = (x, L, b1, b2, b3, g, yan = 0) => { let p = [x, -0.6, 15.5], e = 0; for (const [u, b] of [[L * 0.44, b1], [L * 0.32, b2], [L * 0.24, b3]]) { e += b; const q = [p[0] + yan * u * 0.12, p[1] + Math.sin(e) * u, p[2] + Math.cos(e) * u]; o.renk(el, mt); o.kapsul(p, q, g, g * 0.92, 9); if (zirh) { o.renk(acik(Gy, 0.55), METAL); o.elipsoid(p[0], p[1] - g * 0.5, p[2], g * 1.05, g * 0.75, g * 1.1, 8); } p = q; g *= 0.93; } if (!zirh) { o.renk(acik(T, 0.45), 20); o.elipsoid(p[0], p[1] - Math.cos(e) * g * 0.72, p[2] + Math.sin(e) * g * 0.72, g * 0.62, g * 0.34, g * 0.7, 7); } };
      const kap = tur === "yumruk" ? [1.45, 1.55, 1.1] : tur === "kadeh" ? [0.75, 0.95, 0.8] : [0.05, 0.16, 0.16];
      [[-6.8, 15, 2.75, -1], [-2.3, 17, 2.85, -0.3], [2.3, 16, 2.75, 0.4], [6.7, 12.6, 2.4, 1.1]].forEach(([x, L, g, yan], i) => { const d = tur === "isaret" ? (i < 2 ? [0.02, 0.05, 0.05] : [1.45, 1.55, 1.1]) : tur === "acik" ? kap.map(v => v + i * 0.05 + (i === 0 ? -0.08 : 0)) : kap; parmak(x, L, ...d, g, tur === "acik" ? yan * 1.7 : 0); });
      const bp = tur === "yumruk" || tur === "isaret" ? [[-8.6, 1.5, 4], [-10.5, 5.4, 11], [-5.5, 8.6, 15], [0.5, 9, 14.5]] : [[-8.6, 1.5, 3], [-14.5, 2, 9], [-17, 0.8, 16], [-17.6, -0.4, 21]];
      for (let i = 0; i < 3; i++) { o.renk(el, mt); o.kapsul(bp[i], bp[i + 1], 3.4 - i * 0.3, 3.1 - i * 0.3, 9); }
      if (tur === "kadeh") { o.renk([120, 96, 70], 60); o.govde([[-22, 11, 11, 0, 27], [-21, 12, 12, 0, 27], [-6, 9, 9, 0, 27], [2, 3, 3, 0, 27], [10, 3, 3, 0, 27], [13, 9, 9, 0, 27]], 14, 2); o.renk([110, 255, 90], 225); o.elipsoid(0, -20.6, 27, 10, 1, 10, 12); }
      o.b.fill(0);
      return U3.yukle(o);
    })();
  },
  ayak_modeli(kostum) {
    return this.eller[kostum + "ayak"] ??= (() => { const Gy = renk(KARAKTER[kostum][4]), o = new Orgu(); o.kayit = false; o.renk(koyu(Gy, 0.3), 0); o.kapsul([0, 0, -60], [0, 0, 0], 13, 10, 12); o.renk(koyu(Gy, 0.6), 40); o.yuzey(16, 5, (u, v) => { const a = u * TAU, g = [11.5, 13, 12, 11.4, 11.4, 10][Math.round(v * 5)]; return [Math.cos(a) * g, Math.sin(a) * g, -26 + v * 28]; }); o.renk(koyu(Gy, 0.66), 40); o.kapsul([0, -2, 4], [0, -27, 9], 10, 8, 12); _kt(o, 0, 8, 14, 20, 40, 5, koyu(Gy, 0.8)); o.b.fill(0); return U3.yukle(o); })();
  },
  /** L: [{m, x, y, z, rx, ry, rz, ayna, ek}] kamera uzayında; ışık: elde yanan element */
  eller_ciz(L, isik_ = null, arka = 1) {
    const p = M.p_uc3, fov = 0.62, yk = 2, uk = 900; M.kullan(p);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    const V = new Float32Array([1 / (fov * W / H), 0, 0, 0, 0, -1 / fov, 0, 0, 0, 0, (uk + yk) / (uk - yk), -2 * uk * yk / (uk - yk), 0, 0, 1, 0]);
    this.Vel = V;
    gl.uniform4fv(p.yer("V"), V); gl.uniform3f(p.yer("kam"), 0, 0, 0); gl.uniform1f(p.yer("golge"), 0); gl.uniform1f(p.yer("sisk"), 0); gl.uniform1f(p.yer("ay"), 1);
    gl.uniform3fv(p.yer("ortam"), this.Sp.ortam.map(v => v * 0.6)); gl.uniform3fv(p.yer("gun"), this.Sp.gun.map(v => Math.min(1.1, v) * 0.5));
    gl.uniform3fv(p.yer("K"), v_bir([v_ic(this.K, this.R), -v_ic(this.K, this.U), v_ic(this.K, this.F)]));
    const A = new Float32Array(40), B = new Float32Array(30); let n = 0;
    for (const q of [isik_, { x: -40, y: -70, z: -10, r: 260, c: this.Sp.isik ? this.Sp.isik.map(v => v / 255 * 0.5 * arka) : [0.4 * arka, 0.4 * arka, 0.45 * arka] }]) if (q) { A.set([q.x, q.y, q.z, q.r], n * 4); B.set(q.c, n * 3); n++; }
    gl.uniform4fv(p.yer("L"), A); gl.uniform3fv(p.yer("LR"), B); gl.uniform1i(p.yer("ln"), n);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, U3.det.no); ekran.tex = null;
    gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
    for (const q of L) {
      const s = q.ayna ? -1 : 1, X = m_dizi(m_otele(q.x, q.y, q.z), m_y(-q.ry || 0), [1, 0, 0, 0, 0, Math.cos(q.rx || 0), -Math.sin(q.rx || 0), 0, 0, Math.sin(q.rx || 0), Math.cos(q.rx || 0), 0], m_z(q.rz || 0), m_olcek(s * (q.k || 0.8), q.k || 0.8, q.k || 0.8));
      this.KM1.set(X); this.aktor_ver({ m: q.m, KM: this.KM1, kemikli: false, ek: q.ek, kenar: [0.12, 0.12, 0.15] });
    }
    gl.enable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.bindVertexArray(M.vao);
  },
  /** el uzayında efekt: kamera ekseninde x, y, z */
  el_efekti(f) {
    const { R, U, kam } = this; this.R = [1, 0, 0]; this.U = [0, -1, 0]; this.kam = [0, 0, 0];
    f(this); this.fx_bas(this.Vel, true); this.R = R; this.U = U; this.kam = kam;
  },
  /** gökteki güneşin ekrandaki yeri (ışık huzmesi için) */
  gunes() { if (this.Sp.ic && this.Sp.duvar !== "sera") return null; const q = this.ekrana(this.kam[0] + this.K[0] * 9000, this.kam[1] + this.K[1] * 9000, this.kam[2] + this.K[2] * 9000); return q && q[0] > -300 && q[0] < 1300 && q[1] > -300 && q[1] < 700 ? [q[0], q[1]] : null; },
};
