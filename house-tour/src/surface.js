// 재질. 무늬는 GPU에서 한 번 그린 밑그림(나뭇결·잡음·직조)과 셰이더 배치(널, 타일, 돌쌓기…)로 만든다. 단위는 피트.
import * as THREE from '../vendor/three.module.js';
const NOISE = `
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 h3(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yxz+33.33);return fract((q.xxy+q.yzz)*q.zyx);}`;
const GEN = NOISE + `
varying vec2 vUv;uniform int uK;
float vn(vec2 p,vec2 r){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);vec2 a=mod(i,r),b=mod(i+1.,r);return mix(mix(h1(a),h1(vec2(b.x,a.y)),f.x),mix(h1(vec2(a.x,b.y)),h1(b),f.x),f.y);}
float fbm(vec2 u,vec2 r,int n){float s=0.,a=.5,t=0.;for(int i=0;i<n;i++){s+=a*vn(u*r+float(i)*7.,r);t+=a;r*=2.;a*=.55;}return s/t;}
vec2 vor(vec2 u,float r){vec2 p=u*r,i=floor(p);float d=9.,k=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 c=i+vec2(x,y);vec3 h=h3(mod(c,r)+3.);float e=length(c+h.xy-p);if(e<d){d=e;k=h.z;}}return vec2(d,k);}
void main(){vec2 u=vUv;vec4 o;
 if(uK==0){float w=fbm(u,vec2(3.,4.),4);float y=u.y*9.+w*3.2+.35*fbm(u,vec2(8.,20.),3);float ring=abs(fract(y)*2.-1.);ring=pow(ring,1.6);
  float fib=.55*vn(u*vec2(20.,380.),vec2(20.,380.))+.45*vn(u*vec2(48.,900.)+3.,vec2(48.,900.));float pore=smoothstep(.72,.95,vn(u*vec2(110.,620.),vec2(110.,620.)))*smoothstep(.35,.8,vn(u*vec2(9.,40.),vec2(9.,40.)));
  o=vec4(fib,ring,pore,fbm(u+.3,vec2(4.,10.),4));}
 else if(uK==1){vec2 v=vor(u,56.);o=vec4(fbm(u,vec2(4.),6),fbm(u,vec2(24.),4),fbm(u,vec2(180.),2),v.x);}
 else{vec2 p=u*64.,i=floor(p),f=fract(p);float o1=mod(i.x+i.y,2.);float wx=sin(f.x*3.1416),wy=sin(f.y*3.1416);float hgt=mix(wx*(.55+.45*wy),wy*(.55+.45*wx),o1);hgt*=.85+.3*vn(u*vec2(220.),vec2(220.));float th=mix(h1(vec2(i.x,3.)),h1(vec2(7.,i.y)),o1);vec2 v=vor(u,34.);
  o=vec4(hgt,th,fbm(u,vec2(40.),3),clamp(1.-v.x*1.15+.25*vn(u*vec2(160.),vec2(160.)),0.,1.));}
 gl_FragColor=o;}`;
function details(r, aniso) {
  const sc = new THREE.Scene(), cam = new THREE.Camera(), m = new THREE.ShaderMaterial({ uniforms: { uK: { value: 0 } }, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: GEN, depthTest: false }); sc.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m));
  return [0, 1, 2].map(k => { const t = new THREE.WebGLRenderTarget(1024, 1024, { depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, anisotropy: aniso }); m.uniforms.uK.value = k; r.setRenderTarget(t); r.render(sc, cam); r.setRenderTarget(null); return t.texture; });
}
const LAWN = `vec3 lawn(vec2 p,vec4 t,vec4 t2){float st=smoothstep(-.35,.35,sin(p.x*1.05+p.y*.35));vec3 a=mix(vec3(.052,.088,.02),vec3(.105,.15,.038),clamp(t.r*.9+t2.g*.5-.25+.13*(st-.5),0.,1.));return mix(a,vec3(.17,.16,.062),.4*smoothstep(.56,.75,t.g*.6+t2.r*.45));}\n`; // 땅과 풀잎이 같은 색 함수를 쓴다
// 표면 함수: 색 a, 거칠기 g, 기울기 s(요철), 그늘 o
const SURF = NOISE + `
uniform sampler2D tW,tN,tC,uGd;uniform vec3 uFog;float gSh=1.;vec2 gUv(vec2 p){return (p-vec2(-60.,-75.))/vec2(225.,185.);}
` + LAWN + `uniform vec3 cA,cB;uniform vec4 pA;uniform float uRg,uBp;
float cov(float d,float g,float w){return clamp((g-d)/w+.5,0.,1.)*min(1.,2.*g/w+.15);}
void wood(vec2 u,vec3 r,vec2 dx,vec2 dy,inout vec3 a,inout float g,inout vec2 s){vec2 sc=vec2(.125,.5),q=u*sc+r.xy*vec2(7.3,3.7);dx*=sc;dy*=sc;vec4 t=textureGrad(tW,q,dx,dy);float e=1./1024.;float hy=textureGrad(tW,q+vec2(0.,e*1.5),dx,dy).r;
 float k=t.g*.42+t.a*.38+r.z*.42-.1;a=mix(cA,cB,clamp(k,0.,1.));a*=1.-.17*(t.r-.45)-.38*t.b;a=mix(a,a*vec3(1.05,.98,.9),r.x*.6);g=uRg+.14*(t.r-.5)+.1*t.a+.12*t.b;s.y+=(hy-t.r)*.55*uBp;}
void surf(vec2 u,vec3 wp,inout vec3 a,inout float g,inout vec2 s,inout float o){
 vec2 dx=dFdx(u),dy=dFdy(u);float fw=max(length(dx)+length(dy),1e-4)*.7,near=1.-smoothstep(.02,.09,fw);vec4 n=texture2D(tN,u*.17),n2=texture2D(tN,u*.93+.31);
#if KIND==0
 a=cA*(1.+(n.r-.5)*.06);g=uRg+(n.g-.5)*.12*uBp;
#elif KIND==1
 float row=floor(u.y/pA.x),x=u.x+h1(vec2(row,3.))*pA.y*7.,col=floor(x/pA.y);vec3 r=h3(vec2(col,row)+.5);vec2 f=vec2(x-col*pA.y,u.y-row*pA.x);wood(f,r,dx,dy,a,g,s);
 vec2 e=min(f,vec2(pA.y,pA.x)-f);float l=max(cov(e.x,.004,fw),cov(e.y,.004,fw));a*=1.-.62*l;g+=.25*l;o*=1.-.3*l;float bv=smoothstep(.022,.0,e.y)*near;s.y+=(f.y<pA.x*.5?-1.:1.)*bv*.25*-1.;a*=.985+.03*n.r;g+=(n.g-.5)*.1;
#elif KIND==2
 vec2 c=floor(u/pA.xy);if(pA.w>.5){u.x+=mod(floor(u.y/pA.y),2.)*pA.x*.5;c=floor(u/pA.xy);}vec2 f=u-c*pA.xy,e=min(f,pA.xy-f);vec3 r=h3(c+.5);vec4 m=texture2D(tN,u*.11+r.xy*5.);float v=smoothstep(.055,.0,abs(m.r-.5+(m.g-.5)*.25));
 a=mix(cA,cB,clamp(m.r*.7+r.z*.35-.1,0.,1.));a*=1.-.12*v*uBp;g=uRg+(m.g-.5)*.12+r.x*.05;float l=max(cov(e.x,pA.z,fw),cov(e.y,pA.z,fw));a=mix(a,cB*.62,l);g=mix(g,.85,l);
 vec2 b=smoothstep(pA.z+.02,pA.z,e)*near;s+=vec2(f.x<pA.x*.5?-1.:1.,f.y<pA.y*.5?-1.:1.)*b*-.3;s+=(r.xy-.5)*.012;
 if(vW.y<-.04){vec4 gm=texture2D(uGd,gUv(vec2(vW.x,-vW.z)));gSh=gm.b;o*=gm.a;}
#elif KIND==3
 float hr=pA.y*2.,row=floor(u.y/hr);{float px=floor(u.x/2.3+h1(vec2(row,4.)));float cut=.3+.4*h1(vec2(px,row));if(h1(vec2(px+9.,row))>.3){float fy=u.y/hr-row;if(fy<cut){row=row*3.+.1;u.y=fy*hr;hr*=cut;}else{row=row*3.+1.1;u.y=(fy-cut)*hr;hr*=1.-cut;}u.y+=row*hr;}}float L=pA.x*(.7+.6*h1(vec2(row,9.))),x=u.x/L+h1(vec2(row,1.))*9.,i=floor(x),b0=i+.42*h1(vec2(i,row));if(x<b0){i-=1.;b0=i+.42*h1(vec2(i,row));}float b1=i+1.+.42*h1(vec2(i+1.,row));vec2 f=vec2((x-b0)*L,u.y-row*hr),z=vec2((b1-b0)*L,hr),e=min(f,z-f);vec3 r=h3(vec2(i,row)+.5);
 vec2 q=u*.35+r.xy*6.;vec4 m=texture2D(tN,q);float ed=.0015;vec2 gr=vec2(texture2D(tN,q+vec2(ed,0.)).g-m.g,texture2D(tN,q+vec2(0.,ed)).g-m.g);
 a=mix(cA,cB,clamp(r.z*.75+(m.r-.5)*1.1,0.,1.))*(.72+.4*r.x+.35*(m.g-.5));a=mix(a,a*vec3(1.1,.97,.82),r.y*.55);float ee=min(e.x,e.y)+(m.g-.5)*.03;float l=1.-smoothstep(.0,.02+fw*.5,ee-.006);a*=1.-.66*l;o*=1.-.6*l;g=uRg;
 vec2 b=smoothstep(.09,.0,e)*near;s+=vec2(f.x<z.x*.5?-1.:1.,f.y<z.y*.5?-1.:1.)*b*-.75+gr*7.*near+(r.xy-.5)*.35;
#elif KIND==4
 float f=fract(u.y/pA.x),d=f*pA.x;a=cA*(1.+(n.g-.5)*.05);float w=fw/pA.x;float sh=smoothstep(1.-.13-w,1.-.02,f);o*=1.-.62*sh*(1.-smoothstep(.2,.8,w));a*=1.-.05*w;s.y+=near*.16;g=uRg;float jn=u.x/11.+h1(vec2(floor(u.y/pA.x),2.));a*=1.-.35*cov(abs(fract(jn)-.5)*11.,.004,fw);
#elif KIND==5
 float f=fract(u.x/pA.x)*pA.x,e=min(f,pA.x-f);a=cA*(1.+(n.g-.5)*.05);g=uRg;float hb=.085;float b=smoothstep(.02+fw,.0,abs(e-hb));s.x+=(f<pA.x*.5?1.:-1.)*b*.9*near;float sh=smoothstep(hb,hb+.01+fw,e)*(1.-smoothstep(hb+.01,hb+.09+fw,e));o*=1.-.35*sh;
#elif KIND==6
 float row=floor(u.y/pA.y),x=u.x/pA.x+h1(vec2(row,5.))*7.,i=floor(x),b0=i+.5*h1(vec2(i,row));if(x<b0){i-=1.;b0=i+.5*h1(vec2(i,row));}float b1=i+1.+.5*h1(vec2(i+1.,row));vec2 f=vec2((x-b0)*pA.x,u.y-row*pA.y);vec3 r=h3(vec2(i,row)+.5);vec4 m=texture2D(tN,u*.5+r.xy);
 a=mix(cA,cB,r.z*.8+(m.r-.5)*.5)*(.86+.3*m.b);if(pA.w>.5){vec4 t=texture2D(tW,u.yx*vec2(.125,.5)+r.xy*3.);a*=1.-.35*(t.r-.4)-.3*t.b;}float far=1.-smoothstep(.1,.5,fw);a*=1.-.7*cov(min(f.x,(b1-b0)*pA.x-f.x),.012,fw)*far;float sh=smoothstep(pA.y*.86-fw,pA.y,f.y);a*=1.-.55*sh*far;s.y+=.12*far;s+=(m.gb-.5)*.35*near;g=uRg;
#elif KIND==7
 float t=texture2D(tN,u*.6).g;vec2 q=u*1.7;float e=.0012;vec4 m=texture2D(tN,q);s+=vec2(texture2D(tN,q+vec2(e,0.)).g-m.g,texture2D(tN,q+vec2(0.,e)).g-m.g)*1.1*near*uBp;a=cA*(1.+(n.r-.5)*.035);g=uRg+(t-.5)*.1;
 if(pA.x>.5&&u.y<4.6){vec2 z=vec2(.5,.25);vec2 p=u;p.x+=mod(floor(p.y/z.y),2.)*.25;vec2 c=floor(p/z),f=p-c*z,k=min(f,z-f);vec3 r=h3(c+.5);a=cB*(.95+.08*r.z);g=.12+.08*r.x;float l=max(cov(k.x,.006,fw),cov(k.y,.006,fw));a*=1.-.24*l;g=mix(g,.8,l);vec2 b=smoothstep(.035,.004,k)*near;s=vec2(f.x<.25?-1.:1.,f.y<.125?-1.:1.)*b*-.35+(r.xy-.5)*.03;}
 float bb=.42;if(u.y<bb){a=vec3(.8,.79,.765);g=.42;s=vec2(0.);s.y+=smoothstep(bb-.05,bb,u.y)*-.9*near;}a*=1.-.45*smoothstep(.02+fw,.0,abs(u.y-bb))*min(1.,.02/fw);a*=1.-.5*smoothstep(.03,.0,u.y);
#elif KIND==8
 vec2 q=u*pA.x;vec4 t=texture2D(tC,q),m=texture2D(tC,q*.21+.4);float e=1./1024.;float h=mix(t.r,t.a,pA.y);vec4 tx=texture2D(tC,q+vec2(e,0.)),ty=texture2D(tC,q+vec2(0.,e));float hx=mix(tx.r,tx.a,pA.y),hy=mix(ty.r,ty.a,pA.y);
 a=mix(cA,cB,clamp(t.g*.55*pA.z+m.b*.5+(n.r-.5)*.5,0.,1.));a*=.8+.36*mix(.6,h,near*.8+.2);s-=vec2(hx-h,hy-h)*2.2*uBp*near;vec2 w=vec2(texture2D(tN,u*.09+vec2(.004,0.)).r-texture2D(tN,u*.09).r,texture2D(tN,u*.09+vec2(0.,.004)).r-texture2D(tN,u*.09).r);s+=w*3.*pA.w;g=uRg;
#elif KIND==9
 vec4 t=texture2D(tN,u*2.3),t2=texture2D(tN,u*.37);a=mix(cA,cB,clamp(t.b*.6+t2.r*.7-.15,0.,1.))*(.78+.4*t.a);s+=(t.gb-.5)*.7*near;g=.95;
#elif KIND==10
 vec4 t=texture2D(tN,u*.045+.2),t2=texture2D(tN,u*.6);a=mix(cA,cB,clamp((t.r-.5)*1.5+.5+(t2.g-.5)*.5,0.,1.));a*=1.-.1*smoothstep(.62,.9,t2.b);g=uRg+(t.r-.5)*.35+(t2.g-.5)*.12;vec2 j=abs(fract(u/pA.x+.5)-.5)*pA.x;float l=max(cov(j.x,.012,fw),cov(j.y,.012,fw));a*=1.-.55*l;s+=(t2.gb-.5)*.05*near;if(vW.y<-.2){vec4 gm=texture2D(uGd,gUv(vec2(vW.x,-vW.z)));gSh=gm.b;o*=gm.a;}
#elif KIND==11
 vec4 gm=texture2D(uGd,gUv(u)),t=texture2D(tN,u*.021),t2=texture2D(tN,u*.31),t3=texture2D(tW,u*vec2(.7,.9)),t4=texture2D(tN,u*2.7),t5=texture2D(tN,u*.93);a=lawn(u,t,t2);float b=mix(.5,t4.b,near)*.5+t3.r*.3+t5.b*.35;a*=.42+.95*b;s+=(t4.gb-.5)*1.6*near;
 vec3 mu=mix(vec3(.05,.03,.02),vec3(.17,.105,.065),clamp(t4.b*.8+t5.g*.6-.25,0.,1.));float k=1.-gm.g;a=mix(a,mu,k);s+=(t5.gb-.5)*1.2*k*near;g=.95;o*=gm.a;gSh=gm.b;
#elif KIND==12
 vec4 t=texture2D(tN,u*.13+vec2(.1,.4)),t2=texture2D(tN,u*.31+t.rg*.35);float v=smoothstep(.05,.0,abs(t2.r-.5))*smoothstep(.45,.62,t.r)+.35*smoothstep(.02,.0,abs(t.g-.5));a=mix(cA,cB,clamp(v*.75+(t.r-.5)*.25,0.,1.));g=uRg+.05*t2.g;
#elif KIND==13
 wood(u,vec3(.37,.21,.45),dx,dy,a,g,s);
#elif KIND==14
 float id=floor(u.x/10.+.05);vec2 p=vec2(u.x-id*10.,u.y);vec3 r=h3(vec2(id,2.));vec3 pap=vec3(.82,.79,.72);a=pap*(.97+.06*texture2D(tN,p*3.).b);vec2 m=abs(p-.5);if(max(m.x,m.y)<.37){vec4 w=texture2D(tN,p*.35+r.xy);vec2 q=(p-.5)*2.7+(w.rg-.5)*.18;a=mix(vec3(.72,.66,.56),vec3(.8,.77,.7),r.z);float A=smoothstep(.02,.0,length((q-vec2(-.2+.3*r.x,.25-.2*r.y))*vec2(1.,.9))-.46);float B=smoothstep(.02,.0,length((q-vec2(.25*r.z,-.38))*vec2(.72,1.3))-.42);float C=smoothstep(.012,.0,abs(q.y-.6*sin(q.x*2.+r.x*6.)*.5)-.02);
  a=mix(a,mix(vec3(.42,.2,.12),vec3(.2,.24,.22),step(.5,r.y)),A*.92);a=mix(a,mix(vec3(.12,.12,.12),vec3(.5,.36,.2),step(.5,r.x)),B*.9);a=mix(a,vec3(.07),C);a*=.9+.2*w.b;}g=.35;
#endif
}`;
// 방 반사: 큐브맵 두 장을 섞어 부드럽게 바꾸고, 방 크기로 시차를 보정
export const REFL = `
uniform samplerCube uPA,uPB;uniform float uPK;uniform vec3 uAc,uA0,uA1,uBc,uB0,uB1;uniform sampler2D uRT;uniform mat4 uRM;uniform float uRH,uROn;
vec3 par(vec3 d,vec3 p,vec3 c,vec3 lo,vec3 hi){if(hi.x-lo.x<.1)return d;p=clamp(p,lo+.02,hi-.02);vec3 k=max((hi-p)/d,(lo-p)/d);return p+d*min(min(k.x,k.y),k.z)-c;}
vec3 probe(vec3 d,vec3 p,float l){d+=1e-5;return mix(textureLod(uPA,par(d,p,uAc,uA0,uA1),l).rgb,textureLod(uPB,par(d,p,uBc,uB0,uB1),l).rgb,uPK);}
vec3 probeDir(vec3 d,float l){return mix(textureLod(uPA,d,l).rgb,textureLod(uPB,d,l).rgb,uPK);}`;
const PAR = `varying vec2 vFt;varying vec3 vW;varying vec3 vLit;uniform float uSun,uFuzz;uniform sampler2D uCon;vec2 sSl=vec2(0.);float sRg=.5,sOc=1.;\n` + REFL + SURF + `
vec3 toW(vec3 n){return normalize((vec4(n,0.)*viewMatrix).xyz);}
float lum(vec3 c){return dot(c,vec3(.25,.6,.15));}`;
const LIGHT = `{
 vec3 nW=toW(normal),nG=toW(nonPerturbedNormal);vec3 lit=vLit;
#ifdef PROBE_LIT
 lit=probeDir(nG,5.)*1.2+.01;
#endif
 float con=1.;
#ifdef FLOOR
 if(nG.y>.9){float f=vW.y>9.?1.:0.;vec2 q=vec2((vW.x+1.)/104.,(-vW.z+7.)/56.);if(abs(vW.y-f*11.32)<.06&&q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.)con=pow(texture2D(uCon,vec2(q.x,(q.y+f)*.5)).r,1.35);}
#endif
 float sh=clamp(1.+dot(nW-nG,normalize(vec3(.45,.75,-.4)))*1.15,.25,1.8);float nv=saturate(dot(normal,normalize(vViewPosition)));
 vec3 L=lit*sh*sOc*con*(1.+uFuzz*pow(1.-nv,2.5));irradiance+=L*PI;
 vec3 I=normalize(vW-cameraPosition),R=reflect(I,nW);if(dot(R,nG)<0.)R=normalize(R-1.02*dot(R,nG)*nG);
 float lod=sqrt(material.roughness)*6.2;float amb=lum(probeDir(nG,7.))+.004,rel=clamp(lum(lit)*.8/amb,.05,1.35);
 vec3 c=probe(R,vW,lod)*mix(rel,1.,.15);
#ifdef FLOOR
 if(uROn>.5&&nG.y>.9&&abs(vW.y-uRH)<.03){vec4 q=uRM*vec4(vW,1.);vec2 uv=q.xy/q.w;uv+=(nW.xz-nG.xz)*.05;float l=clamp(material.roughness*7.5-.6,0.,5.5);vec2 px=exp2(l)/vec2(textureSize(uRT,0))*.75;vec3 f=textureLod(uRT,uv,l).rgb*.28;f+=.18*(textureLod(uRT,uv+px*vec2(1.,.4),l).rgb+textureLod(uRT,uv+px*vec2(-1.,-.4),l).rgb+textureLod(uRT,uv+px*vec2(-.4,1.),l).rgb+textureLod(uRT,uv+px*vec2(.4,-1.),l).rgb);c=f;}
#endif
 radiance+=c*mix(1.,sOc*con,.6);
#ifdef USE_CLEARCOAT
 clearcoatRadiance+=probe(reflect(I,nG),vW,.6)*mix(rel,1.,.08);
#endif
}`;
const K = { plain: 0, plank: 1, tile: 2, stone: 3, lap: 4, batten: 5, shingle: 6, wall: 7, cloth: 8, pile: 9, concrete: 10, grass: 11, marble: 12, wood: 13, art: 14 };
// 이름: [종류, 색A, 색B, 거칠기, 요철, 배치, 기타]
const TABLE = {
  wall: ['wall', '#ece7de', '#fff', .86, 1], wallTile: ['wall', '#ece9e2', '#f1f0ec', .86, 1, [1]], wallGar: ['wall', '#e2dfd8', '#fff', .9, 1], ceil: ['wall0', '#f2efe9', '#fff', .92, .6], trim: ['plain', '#efece5', 0, .45, 1], white: ['plain', '#ece9e2', 0, .4, 1], cabinet: ['plain', '#e3ded3', 0, .38, 1],
  wood: ['plank', '#d6b68f', '#ad8a65', .3, 1, [.62, 7.2], { floor: 1 }], oak: ['wood', '#cda677', '#a07748', .46, 1], walnut: ['wood', '#94704f', '#5e4029', .42, 1], cedar: ['wood', '#a36a3e', '#6f4022', .5, 1.2], bark: ['wood', '#7a6652', '#3d3126', .9, 2],
  tile: ['tile', '#d6d0c5', '#b9b1a3', .24, 1, [2, 2, .007, 0], { floor: 1 }], tileDark: ['tile', '#6f726f', '#464a4a', .3, 1, [.35, .35, .006, 0]], paver: ['tile', '#b4aca0', '#857d72', .8, 2, [2, 2, .02, 1]], carpet: ['pile', '#d8d0c3', '#b5ab9b', .95, 1, 0, { floor: 1, fuzz: .5 }], concrete: ['concrete', '#b3b0aa', '#8d8a84', .42, 1, [12], { floor: 1 }],
  stone: ['stone', '#b5aa9b', '#7d7468', .9, 1, [1.25, .4]], siding: ['lap', '#ebe8e1', 0, .6, 1, [.5]], batten: ['batten', '#ebe8e1', 0, .6, 1, [1.333]], shake: ['shingle', '#94694a', '#5b3b28', .85, 1, [.5, .55, 0, 1]], roof: ['shingle', '#585957', '#34363a', .92, 1, [.85, .42, 0, 0]], ground: ['grass', '#6b7f3a', '#33481c', .95, 1],
  rug: ['cloth', '#d8cfc0', '#a99c88', .95, 1.5, [.5, 1, .6, 0], { fuzz: .6 }], rug2: ['cloth', '#8e8a80', '#5f5c55', .95, 1.4, [.6, .8, 1, 0], { fuzz: .5 }], fabric: ['cloth', '#a39b8d', '#837a6c', .92, 1, [1.6, .15, 1, 1], { fuzz: .9 }], fabricLt: ['cloth', '#cdc4b4', '#ab9f8c', .92, 1.1, [1.6, .5, 1, .6], { fuzz: .8 }], linen: ['cloth', '#f0ebe1', '#dad2c4', .92, .8, [2.2, 0, .8, 1.3], { fuzz: .6 }], duvet: ['cloth', '#ece6da', '#d5ccbc', .92, .8, [2, 0, .5, 2], { fuzz: .6 }], throw: ['cloth', '#93826d', '#6b5c4a', .95, 1.6, [.9, .7, 1, 1], { fuzz: .9 }], rust: ['cloth', '#a5623c', '#7d4426', .92, 1, [1.7, .1, 1, 1], { fuzz: 1 }], curtain: ['cloth', '#efe9dd', '#d9d0c0', .95, .6, [2, 0, .8, .3], { side: 2, fuzz: .5, lift: 1.25 }], leather: ['plain', '#6b4a33', 0, .5, 2], basket: ['cloth', '#bf9a68', '#83633c', .85, 3, [.45, 0, 1.2, 0]],
  black: ['plain', '#1b1a19', 0, .42, 1], frame: ['plain', '#1d1c1b', 0, .38, 1], blackstone: ['marble', '#26262a', '#55524d', .25, 1], marble: ['marble', '#e9e6e0', '#9a938a', .16, 1], steel: ['plain', '#b9b9b7', 0, .3, 1, 0, { metal: 1 }], copper: ['plain', '#c17a50', 0, .3, 1, 0, { metal: 1 }], porcelain: ['plain', '#f0efeb', 0, .1, .3], ceramic: ['plain', '#e2dacb', 0, .55, 2], jar: ['plain', '#6f7468', 0, .5, 2], fruit: ['plain', '#c98a2b', 0, .45, 2], water: ['plain', '#a9c4c6', 0, .03, 0], mirror: ['plain', '#e8ecec', 0, .02, 0, 0, { metal: 1 }], glassDark: ['plain', '#0c0d0f', 0, .06, 0],
  carWhite: ['plain', '#eeeeec', 0, .5, .2, 0, { coat: 1 }], carGrey: ['plain', '#6d747c', 0, .42, .2, 0, { coat: 1, metal: .35 }], steelCar: ['plain', '#c3cad2', 0, .3, .8, 0, { metal: 1 }], carGlass: ['plain', '#08090b', 0, .05, 0], carTrim: ['plain', '#1c1d1f', 0, .62, 1], carSeam: ['plain', '#17181a', 0, .7, 0], lens: ['plain', '#14161a', 0, .08, 0], tyre: ['plain', '#161616', 0, .85, 2], hub: ['plain', '#2b2d30', 0, .5, 1], wheelCap: ['plain', '#d9dadb', 0, .38, .5], tail: ['plain', '#7d0f0c', 0, .15, 0, 0, { em: '#5a0503' }], amber: ['plain', '#c4531a', 0, .2, 0, 0, { em: '#7a2a06' }], headlight: ['plain', '#fff', 0, .1, 0, 0, { em: '#ffffff', ei: 3 }],
  bookA: ['cloth', '#8f6350', '#74503f', .8, .6, [3, 0, .5, 0]], bookB: ['cloth', '#5b646a', '#474f55', .8, .6, [3, 0, .5, 0]], bookC: ['cloth', '#d9ccb0', '#bfae8c', .8, .6, [3, 0, .5, 0]], bookD: ['cloth', '#8b8a78', '#6f6e5e', .8, .6, [3, 0, .5, 0]], leaf: ['plain', '#4d6a33', 0, .5, 1, 0, { side: 2 }], art: ['art', '#fff', 0, .4, 1], brass: ['plain', '#a5803f', 0, .3, 1, 0, { metal: 1 }], rattan: ['cloth', '#c9a576', '#96713f', .85, 2.5, [.8, 0, 1, 0], { side: 2 }],
};
export class Surfaces {
  constructor(renderer, contact) {
    const [tW, tN, tC] = details(renderer, Math.min(8, renderer.capabilities.getMaxAnisotropy())), blank = new THREE.WebGLCubeRenderTarget(4).texture, z = () => new THREE.Vector3(), one = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); one.needsUpdate = true; this.blank = one;
    this.u = { tW: { value: tW }, tN: { value: tN }, tC: { value: tC }, uCon: { value: contact }, uSun: { value: 1 }, uPA: { value: blank }, uPB: { value: blank }, uPK: { value: 0 }, uAc: { value: z() }, uA0: { value: z() }, uA1: { value: z() }, uBc: { value: z() }, uB0: { value: z() }, uB1: { value: z() }, uRT: { value: one }, uRM: { value: new THREE.Matrix4() }, uRH: { value: 0 }, uROn: { value: 0 }, uGd: { value: one }, uFog: { value: new THREE.Color() } }; this.lawn = LAWN; this.cache = {};
  }
  shadeSun(v) { const c = THREE.ShaderChunk.lights_fragment_begin, k = 'getDirectionalLightInfo( directionalLight, directLight );'; if (!c.includes(k)) throw new Error('햇빛 셰이더 위치 없음'); return c.replaceAll(k, k + ` directLight.color *= ${v};`); }
  get(name, probeLit = false) {
    const id = name + (probeLit ? '*' : ''); if (this.cache[id]) return this.cache[id]; const t = TABLE[name]; if (!t) throw new Error('재질 없음 ' + name); let [kind, a, b, rough, bump, lay, o = {}] = t; const ceil = kind === 'wall0'; if (ceil) kind = 'plain';
    const m = new (o.coat ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial)({ roughness: rough, metalness: o.metal ?? 0, side: o.side ? THREE.DoubleSide : THREE.FrontSide }); m.shadowSide = THREE.DoubleSide; if (o.coat) { m.clearcoat = 1; m.clearcoatRoughness = .04; } if (o.em) { m.emissive = new THREE.Color(o.em); m.emissiveIntensity = o.ei ?? 1; }
    const own = { cA: { value: new THREE.Color(a).multiplyScalar(o.lift ?? 1) }, cB: { value: new THREE.Color(b || a) }, pA: { value: new THREE.Vector4(...(lay || []), ...Array(4 - (lay || []).length).fill(0)) }, uRg: { value: rough }, uBp: { value: bump }, uFuzz: { value: o.fuzz ?? 0 } };
    const def = `#define KIND ${K[kind]}\n${o.floor ? '#define FLOOR\n' : ''}${probeLit ? '#define PROBE_LIT\n' : ''}`;
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, this.u, own);
      s.vertexShader = 'attribute vec3 lit;varying vec2 vFt;varying vec3 vW;varying vec3 vLit;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvFt=uv;vLit=lit;vW=(modelMatrix*vec4(transformed,1.)).xyz;');
      const put = (k, v) => { if (!s.fragmentShader.includes(k)) throw new Error('셰이더 위치 없음 ' + k); s.fragmentShader = s.fragmentShader.replace(k, v); };
      put('void main() {', PAR + '\nvoid main() {'); put('#include <map_fragment>', '{vec3 a=diffuseColor.rgb;sRg=uRg;surf(vFt,vW,a,sRg,sSl,sOc);diffuseColor.rgb=a;}'); put('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(sRg,.02,1.);');
      put('#include <normal_fragment_maps>', `{vec3 e0=dFdx(-vViewPosition),e1=dFdy(-vViewPosition);vec2 t0=dFdx(vFt),t1=dFdy(vFt);float dt=t0.x*t1.y-t1.x*t0.y;if(abs(dt)>1e-12&&dot(sSl,sSl)>0.){float sg=sign(dt);vec3 T=normalize((e0*t1.y-e1*t0.y)*sg),Bt=normalize((e1*t0.x-e0*t1.x)*sg);normal=normalize(normal-T*sSl.x-Bt*sSl.y);}}`);
      put('#include <lights_fragment_maps>', LIGHT); if ([2, 10, 11].includes(K[kind])) put('#include <lights_fragment_begin>', this.shadeSun('gSh')); if (kind === 'grass') put('#include <opaque_fragment>', '#include <opaque_fragment>\n{float ds=length(vViewPosition);gl_FragColor.rgb=mix(gl_FragColor.rgb,uFog,1.-exp(-max(0.,ds-110.)*.0012));}');
      s.fragmentShader = def + s.fragmentShader;
    };
    m.customProgramCacheKey = () => def + (o.coat ? 'c' : '') + (o.side ? 'd' : ''); m.name = name; return this.cache[id] = m;
  }
  glass() { return new THREE.ShaderMaterial({ uniforms: { ...this.u, uTint: { value: .4 } }, side: THREE.DoubleSide, depthWrite: false, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, vertexShader: 'varying vec3 vW;varying vec3 vN;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}', fragmentShader: 'varying vec3 vW;varying vec3 vN;uniform float uTint;' + REFL + 'void main(){vec3 I=normalize(vW-cameraPosition),n=normalize(vN);if(dot(I,n)>0.)n=-n;float f=.05+.95*pow(1.-max(0.,-dot(I,n)),5.);vec3 c=probe(reflect(I,n),vW,.6)*f;gl_FragColor=vec4(c,clamp(uTint+f*.8,0.,1.));}' }); }
}
