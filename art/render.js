import { textures, panels } from './motifs.js';
import { COMMON, top, TROUSERS, MANN, matTop } from './shader.js';
import { JOBS } from './jobs.js';
const V = (a) => `vec3(${a.map(x => Number(x).toFixed(4)).join(',')})`;
// ground, stitch accent, lining, belt/leather, sheen(0 cotton..1 silk)
export const MAT = {
  bomber: { gr: [.012, .020, .072], ac: [.72, .50, .18], ln: [.46, .16, .10], lt: [.05, .03, .02], sheen: .35 },
  trench: { gr: [.50, .335, .155], ac: [.80, .66, .42], ln: [.22, .05, .03], cl: [.030, .020, .015], lt: [.030, .020, .015], sheen: .10 },
  overshirt: { gr: [.80, .68, .47], ac: [.45, .12, .06], ln: [.70, .55, .36], lt: [.1, .05, .03], sheen: .08 },
  trousers: { gr: [.010, .009, .008], ac: [.60, .40, .14], ln: [.28, .19, .10], lt: [.010, .009, .008], sheen: .25 },
  hoodie: { gr: [.058, .080, .046], ac: [.70, .55, .32], ln: [.035, .048, .028], lt: [.6, .5, .32], sheen: .02 },
  silk: { gr: [.40, .030, .012], ac: [.80, .56, .20], ln: [.02, .055, .085], cl: [.012, .040, .062], lt: [.3, .02, .01], sheen: .9 },
};
const STY = [ // wall, floor, sky top, sky horizon, dune, key colour, key dir, gobo, ambient
  { w: [.62, .42, .26], f: [.55, .37, .23], s1: [.35, .50, .62], s2: [.98, .78, .52], d: [.72, .42, .20], k: [3.6, 2.75, 1.85], kd: [-.62, .62, .62], gobo: 0, am: [.42, .40, .42] },
  { w: [.36, .075, .045], f: [.24, .06, .035], s1: [.10, .05, .08], s2: [.95, .38, .16], d: [.20, .05, .04], k: [3.6, 2.5, 1.6], kd: [.62, .55, .62], gobo: 1, am: [.34, .28, .30] },
  { w: [.055, .085, .19], f: [.05, .07, .14], s1: [.012, .02, .07], s2: [.16, .20, .42], d: [.03, .045, .11], k: [2.5, 2.35, 2.4], kd: [-.55, .60, .66], gobo: 0, am: [.24, .28, .42] },
  { w: [.80, .74, .64], f: [.70, .64, .55], s1: [.50, .62, .68], s2: [.96, .88, .74], d: [.80, .60, .38], k: [3.0, 2.6, 2.1], kd: [.66, .55, .58], gobo: 1, am: [.42, .41, .42] },
  { w: [.12, .15, .09], f: [.12, .13, .085], s1: [.20, .24, .16], s2: [.86, .70, .40], d: [.22, .20, .10], k: [3.6, 2.9, 1.9], kd: [-.66, .55, .58], gobo: 1, am: [.30, .32, .27] },
];
function build(job) {
  let tex = 0, src = COMMON, maps = '', mats = '', texs = []; const sty = job.set != null ? STY[job.set] : null;
  const needT = job.figs.some(f => f.trousers); let ttex = -1; if (needT) { ttex = tex++; texs.push(['trousers', 0]); src += TROUSERS(ttex); }
  const needM = job.figs.some(f => f.mann); if (needM) src += MANN;
  job.figs.forEach((f, i) => {
    if (f.top) { src += top(f.top, i, tex); texs.push([f.top, 0], [f.top, 1]); tex += 2; src += matTop(i); }
    const m = MAT[f.top || 'trousers'];
    src += `vec3 loc${i}(vec3 p){p-=${V(f.pos || [0, 0, 0])};p.xz=R(${(f.rot || 0).toFixed(3)}+rot)*p.xz;return p;}
vec2 fig${i}(vec3 w){vec3 p=loc${i}(w);vec2 m=vec2(9.,0.);${f.top ? `m=U(m,top${i}(p));` : ''}${f.trousers ? 'm=U(m,trou(p));' : ''}${f.mann ? `m=U(m,mann(p,${f.trousers ? '1.' : '0.'}));` : ''}m.y+=${i}.*20.;return m;}\n`;
    maps += `m=U(m,fig${i}(p));`;
    const mt = MAT.trousers;
    mats += `if(m.y>=${i * 20}.&&m.y<${i * 20 + 20}.){float id=m.y-${i * 20}.;vec3 p=loc${i}(P);sheen=${m.sheen.toFixed(2)};
${f.top ? `if(id<2.5)c=matT${i}(p,id,${V(m.gr)},${V(m.ac)},rough,metal,bump);` : ''}${f.top === 'trench' ? `if(id<1.5&&p.z>0.){float ax=abs(p.x);if(lapel(vec2(ax,p.y))<0.){c=${V([.03, .02, .015])};c=mix(c,vec3(.45,.30,.12),ss(.0012,.0004,abs(lapel(vec2(ax,p.y))+.006))*.8);}}` : ''}
if(id>2.5&&id<3.5){float a=atan(p.x,p.z);c=${V(m.gr)}*(.75+.45*ss(-.3,.5,sin(a*120.)))*1.1;}
if(id>3.9&&id<4.2){c=vec3(.80,.54,.20);metal=1.;rough=.28;}
if(id>4.3&&id<4.7){c=${V(m.ac)}*.85+.04*sin(p.y*900.);sheen=.6;}
if(id>4.8&&id<5.2){c=${V(m.ln)}*(.9+.1*sin(p.y*500.));}
if(id>5.8&&id<6.2){c=vec3(.016,.014,.013);rough=.32;sheen=0.;spec=1.;}
if(id>6.8&&id<7.2){c=${V(m.lt)}*(.92+.08*sin(p.y*1500.));}
if(id>7.8&&id<8.2){vec2 uv;trs(p,uv);c=pow(textureGrad(TL,uv,vec2(.0010,0.),vec2(0.,.0006)).rgb,vec3(2.2));float gold=ss(.10,.25,c.r);rough=mix(.75,.38,gold);metal=gold*.55;c*=1.+gold*.5;c*=1.-.5*ss(.0016,.0,abs(p.y-1.031));if(p.z>0.){c*=1.-.6*ss(.0014,.0,abs(p.x-.004))*ss(.90,.93,p.y);c*=1.-.6*ss(.0014,.0,abs((abs(p.x)-.112)-(1.03-p.y)*.32))*ss(.88,.90,p.y)*ss(1.03,1.028,p.y);}sheen=.25;}
if(id>8.3&&id<8.7){c=${V(mt.gr)};}
if(id>8.8&&id<9.2){c=vec3(.035,.018,.010);rough=.25;spec=1.;}
if(id>9.8){c=${V(m.cl || m.gr)};}
}\n`.replace(/if\(id>7\.8&&id<8\.2\)\{[^\n]*\n/, s => needT ? s : '');
  });
  const arches = job.arches || 1.55;
  if (sty) src += `
float archd(vec2 p,float w,float ys){vec2 q=vec2(abs(p.x),p.y-ys);float d=max(q.x-w,q.y);d=min(d,length(q)-(w-.09));for(int i=0;i<5;i++){float a=float(i)*PI/8.;d=min(d,length(q-vec2(cos(a),sin(a))*(w-.115))-.135);}d=min(d,max(abs(q.x)+ (q.y-w)*.75-.05,max(-q.y,q.y-w-.16)));return d;}
vec2 setm(vec3 p){vec2 m=vec2(p.y,100.);float per=${arches.toFixed(2)};float x=p.x-per*round(p.x/per);
 float ys=1.62,w=.60;float a=archd(vec2(x,p.y),w,ys);float wall=max(abs(p.z+1.35)-.28,-a);
 float fr=max(abs(p.z+1.05)-.045,max(-a+.0,max(abs(x)-per*.5+.055,p.y-2.52)));fr=max(fr,-(a-.055));float fr2=max(abs(p.z+1.05)-.03,abs(a-.016)-.016);
 float b=min(wall,min(fr,fr2));
 b=min(b,max(abs(p.z+1.04)-.10,abs(p.y-2.62)-.035));b=min(b,max(abs(p.z+1.04)-.07,abs(p.y-2.74)-.028));
 float dt=max(abs(p.z+1.04)-.05,max(abs(p.y-2.84)-.045,abs(fract(p.x*7.)-.5)/7.-.035));b=min(b,dt);
 vec3 c=vec3(abs(x)-per*.5,p.y,p.z+.985);float col=length(c.xz)-.052-.006*cos(atan(c.x,c.z)*8.);col=max(col,abs(c.y-1.0)-1.0);
 col=min(col,max(length(c.xz)-.085,abs(c.y-.07)-.07));col=min(col,length(vec2(length(c.xz)-.055,c.y-.175))-.028);col=min(col,length(vec2(length(c.xz)-.050,c.y-1.88))-.026);col=min(col,max(length(c.xz)-.052-.05*ss(1.90,2.02,c.y),abs(c.y-1.97)-.06));col=min(col,box3(c-vec3(0.,2.06,0.),vec3(.10,.035,.10),.006));
 b=min(b,col);m=U(m,vec2(b*.9,101.));
 ${job.plinth === false ? '' : `float pl=max(length(p.xz)-.62,abs(p.y)-.0);`}
 return m;}
vec3 sky(vec3 rd){float y=rd.y;vec3 c=mix(${V(sty.s2)},${V(sty.s1)},ss(-.02,.42,y));vec2 q=vec2(rd.x/max(-rd.z,.2),rd.y/max(-rd.z,.2));
 float sd=length(q-vec2(${(job.sun || [.12, .16]).join(',')}))-.085;c=mix(c,${job.set === 2 ? 'vec3(.95,.92,.80)' : 'vec3(1.25,.98,.62)'},ss(.004,-.004,sd));c+=${V(sty.s2)}*.25*exp(-max(sd,0.)*7.);
 float d1=.035+.035*sin(q.x*3.+1.)+.012*sin(q.x*9.);float d2=-.02+.045*sin(q.x*2.2+4.);c=mix(c,${V(sty.d)}*(1.05+.5*(q.y-d1)*5.),ss(.003,-.003,q.y-d1));c=mix(c,${V(sty.d)}*.68,ss(.003,-.003,q.y-d2));return c;}`;
  src += `
vec2 map(vec3 p){vec2 m=vec2(9.,-1.);${sty ? 'm=setm(p);' : ''}${maps}return m;}
vec3 nor(vec3 p){vec2 e=vec2(.0007,-.0007);return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);}
float shad(vec3 o,vec3 d,float k){float r=1.,t=.008;for(int i=0;i<60;i++){float h=map(o+d*t).x;r=min(r,.5+.5*k*h/t);if(r<0.||t>3.)break;t+=clamp(h,.006,.12);}r=max(r,0.);return r*r*(3.-2.*r);}
float ao(vec3 p,vec3 n){float s=0.,w=1.;for(int i=1;i<6;i++){float h=.012+.030*float(i);s+=(h-map(p+n*h).x)*w;w*=.72;}return clamp(1.-3.2*s,0.,1.);}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
float ggx(vec3 n,vec3 v,vec3 l,float r){vec3 h=normalize(v+l);float a=r*r;a*=a;float nh=max(dot(n,h),0.);float d=nh*nh*(a-1.)+1.;return a/(PI*d*d)*.25;}
void main(){
 vec2 px=(gl_FragCoord.xy+off-.5*res)/res.y;vec3 f=normalize(look-cam),r=normalize(cross(f,vec3(0,1,0))),u=cross(r,f);vec3 rd=normalize(f+(px.x*r+px.y*u)*2.*tan(fov*.5));
 float vg=length(px*vec2(1.1,.9));
 vec3 bg=${sty ? 'sky(rd)' : `mix(vec3(.80,.72,.61),vec3(.56,.475,.375),ss(.05,.95,vg))`};
 float t=${sty ? '0.' : 'max(length(cam-look)-1.,0.)'};vec2 m=vec2(0.,-1.);bool hit=false;
 for(int i=0;i<${sty ? 260 : 200};i++){m=map(cam+rd*t);if(m.x<.0004*max(t*.5,.5)){hit=true;break;}t+=m.x;if(t>14.)break;}
 vec3 col=bg;
 ${sty ? '' : `float gy=(cam+rd*((HEM-.10-cam.y)/rd.y)).x;`}
 if(hit){vec3 P=cam+rd*t,n=nor(P),v=-rd;vec3 c=vec3(.5),bump=vec3(0.);float rough=.7,metal=0.,sheen=0.,spec=.25;
 ${mats}
 if(m.y<99.){float wv=sin(P.x*2600.+P.z*2600.)*sin(P.y*2600.);n=normalize(n+.035*(vec3(ns(P*420.),ns(P*420.+9.),ns(P*420.+19.))-.5)*(1.-metal)*step(spec,.9));c*=.95+.10*ns(P*vec3(300.,900.,300.))*(1.-metal);}
 ${sty ? `if(m.y>99.5&&m.y<100.5){vec2 g=abs(fract(P.xz*1.6)-.5);float j=ss(.485,.497,max(g.x,g.y));c=${V(sty.f)}*(.86+.28*fbm(P*3.))*(1.-.4*j);rough=.35;spec=.5;}
 if(m.y>100.5){c=${V(sty.w)}*(.82+.36*fbm(P*vec3(4.,9.,4.)));c*=.92+.16*ns(P*70.);float jy=abs(fract(P.y*2.6)-.5);c*=1.-.18*ss(.490,.498,jy)*step(P.z,-1.0);n=normalize(n+.10*(vec3(ns(P*60.),ns(P*60.+5.),ns(P*60.+8.))-.5));}` : ''}
 vec3 L=normalize(${sty ? V(sty.kd) : 'vec3(-.55,.62,.72)'}),KC=${sty ? V(sty.k) : 'vec3(2.75,2.55,2.25)'};
 float sh=shad(P+n*.003,L,${sty ? '26.' : '7.'});
 ${sty && sty.gobo ? `{vec3 a=normalize(cross(L,vec3(0,1,0))),b=cross(a,L);vec2 g=vec2(dot(P,a),dot(P,b))*3.1;g=vec2(g.x+g.y,g.x-g.y)*.7;vec2 q=abs(fract(g)-.5);float o=ss(.44,.36,max(q.x,q.y))*(1.-ss(.10,.06,abs(length(q)-.24))*.0);float onfig=m.y<99.?.80:.0;sh*=mix(.12+.88*o,1.,onfig);}` : ''}
 float a=ao(P,n);float nl=max(dot(n,L),0.);vec3 amb=${sty ? V(sty.am) : 'vec3(.62,.60,.60)'};
 vec3 F0=mix(vec3(.04),c,metal);vec3 dif=c*(1.-metal);
 col=dif*KC*(nl*.86+.06)*sh*.62;
 col+=dif*amb*a*(.65+.35*n.y);col+=dif*${sty ? V(sty.w.map(x => x * .7 + .05)) : 'vec3(.34,.30,.24)'}*a*max(-n.y*.5+.5,0.)*.7;
 vec3 L2=normalize(vec3(.85,.25,.45));col+=dif*vec3(.42,.40,.42)*max(dot(n,L2),0.)*a;
 float fr=pow(1.-max(dot(n,v),0.),5.);
 col+=(F0+fr*.2)*KC*ggx(n,v,L,rough)*nl*sh*(spec*2.+metal*2.5);
 vec3 L3=normalize(vec3(.35,.8,.5));col+=(F0)*vec3(2.)*ggx(n,v,L3,rough+.08)*max(dot(n,L3),0.)*a*(spec*2.+metal*2.);
 vec3 rf=reflect(rd,n);col+=metal*c*mix(vec3(.10,.07,.05),vec3(1.1,1.,.85),ss(-.2,.7,rf.y))*a*.9;col+=step(.9,spec)*mix(vec3(.01),vec3(.20,.18,.16),ss(.1,.9,rf.y+rf.x*-.3))*a*(.25+fr);
 col+=sheen*(c*.9+.03)*pow(1.-abs(dot(n,normalize(L+v)))*.6,3.)*nl*sh*.7;col+=sheen*c*pow(1.-max(dot(n,v),0.),2.5)*.9*a;
 col+=c*vec3(1.,.92,.8)*pow(1.-max(dot(n,v),0.),3.)*.35*a*(m.y<99.?1.:0.);
 ${sty ? `float fg=1.-exp(-max(t-3.,0.)*.018);col=mix(col,${V(sty.s2)}*.7,fg);` : ''}
 }
 ${sty ? 'col*=1.-.34*ss(.25,1.05,length(px*vec2(.75,1.)));col=aces(col*.66);' : 'if(hit)col=aces(col*.50);else col=bg*1.12;'}
 col=pow(col,vec3(1./2.2));{float lu=dot(col,vec3(.3,.59,.11));vec3 g=mix(vec3(lu),col,m.y>=0.&&m.y<99.?.74:.84);g*=vec3(1.015,.995,.965);col=mix(g,g*g*(3.-2.*g),.22);}${sty ? '' : `if(!hit)col+= (h1(vec3(gl_FragCoord.xy,1.))-.5)*.008;`}
 O=vec4(col,1.);}`;
  src = src.replace('float gy=(cam+rd*((HEM-.10-cam.y)/rd.y)).x;', '');
  return { src, texs };
}
const cv = document.createElement('canvas'); const gl = cv.getContext('webgl2', { preserveDrawingBuffer: true, antialias: false });
const log = m => fetch('/log', { method: 'POST', body: String(m) });
const texCache = {}; async function img(svg) { const i = new Image(); i.src = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })); await i.decode(); return i; }
async function getTex(k, j) {
  const key = k + j; if (texCache[key]) return texCache[key]; const im = await img(textures[k][j]); const c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight; c.getContext('2d').drawImage(im, 0, 0);
  const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return texCache[key] = t;
}
const progs = {}; const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x) + '\n' + s.split('\n').map((l, i) => i + 1 + ': ' + l).filter((_, i) => (gl.getShaderInfoLog(x).match(/0:(\d+)/g) || []).some(q => +q.slice(2) === i + 1)).join('\n').slice(0, 900)); return x; };
async function render(job) {
  const key = JSON.stringify([job.figs, job.set, job.arches, job.sun]); if (!progs[key]) { const { src, texs } = build(job); const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}')); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, src)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p)); progs[key] = { p, texs }; }
  const { p, texs } = progs[key]; const ssf = job.ss || 2, W = job.w * ssf, H = job.h * ssf; cv.width = W; cv.height = H; gl.viewport(0, 0, W, H); gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(p, 0, 'a'); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  for (const t of texs) await getTex(...t); const u = n => gl.getUniformLocation(p, n); for (let i = 0; i < texs.length; i++) { const t = await getTex(...texs[i]); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(u('T' + i), i); }
  gl.uniform2f(u('res'), W, H); gl.uniform2f(u('off'), 0, 0); gl.uniform1f(u('rot'), (job.rot || 0) * Math.PI / 180); gl.uniform3fv(u('cam'), job.cam); gl.uniform3fv(u('look'), job.look); gl.uniform1f(u('fov'), job.fov * Math.PI / 180);
  gl.enable(gl.SCISSOR_TEST); const T = 480, px = new Uint8Array(4); for (let y = 0; y < H; y += T) for (let x = 0; x < W; x += T) { gl.scissor(x, y, T, T); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.readPixels(x, y, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); } gl.disable(gl.SCISSOR_TEST);
  const o = document.createElement('canvas'); o.width = job.w; o.height = job.h; const c = o.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(cv, 0, 0, job.w, job.h); await save(o, job.name, job.q || .84);
}
async function save(c, name, q) { const type = name.endsWith('.png') ? 'image/png' : name.endsWith('.jpg') ? 'image/jpeg' : 'image/webp'; const b = await new Promise(r => c.toBlob(r, type, q)); await fetch('/save?name=' + name, { method: 'POST', body: b }); }
(async () => {
  try {
    const want = new URLSearchParams(location.search).get('f') || ''; const re = new RegExp(want); let n = 0; const t0 = performance.now();
    for (const [k, s] of Object.entries(panels)) { const name = `art/${k}.webp`; if (!re.test(name)) continue; const im = await img(s); const c = document.createElement('canvas'); c.width = 1000; c.height = 1250; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, 1000, 1250); await save(c, name, .8); n++; }
    for (const j of JOBS) if (re.test(j.name)) { await render(j); n++; }
    await log(`done ${n} in ${((performance.now() - t0) / 1000).toFixed(1)}s`);
  } catch (e) { await log('ERR ' + e.message); }
  await fetch('/done');
})();
