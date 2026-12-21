// Procedural garments as signed-distance fields, ray-marched on the GPU. Units are metres.
export const COMMON = `#version 300 es
precision highp float; precision highp int;
uniform vec2 res; uniform vec2 off; uniform float rot; uniform vec3 cam, look; uniform float fov; uniform int style;
uniform sampler2D T0,T1,T2,T3,T4,T5,T6,T7;
out vec4 O;
float h1(vec3 p){p=fract(p*.3183099+vec3(.71,.113,.419));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return ns(p)*.55+ns(p*2.1+3.1)*.28+ns(p*4.3+7.7)*.17;}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
float ell(vec2 q,vec2 r){float k0=length(q/r),k1=length(q/(r*r));return k0*(k0-1.)/max(k1,1e-3);}
float ell3(vec3 q,vec3 r){float k0=length(q/r),k1=length(q/(r*r));return k0*(k0-1.)/max(k1,1e-3);}
float box2(vec2 p,vec2 b){vec2 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,q.y),0.);}
float box3(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float cap(vec3 p,vec3 a,vec3 b,float r1,float r2,out float h){vec3 pa=p-a,ba=b-a;h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-mix(r1,r2,h);}
float ss(float a,float b,float x){return smoothstep(a,b,x);}
float seg(float y,float y0,float v0,float y1,float v1){return mix(v0,v1,ss(y0,y1,y));}
vec2 U(vec2 a,vec2 b){return a.x<b.x?a:b;}
mat2 R(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
const float PI=3.14159265;
float lapel(vec2 q){float w=.018+.108*ss(1.16,1.41,q.y)+.018*ss(1.41,1.42,q.y)-.62*max(q.y-1.42,0.);return max(max(.004-q.x,q.x-w),max(1.15-q.y,q.y-1.56));}
const vec3 S=vec3(.198,1.43,0.),E=vec3(.300,1.165,-.012),W=vec3(.335,.905,.055);
`;
export const SPEC = {
  bomber: { hem: .955, sleeve: [.092, .083, .064], cuff: 1, rad: `a=seg(y,1.0,.232,1.09,.262);a=mix(a,.246,ss(1.2,1.42,y));b=seg(y,1.0,.150,1.09,.182);b=mix(b,.165,ss(1.2,1.42,y));`, top: 1.555 },
  trench: { hem: .40, sleeve: [.092, .078, .072], cuff: 0, rad: `a=y>1.12?seg(y,1.12,.196,1.32,.244):seg(y,.45,.318,1.12,.196);b=y>1.12?seg(y,1.12,.142,1.32,.166):seg(y,.45,.235,1.12,.142);`, top: 1.555 },
  overshirt: { hem: .835, sleeve: [.092, .082, .066], cuff: 0, rad: `a=seg(y,.85,.262,1.35,.246);b=seg(y,.85,.178,1.35,.166);`, top: 1.555 },
  hoodie: { hem: .905, sleeve: [.094, .088, .070], cuff: 1, rad: `a=seg(y,.95,.228,1.04,.262);a=mix(a,.248,ss(1.2,1.42,y));b=seg(y,.95,.156,1.04,.188);b=mix(b,.168,ss(1.2,1.42,y));`, top: 1.555 },
  silk: { hem: .865, sleeve: [.084, .072, .060], cuff: 0, rad: `a=y>1.12?seg(y,1.12,.208,1.34,.236):seg(y,.87,.242,1.12,.208);b=y>1.12?seg(y,1.12,.146,1.34,.160):seg(y,.87,.176,1.12,.146);`, top: 1.555 },
};
// ids: 1 body 2 sleeve 3 rib 4 metal 5 lining 6 mannequin 7 leather/self belt 8 trouser 9 shoe 10 collar (plain ground)
export function top(t, n, tex) {
  const s = SPEC[t], is = k => t === k;
  const dec = {
    bomber: `s=min(s,box2(R(-.35)*(vec2(ax,y)-vec2(.135,1.10)),vec2(.010,.062)));`,
    trench: `vec2 q=vec2(ax,y);
      s=min(s,lapel(q));
      s2=min(s2,max(max(p.x-.115,-(p.x+.0)),y-1.14)*step(0.,1.14-y)+step(1.14,y)*9.);
      s=min(s,box2(R(-.22)*(q-vec2(.165,.93)),vec2(.022,.078))-.004);`,
    overshirt: `s=min(s,box2(vec2(p.x,y-1.17),vec2(.019,.36)));s2=min(s2,box2(vec2(ax-.122,y-1.265),vec2(.052,.062))-.004);s=min(s,box2(vec2(ax-.122,y-1.325),vec2(.056,.020))-.003);`,
    hoodie: `float kw=.155-.075*ss(1.06,1.18,y);s=min(s,max(ax-kw,abs(y-1.09)-.095));`,
    silk: `s=min(s,box2(vec2(p.x-.012,y-1.18),vec2(.016,.34)));`,
  }[t];
  const buttons = {
    bomber: `m=U(m,vec2(box3(p-vec3(0.,1.215,fz(0.,1.24)+.002),vec3(.0040,.245,.004),.002),4.));m=U(m,vec2(box3(p-vec3(0.,1.425,fz(0.,1.41)+.010),vec3(.006,.022,.003),.002),4.));`,
    trench: `for(int i=0;i<4;i++){float by=i<2?1.32-float(i)*.115:.99-float(i-2)*.15;float bx=.062;m=U(m,vec2(ell3(vec3(ax-bx,y-by,p.z-fz(bx,by)-.012),vec3(.0125,.0125,.006)),4.));}
      float bd=max(dT-.013,abs(y-1.125)-.022);m=U(m,vec2(bd,7.));
      vec3 bq=vec3(p.x+.012,y-1.125,p.z-fz(0.,1.125)-.018);m=U(m,vec2(max(box3(bq,vec3(.030,.030,.006),.004),-box3(bq,vec3(.020,.020,.02),.002)),4.));
      m=U(m,vec2(box3(vec3((p.x-.052)-.05*(1.09-y),y-1.01,p.z-fz(.05,1.02)-.016),vec3(.017,.10,.004),.003),7.));
      vec3 eq=vec3(ax-.150,y-1.512+.30*(ax-.150),p.z);eq.xy=R(.0)*eq.xy;m=U(m,vec2(box3(eq,vec3(.055,.006,.021),.004),10.));m=U(m,vec2(ell3(vec3(ax-.112,y-1.531,p.z),vec3(.008,.006,.008)),4.));`,
    overshirt: `for(int i=0;i<6;i++){float by=1.44-float(i)*.108;m=U(m,vec2(ell3(vec3(p.x,y-by,p.z-fz(0.,by)-.008),vec3(.0095,.0095,.005)),4.));}m=U(m,vec2(ell3(vec3(ax-.122,y-1.316,p.z-fz(.122,1.316)-.010),vec3(.008,.008,.005)),4.));`,
    hoodie: `float hh;float cd=cap(vec3(ax,y,p.z),vec3(.040,1.468,fz(.04,1.468)+.016),vec3(.047,1.315,fz(.047,1.315)+.010),.0042,.0042,hh);m=U(m,vec2(cd,10.));m=U(m,vec2(cap(vec3(ax,y,p.z),vec3(.047,1.315,fz(.047,1.315)+.010),vec3(.0475,1.29,fz(.047,1.29)+.011),.0058,.0058,hh),4.));`,
    silk: `for(int i=0;i<8;i++){float by=1.475-float(i)*.078;m=U(m,vec2(ell3(vec3(p.x-.012,y-by,p.z-fz(.012,by)-.008),vec3(.0085,.0085,.007)),4.));}`,
  }[t];
  const collar = {
    bomber: `{float yy=y+p.z*.42;float r=.094-.10*(yy-1.53);float c=max(abs(length(vec2(p.x,p.z*.98+.012))-r)-.010,max(yy-1.579,1.46-yy));c=max(c,-(max(abs(p.x)-.002-.35*max(yy-1.53,0.),-p.z)));m=U(m,vec2(c-.002,3.));}`,
    trench: `{float yy=y+p.z*.50;float r=.084+.70*(1.590-yy);float lo=1.505+.0*p.z;float c=max(abs(length(vec2(p.x,p.z+.012))-r)-.006,max(yy-1.590,lo-yy));c=max(c,-max(abs(p.x)-.022-1.1*max(1.590-yy,0.),-p.z));m=U(m,vec2(c*.8-.002,10.));float st=max(abs(length(vec2(p.x,p.z+.012))-.088)-.006,max(yy-1.586,1.45-yy));st=max(st,-max(abs(p.x)-.03,-p.z));m=U(m,vec2(st,10.));}`,
    overshirt: `{float yy=y+p.z*.50;float r=.086+.50*(1.592-yy);float c=max(abs(length(vec2(p.x,p.z+.012))-r)-.005,max(yy-1.592,1.512-.020*ss(.03,.10,p.z)-yy));c=max(c,-max(abs(p.x)-.010-.42*max(1.592-yy,0.),-p.z));m=U(m,vec2(c*.8-.002,10.));float st=max(abs(length(vec2(p.x,p.z+.012))-.084)-.005,max(yy-1.592,1.45-yy));st=max(st,-max(abs(p.x)-.012,-p.z));m=U(m,vec2(st,10.));}`,
    hoodie: `{vec3 hq=p-vec3(0.,1.665,-.030);hq.z+=.25*max(-hq.y,0.)*.3;float o=ell3(hq,vec3(.132,.180,.150));o-=.006*(fbm(p*vec3(9.,14.,9.))-.5);float lowr=length(vec2(p.x,p.z+.012))-.125;o=smin(o,max(lowr,abs(y-1.52)-.028),.05);float inr=ell3(hq,vec3(.120,.168,.138));float face=ell3(p-vec3(0.,1.665,.115),vec3(.088,.140,.115));float c=max(max(o,-inr),-face);m=U(m,vec2(c*.8,inr<.002&&o<-.004?5.:10.));}`,
    silk: `{float yy=y+p.z*.40;float r=.084-.05*(yy-1.53);float c=max(abs(length(vec2(p.x,p.z+.012))-r)-.006,max(yy-1.584,1.46-yy));c=max(c,-(max(abs(p.x)-.004-.3*max(yy-1.54,0.),-p.z)));m=U(m,vec2(c-.0015,10.));}`,
  }[t];
  const folds = {
    bomber: `f=.017*(fbm(vec3(p.x*7.,y*4.5+p.x*2.,p.z*7.)+2.)-.5)+.0045*sin(th*26.+4.*ns(p*8.))*ss(1.15,1.02,y)*ss(.985,1.03,y);`,
    trench: `f=.012*(fbm(vec3(p.x*8.,y*4.,p.z*8.)+5.)-.5)+.017*sin(th*8.+2.5*ns(vec3(th*2.,y*2.,1.)))*ss(1.10,.62,y)+.004*sin(th*24.+3.*ns(p*9.))*(1.-ss(.0,.09,abs(y-1.125)));`,
    overshirt: `f=.020*(fbm(vec3(p.x*6.,y*3.6-p.x*1.5,p.z*6.)+9.)-.5)+.005*sin(th*9.+2.*ns(p*5.))*ss(1.25,.9,y);`,
    hoodie: `f=.024*(fbm(vec3(p.x*6.,y*5.+p.x*2.,p.z*6.)+4.)-.5)+.004*sin(th*22.+4.*ns(p*8.))*ss(1.1,.98,y)*ss(.94,.98,y);`,
    silk: `f=.011*(fbm(vec3(p.x*9.,y*4.,p.z*9.)+12.)-.5)+.006*sin(th*10.+2.*ns(p*5.))*ss(1.1,.9,y);`,
  }[t];
  const rib = s.cuff ? 1 : 0;
  return `
vec2 rad${n}(float y){float a,b;${s.rad}return vec2(a,b);}
float fz(float x,float y){vec2 r=rad${n}(y);return r.y*sqrt(max(0.,1.-x*x/(r.x*r.x)));}
void dec${n}(vec3 p,out float s,out float s2){float y=p.y,ax=abs(p.x);s=9.;s2=9.;if(p.z<0.){return;}${dec}}
float tor${n}(vec3 p){float y=p.y,ax=abs(p.x);vec2 r=rad${n}(y);float a=r.x,b=r.y;float th=atan(p.x/a,p.z/b);float f=0.;${folds}
 float s,s2;dec${n}(p,s,s2);f+=.0045*ss(.0025,-.0025,s)+.0028*ss(.0025,-.0025,s2);
 ${rib ? `f*=ss(${(s.hem + .035).toFixed(3)},${(s.hem + .06).toFixed(3)},y);f+=.0016*sin(th*120.)*ss(${(s.hem + .055).toFixed(3)},${(s.hem + .05).toFixed(3)},y);` : ''}
 float d=ell(p.xz,r)-f;float sh=(y-(1.548-.34*max(ax-.075,0.)-1.1*max(ax-.17,0.)*max(ax-.17,0.)-.25*abs(p.z)*abs(p.z)*4.))*.92;return smax(d,sh,.055);}
float slv${n}(vec3 p,out float t){vec3 q=vec3(abs(p.x),p.yz);float a,b;float d1=cap(q,S,E,${s.sleeve[0]},${s.sleeve[1]},a),d2=cap(q,E,W,${s.sleeve[1]},${s.sleeve[2]},b);t=d1<d2?a*.5:.5+b*.5;
 float sd=p.x<0.?3.7:0.;vec3 w=vec3(q.x*5.,q.y*17.-q.x*9.,q.z*7.)+sd;float amp=mix(.010,.019,ss(.25,.5,t)*ss(.78,.55,t));float f=amp*(fbm(w)-.5);
 ${rib ? `float c=ss(.90,.93,t);f*=1.-c;f-=c*.014;f+=.010*ss(.80,.89,t)*(1.-c);f+=c*.0014*sin(atan(q.z-W.z,q.x-W.x)*46.);` : `f+=.0035*(ss(.862,.868,t));`}
 float d=smin(d1,d2,.03)-f;vec3 dir=normalize(W-E);return smax(d,dot(q-W,dir),.008);}
vec2 top${n}(vec3 p){float bb=box3(p-vec3(0.,${((1.86 + s.hem) / 2).toFixed(3)},0.),vec3(.47,${((1.86 - s.hem) / 2 + .02).toFixed(3)},.30),0.);if(bb>.12)return vec2(bb,0.);
 float y=p.y,ax=abs(p.x),t;float dT=tor${n}(p);float dTh=smax(dT,${s.hem}-y,.006);float dS=slv${n}(p,t);
 float id=dS<dT?2.:1.;${rib ? `if(id==2.&&t>.915)id=3.;if(id==1.&&y<${(s.hem + .052).toFixed(3)})id=3.;` : ''}
 float d=smin(dTh,dS,.030);
 float neck=max(length(vec2(p.x,p.z*.95+.012))-.088,1.40-y);if(-neck>d-.0){id=5.;}d=max(d,-neck);
 vec2 m=vec2(d*.72,id);
 ${buttons}
 ${collar}
 return m;}
vec3 uvt${n}(vec3 p){vec2 r=rad${n}(p.y);float k=length(p.xz/r);return vec3(atan(p.x/r.x,p.z/r.y)/(2.*PI)+.5,1.-(p.y+max(0.,1.-k)*.16-${s.hem})/(${(s.top + .06 - s.hem).toFixed(3)}),0.);}
vec3 uvs${n}(vec3 p){float t;slv${n}(p,t);vec3 q=vec3(abs(p.x),p.yz);vec3 c=t<.5?mix(S,E,t*2.):mix(E,W,t*2.-1.);vec3 d=q-c;return vec3(atan(d.x,d.z)/(2.*PI)+.5,t,t);}
#define TT${n} T${tex}
#define TS${n} T${tex + 1}
`.replace(/\bfz\(/g, `fz${n}(`);
}
export const TROUSERS = tex => `
float trs(vec3 p,out vec2 uv){vec3 q=vec3(abs(p.x),p.yz);float y=p.y;float cx=seg(y,.05,.108,.86,.092);float up=ss(.78,.99,y);float rx=seg(y,.05,.082,.80,.101)-.030*up,rz=seg(y,.05,.088,.80,.118)-.02*up;
 vec2 l=vec2(q.x-cx,q.z+.004);float ang=atan(l.x,l.y);float f=.010*(fbm(vec3(l.x*9.,y*5.+(p.x<0.?3.:0.),l.y*9.))-.5)+.006*(fbm(vec3(l.x*8.,y*22.,l.y*8.))-.5)*ss(.22,.06,y);
 f+=.007*exp(-ang*ang*160.)*ss(.98,.80,y);float leg=ell(l,vec2(rx,rz))-f;leg=smax(leg,y-1.0,.05);
 float a=seg(y,.84,.196,1.06,.163),b=seg(y,.84,.132,1.06,.118);float pel=max(smax(ell(q.xz+vec2(0.,.004),vec2(a,b)),.80+q.x*.35-y,.09),y-1.075);float band=ss(1.030,1.032,y);
 pel-=.003*band+.004*(fbm(p*vec3(9.,5.,9.))-.5)*(1.-band);float d=smin(leg,pel,.06);d=smax(d,.055-y,.006);
 float fa=atan(q.x/a,q.z/b);uv=vec2(ang/(2.*PI)+.5,1.-(y-.055)/1.02);return d;}
vec2 trou(vec3 p){float bb=box3(p-vec3(0.,.56,0.),vec3(.23,.54,.17),0.);if(bb>.1)return vec2(bb,0.);vec2 uv;float d=trs(p,uv);float inr=max(ell(p.xz+vec2(0.,.004),vec2(.155,.110)),.99-p.y);float id=-inr>d?5.:8.;d=max(d,-inr);vec2 m=vec2(d*.75,id);
 m=U(m,vec2(ell3(p-vec3(0.,1.052,.120),vec3(.0095,.0095,.006)),4.));
 for(int i=0;i<2;i++){float x=i==0?.075:.145;float z=.118*sqrt(1.-x*x/.0266)+.003;m=U(m,vec2(box3(vec3(abs(p.x)-x,p.y-1.052,p.z-z),vec3(.006,.026,.006),.003),8.5));}return m;}
#define TL T${tex}
`;
export const MANN = `
vec2 mann(vec3 p,float shoes){float bb=box3(p-vec3(0.,.93,0.),vec3(.45,.95,.22),0.);if(bb>.1)return vec2(bb,0.);
 float h;float d=ell3(p-vec3(0.,1.735,.012),vec3(.073,.112,.090));d=smin(d,ell3(p-vec3(0.,1.688,.030),vec3(.050,.066,.062)),.05);d=smin(d,cap(p,vec3(0.,1.66,-.008),vec3(0.,1.45,-.012),.046,.056,h),.03);
 vec3 q=vec3(abs(p.x),p.yz);vec3 dir=normalize(W-E);vec3 c=W+dir*.055;vec3 hq=q-c;hq.xy=R(-.12)*hq.xy;hq.yz=R(.20)*hq.yz;float hand=ell3(hq,vec3(.021,.076,.037));hand=smin(hand,cap(q,W-dir*.05,W+dir*.03,.026,.022,h),.02);hand=smin(hand,cap(q,c+vec3(-.006,.03,.022),c+vec3(-.012,-.028,.046),.010,.008,h),.012);d=min(d,hand);vec2 m=vec2(d*.9,6.);
 if(shoes>.5){vec3 s=q-vec3(.112,.042,.045);float sh=smin(ell3(s,vec3(.047,.050,.130)),cap(s,vec3(0.,0.,-.06),vec3(0.,.12,-.06),.046,.048,h),.04);sh=max(sh,-(p.y-.004));m=U(m,vec2(sh,9.));}return m;}
`;
// Surface shading shared by all scenes
export const matTop = n => `
vec3 matT${n}(vec3 p,float id,vec3 GR,vec3 AC,inout float rough,inout float metal,inout vec3 bump){
 if(id<1.5){vec3 u=uvt${n}(p);vec3 c=pow(textureGrad(TT${n},u.xy,vec2(.0006,0.),vec2(0.,.0006)).rgb,vec3(2.2));float s,s2;dec${n}(p,s,s2);float e=min(abs(s+.0055),abs(s2+.0055));float dash=step(.35,fract((p.x+p.y)*130.));c=mix(c,AC,ss(.0011,.0004,e)*dash*.8*step(min(s,s2),0.));c*=1.-.45*ss(.0022,.0,min(abs(s),abs(s2)));return c;}
 if(id<2.5){vec3 u=uvs${n}(p);vec3 c=pow(textureGrad(TS${n},u.xy,vec2(.0014,0.),vec2(0.,.0014)).rgb,vec3(2.2));float t;float ds=slv${n}(p,t),dt=tor${n}(p);c*=1.-.45*ss(.0035,.0,abs(ds-dt));c*=1.-.5*ss(.004,.0,abs(t-.866))*float(${1});return c;}
 return GR;}
`;
