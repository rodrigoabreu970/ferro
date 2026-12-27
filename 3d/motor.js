/* Ferro 3D — corpo anatómico, esqueleto e cinemática inversa.
   Malhas: BodyParts3D, © The Database Center for Life Science, CC BY 4.0 (modificadas). */
(()=>{
const T=THREE,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),RAD=Math.PI/180,Qt=()=>new T.Quaternion();
const F3=window.F3={V,RAD};
/* articulações do lado direito em repouso (x negativo = direita da pessoa) */
const J={sh:[-.1605,1.393,-.026],el:[-.213,1.112,-.032],wr:[-.250,.885,.015],mc:[-.262,.80,.036],hip:[-.0873,.889,-.021],kn:[-.078,.452,-.022],an:[-.071,.068,-.024],to:[-.115,.018,.075],sc:[-.022,1.40,.035],
pelvis:[0,.889,-.021],lumb:[0,.987,-.027],tlow:[0,1.148,-.032],chest:[0,1.285,-.055],neck:[0,1.445,-.03],head:[0,1.555,-.025]};
const j=(k,s)=>V(J[k][0]*s,J[k][1],J[k][2]);           // s=1 direita, -1 esquerda
F3.J=J;
const LEN={ua:j('sh',1).distanceTo(j('el',1)),fa:j('el',1).distanceTo(j('wr',1)),th:j('hip',1).distanceTo(j('kn',1)),sn:j('kn',1).distanceTo(j('an',1))};F3.LEN=LEN;
const basis=(y,a)=>{const Y=y.clone().normalize(),X=a.clone().addScaledVector(Y,-a.dot(Y));if(X.lengthSq()<1e-8)X.set(1,0,0).addScaledVector(Y,-Y.x);X.normalize();return new T.Matrix4().makeBasis(X,Y,V().crossVectors(X,Y))};
const between=(y0,a0,y1,a1)=>{const A=basis(y0,a0),B=basis(y1,a1);return Qt().setFromRotationMatrix(B.multiply(A.transpose()))};
const lerp=(a,b,t)=>a+(b-a)*t;
/* mistura dois valores (número, vetor ou objeto) */
/* mãos: 5 dedos × 3 articulações. As poses (aberta, descontraída e pegas por espessura do ferro) foram resolvidas a partir dos ossos. */
const FI=['index','middle','ring','little','thumb'],FB='abcdt',GRP=[.013,.0155,.019,.028];
const restHand=(k,s)=>{const f=FB.indexOf(k[0]),i=+k[1],p=F3.meta.hand.J[FI[f]][f===4?i-1:i];return V(p[0]*s,p[1],p[2])};
const PC={};const handSet=n=>PC[n]||(PC[n]=F3.meta.hand.POS[n].map(q=>new T.Quaternion(...q).normalize()));
const fingers=(cu,r)=>{const sl=(a,b,t)=>a.map((q,i)=>q.clone().slerp(b[i],t));if(cu<=.25)return sl(handSet('flat'),handSet('relax'),Math.max(0,cu)/.25);
  let i=0;while(i<GRP.length-2&&r>GRP[i+1])i++;const k=Math.min(1,Math.max(0,(r-GRP[i])/(GRP[i+1]-GRP[i]))),n=x=>'g'+Math.round(x*1e4),g=sl(handSet(n(GRP[i])),handSet(n(GRP[i+1])),k);return sl(handSet('relax'),g,Math.min(1,(cu-.25)/.75))};
const mix=(a,b,t)=>a===undefined?b:b===undefined?a:typeof a==='number'&&typeof b==='number'?lerp(a,b,t):Array.isArray(a)&&Array.isArray(b)?a.map((x,i)=>mix(x,b[i],t)):t<.5?a:b;
F3.mix=mix;
class Rig{
  constructor(names){this.names=names;this.ix=Object.fromEntries(names.map((n,i)=>[n,i]));this.pos=names.map(()=>V());this.rot=names.map(()=>Qt());
    this.rest=names.map(n=>{const s=n[0]==='R'&&n[1]==='_'?1:n[0]==='L'&&n[1]==='_'?-1:0,k=s?n.slice(2):n;if(s&&/^[abcdt][123]$/.test(k))return restHand(k,s);return s?j({clav:'sc',shH:'sh',uarm:'sh',elH:'el',farm:'el',farmH:'el',farmR:'el',hand:'wr',hipH:'hip',thigh:'hip',knH:'kn',shin:'kn',anH:'an',foot:'an',toe:'to',sw:'sh',uH:'sh'}[k],s):j(k,1)});this.err=0;this.hr=.0155;this.rigid=false;this.hands={};this.feet={}}
  set(n,p,q){const i=this.ix[n];this.pos[i].copy(p);this.rot[i].copy(q)}
  at(n,rest){const i=this.ix[n];return (rest.isVector3?rest.clone():V(...rest)).sub(this.rest[i]).applyQuaternion(this.rot[i]).add(this.pos[i])}
  /* pose: ver movimentos.js */
  solve(P){this.err=0;const rx=(a,b=0,c=0)=>Qt().setFromEuler(new T.Euler(a*RAD,b*RAD,c*RAD,'YXZ'));
    const qP=rx(P.pitch||0,P.yaw||0,P.roll||0),sp=P.sp||[0,0,0],pp=V(...P.p);
    // se um pé apoiado ficar fora de alcance, a bacia aproxima-se (perna esticada, pé no sítio)
    for(let k=0;k<3;k++)for(const s of[1,-1]){const l={...P.leg,...(s>0?P.legR:P.legL)};if(l.th!==undefined||!l.a)continue;const h=j('hip',s).sub(V(...J.pelvis)).applyQuaternion(qP).add(pp),D=this.world(s,l.a).sub(h),L=D.length(),m=(LEN.th+LEN.sn)*.9993;if(L>m)pp.addScaledVector(D,(L-m)/L)}
    this.set('pelvis',pp,qP);
    let q=qP.clone(),prev='pelvis';for(const[n,k]of[['lumb',.36],['tlow',.34],['chest',.3]]){const at=this.at(prev,J[n]);q=q.clone().multiply(rx(sp[0]*k,sp[2]*k,sp[1]*k));this.set(n,at,q);prev=n}
    const nk=P.nk||0;for(const[n,k]of[['neck',.5],['head',.5]]){const at=this.at(prev,J[n]);q=q.clone().multiply(rx(nk*k,(P.look||0)*k,0));this.set(n,at,q);prev=n}
    for(const s of[1,-1]){const S=s>0?'R_':'L_',a={...P.arm,...(s>0?P.armR:P.armL)},l={...P.leg,...(s>0?P.legR:P.legL)};this.arm(S,s,a,P);this.leg(S,s,l)}
    return this}
  world(s,v){return V(-v[0]*s,v[1],v[2])}                 // [fora, cima, frente] -> mundo
  dir(s,th,ph){th*=RAD;ph*=RAD;return V(-Math.sin(th)*Math.sin(ph)*s,-Math.cos(th),Math.sin(th)*Math.cos(ph))}
  arm(S,s,a,P){const chest=this.rot[this.ix.chest],inv=chest.clone().invert();
    const gir=a.gir||[0,0];const T1=this.world(s,a.T||[-1,0,0]).normalize();
    const F0=j('mc',s).sub(j('wr',s)).normalize(),cu=a.cu??1,hr=a.hr||this.hr,kg=Math.min(1,Math.max(0,(cu-.25)/.5)),HD=F3.meta.hand,T0=V(-1,0,0).lerp(V(...HD.TA),kg).normalize().multiply(V(s,1,1)),gc=j('mc',s).add(V(0,.006,.024)).lerp(V(HD.g0[0]*s,HD.g0[1]+HD.gn[1]*hr,HD.g0[2]+HD.gn[2]*hr),kg),gr=gc.clone().sub(j('wr',s));
    const d0=j('el',s).sub(j('sh',s)).normalize(),d1=j('wr',s).sub(j('el',s)).normalize(),h0=V(-1,0,0);
    let up=V(0,-1,0),clavQ=Qt(),sh=V(),el=V(),wr=V(),hQ=Qt(),f=V(),h=V(),G=null;
    const grip=()=>a.g?this.world(s,a.g):a.c?this.at('chest',V(-a.c[0]*s,a.c[1],a.c[2])):a.hd?this.at('head',V(-a.hd[0]*s,a.hd[1],a.hd[2])):a.f2?a.f2(this,s):null;
    const place=()=>{const loc=up.clone().applyQuaternion(inv),elev=Math.acos(Math.max(-1,Math.min(1,-loc.y)))/RAD,lat=-loc.x*s,fw=loc.z; // ritmo escápulo-umeral
      const e=Math.max(0,elev-25)*.17+gir[0],pr=(elev>5?fw*10:0)+gir[1];clavQ=chest.clone().multiply(Qt().setFromEuler(new T.Euler(0,pr*RAD*s,-e*RAD*s,'YZX')));const o=this.at('chest',j('sc',s));this.set(S+'clav',o,clavQ);sh=this.at(S+'clav',j('sh',s))};
    // pegas livres (halteres, puxadores): a mão nunca desvia mais de ~20° do antebraço; numa barra fixa manda a barra
    const lm=this.rigid&&!a.livre?.62:.3,Tc=f=>{const d=f.dot(T1);const lim=lm+(1-lm)*Math.min(1,Math.abs(a.w||0)/20);if(Math.abs(d)<=lim)return T1;const n=T1.clone().addScaledVector(f,-d);if(n.lengthSq()<1e-3){n.set(-s,0,0).addScaledVector(f,s*f.x);if(n.lengthSq()<1e-3)n.set(0,0,1)}return n.normalize().multiplyScalar(Math.sqrt(1-lim*lim)).addScaledVector(f,Math.sign(d)*lim)};
    place();G=grip();
    if(!G){up=this.dir(s,a.th||0,a.ph||0);if(a.loc)up.applyQuaternion(chest);place();let b=this.world(s,a.b||[0,0,1]);if(a.loc)b.applyQuaternion(chest);b.addScaledVector(up,-b.dot(up));if(b.lengthSq()<1e-6)b.set(0,0,1);b.normalize();
      el=sh.clone().addScaledVector(up,LEN.ua);const e=(a.e??5)*RAD;f=up.clone().multiplyScalar(Math.cos(e)).addScaledVector(b,Math.sin(e));wr=el.clone().addScaledVector(f,LEN.fa);h=V().crossVectors(up,b)}
    else{const pole=this.world(s,a.el||[.6,-1,-.2]);if(a.loc)pole.applyQuaternion(chest);wr.copy(G);{const d=G.clone().sub(sh),far=Math.min(1,d.length()/(LEN.ua+LEN.fa));f=G.clone().sub(sh.clone().addScaledVector(pole.clone().normalize(),LEN.ua*(1-far))).normalize()}
      for(let k=0;k<14;k++){hQ=this.handQ(f,Tc(f),F0,T0,a.w||0);wr=G.clone().sub(gr.clone().applyQuaternion(hQ));
        let D=wr.clone().sub(sh),L=D.length(),mx=(LEN.ua+LEN.fa)*.9985;if(L>mx){if(k===13)this.err=Math.max(this.err,L-mx);D.multiplyScalar(mx/L);wr=sh.clone().add(D);L=mx}
        D.divideScalar(L);const c=(LEN.ua**2+L*L-LEN.fa**2)/(2*LEN.ua*L),sn=Math.sqrt(Math.max(0,1-c*c)),p0=pole.clone().addScaledVector(D,-pole.dot(D)).normalize(),p1=V().crossVectors(D,p0),dir=x=>p0.clone().multiplyScalar(Math.cos(x)).addScaledVector(p1,Math.sin(x));
        // o cotovelo roda um pouco à volta do eixo ombro-pulso para o antebraço ficar perpendicular à pega
        let bx=0;const kw=a.T&&this.rigid?Math.max(0,1-Math.abs(a.w||0)/20)*Math.min(1,Math.max(0,(cu-.2)/.25)):0;if(kw>0){const pf=V(0,-1,.6).applyQuaternion(chest).multiplyScalar(.05*kw);const cost=x=>{const u=D.clone().multiplyScalar(c).addScaledVector(dir(x),sn),e=sh.clone().addScaledVector(u,LEN.ua),d=Math.abs(wr.clone().sub(e).normalize().dot(T1)),o=Math.max(0,d-.2);return kw*o*o*3+x*x*.10-dir(x).dot(pf)};let bc=1e9;for(let i=-12;i<=12;i++){const q=cost(i*.075);if(q<bc){bc=q;bx=i*.075}}const h_=.075,l=cost(bx-h_),r=cost(bx+h_),dn=l-2*bc+r;if(dn>1e-9)bx+=Math.max(-.5,Math.min(.5,.5*(l-r)/dn))*h_}
        const p=dir(bx);up=D.clone().multiplyScalar(c).addScaledVector(p,sn);place();el=sh.clone().addScaledVector(up,LEN.ua);f.multiplyScalar(k<12?.45:0).addScaledVector(wr.clone().sub(el).normalize(),1).normalize();h=V().crossVectors(up,p.multiplyScalar(-1))}}
    const uq=between(d0,h0,up,h),fq=between(d1,h0,f,h);if(a.T||G)hQ=this.handQ(f,Tc(f),F0,T0,a.w||0);else hQ=fq.clone();
    // rotação do antebraço (pronação) distribuída
    const ta=T0.clone().applyQuaternion(fq),tb=T0.clone().applyQuaternion(hQ);for(const v of[ta,tb])v.addScaledVector(f,-v.dot(f)).normalize();
    let an=Math.atan2(V().crossVectors(ta,tb).dot(f),ta.dot(tb))/RAD*s;{const c=this.twc?.[s]??-80;/* 0 = supinado, -90 = neutro, -180 = pronado */an-=360*Math.round((an-c)/360)}(this.tw??={})[s]=an;an*=s;
    const tw=k=>Qt().setFromAxisAngle(f,an*k*RAD).multiply(fq);
    const cq=clavQ,sw=Qt().setFromUnitVectors(d0.clone().applyQuaternion(cq),up).multiply(cq);this.set(S+'sw',sh,sw);this.set(S+'uH',sh,sw.clone().slerp(uq,.5));this.set(S+'shH',sh,cq.clone().slerp(sw,.5));this.set(S+'uarm',sh,uq);el=this.at(S+'uarm',j('el',s));this.set(S+'elH',el,uq.clone().slerp(fq,.5));this.set(S+'farm',el,fq);this.set(S+'farmH',el,tw(.5));this.set(S+'farmR',el,tw(1));
    const w=this.at(S+'farm',j('wr',s));this.set(S+'hand',w,hQ);
    const fq15=fingers(cu,hr);for(let f=0;f<5;f++){let q=hQ,pv='hand';for(let i=1;i<4;i++){const l=fq15[f*3+i-1],n=FB[f]+i,at=this.at(S+pv,restHand(n,s));q=q.clone().multiply(s>0?l:new T.Quaternion(l.x,-l.y,-l.z,l.w));this.set(S+n,at,q);pv=n}}
    this.hands[s]={g:this.at(S+'hand',gc),T:T0.clone().applyQuaternion(hQ),F:F0.clone().applyQuaternion(hQ),q:hQ,wr:w,el,sh}}
  handQ(f,T1,F0,T0,w){const F=f.clone().addScaledVector(T1,-f.dot(T1));if(F.lengthSq()<1e-4)F.set(0,-1,.01);F.normalize();const q=between(F0,T0,F,T1);return w?q.multiply(Qt().setFromAxisAngle(V(-1,0,0),w*RAD)):q}
  leg(S,s,l){const hp=this.at('pelvis',j('hip',s)),d0=j('kn',s).sub(j('hip',s)).normalize(),d1=j('an',s).sub(j('kn',s)).normalize(),h0=V(1,0,0);let up,f,h,an;
    const pe=this.rot[0];
    if(l.th!==undefined){up=this.dir(s,l.th,l.ph||0);let b;if(l.b)b=this.world(s,l.b);else{const t=Math.atan2(up.z,-up.y);b=V(0,-Math.sin(t),-Math.cos(t))}if(l.loc){up.applyQuaternion(pe);b.applyQuaternion(pe)}b.addScaledVector(up,-b.dot(up)).normalize();const k=(l.k||0)*RAD;f=up.clone().multiplyScalar(Math.cos(k)).addScaledVector(b,Math.sin(k));h=V().crossVectors(up,b)}
    else{const A=this.world(s,l.a),out=l.out??12,pole=this.world(s,l.kn||[Math.sin(out*RAD),0,Math.cos(out*RAD)]);let D=A.clone().sub(hp),L=D.length(),mx=(LEN.th+LEN.sn)*.9995;if(L>mx){this.err=Math.max(this.err,L-mx);L=mx}D.normalize();const c=(LEN.th**2+L*L-LEN.sn**2)/(2*LEN.th*L),p=pole.addScaledVector(D,-pole.dot(D)).normalize();up=D.clone().multiplyScalar(c).addScaledVector(p,Math.sqrt(Math.max(0,1-c*c)));f=hp.clone().addScaledVector(D,L).sub(hp.clone().addScaledVector(up,LEN.th)).normalize();h=V().crossVectors(up,p.multiplyScalar(-1))}
    const tq=between(d0,h0,up,h),sq=between(d1,h0,f,h);const kn=(this.set(S+'thigh',hp,tq),this.set(S+'hipH',hp,pe.clone().slerp(tq,.5)),this.at(S+'thigh',j('kn',s)));this.set(S+'knH',kn,tq.clone().slerp(sq,.5));this.set(S+'shin',kn,sq);an=this.at(S+'shin',j('an',s));
    // o pé em repouso já aponta ~22° para fora
    const yaw=((l.out??12)-22)*RAD*-s;let fq;fq=Qt().setFromEuler(new T.Euler((l.fp||0)*RAD,yaw,0,'YXZ'));if(l.fq)fq=Qt().setFromEuler(new T.Euler(l.fq[0]*RAD,yaw+(l.fq[1]||0)*RAD*-s,(l.fq[2]||0)*RAD*s,'YXZ'));
    // pé no ar: acompanha a canela (ligeira flexão plantar) em vez de ficar paralelo ao chão
    if(l.fr>0)fq.slerp(sq.clone().multiply(Qt().setFromAxisAngle(V(1,0,0),(l.ft??15)*RAD)),Math.min(1,l.fr));
    this.set(S+'anH',an,sq.clone().slerp(fq,.5));this.set(S+'foot',an,fq);const tp=this.at(S+'foot',j('to',s));this.set(S+'toe',tp,fq.clone().multiply(Qt().setFromAxisAngle(V(1,0,0),-(l.toe||0)*RAD)));this.feet[s]={a:an,q:fq,kn,hp,ball:tp}}
}
F3.Rig=Rig;

/* ---------- malha ---------- */
F3.load=async(url,onp)=>{const r=await fetch((url||'3d/')+'corpo.json');if(!r.ok)throw Error('corpo');let tx;const rd=r.body?.getReader?.();if(rd){const td=new TextDecoder,ch=[];let k=0;for(;;){const{done,value}=await rd.read();if(done)break;ch.push(td.decode(value,{stream:true}));k+=value.length;onp?.(Math.min(1,k/2.15e6))}tx=ch.join('')}else tx=await r.text();
  const meta=JSON.parse(tx),bs=atob(meta.b64),u8=new Uint8Array(bs.length);for(let i=0;i<bs.length;i++)u8[i]=bs.charCodeAt(i);const buf=u8.buffer;delete meta.b64;
  const n=meta.v,b=buf;let o=0;const take=(C,k)=>{const a=new C(b,o,n*k);o+=n*k*C.BYTES_PER_ELEMENT;return a};
  const p=take(Int16Array,3),u=take(Int16Array,1),nr=take(Int8Array,3),ao=take(Uint8Array,1),g=take(Uint8Array,1),bi=take(Uint8Array,4),bw=take(Uint8Array,4);o+=(4-o%4)%4;const I=new(meta.u32?Uint32Array:Uint16Array)(b,o,meta.t*3);
  // lado esquerdo: espelho do direito
  const map=new Int32Array(n).fill(-1);let m=0;for(let i=meta.tm*3;i<I.length;i++)if(map[I[i]]<0)map[I[i]]=n+m++;
  const N=n+m,P=new Float32Array(N*3),NR=new Float32Array(N*3),D=new Float32Array(N*3),SI=new Uint16Array(N*4),SW=new Float32Array(N*4),per=(meta.bones.length-6)/2;
  const put=(i,k,mir)=>{const s=mir?-1:1;P[k*3]=p[i*3]/32000*s;P[k*3+1]=p[i*3+1]/32000+.86;P[k*3+2]=p[i*3+2]/32000;NR[k*3]=nr[i*3]/127*s;NR[k*3+1]=nr[i*3+1]/127;NR[k*3+2]=nr[i*3+2]/127;D[k*3]=g[i];D[k*3+1]=ao[i]/255;D[k*3+2]=u[i]/32000;for(let q=0;q<4;q++){let z=bi[i*4+q];if(mir&&z>=6)z=z<6+per?z+per:z-per;SI[k*4+q]=z;SW[k*4+q]=bw[i*4+q]/255}};
  for(let i=0;i<n;i++){put(i,i,false);if(map[i]>=0)put(i,map[i],true)}
  const ext=I.length-meta.tm*3,IX=new Uint32Array(I.length+ext);IX.set(I);for(let i=0;i<ext;i+=3){const a=meta.tm*3+i;IX[I.length+i]=map[I[a]];IX[I.length+i+1]=map[I[a+2]];IX[I.length+i+2]=map[I[a+1]]}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(P,3));G.setAttribute('normal',new T.BufferAttribute(NR,3));G.setAttribute('dat',new T.BufferAttribute(D,3));G.setAttribute('skinIndex',new T.BufferAttribute(SI,4));G.setAttribute('skinWeight',new T.BufferAttribute(SW,4));G.setIndex(new T.BufferAttribute(IX,1));
  // centro e direção média de cada músculo (lado direito), para as etiquetas
  F3.cent={};meta.groups.forEach((g,i)=>{const c=V(),q=V();let k=0;for(let z=0;z<n;z++)if(D[z*3]===i&&P[z*3]<.002&&D[z*3+1]>.45){c.x+=P[z*3];c.y+=P[z*3+1];c.z+=P[z*3+2];q.x+=NR[z*3];q.y+=NR[z*3+1];q.z+=NR[z*3+2];k++}if(k){c.divideScalar(k);q.normalize();F3.cent[g]={p:c,n:q}}});
  F3.meta=meta;F3.geo=G;return F3};
F3.makeBody=()=>{const G=F3.geo,meta=F3.meta,hl=new Float32Array(48*4),U={uH:{value:hl},uSkin:{value:new T.Color('#c9c2b9').convertSRGBToLinear()},uFib:{value:1}};
  const mat=new T.MeshStandardMaterial({color:new T.Color('#f3eee7').convertSRGBToLinear(),roughness:.46,metalness:0});
  mat.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader='attribute vec3 dat;uniform vec4 uH[48];varying vec4 vH;varying vec3 vD;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvH=uH[int(dat.x+.5)];vD=dat;');
    s.fragmentShader='varying vec4 vH;varying vec3 vD;uniform vec3 uSkin;uniform float uFib;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
float mus=step(.5,vD.x);float fw=fwidth(vD.z*900.);float fi=sin(vD.z*900.+sin(vD.z*2100.)*1.6)*(1.-smoothstep(.6,2.2,fw));
vec3 bas=mix(uSkin*1.04,diffuseColor.rgb,mus);float oc=pow(clamp(vD.y,0.,1.),1.55);bas=mix(bas,vH.rgb,vH.a);bas*=1.+fi*.05*mus*uFib*(1.+vH.a);
bas*=mix(mix(vec3(.30,.27,.29),vH.rgb*.32,vH.a),vec3(1.),oc);diffuseColor.rgb=bas;`)
    .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
float fr=pow(1.-abs(dot(normalize(vViewPosition),normal)),3.);totalEmissiveRadiance+=vec3(.62,.66,.78)*fr*.34*(1.-vH.a)+vH.rgb*vH.a*(.10+fr*.55)*oc;`)};
  const bones=meta.bones.map(()=>{const b=new T.Bone();b.matrixAutoUpdate=false;return b}),rig=new Rig(meta.bones);
  const sk=new T.Skeleton(bones,rig.rest.map(r=>new T.Matrix4().makeTranslation(-r.x,-r.y,-r.z)));
  const mesh=new T.SkinnedMesh(G,mat);mesh.frustumCulled=false;mesh.bind(sk,new T.Matrix4());mesh.castShadow=mesh.receiveShadow=true;
  const one=V(1,1,1);
  return{mesh,rig,U,
    apply(){for(let i=0;i<bones.length;i++)bones[i].matrixWorld.compose(rig.pos[i],rig.rot[i],one)},
    colors(prim,sec,cp='#f5061f',cs='#ff8038'){hl.fill(0);const a=new T.Color(cp).convertSRGBToLinear(),b=new T.Color(cs).convertSRGBToLinear();meta.groups.forEach((g,i)=>{const k=prim.includes(g)?1:sec.includes(g)?2:0;if(k){const c=k===1?a:b;hl.set([c.r,c.g,c.b,k===1?.94:.80],i*4)}})},
    levels(map){hl.fill(0);const c=new T.Color('#f5061f').convertSRGBToLinear();meta.groups.forEach((g,i)=>{const v=map[g]||0;if(v)hl.set([c.r,c.g,c.b,Math.min(.94,v)],i*4)})}}};
})();
