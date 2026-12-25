// Sakura Gardens in 3D. Built from the same engine as Al Habtoor Tower (mk_sk.js); do not edit by hand.
async function tower3d_sk(){if(T3){T3.resize();T3.paint();return T3}
  try{if(!window.THREE){await loadJs('https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js');await loadJs('https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js')}}catch(e){$('t3l').textContent='Could not load the 3D view. Check the internet and try again.';return}
  let SITE;try{if(!SKU.length)await skLoad();SITE=await fetch('area/sk/site.json?v=97').then(r=>r.json())}catch(e){$('t3l').hidden=false;$('t3l').textContent='Sakura Gardens could not be loaded. Check the internet and try again.';return}
  let SKINB=false,SKHYV=null;const SKHY=()=>{try{return !TOUR&&!WALK&&!SUN}catch(e){return true}},SAK=true,UNITS=SKU,prs=a=>{const p=[];for(let i=0;i+1<a.length;i+=2)p.push([a[i],a[i+1]]);return p},PLOT=prs(SITE.plot),HPOS=()=>new THREE.Vector3(-205,158,345),HTGT=()=>new THREE.Vector3(0,8,-10);
  $('t3l').hidden=true;const box=$('t3'),FH=3.8,TOP=11,MOB=innerWidth<700;
  const ren=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'});ren.setPixelRatio(Math.min(devicePixelRatio,MOB?1.75:2));box.prepend(ren.domElement);
  const DETAIL=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),im=x.createImageData(256,256),d=im.data;let q=7;for(let i=0;i<65536;i++){q=q*16807%2147483647;const v=128+(q/2147483647-.5)*170|0;d[i*4]=d[i*4+1]=d[i*4+2]=v;d[i*4+3]=255}x.putImageData(im,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;
    return m=>{m.onBeforeCompile=sh=>{sh.uniforms.detMap={value:t};sh.vertexShader='varying vec3 vWp;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvWp=(modelMatrix*vec4(position,1.)).xyz;');
      sh.fragmentShader='uniform sampler2D detMap;varying vec3 vWp;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n{float dk=1.-smoothstep(14.,75.,distance(vWp,cameraPosition));float dv=texture2D(detMap,vWp.xz*.83).r*.6+texture2D(detMap,vWp.xz*.19+.37).r*.4;diffuseColor.rgb*=mix(1.,.76+.48*dv,dk);}')};return m}})();
  ren.outputEncoding=THREE.sRGBEncoding;ren.toneMapping=THREE.ACESFilmicToneMapping;ren.toneMappingExposure=1.05;ren.shadowMap.type=THREE.PCFSoftShadowMap;
  const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(42,1,8,40000);sc.fog=new THREE.Fog(0x0b1222,3000,11000);
  const ctl=new THREE.OrbitControls(cam,ren.domElement);ctl.target.copy(HTGT());
  const MAPBTN=()=>{ctl.mouseButtons={LEFT:THREE.MOUSE.PAN,MIDDLE:THREE.MOUSE.DOLLY,RIGHT:THREE.MOUSE.ROTATE};ctl.touches={ONE:THREE.TOUCH.PAN,TWO:THREE.TOUCH.DOLLY_ROTATE}};MAPBTN();
  Object.assign(ctl,{screenSpacePanning:false,dampingFactor:.09,panSpeed:1.1,zoomSpeed:1.15,rotateSpeed:.6});cam.position.copy(HPOS());
  ctl.enableDamping=true;ctl.autoRotate=true;ctl.autoRotateSpeed=.45;ctl.minDistance=40;ctl.maxDistance=7000;ctl.maxPolarAngle=Math.PI*.49;
  ren.domElement.addEventListener('pointerdown',()=>{ctl.autoRotate=false;FLY=null;if(SUN&&SUNCAM){SUNCAM=false;ctl.target.copy(HTGT())}if(TOUR)stopTour()});
  const hemi=new THREE.HemisphereLight(0xdfe8ff,0x1a2238,.85);sc.add(hemi);const dl=new THREE.DirectionalLight(0xffffff,.8);dl.position.set(-400,900,300);sc.add(dl);sc.add(dl.target);
  dl.shadow.mapSize.set(MOB?2048:4096,MOB?2048:4096);Object.assign(dl.shadow.camera,{left:-560,right:560,top:560,bottom:-560,near:10,far:9000});dl.shadow.bias=-.0008;dl.shadow.normalBias=2.2;
  // ---- sky dome (colour follows the sun) ----
  const skyU={top:{value:new THREE.Color(0x0b1222)},hor:{value:new THREE.Color(0x1b2a44)},sun:{value:new THREE.Vector3(0,1,0)},glow:{value:new THREE.Color(0xffc477)},gs:{value:0}};
  const sky=new THREE.Mesh(new THREE.SphereGeometry(20000,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:skyU,
    vertexShader:'varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'uniform vec3 top,hor,glow,sun;uniform float gs;varying vec3 vP;void main(){float h=max(vP.y,0.);vec3 c=mix(hor,top,pow(h,.55));float d=max(dot(vP,normalize(sun)),0.);vec3 g=min(glow*gs*(pow(d,14.)*.9+pow(d,3.)*.25),vec3(1.));c=1.-(1.-c)*(1.-g);if(vP.y<0.)c=hor;gl_FragColor=vec4(c,1.);}'}));
  sky.renderOrder=-1;sc.add(sky);
  function S01(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
  const C_DAY=new THREE.Color(0xfff3df),C_MOON=new THREE.Color(0x9fb6ff),C_NH=new THREE.Color(0x8296cc),C_NG=new THREE.Color(0x141b2c),C_RED=new THREE.Color(0xff6a2c);
  const STARS=(()=>{const n=1100,p=new Float32Array(n*3);for(let i=0;i<n;i++){const u=Math.random()*2*Math.PI,v=Math.acos(Math.random()*.97+.03),R=18000;p[i*3]=R*Math.sin(v)*Math.cos(u);p[i*3+1]=R*Math.cos(v);p[i*3+2]=R*Math.sin(v)*Math.sin(u)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));const m=new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:1.8,sizeAttenuation:false,transparent:true,opacity:0,fog:false,depthWrite:false}));m.visible=false;m.frustumCulled=false;sc.add(m);return m})();
  const GLIT=(()=>{const c=document.createElement('canvas');c.width=64;c.height=256;const x=c.getContext('2d'),im=x.createImageData(64,256);for(let j=0;j<256;j++)for(let i=0;i<64;i++){const u=(i-31.5)/31.5,v=1-j/255,a=Math.exp(-u*u*5)*Math.pow(v,1.6)*(.75+.25*Math.sin(j*1.7+i));const k=(j*64+i)*4;im.data[k]=255;im.data[k+1]=214;im.data[k+2]=150;im.data[k+3]=Math.max(0,Math.min(255,a*255))}x.putImageData(im,0,0);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,opacity:0}));m.visible=false;m.renderOrder=2;sc.add(m);return m})();
  const sunDisc=new THREE.Mesh(new THREE.SphereGeometry(110,24,12),new THREE.MeshBasicMaterial({color:0xfff2c8,fog:false}));sunDisc.material.toneMapped=false;{const gc=document.createElement('canvas');gc.width=gc.height=128;const gx=gc.getContext('2d'),gr=gx.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,220,150,.95)');gr.addColorStop(.3,'rgba(255,170,90,.45)');gr.addColorStop(1,'rgba(255,140,60,0)');gx.fillStyle=gr;gx.fillRect(0,0,128,128);const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(gc),depthWrite:false,fog:false,transparent:true,blending:THREE.AdditiveBlending,toneMapped:false}));gl.scale.set(900,900,1);sunDisc.add(gl)}sc.add(sunDisc);
  const tw=new THREE.Group();sc.add(tw);
  // ---- window textures (procedural) ----
  const winTex=(lit,glass)=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle=lit?'#000':glass?'#c9d7e6':'#e9e2d6';x.fillRect(0,0,256,256);
    for(let r=0;r<4;r++)for(let k=0;k<4;k++){const X=k*64+8,Y=r*64+12;if(lit){if(Math.random()<.42){const w=180+Math.random()*75|0;x.fillStyle=`rgb(${w},${w*.82|0},${w*.55|0})`;x.fillRect(X,Y,48,40)}}
      else{const g=x.createLinearGradient(X,Y,X+48,Y+40);g.addColorStop(0,glass?'#5d7896':'#7d8fa3');g.addColorStop(1,glass?'#2f4560':'#56677a');x.fillStyle=g;x.fillRect(X,Y,48,40)}}
    x.fillStyle=lit?'#000':glass?'#c9d7e6':'#e9e2d6';x.fillRect(0,0,6,6);
    const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;t.encoding=lit?THREE.LinearEncoding:THREE.sRGBEncoding;return t};
  const T_DAY=winTex(false,false),T_LIT=winTex(true,false),T_GLASS=winTex(false,true);
  // the towers of the city by day: a neutral curtain wall (glass in bands, floor by floor) and a neutral wall with windows set in it, so that each tower's own colour is what shows
  const faceTex=solid=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle=solid?'#f2f2f0':'#dfe2e5';x.fillRect(0,0,256,256);
    for(let r=0;r<4;r++)for(let k=0;k<4;k++){const X=k*64,Y=r*64,g=x.createLinearGradient(0,Y,0,Y+64);
      if(solid){g.addColorStop(.2,'#5a697c');g.addColorStop(.85,'#263140');x.fillStyle=g;x.fillRect(X+13,Y+14,38,38)}
      else{g.addColorStop(.1,'#cfcfcf');g.addColorStop(.6,'#a2a2a2');g.addColorStop(1,'#7a7a7a');x.fillStyle=g;x.fillRect(X+2,Y+9,60,53)}}
    const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;t.encoding=THREE.sRGBEncoding;return t};
  const T_GLS=faceTex(false),T_STN=faceTex(true);
  // a tower's frame before its glass goes on: floor slabs with the open floors between them (four floors and two bays to every 16 m), columns at the slab edge, the core dimly seen behind
  const T_FRM=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
    for(let r=0;r<4;r++){const Y=r*64,g=x.createLinearGradient(0,Y,0,Y+52);g.addColorStop(0,'#2f3034');g.addColorStop(.25,'#45464a');g.addColorStop(1,'#62615f');x.fillStyle=g;x.fillRect(0,Y,256,52);
      for(let k=0;k<2;k++){const cg=x.createLinearGradient(0,Y,0,Y+52);cg.addColorStop(0,'#5d5c5a');cg.addColorStop(.3,'#86847f');cg.addColorStop(1,'#908e88');x.fillStyle=cg;x.fillRect(k*128+40,Y+8,60,44)}
      for(let k=0;k<2;k++){const cg=x.createLinearGradient(0,Y,0,Y+52);cg.addColorStop(0,'#7f7d78');cg.addColorStop(.3,'#aaa7a1');cg.addColorStop(1,'#b6b3ad');x.fillStyle=cg;x.fillRect(k*128,Y,13,52)}
      x.fillStyle='#c4c1ba';x.fillRect(0,Y+52,256,12);x.fillStyle='#d4d1ca';x.fillRect(0,Y+52,256,2)}
    const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;t.encoding=THREE.sRGBEncoding;return t})();
  // what a facade is multiplied by so that, in daylight and after the picture's tone curve, it shows in the colour asked for (sRGB, 0..1); tx: the surface the colour shows through, in linear light
  const s2l=v=>v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4);
  const ACESF=c=>{const e=.82/.6,r=c[0]*e,g=c[1]*e,b=c[2]*e,f=v=>(v*(v+.0245786)-.000090537)/(v*(.983729*v+.432951)+.238081),R=f(.59719*r+.35458*g+.04823*b),G=f(.076*r+.90834*g+.01566*b),B=f(.0284*r+.13383*g+.83777*b);
    return[1.60475*R-.53108*G-.07367*B,-.10208*R+1.10813*G-.00605*B,-.00327*R-.07276*G+1.07602*B].map(v=>Math.min(1,Math.max(0,v)))};
  const DAYL=[.95,.88,.79],TINT=(rgb,tx)=>{const w=rgb.map(s2l);let d=w.map((v,i)=>v/(DAYL[i]*tx[i]));for(let n=0;n<12;n++){const o=ACESF(d.map((v,i)=>v*DAYL[i]*tx[i]));d=d.map((v,i)=>Math.min(2.4/(tx[i]*DAYL[i]),Math.max(.004,v*(w[i]+.003)/(o[i]+.003))))}return d};
  const txMean=t=>{const c=t.image,d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let r=0,g=0,b=0;for(let i=0;i<d.length;i+=4){r+=s2l(d[i]/255);g+=s2l(d[i+1]/255);b+=s2l(d[i+2]/255)}const n=d.length/4;return[r/n,g/n,b/n]};
  const TXG=txMean(T_GLS),TXS=[242,242,240].map(v=>s2l(v/255)),TXL=[0xe9,0xe2,0xd6].map(v=>s2l(v/255)),P8=a=>a.map(v=>v/255);
  const facTex=()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
    for(let r=0;r<4;r++){const Y=r*64;
      for(let k=0;k<8;k++){const g=x.createLinearGradient(0,Y,0,Y+64),v=Math.random();g.addColorStop(0,`rgb(${26+v*12|0},${64+v*20|0},${158+v*28|0})`);g.addColorStop(.6,`rgb(${14+v*7|0},${39+v*12|0},${116+v*20|0})`);g.addColorStop(1,`rgb(${8+v*4|0},${23+v*7|0},${78+v*12|0})`);x.fillStyle=g;x.fillRect(k*32,Y,32,64)}
      x.fillStyle='rgba(150,180,228,.26)';for(let k=0;k<=8;k++)x.fillRect(k*32,Y,1,64);
      x.fillStyle='rgba(120,158,216,.5)';x.fillRect(0,Y+61,256,3)}
    const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;t.encoding=THREE.sRGBEncoding;return t};
  const T_BLUE=facTex();
  const ENV=(()=>{const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,256);
    g.addColorStop(0,'#3d78c2');g.addColorStop(.42,'#a9cdea');g.addColorStop(.5,'#eef3f6');g.addColorStop(.52,'#b9aa8c');g.addColorStop(1,'#6d6250');x.fillStyle=g;x.fillRect(0,0,512,256);
    x.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<14;i++){x.beginPath();x.ellipse(Math.random()*512,40+Math.random()*60,40+Math.random()*60,6+Math.random()*8,0,0,7);x.fill()}
    const t=new THREE.CanvasTexture(c);t.mapping=THREE.EquirectangularReflectionMapping;t.encoding=THREE.sRGBEncoding;return t})();
  const ENVT=(()=>{const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,128);
    g.addColorStop(0,'#0f3a9a');g.addColorStop(.36,'#2d6fd6');g.addColorStop(.495,'#86b4ee');g.addColorStop(.53,'#31425f');g.addColorStop(1,'#141c2e');x.fillStyle=g;x.fillRect(0,0,256,128);
    const t=new THREE.CanvasTexture(c);t.mapping=THREE.EquirectangularReflectionMapping;t.encoding=THREE.sRGBEncoding;return t})();
  // tinted glass: the colour of each wall is dimmed where it sits back in a notch of the plan (its vertex colour), and so is what it reflects
  const glassMat=(map,col,refl)=>{const m=new THREE.MeshPhongMaterial({map,color:col,shininess:40,specular:0x0b1320,envMap:ENVT,reflectivity:refl,combine:THREE.MixOperation,side:THREE.DoubleSide,vertexColors:true});
    m.onBeforeCompile=sh=>{const k='specularStrength * reflectivity',ch=THREE.ShaderChunk.envmap_fragment;if(ch.indexOf(k)>=0)sh.fragmentShader=sh.fragmentShader.replace('#include <envmap_fragment>',ch.split(k).join(k+' * vColor.r'))};return m};
  const LIN=(r,g,b)=>[Math.pow(r/255,2.2),Math.pow(g/255,2.2),Math.pow(b/255,2.2)];
  // ---- Sakura Gardens, built from the official floor plans: one real floor plate per zone, real unit positions ----
  const ZONE=f=>f<=46?'A':f<=69?'B':f<=75?'C':f===76?'D76':f===77?'D77':f===78?'D78':f<=81?'D79':f===82?'D80':f===83?'D81':'D82';
  const V2=(x,y)=>new THREE.Vector2(x,y),shp=pts=>new THREE.Shape(pts),scl=(pts,k)=>pts.map(p=>p.clone().multiplyScalar(k));
  const ccw=a=>{let s=0;for(let i=0;i<a.length;i++){const p=a[i],q=a[(i+1)%a.length];s+=p.x*q.y-q.x*p.y}return s<0?a.slice().reverse():a};
  const ZP={},ZL={};Object.keys(TG).forEach(k=>{ZP[k]=ccw(TG[k].o.map(p=>V2(p[0],p[1])));ZL[k]=Math.max(...ZP[k].map(p=>Math.abs(p.x)))});
  const rrect=(w,h,r)=>{const a=[];[[w/2-r,h/2-r],[-w/2+r,h/2-r],[-w/2+r,-h/2+r],[w/2-r,-h/2+r]].forEach(([x,y],q)=>{for(let i=0;i<=8;i++){const t=(q+i/8)*Math.PI/2;a.push(V2(x+Math.cos(t)*r,y+Math.sin(t)*r))}});return a};
  const POD=rrect(110,81,14);
  // floors: 8-46 typical, 47 amenity, 48-69, 70 amenity, 71-75, then the crown steps in level by level
  const SEG=[];Object.keys(SITE.bld).forEach(k=>{const B=SITE.bld[k];B.sl.forEach((f,i)=>{const p=ccw(prs(f).map(q=>V2(q[0],-q[1]))),w=B.wl[i]&&B.wl[i].length>5?ccw(prs(B.wl[i]).map(q=>V2(q[0],-q[1]))):null;SEG.push({z:'S',k,a:i,b:i+1,p,w,top:i===B.sl.length-1})})});
  
  const ext=(pts,y0,y1,mat)=>{const m=new THREE.Mesh(new THREE.ExtrudeGeometry(shp(pts),{depth:y1-y0,bevelEnabled:false}),mat);m.rotation.x=-Math.PI/2;m.position.y=y0;return m};
  const shellMat=new THREE.MeshPhongMaterial({color:0x8fb3e6,transparent:true,opacity:.13,depthWrite:false,shininess:90,specular:0xffffff});
  const shell=new THREE.Group(),core=new THREE.Group();tw.add(shell,core);
  const coreMat=new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false});
  SEG.forEach(s=>{shell.add(ext(s.p,s.a*FH,s.b*FH,shellMat));const c=ext(s.p,s.a*FH,s.b*FH,coreMat);c.castShadow=true;core.add(c)});
  // glass walls: one window bay per 2 m, one floor per 4 m
  // how far each corner of a floor plate sits back from the plate's outer line (its convex hull): 0 on the outside, metres deep in a notch
  const hullOf=P=>{const a=P.slice().sort((p,q)=>p.x-q.x||p.y-q.y),cr=(o,p,q)=>(p.x-o.x)*(q.y-o.y)-(p.y-o.y)*(q.x-o.x),lo=[],up=[];
    a.forEach(p=>{while(lo.length>1&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)});a.slice().reverse().forEach(p=>{while(up.length>1&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)});return lo.slice(0,-1).concat(up.slice(0,-1))};
  const inset=P=>{const H=hullOf(P);return P.map(p=>{let d=1e9;for(let i=0;i<H.length;i++){const a=H[i],c=H[(i+1)%H.length],ex=c.x-a.x,ey=c.y-a.y,l2=ex*ex+ey*ey||1,t=Math.max(0,Math.min(1,((p.x-a.x)*ex+(p.y-a.y)*ey)/l2));d=Math.min(d,Math.hypot(p.x-a.x-ex*t,p.y-a.y-ey*t))}return d})};
  const wallGeo=segs=>{const pos=[],uv=[],col=[],idx=[];let b=0;segs.forEach(s=>{const pts=s.p,y0=s.a*FH,y1=s.b*FH,ao=pts.map(()=>1);let L=0;
      for(let i=0;i<pts.length;i++){const j=(i+1)%pts.length,a=pts[i],q=pts[j],l=a.distanceTo(q);if(l<.01)continue;
        pos.push(a.x,y0,-a.y,q.x,y0,-q.y,a.x,y1,-a.y,q.x,y1,-q.y);uv.push(L/16,y0/(4*FH),(L+l)/16,y0/(4*FH),L/16,y1/(4*FH),(L+l)/16,y1/(4*FH));col.push(ao[i],ao[i],ao[i],ao[j],ao[j],ao[j],ao[i],ao[i],ao[i],ao[j],ao[j],ao[j]);idx.push(b,b+1,b+2,b+1,b+3,b+2);b+=4;L+=l}});
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();return g};
  const T_SKF=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');let q=11;const rn=()=>(q=q*16807%2147483647)/2147483647;
    for(let r=0;r<4;r++){const Y=r*64;for(let k=0;k<8;k++){const v=rn(),g=x.createLinearGradient(0,Y,0,Y+64);
        if(v<.07){g.addColorStop(0,'#efe8da');g.addColorStop(1,'#d9d0bf')}       // a white rendered wall panel between the windows
        else{const w=rn();g.addColorStop(0,`rgb(${142+w*26|0},${142+w*24|0},${132+w*22|0})`);g.addColorStop(.5,`rgb(${102+w*18|0},${104+w*18|0},${99+w*16|0})`);g.addColorStop(1,`rgb(${74+w*12|0},${76+w*12|0},${74+w*12|0})`)}
        x.fillStyle=g;x.fillRect(k*32,Y,32,64)}
      x.fillStyle='rgba(243,238,226,.95)';for(let k=0;k<=8;k++)x.fillRect(k*32-1,Y,2,64);
      x.fillStyle='#efe9db';x.fillRect(0,Y,256,6);x.fillStyle='rgba(30,28,24,.45)';x.fillRect(0,Y+6,256,3)}
    const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;t.encoding=THREE.sRGBEncoding;return t})();
  const facade=new THREE.Mesh(wallGeo(SEG.filter(s=>s.w).map(s=>({p:s.w,a:s.a,b:s.b}))),glassMat(T_SKF,0xffffff,.035));facade.castShadow=facade.receiveShadow=true;facade.visible=false;tw.add(facade);
  const roof=new THREE.Group();roof.visible=false;tw.add(roof);
  // white balcony slabs at every floor; their depth swells and narrows up the tower, which gives the wave of the brochure
  const balPos=[],balIdx=[];
  const slabGeo=(()=>{const pos=[],idx=[],col=[],CW=[.9,.88,.84],CB=LIN(74,112,186);let b=0;
    const depth=(z,p,f)=>{const x=p.x,y=p.y,ax=Math.abs(x);
      if(z==='A'||z==='B'){
        if(ax>44)return .45+3.0*Math.max(0,1-Math.pow(y/26,2))*(.55+.45*Math.sin(f/19*2*Math.PI+(x<0?0:1.3)));
        if(ax<13)return .2;
        return .2}
      return ax>ZL[z]-3?1.2:ax<13?.2:.2};
    SEG.filter(s=>false).forEach(s=>{const pts=s.p,n=pts.length,N=pts.map((p,i)=>{const a=pts[(i+n-1)%n],c=pts[(i+1)%n],nx=c.y-a.y,ny=-(c.x-a.x),l=Math.hypot(nx,ny)||1;return[nx/l,ny/l]});
      for(let f=s.a+(s.z==='A'?1:0);f<=s.b;f++){const y=f*FH,base=b;
        const bb=balPos.length/3;for(let i=0;i<n;i++){const p=pts[i],d=depth(s.z,p,f),ox=p.x+N[i][0]*d,oy=p.y+N[i][1]*d;pos.push(p.x,y,-p.y,ox,y,-oy,ox,y-(d>.6?.5:.26),-oy);{const c=d>.6?CW:CB;col.push(c[0],c[1],c[2],c[0],c[1],c[2],c[0],c[1],c[2])}if(f<s.b)balPos.push(ox,y,-oy,ox,y+(d>.6?1.1:.02),-oy)}
        if(f<s.b)for(let i=0;i<n;i++){const a=bb+i*2,c=bb+((i+1)%n)*2;balIdx.push(a,c,a+1,c,c+1,a+1)}
        for(let i=0;i<n;i++){const a=base+i*3,c=base+((i+1)%n)*3;idx.push(a,c,a+1,c,c+1,a+1,a+1,c+1,a+2,c+1,c+2,a+2)}
        b+=n*3}});
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();return g})();
  const slabMat=new THREE.MeshLambertMaterial({color:0xffffff,vertexColors:true,side:THREE.DoubleSide});roof.add(new THREE.Mesh(slabGeo,slabMat));
  // the wave: a rounded column of lighter glass, as wide as the middle bay of the plan, that winds from side to side as it climbs each long face from the podium to the crown
  const WAVEM=new THREE.MeshPhongMaterial({map:(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,64);g.addColorStop(0,'#62a2f4');g.addColorStop(.6,'#3f7fe2');g.addColorStop(1,'#2c62c6');x.fillStyle=g;x.fillRect(0,0,64,64);x.fillStyle='rgba(214,232,255,.5)';x.fillRect(0,60,64,4);x.fillStyle='rgba(200,222,252,.3)';x.fillRect(0,0,1.5,64);
      const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;t.encoding=THREE.sRGBEncoding;return t})(),color:0xffffff,shininess:40,specular:0x14223a,envMap:ENVT,reflectivity:.3,combine:THREE.MixOperation,side:THREE.DoubleSide,emissive:0x9cc0ee,emissiveIntensity:0});
  if(!SAK){{const pos=[],uv=[],idx=[],NS=14,cutY=(P,x,sg)=>{let best=null;for(let i=0;i<P.length;i++){const a=P[i],c=P[(i+1)%P.length];if(a.x===c.x||(a.x-x)*(c.x-x)>0)continue;const y=a.y+(c.y-a.y)*(x-a.x)/(c.x-a.x);if(best===null||sg*y>sg*best)best=y}return best};
    [1,-1].forEach(sg=>{const HW=sg>0?10.4:8;let prev=-1;for(let f=8;f<=86;f+=.5){const PS=[...new Set([f-1.2,f,f+.7].map(q=>ZONE(Math.max(8,Math.min(86,Math.floor(q))))))].map(z=>ZP[z]),far=x=>{let m=null;PS.forEach(P=>{const y=cutY(P,x,sg);if(y!==null&&(m===null||sg*y>sg*m))m=y});return m},ph=(f-8)/22*2*Math.PI+(sg>0?0:Math.PI),cx=3.8*Math.sin(ph),yA=far(0);if(yA===null||sg*yA<4){prev=-1;continue}
        const out=1.1+.9*Math.sin(ph*.5+1),row=pos.length/3;for(let k=0;k<=NS;k++){const e=k/NS*2-1,xk=cx+e*HW,yo=far(xk),arc=sg*yA+out-6.4*(1-Math.cos(e*Math.PI/2)),y=Math.max(arc,yo===null?-1e9:sg*yo+.35);pos.push(xk,f*FH,-sg*y);uv.push(k/NS*5,f)}
        if(prev>=0)for(let k=0;k<NS;k++){const a=prev+k,c=row+k;idx.push(a,a+1,c,a+1,c+1,c)}prev=row}});
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();const m=new THREE.Mesh(g,WAVEM);m.castShadow=true;roof.add(m)}}
  {const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(balPos,3));g.setIndex(balIdx);g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshPhongMaterial({color:0xcfe6f5,transparent:true,opacity:.3,shininess:120,specular:0xffffff,side:THREE.DoubleSide,depthWrite:false}));m.renderOrder=2;roof.add(m)}
  const tflat=(pts,y,col,sh=30)=>{const m=new THREE.Mesh(new THREE.ShapeGeometry(shp(pts)),new THREE.MeshPhongMaterial({color:col,shininess:sh}));m.rotation.x=-Math.PI/2;m.position.y=y;m.receiveShadow=true;roof.add(m);return m};
  const pool=(x0,x1,y0,y1,h)=>{tflat([V2(x0,y0),V2(x1,y0),V2(x1,y1),V2(x0,y1)],h+.3,0x2a9bd4,120);tflat([V2(-x1,y0),V2(-x0,y0),V2(-x0,y1),V2(-x1,y1)],h+.3,0x2a9bd4,120)};
  
  // podium: dark bronze fins, with the pool deck on level 8
  const T_POD=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#3a3632';x.fillRect(0,0,256,256);
    for(let k=0;k<4;k++){const X=k*64;x.fillStyle=k%2?'#8d857b':'#9c9489';x.beginPath();x.moveTo(X+6,256);x.lineTo(X+30,20);x.lineTo(X+38,20);x.lineTo(X+58,256);x.closePath();x.fill();
      x.fillStyle='#b9b0a2';x.beginPath();x.moveTo(X+30,20);x.lineTo(X+34,6);x.lineTo(X+38,20);x.closePath();x.fill()}
    x.fillStyle='#2a2724';x.fillRect(0,0,256,5);x.fillStyle='#4a443d';x.fillRect(0,236,256,20);
    const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1/26,1/32);t.anisotropy=8;t.encoding=THREE.sRGBEncoding;return t})();
  if(!SAK){{const pod=ext(POD,0,32,new THREE.MeshPhongMaterial({map:T_POD,color:0xffffff,shininess:25}));pod.castShadow=pod.receiveShadow=true;roof.add(pod);
   tflat(POD,32.06,0xd6cfc0);const ring=shp(scl(POD,.97));ring.holes.push(new THREE.Path(scl(POD,.9)));
   const m=new THREE.Mesh(new THREE.ShapeGeometry(ring),new THREE.MeshPhongMaterial({color:0x2a9bd4,shininess:120}));m.rotation.x=-Math.PI/2;m.position.y=32.4;roof.add(m)}}
  // the amenity floors (47 and 70): recessed glass that glows at night, pool decks on the terraces around them
  const gapMat=new THREE.MeshPhongMaterial({map:(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#8f9299';x.fillRect(0,0,64,64);for(let k=0;k<8;k++){x.fillStyle=k%2?'#a9acb2':'#74777e';x.fillRect(k*8,0,5,64)}x.fillStyle='#5d6068';x.fillRect(0,0,64,5);x.fillRect(0,58,64,6);
      const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(.5,.25);t.anisotropy=8;t.encoding=THREE.sRGBEncoding;return t})(),color:0xffffff,emissive:0xffd9a0,emissiveIntensity:0,shininess:60,specular:0x555a66});
  SEG.filter(s=>s.gap).forEach(s=>roof.add(ext(s.p,s.a*FH,s.b*FH,gapMat)));
  if(!SAK){pool(42.2,45.8,-15,15,188);if(!SAK){}pool(40.6,45.8,-16,16,280);if(!SAK){}pool(36.2,38.9,-7,19,308);if(!SAK){}pool(32.3,34.8,-4,21,332);}
  // the crown: two glass vaults over the top floors
  const VAULTM=new THREE.MeshPhongMaterial({map:(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,64,64);g.addColorStop(0,'#3f7fe0');g.addColorStop(1,'#2458b8');x.fillStyle=g;x.fillRect(0,0,64,64);x.strokeStyle='rgba(206,226,255,.6)';x.lineWidth=2;x.strokeRect(0,0,64,64);
      const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(.5,.5);t.anisotropy=8;t.encoding=THREE.sRGBEncoding;return t})(),color:0xffffff,shininess:40,specular:0x14223a,envMap:ENVT,reflectivity:.32,combine:THREE.MixOperation});
  const vault=(hw,y0,y1,base,rise)=>{const s=new THREE.Shape();s.moveTo(-hw,0);for(let i=0;i<=28;i++){const t=Math.PI*(1-i/28);s.lineTo(Math.cos(t)*hw,Math.sin(t)*rise)}s.lineTo(-hw,0);
    const m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:y1-y0,bevelEnabled:false}),VAULTM);m.position.set(0,base,-y1);m.castShadow=true;roof.add(m)};
  if(!SAK){vault(29.7,-7.5,21.5,344,6);if(!SAK){}vault(13.6,-16,28.4,344,8.6);}
  if(!SAK){{const AX=40.7,AY0=304,AB=47.6,AN=3.3,arch=x=>AY0+AB*Math.pow(Math.max(0,1-Math.pow(Math.abs(x)/AX,AN)),1/AN),FM=new THREE.MeshLambertMaterial({color:0xe6ebf3}),G=[];
    const bar=(a,c,r)=>{const d=c.clone().sub(a),g=new THREE.CylinderGeometry(r,r,d.length(),5,1,true);g.applyMatrix4(new THREE.Matrix4().compose(a.clone().add(c).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize()),new THREE.Vector3(1,1,1)));G.push(g)};
    const XS=[];for(let i=0;i<=44;i++){const t=i/44*Math.PI;XS.push(-AX*Math.cos(t))}
    [-10.6,-3.6,3.4,10.4,17.4].forEach(d=>{for(let i=0;i<44;i++)bar(new THREE.Vector3(XS[i],arch(XS[i]),-d),new THREE.Vector3(XS[i+1],arch(XS[i+1]),-d),.2)});
    [0,4,8,12,16,20,24,28,32,36,40,44].forEach(i=>bar(new THREE.Vector3(XS[i],arch(XS[i]),10.6),new THREE.Vector3(XS[i],arch(XS[i]),-17.4),.14));
    const mg=(()=>{let n=0,ni=0;G.forEach(g=>{n+=g.attributes.position.count;ni+=g.index.count});const p=new Float32Array(n*3),nr=new Float32Array(n*3),ix=new Uint32Array(ni);let o=0,oi=0;G.forEach(g=>{p.set(g.attributes.position.array,o*3);nr.set(g.attributes.normal.array,o*3);for(let k=0;k<g.index.count;k++)ix[oi+k]=g.index.array[k]+o;o+=g.attributes.position.count;oi+=g.index.count;g.dispose()});
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(nr,3));g.setIndex(new THREE.BufferAttribute(ix,1));return g})();
    const m=new THREE.Mesh(mg,FM);m.castShadow=true;roof.add(m)}}
  // the name on the amenity band, on both long sides
  if(!SAK){{const c=document.createElement('canvas');c.width=1024;c.height=128;const x=c.getContext('2d');x.fillStyle='#fff';x.font='600 92px Georgia,"Times New Roman",serif';x.textAlign='center';x.textBaseline='middle';
   try{x.letterSpacing='14px'}catch(e){}x.fillText('AL HABTOOR',512,68);const t=new THREE.CanvasTexture(c);t.anisotropy=8;
   [[25.9,Math.PI],[-14.6,0]].forEach(([y,r])=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(26,3.25),new THREE.MeshBasicMaterial({map:t,transparent:true,fog:false}));m.position.set(0,190,-y+(r?-.25:.25));m.rotation.y=r;roof.add(m)})}}
  const lp=[];SEG.forEach(s=>{if(s.gap)return;for(let f=s.a;f<=s.b;f+=s.st||1){const y=f*FH;for(let i=0;i<s.p.length;i++){const a=s.p[i],b=s.p[(i+1)%s.p.length];lp.push(a.x,y,-a.y,b.x,y,-b.y)}}});
  const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(lp,3));const lines=new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:0x9fb6dc,transparent:true,opacity:.16}));tw.add(lines);
  const slabs=SEG.filter(s=>s.gap).map(s=>{const m=ext(s.p,s.a*FH,s.b*FH,new THREE.MeshPhongMaterial({color:0x3fa7c9,transparent:true,opacity:.5}));tw.add(m);return m});
  const geoS={},ug=(z,k)=>{const key=z+k;if(!(key in geoS)){const p=TG[z].s[k];geoS[key]=p?new THREE.ExtrudeGeometry(shp(p.map(q=>V2(q[0],q[1]))),{depth:FH*.78,bevelEnabled:false}):null}return geoS[key]};
  const COL={available:0x2ecc8a,reserved:0xf0a83c,notready:0x7d8aa5},meshes=[];
  {const UM={};UNITS.forEach(u=>UM[u.u]=u);SITE.units.forEach(a=>{const u=UM[a[0]];if(!u)return;const g=new THREE.ExtrudeGeometry(shp(prs(a[3]).map(q=>V2(q[0],-q[1]))),{depth:FH*.78,bevelEnabled:false}),m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:0xffffff,emissive:0x000000}));
      m.rotation.x=-Math.PI/2;m.position.y=a[2]*FH+FH*.08;m.userData.u=u;u.fx=[a[4],a[5],a[6],a[7],a[10]||7];tw.add(m);meshes.push(m)})}
  const mergeG=gs=>{const pos=[],nor=[];gs.forEach(g=>{const n=g.index?g.toNonIndexed():g;for(const v of n.attributes.position.array)pos.push(v);for(const v of n.attributes.normal.array)nor.push(v)});const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));o.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));return o};
  const G_PERSON=mergeG([new THREE.CylinderGeometry(.15,.12,.86,6).translate(0,.43,0),new THREE.CylinderGeometry(.17,.21,.62,6).translate(0,1.17,0),new THREE.SphereGeometry(.13,6,5).translate(0,1.63,0)]),PCOL=[0xffffff,0xf2e9d8,0x1f3a5f,0xc0392b,0x2a9d8f,0x3a3a3a,0xe9c46a,0x8ecae6];
  const G_BODY=mergeG([new THREE.CylinderGeometry(.15,.12,.86,6).translate(0,.43,0),new THREE.CylinderGeometry(.17,.21,.62,6).translate(0,1.17,0),new THREE.CylinderGeometry(.05,.045,.58,5).translate(0,1.15,.25),new THREE.CylinderGeometry(.05,.045,.58,5).translate(0,1.15,-.25)]),
    G_HEAD=mergeG([new THREE.SphereGeometry(.115,8,6).translate(0,1.63,0),new THREE.CylinderGeometry(.05,.06,.1,6).translate(0,1.5,0)]),SKIN=[0xe6bd98,0xd3a37c,0xb98560,0x9a6a48,0xf0cdaa],PCOL2=[0xf4f1ea,0xf4f1ea,0xe9e2d2,0x26364f,0x7a3b3b,0x3f6f6a,0x2f2f33,0xb99a5b,0x9db7c9,0x14161a,0x5d6b7a];
  // ======== the real setting (OpenStreetMap geometry): a frame laid along Sheikh Zayed Road. t runs along the north-bound carriageway from the start of its bridge over the canal; lat is the distance across it (positive away from the tower) ========
  const SZF=(()=>{const O=[-14,-176],d=[453,-540],l=Math.hypot(d[0],d[1]),u=[d[0]/l,d[1]/l],w=[u[1],-u[0]],sm=k=>{k=Math.max(0,Math.min(1,k));return k*k*k*(k*(k*6-15)+10)},HD=9.6;
    return{O,u,w,HD,T:(x,z)=>(x-O[0])*u[0]+(z-O[1])*u[1],LAT:(x,z)=>(x-O[0])*w[0]+(z-O[1])*w[1],P:(t,lat)=>[O[0]+u[0]*t+w[0]*lat,O[1]+u[1]*t+w[1]*lat],
      // the road climbs to its bridge over the canal (8.5 m clear above the water, as built) and comes back down
      H:t=>HD*Math.min(sm((t+110)/240),sm((810-t)/240))}})();
  // the ways on foot, on the real pavements and paths (OpenStreetMap): [t, lat] in that frame; the tower's own centre is at t -125.8, lat -123.9
  const FPY=1.08+SZF.HD+.18,WAYS=(()=>{const X=a=>a.map(q=>SZF.P(q[0],q[1])),out=[[-82.8,-123.9],[-81.2,-116],[-81,-94],[-81,-72],[-80.9,-65.7],[-78.8,-63.9],[-73.6,-63.9],[-69.8,-64.2],[-60,-63.3],[-40,-63.5],[0,-63.5],[40,-63.5],[80,-63.5],[115,-63.5],[138,-63.5],[146,-62.5],[151,-57],[152.2,-48]];
    return{n0:out.length,metro:X([...out,[151,-36],[150.2,-30.5],[150,-25.2],[150.7,-21.6],[155,-20.5],[190,-20.5],[240,-20.5],[290,-20.5],[340,-20.5],[385,-20.5],[399.5,-20.5],[403.3,-21.6],[404,-25.2],[404.4,-30],[407,-34.5],[415,-37],[424,-39.5],[433,-43.5],[446,-44.5],[500,-44.5],[600,-44.5],[700,-44.5],[800,-44.5],[900,-44.5],[975,-44.5],[1000,-45.5],[1012,-46],[1030,-45],[1043,-44.2],[1050,-43.6]]),
      canal:X([...out,[154,-40],[160,-32],[168,-29.3],[176,-28.6],[180,-22],[180.6,-10],[180.3,2],[181,11],[184,17],[190,19.4],[200,19.5],[211,18.5],[220,16],[226,11.5]]).concat([[146,-350],[167,-342],[195,-333],[212,-324],[228,-314],[245,-304],[260,-292],[284,-275],[306,-257],[328,-238],[350,-219],[378,-194],[405,-169],[420,-154]]),
      LIFT:[SZF.P(150,-25.2),SZF.P(404,-25.2)]}})();
  // the banks of the canal near the tower, as surveyed (OpenStreetMap): the south bank west to east, the north bank east to west, so the water is on the left of each. The promenade stands 1.4 m above the water
  const BANK=[[-159,-386,-89,-391,-23,-391,20,-387,65,-383,117,-377,184,-346,256,-303,341,-233,398,-180,458,-126,505,-92,554,-63,589,-46,636,-26,663,-17,687,-11],
    [681,-148,644,-166,611,-183,584,-199,550,-222,528,-238,501,-257,455,-293,421,-323,377,-362,341,-387,301,-410,268,-428,237,-442,199,-455,155,-467,135,-473,83,-478,30,-484,-58,-485]],PRW=15,PRH=1.4;
  const PROMH=(x,z)=>{let bd=1e9;for(const a of BANK)for(let i=0;i+3<a.length;i+=2){const x1=a[i],z1=a[i+1],dx=a[i+2]-x1,dz=a[i+3]-z1,k=Math.max(0,Math.min(1,((x-x1)*dx+(z-z1)*dz)/(dx*dx+dz*dz))),d=Math.hypot(x1+dx*k-x,z1+dz*k-z);if(d<bd)bd=d}return bd<PRW?PRH:bd<PRW+6?PRH*(PRW+6-bd)/6:0};
  // points set out along a line at a regular spacing, off to one side: [x, z, direction]
  const along=(a,step,off,s0)=>{const o=[];let acc=s0===undefined?step/2:s0;for(let i=0;i+3<a.length;i+=2){const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],l=Math.hypot(dx,dz)||1;while(acc<l){o.push([a[i]+dx*acc/l+dz/l*off,a[i+1]+dz*acc/l-dx/l*off,Math.atan2(-dz,dx)]);acc+=step}acc-=l}return o};
  const YS=12.3,NIGHTM=[[WAVEM,0,.32],[gapMat,0,.55]],NIGHTL=[];   // the level of the metro's track bed; and the materials that light up at night: [material, by day, by night]
  // a shape swept along a line. secs: [x, z, y] points; prof(i): the cross-section there as [across, up, u], going round with the outside on the left
  const sweep=(secs,prof,vs)=>{const pos=[],uv=[],idx=[],N=secs.length;let s=0,n=0;secs.forEach((c,i)=>{const a=secs[Math.max(0,i-1)],b=secs[Math.min(N-1,i+1)];let d1x=c[0]-a[0],d1z=c[1]-a[1],d2x=b[0]-c[0],d2z=b[1]-c[1];if(!i){d1x=d2x;d1z=d2z}if(i===N-1){d2x=d1x;d2z=d1z}
      const l1=Math.hypot(d1x,d1z)||1,l2=Math.hypot(d2x,d2z)||1,ax=d1z/l1,az=-d1x/l1;let nx=ax+d2z/l2,nz=az-d2x/l2;const l=Math.hypot(nx,nz)||1;nx/=l;nz/=l;const k=1/Math.max(.5,nx*ax+nz*az),pr=prof(i);n=pr.length;
      if(i)s+=Math.hypot(c[0]-secs[i-1][0],c[1]-secs[i-1][1]);pr.forEach(q=>{pos.push(c[0]+nx*k*q[0],c[2]+q[1],c[1]+nz*k*q[0]);uv.push(q[2],s/vs)})});
    for(let i=0;i<N-1;i++)for(let j=0;j<n-1;j++){const a=i*n+j,b=a+n;idx.push(a,b,a+1,a+1,b,b+1)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g};
  const mergeUV=gs=>{const pos=[],nor=[],uv=[];gs.forEach(g0=>{const g=g0.index?g0.toNonIndexed():g0;for(const v of g.attributes.position.array)pos.push(v);for(const v of g.attributes.normal.array)nor.push(v);for(const v of g.attributes.uv.array)uv.push(v)});const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));o.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));o.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));return o};
  // ---- vehicles with real shapes: saloon, 4x4, taxi, van and bus. Only the bodywork takes the car's own colour; glass, tyres and lamps keep theirs, and the lamps glow at night ----
  const paintMat=()=>{const m=new THREE.MeshLambertMaterial({vertexColors:true,emissive:0xffffff,emissiveIntensity:.12});m.onBeforeCompile=sh=>{
      sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float paint;attribute float glow;varying float vGlow;').replace('#include <color_vertex>','vColor=color;\n#ifdef USE_INSTANCING_COLOR\nvColor*=mix(vec3(1.0),instanceColor,paint);\n#endif\nvGlow=glow;');
      sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying float vGlow;').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance*=vGlow*vColor;')};return m};
  const VEH=(()=>{const part=(g0,col,paint,glow)=>{const g=g0.index?g0.toNonIndexed():g0,n=g.attributes.position.count,c=new Float32Array(n*3),pa=new Float32Array(n),gl=new Float32Array(n);for(let i=0;i<n;i++){c[3*i]=col[0];c[3*i+1]=col[1];c[3*i+2]=col[2];pa[i]=paint;gl[i]=glow||0}
      g.setAttribute('color',new THREE.BufferAttribute(c,3));g.setAttribute('paint',new THREE.BufferAttribute(pa,1));g.setAttribute('glow',new THREE.BufferAttribute(gl,1));return g};
    const join=gs=>{const K={position:3,normal:3,color:3,paint:1,glow:1},A={};for(const k in K)A[k]=[];gs.forEach(g=>{for(const k in K){const a=g.attributes[k].array;for(let i=0;i<a.length;i++)A[k].push(a[i])}});const o=new THREE.BufferGeometry();for(const k in K)o.setAttribute(k,new THREE.Float32BufferAttribute(A[k],K[k]));return o};
    const ext=(pts,w,bv)=>{const sh=new THREE.Shape();pts.forEach((q,i)=>i?sh.lineTo(q[0],q[1]):sh.moveTo(q[0],q[1]));sh.closePath();const b=MOB?0:bv||0;return b?new THREE.ExtrudeGeometry(sh,{depth:w-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b*.7,bevelOffset:-b*.7,bevelSegments:2}).translate(0,0,-(w-2*b)/2):new THREE.ExtrudeGeometry(sh,{depth:w,bevelEnabled:false}).translate(0,0,-w/2)};
    const DKP=[.1,.1,.11],trim=(xs,r,w,xf,xr,yb,cab)=>MOB?[]:[...xs.map(x=>part(new THREE.CylinderGeometry(r+.1,r+.1,w+.02,14,1,false,0,Math.PI).rotateX(Math.PI/2).rotateZ(Math.PI/2).translate(x,r+.02,0),DKP,0)),part(new THREE.BoxGeometry(.14,.2,w-.3).translate(xf,yb,0),DKP,0),part(new THREE.BoxGeometry(.14,.2,w-.3).translate(xr,yb,0),DKP,0),part(new THREE.BoxGeometry(.1,cab[2],cab[3]).translate(cab[0],cab[1],0),W,1)];
    const GL=[.06,.08,.11],TY=[.05,.05,.06],HEAD=[1,.97,.86],TAIL=[.92,.05,.04],W=[1,1,1];
    const axles=(xs,r,w)=>xs.map(x=>part(new THREE.CylinderGeometry(r,r,w+.04,MOB?6:10).rotateX(Math.PI/2).translate(x,r,0),TY,0));
    const lamps=(xf,xr,yf,yr,w)=>[[xf,yf,HEAD,1],[xr,yr,TAIL,.8]].flatMap(([x,y,c,gw])=>MOB?[part(new THREE.BoxGeometry(.1,.13,w-.3).translate(x,y,0),c,0,gw)]:[-1,1].map(sd=>part(new THREE.BoxGeometry(.1,.15,.4).translate(x,y,sd*(w/2-.3)),c,0,gw)));
    const saloon=roof=>join([part(ext([[-2.32,.3],[2.3,.3],[2.36,.6],[2.26,.8],[1.02,.94],[-1.56,.96],[-2.3,.9],[-2.37,.6]],1.84,.17),W,1),part(ext([[1.02,.94],[.36,1.36],[-.96,1.38],[-1.6,.96]],1.62,.13),GL,0),...trim([1.42,-1.42],.33,1.84,2.33,-2.34,.42,[-.3,1.17,.42,1.63]),
      part(new THREE.BoxGeometry(1.3,.06,1.5).translate(-.3,1.4,0),roof||W,roof?0:1),...(roof?[part(new THREE.BoxGeometry(.34,.14,.62).translate(-.25,1.5,0),[1,.85,.2],0,.6)]:[]),...axles([1.42,-1.42],.33,1.84),...lamps(2.35,-2.36,.66,.74,1.84)]);
    const suv=join([part(ext([[-2.45,.36],[2.42,.36],[2.48,.75],[2.36,1.02],[1.22,1.12],[-2.42,1.14],[-2.48,.75]],1.96,.18),W,1),part(ext([[1.22,1.12],[.72,1.68],[-2.2,1.7],[-2.4,1.14]],1.74,.13),GL,0),...trim([1.52,-1.5],.39,1.96,2.45,-2.45,.5,[-.55,1.42,.56,1.75]),part(new THREE.BoxGeometry(2.9,.06,1.62).translate(-.74,1.72,0),W,1),...axles([1.52,-1.5],.39,1.96),...lamps(2.47,-2.47,.84,.95,1.96)]);
    const van=join([part(ext([[-2.7,.38],[2.6,.38],[2.68,.8],[2.6,1.16],[2.16,1.22],[1.74,2.1],[-2.7,2.12]],2),W,1),part(ext([[2.2,1.25],[1.8,2.06],[1.72,2.06],[2.1,1.25]],1.8),GL,0),...[-1,1].map(sd=>part(new THREE.BoxGeometry(3.6,.52,.04).translate(-.5,1.62,sd*1.01),GL,0)),...axles([1.7,-1.65],.36,2),...lamps(2.67,-2.7,.82,.9,2)]);
    const bus=join([part(new THREE.BoxGeometry(12,2.75,2.55).translate(0,1.75,0),W,1),...[-1,1].map(sd=>part(new THREE.BoxGeometry(10.6,.95,.04).translate(-.3,2.15,sd*1.29),GL,0)),part(new THREE.BoxGeometry(.04,1.5,2.3).translate(6.01,2.05,0),GL,0),part(new THREE.BoxGeometry(11.6,.25,2.2).translate(0,3.2,0),[.82,.82,.82],0),...axles([3.7,-3.3],.5,2.55),...lamps(6.02,-6.02,.75,.9,2.55)]);
    // ---- the finer cars of the city, in shapes of our own (no maker's design and no badge): a long state saloon, a sport saloon, a grand tourer, an open tourer, a mid-engined sports car, a large 4x4.
    // A body is a skin laid over cross-sections along its length: [x, underside, top, half width]
    const LUX=(()=>{const cat=(p0,p1,p2,p3,t)=>.5*((2*p1)+(p2-p0)*t+(2*p0-5*p1+4*p2-p3)*t*t+(3*p1-p0-3*p2+p3)*t*t*t);
      const skin=(st,sq,M0,N0)=>{const M=MOB?8:M0||18,N=MOB?10:N0||18,e=2/(sq||3.2),pos=[],idx=[],n=st.length-1;let last=null,first=null;
        for(let i=0;i<=M;i++){const s=i/M*n,j=Math.min(n-1,Math.floor(s)),t=s-j,g=k=>st[Math.max(0,Math.min(n,k))],v=[0,1,2,3].map(c=>c?cat(g(j-1)[c],g(j)[c],g(j+1)[c],g(j+2)[c],t):g(j)[0]+(g(j+1)[0]-g(j)[0])*t),ym=(v[1]+v[2])/2,h=Math.max(.01,(v[2]-v[1])/2);
          for(let k=0;k<N;k++){const a=k/N*Math.PI*2,c=Math.cos(a),q=Math.sin(a);pos.push(v[0],ym+h*Math.sign(q)*Math.pow(Math.abs(q),e),-v[3]*Math.sign(c)*Math.pow(Math.abs(c),e))}if(!i)first=[v[0],ym];last=[v[0],ym]}
        for(let i=0;i<M;i++)for(let k=0;k<N;k++){const a=i*N+k,b=i*N+(k+1)%N,c=a+N,d=b+N;idx.push(a,b,c,b,d,c)}
        const A=pos.length/3;pos.push(first[0],first[1],0,last[0],last[1],0);for(let k=0;k<N;k++){idx.push(A,(k+1)%N,k,A+1,M*N+k,M*N+(k+1)%N)}
        const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g};
      const SIL=[.74,.76,.79],BLK=[.035,.035,.04],LEA=[.62,.42,.27],bx=(l,h,w,x,y,z)=>new THREE.BoxGeometry(l,h,w).translate(x,y,z||0);
      const wh=(xs,r,hw)=>xs.flatMap(x=>[-1,1].flatMap(sd=>{const c=(R,w,o,sg)=>new THREE.CylinderGeometry(R,R,w,MOB?8:sg||18).rotateX(Math.PI/2).translate(x,r,sd*(hw+o));return[part(c(r+.055,.1,-.06),BLK,0),part(c(r,.24,-.105),TY,0),part(c(r*.7,.02,.022),SIL,0)].concat(MOB?[]:[part(c(r*.6,.02,.026),[.2,.2,.22],0),...[0,1,2,3,4].map(k=>part(new THREE.BoxGeometry(r*1.3,.055,.02).rotateZ(k*Math.PI/5).translate(x,r,sd*(hw+.038)),SIL,0))])}));
      const lp=(xf,yf,wf,xr,yr,wr,hb)=>[-1,1].map(sd=>part(bx(.16,hb||.08,.34,xf,yf,sd*(wf-.2)),HEAD,0,1)).concat([part(bx(.08,.06,wr*2-.24,xr,yr),TAIL,0,.8)]);
      const low=(xf,xr,w)=>[part(bx(.12,.14,w*1.25,xf,.36),BLK,0),part(bx(.12,.12,w*1.3,xr,.36),BLK,0)];
      const royal=join([part(skin([[-2.92,.46,.84,.74],[-2.72,.32,.99,.92],[-1.7,.27,1.06,.98],[0,.26,1.07,.99],[1.5,.27,1.07,.98],[2.6,.32,1.03,.93],[2.9,.4,.95,.84]],4.2),W,1),part(skin([[-2.1,.96,1.05,.72],[-1.55,.96,1.4,.8],[-.8,.96,1.57,.83],[.25,.96,1.57,.83],[.8,.96,1.38,.82],[1.35,.96,1.06,.76]],3.4,14),GL,0),
        part(skin([[-1.5,1.42,1.5,.6],[-.8,1.5,1.61,.72],[.2,1.5,1.61,.72],[.6,1.44,1.52,.64]],3,8,12),SIL,0),part(skin([[1.3,.95,1.085,.62],[2,.95,1.095,.6],[2.72,.9,1.04,.56]],3,6,12),SIL,0),part(bx(.1,.3,1.02,2.9,.74),SIL,0),...[-.1,0,.1].map(q=>part(bx(.12,.025,.94,2.91,.74+q),BLK,0)),...low(2.86,-2.88,.8),...wh([1.75,-1.72],.39,.985),...lp(2.83,.86,.86,-2.88,.8,.76)]);
      const execu=join([part(skin([[-2.46,.46,.84,.72],[-2.28,.3,.97,.89],[-1.3,.23,1,.94],[0,.22,.97,.94],[1.3,.23,.93,.94],[2.2,.27,.82,.88],[2.47,.36,.68,.72]],3.6),W,1),part(skin([[-2,.88,.98,.64],[-1.4,.88,1.27,.72],[-.6,.88,1.42,.76],[.15,.88,1.39,.77],[.65,.88,1.18,.77],[1.15,.86,.93,.72]],3.2,14),GL,0),part(skin([[-1.3,1.28,1.34,.5],[-.6,1.36,1.445,.64],[.1,1.34,1.42,.64],[.35,1.28,1.33,.56]],3,8,12),W,1),...low(2.42,-2.42,.72),...wh([1.48,-1.42],.36,.94),...lp(2.36,.68,.8,-2.42,.78,.76)]);
      const gtb=[[-2.4,.46,.82,.74],[-2.2,.28,.95,.92],[-1.4,.21,.99,.99],[-.3,.19,.88,.95],[1.35,.21,.89,.97],[2.2,.24,.74,.9],[2.45,.32,.56,.7]];
      const gt=join([part(skin(gtb,3.4),W,1),part(skin([[-2.05,.86,.96,.56],[-1.3,.84,1.21,.68],[-.5,.82,1.32,.74],[.1,.82,1.27,.76],[.9,.8,.9,.72]],3,14),GL,0),part(skin([[-1.5,1.13,1.18,.42],[-.9,1.22,1.32,.56],[-.4,1.26,1.345,.62],[.02,1.24,1.31,.6]],3,8,12),W,1),...low(2.38,-2.36,.72),...wh([1.5,-1.42],.37,.975),...lp(2.26,.62,.84,-2.36,.76,.78,.06)]);
      const cab=join([part(skin(gtb,3.4),W,1),part(skin([[-1.25,.84,.955,.62],[-.9,.84,.965,.72],[.1,.84,.955,.72],[.4,.84,.93,.66]],3.6,8,12),[.16,.1,.07],0),...[[-.25,.36],[-.25,-.36],[-.95,.34],[-.95,-.34]].flatMap(([x,z])=>[part(bx(.16,.36,.46,x-.2,1.05,z),LEA,0),part(bx(.42,.1,.46,x+.05,.97,z),LEA,0)]),part(new THREE.BoxGeometry(.03,.42,1.3).rotateZ(.62).translate(.62,1.08,0),[.3,.38,.42],0),part(new THREE.BoxGeometry(.05,.05,1.34).rotateZ(.62).translate(.5,1.25,0),SIL,0),...low(2.38,-2.36,.72),...wh([1.5,-1.42],.37,.975),...lp(2.26,.62,.84,-2.36,.76,.78,.06)]);
      const sport=join([part(skin([[-2.28,.44,.86,.86],[-2.08,.24,.98,.97],[-1.25,.15,1,1.02],[-.2,.13,.78,.95],[1.25,.14,.8,1],[1.95,.15,.6,.95],[2.32,.19,.36,.74]],3),W,1),part(skin([[-1.7,.82,.98,.46],[-.9,.76,1.09,.62],[-.1,.7,1.15,.73],[.45,.68,1.04,.77],[1.25,.62,.74,.7]],2.8,14),GL,0),...[-1,1].flatMap(sd=>[part(bx(.7,.2,.06,-.75,.6,sd*.97),BLK,0),part(bx(.08,.24,.05,-2.02,1.05,sd*.6),BLK,0)]),part(bx(.34,.04,1.74,-2.08,1.18),BLK,0),part(bx(.5,.05,1.7,2.05,.17),BLK,0),part(bx(.2,.16,1.5,-2.24,.38),BLK,0),...wh([1.38,-1.34],.36,1.0),...lp(2.0,.535,.88,-2.27,.74,.88,.05)]);
      const lsuv=join([part(skin([[-2.56,.6,1.1,.84],[-2.38,.42,1.21,.97],[-1,.36,1.24,1.01],[1.3,.36,1.22,1.01],[2.3,.4,1.14,.95],[2.56,.5,1.02,.84]],4.4),W,1),part(skin([[-2.42,1.12,1.3,.8],[-2.2,1.12,1.7,.84],[-1,1.12,1.83,.87],[.2,1.12,1.81,.87],[.75,1.12,1.58,.87],[1.3,1.1,1.2,.82]],4,14),GL,0),part(skin([[-2.3,1.7,1.76,.68],[-1,1.79,1.88,.75],[.1,1.78,1.86,.75],[.4,1.72,1.77,.68]],3.4,8,12),W,1),...[-1,1].map(sd=>part(bx(2.3,.05,.05,-.95,1.9,sd*.72),SIL,0)),part(bx(.1,.3,1.1,2.55,.82),SIL,0),...[-.09,0,.09].map(q=>part(bx(.12,.03,1.02,2.56,.82+q),BLK,0)),...low(2.5,-2.52,.8),...wh([1.58,-1.54],.43,1.005),...lp(2.47,.98,.88,-2.52,1.0,.8)]);
      return{royal,exec:execu,gt,cab,sport,lsuv}})();
    return{sedan:saloon(),taxi:saloon([.74,.09,.1]),suv,van,bus,part,join,...LUX}})(),
    CARMIX=[['sedan',.1],['suv',.2],['exec',.38],['lsuv',.55],['royal',.66],['gt',.76],['cab',.82],['sport',.91],['taxi',.96],['van',1.01]],carKind=(r,pk)=>{const a=CARMIX.find(q=>r<q[1])[0];return pk&&(a==='taxi'||a==='van'||a==='royal')?'exec':a},
    CARCOL={royal:[0x0c0d10,0x101a33,0x3a0f16,0xf2f1ec,0x1d2b26],sport:[0xc4141a,0xf4b400,0xe8641b,0x1550b8,0xf5f5f3,0x111215,0x4f9a2a],gt:[0xa3161b,0x0f1a35,0x0e0f12,0x8d949c,0xf3f2ee,0x1f3d2f],cab:[0xf5f4f0,0xb3161b,0x24457a,0xd9d2c0,0x111215],lsuv:[0x0d0e11,0xf4f3ef,0x2a2f36,0xb9b4a6,0x15233c],exec:[0x101114,0xf1f1ef,0x8b9198,0x1b2b4a,0x3b4046]};
  // ---- people who walk: legs and arms swing as they go; shirts, trousers, robes and skin tones differ from one to the next ----
  const PEOPLE=(()=>{const U={value:0},pp=(g0,tone,limb)=>{const g=g0.index?g0.toNonIndexed():g0,n=g.attributes.position.count,a=new Float32Array(n),b=new Float32Array(n);a.fill(tone);b.fill(limb||0);g.setAttribute('tone',new THREE.BufferAttribute(a,1));g.setAttribute('limb',new THREE.BufferAttribute(b,1));return g};
    const join=gs=>{const K={position:3,normal:3,tone:1,limb:1},A={};for(const k in K)A[k]=[];gs.forEach(g=>{for(const k in K){const a=g.attributes[k].array;for(let i=0;i<a.length;i++)A[k].push(a[i])}});const o=new THREE.BufferGeometry();for(const k in K)o.setAttribute(k,new THREE.Float32BufferAttribute(A[k],K[k]));return o};
    const cyl=(r1,r2,y0,y1,z,seg)=>new THREE.CylinderGeometry(r1,r2,y1-y0,seg||6).translate(0,(y0+y1)/2,z||0);
    const head=()=>[pp(new THREE.SphereGeometry(.105,8,6).translate(0,1.6,0),2),pp(cyl(.045,.055,1.44,1.52),2)],arms=()=>[-1,1].flatMap(sd=>[pp(cyl(.05,.042,.86,1.42,sd*.235,5),0,sd<0?3:4),pp(new THREE.SphereGeometry(.045,5,4).translate(0,.83,sd*.235),2,sd<0?3:4)]);
    const man=join([pp(cyl(.19,.165,.86,1.44,0,7),0),...arms(),...[-1,1].flatMap(sd=>[pp(cyl(.085,.06,.08,.9,sd*.085,5),1,sd<0?1:2),pp(new THREE.BoxGeometry(.24,.08,.1).translate(.05,.04,sd*.085),3,sd<0?1:2)]),...head(),pp(new THREE.SphereGeometry(.112,8,5,0,6.283,0,1.35).translate(-.012,1.612,0),3)]);
    const robe=join([pp(cyl(.17,.24,.06,1.44,0,8),0),...arms(),...head(),pp(new THREE.SphereGeometry(.125,8,5,0,6.283,0,1.7).translate(-.035,1.6,0),0),pp(cyl(.13,.16,1.36,1.5,0,7).translate(-.03,0,0),0)]);
    const mat=new THREE.MeshLambertMaterial({color:0xffffff});mat.onBeforeCompile=sh=>{sh.uniforms.uT=U;
      sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float tone;attribute float limb;attribute vec3 c2;attribute vec3 skin;attribute float ph;uniform float uT;')
        .replace('#include <color_vertex>','#ifdef USE_INSTANCING_COLOR\nvColor=tone<.5?instanceColor:tone<1.5?c2:tone<2.5?skin:vec3(.07,.06,.06);\n#endif')
        .replace('#include <begin_vertex>','#include <begin_vertex>\nfloat wk=uT*5.8*ph+ph*37.0;\nif(limb>.5){float sg=(limb<1.5||limb>3.5)?1.0:-1.0;float an=sin(wk)*(limb<2.5?.5:.4)*sg;float py=limb<2.5?.9:1.4;float cs=cos(an);float sn=sin(an);vec2 q=transformed.xy-vec2(0.0,py);transformed.xy=vec2(q.x*cs-q.y*sn,q.x*sn+q.y*cs)+vec2(0.0,py);}\ntransformed.y+=abs(sin(wk))*.022;')};
    const SH=[0xf4f1ea,0xdfe8f2,0x26364f,0x6c7480,0x5d6b4a,0x7a3b3b,0x18191c,0xd8c9a8,0x2f6f73,0xb9c4cf,0x8a5a44],TR=[0x1c2433,0x2b2d31,0x9a8a68,0x121316,0x3b5578,0x4a4f57],SK=[0xe6bd98,0xd3a37c,0xb98560,0x9a6a48,0xf0cdaa,0x7d553a];
    const crowd=(kind,sets,rnd)=>{const N=sets.reduce((a,q)=>a+q.n,0);if(!N)return null;const g=(kind==='robe'?robe:man).clone(),m=new THREE.InstancedMesh(g,mat,N),c=new THREE.Color(),c2=new Float32Array(N*3),sk=new Float32Array(N*3),ph=new Float32Array(N);let k=0;
      sets.forEach(q=>{q.i0=k;q.s=[];for(let i=0;i<q.n;i++,k++){q.s.push((i+rnd()*.8)*q.P.L/q.n);const r=rnd();m.setColorAt(k,c.setHex(kind==='robe'?(r<.62?0xf6f4ee:r<.92?0x141518:0xcfc7b4):SH[Math.floor(rnd()*SH.length)]));c.setHex(TR[Math.floor(rnd()*TR.length)]);c2.set([c.r,c.g,c.b],k*3);c.setHex(SK[Math.floor(rnd()*SK.length)]);sk.set([c.r,c.g,c.b],k*3);ph[k]=.88+rnd()*.26}});
      g.setAttribute('c2',new THREE.InstancedBufferAttribute(c2,3));g.setAttribute('skin',new THREE.InstancedBufferAttribute(sk,3));g.setAttribute('ph',new THREE.InstancedBufferAttribute(ph,1));m.frustumCulled=false;m.castShadow=true;return m};
    return{U,crowd}})();
  // ---- trees that look like trees: date palms (a slim leaning trunk under a crown of drooping fronds) and shade trees (a soft, uneven canopy of leaves) ----
  let HCTREE=null,TWTREE=null,TWSH=null,PLANT=null,PRTREE=null,STREET=null,FAIRY=null;const STW=[];
  const TREES=(()=>{let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,R=(a,b)=>a+(b-a)*rnd();
    const mg=gs=>{const pos=[],nor=[],uv=[],col=[];gs.forEach(g0=>{const g=g0.index?g0.toNonIndexed():g0,P=g.attributes.position.array,N=g.attributes.normal.array,U=g.attributes.uv&&g.attributes.uv.array,C=g.attributes.color&&g.attributes.color.array,n=P.length/3;
        for(let i=0;i<P.length;i++){pos.push(P[i]);nor.push(N[i])}for(let i=0;i<n;i++){uv.push(U?U[2*i]:0,U?U[2*i+1]:0);col.push(C?C[3*i]:1,C?C[3*i+1]:1,C?C[3*i+2]:1)}});
      const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));o.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));o.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));o.setAttribute('color',new THREE.Float32BufferAttribute(col,3));return o};
    // the palm: the trunk leans a little as it rises, with the pattern of old leaf bases, and ends in a thick head
    const PH=7.6,lean=y=>.55*(y/PH)*(y/PH);
    const bark=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d');q.fillStyle='#8b7762';q.fillRect(0,0,64,64);for(let r=0;r<4;r++)for(let k=-1;k<4;k++){const x=k*16+(r%2?8:0),y=r*16;q.fillStyle=(r+k)%2?'#6c5a47':'#7a6752';q.beginPath();q.moveTo(x,y+15);q.lineTo(x+8,y+2);q.lineTo(x+16,y+15);q.closePath();q.fill()}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,13);t.encoding=THREE.sRGBEncoding;return t})();
    const ptr=new THREE.CylinderGeometry(.19,.3,PH,8,7).translate(0,PH/2,0);{const P=ptr.attributes.position;for(let i=0;i<P.count;i++)P.setX(i,P.getX(i)+lean(P.getY(i)));ptr.computeVertexNormals()}
    const palmTrunk=mg([ptr,new THREE.SphereGeometry(.44,8,6).scale(1,.85,1).translate(lean(PH),PH-.12,0)]);
    // one frond: a long leaf of many leaflets on a rib, drawn once and bent along its length
    const frondT=(()=>{const c=document.createElement('canvas');c.width=512;c.height=128;const q=c.getContext('2d');q.lineCap='round';
      for(let i=0;i<86;i++){const t=i/85,x=8+t*462,len=60*Math.pow(Math.sin(Math.PI*Math.min(1,.05+t*.95)),.5)*(1-.3*t);q.strokeStyle=['#4d7a35','#5c8a3d','#6a9a45','#567f38','#628f40'][i%5];q.lineWidth=4.6;q.beginPath();q.moveTo(x,64);q.lineTo(x+len*.55,64-len);q.moveTo(x,64);q.lineTo(x+len*.55,64+len);q.stroke()}
      q.strokeStyle='#8f9a55';q.lineWidth=3.6;q.beginPath();q.moveTo(0,64);q.lineTo(496,64);q.stroke();const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t})();
    const frond=(az,e0,droop,L,W)=>{const n=MOB?4:7,pos=[],uv=[],col=[],ca=Math.cos(az),sa=Math.sin(az),st=[],sh=R(.86,1.05);let r=.2,y=0,e=e0;
      for(let i=0;i<=n;i++){st.push([r,y,i/n]);e=e0-droop*Math.pow((i+.5)/n,1.35);r+=Math.cos(e)*L/n;y+=Math.sin(e)*L/n}
      const pt=(q,side)=>{pos.push(q[0]*ca-side*W/2*sa,q[1]+Math.abs(side)*W*.15,q[0]*sa+side*W/2*ca);uv.push(q[2],.5+side*.5);const k=sh*(.66+.34*q[2]);col.push(k,k,k)};
      for(let i=0;i<n;i++)[-1,1].forEach(sd=>{const a=st[i],b=st[i+1];pt(a,0);pt(a,sd);pt(b,sd);pt(a,0);pt(b,sd);pt(b,0)});
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();return g};
    const crown=(()=>{const gs=[];(MOB?[[6,1.12,.95,3.3],[7,.62,1.3,3.8],[6,.1,1.25,3.6]]:[[7,1.12,.95,3.3],[9,.62,1.3,3.8],[8,.1,1.25,3.6]]).forEach(([n,e0,dr,L],ring)=>{for(let i=0;i<n;i++)gs.push(frond((i+ring*.5+R(-.22,.22))*2*Math.PI/n,e0+R(-.12,.12),dr+R(-.15,.15),L*R(.9,1.08),1.55))});const g=mg(gs);g.translate(lean(PH),PH+.1,0);return g})();
    // the shade tree: a trunk that forks, under a canopy made of several uneven clumps lit as one soft shape
    const leafT=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const q=c.getContext('2d');q.fillStyle='#d8d8d8';q.fillRect(0,0,128,128);for(let i=0;i<620;i++){const v=140+Math.floor(rnd()*115);q.fillStyle=`rgb(${v},${v},${v})`;q.beginPath();q.ellipse(rnd()*128,rnd()*128,2+rnd()*4,1.2+rnd()*2.2,rnd()*3.14,0,6.3);q.fill()}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(5,3);t.encoding=THREE.sRGBEncoding;return t})();
    const canopy=(()=>{const gs=[],cy=5.1,B=[[0,cy+.55,0,2.0]];for(let i=0;i<6;i++){const a=i/6*6.283+R(-.3,.3),d=R(1.15,1.75);B.push([Math.cos(a)*d,cy+R(-.75,.45),Math.sin(a)*d,R(1.25,1.7)])}
      B.forEach(([bx,by,bz,br])=>{const g=new THREE.IcosahedronGeometry(br,MOB?1:2),P=g.attributes.position,N=g.attributes.normal,a=R(0,6),b=R(0,6),c=R(0,6),tn=R(.9,1.08),C=new Float32Array(P.count*3);
        for(let i=0;i<P.count;i++){let x=P.getX(i),y=P.getY(i),z=P.getZ(i);const k=1+.17*Math.sin(x*2.3+a)*Math.sin(y*2.9+b)*Math.sin(z*2.6+c)+.06*Math.sin(x*6.1+b)*Math.sin(z*5.7+a);x=x*k+bx;y=y*k*.82+by;z=z*k+bz;P.setXYZ(i,x,y,z);
          const nx=x*.75+(x-bx)*.6,ny=(y-cy+.6)*.9+(y-by)*.6,nz=z*.75+(z-bz)*.6,l=Math.hypot(nx,ny,nz)||1;N.setXYZ(i,nx/l,ny/l,nz/l);
          const h=Math.max(0,Math.min(1,(y-(cy-1.9))/4.2)),f=Math.sin(x*12.9+y*78.2+z*37.7)*43758.5,v=tn*(.9+.2*(f-Math.floor(f)));C[3*i]=(.22+.30*h)*v;C[3*i+1]=(.40+.38*h)*v;C[3*i+2]=(.16+.15*h)*v}
        g.setAttribute('color',new THREE.BufferAttribute(C,3));gs.push(g)});return mg(gs)})();
    const canopyP=(()=>{const g=canopy.clone(),C=g.attributes.color,Q=g.attributes.position;for(let i=0;i<C.count;i++){const b=Math.min(1.12,.52+C.getY(i)*.92),f=Math.sin(Q.getX(i)*9.1+Q.getY(i)*5.3+Q.getZ(i)*7.7)*.5+.5;C.setXYZ(i,(.9+.1*f)*b,(.56+.2*f)*b,(.68+.16*f)*b)}return g})();
    const shadeTrunk=mg([new THREE.CylinderGeometry(.15,.27,3.7,7).translate(0,1.85,0),...[0,2.1,4.2].map(a=>new THREE.CylinderGeometry(.07,.12,2,5).translate(0,1,0).rotateZ(.62).rotateY(a).translate(0,3,0))]);
    const mPT=new THREE.MeshLambertMaterial({map:bark}),mPC=new THREE.MeshLambertMaterial({map:frondT,alphaTest:.4,side:THREE.DoubleSide,vertexColors:true}),mPD=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:frondT,alphaTest:.4}),
      mST=new THREE.MeshLambertMaterial({color:0x6a5846}),mSC=new THREE.MeshLambertMaterial({map:leafT,vertexColors:true}),M=new THREE.Matrix4(),Q=new THREE.Quaternion(),S=new THREE.Vector3(),V=new THREE.Vector3(),Y=new THREE.Vector3(0,1,0);
    // plant a set of trees in a group: each point is [x, y, z] in the group's own frame; every tree gets its own size and turn
    const plant=(par,pts,kind,k0,k1)=>{if(!pts.length)return;const pm=kind==='palm',a=new THREE.InstancedMesh(pm?palmTrunk:shadeTrunk,pm?mPT:mST,pts.length),b=new THREE.InstancedMesh(pm?crown:kind==='cherry'?canopyP:canopy,pm?mPC:mSC,pts.length);
      pts.forEach((p,i)=>{const k=R(k0,k1);M.compose(V.set(p[0],p[1],p[2]),Q.setFromAxisAngle(Y,R(0,6.283)),S.set(k,k*R(.94,1.08),k));a.setMatrixAt(i,M);b.setMatrixAt(i,M)});a.castShadow=b.castShadow=true;a.frustumCulled=b.frustumCulled=false;if(pm)b.customDepthMaterial=mPD;par.add(a,b)};
    return{plant}})();
  // ---- the amenity decks dressed like the tower's own pictures. Level 8: the podium deck inside its ring pool. Level 47: a sheltered deck (the floors above cover it)
  //      with loungers along the two end pools. Level 70: open to the sky, a timber terrace facing Downtown with umbrellas, palms at the corners. ----
  if(!SAK){{const U=[],Lg=[],Pm=[],inA=(x,y)=>{const o=ZP.A;let c=false;for(let i=0,j=o.length-1;i<o.length;j=i++){const a=o[i],b=o[j];if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)c=!c}return c};
    {const P=scl(POD,.855),N=P.length,seg=[];let tot=0;for(let i=0;i<N;i++){const l=P[i].distanceTo(P[(i+1)%N]);seg.push(l);tot+=l}
      for(let s0=1,n=0;s0<tot;s0+=7.5,n++){let i=0,s1=s0;while(i<N-1&&s1>seg[i]){s1-=seg[i];i++}const a=P[i],b=P[(i+1)%N],x=a.x+(b.x-a.x)*s1/seg[i],y=a.y+(b.y-a.y)*s1/seg[i];if(inA(x,y))continue;(n%4===3?Pm:U).push([x,32.1,y,Math.atan2(b.y-a.y,b.x-a.x)])}}
    [-1,1].forEach(sx=>{for(let yy=-13;yy<=13.1;yy+=3.25){Lg.push([sx*41.1,188.14,yy,0]);Lg.push([sx*39.85,280.14,yy,Math.PI/2])}Pm.push([sx*43,280.12,-20,0],[sx*43,280.12,20.5,0])});
    for(let x=-31;x<=31.1;x+=6.2)U.push([x,280.2,-23,0]);
    const wood=new THREE.MeshLambertMaterial({color:0xb98f63});[[72,12.6,0,280.1,23.2],[8.4,36,43.4,280.1,0],[8.4,36,-43.4,280.1,0],[8,36,44.1,188.1,0],[8,36,-44.1,188.1,0]].forEach(([w,d,x,y,z])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,.14,d),wood);m.position.set(x,y,z);m.receiveShadow=true;roof.add(m)});
    const M4=new THREE.Matrix4(),Qn=new THREE.Quaternion(),UPV=new THREE.Vector3(0,1,0),ONE=new THREE.Vector3(1,1,1),Pv=new THREE.Vector3(),wht=new THREE.MeshLambertMaterial({color:0xf6f2ea});
    const inst=(geo,mat,arr,fn)=>{const m=new THREE.InstancedMesh(geo,mat,arr.length);arr.forEach((a,i)=>{fn(a);m.setMatrixAt(i,M4)});m.castShadow=true;m.frustumCulled=false;roof.add(m)};
    inst(new THREE.ConeGeometry(2.05,.8,8),new THREE.MeshLambertMaterial({color:0xf1e2c4}),U,a=>M4.makeTranslation(a[0],a[1]+2.8,-a[2]));
    inst(new THREE.CylinderGeometry(.07,.07,2.6,5),new THREE.MeshLambertMaterial({color:0x8a7a66}),U,a=>M4.makeTranslation(a[0],a[1]+1.3,-a[2]));
    inst(new THREE.BoxGeometry(2.1,.32,.75),wht,U.flatMap(a=>[[a,-1.15],[a,1.15]]).concat(Lg.map(a=>[a,0])),([a,o])=>{Pv.set(a[0]+Math.cos(a[3])*o,a[1]+.36,-(a[2]+Math.sin(a[3])*o));Qn.setFromAxisAngle(UPV,a[3]+(o?Math.PI/2:0));M4.compose(Pv,Qn,ONE)});
    inst(new THREE.CylinderGeometry(.2,.28,5,6),new THREE.MeshLambertMaterial({color:0x7a6248}),Pm,a=>M4.makeTranslation(a[0],a[1]+2.5,-a[2]));
    inst(new THREE.IcosahedronGeometry(2.1,0),new THREE.MeshLambertMaterial({color:0x3f8f4a}),Pm,a=>{Pv.set(a[0],a[1]+5.5,-a[2]);M4.compose(Pv,Qn.identity(),ONE.set(1,.55,1));ONE.set(1,1,1)});
    {const W=U.filter((a,i)=>i%2===0).flatMap((a,i)=>i%3===0?[[a,2.6,.6],[a,2.9,-.5]]:[[a,2.5,.3]]).concat(Lg.filter((a,i)=>i%3===1).map(a=>[a,0,1.5])),pm=new THREE.InstancedMesh(G_PERSON,new THREE.MeshLambertMaterial({color:0xffffff}),W.length),c=new THREE.Color();
      W.forEach(([a,o,q],i)=>{pm.setMatrixAt(i,M4.makeTranslation(a[0]+Math.cos(a[3])*o-Math.sin(a[3])*q,a[1],-(a[2]+Math.sin(a[3])*o+Math.cos(a[3])*q)));pm.setColorAt(i,c.setHex(PCOL[i%PCOL.length]))});pm.frustumCulled=false;pm.castShadow=true;roof.add(pm)}}}
  let TF='all',AV=false,VF='all',B0=0,B1=0,BEST=null,CMP=null,sel=null,REAL=false,HEAT=null,DEM=null;
  const fit=u=>(TF==='all'||u.t===TF)&&(VF==='all'||u.v===VF)&&(!B1||u.r<=B1)&&(!B0||u.r>=B0)&&(!AV||st(u)==='available');$('t3lg').innerHTML='<span><i style="background:#2ecc8a"></i>Home to buy now · tap one</span>';const LEG0=$('t3lg').innerHTML;
  function paint(){if(INC)return;let lo=1e9,hi=0;const val=u=>HEAT==='hp'?u.r/u.s:HEAT==='hd'?Math.log(1+((DEM||{})[u.u]||0)):0;
    if(HEAT)meshes.forEach(m=>{const u=m.userData.u;if(st(u)==='booked')return;const v=val(u);lo=Math.min(lo,v);hi=Math.max(hi,v)});
    meshes.forEach(m=>{const u=m.userData.u,s=st(u);const ok=s!=='booked'&&(HEAT||(BEST?BEST.includes(u):fit(u)));
    m.visible=ok&&!VIEWU&&(!REAL||SKHY());{const hy=REAL;m.material.transparent=hy;m.material.opacity=hy?.6:1;m.material.depthWrite=!hy;m.renderOrder=hy?3:0}if(HEAT){const t=hi>lo?(val(u)-lo)/(hi-lo):0;m.material.color.setHSL(.6*(1-t),.78,.5)}else m.material.color.setHex(COL[s]||0x7d8aa5);m.material.emissive.setHex(m===sel||(CMP&&CMP.includes(u))?0x666666:REAL&&!HEAT?0x0a5c38:0);m.material.emissiveIntensity=1;if(REAL&&m===sel){m.material.color.setHex(0xffc64a);m.material.emissive.setHex(0x7a5200);m.material.opacity=.92}if(GUEST){m.visible=!VIEWU;m.material.color.setHex(0xf2c66d);m.material.emissive.setHex(0x8a5f10)}});
    if(HEAT==='hp')$('t3lg').innerHTML=`<b>Price per sq ft</b><div class="heatbar"></div><div style="display:flex;justify-content:space-between"><span>AED ${Math.round(lo)}</span><span>AED ${Math.round(hi)}</span></div>`;
    else if(HEAT==='hd')$('t3lg').innerHTML=`<b>Demand (offers sent)</b><div class="heatbar"></div><div style="display:flex;justify-content:space-between"><span>none</span><span>${Math.round(Math.exp(hi)-1)} offers</span></div>`;
    else $('t3lg').innerHTML=LEG0}
  // ---- the city around the tower ----
  const CTX=new THREE.Group();sc.add(CTX);const FLAT={};
  const groundMat=new THREE.MeshLambertMaterial({color:0x1b2436});const g0=new THREE.Mesh(new THREE.CircleGeometry(16000,64),groundMat);g0.rotation.x=-Math.PI/2;g0.position.y=-.5;g0.receiveShadow=true;g0.renderOrder=-20;CTX.add(g0);
  const flat=(key,arr,col,y)=>{const pos=[],idx=[];let base=0;arr.forEach(a=>{const pts=[];for(let i=0;i<a.length-1;i+=2)pts.push(new THREE.Vector2(a[i],a[i+1]));if(pts.length<3)return;
      let tri;try{tri=THREE.ShapeUtils.triangulateShape(pts,[])}catch(e){return}pts.forEach(p=>pos.push(p.x,y,p.y));tri.forEach(t=>idx.push(base+t[0],base+t[1],base+t[2]));base+=pts.length});
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
    const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:col,side:THREE.DoubleSide}));m.receiveShadow=true;if(key!=='metro'&&key!=='water'&&key!=='sea')m.renderOrder=-20;CTX.add(m);(FLAT[key]=FLAT[key]||[]).push(m);return m};
  const ribbon=(key,lines,col,y)=>{const pos=[],idx=[];let base=0;lines.forEach(([w,a])=>{for(let i=0;i+3<a.length;i+=2){const x1=a[i],z1=a[i+1],x2=a[i+2],z2=a[i+3],L=Math.hypot(x2-x1,z2-z1)||1,nx=-(z2-z1)/L*w/2,nz=(x2-x1)/L*w/2;
      pos.push(x1+nx,y,z1+nz,x1-nx,y,z1-nz,x2+nx,y,z2+nz,x2-nx,y,z2-nz);idx.push(base,base+1,base+2,base+1,base+3,base+2);base+=4}});
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:col,side:THREE.DoubleSide}));m.receiveShadow=true;if(key!=='metro'&&key!=='water'&&key!=='sea')m.renderOrder=-20;CTX.add(m);(FLAT[key]=FLAT[key]||[]).push(m)};
  const LBL=[];
  const label=(t0,x,y,z,big)=>{const hero=big===2,t=hero?'★  '+t0:t0,c=document.createElement('canvas'),k=hero?2.3:big?2:1.5,ctx=c.getContext('2d');ctx.font=`${hero?800:700} ${28*k}px Inter,system-ui,sans-serif`;const w=Math.ceil(ctx.measureText(t).width)+28*k;
    c.width=w;c.height=46*k;ctx.font=`${hero?800:700} ${28*k}px Inter,system-ui,sans-serif`;if(hero){const g=ctx.createLinearGradient(0,0,0,46*k);g.addColorStop(0,'#f3dca6');g.addColorStop(.5,'#d9b36c');g.addColorStop(1,'#b98a3e');ctx.fillStyle=g}else ctx.fillStyle='rgba(11,18,34,.82)';ctx.beginPath();ctx.roundRect?ctx.roundRect(0,0,w,46*k,12*k):ctx.rect(0,0,w,46*k);ctx.fill();if(hero){ctx.strokeStyle='#fff6dc';ctx.lineWidth=3;ctx.beginPath();ctx.roundRect?ctx.roundRect(2.5,2.5,w-5,46*k-5,11*k):ctx.rect(2.5,2.5,w-5,46*k-5);ctx.stroke()}
    ctx.fillStyle=hero?'#10192b':big?'#ffd9a0':'#fff';ctx.textBaseline='middle';ctx.fillText(t,14*k,23*k+(hero?1:0));const tx=new THREE.CanvasTexture(c);tx.encoding=THREE.sRGBEncoding;
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,depthTest:false,transparent:true,fog:false}));sp.renderOrder=hero?10:9;sp.userData={lbl:[w/46/k,hero?1.6:big?1.25:1],name:t0};sp.position.set(x,y,z);CTX.add(sp);LBL.push(sp);
    if(y>25){const g=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x,0,z),new THREE.Vector3(x,y-6,z)]),ln=new THREE.Line(g,new THREE.LineBasicMaterial({color:big?0xffd9a0:0xffffff,transparent:true,opacity:.55}));CTX.add(ln);sp.userData.ln=ln}};
  const BM={},BME=f=>Object.keys(BM).forEach(k=>{const m=BM[k];if(m)f(m,m.userData.bk[0],m.userData.bk[1])});let GEO=null,BURJ=null,LMODE='all',TWR=[],SELT=-1,SELG=null,MKT=null,BBMH=0,HCF=false,HCK=1,AREA=0;
  // how high the city stands, place by place (30 m squares): every tall building of the district and beyond it, the hotels and residences of Al Habtoor City, the Marriott Marquis.
  // The flights of the tour read it to rise over whatever stands in their way. Sakura Gardens itself and Burj Khalifa are left out: the tour goes round the first and ends its drive at the second.
  const TOPG=new Map(),TOPF=new Map(),topAdd=(x0,z0,x1,z1,h)=>{for(let i=Math.floor((x0-18)/30);i<=Math.floor((x1+18)/30);i++)for(let j=Math.floor((z0-18)/30);j<=Math.floor((z1+18)/30);j++){const k=i*4096+j;if((TOPG.get(k)||0)<h)TOPG.set(k,h)}},
    topPts=(pts,h)=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;pts.forEach(p=>{if(p[0]<a)a=p[0];if(p[1]<b)b=p[1];if(p[0]>c)c=p[0];if(p[1]>d)d=p[1]});if(h>=60)topAdd(a,b,c,d,h);
      // for sight lines from a home: the same, finer and exact - 10 m squares inside the building's own outline, every building from 10 m up
      for(let i=Math.floor(a/10);i<=Math.floor(c/10);i++)for(let j=Math.floor(b/10);j<=Math.floor(d/10);j++){const x=i*10+5,z=j*10+5;let q=false;for(let m=0,n=pts.length-1;m<pts.length;n=m++){const A=pts[m],B=pts[n];if((A[1]>z)!==(B[1]>z)&&x<(B[0]-A[0])*(z-A[1])/(B[1]-A[1])+A[0])q=!q}
        if(q){const k=i*8192+j;if((TOPF.get(k)||0)<h)TOPF.set(k,h)}}},topAt=(x,z)=>TOPG.get(Math.floor(x/30)*4096+Math.floor(z/30))||0,sigAt=(x,z)=>TOPF.get(Math.floor(x/10)*8192+Math.floor(z/10))||0;
  // tower names in Business Bay and Downtown: each one is drawn only when it is first shown, so a few hundred of them cost nothing at the start
  const TW0=new THREE.SpriteMaterial({transparent:true,opacity:0,depthTest:false});
  const twSprite=(t,y)=>{const sp=new THREE.Sprite(TW0),p=t.fl&2?1.6:1+Math.min(1.9,t.hr/320*1.9);sp.renderOrder=9;sp.visible=false;sp.center.set(.5,0);sp.userData={lbl:[5,.82],name:t.n,tw:t.i,lazy:1,pri:p,p0:p,dk:0};sp.position.set(t.x,y,t.z);CTX.add(sp);LBL.push(sp);return sp};
  const twTex=(sp,t)=>{const c=document.createElement('canvas'),k=MOB?1.1:1.4,x=c.getContext('2d'),F=`700 ${28*k}px Inter,system-ui,sans-serif`;x.font=F;const w=Math.ceil(x.measureText(t.n).width)+28*k;c.width=w;c.height=46*k;x.font=F;
    x.fillStyle=t.st?'rgba(64,44,8,.88)':'rgba(11,18,34,.82)';x.beginPath();x.roundRect?x.roundRect(0,0,w,46*k,12*k):x.rect(0,0,w,46*k);x.fill();x.fillStyle=t.st?'#ffd9a0':'#fff';x.textBaseline='middle';x.fillText(t.n,14*k,23*k);
    const tx=new THREE.CanvasTexture(c);tx.encoding=THREE.sRGBEncoding;sp.material=new THREE.SpriteMaterial({map:tx,depthTest:false,transparent:true,fog:false,opacity:0});sp.userData.lbl=[w/46/k,.82]};
  // ---- Al Habtoor City, laid out from the developer's own site plan: hotels by Sheikh Zayed Road, residences behind, boulevard between ----
  const HCT={s:.336,th:.8557,x:-130.4,z:-53},HCc=Math.cos(HCT.th),HCs=Math.sin(HCT.th);
  const toPlan=(x,z)=>{const dx=x-HCT.x,dz=z-HCT.z;return[(dx*HCc-dz*HCs)/HCT.s,(dx*HCs+dz*HCc)/HCT.s]};
  const hcW=(px,py,y)=>new THREE.Vector3(HCT.x+(px*HCc+py*HCs)*HCT.s,y,HCT.z+(-px*HCs+py*HCc)*HCT.s);
  const inHC=(x,z)=>{if(SAK)return false;const[px,py]=toPlan(x,z);return px>305&&px<1215&&py>165&&py<985&&!(px<575&&py>705)};
  if(!SAK){[[870,597,1023,683,213],[1003,810,1157,903,307],[677,850,830,943,307],[873,239,1037,310,150],[1053,233,1133,517,157],[637,237,847,513,64]].forEach(R=>topPts([[R[0],R[1]],[R[2],R[1]],[R[2],R[3]],[R[0],R[3]]].map(q=>{const v=hcW(q[0],q[1],0);return[v.x,v.z]}),R[4]));if(!SAK){}topAdd(440,-460,560,-310,360);}
  const WATU={uT:{value:0},uSunDir:{value:new THREE.Vector3(.3,.8,.4)},uSun:{value:new THREE.Color(1,1,1)},uDeep:{value:new THREE.Color(.03,.19,.26)},uTop:skyU.top,uHor:skyU.hor},WFALL=[];
  const WATER=(()=>{const m=new THREE.ShaderMaterial({uniforms:Object.assign(THREE.UniformsUtils.clone(THREE.UniformsLib.fog),WATU),fog:true,side:THREE.DoubleSide,
      vertexShader:'varying vec3 vW;\n#include <fog_pars_vertex>\nvoid main(){vec4 wp=modelMatrix*vec4(position,1.0);vW=wp.xyz;vec4 mvPosition=viewMatrix*wp;gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}',
      fragmentShader:`uniform float uT;uniform vec3 uSunDir;uniform vec3 uSun;uniform vec3 uDeep;uniform vec3 uTop;uniform vec3 uHor;varying vec3 vW;
#include <common>
#include <fog_pars_fragment>
float hsh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p);vec2 f=fract(p);f=f*f*f*(f*(f*6.0-15.0)+10.0);return mix(mix(hsh(i),hsh(i+vec2(1.0,0.0)),f.x),mix(hsh(i+vec2(0.0,1.0)),hsh(i+vec2(1.0,1.0)),f.x),f.y);}
float wh(vec2 p,float fa){mat2 r=mat2(.8,.6,-.6,.8);vec2 q=mat2(.966,.259,-.259,.966)*p;float h=vn(q*.05+vec2(uT*.05,uT*.03));q=r*q;h+=.5*vn(q*.13+vec2(-uT*.1,uT*.07));q=r*q;h+=fa*.3*vn(q*.41+vec2(uT*.2,-uT*.16));q=r*q;h+=fa*fa*.17*vn(q*1.15+vec2(-uT*.4,uT*.31));return h;}
void main(){vec2 p=vW.xz;float d=distance(cameraPosition,vW);float fa=1.0/(1.0+d*.004);float h0=wh(p,fa);vec2 g=vec2(wh(p+vec2(.8,0.0),fa)-h0,wh(p+vec2(0.0,.8),fa)-h0)*(.9+1.6*fa);
 vec3 n=normalize(vec3(-g.x*2.0,1.0,-g.y*2.0));vec3 v=normalize(cameraPosition-vW);float fr=pow(1.0-max(dot(n,v),0.0),4.0)*.8+.06;vec3 r=reflect(-v,n);r.y=abs(r.y);
 vec3 sky=mix(uHor,uTop,clamp(r.y*1.5,0.0,1.0));float sd=max(dot(r,normalize(uSunDir)),0.0);vec3 col=mix(uDeep,sky,fr)+uSun*(pow(sd,300.0)*1.1*fa+pow(sd,30.0)*.05);
 gl_FragColor=vec4(col,1.0);
#include <tonemapping_fragment>
#include <encodings_fragment>
#include <fog_fragment>
}`});m.color=new THREE.Color();return m})();
  const HCL=[],HCM=[],HCN=new THREE.Color(.5,.45,.39),HCNK=(m,k)=>{if(m.userData.c0!==undefined){m.color.setHex(m.userData.c0);m.color.r*=1-(1-HCN.r)*k;m.color.g*=1-(1-HCN.g)*k;m.color.b*=1-(1-HCN.b)*k}};let HCDEC=null;
  // a label: a name, and an optional second line under it
  const tagSprite=(t1,t2,size,acc)=>{const c=document.createElement('canvas'),g=c.getContext('2d'),F1='700 46px Inter,system-ui,sans-serif',F2='600 34px Inter,system-ui,sans-serif';g.font=F1;let W=g.measureText(t1).width;if(t2){g.font=F2;W=Math.max(W,g.measureText(t2).width)}
    W=Math.ceil(W)+60;const H=t2?140:92;c.width=W;c.height=H;g.fillStyle='rgba(16,25,43,.93)';g.beginPath();g.roundRect?g.roundRect(0,0,W,H,22):g.rect(0,0,W,H);g.fill();g.fillStyle=acc||'#e3c48f';g.fillRect(0,0,10,H);
    g.textBaseline='middle';g.fillStyle='#fff';g.font=F1;g.fillText(t1,32,t2?46:48);if(t2){g.fillStyle='#e3c48f';g.font=F2;g.fillText(t2,32,102)}
    const tx=new THREE.CanvasTexture(c);tx.encoding=THREE.sRGBEncoding;const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,depthTest:false,fog:false,transparent:true}));sp.renderOrder=12;sp.userData={lbl:[W/H,(size||1)*(t2?1.5:1)],name:t1};LBL.push(sp);return sp};
  function habCity(){const g=new THREE.Group();g.position.set(HCT.x,0,HCT.z);g.rotation.y=HCT.th;const s=HCT.s,CR=[300,160,1220,990];
    const tex=new THREE.TextureLoader().load(MOB?'area/hc-plan.webp?v=70':'area/hc-plan-4k.webp?v=70');tex.encoding=THREE.sRGBEncoding;tex.anisotropy=8;
    // a horizontal piece of the site plan, at height y
    const patch=(x0,y0,x1,y1,y,alpha)=>{const ge=new THREE.PlaneGeometry((x1-x0)*s,(y1-y0)*s),u0=(x0-CR[0])/(CR[2]-CR[0]),u1=(x1-CR[0])/(CR[2]-CR[0]),v1=1-(y0-CR[1])/(CR[3]-CR[1]),v0=1-(y1-CR[1])/(CR[3]-CR[1]);
      ge.setAttribute('uv',new THREE.Float32BufferAttribute([u0,v1,u1,v1,u0,v0,u1,v0],2));
      const m=new THREE.Mesh(ge,DETAIL(new THREE.MeshLambertMaterial({map:tex,transparent:!!alpha,depthWrite:!alpha,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3})));m.rotation.x=-Math.PI/2;m.position.set((x0+x1)/2*s,y,(y0+y1)/2*s);m.receiveShadow=true;g.add(m);return m};
    HCDEC=patch(CR[0],CR[1],CR[2],CR[3],1.06,true);HCDEC.renderOrder=1;
    const fac=(map,col,sh,rep)=>{const t=map.clone();t.needsUpdate=true;t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rep)t.repeat.set(rep,rep);const m=new THREE.MeshPhongMaterial({map:t,color:col,shininess:sh,specular:0x333a44,envMap:ENV,reflectivity:.12,combine:THREE.MixOperation,side:THREE.DoubleSide});m.userData.c0=col;HCM.push(m);return m};
    // residential towers: blue glass between stone piers (canvas texture), hotels in stone
    const T_DECO=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
      for(let r=0;r<4;r++){const Y=r*64,gr=x.createLinearGradient(0,Y,0,Y+64);gr.addColorStop(0,'#5f86b3');gr.addColorStop(1,'#33557f');x.fillStyle=gr;x.fillRect(0,Y,256,64);x.fillStyle='#c9d2dc';x.fillRect(0,Y+60,256,4)}
      x.fillStyle='#e6dcc6';for(let k=0;k<4;k++){x.fillRect(k*64,0,14,256);x.fillStyle='#d8ccb2';x.fillRect(k*64+30,0,5,256);x.fillStyle='#e6dcc6'}
      const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t})();
    // the hotels' fronts: cream limestone with a fine, regular grid of tall windows in pairs (ten floors and eight bays to every 32 m), a string course under each floor; and the same windows lit, for the night
    const hotelTex=lit=>{const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d'),FL=102.4,BW=128;let h=7;const rnd=()=>(h=(h*16807)%2147483647)/2147483647;
      x.fillStyle=lit?'#000':'#efe6d3';x.fillRect(0,0,1024,1024);
      for(let r=0;r<10;r++){const Y=r*FL;if(!lit){x.fillStyle='#d9ccb2';x.fillRect(0,Y+FL-9,1024,3);x.fillStyle='#f7f0e1';x.fillRect(0,Y+FL-6,1024,6)}
        for(let k=0;k<8;k++){const X=k*BW;if(!lit){x.fillStyle='rgba(120,100,70,.12)';x.fillRect(X+12,Y,1.5,FL-9);x.fillRect(X+114,Y,1.5,FL-9)}
          [26,72].forEach(o=>{if(lit){if(rnd()<.4){const w=170+rnd()*85|0;x.fillStyle='rgb('+w+','+(w*.8|0)+','+(w*.5|0)+')';x.fillRect(X+o,Y+20,30,FL-44)}}
            else{const g=x.createLinearGradient(0,Y+20,0,Y+FL-24);g.addColorStop(0,'#6f86a3');g.addColorStop(1,'#2b394b');x.fillStyle='#d3c6aa';x.fillRect(X+o-2,Y+18,34,FL-40);x.fillStyle=g;x.fillRect(X+o,Y+20,30,FL-44);x.fillStyle='rgba(255,255,255,.2)';x.fillRect(X+o,Y+20,30,2)}})}}
      const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=lit?THREE.LinearEncoding:THREE.sRGBEncoding;t.anisotropy=8;return t};
    const mHotel=fac(hotelTex(false),0xfff7ea,14,.5),mBand=fac(T_GLASS,0x70849c,70),mSlate=new THREE.MeshLambertMaterial({color:0x566069}),mVerd=new THREE.MeshLambertMaterial({color:0x7fa193});mHotel.userData.lit=hotelTex(true);
    const mDeco=fac(T_DECO,0xffffff,45),mStone=fac(T_DAY,0xf3e8d2,10),mDark=fac(T_GLASS,0xa99b84,60),mPod=(()=>{const mk=()=>{const c=document.createElement('canvas');c.width=c.height=512;return c},c=mk(),e=mk(),x=c.getContext('2d'),y=e.getContext('2d'),S=32,Y=m=>512-m*S;y.fillStyle='#000';y.fillRect(0,0,512,512);
      x.fillStyle='#d8ccb6';x.fillRect(0,0,512,512);x.strokeStyle='rgba(118,102,78,.2)';x.lineWidth=1;for(let m=0;m<16;m+=.5){x.beginPath();x.moveTo(0,Y(m)+.5);x.lineTo(512,Y(m)+.5);for(let k=(m*2%2?.6:0);k<16;k+=1.2){x.moveTo(k*S+.5,Y(m));x.lineTo(k*S+.5,Y(m+.5))}x.stroke()}
      const R=(q,X,B,W,H,f)=>{q.fillStyle=f;q.fillRect(X*S,Y(B+H),W*S,H*S)},arch=(q,cx,r,b,f)=>{q.beginPath();q.moveTo((cx-r)*S,Y(b));q.lineTo((cx-r)*S,Y(3.1));q.arc(cx*S,Y(3.1),r*S,Math.PI,0);q.lineTo((cx+r)*S,Y(b));q.closePath();q.fillStyle=f;q.fill()};
      R(x,0,0,16,.38,'#bdb19a');R(x,0,5.25,16,.4,'#ebe2d0');R(x,0,5.13,16,.12,'#a89b82');R(x,0,11.62,16,.38,'#ebe2d0');R(x,0,11.5,16,.12,'#a89b82');R(x,0,15.6,16,.4,'#ebe2d0');
      for(let k=0;k<4;k++){const cx=k*4+2,g=x.createLinearGradient(0,Y(4.6),0,Y(.38));g.addColorStop(0,'#27364a');g.addColorStop(.55,'#3c4a5a');g.addColorStop(1,'#77684d');arch(x,cx,1.72,.0,'#efe7d6');arch(x,cx,1.5,.38,g);
        const w=y.createLinearGradient(0,Y(4.6),0,Y(.38));w.addColorStop(0,'#6a5433');w.addColorStop(1,'#ffdfa6');arch(y,cx,1.5,.38,w);
        x.fillStyle='#2a2f38';x.fillRect(cx*S-1,Y(4.6),2,4.2*S);x.fillRect((cx-1.5)*S,Y(3.1)-1,3*S,2);y.fillStyle='#000';y.fillRect(cx*S-1,Y(4.6),2,4.2*S);
        [6.3,9.2,12.6].forEach((b,r)=>[-.95,.95].forEach(o=>{R(x,cx+o-.78,b-.12,1.56,2.3,'#efe7d6');R(x,cx+o-.66,b,1.32,2.06,r===1?'#3d5068':'#34465c');R(x,cx+o-.03,b,.06,2.06,'#d8ccb6');R(x,cx+o-.9,b-.24,1.8,.12,'#a89b82');if((k+r)%2===0)R(y,cx+o-.66,b,1.32,2.06,'#8a6a3a')}))}
      const t=new THREE.CanvasTexture(c),te=new THREE.CanvasTexture(e);[t,te].forEach(q=>{q.wrapS=q.wrapT=THREE.RepeatWrapping;q.anisotropy=8});t.encoding=THREE.sRGBEncoding;te.encoding=THREE.sRGBEncoding;
      const m=new THREE.MeshLambertMaterial({map:t,emissiveMap:te,emissive:0xffffff,emissiveIntensity:.1});NIGHTM.push([m,.1,.95]);return m})();const mPod2=(()=>{const m=mPod.clone();m.map=mPod.map.clone();m.map.needsUpdate=true;m.map.repeat.set(1,16/18);NIGHTM.push([m,.1,.95]);return m})();
    const prism=(R,h0,h1,mat,cap)=>{const[x0,y0,x1,y1]=R,P=[[x0,y0],[x1,y0],[x1,y1],[x0,y1]].map(p=>[p[0]*s,p[1]*s]),pos=[],uv=[],idx=[];let L=0;
      P.forEach((a,i)=>{const q=P[(i+1)%4],l=Math.hypot(q[0]-a[0],q[1]-a[1]),b=i*4;pos.push(a[0],h0,a[1],q[0],h0,q[1],a[0],h1,a[1],q[0],h1,q[1]);uv.push(L/16,h0/16,(L+l)/16,h0/16,L/16,h1/16,(L+l)/16,h1/16);idx.push(b,b+2,b+1,b+1,b+2,b+3);L+=l});
      const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));ge.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));ge.setIndex(idx);ge.computeVertexNormals();
      const m=new THREE.Mesh(ge,mat);m.castShadow=m.receiveShadow=true;g.add(m);
      if(cap==='plan')patch(x0,y0,x1,y1,h1+.08);else{const c=new THREE.Mesh(new THREE.PlaneGeometry((x1-x0)*s,(y1-y0)*s),new THREE.MeshLambertMaterial({color:cap||0xd8d2c6}));c.rotation.x=-Math.PI/2;c.position.set((x0+x1)/2*s,h1+.05,(y0+y1)/2*s);c.receiveShadow=true;g.add(c)}};
    const ins=(R,d)=>[R[0]+d,R[1]+d,R[2]-d,R[3]-d];
    const dome=(px,py,y,r,col)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,20,12,0,Math.PI*2,0,Math.PI/2),new THREE.MeshPhongMaterial({color:col,shininess:70}));m.position.set(px*s,y,py*s);m.castShadow=true;g.add(m)};
    const name=(t,px,py,y)=>{const sp=tagSprite(t,null,1.05);sp.position.set(px*s,y,py*s);g.add(sp);HCL.push(sp)};
    // hotels block: podium with the pool courtyard, Habtoor Palace, V Hotel (with The Atrium and La Perle), Hilton
    prism([590,230,1140,520],0,12,mPod,'plan');
    [[637,237,727,513],[727,237,847,264],[727,488,847,513]].forEach(R=>{prism(R,12,56,mHotel,0xcfc7b8);prism(ins(R,2.5),56,60.5,mSlate,0x4d565f)});       // Al Habtoor Palace: limestone wings under slate mansard roofs
    [[637,237],[821,237],[637,487],[821,487]].forEach(([x,y])=>{prism([x,y,x+26,y+26],56,64,mHotel,0x7c8a94);dome(x+13,y+13,64,3.8,0x6aa392)});dome(668,378,60.5,10,0x6aa392);
    // V Hotel: a limestone tower with a tall bay of glass in the middle of each long side, a recessed band of glass under its top
    {const R=[873,239,1037,310];prism(R,12,134,mHotel,0xcfc7b8);prism(ins(R,4),134,145,mBand,0x8f9aa5);prism(ins(R,2),145,150,mHotel,0xcfc7b8);prism([925,R[1]-.8,985,R[3]+.8],18,138,mBand,0x8f9aa5)}
    // Hilton: the same stone and windows, the glass bay on both long sides, and a top that steps back twice to a glass crown under the dome
    {const R=[1053,233,1133,517];prism(R,12,142,mHotel,0xcfc7b8);prism(ins(R,5),142,152,mHotel,0xcfc7b8);prism(ins(R,12),152,158,mHotel,0xcfc7b8);prism(ins(R,14),158,163,mVerd,0x6f9082);prism([R[0]-.8,345,R[2]+.8,405],18,146,mBand,0x8f9aa5);dome(1093,375,163,7,0x8fb3a5)}
    // residences: podium with the leisure deck, then Meera (213 m), Noora and Amna (307 m each), with stepped crowns
    prism([643,593,1163,947],0,18,mPod2,'plan');
    [['Meera Tower',[870,597,1023,683],213],['Noora Tower',[1003,810,1157,903],307],['Amna Tower',[677,850,830,943],307]].forEach(([n,R,H])=>{
      prism(R,18,H*.8,mDeco,0xcfc7b8);prism(ins(R,10),H*.8,H*.88,mDeco,0xcfc7b8);prism(ins(R,22),H*.88,H*.95,mDeco,0xcfc7b8);prism(ins(R,34),H*.95,H,mStone,0x8f9aa5);
      name(n,(R[0]+R[2])/2,(R[1]+R[3])/2,H+16)});
    name('Hilton Dubai Al Habtoor City',1093,375,163+18);name('V Hotel Dubai',955,275,150+16);name('Al Habtoor Palace',700,375,82);name('La Perle',905,330,34);

    // trees along the boulevard, in the gardens and around the blocks
    {const P=[],G=[];for(let x=320;x<=1240;x+=40){P.push([x,546.4],[x+20,585.7])}for(let y=250;y<=500;y+=36)G.push([578,y],[1150,y+10]);
      [[505,235],[500,470],[560,300],[560,440]].forEach(p=>G.push(p));
      HCTREE={g,palm:P.map(p=>[p[0]*s,1.06,p[1]*s]),shade:G.map(p=>[p[0]*s,1.06,p[1]*s])};setTimeout(()=>{if(PLANT)PLANT()},0)}
    // ---- Al Habtoor City Boulevard at street level: the street, kerbs, paving, lamps, café terraces and the names of its cafés and restaurants.
    //      The names are the ones alhabtoorcity.com lists on the boulevard; where each stands along the street is approximate. ----
    if(STREET&&STREET.userData.L){const U=STREET.userData,B=new THREE.Group();B.position.copy(g.position);B.rotation.y=g.rotation.y;STREET.add(B);const X0=300,X1=1262;
      const quad=(x0,y0,x1,y1,h,mat)=>{const a=x0*s,b=x1*s,c=y0*s,d=y1*s,ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute([a,h,c,b,h,c,a,h,d,b,h,d],3));ge.setAttribute('uv',new THREE.Float32BufferAttribute([0,a,0,b,d-c,a,d-c,b],2));ge.setIndex([0,2,1,1,2,3]);ge.computeVertexNormals();const m=new THREE.Mesh(ge,mat);m.receiveShadow=true;B.add(m);return m};
      const r3=U.road.clone();r3.needsUpdate=true;r3.repeat.set(1/((583-550)*s),1/12);const pav=U.pav;
      quad(X0,550,X1,583,1.075,U.L({map:r3}));quad(X0,520,X1,549.2,1.085,pav);quad(X0,583.8,X1,593,1.085,pav);
      const kerb=new THREE.MeshLambertMaterial({color:0xbdb8ad});[[549.2,550],[583,583.8]].forEach(([a,b])=>{const m=new THREE.Mesh(new THREE.BoxGeometry((X1-X0)*s,.16,(b-a)*s),kerb);m.position.set((X0+X1)/2*s,1.14,(a+b)/2*s);m.castShadow=m.receiveShadow=true;B.add(m)});
      // the oval garden with the two fountain pools in front of the hotels, straight ahead of the tower's entrance (from the same master plan)
      {const cx=538.05*s,cy=375.5*s,put=(pts,y,mat)=>{const m=new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(pts)),mat);m.rotation.x=-Math.PI/2;m.position.y=y;m.receiveShadow=true;B.add(m);return m},
          stad=(hw,hl)=>{const o=[],c=hl-hw;for(let i=0;i<=16;i++){const a=Math.PI*i/16;o.push(new THREE.Vector2(cx+Math.cos(a)*hw,-(cy+c+Math.sin(a)*hw)))}for(let i=0;i<=16;i++){const a=Math.PI+Math.PI*i/16;o.push(new THREE.Vector2(cx+Math.cos(a)*hw,-(cy-c+Math.sin(a)*hw)))}return o},
          rc=(hx,hy,oy)=>[[-hx,-hy],[hx,-hy],[hx,hy],[-hx,hy]].map(q=>new THREE.Vector2(cx+q[0],-(cy+oy+q[1])));
        const stone=new THREE.MeshLambertMaterial({color:0xd9d3c6}),water=new THREE.MeshPhongMaterial({color:0x2f8fb8,shininess:60,specular:0x4a5560,emissive:0x0a2c3c,emissiveIntensity:.3}),add=(geo,mat,x,y,z)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;B.add(m);return m};
        quad(506.5,226,572,520,1.07,U.L({map:U.asph}));put(stad(10.6,24),1.082,U.L({color:0xcfcabf}));put(stad(10.25,23.65),1.09,U.L({map:U.grass}));put(stad(8.3,21.7),1.098,U.L({map:U.pav.map,color:0xf2eee6}));put(rc(7.6,6.2,0),1.104,U.L({map:U.pav.map,color:0xc9967f}));
        [-13.1,13.1].forEach(o=>{add(new THREE.BoxGeometry(7.5,.42,7.5),stone,cx,1.3,cy+o);const wq=new THREE.Mesh(new THREE.PlaneGeometry(6.9,6.9),water);wq.rotation.x=-Math.PI/2;wq.position.set(cx,1.53,cy+o);B.add(wq);
          [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(q=>{add(new THREE.CylinderGeometry(3.25,3.25,.42,22),stone,cx+q[0]*3.3,1.3,cy+o+q[1]*3.3);const wc=new THREE.Mesh(new THREE.CircleGeometry(2.92,22),water);wc.rotation.x=-Math.PI/2;wc.position.set(cx+q[0]*3.3,1.53,cy+o+q[1]*3.3);B.add(wc)})});
        add(new THREE.CylinderGeometry(3.1,3.1,.5,26),stone,cx,1.34,cy);{const wc=new THREE.Mesh(new THREE.CircleGeometry(2.75,26),water);wc.rotation.x=-Math.PI/2;wc.position.set(cx,1.61,cy);B.add(wc)}
        add(new THREE.CylinderGeometry(.8,.95,1,16),stone,cx,2.05,cy);add(new THREE.CylinderGeometry(.28,.36,.55,12),stone,cx,2.8,cy);add(new THREE.CylinderGeometry(.04,.24,1.5,8),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7}),cx,3.8,cy).castShadow=false}
      // names over the shopfronts on the residences' side
      const sign=(t,x)=>{const c=document.createElement('canvas');c.width=1024;c.height=128;const q=c.getContext('2d');q.fillStyle='#161d2c';q.fillRect(0,0,1024,128);q.strokeStyle='#c29a5b';q.lineWidth=4;q.strokeRect(6,6,1012,116);q.fillStyle='#f3ead8';q.font='600 62px Georgia,"Times New Roman",serif';q.textAlign='center';q.textBaseline='middle';try{q.letterSpacing='9px'}catch(e){}q.fillText(t,512,68,960);
        const tx=new THREE.CanvasTexture(c);tx.encoding=THREE.sRGBEncoding;tx.anisotropy=8;const m=new THREE.Mesh(new THREE.PlaneGeometry(8.4,1.05),new THREE.MeshBasicMaterial({map:tx}));m.position.set(x*s,5.46,593*s-.14);m.rotation.y=Math.PI;B.add(m)};
      const SHOPS=[['IL PASTAIO',706],['FUZE CAFFE',806],['SIRALI',906],['MADE CAFÉ & EATERY',1006],['MOTTO BY MADE',1106]];SHOPS.forEach(([t,x])=>sign(t,x));
      // their terraces on the pavement: a parasol, a table and two chairs each
      {const pts=[];SHOPS.forEach(([t,x])=>[-15,-5,5,15].forEach(o=>pts.push([(x+o)*s,(589.6)*s])));const M=new THREE.Matrix4();
        const can=new THREE.InstancedMesh(new THREE.ConeGeometry(1.22,.46,8,1,true).translate(0,2.52,0),new THREE.MeshLambertMaterial({color:0xf1e9da,side:THREE.DoubleSide}),pts.length);
        const fur=new THREE.InstancedMesh(mergeG([new THREE.CylinderGeometry(.028,.028,2.5,6).translate(0,1.25,0),new THREE.CylinderGeometry(.36,.36,.04,14).translate(0,.75,0),new THREE.CylinderGeometry(.2,.24,.04,10).translate(0,.02,0),
          new THREE.BoxGeometry(.4,.05,.4).translate(-.62,.46,0),new THREE.BoxGeometry(.05,.42,.4).translate(-.82,.68,0),new THREE.BoxGeometry(.4,.05,.4).translate(.62,.46,0),new THREE.BoxGeometry(.05,.42,.4).translate(.82,.68,0),
          new THREE.BoxGeometry(.3,.44,.3).translate(-.62,.22,0),new THREE.BoxGeometry(.3,.44,.3).translate(.62,.22,0)]),new THREE.MeshLambertMaterial({color:0x4a3b2c}),pts.length);
        pts.forEach((q,i)=>{M.makeTranslation(q[0],1.09,q[1]);can.setMatrixAt(i,M);fur.setMatrixAt(i,M)});[can,fur].forEach(m=>{m.castShadow=true;m.frustumCulled=false;B.add(m)})}
      // lamps on both kerbs (they stand in the city for every view), and strings of little lights on the palms at night
      {const a=[];for(let x=340;x<=1240;x+=80){let v=hcW(x,548,1.06);a.push([v.x,1.06,v.z]);v=hcW(x+40,584.6,1.06);a.push([v.x,1.06,v.z])}LAMP.add('low',a);
        const fp=[];for(let x=320;x<=1240;x+=40)[[x,546.4],[x+20,585.7]].forEach(([px,py])=>{for(let i=0;i<12;i++){const an=i*1.9;fp.push(px*s+Math.cos(an)*.34,1.5+i*.36,py*s+Math.sin(an)*.34)}});
        const fg=new THREE.BufferGeometry();fg.setAttribute('position',new THREE.Float32BufferAttribute(fp,3));FAIRY=new THREE.Points(fg,new THREE.PointsMaterial({color:0xffd9a0,size:.3,sizeAttenuation:true,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));FAIRY.frustumCulled=false;FAIRY.visible=false;FAIRY.position.copy(g.position);FAIRY.rotation.y=g.rotation.y;CTX.add(FAIRY)}}
    return g}
  // Burj Al Arab, 8.2 km to the south-west on its island off Jumeirah beach, where it stands (25.1413 N, 55.1853 E): the sail - a bow that curves up from the sea side to the mast head, the white fabric wall towards the shore -
  // the mast to 321 m, the helipad, the island and the bridge to the beach. Lit at night. It is drawn clear of the haze, as it shows on the horizon on a clear day.
  const BAX=-6834,BAZ=4519;let BAR=null;
  function burjArab(){const g=new THREE.Group(),H=282,U0=80,W0=106,N=24,su=[-.7071,-.7071],sv=[.7071,-.7071],P=(u,v,y)=>[BAX+su[0]*u+sv[0]*v,y,BAZ+su[1]*u+sv[1]*v],pos=[],col=[],idx=[];
    const ring=y=>{const t=y/H,U=U0*Math.pow(Math.max(0,1-t*t),.55),W=W0*(.2+.8*U/U0);return[[0,-W/2],[0,W/2],[U*.62,W*.3],[U,0],[U*.62,-W*.3]].map(([u,v])=>P(u,v,y+6))};
    for(let j=0;j<N;j++){const a=ring(H*j/N),b=ring(H*(j+1)/N);for(let i=0;i<5;i++){const k=(i+1)%5,base=pos.length/3,c=i===0?[1,1,1]:[.62,.76,.93],sh=i===0?1:1-.12*(j%2);
      [a[i],a[k],b[i],b[k]].forEach(p=>{pos.push(p[0],p[1],p[2]);col.push(c[0]*sh,c[1]*sh,c[2]*sh)});idx.push(base,base+1,base+2,base+1,base+3,base+2)}}
    const bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));bg.setAttribute('color',new THREE.Float32BufferAttribute(col,3));bg.setIndex(idx);bg.computeVertexNormals();
    const M=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide,emissive:0xbcd6ff,emissiveIntensity:0,fog:false}),Wm=new THREE.MeshLambertMaterial({color:0xf2f5f8,emissive:0xcfe2ff,emissiveIntensity:0,fog:false}),S=new THREE.MeshLambertMaterial({color:0xd9cfb8,fog:false});
    const at=(m,u,v,y)=>{const p=P(u,v,y);m.position.set(p[0],p[1],p[2]);g.add(m);return m};g.add(new THREE.Mesh(bg,M));
    at(new THREE.Mesh(new THREE.CylinderGeometry(1.1,3.6,100,8),Wm),3,0,271);                    // the mast
    at(new THREE.Mesh(new THREE.CylinderGeometry(12,12,1.6,20),Wm),-16,0,216);                    // the helipad, out over the shore side
    at(new THREE.Mesh(new THREE.BoxGeometry(22,2.4,3),Wm),-6,0,213).rotation.y=Math.atan2(-su[1],su[0]);
    at(new THREE.Mesh(new THREE.CylinderGeometry(80,86,6,30),S),36,0,3);                         // the island
    at(new THREE.Mesh(new THREE.BoxGeometry(300,3,11),S),-190,0,4.5).rotation.y=Math.atan2(-su[1],su[0]);   // the bridge to the beach
    g.userData.mats=[M,Wm];BAR=g;return g}
  function burj(X,Z){const g=new THREE.Group(),tB=T_GLASS.clone();tB.needsUpdate=true;tB.repeat.set(1/10,1/10);tB.wrapS=tB.wrapT=THREE.RepeatWrapping;
    const mat=new THREE.MeshPhongMaterial({map:tB,color:0xd6dde6,shininess:60,specular:0x667788,envMap:ENV,reflectivity:.3,combine:THREE.MixOperation});
    const wing=(L,a,w=27)=>{const s=new THREE.Shape(),r=w/2,c=Math.cos(a),n=Math.sin(a),P2=(u,v)=>[u*c-v*n,u*n+v*c];let q=P2(0,-r);s.moveTo(q[0],q[1]);q=P2(L-r,-r);s.lineTo(q[0],q[1]);
      for(let i=1;i<=12;i++){const t=-Math.PI/2+Math.PI*i/12;q=P2(L-r+Math.cos(t)*r,Math.sin(t)*r);s.lineTo(q[0],q[1])}q=P2(0,r);s.lineTo(q[0],q[1]);return s};
    const ex=(shape,h0,h1)=>{const m=new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth:h1-h0,bevelEnabled:false,curveSegments:16}),mat);m.rotation.x=-Math.PI/2;m.position.y=h0;m.castShadow=true;g.add(m)};
    const A0=.35,cyl=(r0,r1,h0,h1,seg=24)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r0,h1-h0,seg),mat);m.position.y=(h0+h1)/2;m.castShadow=true;g.add(m)};
    for(let w=0;w<3;w++){const a=A0+w*2*Math.PI/3;let L=62,h=0;for(let k=0;L>17;k++){const top=k===0?150:150+(3*k+w)*21;ex(wing(L,a),h,top);h=top;L-=6.5}}
    cyl(22,20,0,560);cyl(20,14,560,640,16);cyl(14,7,640,700,12);cyl(6,.8,700,828,10);
    g.position.set(X,0,Z);BURJ=g;return g}
  Promise.all([fetch('area/sk/ctx.json?v=97').then(r=>r.json()),fetch('area/sk/bb.json?v=97').then(r=>r.json()).catch(()=>null)]).then(([D,BB])=>{if(BB&&BB.R)fetch('area/sk/gd.json?v=97').then(r=>r.json()).then(d=>{try{gdInit(d,D.W,BB.R)}catch(e){console.warn('district ground:',e&&e.message)}
      fetch('area/sk/gd2.json?v=97').then(r=>r.json()).then(d2=>{try{if(GD&&GD.add)GD.add(d2)}catch(e){console.warn('outer ground:',e&&e.message)}}).catch(()=>{})}).catch(()=>{});GEO=D.G;SEAP=D.SEA;loadMapGround();
    if(D.SEA)flat('sea',[D.SEA],0x17496e,.3);flat('water',D.W,0x1f6aa0,.55);flat('park',D.K,0x1f4a35,.45);
    // with the realistic ground the water is a real surface on top of it, drawn to the surveyed banks near the tower: it moves, mirrors the sky and catches the sun
    if(GREAL&&!SAK){flat('water',[BANK[0].concat(BANK[1])],0x1f6aa0,.57);['sea','water'].forEach(k=>(FLAT[k]||[]).forEach(m=>{m.material=WATER;m.receiveShadow=false;if(k==='water')m.position.y=.97-.55}))}
    if(!GREAL)ribbon('water',D.R.filter(r=>r[0]===3).map(r=>[70,r.slice(1)]),0x1f6aa0,.55);
    ribbon('road',D.R.filter(r=>r[0]<3).map(r=>[[26,18,12][r[0]],r.slice(1)]),0x46557a,.8);
    // ---- Sheikh Zayed Road as it is built here: two carriageways with their lanes marked, rising onto the bridge over the canal (16 lanes across, 8.5 m clear above the water) ----
    if(!SAK){const an=ren.capabilities.getMaxAnisotropy(),laneTex=(nl,rw,yl)=>{const c=document.createElement('canvas');c.width=512;c.height=128;const q=c.getContext('2d'),W=460,k=W/rw;q.fillStyle='#3d4045';q.fillRect(0,0,W,128);
        for(let i=0;i<900;i++){const v=50+Math.floor(Math.random()*22);q.fillStyle=`rgba(${v},${v+2},${v+5},.5)`;q.fillRect(Math.random()*W,Math.random()*128,2+Math.random()*3,1.5)}
        const x0=(rw-nl*3.65)/2;for(let j=0;j<=nl;j++){const x=(x0+j*3.65)*k;q.fillStyle=j===yl?'#e6c552':'#eceae4';if(j===0||j===nl)q.fillRect(x-1.6,0,3.2,128);else q.fillRect(x-1.4,0,2.8,34)}
        q.fillStyle='#b8b3a8';q.fillRect(W,0,52,128);const t=new THREE.CanvasTexture(c);t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;t.anisotropy=an;return t};
      const secs=[];for(let t=-1000;t<=1400;t+=(t>=-130&&t<830?10:40)){const q=SZF.P(t,0);secs.push([q[0],q[1],1.08+SZF.H(t),t])}
      // after dark the road is lit like every other street: a row of lamps along each edge of each carriageway, one every 36 m, alternating, their light falling on the lanes (a light map of its own, laid along the road)
      const lmTex=(()=>{const c=document.createElement('canvas');c.width=64;c.height=256;const q=c.getContext('2d');q.fillStyle='#463e31';q.fillRect(0,0,64,256);
        [[5,64],[53,192],[5,320],[53,-64]].forEach(([x,y])=>{q.save();q.translate(x,y);q.scale(1,2.5);const g=q.createRadialGradient(0,0,0,0,0,46);g.addColorStop(0,'rgba(255,214,150,1)');g.addColorStop(.3,'rgba(255,204,134,.6)');g.addColorStop(.7,'rgba(255,196,124,.16)');g.addColorStop(1,'rgba(255,196,124,0)');q.fillStyle=g;q.fillRect(-64,-64,128,128);q.restore()});
        const t=new THREE.CanvasTexture(c);t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;return t})();
      const deck=(r0,r1,tex)=>{const ge=sweep(secs,i=>{const t=secs[i][3],dn=t>5&&t<694?-1.7:-(SZF.H(t)+.4);return[[r0-.6,.9,.95],[r0-.2,.9,.95],[r0-.2,0,.95],[r0-.2,0,0],[r1+.2,0,.9],[r1+.2,0,.95],[r1+.2,.9,.95],[r1+.6,.9,.95],[r1+.6,dn,.95],[r0-.6,dn,.95],[r0-.6,.9,.95]]},12),mt=new THREE.MeshLambertMaterial({map:tex,lightMap:lmTex,lightMapIntensity:0});ge.setAttribute('uv2',new THREE.Float32BufferAttribute(Array.from(ge.attributes.uv.array,(v,k)=>k&1?v/3:v),2));NIGHTL.push([mt,10]);const m=new THREE.Mesh(ge,mt);m.castShadow=m.receiveShadow=true;CTX.add(m)};
      deck(-16.5,16.5,laneTex(8,33.4,8));deck(21.5,50.5,laneTex(7,29.4,0));
      const PP=[];[[[28,62,96,130,164,198,250,284,318,378,402,436,470,504,538,572,606,640,674],[-11.5,0,11.5]],[[28,62,96,128,182,238,272,306,364,398,440,474,508,542,576,610,644,678],[25.5,36,46.5]]].forEach(([ts,ls])=>ts.forEach(t=>{const h=SZF.H(t)-1.5;if(h>2.2)ls.forEach(lat=>PP.push([SZF.P(t,lat),h]))}));
      const pi=new THREE.InstancedMesh(new THREE.CylinderGeometry(1.15,1.15,1,10).translate(0,.5,0),new THREE.MeshLambertMaterial({color:0xb3aea3}),PP.length),M=new THREE.Matrix4();PP.forEach(([q,h],i)=>pi.setMatrixAt(i,M.makeScale(1,h,1).setPosition(q[0],.9,q[1])));pi.castShadow=true;pi.frustumCulled=false;CTX.add(pi)}
    // ---- signs on Sheikh Zayed Road: the Salik gates (Al Safa South and Al Safa North) where they really stand, and two advertising boards for the tower ----
    if(!SAK){const an=ren.capabilities.getMaxAnisotropy(),G=new THREE.Group();CTX.add(G);const grey=new THREE.MeshLambertMaterial({color:0x9aa0a4}),dark=new THREE.MeshLambertMaterial({color:0x3a3f45}),white=new THREE.MeshLambertMaterial({color:0xeceff0}),conc=new THREE.MeshLambertMaterial({color:0xc6c1b6}),
        add=(g,geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;g.add(o);return o},tex=c=>{const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=an;return t};
      // local frame of a sign: x runs along the road (t), z across it (lat)
      const at=(t,lat,y)=>{const q=SZF.P(t,lat),g=new THREE.Group();g.position.set(q[0],y===undefined?1.05:y,q[1]);g.rotation.y=Math.atan2(-SZF.u[1],SZF.u[0]);G.add(g);return g};
      // a gate: a white beam across the lanes on two grey posts, readers and cameras hanging under it; the name in Arabic and English on the side the cars come from
      const gate=(t,lat,W,dir,ar,en)=>{const g=at(t,lat),c=document.createElement('canvas');const sm=W<20;c.width=sm?800:2048;c.height=128;const q=c.getContext('2d');if(sm)q.translate(-1080,0);q.fillStyle='#f6f7f7';q.fillRect(0,0,2048,128);if(sm){q.fillStyle='#f39a1f';q.fillRect(1080,0,26,128)}
        q.fillStyle='#5b6066';q.beginPath();q.moveTo(0,0);q.lineTo(120,0);q.quadraticCurveTo(330,40,430,128);q.lineTo(0,128);q.fill();q.fillStyle='#f39a1f';q.beginPath();q.moveTo(120,0);q.lineTo(330,0);q.quadraticCurveTo(560,40,660,128);q.lineTo(430,128);q.quadraticCurveTo(330,40,120,0);q.fill();
        q.textBaseline='middle';q.textAlign='center';q.fillStyle='#5b6066';q.font='700 60px Inter,system-ui,sans-serif';q.fillText('SALIK  \u0633\u0627\u0644\u0643',850,66);q.fillStyle='#a33a1e';q.font='700 50px "Noto Naskh Arabic",Tahoma,Arial,sans-serif';q.fillText(ar,1480,34);q.font='700 46px Inter,system-ui,sans-serif';q.fillText(en,1480,94);
        const m=new THREE.MeshLambertMaterial({map:tex(c),emissive:0xffffff,emissiveIntensity:.05});m.emissiveMap=m.map;NIGHTM.push([m,.05,.62]);
        const y=6.4,h=2.15;add(g,new THREE.BoxGeometry(.7,h,W),white,0,y+h/2,0);[-1,1].forEach(s=>{const f=add(g,new THREE.PlaneGeometry(W-.1,h-.08),s===dir?white:m,s*.37,y+h/2,0);f.rotation.y=s*Math.PI/2;f.castShadow=false});
        [-1,1].forEach(s=>{add(g,new THREE.BoxGeometry(.75,y+h+.25,.75),grey,0,(y+h+.25)/2,s*(W/2+.36));add(g,new THREE.BoxGeometry(1.9,1,1.9),conc,0,.5,s*(W/2+.36))});add(g,new THREE.BoxGeometry(.9,.16,W),grey,0,y-.08,0);
        const n=Math.round(W/3.75);for(let i=0;i<n;i++){const z=-W/2+(i+.5)*W/n;add(g,new THREE.BoxGeometry(.5,.16,.9),dark,-dir*.1,y-.26,z);add(g,new THREE.BoxGeometry(.42,.2,.2),dark,-dir*.62,y-.3,z+.7)}};
      gate(-1056,1.2,34,1,'\u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0635\u0641\u0627 \u062c\u0646\u0648\u0628 \u0644\u0644\u062a\u0639\u0631\u0641\u0629','Al Safa South Toll Gate');gate(-819,36,30.4,-1,'\u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0635\u0641\u0627 \u062c\u0646\u0648\u0628 \u0644\u0644\u062a\u0639\u0631\u0641\u0629','Al Safa South Toll Gate');gate(-821,59.5,13,-1,'\u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0635\u0641\u0627 \u062c\u0646\u0648\u0628 \u0644\u0644\u062a\u0639\u0631\u0641\u0629','Al Safa South Toll Gate');gate(1405,0,34,1,'\u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0635\u0641\u0627 \u0634\u0645\u0627\u0644 \u0644\u0644\u062a\u0639\u0631\u0641\u0629','Al Safa North Toll Gate');gate(1427,31,31,-1,'\u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0635\u0641\u0627 \u0634\u0645\u0627\u0644 \u0644\u0644\u062a\u0639\u0631\u0641\u0629','Al Safa North Toll Gate');
      [['Salik gate \u00b7 Al Safa South',-930,19],['Salik gate \u00b7 Al Safa North',1416,16]].forEach(([n,t,l])=>{const q=SZF.P(t,l);label(n,q[0],34,q[1])});
      // the advertising: the tower's own picture on one side, its name, the leasing line and the company's mark on the other
      const AW=MOB?1024:2048,AH=AW*3/8,ac=document.createElement('canvas');ac.width=AW;ac.height=AH;const q=ac.getContext('2d'),at2=tex(ac),am=new THREE.MeshLambertMaterial({map:at2,emissive:0xffffff,emissiveMap:at2,emissiveIntensity:.1});NIGHTM.push([am,.1,.95]);let AIM=null;
      const art=()=>{q.setTransform(AW/2048,0,0,AW/2048,0,0);q.fillStyle='#0b1428';q.fillRect(0,0,2048,768);
        if(AIM){const k=920/946;q.drawImage(AIM,0,24,946,768/k,0,0,920,768);const g=q.createLinearGradient(640,0,922,0);g.addColorStop(0,'rgba(11,20,40,0)');g.addColorStop(1,'rgba(11,20,40,1)');q.fillStyle=g;q.fillRect(640,0,284,768)}
        q.textAlign='left';q.textBaseline='alphabetic';q.fillStyle='#e9c987';q.font='600 128px Georgia,"Times New Roman",serif';q.fillText('AL HABTOOR',960,196);q.fillText('TOWER',960,328);q.fillStyle='#c9a15a';q.fillRect(964,372,170,6);
        q.fillStyle='#ffffff';q.font='600 74px Inter,system-ui,sans-serif';q.fillText('Homes for rent',960,476);q.fillStyle='#c9d2e4';q.font='500 50px Inter,system-ui,sans-serif';q.fillText('Exclusive leasing',960,552);
        q.textAlign='right';q.direction='rtl';q.fillStyle='#e9c987';q.font='700 76px "Noto Naskh Arabic",Tahoma,Arial,sans-serif';q.fillText('\u0628\u0631\u062c \u0627\u0644\u062d\u0628\u062a\u0648\u0631',1980,330);q.direction='ltr';
        q.fillStyle='#ffffff';q.fillRect(924,614,1124,154);if(FAMIMG&&FAMIMG.complete&&FAMIMG.naturalWidth)q.drawImage(FAMIMG,960,630,122,122);else{q.fillStyle='#E8222E';q.fillRect(960,630,122,122);q.fillStyle='#fff';q.font='800 50px Inter,system-ui,sans-serif';q.textAlign='center';q.fillText('f\u00e4m',1021,714)}
        q.textAlign='left';q.fillStyle='#14181f';q.font='800 62px Inter,system-ui,sans-serif';q.fillText('f\u00e4m Properties',1112,712);q.textAlign='right';q.fillStyle='#E8222E';q.font='700 42px Inter,system-ui,sans-serif';q.fillText('Royals Team',2004,708);at2.needsUpdate=true};
      art();{const im=new Image();im.onload=()=>{AIM=im;art()};im.src='area/tower.jpg'}setTimeout(art,1500);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(art);
      // the board: 18 m by 6.75 m, a picture on both sides, on one steel mast with a service walk and lamps under the picture
      const board=(t,lat,turn,y0)=>{const g=at(t,lat);g.rotation.y+=turn;const W=18,H=W*3/8,yb=y0;add(g,new THREE.CylinderGeometry(.62,.82,yb+H*.6,18).translate(0,(yb+H*.6)/2,0),grey,0,0,0);add(g,new THREE.CylinderGeometry(1.5,1.7,.7,18),conc,0,.35,0);
        add(g,new THREE.BoxGeometry(1.5,H+.5,W+.5),dark,0,yb+H/2,0);[-1,1].forEach(s=>{const f=add(g,new THREE.PlaneGeometry(W,H),am,s*.77,yb+H/2,0);f.rotation.y=s*Math.PI/2;f.castShadow=false;add(g,new THREE.BoxGeometry(1.1,.1,W+.4),grey,s*1.35,yb-.5,0);
          for(let i=0;i<5;i++){const z=-W/2+(i+.5)*W/5;add(g,new THREE.BoxGeometry(1.7,.07,.07),grey,s*1.6,yb-.42,z);add(g,new THREE.BoxGeometry(.35,.2,.7),dark,s*2.45,yb-.34,z)}})};
      board(-318,-25.6,.12,17.2);board(-40,66,-.12,12.5)}
    // ---- the metro's Red Line as it is built: a concrete viaduct on single piers with two tracks in a trough, trains that slow down and stop, and Business Bay station under its golden shell ----
    {const TRK=D.L.filter(a=>a.length>60).slice(0,2);if(TRK.length===2){const an=ren.capabilities.getMaxAnisotropy(),M=new THREE.Matrix4();
      const near=(a,x,z)=>{let bd=1e18,bx=0,bz=0;for(let i=0;i+3<a.length;i+=2){const x1=a[i],z1=a[i+1],dx=a[i+2]-x1,dz=a[i+3]-z1,k=Math.max(0,Math.min(1,((x-x1)*dx+(z-z1)*dz)/(dx*dx+dz*dz||1))),px=x1+dx*k,pz=z1+dz*k,d=(px-x)*(px-x)+(pz-z)*(pz-z);if(d<bd){bd=d;bx=px;bz=pz}}return[bx,bz,Math.sqrt(bd)]};
      const A=TRK[0],C=[];for(let i=0;i<A.length-1;i+=2){if(Math.hypot(A[i],A[i+1])>7000)continue;const q=near(TRK[1],A[i],A[i+1]);if(q[2]>40)continue;C.push([(A[i]+q[0])/2,(A[i+1]+q[1])/2,YS])}
      const trackTex=(()=>{const c=document.createElement('canvas');c.width=256;c.height=64;const q=c.getContext('2d'),k=230/8.8;q.fillStyle='#a9a59b';q.fillRect(0,0,256,64);
        [-2.25,2.25].forEach(cx=>{q.fillStyle='#96928a';q.fillRect((4.4+cx-1.25)*k,0,2.5*k,64);for(let y=0;y<64;y+=16){q.fillStyle='#bdb9af';q.fillRect((4.4+cx-1.15)*k,y+3,2.3*k,8)}[-.72,.72].forEach(r=>{q.fillStyle='#3f3b36';q.fillRect((4.4+cx+r)*k-2,0,4,64);q.fillStyle='#8d8982';q.fillRect((4.4+cx+r)*k-.6,0,1.2,64)});q.fillStyle='#5a544c';q.fillRect((4.4+cx+(cx<0?-1.05:1.05))*k-1,0,2,64)});
        q.fillStyle='#c9c4b9';q.fillRect(230,0,26,64);const t=new THREE.CanvasTexture(c);t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;t.anisotropy=an;return t})();
      const PROF=[[-4.7,1.25,.95],[-4.4,1.25,.95],[-4.4,0,.95],[-4.4,0,0],[4.4,0,.9],[4.4,0,.95],[4.4,1.25,.95],[4.7,1.25,.95],[4.7,-.35,.95],[2.5,-1.6,.95],[-2.5,-1.6,.95],[-4.7,-.35,.95],[-4.7,1.25,.95]];
      if(C.length>2){const vd=new THREE.Mesh(sweep(C,()=>PROF,2.4),new THREE.MeshLambertMaterial({map:trackTex}));vd.castShadow=vd.receiveShadow=true;vd.frustumCulled=false;CTX.add(vd);
        const hs=new THREE.Shape();hs.moveTo(-1.1,0);hs.lineTo(1.1,0);hs.lineTo(2.6,1.1);hs.lineTo(-2.6,1.1);hs.closePath();
        const pier=mergeG([new THREE.CylinderGeometry(1,1.05,YS-3.5,8).translate(0,.9+(YS-3.5)/2,0),new THREE.ExtrudeGeometry(hs,{depth:2,bevelEnabled:false}).translate(0,YS-2.7,-1)]),PS=[];let acc=15;
        for(let i=0;i<C.length-1;i++){const a=C[i],b=C[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]);while(acc<l){PS.push([a[0]+(b[0]-a[0])*acc/l,a[1]+(b[1]-a[1])*acc/l,Math.atan2(b[0]-a[0],b[1]-a[1])]);acc+=30}acc-=l}
        const pim=new THREE.InstancedMesh(pier,new THREE.MeshLambertMaterial({color:0xbcb7ab}),PS.length);PS.forEach((q,i)=>pim.setMatrixAt(i,M.makeRotationY(q[2]).setPosition(q[0],0,q[1])));pim.castShadow=true;pim.frustumCulled=false;CTX.add(pim)}
      // the trains: five cars, silver with a dark band of windows and a turquoise line, a raked nose at each end
      const side=document.createElement('canvas'),lit=document.createElement('canvas');[side,lit].forEach(c=>{c.width=1024;c.height=256});
      {const q=side.getContext('2d'),e=lit.getContext('2d');e.fillStyle='#000';e.fillRect(0,0,1024,256);
        q.fillStyle='#d5dade';q.fillRect(0,0,1024,128);q.fillStyle='#eef1f3';q.fillRect(0,0,1024,14);q.fillStyle='#19242f';q.fillRect(0,26,1024,46);q.fillStyle='#16b3c4';q.fillRect(0,76,1024,5);q.fillStyle='#0b62a8';q.fillRect(0,83,1024,3);q.fillStyle='#7f868c';q.fillRect(0,112,1024,16);e.fillStyle='#ffe9bd';e.fillRect(0,30,1024,38);
        [150,512,874].forEach(x=>{q.fillStyle='#c3c9ce';q.fillRect(x-46,18,92,92);q.fillStyle='#19242f';q.fillRect(x-40,26,36,50);q.fillRect(x+4,26,36,50);q.fillStyle='#8a9197';q.fillRect(x-1,18,2,92);e.fillStyle='#000';e.fillRect(x-46,18,92,92);e.fillStyle='#ffe9bd';e.fillRect(x-40,30,36,42);e.fillRect(x+4,30,36,42)});
        for(let x=24;x<1024;x+=64){q.fillStyle='#c3c9ce';q.fillRect(x,26,3,46);e.fillStyle='#000';e.fillRect(x,26,3,46)}
        q.fillStyle='#d5dade';q.fillRect(0,128,256,128);q.fillStyle='#101922';q.beginPath();q.moveTo(30,140);q.lineTo(226,140);q.lineTo(238,206);q.lineTo(18,206);q.closePath();q.fill();q.fillStyle='#16b3c4';q.fillRect(0,214,256,5);q.fillStyle='#fff6d8';q.fillRect(24,226,34,10);q.fillRect(198,226,34,10);q.fillStyle='#c0282d';q.fillRect(64,228,16,7);q.fillRect(176,228,16,7);
        e.fillStyle='#fff6d8';e.fillRect(24,226,34,10);e.fillRect(198,226,34,10);e.fillStyle='#3a4652';e.fillRect(30,140,196,66);q.fillStyle='#b9bfc4';q.fillRect(256,128,256,128);q.fillStyle='#9aa1a7';for(let x=276;x<500;x+=56)q.fillRect(x,160,36,64);q.fillStyle='#2a3138';q.fillRect(512,128,128,128)}
      const sTex=new THREE.CanvasTexture(side),lTex=new THREE.CanvasTexture(lit);sTex.encoding=THREE.sRGBEncoding;sTex.anisotropy=an;const TM=new THREE.MeshPhongMaterial({map:sTex,emissiveMap:lTex,emissive:0xffffff,emissiveIntensity:.1,shininess:55,specular:0x556070});NIGHTM.push([TM,.1,1]);
      const carG=kind=>{const g=new THREE.BoxGeometry(2.9,3.4,17.2),uv=g.attributes.uv,P=g.attributes.position;for(let f=0;f<6;f++)for(let k=0;k<4;k++){const i=f*4+k,u=uv.getX(i),v=uv.getY(i);
          if(f<2)uv.setXY(i,u,.5+.5*v);else if(f===2)uv.setXY(i,.25+.25*v,.5*u);else if((f===4&&kind===1)||(f===5&&kind===2))uv.setXY(i,.25*u,.5*v);else uv.setXY(i,.56,.25)}
        if(kind)for(let i=0;i<P.count;i++){const z=P.getZ(i);if(P.getY(i)>0&&(kind===1?z>8:z<-8))P.setZ(i,z+(kind===1?-1.8:1.8))}g.computeVertexNormals();
        const ug=new THREE.BoxGeometry(2.5,.7,15.4).translate(0,-2.0,0),uu=ug.attributes.uv;for(let i=0;i<uu.count;i++)uu.setXY(i,.56,.25);return mergeUV([g,ug])},GM=carG(0),GH=carG(1),GT=carG(2);
      const lat0=k=>{const q=near(TRK[k],0,0);return SZF.LAT(q[0],q[1])};
      [0,1].forEach(k=>{const a=TRK[k],P=[];for(let i=0;i<a.length-1;i+=2)if(Math.hypot(a[i],a[i+1])<6500)P.push(new THREE.Vector3(a[i],YS+2.3,a[i+1]));if(P.length<3)return;
        // trains keep to the right: the track on the tower's side runs towards Downtown
        const towerSide=lat0(k)<lat0(1-k),fwd=(P[P.length-1].x-P[0].x)*SZF.u[0]+(P[P.length-1].z-P[0].z)*SZF.u[1]>0;if(towerSide!==fwd)P.reverse();
        const c=new THREE.CatmullRomCurve3(P,false,'centripetal');c.arcLengthDivisions=1500;const L=c.getLength();let sS=L/2,bd=1e18;for(let i=0;i<=1500;i++){const q=c.getPointAt(i/1500),d2=(q.x-727)*(q.x-727)+(q.z+1007)*(q.z+1007);if(d2<bd){bd=d2;sS=i/1500*L}}
        const V=21,dD=170,tD=2*dD/V,DW=9,t1=(sS-dD+300)/V,t5=(L+300-sS-dD)/V,T=t1+2*tD+DW+t5;
        const at=x=>x<t1?-300+V*x:(x-=t1)<tD?sS-dD+V*x-V/(2*tD)*x*x:(x-=tD)<DW?sS:(x-=DW)<tD?sS+V/(2*tD)*x*x:sS+dD+V*(x-tD);
        const g=new THREE.Group(),cars=[];for(let j=0;j<5;j++){const m=new THREE.Mesh(j===0?GH:j===4?GT:GM,TM);m.castShadow=true;g.add(m);cars.push(m)}CTX.add(g);TRAINS.push({c,L,cars,at,T,t1,off:k?.47:.12});for(let e=1;e<(MOB?2:4);e++){const g2=new THREE.Group(),c2=[];for(let j=0;j<5;j++){const m=new THREE.Mesh(j===0?GH:j===4?GT:GM,TM);m.castShadow=true;g2.add(m);c2.push(m)}CTX.add(g2);TRAINS.push({c,L,cars:c2,at,T,t1,off:(k?.47:.12)+e/(MOB?2:4)})}});
      // Business Bay station: the golden shell over the platforms (the shape every Red Line station shares), the glazed concourse at street level, and the covered bridge across the road
      {const q0=near(C.flatMap(q=>[q[0],q[1]]),727,-1007),G=new THREE.Group();G.position.set(q0[0],0,q0[1]);G.rotation.y=Math.atan2(-SZF.u[1],SZF.u[0]);
        const shell=(LEN,W0,W1,H0,H1,yB)=>{const N=44,Mj=14,pos=[],uv=[],idx=[];for(let i=0;i<=N;i++){const e=Math.pow(Math.sin(Math.PI*(.03+.94*i/N)),.6),w=W0+W1*e,h=H0+H1*e;for(let j=0;j<=Mj;j++){const f=Math.PI*j/Mj;pos.push((i/N-.5)*LEN,yB+h*Math.pow(Math.sin(f),.85),w*Math.cos(f));uv.push(i/N,j/Mj)}}
          for(let i=0;i<N;i++)for(let j=0;j<Mj;j++){const a=i*(Mj+1)+j,b=a+Mj+1;idx.push(a,b,a+1,a+1,b,b+1)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g};
        const gt=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const q=c.getContext('2d'),gr=q.createLinearGradient(0,0,0,128);gr.addColorStop(0,'#dcb75c');gr.addColorStop(.5,'#c9a044');gr.addColorStop(1,'#b98e36');q.fillStyle=gr;q.fillRect(0,0,128,128);q.strokeStyle='rgba(90,62,14,.5)';q.lineWidth=2;for(let i=0;i<=128;i+=32){q.beginPath();q.moveTo(i,0);q.lineTo(i,128);q.stroke();q.beginPath();q.moveTo(0,i);q.lineTo(128,i);q.stroke()}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(26,5);t.encoding=THREE.sRGBEncoding;return t})();
        const gold=new THREE.MeshPhongMaterial({map:gt,color:0xfff2d2,shininess:85,specular:0xffe9b0,envMap:ENV,reflectivity:.26,combine:THREE.MixOperation,side:THREE.DoubleSide,emissive:0x6a4a12,emissiveIntensity:0}),
          glass=new THREE.MeshPhongMaterial({color:0x2b3a49,shininess:95,specular:0x9fb4c6,envMap:ENV,reflectivity:.42,combine:THREE.MixOperation,emissive:0xffe2ae,emissiveIntensity:0}),conc=new THREE.MeshLambertMaterial({color:0xc9c4b8}),lamp=new THREE.MeshLambertMaterial({color:0x40382a,emissive:0xfff0c8,emissiveIntensity:.15});
        NIGHTM.push([gold,0,.35],[glass,0,.55],[lamp,.15,1.5]);const add=(g,m,x,y,z,par)=>{const o=new THREE.Mesh(g,m);o.position.set(x||0,y||0,z||0);o.castShadow=true;(par||G).add(o);return o};
        add(shell(118,3,13,5,8.5,YS-1),gold);
        {const cwT=(rx,ry)=>{const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d'),g=q.createLinearGradient(0,0,0,256);g.addColorStop(0,'#48627b');g.addColorStop(1,'#26384a');q.fillStyle=g;q.fillRect(0,0,256,256);q.fillStyle='rgba(255,255,255,.07)';for(let i=0;i<4;i++)q.fillRect(i*64+8,8,18,240);q.fillStyle='#b4bcc3';for(let i=0;i<4;i++)q.fillRect(i*64,0,3,256);q.fillRect(0,0,256,5);q.fillRect(0,126,256,3);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.encoding=THREE.sRGBEncoding;t.anisotropy=an;return t},
            cwM=(rx,ry)=>{const m=new THREE.MeshPhongMaterial({map:cwT(rx,ry),shininess:90,specular:0x9fb4c6,envMap:ENV,reflectivity:.16,combine:THREE.MixOperation,emissive:0xffe2ae,emissiveIntensity:0});NIGHTM.push([m,0,.45]);return m},mL=cwM(15,2),mE=cwM(3,2),o=new THREE.Mesh(new THREE.BoxGeometry(96,YS-2.5,19),[mE,mE,conc,conc,mL,mL]);o.position.set(0,.9+(YS-2.5)/2,0);o.castShadow=true;G.add(o);
          add(new THREE.BoxGeometry(97.2,.9,20.2),conc,0,.9+.45,0)}      // the concourse under the shell: a curtain wall of glass in aluminium frames on a stone plinth
        add(new THREE.BoxGeometry(99,.9,20.6),gold,0,YS-2,0);[-6.3,6.3].forEach(z=>add(new THREE.BoxGeometry(104,.35,3.4),conc,0,YS+1.1,z));add(new THREE.BoxGeometry(92,.16,.7),lamp,0,YS+9.6,0);
        // the covered bridge over Sheikh Zayed Road to the far side, and its entrance there
        const br=[[692,-978,8.4],[678,-962,8.4],[597,-1030,8.4],[630,-1069,8.4]],tube=new THREE.Mesh(sweep(br,()=>[[-2.3,3.4,0],[2.3,3.4,0],[2.5,3,0],[2.5,0,0],[-2.5,0,0],[-2.5,3,0],[-2.3,3.4,0]],4),glass),cap=new THREE.Mesh(sweep(br,()=>[[-2.7,3.8,0],[2.7,3.8,0],[2.7,3.45,0],[-2.7,3.45,0],[-2.7,3.8,0]],4),gold);tube.castShadow=cap.castShadow=true;CTX.add(tube,cap);
        [[685,-970],[658,-979],[638,-996],[617,-1013],[600,-1030],[613,-1049],[628,-1066]].forEach(q=>add(new THREE.CylinderGeometry(.7,.7,7.6,8),conc,q[0],.9+3.8,q[1],CTX));
        const pod=add(shell(34,2,5.5,3,4.2,.9),gold,646,0,-1087,CTX);pod.rotation.y=Math.atan2(35,32);CTX.add(G)}}}
    const mk=()=>({pos:[],idx:[],col:[],uv:[],base:0}),BK={},bkt=k=>BK[k]||(BK[k]=mk()),low=bkt('low0'),tall=bkt('tall0'),tallS=bkt('tallS0'),BKX=2115,BKZ=-1662;
    // facade tones: low-rise in sand and white, towers in real glass tones (blue, teal, silver, bronze, grey)
    const GLS=[[96,132,172],[92,138,146],[160,170,180],[150,130,108],[120,132,148],[66,98,138]],LOS=[[214,200,172],[204,186,156],[226,224,216],[190,172,146]],GL=GLS.map(c=>TINT(P8(c),TXG)),GLL=GLS.map(c=>TINT(P8(c),TXL)),LO=LOS.map(c=>TINT(P8(c),TXL)),LOT=LOS.map(c=>TINT(P8(c),TXS)),
      PODC=TINT(P8([198,194,186]),TXS),ROOFC=TINT(P8([150,154,160]),TXS),ROOFL=TINT(P8([150,154,160]),TXL),CONC=TINT(P8([168,166,162]),TXL),
      FRMX=[196,193,186].map(v=>s2l(v/255)),FRMC=TINT(P8([196,193,186]),FRMX),CRNC=[TINT(P8([232,176,38]),FRMX),TINT(P8([206,66,48]),FRMX)],CRNW=TINT(P8([126,126,128]),FRMX);
    // Business Bay and Downtown, building by building (OpenStreetMap): every tower at its published height, with its real stepped shape where the map has it.
    // Inside that district the older, flat outlines are left out; the towers the app models by hand (Al Habtoor City, the Marriott Marquis, Burj Khalifa) stay as they are.
    const BBR=BB&&BB.R,inBB=(x,z)=>{if(SAK||!BBR||x<BBR.x0||x>BBR.x1||z<BBR.z0||z>BBR.z1)return false;const t=SZF.T(x,z),l=SZF.LAT(x,z);
      return t>=BBR.t0&&t<=BBR.t1&&l>=BBR.l0&&l<=BBR.l1&&!(inHC(x,z)||Math.hypot(x-2115,z+1662)<95||(Math.abs(x-500)<70&&Math.abs(z+385)<85)||Math.hypot(x,z)<85)};
    const vol=(G,c,pts,y0,y1,us,fs,sl)=>{const n=pts.length,lo=y0>1?.9:.78,U=a=>fs===3?.005:fs===1?.125:a/us,W=y=>fs===3?.005:fs===2?.125:y/us;let L=0,yt=()=>y1;
      if(sl){let a=1e9,b=-1e9;pts.forEach(p=>{const d=p[0]*sl[1]+p[1]*sl[2];if(d<a)a=d;if(d>b)b=d});const k=b>a?Math.min(sl[0],y1-y0)/(b-a):0;yt=p=>y1-(p[0]*sl[1]+p[1]*sl[2]-a)*k}
      for(let i=0;i<n;i++){const a=pts[i],q=pts[(i+1)%n],l=Math.hypot(q[0]-a[0],q[1]-a[1]),ya=yt(a),yq=yt(q);G.pos.push(a[0],y0,a[1],q[0],y0,q[1],a[0],ya,a[1],q[0],yq,q[1]);
        G.uv.push(U(L),W(y0),U(L+l),W(y0),U(L),W(ya),U(L+l),W(yq));L+=l;for(let k=0;k<4;k++){const f=k<2?lo:1;G.col.push(c[0]*f,c[1]*f,c[2]*f)}G.idx.push(G.base,G.base+1,G.base+2,G.base+1,G.base+3,G.base+2);G.base+=4}
      let tri;try{tri=THREE.ShapeUtils.triangulateShape(pts.map(p=>new THREE.Vector2(p[0],p[1])),[])}catch(e){tri=[]}pts.forEach(p=>{G.pos.push(p[0],yt(p),p[1]);G.uv.push(.005,.005);G.col.push(c[0]*.92,c[1]*.92,c[2]*.92)});tri.forEach(t=>G.idx.push(G.base+t[0],G.base+t[1],G.base+t[2]));G.base+=n};
    const EXTRA=[],addB=(b,bi)=>{let h=b[0];if(b.ci!==undefined)bi=b.ci;const pts=[];for(let i=1;i<b.length-1;i+=2)pts.push([b[i],b[i+1]]);const n=pts.length;if(n<3)return;
      const cx=pts.reduce((s,p)=>s+p[0],0)/n,cz=pts.reduce((s,p)=>s+p[1],0)/n;if((Math.hypot(cx-BKX,cz-BKZ)<75&&h>150)||inHC(cx,cz)||inBB(cx,cz))return;if(h>=60?Math.hypot(cx-BKX,cz-BKZ)>140:h>=10&&Math.hypot(cx,cz)<2200)topPts(pts,h);
      const ar=Math.abs(pts.reduce((s,p,i)=>{const q=pts[(i+1)%n];return s+p[0]*q[1]-q[0]*p[1]},0))/2;
      if(!SAK&&Math.hypot(cx+100,cz-85)<20&&h>150&&!b.split){const pod=[26];pts.forEach(p=>pod.push(p[0],p[1]));pod.split=1;EXTRA.push(pod);return}
      if(h>=90&&ar>2600&&!b.split){const k=Math.max(.45,Math.min(.8,Math.sqrt(1750/ar)));const pod=[Math.min(28,h*.1)],shaft=[h];pts.forEach(p=>{pod.push(p[0],p[1]);shaft.push(cx+(p[0]-cx)*k,cz+(p[1]-cz)*k)});pod.split=shaft.split=1;EXTRA.push(pod,shaft);return}
      if(h>=140&&!b.split){const cr=[h];pts.forEach(p=>cr.push(cx+(p[0]-cx)*.7,cz+(p[1]-cz)*.7));cr.split=1;cr.ci=bi;EXTRA.push(cr);h*=.91}
      const G=h>=100?tall:h>=40?tallS:low,c=h>=100?GL[bi%GL.length]:h>=40?LOT[bi%LOT.length]:LO[bi%LO.length];let L=0;
      for(let i=0;i<n;i++){const a=pts[i],q=pts[(i+1)%n],l=Math.hypot(q[0]-a[0],q[1]-a[1]);G.pos.push(a[0],0,a[1],q[0],0,q[1],a[0],h,a[1],q[0],h,q[1]);
        G.uv.push(L/16,0,(L+l)/16,0,L/16,h/16,(L+l)/16,h/16);L+=l;for(let k=0;k<4;k++)G.col.push(c[0]*(k<2?.78:1),c[1]*(k<2?.78:1),c[2]*(k<2?.78:1));G.idx.push(G.base,G.base+1,G.base+2,G.base+1,G.base+3,G.base+2);G.base+=4}
      let tri;try{tri=THREE.ShapeUtils.triangulateShape(pts.map(p=>new THREE.Vector2(p[0],p[1])),[])}catch(e){tri=[]}pts.forEach(p=>{G.pos.push(p[0],h,p[1]);G.uv.push(.005,.005);G.col.push(c[0]*.92,c[1]*.92,c[2]*.92)});tri.forEach(t=>G.idx.push(G.base+t[0],G.base+t[1],G.base+t[2]));G.base+=n};
    const MARQ=[];D.B.forEach((b,i)=>{if(b[0]===330&&Math.abs(b[1]-500)<62&&Math.abs(b[2]+385)<75){MARQ.push(b);const p=[];for(let q=1;q<b.length-1;q+=2)p.push([b[q],b[q+1]]);topPts(p,330)}else addB(b,i)});EXTRA.forEach((b,i)=>addB(b,i*3+1));
    if(BB){const GHO={},gho=a=>GHO[a]||(GHO[a]={g:mk(),e:[]}),TWV={};let ghost,GE;
      // a tower still under construction is shown as planned: a faint volume at its announced height inside a gold wire frame with a ring every nine floors or so
      const wire=(pts,y0,y1,site)=>{const n=pts.length,st=n>16?Math.ceil(n/12):1;for(let i=0;i<n;i++){const a=pts[i],q=pts[(i+1)%n];GE.push(a[0],y0,a[1],q[0],y0,q[1],a[0],y1,a[1],q[0],y1,q[1]);if(i%st===0)GE.push(a[0],y0,a[1],a[0],y1,a[1])}
        if(!site)for(let y=y0+36;y<y1-12;y+=36)for(let i=0;i<n;i++){const a=pts[i],q=pts[(i+1)%n];GE.push(a[0],y,a[1],q[0],y,q[1])}};
      // a facade colour recorded on the map (15 bits) as a tint for the window texture; the direction and fall of every single-slope roof
      const C15M=new Map(),C15=(tn,tx,q)=>{const key=tn*4+q;let c=C15M.get(key);if(!c){c=TINT([(tn>>10&31)/31,(tn>>5&31)/31,(tn&31)/31],tx);C15M.set(key,c)}return c},SLM={};(BB.S||[]).forEach(r=>{const a=r[2]*Math.PI/180;SLM[r[0]]=[r[1],Math.sin(a),-Math.cos(a)]});
      const UCT={};BB.V.forEach(v=>{const ti=v[0],fl=v[5];if(ti<0||(fl&16)||!(fl&65))return;const tr=BB.T[ti],pg=tr[9],Ht=tr[3];if(!(pg>0)||!(Ht>0))return;
        const u=UCT[ti]||(UCT[ti]={Hs:Ht*Math.min(1,Math.max(0,(pg-5)/60)),Hf:Ht*Math.min(1,Math.max(0,(pg-28)/55)),top:-1,tn:0,pg,v:null});
        if((fl&64)&&!(fl&1)&&v[3]>u.Hs)u.Hs=v[3];if((fl&1)&&v[3]>u.top){u.top=v[3];u.tn=v[1];u.v=v}});
      Object.values(UCT).forEach(u=>{u.Hf=Math.min(u.Hf,u.Hs)});
      // a tower crane: mast, cab, jib with its counterweight, the head above them and the hook line; it stands on what has been built (on the ground of a site that has hardly risen)
      const crane=(G,cx,cz,yb,ti)=>{const Hm=Math.max(26,44-yb),a=ti*2.399,ca=Math.cos(a),sa=Math.sin(a),yj=yb+Hm,c=CRNC[ti%3?0:1],
          R=(u0,u1,w)=>[[cx+ca*u0-sa*w,cz+sa*u0+ca*w],[cx+ca*u1-sa*w,cz+sa*u1+ca*w],[cx+ca*u1+sa*w,cz+sa*u1-ca*w],[cx+ca*u0+sa*w,cz+sa*u0-ca*w]];
        vol(G,c,R(-1,1,1),yb,yj,16,3);vol(G,CRNW,R(-1.5,1.5,1.5),yj,yj+2.4,16,3);vol(G,c,R(-14,46,.65),yj+2.4,yj+3.7,16,3);vol(G,CRNW,R(-14,-9.5,1.4),yj+.3,yj+2.4,16,3);vol(G,c,R(-.65,.65,.65),yj+3.7,yj+10,16,3);vol(G,CRNW,R(27.8,28.2,.2),yj-15,yj+2.4,16,3);
        if(yj+10>=60)topAdd(cx-4,cz-4,cx+4,cz+4,yj+10)};
      // a tower that stands on a podium is drawn from the podium's roof up wherever its own outline lies within the podium's: drawn from the ground as well, its lower walls would lie in the podium's walls and flicker through them
      const PODS={},inPod=(p,q)=>{let c=false,m=1e9;for(let i=0,j=q.length-1;i<q.length;j=i++){const a=q[j],b=q[i];if((b[1]>p[1])!==(a[1]>p[1])&&p[0]<(a[0]-b[0])*(p[1]-b[1])/(a[1]-b[1])+b[0])c=!c;
          const ex=b[0]-a[0],ez=b[1]-a[1],L=ex*ex+ez*ez,t=L?Math.max(0,Math.min(1,((p[0]-a[0])*ex+(p[1]-a[1])*ez)/L)):0;m=Math.min(m,Math.hypot(p[0]-a[0]-t*ex,p[1]-a[1]-t*ez))}return c||m<.7};
      BB.V.forEach(v=>{if(v[0]>=0&&(v[5]&8)&&!(v[5]&81)&&v.length>=12){const q=[];for(let i=6;i<v.length-1;i+=2)q.push([v[i],v[i+1]]);(PODS[v[0]]=PODS[v[0]]||[]).push([q,v[3]])}});
      BB.V.forEach((v,vi)=>{const ti=v[0],tn=v[1],hm=v[2],h=v[3],fl=v[5],pts=[];let mh=v[4];for(let i=6;i<v.length-1;i+=2)pts.push([v[i],v[i+1]]);if(pts.length<3)return;if(h>=10&&!(fl&1))topPts(pts,h);
        if(ti>=0&&PODS[ti]&&!(fl&377))for(const q of PODS[ti])if(mh<q[1]-1&&h>q[1]+3&&pts.every(p=>inPod(p,q[0]))){mh=q[1];break}
        if(ti<0&&Math.hypot(pts[0][0]-727,pts[0][1]+1007)<75)return;      // Business Bay metro station is built by hand (shell, concourse, bridge): the map's own block for it is left out
        if(ti>=0)(TWV[ti]=TWV[ti]||[]).push([pts,mh,h,fl]);
        const ar=fl&4096?2:fl&2048?1:0,bL=bkt('low'+ar);       // the district the building stands in: Business Bay 1, Downtown 2
        // a tower under construction whose final height is published is drawn as it stands: glass from the ground as far up as the cladding has come, the bare frame above that as far as it has been cast, a crane on top,
        // and only what is still to be built as the planned volume in gold. How far each has come is worked out from the project's official completion percentage (Dubai Land Department); a frame the map already records higher counts as it stands.
        const U=ti>=0&&!(fl&16)&&(fl&65)?UCT[ti]:null;
        if(U){let y0=mh;
          if(U.Hf>y0+.5){const y1=Math.min(h,U.Hf);vol(bkt('tallU'+ar),U.tn>=32768?C15(U.tn,TXG,0):GL[U.tn%GL.length],pts,y0,y1,[14,16,18,20][U.tn%4],0);y0=y1}
          if(U.Hs>y0+.5&&y0<h-.5){const y1=Math.min(h,U.Hs);vol(bkt('frm'+ar),FRMC,pts,y0,y1,16,0);y0=y1}
          if((fl&1)&&y0>mh+.5&&y0>=10)topPts(pts,y0);
          if(v===U.v&&U.pg<80){let cx=0,cz=0;pts.forEach(p=>{cx+=p[0]/pts.length;cz+=p[1]/pts.length});crane(bkt('frm'+ar),cx,cz,y0>mh+.5?y0:Math.min(mh,U.Hs),ti)}
          if((fl&1)&&y0<h-.5){const gh=gho(ar);ghost=gh.g;GE=gh.e;vol(ghost,[1,.86,.6],pts,y0,h,16);wire(pts,y0,h,0)}return}
        if(fl&1){const gh=gho(ar);ghost=gh.g;GE=gh.e;vol(ghost,fl&16?[1,.62,.22]:[1,.86,.6],pts,mh,h,16);wire(pts,mh,h,fl&16);return}      // announced, its height or its progress not published: the planned volume in gold
        if(fl&64){vol(bkt('frm'+ar),FRMC,pts,mh,h,16,0);return}      // what the map records as standing of such a tower: the bare frame, floor by floor, no glass and no lights
        // its own colour where the building's picture or the map gives one; a glass wall or a solid one (stone, render, white frames) with windows in it
        const own=tn>=32768,gls=hm>=100||(fl&128),T=hm>=40,sol=own?!!(fl&1024):!gls||!!((fl&8)&&hm>=60),G=T?bkt((sol?'tallS':'tall')+ar):bL,
          c=own?C15(tn,T?(sol?TXS:TXG):TXL,T?(sol?1:0):2):!T?(gls?GLL[tn%GLL.length]:LO[tn%LO.length]):(fl&8)&&hm>=60?PODC:gls?GL[tn%GL.length]:LOT[tn%LOT.length],k=own?(tn>>2)+(tn>>8):tn;
        if(fl&32){vol(T?bkt('tallS'+ar):bL,T?ROOFC:ROOFL,pts,mh,h,16,3);return}
        if(fl&256){vol(G,c,pts,mh,h,16,3);return}     // a shaped roof: dome, vault, pyramid
        vol(G,c,pts,mh,h,T?[14,16,18,20][k%4]:16,T&&!(fl&8)?[0,0,1,0,2,0,1,0][k%8]:0,SLM[vi])});
      Object.keys(GHO).forEach(a=>{const ghost=GHO[a].g,GE=GHO[a].e;if(!ghost.idx.length)return;const bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.Float32BufferAttribute(ghost.pos,3));bg.setAttribute('color',new THREE.Float32BufferAttribute(ghost.col,3));bg.setIndex(ghost.idx);
        const gm=new THREE.Mesh(bg,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.17,depthWrite:false,side:THREE.DoubleSide}));gm.renderOrder=3;gm.userData.dimk=.17;gm.userData.ar=+a;CTX.add(gm);
        const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(GE,3));const gl=new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:0xffd27a,transparent:true,opacity:.8}));gl.renderOrder=3;gl.userData.dimk=.8;gl.userData.ar=+a;CTX.add(gl)});
      TWR=BB.T.map((r,i)=>({i,n:r[0],x:r[1],z:r[2],h:r[3],hs:r[4],f:r[5],fs:r[6],st:r[7],dn:r[8],pg:r[9],dv:r[10],mk:r[11],ob:r[12],hr:r[13],fl:r[14],lb:r[15],kd:r[16]||'',un:r[17]||0,op:r[18]||'',src:r[19]===undefined?2:r[19],im:r[20]||'',ar:r[21]||0,V:TWV[i]||[],bu:UCT[i]?[UCT[i].Hf,UCT[i].Hs]:null}));BBMH=BB.MH||0;
      {const dl=$('t3ql');if(dl)dl.innerHTML=['Sakura Gardens','Al Habtoor City'].concat(TWR.map(t=>t.n)).filter((n,i,a)=>a.indexOf(n)===i).sort((a,b)=>a.localeCompare(b)).map(n=>'<option value="'+esc(n)+'">').join('')}
      // a tower whose final height is not published carries its name on a thin gold stem over its plot. The stem belongs to the name: it shows only while the name does
      const PINS=new THREE.Group();CTX.add(PINS);TWR.forEach(t=>{if(t.fl&4)return;const y=t.fl&2?72:t.hr+12,sp=twSprite(t,y);if(!(t.fl&2))return;
        const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([t.x,2.5,t.z,t.x,y-6,t.z],3));const ln=new THREE.Line(g,new THREE.LineBasicMaterial({color:0xffd27a,transparent:true,opacity:0}));ln.visible=false;PINS.add(ln);sp.userData.ln=ln})}
    {const tg=T_GLASS.clone();tg.needsUpdate=true;tg.wrapS=tg.wrapT=THREE.RepeatWrapping;tg.repeat.set(1/11,1/11);const mm=new THREE.MeshPhongMaterial({map:tg,color:0x86a6c9,shininess:80,specular:0x4a5a6c,envMap:ENV,reflectivity:.24,combine:THREE.MixOperation}),cap=new THREE.MeshLambertMaterial({color:0xaeb8c4});HCM.push(mm);
      MARQ.forEach(b=>{const n=(b.length-1)/2;let cx=0,cz=0;for(let i=0;i<n;i++){cx+=b[1+2*i];cz+=b[2+2*i]}cx/=n;cz/=n;
        [[0,252,1],[252,292,.84],[292,318,.67],[318,334,.5]].forEach(([y0,y1,k])=>{const sh=new THREE.Shape();for(let i=0;i<n;i++){const x=(b[1+2*i]-cx)*k,y=-(b[2+2*i]-cz)*k;i?sh.lineTo(x,y):sh.moveTo(x,y)}sh.closePath();
          const m=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:y1-y0,bevelEnabled:false}).rotateX(-Math.PI/2),mm);m.position.set(cx,y0,cz);m.castShadow=m.receiveShadow=true;CTX.add(m)});
        const sp=new THREE.Mesh(new THREE.CylinderGeometry(.4,2.6,26,8),cap);sp.position.set(cx,334+13,cz);CTX.add(sp)})}
    Object.keys(BK).forEach(k=>{const G=BK[k];if(!G.idx.length)return;const kd=k.replace(/\d$/,''),bg=new THREE.BufferGeometry();
      bg.setAttribute('position',new THREE.Float32BufferAttribute(G.pos,3));bg.setAttribute('color',new THREE.Float32BufferAttribute(G.col,3));bg.setAttribute('uv',new THREE.Float32BufferAttribute(G.uv,2));bg.setIndex(G.idx);bg.computeVertexNormals();
      const m=new THREE.Mesh(bg,kd==='low'||kd==='frm'?new THREE.MeshLambertMaterial({side:THREE.DoubleSide}):new THREE.MeshPhongMaterial({side:THREE.DoubleSide,shininess:kd==='tall'||kd==='tallU'?60:14,specular:kd==='tall'||kd==='tallU'?0x2a3440:0x0c0e10,envMap:ENV,reflectivity:.1,combine:THREE.MixOperation}));m.castShadow=m.receiveShadow=true;m.userData.bk=[kd,+k.slice(-1)];CTX.add(m);BM[k]=m});
    // ---- every other building of the map (the villas and blocks of Jumeirah, Al Wasl, Al Safa, Al Quoz, Satwa, Zabeel ...), each on its own outline at its own height (OpenStreetMap):
    //      low boxes in the same sand and white tones, in one-kilometre pieces so that only the pieces in sight are drawn, and built a few thousand at a time so that the picture never stops ----
    fetch(MOB?'area/sk/bld_m.json?v=97':'area/sk/bld.json?v=97').then(r=>r.json()).then(d=>{const B2=d.B||[],cells={},mat=new THREE.MeshLambertMaterial({side:THREE.DoubleSide});let bi=0,first=null;
      const setup=()=>{mat.vertexColors=DAY;mat.map=DAY?T_DAY:null;mat.emissiveMap=null;mat.emissive.setHex(DAY?0xffe1b0:0x10141d);first.userData.e0=DAY?NK*.07:1;mat.needsUpdate=true;bmDim()};
      const make=()=>{const fx=ctl.target.x,fz=ctl.target.z,dist=k=>{const q=k.split(',');return Math.hypot(q[0]*1000+500-fx,q[1]*1000+500-fz)},ks=Object.keys(cells).sort((a,b)=>dist(a)-dist(b));let n=0;const step=()=>{const t0=performance.now();while(n<ks.length&&performance.now()-t0<9){const G=cells[ks[n++]];if(!G.idx.length)continue;const bg=new THREE.BufferGeometry();
            bg.setAttribute('position',new THREE.Float32BufferAttribute(G.pos,3));bg.setAttribute('color',new THREE.Float32BufferAttribute(G.col,3));bg.setAttribute('uv',new THREE.Float32BufferAttribute(G.uv,2));bg.setIndex(G.idx);bg.computeVertexNormals();
            const m=new THREE.Mesh(bg,mat);m.userData.outer=1;if(!first){first=m;m.userData.bk=['low',0];BM.lowX0=m;setup()}CTX.add(m);G.pos=G.idx=G.col=G.uv=null}
          if(n<ks.length)setTimeout(step,0);else paint()};step()};
      const run=()=>{const t0=performance.now();while(bi<B2.length&&performance.now()-t0<9){const b=B2[bi],h=b[0],n=(b.length-1)>>1,c=LO[bi%LO.length];bi++;if(n<3||!(h>0))continue;const px=[],pz=[];let x=0,z=0,cx=0,cz=0;
          for(let i=0;i<n;i++){x+=b[1+2*i];z+=b[2+2*i];px.push(x/10);pz.push(z/10);cx+=x;cz+=z}cx/=n*10;cz/=n*10;
          const key=Math.floor(cx/1000)+','+Math.floor(cz/1000),G=cells[key]||(cells[key]={pos:[],idx:[],col:[],uv:[],base:0}),a=c[0]*.78,e=c[1]*.78,f=c[2]*.78;let L=0;
          for(let i=0;i<n;i++){const j=(i+1)%n,l=Math.hypot(px[j]-px[i],pz[j]-pz[i]);G.pos.push(px[i],0,pz[i],px[j],0,pz[j],px[i],h,pz[i],px[j],h,pz[j]);G.uv.push(L/16,0,(L+l)/16,0,L/16,h/16,(L+l)/16,h/16);L+=l;
            G.col.push(a,e,f,a,e,f,c[0],c[1],c[2],c[0],c[1],c[2]);G.idx.push(G.base,G.base+1,G.base+2,G.base+1,G.base+3,G.base+2);G.base+=4}
          let tri;if(n===3)tri=[[0,1,2]];else{try{tri=THREE.ShapeUtils.triangulateShape(px.map((v,i)=>new THREE.Vector2(v,pz[i])),[])}catch(q){tri=[]}}
          for(let i=0;i<n;i++){G.pos.push(px[i],h,pz[i]);G.uv.push(.005,.005);G.col.push(c[0]*.92,c[1]*.92,c[2]*.92)}for(const t of tri)G.idx.push(G.base+t[0],G.base+t[1],G.base+t[2]);G.base+=n;
          if(h>=20)topPts(px.map((v,i)=>[v,pz[i]]),h)}
        if(bi<B2.length)setTimeout(run,0);else make()};run()}).catch(()=>{});
    if(!SAK)CTX.add(burj(BKX,BKZ));if(!SAK)CTX.add(habCity());if(!SAK)CTX.add(burjArab());
    // the canal walkway on both banks
    if(!SAK)(()=>{const W=[];D.R.filter(r=>r[0]===3).forEach(r=>{const a=r.slice(1);[-1,1].forEach(sg=>{const o=[];for(let i=0;i+3<a.length;i+=2){const x1=a[i],z1=a[i+1],x2=a[i+2],z2=a[i+3],L=Math.hypot(x2-x1,z2-z1)||1;o.push(x1-(z2-z1)/L*41*sg,z1+(x2-x1)/L*41*sg)}if(o.length>3)W.push([7,o])})});ribbon('walk',W,0xe9dcc0,.75)})();

    D.LB.forEach(l=>{label(l[0],l[1],l[2],l[3],!!l[4]);LBL[LBL.length-1].userData.far=1});
    TWR.forEach(t=>{if(t.fl&4){const sp=LBL.find(q=>q.userData.name===t.lb);if(sp&&sp.userData.ti===undefined)sp.userData.ti=t.i}});
    // ---- the canal's promenades: a paved quay 1.4 m above the water with its wall, a railing along the edge, lamps, palms and benches, and a planted bank down to the street behind ----
    if(!SAK){const Y=.97+PRH,stone=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d'),T=['#d9d2c2','#d2cab9','#ded8ca','#cdc5b3','#d6cfbf'];q.fillStyle='#b9b09e';q.fillRect(0,0,256,256);let h=9;for(let r=0;r<8;r++)for(let k=-1;k<4;k++){h=(h*16807)%2147483647;q.fillStyle=T[h%5];q.fillRect(k*64+(r%2?32:0)+1,r*32+1,62,30)}
        q.fillStyle='#8a6a48';q.fillRect(0,0,256,10);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1/4.8,1/4.8);t.encoding=THREE.sRGBEncoding;t.anisotropy=ren.capabilities.getMaxAnisotropy();return t})();
      const mDeck=new THREE.MeshLambertMaterial({map:stone}),mWall=new THREE.MeshLambertMaterial({color:0xa9a396}),mBank=new THREE.MeshLambertMaterial({color:0x6f8f52}),mRail=new THREE.MeshLambertMaterial({color:0x4a4f57}),mWood=new THREE.MeshLambertMaterial({color:0x7b5a3c}),M=new THREE.Matrix4();
      const palms=[],lamps=[];BANK.forEach(a=>{const secs=[];for(let i=0;i<a.length;i+=2)secs.push([a[i],a[i+1],Y]);const sw=(pr,m,sh)=>{const o=new THREE.Mesh(sweep(secs,()=>pr,1),m);o.receiveShadow=true;o.castShadow=!!sh;CTX.add(o)};
          sw([[-PRW,0,-PRW],[-.45,0,-.45],[-.45,.14,0],[0,.14,0]],mDeck);sw([[0,.14,0],[0,-2.4,0]],mWall,1);sw([[-PRW-6,-PRH+.02,0],[-PRW,0,0]],mBank);
          [[1.08,1.02],[.58,.54]].forEach(q=>sw([[-.26,q[0],0],[-.14,q[0],0],[-.14,q[1],0],[-.26,q[1],0],[-.26,q[0],0]],mRail));
          const posts=along(a,2.6,-.2),pi=new THREE.InstancedMesh(new THREE.BoxGeometry(.08,1.1,.08),mRail,posts.length);posts.forEach((q,i)=>pi.setMatrixAt(i,M.makeTranslation(q[0],Y+.55,q[1])));pi.frustumCulled=false;CTX.add(pi);
          const bn=along(a,23,-4.2,9);[[mergeG([-.19,0,.19].map(z=>new THREE.BoxGeometry(2,.06,.17).translate(0,.45,z))),mWood],[mergeG([-.72,.72].map(x=>new THREE.BoxGeometry(.14,.42,.5).translate(x,.21,0))),mWall]].forEach(([ge,mt])=>{const bi=new THREE.InstancedMesh(ge,mt,bn.length);bn.forEach((q,i)=>bi.setMatrixAt(i,M.makeRotationY(q[2]).setPosition(q[0],Y,q[1])));bi.castShadow=true;bi.frustumCulled=false;CTX.add(bi)});
          along(a,MOB?30:21,-11.6,5).forEach(q=>palms.push([q[0],Y,q[1]]));along(a,29,-13.4,14).forEach(q=>lamps.push([q[0],Y,q[1]]))});
      LAMP.add('low',lamps);PRTREE=palms;if(PLANT)PLANT();
      // the Godolphin water-bus station: a floating pontoon under a white canopy, a gangway down from the quay, and a water bus alongside
      {const g=new THREE.Group(),white=new THREE.MeshLambertMaterial({color:0xf2f1ec}),grey=new THREE.MeshLambertMaterial({color:0x8d939b}),add=(geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;g.add(o);return o};
        g.position.set(304.5,0,-272.2);g.rotation.y=Math.atan2(-.636,.772);add(new THREE.BoxGeometry(24,.9,6),grey,0,1.0,0);add(new THREE.CylinderGeometry(3.1,3.1,20,16,1,true,0,Math.PI).rotateZ(Math.PI/2).scale(1,.42,1),white,0,4.3,0).material.side=THREE.DoubleSide;
        [-8,0,8].forEach(x=>[-2.6,2.6].forEach(z=>add(new THREE.CylinderGeometry(.09,.09,2.9,6),grey,x,2.9,z)));add(new THREE.BoxGeometry(2,.16,4.6),grey,-6,1.93,5).rotation.x=-.2;CTX.add(g)}
      // the waterfall on the bridge: sheets of water falling from both edges of the deck into the canal, lit in colour after dark
      {const c=document.createElement('canvas');c.width=64;c.height=256;const q=c.getContext('2d');for(let i=0;i<150;i++){const x=Math.random()*64,y=Math.random()*256,l=30+Math.random()*90,gr=q.createLinearGradient(0,y,0,y+l);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,`rgba(255,255,255,${.25+Math.random()*.5})`);gr.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=gr;q.fillRect(x,y,1+Math.random()*2.2,l);q.fillRect(x,y-256,1+Math.random()*2.2,l)}
        const ry=Math.atan2(-SZF.u[1],SZF.u[0]),top=1.08+SZF.HD-1.6;[[254,358,-17.15],[228,330,51.15]].forEach(([t0,t1,lat])=>{const tx=new THREE.CanvasTexture(c);tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set((t1-t0)/7,1);const q0=SZF.P((t0+t1)/2,lat);
          const m=new THREE.MeshBasicMaterial({map:tx,transparent:true,opacity:.5,side:THREE.DoubleSide,depthWrite:false});m.userData.o=.62;WFALL.push(m);const o=new THREE.Mesh(new THREE.PlaneGeometry(t1-t0,top-.97),m);o.position.set(q0[0],(top+.97)/2,q0[1]);o.rotation.y=ry;o.renderOrder=4;CTX.add(o);
          const f=new THREE.Mesh(new THREE.PlaneGeometry(t1-t0,3.4),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.3,depthWrite:false}));f.rotation.x=-Math.PI/2;const g=new THREE.Group();g.add(f);g.position.set(q0[0],1.0,q0[1]);g.rotation.y=ry;CTX.add(g)});
        label('Dubai Waterfall',127,30,-423)}}
    label('Sakura Gardens',0,TOP*FH+36,0,2);LAMP.glow();applyMode();
  }).catch(()=>{});
  // ---- modes ----
  let DAY=false,SAT=false,TOPV=false,SUN=false,HOUR=null,NK=0,SUNSET=false,FLY=null,SEAP=null,SUNCAM=false,ACC_ON=false,ACCK=null,INC=null,VPLAY=null,TRAINS=[],FT=[0,0,0];const SATG=new THREE.Group();SATG.visible=false;sc.add(SATG);let satLoaded=false;
  // ---- the ground as a real, complete street map: drawn once from open map data into three sheets (the whole city, the district, around the tower) ----
  const MAPG=new THREE.Group();MAPG.visible=false;sc.add(MAPG);let mapOK=false,mapBusy=false;
  // the ground as it looks, not as a street map draws it: asphalt roads with kerbs, paved paths, sand-coloured land, green parks, deep water, and no names printed on the ground
  // (names stand up as labels instead). A second drawing of the same map, black with the roads lit, becomes the street lighting at night.
  const GREAL=(()=>{try{return !(/[?&]ground=map/.test(location.search)||localStorage.getItem('ground')==='map')}catch(e){return true}})();   // the ground as it looks is the normal one; ?ground=map brings the plain street map back
  // ======== Sakura Gardens as designed: every floor's slab with its rounded petals, the balcony glass, the columns and their planters, the roofs; then the gardens, the pools and the lagoon ========
  const SKG=new THREE.Group();sc.add(SKG);const SKCOL={};let POOLM=null;
  {const mk=()=>({pos:[],col:[],uv:[],idx:[],n:0}),
      geo=G=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(G.pos,3));if(G.col.length)g.setAttribute('color',new THREE.Float32BufferAttribute(G.col,3));if(G.uv.length)g.setAttribute('uv',new THREE.Float32BufferAttribute(G.uv,2));g.setIndex(G.idx);g.computeVertexNormals();return g},
      plate=(G,R,y,c)=>{const pts=R.map(p=>new THREE.Vector2(p[0],p[1]));if(pts.length<3)return;let tri;try{tri=THREE.ShapeUtils.triangulateShape(pts,[])}catch(e){return}const b=G.n;pts.forEach(p=>{G.pos.push(p.x,y,p.y);if(c)G.col.push(c[0],c[1],c[2])});const up=THREE.ShapeUtils.area(tri[0]?[pts[tri[0][0]],pts[tri[0][1]],pts[tri[0][2]]]:pts)<0;tri.forEach(t=>up?G.idx.push(b+t[0],b+t[1],b+t[2]):G.idx.push(b+t[0],b+t[2],b+t[1]));G.n+=pts.length},
      band=(G,R,y0,y1,c,us)=>{let L=0;const n=R.length;for(let i=0;i<n;i++){const a=R[i],q=R[(i+1)%n],l=Math.hypot(q[0]-a[0],q[1]-a[1]);if(l<.01)continue;const b=G.n;G.pos.push(a[0],y0,a[1],q[0],y0,q[1],a[0],y1,a[1],q[0],y1,q[1]);if(c)for(let k=0;k<4;k++)G.col.push(c[0],c[1],c[2]);if(us)G.uv.push(L/us,0,(L+l)/us,0,L/us,1,(L+l)/us,1);G.idx.push(b,b+1,b+2,b+1,b+3,b+2);G.n+=4;L+=l}},
      disc=(x,z,r,n)=>{const o=[];for(let i=0;i<(n||24);i++){const a=i/(n||24)*2*Math.PI;o.push([x+Math.cos(a)*r,z+Math.sin(a)*r])}return o},
      inR=(R,x,z)=>{let c=false;for(let i=0,j=R.length-1;i<R.length;j=i++){const a=R[i],b=R[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c},
      // which way is out of a ring at the point of it nearest to (x,z)
      outN=(R,x,z)=>{let bd=1e18,nx=0,nz=1;for(let i=0;i<R.length;i++){const a=R[i],b=R[(i+1)%R.length],dx=b[0]-a[0],dz=b[1]-a[1],l2=dx*dx+dz*dz||1,t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/l2)),px=a[0]+dx*t,pz=a[1]+dz*t,d=(px-x)*(px-x)+(pz-z)*(pz-z);if(d<bd){bd=d;const l=Math.sqrt(l2);nx=dz/l;nz=-dx/l}}return inR(R,x+nx*.7,z+nz*.7)?[-nx,-nz]:[nx,nz]},
      inset=(R,d)=>R.map((p,i)=>{const a=R[(i+R.length-1)%R.length],b=R[(i+1)%R.length],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1;let nx=dz/l,nz=-dx/l;if(!inR(R,p[0]-nx*.4,p[1]-nz*.4)){nx=-nx;nz=-nz}return[p[0]-nx*d,p[1]-nz*d]});
    let sd=11;const rnd=()=>(sd=sd*16807%2147483647)/2147483647,WH=[.95,.92,.85],RF=[.66,.65,.62],DK=[.82,.77,.68],SL=mk(),GLS=mk(),PLN=mk(),colM=[],canM=[],shr=[],strut=[],ringM=[],
      nearP=(R,x,z)=>{let bd=1e18,o=null;for(let i=0;i<R.length;i++){const a=R[i],b=R[(i+1)%R.length],dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1))),px=a[0]+dx*t,pz=a[1]+dz*t,d=(px-x)*(px-x)+(pz-z)*(pz-z);if(d<bd){bd=d;o=[px,pz]}}return[o,Math.sqrt(bd)]};
    Object.keys(SITE.bld).forEach(k=>{const B=SITE.bld[k],n=B.lv,FLr=B.fl.map(prs),SLr=B.sl.map(prs),RFr=prs(B.rf);SKCOL[k]=B.cl.map(prs);
      for(let i=1;i<n;i++){const y=i*FH;plate(SL,FLr[i],y,i===n-1?DK:WH);band(SL,FLr[i],y-.42,y+.02,WH);band(GLS,SLr[i],y+.02,y+1.08,null,0);band(PLN,inset(SLr[i],.42),y+.03,y+.62,null,5.2)}
      const yt=n*FH;plate(SL,RFr,yt,RF);band(SL,RFr,yt-.5,yt+.55,WH);
      for(let i=0;i<n;i++)SKCOL[k][i].forEach(c=>{const cov=i+1<n?inR(FLr[i+1],c[0],c[1]):inR(RFr,c[0],c[1]);if(i>0)ringM.push([c[0],i*FH+.09,c[1]]);
        // under the floor above the column goes straight up; at the stepped ends it leans back to the edge of the next floor
        const up=cov?null:nearP(i+1<n?FLr[i+1]:RFr,c[0],c[1]),lean=up&&up[1]<6.5;if(cov)colM.push([c[0],i*FH,c[1],1]);else if(lean)strut.push([c[0],i*FH,c[1],up[0][0],(i+1)*FH-.1,up[0][1]]);else colM.push([c[0],i*FH,c[1],.9]);
        if(i>0){const o=outN(SLr[i],c[0],c[1]),r=.34+.34*rnd(),t=(rnd()-.5)*2.6;shr.push([c[0]-o[0]*.35+o[1]*t,i*FH+.3,c[1]-o[1]*.35-o[0]*t,r,rnd()])}
        if(!cov&&!lean)canM.push([c[0],i*FH+FH*.9,c[1],1.35+1.25*rnd()])});
      // the white discs all round the roof, on thin posts, at two heights
      {const P=[];RFr.forEach((a,i)=>{const b=RFr[(i+1)%RFr.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);P.push([a,b,l])});const LT=P.reduce((a,p)=>a+p[2],0),N=Math.round(LT/(MOB?5.2:4.1));let j=0,acc=0;for(let q=0;q<N;q++){const at=(q+.3*rnd())*LT/N;while(j<P.length-1&&acc+P[j][2]<at)acc+=P[j++][2];const [a,b,l]=P[j],t=l?(at-acc)/l:0,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t,o=outN(RFr,x,z),px=x+o[0]*1.25,pz=z+o[1]*1.25;if(inR(RFr,px,pz))continue;
          const y=yt+(q&1?1.0:2.1)+.3*rnd(),on=inR(FLr[n-1],px,pz)?(n-1)*FH:yt-.5;strut.push([px,on,pz,px,y,pz,.42]);canM.push([px,y,pz,1.25+.95*rnd()])}}
      topPts(SLr[1],n*FH+3)});
    const slabM=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}),sm=new THREE.Mesh(geo(SL),slabM);sm.castShadow=sm.receiveShadow=true;roof.add(sm);
    const gm=new THREE.Mesh(geo(GLS),new THREE.MeshPhongMaterial({color:0xe9f0ee,transparent:true,opacity:.17,shininess:120,specular:0xffffff,side:THREE.DoubleSide,depthWrite:false}));gm.renderOrder=3;roof.add(gm);
    // planting along the balconies: a strip of leaves and flowers behind the glass
    const leafStrip=(()=>{const c=document.createElement('canvas');c.width=512;c.height=64;const x=c.getContext('2d');let q=5;const r=()=>(q=q*16807%2147483647)/2147483647;
        for(let i=0;i<150;i++){const px=r()*512,h=12+r()*46,w=10+r()*16,f=r();x.fillStyle=f<.86?['#4f7f3a','#5e8f45','#6c9c4e','#49743a','#7aa85a','#3f6a34'][i%6]:f<.93?'#d96a9a':f<.97?'#f2b7cf':'#f4efe6';x.beginPath();x.ellipse(px,64-h*.5,w*.5,h*.5,0,0,7);x.fill()}
        const t=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t})();
    const pm=new THREE.Mesh(geo(PLN),new THREE.MeshLambertMaterial({map:leafStrip,alphaTest:.5,side:THREE.DoubleSide}));roof.add(pm);
    const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),V=new THREE.Vector3(),S3=new THREE.Vector3(),whiteM=new THREE.MeshLambertMaterial({color:0xf4efe3});
    const cg=new THREE.CylinderGeometry(.23,.23,1,MOB?6:9,1,true).translate(0,.5,0),cols=new THREE.InstancedMesh(cg,whiteM,colM.length+strut.length),Yax=new THREE.Vector3(0,1,0),dv3=new THREE.Vector3(),Qs=new THREE.Quaternion();colM.forEach((c,i)=>{M.compose(V.set(c[0],c[1],c[2]),Q,S3.set(1,c[3]*FH,1));cols.setMatrixAt(i,M)});
    strut.forEach((c,i)=>{dv3.set(c[3]-c[0],c[4]-c[1],c[5]-c[2]);const l=dv3.length(),k=c[6]||.9;Qs.setFromUnitVectors(Yax,dv3.divideScalar(l));M.compose(V.set(c[0],c[1],c[2]),Qs,S3.set(k,l,k));cols.setMatrixAt(colM.length+i,M)});cols.castShadow=true;cols.frustumCulled=false;roof.add(cols);
    // a flat round collar on every column at every floor
    {const g=new THREE.InstancedMesh(new THREE.CylinderGeometry(.74,.74,.13,MOB?9:16),whiteM,ringM.length);ringM.forEach((c,i)=>{M.compose(V.set(c[0],c[1],c[2]),Q,S3.set(1,1,1));g.setMatrixAt(i,M)});g.frustumCulled=false;g.receiveShadow=true;roof.add(g)}
    const cans=new THREE.InstancedMesh(new THREE.CylinderGeometry(1,.92,.16,MOB?14:22),whiteM,canM.length);canM.forEach((c,i)=>{M.compose(V.set(c[0],c[1],c[2]),Q,S3.set(c[3],1,c[3]));cans.setMatrixAt(i,M)});cans.castShadow=true;cans.frustumCulled=false;roof.add(cans);
    const shG=new THREE.IcosahedronGeometry(1,MOB?0:1),shM=new THREE.MeshLambertMaterial({color:0xffffff}),shrubs=new THREE.InstancedMesh(shG,shM,shr.length),cc=new THREE.Color();
    shr.forEach((c,i)=>{M.compose(V.set(c[0],c[1]+c[3]*.55,c[2]),Q,S3.set(c[3],c[3]*.8,c[3]));shrubs.setMatrixAt(i,M);const f=c[4];shrubs.setColorAt(i,f<.88?cc.setRGB(.17+.14*f,.34+.2*f,.13+.07*f):f<.95?cc.setRGB(.82,.36,.52):cc.setRGB(.93,.66,.76))});shrubs.frustumCulled=false;roof.add(shrubs);SKCOL.shrubs=shrubs;
    // ---- the gardens
    const LD=SITE.land,wm=flat('water',[LD.lake].concat(LD.ponds),0x2a6f86,.97),LAKEM=WATER.clone(),lkT=new THREE.Color(),lkH=new THREE.Color();['uT','uSunDir','uSun'].forEach(k=>LAKEM.uniforms[k]=WATU[k]);LAKEM.uniforms.uDeep={value:new THREE.Color(.035,.17,.19)};
    LAKEM.uniforms.uTop={get value(){return lkT.copy(skyU.top.value).multiplyScalar(.62)}};LAKEM.uniforms.uHor={get value(){const c=skyU.hor.value;return lkH.setRGB(c.r*.6,c.g*.7,c.b*.68)}};LAKEM.color=new THREE.Color();if(GREAL){wm.material=LAKEM;wm.receiveShadow=false}
    POOLM=WATER.clone();['uT','uSunDir','uSun','uTop','uHor'].forEach(k=>POOLM.uniforms[k]=WATU[k]);POOLM.uniforms.uDeep={value:new THREE.Color(.03,.47,.56)};POOLM.color=new THREE.Color();
    // ================= the middle of the community, as in the developer's pictures =================
    // a painted sheet lying on the ground (or on a roof): draw() works in metres
    const maxT=Math.min(4096,ren.capabilities.maxTextureSize),sheet=(b,sc0,y,draw,par,o)=>{const w=b[2]-b[0],h=b[3]-b[1],S=Math.min(sc0*(MOB?.55:1),maxT/w,maxT/h),c=document.createElement('canvas');c.width=Math.round(w*S);c.height=Math.round(h*S);const x=c.getContext('2d');x.setTransform(c.width/w,0,0,c.height/h,-b[0]*c.width/w,-b[1]*c.height/h);draw(x);
        const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h).rotateX(-Math.PI/2),new THREE.MeshLambertMaterial({map:t,transparent:true,alphaTest:.02,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));m.position.set((b[0]+b[2])/2,y,(b[1]+b[3])/2);m.receiveShadow=true;m.renderOrder=(o||1);par.add(m);return m},
      tr=(x,a)=>{for(let i=0;i<a.length;i+=2)i?x.lineTo(a[i],a[i+1]):x.moveTo(a[0],a[1]);x.closePath()},area=(x,G)=>{x.beginPath();G.forEach(g=>g.forEach(r=>tr(x,r)))},one=(x,a)=>{x.beginPath();tr(x,a)},dot=(x,a,b,r)=>{x.beginPath();x.arc(a,b,r,0,7);x.fill()},
      bnd=a=>{let q=[1e9,1e9,-1e9,-1e9];for(let i=0;i<a.length;i+=2)q=[Math.min(q[0],a[i]),Math.min(q[1],a[i+1]),Math.max(q[2],a[i]),Math.max(q[3],a[i+1])];return q},rg=(s=>()=>(s=s*16807%2147483647)/2147483647)(97),GR=LD.gr,
      ins=(g,mat,l,set,par,cast)=>{if(!l.length)return null;const m=new THREE.InstancedMesh(g,mat,l.length);l.forEach((v,i)=>{set(v,i);m.setMatrixAt(i,M)});m.frustumCulled=false;m.castShadow=!!cast;m.receiveShadow=true;(par||SKG).add(m);return m},UP=new THREE.Vector3(0,1,0),QY=new THREE.Quaternion(),put=(a,y,c,ry,sx,sy,sz)=>M.compose(V.set(a,y,c),QY.setFromAxisAngle(UP,ry||0),S3.set(sx||1,sy||1,sz||1)),
      greens=(x,n,b,test)=>{const C=['#6a8a4c','#84a45c','#96b46a','#5c7c42','#a2bd74','#749452'];for(let i=0;i<n;i++){const a=b[0]+rg()*(b[2]-b[0]),c=b[1]+rg()*(b[3]-b[1]);x.fillStyle=rg()<.05?['#e39ab8','#f0e6ef','#c9a0dc','#e8c15a'][i%4]:C[i%6];x.globalAlpha=.75;dot(x,a,c,.12+rg()*.42)}x.globalAlpha=1};
    // water: the beach pools are bright and shallow at the edge, the round pools deep green-blue
    const wmat=(r,g,b)=>{const m=WATER.clone();['uT','uSunDir','uSun','uTop','uHor'].forEach(k=>m.uniforms[k]=WATU[k]);m.uniforms.uDeep={value:new THREE.Color(r,g,b)};m.color=new THREE.Color();return m},BEACHM=wmat(.10,.62,.55),RNDM=wmat(.04,.34,.38);POOLM.uniforms.uDeep.value.setRGB(.03,.42,.46);
    {const PW=mk();LD.pools.forEach(p=>plate(PW,prs(p),1.0));SKG.add(new THREE.Mesh(geo(PW),BEACHM));
      const RW=mk(),RM=mk();LD.rpool.forEach((c,i)=>{const h=1.4+.18*(i%3),n=MOB?28:48,d=disc(c[0],c[1],c[2]+.32,n);plate(RW,disc(c[0],c[1],c[2],n),h+.03);plate(RM,d,h,[.62,.66,.62]);band(RM,d,.9,h,[.30,.42,.42])});const m=new THREE.Mesh(geo(RM),slabM);m.castShadow=m.receiveShadow=true;SKG.add(m,new THREE.Mesh(geo(RW),RNDM))}
    // the ground between the buildings: pale stone with round slabs, planting, sand, timber, the red track and the play ground
    {const b=bnd(GR.land.reduce((a,g)=>a.concat(g[0]),[]));sheet(b,10,1.04,x=>{x.save();area(x,GR.land);x.clip('evenodd');x.fillStyle='#d6cabb';x.fillRect(b[0],b[1],b[2]-b[0],b[3]-b[1]);
        for(let i=0;i<(MOB?1500:4200);i++){x.fillStyle=['#c9bdae','#e2d9cc','#cfc4b6','#ddd3c6'][i%4];dot(x,b[0]+rg()*(b[2]-b[0]),b[1]+rg()*(b[3]-b[1]),.35+rg()*1.15)}
        x.fillStyle='#ebe3d7';area(x,GR.path);x.fill('evenodd');x.save();area(x,GR.path);x.clip('evenodd');for(let i=0;i<(MOB?500:1800);i++){x.fillStyle=i%2?'#dfd6c8':'#f3ede3';dot(x,-60+rg()*230,-80+rg()*190,.3+rg()*.6)}x.restore();
        x.fillStyle='#7d9c58';area(x,GR.bed);x.fill('evenodd');x.save();area(x,GR.bed);x.clip('evenodd');greens(x,MOB?6000:22000,b);x.restore();x.strokeStyle='rgba(236,228,214,.9)';x.lineWidth=.22;area(x,GR.bed);x.stroke();
        x.fillStyle='#ead9bb';area(x,GR.sand);x.fill('evenodd');x.save();area(x,GR.sand);x.clip('evenodd');for(let i=0;i<2500;i++){x.fillStyle=i%2?'#f3e6cd':'#dcc8a5';dot(x,-150+rg()*160,-70+rg()*110,.06+rg()*.14)}x.restore();
        const wood=(G,ang)=>{x.save();area(x,G);x.clip('evenodd');x.fillStyle='#a47b56';x.fillRect(b[0],b[1],b[2]-b[0],b[3]-b[1]);x.strokeStyle='rgba(70,44,24,.55)';x.lineWidth=.035;x.beginPath();for(let k=-420;k<420;k+=.32){x.moveTo(k,-200);x.lineTo(k+ang*400,200)}x.stroke();x.restore()};wood(GR.deck,.5);wood(GR.pav,-.3);
        x.fillStyle='#e07468';area(x,GR.red);x.fill('evenodd');x.save();area(x,GR.red);x.clip('evenodd');x.fillStyle='#f2b2a6';for(let i=0;i<150;i++)dot(x,b[0]+rg()*(b[2]-b[0]),b[1]+rg()*(b[3]-b[1]),.8+rg()*2.2);const TL=LD.trackline,ln=()=>{x.beginPath();for(let i=0;i<TL.length;i+=2)i?x.lineTo(TL[i],TL[i+1]):x.moveTo(TL[0],TL[1]);x.stroke()};x.lineJoin='round';x.strokeStyle='#fff';x.lineWidth=2.9;ln();x.strokeStyle='#e07468';x.lineWidth=2.66;ln();x.strokeStyle='#fff';x.lineWidth=.12;ln();x.restore();
        LD.kids.forEach((c,i)=>{x.fillStyle='#f6e3d8';dot(x,c[0],c[1],c[2]);x.strokeStyle='#e6bd3f';x.lineWidth=.55;x.beginPath();x.arc(c[0],c[1],c[2]-.35,.4,3.4);x.stroke();x.strokeStyle='#fff';x.lineWidth=.22;x.beginPath();x.arc(c[0],c[1],c[2]+.3,0,7);x.stroke();x.fillStyle='#efb8a9';for(let k=0;k<5;k++)dot(x,c[0]+(rg()-.5)*c[2],c[1]+(rg()-.5)*c[2],.35+rg()*.7)});
        {const c=LD.plaza;x.fillStyle='#8c5a3c';dot(x,c[0],c[1],c[2]+.35);x.fillStyle='#f3eee5';dot(x,c[0],c[1],c[2]);x.strokeStyle='rgba(160,145,125,.5)';x.lineWidth=.06;[.35,.65].forEach(k=>{x.beginPath();x.arc(c[0],c[1],c[2]*k,0,7);x.stroke()});LD.pisl.forEach(q=>{x.fillStyle='#5b7541';dot(x,q[0],q[1],q[2])})}
        // water shows through; towards the edge the sand rises under it
        x.globalCompositeOperation='destination-out';LD.pools.concat(LD.ponds).forEach(p=>{one(x,p);x.fill()});x.globalCompositeOperation='source-over';
        LD.pools.forEach(p=>{x.save();one(x,p);x.clip();[[9,.10],[6.6,.13],[4.6,.17],[3,.24],[1.7,.34],[.8,.5]].forEach(q=>{x.strokeStyle='rgba(240,229,200,'+q[1]+')';x.lineWidth=q[0]*(p.length>50?1:.55);one(x,p);x.stroke()});x.restore()});LD.ponds.forEach(p=>{x.strokeStyle='#6d7a52';x.lineWidth=.5;one(x,p);x.stroke()});
        x.globalCompositeOperation='destination-out';area(x,GR.bl);x.fill('evenodd');one(x,LD.shop);x.fill();x.restore()},SKG)}
    // islands in the beach pools: sand, planting and palms
    {ins(new THREE.SphereGeometry(1,22,8,0,Math.PI*2,0,Math.PI/2),new THREE.MeshLambertMaterial({color:0xe6d8b4}),LD.islets,c=>put(c[0],.88,c[1],0,c[2],.6,c[2]));const pp=[];LD.islets.forEach(c=>{pp.push([c[0]-.6,1.2,c[1]]);if(c[2]>2.6)pp.push([c[0]+.9,1.2,c[1]+.5],[c[0],1.2,c[1]-.9])});TREES.plant(SKG,pp,'palm',.55,.8)}
    // pools on the high terraces, each in its own shape with a white rim
    {const RP=mk(),RR=mk(),off=(q,d)=>{let ar=0;const n=q.length;q.forEach((w,i)=>{const e=q[(i+1)%n];ar+=w[0]*e[1]-e[0]*w[1]});const sg=ar>0?1:-1;return q.map((w,i)=>{const a=q[(i+n-1)%n],e=q[(i+1)%n];let nx=(e[1]-a[1])*sg,nz=-(e[0]-a[0])*sg;const l=Math.hypot(nx,nz)||1;return [w[0]+nx/l*d,w[1]+nz/l*d]})};
      LD.roofpools.forEach(r=>{const q=prs(r.p),y=r.lv*FH+.38,o=off(q,.45);plate(RP,q,y);plate(RR,o,y-.05,WH);band(RR,o,y-.36,y-.05,WH)});roof.add(new THREE.Mesh(geo(RP),POOLM));roof.add(new THREE.Mesh(geo(RR),slabM));
      // the two red training terraces up on Daya
      LD.redroof.forEach(p=>{const b=bnd(p);sheet(b,24,9*FH+.12,x=>{x.save();one(x,p);x.clip();x.fillStyle='#de6a5e';x.fillRect(b[0],b[1],b[2]-b[0],b[3]-b[1]);const cx=(b[0]+b[2])/2,cz=(b[1]+b[3])/2;x.fillStyle='#f3b3a8';dot(x,cx-2.6,cz-1.6,2.5);dot(x,cx+2.8,cz+2,2.2);x.strokeStyle='#fff';x.lineWidth=.1;[[cx-2.6,cz-1.6],[cx+2.8,cz+2]].forEach(c=>[2.6,3.2,3.8].forEach(r=>{x.beginPath();x.arc(c[0],c[1],r,0,7);x.stroke()}));x.restore()},roof)});
      // green terraces beside the pools: planters with leaves
      const pl=[];LD.roofpools.forEach(r=>{const q=prs(r.p),o=off(q,1.5);o.forEach((w,i)=>{if(i%3===0)pl.push([w[0],r.lv*FH+.1,w[1],.45+rg()*.55])})});const g=ins(shG,shM.clone(),pl,v=>put(v[0],v[1]+v[3]*.5,v[2],0,v[3],v[3],v[3]),roof);pl.forEach((v,i)=>g.setColorAt(i,cc.setRGB(.18+.12*rg(),.36+.18*rg(),.14)))}
    // ---- the two courts in one glass enclosure: a basketball court and a padel court
    {const C=LD.court,L=C[3],Wd=C[4],G=new THREE.Group();G.position.set(C[0],1.08,C[1]);G.rotation.y=-C[2]*Math.PI/180;SKG.add(G);const hl=L/2,hw=Wd/2,bx=-hl+1.6+14,nx=hl-.8-10;
      sheet([-hl,-hw,hl,hw],MOB?20:28,0,x=>{x.fillStyle='#de6e62';x.fillRect(-hl,-hw,L,Wd);x.fillStyle='#f0a89c';for(let i=0;i<20;i++)dot(x,-hl+rg()*L,-hw+rg()*Wd,.9+rg()*1.9);x.strokeStyle='#fff';x.lineWidth=.12;const B=(a,b,w,h)=>x.strokeRect(a,b,w,h),A=(a,b,r,s,e)=>{x.beginPath();x.arc(a,b,r,s,e);x.stroke()},l=(a,b,c,d)=>{x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()},P=Math.PI;
        x.fillStyle='#cb574c';x.fillRect(bx-14,-2.45,5.8,4.9);x.fillRect(bx+8.2,-2.45,5.8,4.9);B(bx-14,-7.5,28,15);l(bx,-7.5,bx,7.5);A(bx,0,1.8,0,7);[-1,1].forEach(s=>{const e=bx+s*14;B(s<0?e:e-5.8,-2.45,5.8,4.9);A(e-s*5.8,0,1.8,s<0?-P/2:P/2,s<0?P/2:P*1.5);const t=Math.acos(1.575/6.75);A(e-s*1.575,0,6.75,s<0?-(P/2+.02):P/2,s<0?P/2+.02:P*1.5);l(e,-6.75,e-s*1.575,-6.75);l(e,6.75,e-s*1.575,6.75)});
        x.fillStyle='#c94f44';x.fillRect(nx-10,-5,20,10);x.lineWidth=.07;l(nx-6.95,-5,nx-6.95,5);l(nx+6.95,-5,nx+6.95,5);l(nx-7.15,0,nx+7.15,0)},G,2);
      const steel=new THREE.MeshLambertMaterial({color:0x8d9496}),wood=new THREE.MeshLambertMaterial({color:0x7a5144}),wh=new THREE.MeshLambertMaterial({color:0xf6f4ef,side:THREE.DoubleSide}),rim=new THREE.MeshLambertMaterial({color:0xe0602c}),glass=new THREE.MeshPhongMaterial({color:0xbfe6e2,emissive:0x1c3a38,transparent:true,opacity:.36,shininess:140,specular:0xffffff,side:THREE.DoubleSide,depthWrite:false}),HF=4;
      [-1,1].forEach(s=>{const H=new THREE.Group();H.position.set(bx+s*14.7,0,0);if(s>0)H.rotation.y=Math.PI;H.add(new THREE.Mesh(new THREE.CylinderGeometry(.09,.11,3.4,8).translate(0,1.7,0),steel),new THREE.Mesh(new THREE.BoxGeometry(1.75,.1,.1).translate(.85,3.2,0),steel),new THREE.Mesh(new THREE.BoxGeometry(.05,1.05,1.8).translate(1.72,3.45,0),wh),new THREE.Mesh(new THREE.TorusGeometry(.23,.025,6,18).rotateX(Math.PI/2).translate(2.0,3.05,0),rim));H.children.forEach(m=>m.castShadow=true);G.add(H)});
      // the padel court, 20 by 10 m: glass 3 m high behind and at the corners, wire mesh above it and along the sides, a way in on both sides of the net
      {const wire=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.strokeStyle='#39434a';x.lineWidth=7;x.strokeRect(0,0,64,64);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t})(),dark=new THREE.MeshLambertMaterial({color:0x2c343a}),PG=[],PM=[],PO=[];
        [-1,1].forEach(s=>{for(let i=0;i<5;i++)PG.push([nx+s*10,1.5,-4+i*2,Math.PI/2,2,3]);PM.push([nx+s*10,3.5,0,Math.PI/2,10,1]);for(let i=0;i<=5;i++)PO.push([nx+s*10,-5+i*2,4]);
          [-1,1].forEach(z=>{PG.push([nx+s*9,1.5,z*5,0,2,3],[nx+s*7,1,z*5,0,2,2]);PM.push([nx+s*9,3.5,z*5,0,2,1],[nx+s*7,2.5,z*5,0,2,1],[nx+s*3.5,1.5,z*5,0,5,3]);PO.push([nx+s*8,z*5,4],[nx+s*6,z*5,3],[nx+s*3.5,z*5,3],[nx+s*1,z*5,3])})});
        ins(new THREE.BoxGeometry(1,1,.012),glass,PG,v=>put(v[0],v[1],v[2],v[3],v[4]-.03,v[5],1),G).renderOrder=4;
        PM.forEach(v=>{const t=wire.clone();t.needsUpdate=true;t.repeat.set(v[4]/.16,v[5]/.16);const m=new THREE.Mesh(new THREE.PlaneGeometry(v[4],v[5]),new THREE.MeshLambertMaterial({map:t,transparent:true,side:THREE.DoubleSide,depthWrite:false}));m.position.set(v[0],v[1],v[2]);m.rotation.y=v[3];m.renderOrder=5;G.add(m)});
        ins(new THREE.BoxGeometry(.08,1,.08).translate(0,.5,0),dark,PO,v=>put(v[0],0,v[1],0,1,v[2],1),G,1);
        const bar=(x,y,z,a,l)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(l,.06,.06),dark);m.position.set(x,y,z);m.rotation.y=a;m.castShadow=true;G.add(m)};[-1,1].forEach(s=>{bar(nx+s*10,4,0,Math.PI/2,10);bar(nx+s*10,3,0,Math.PI/2,10);[-1,1].forEach(z=>{bar(nx+s*9,4,z*5,0,2);bar(nx+s*4.5,3,z*5,0,7)})});
        const nt=wire.clone();nt.needsUpdate=true;nt.repeat.set(90,8);const n=new THREE.Mesh(new THREE.PlaneGeometry(10,.86),new THREE.MeshLambertMaterial({map:nt,transparent:true,side:THREE.DoubleSide,depthWrite:false}));n.position.set(nx,.45,0);n.rotation.y=Math.PI/2;n.renderOrder=5;G.add(n);
        const tp=new THREE.Mesh(new THREE.BoxGeometry(.03,.06,10),wh);tp.position.set(nx,.89,0);G.add(tp);[-5,5].forEach(z=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,1.02,8),dark);m.position.set(nx,.51,z);G.add(m)})}
      // the fence: glass panels 3 m wide and 4 m high between steel posts, a rail above and below, an open gate to each court on the garden side
      const po=[],pa=[],side=(x0,z0,x1,z1,gates)=>{const l=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(l/3)),ry=-Math.atan2(z1-z0,x1-x0);for(let i=0;i<=n;i++)po.push([x0+(x1-x0)*i/n,z0+(z1-z0)*i/n]);for(let i=0;i<n;i++)if(!(gates||[]).includes(i))pa.push([x0+(x1-x0)*(i+.5)/n,z0+(z1-z0)*(i+.5)/n,ry,l/n])};
      const fw=hw-.25,fl=hl-.25,nS=Math.round(2*fl/3);side(-fl,-fw,fl,-fw);side(-fl,fw,fl,fw,[4,nS-4]);side(-fl,-fw,-fl,fw);side(fl,-fw,fl,fw);
      ins(new THREE.BoxGeometry(.09,HF,.09).translate(0,HF/2,0),steel,po,v=>put(v[0],0,v[1]),G,1);ins(new THREE.BoxGeometry(1,HF-.35,.03).translate(0,HF/2,0),glass,pa,v=>put(v[0],0,v[1],v[2],v[3]-.12),G).renderOrder=4;[[.1,.1],[HF-.1,.09],[1.1,.04]].forEach(h=>ins(new THREE.BoxGeometry(1,h[1],.07),steel,pa,v=>put(v[0],h[0],v[1],v[2],v[3]),G));
      const mast=new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0,0,0],[.1,3,0],[.5,5.8,0],[1.7,7.4,0],[2.9,7.6,0]].map(v=>new THREE.Vector3(...v))),14,.08,6),ms=[];for(let l=-hl+6;l<hl-2;l+=13.4)ms.push([l,-hw-.5,-1],[l,hw+.5,1]);ins(mast,wood,ms,v=>put(v[0],0,v[1],v[2]*Math.PI/2),G,1)}
    // ---- the shops between Bina and Daya: one tall floor, glass to the street, a green wall to the pools, a planted terrace on top with round rooflights
    {const R=prs(LD.shop),K=LD.shopk,y0=.95,yt=5.75,GL=mk(),GW=mk(),SW=mk(),RL=mk();R.forEach((a,i)=>{const e=R[(i+1)%R.length],s=[a,e],seg=(G,p0,p1,us)=>{const l=Math.hypot(e[0]-a[0],e[1]-a[1]),b=G.n,u=G.L||0;G.pos.push(a[0],p0,a[1],e[0],p0,e[1],a[0],p1,a[1],e[0],p1,e[1]);G.uv.push(u/us,0,(u+l)/us,0,u/us,1,(u+l)/us,1);G.idx.push(b,b+1,b+2,b+1,b+3,b+2);G.n+=4;G.L=u+l};
          if(K[i]===1)seg(GL,y0,yt-.35,18);else if(K[i]===0)seg(GW,y0,yt-.1,9);if(K[i]!==2)seg(RL,yt+.42,yt+1.45,4)});
      // shop fronts: three bays to a picture, lit inside; the sign bands stay empty
      const fc=document.createElement('canvas');fc.width=1536;fc.height=448;{const x=fc.getContext('2d'),W3=512;for(let k=0;k<3;k++){const X=k*W3,g=x.createLinearGradient(0,60,0,448);g.addColorStop(0,'#ffe7bd');g.addColorStop(.55,'#d9b98c');g.addColorStop(1,'#8d7358');x.fillStyle=g;x.fillRect(X,0,W3,448);
            for(let r=0;r<3;r++){x.fillStyle='rgba(70,48,32,.75)';x.fillRect(X+24+k*30,190+r*68,150,7);for(let j=0;j<6;j++){x.fillStyle=['#a34a3c','#e9dcc4','#4c6b62','#caa24a','#6b4a7a','#dfe5e6'][(j+r+k)%6];x.fillRect(X+32+k*30+j*23,190+r*68-20-(j*7%14),13,20+(j*7%14))}}
            x.fillStyle='rgba(60,42,30,.8)';x.fillRect(X+300-k*26,300,120,14);x.fillRect(X+312-k*26,314,8,90);x.fillRect(X+400-k*26,314,8,90);x.fillStyle='#3c3a3a';[330,372].forEach(q=>{x.beginPath();x.arc(X+q-k*26,262,13,0,7);x.fill();x.fillRect(X+q-14-k*26,276,28,30)});
            x.fillStyle='rgba(255,246,220,.95)';for(let j=0;j<5;j++){x.beginPath();x.arc(X+70+j*95,98,7,0,7);x.fill()}
            x.fillStyle='rgba(190,215,220,.20)';x.fillRect(X,62,W3,386);x.fillStyle='rgba(255,255,255,.13)';x.beginPath();x.moveTo(X+120,62);x.lineTo(X+210,62);x.lineTo(X+80,448);x.lineTo(X-10+10,448);x.fill();
            x.fillStyle=['#2d2a28','#5b3b2c','#24352f'][k];x.fillRect(X,8,W3,54);x.fillStyle='#e9e4d8';x.fillRect(X,0,W3,8);x.fillStyle='#2f3234';for(let j=0;j<=4;j++)x.fillRect(X+j*128-3,62,6,386);x.fillRect(X,150,W3,5);x.fillRect(X+256,150,5,298);x.fillRect(X,438,W3,10);x.fillStyle='#e9e4d8';x.fillRect(X-9,0,18,448)}}
      const ft=new THREE.CanvasTexture(fc);ft.wrapS=THREE.RepeatWrapping;ft.encoding=THREE.sRGBEncoding;ft.anisotropy=8;const fm=new THREE.MeshLambertMaterial({map:ft,emissive:0xffffff,emissiveMap:ft,emissiveIntensity:.12,side:THREE.DoubleSide});NIGHTM.push([fm,.12,.85]);
      const ic=document.createElement('canvas');ic.width=512;ic.height=256;{const x=ic.getContext('2d');x.fillStyle='#37512a';x.fillRect(0,0,512,256);for(let i=0;i<2600;i++){x.fillStyle=['#48692f','#5c813c','#2f4a24','#6f9348','#3d5b2b','#84a658'][i%6];x.beginPath();x.ellipse(rg()*512,rg()*256,3+rg()*5,5+rg()*9,rg()*.8-.4,0,7);x.fill()}}
      const iv=new THREE.CanvasTexture(ic);iv.wrapS=iv.wrapT=THREE.RepeatWrapping;iv.encoding=THREE.sRGBEncoding;const im=new THREE.MeshLambertMaterial({map:iv,side:THREE.DoubleSide});
      const g1=new THREE.Mesh(geo(GL),fm),g2=new THREE.Mesh(geo(GW),im);g1.receiveShadow=g2.receiveShadow=true;SKG.add(g1,g2);plate(SW,R,yt,WH);band(SW,R,yt-.42,yt+.42,WH);const sm2=new THREE.Mesh(geo(SW),slabM);sm2.castShadow=sm2.receiveShadow=true;SKG.add(sm2);const rm=new THREE.Mesh(geo(RL),gm.material);rm.renderOrder=3;SKG.add(rm);
      const b=bnd(LD.shop),DR=LD.drums,bush=[];sheet(b,16,yt+.06,x=>{x.save();one(x,LD.shop);x.clip();x.fillStyle='#d9d2c6';x.fillRect(b[0],b[1],b[2]-b[0],b[3]-b[1]);x.strokeStyle='rgba(150,140,125,.45)';x.lineWidth=.05;x.beginPath();for(let k=b[0]-80;k<b[2]+80;k+=1.6){x.moveTo(k,b[1]);x.lineTo(k+30,b[3])}for(let k=b[1];k<b[3];k+=1.6){x.moveTo(b[0],k);x.lineTo(b[2],k+18)}x.stroke();
        x.beginPath();DR.forEach((c,i)=>{const a=.62+(i%2?0:Math.PI);x.moveTo(c[0]+c[2]+1.1,c[1]);x.arc(c[0],c[1],c[2]+1.1,0,7);const X=c[0]+Math.cos(a)*(c[2]+2.2),Z=c[1]+Math.sin(a)*(c[2]+2.2);x.moveTo(X+2.4,Z);x.ellipse(X,Z,2.8,1.9,.62,0,7)});x.fillStyle='#7d9c58';x.fill();x.save();x.clip();greens(x,5000,b);x.restore();x.restore()},SKG,2);
      DR.forEach((c,i)=>{for(let k=0;k<(MOB?7:15);k++){const a=k/15*6.283+rg()*.3,r=c[2]+.5+rg()*.5;bush.push([c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r,.3+rg()*.35])}const a=.62+(i%2?0:Math.PI);for(let k=0;k<9;k++)bush.push([c[0]+Math.cos(a)*(c[2]+2.2)+(rg()-.5)*4,c[1]+Math.sin(a)*(c[2]+2.2)+(rg()-.5)*2.6,.35+rg()*.45])});const IN=bush.filter(v=>inR(inset(R,.7),v[0],v[1])),bm=ins(shG,shM.clone(),IN,v=>put(v[0],yt+.1+v[2]*.5,v[1],0,v[2],v[2]*.9,v[2]),SKG,1);IN.forEach((v,i)=>bm.setColorAt(i,cc.setRGB(.17+.13*rg(),.34+.2*rg(),.13)));
      ins(new THREE.CylinderGeometry(1,1,1,MOB?18:32,1,true).translate(0,.5,0),im,DR,c=>put(c[0],yt+.05,c[1],0,c[2]*.9,2.5,c[2]*.9),SKG,1);ins(new THREE.CylinderGeometry(1,1,.2,MOB?22:40),whiteM,DR,c=>put(c[0],yt+2.65,c[1],0,c[2],1,c[2]),SKG,1);
      // canopy over the pavement
      const CA=mk(),FR=R.filter((q,i)=>i<8&&(K[i]===1||K[i-1]===1)),NO=FR.map((q,i)=>{let x=0,z=0;[[i-1,i],[i,i+1]].forEach(e=>{const a=FR[e[0]],b=FR[e[1]];if(!a||!b)return;const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;x+=(b[1]-a[1])/l;z-=(b[0]-a[0])/l});const l=Math.hypot(x,z)||1;return [x/l,z/l]}),sg=inR(R,FR[2][0]+NO[2][0]*.4,FR[2][1]+NO[2][1]*.4)?-1:1,OU=FR.map((q,i)=>[q[0]+NO[i][0]*1.5*sg,q[1]+NO[i][1]*1.5*sg]);FR.forEach((q,i)=>{if(!i)return;const p=[FR[i-1],q,OU[i],OU[i-1]];plate(CA,p,yt-.38,WH);plate(CA,p,yt-.5,DK);band(CA,p,yt-.5,yt-.38,WH)});const cm=new THREE.Mesh(geo(CA),slabM);cm.castShadow=true;SKG.add(cm)}
    // ---- the pavilion: white mushroom canopies of different heights over a timber floor
    {const pr2=[[.13,0],[.11,.45],[.115,.68],[.17,.8],[.34,.89],[.72,.95],[1,.985],[1,1.0],[.6,1.02],[0,1.03]].map(v=>new THREE.Vector2(v[0],v[1])),g=new THREE.LatheGeometry(pr2,MOB?20:40);ins(g,new THREE.MeshLambertMaterial({color:0xf4f0e8,side:THREE.DoubleSide}),LD.pav,(c,i)=>put(c[0],1,c[1],0,c[2],3.6+c[2]*.38+(i%3)*.5,c[2]),SKG,1);
      const be=mk(),W2=[.52,.36,.24],arcB=(cx,cz,r,a0,a1)=>{const n=16,o=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;o.push([cx+Math.cos(a)*r,cz+Math.sin(a)*r])}for(let i=n;i>=0;i--){const a=a0+(a1-a0)*i/n;o.push([cx+Math.cos(a)*(r-.7),cz+Math.sin(a)*(r-.7)])}plate(be,o,1.52,W2);band(be,o,1.04,1.52,[.42,.28,.18])};const a=LD.pav[1],b2=LD.pav[2];arcB(a[0],a[1],a[2]*.8,.3,3);arcB(b2[0],b2[1],b2[2]*.85,2.6,5.4);const c=LD.plaza;{const n=48,o=disc(c[0],c[1],c[2]+.35,n);band(be,o,1,1.55,[.45,.28,.18]);const i2=disc(c[0],c[1],c[2]+.1,n);band(be,i2,1,1.55,[.5,.32,.2]);for(let i=0;i<n;i++){const j=(i+1)%n;if(i%12<2)continue;plate(be,[o[i],o[j],i2[j],i2[i]],1.55,[.55,.36,.23])}}const m=new THREE.Mesh(geo(be),slabM);m.castShadow=m.receiveShadow=true;SKG.add(m)}
    // ---- sun loungers and parasols on the timber decks round the beach pools
    {const LG=LD.lg,fr=new THREE.MeshLambertMaterial({color:0x7d5a3e}),cu=new THREE.MeshLambertMaterial({color:0xf5f1e8});ins(new THREE.BoxGeometry(1.95,.1,.66).translate(0,.3,0),fr,LG,v=>put(v[0],1.04,v[1],v[2]),SKG,1);const bk=new THREE.BoxGeometry(.75,.1,.6).translate(.34,0,0).rotateZ(.62).translate(-.98+.62,.42,0);bk.rotateY(Math.PI);ins(new THREE.BoxGeometry(1.25,.1,.6).translate(-.3,.4,0),cu,LG,v=>put(v[0],1.04,v[1],v[2]),SKG);ins(bk,cu,LG,v=>put(v[0],1.04,v[1],v[2]),SKG,1);
      const U=LG.filter(v=>v[3]);ins(new THREE.CylinderGeometry(.035,.035,2.6,6).translate(0,1.3,0),fr,U,v=>put(v[0]+.5,1.04,v[1]+.5),SKG);ins(new THREE.ConeGeometry(1.75,.5,4).rotateY(Math.PI/4).translate(0,2.75,0),new THREE.MeshLambertMaterial({color:0xefe6d6,side:THREE.DoubleSide}),U,v=>put(v[0]+.5,1.04,v[1]+.5,v[2]),SKG,1)}
    // ---- the play ground: hoops to climb through
    {const a=[];LD.kids.forEach((c,i)=>{for(let k=0;k<3;k++)a.push([c[0]+Math.cos(k*2.1+i)*c[2]*.45,c[1]+Math.sin(k*2.1+i)*c[2]*.45,k*1.2+i,Math.min(1.5,c[2]*.35)])});const m=ins(new THREE.TorusGeometry(1,.07,8,24,Math.PI),new THREE.MeshLambertMaterial({color:0xffffff}),a,v=>put(v[0],1.04,v[1],v[2],v[3],v[3],1),SKG,1);a.forEach((v,i)=>m.setColorAt(i,cc.set(['#e6bd3f','#ffffff','#e2796b'][i%3])))}
    // ---- planting: low shrubs over all the beds, then the trees
    {const pl=[],A=LD.shr;for(let i=0;i<A.length;i+=3*(MOB?3:1))pl.push([A[i],A[i+1],A[i+2]]);LD.pisl.forEach(c=>{for(let i=0;i<9;i++){const a=rg()*6.28,d=Math.sqrt(rg())*c[2]*.85;pl.push([c[0]+Math.cos(a)*d,c[1]+Math.sin(a)*d,.35+rg()*.5])}});LD.islets.forEach(c=>{for(let i=0;i<7;i++){const a=rg()*6.28,d=rg()*c[2]*.5;pl.push([c[0]+Math.cos(a)*d,c[1]+Math.sin(a)*d,.4+rg()*.35])}});
      const g=ins(shG,shM.clone(),pl,v=>put(v[0],1+v[2]*.42,v[1],0,v[2]*1.15,v[2]*.85,v[2]*1.15),SKG,!MOB);pl.forEach((v,i)=>{const f=rg();g.setColorAt(i,f<.86?cc.setRGB(.16+.16*rg(),.33+.22*rg(),.12+.07*rg()):f<.92?cc.setRGB(.80,.42,.56):f<.96?cc.setRGB(.62,.50,.76):cc.setRGB(.86,.66,.28))})}
    const tint=f=>{const m=SKG.children[SKG.children.length-1],o=m.material;m.material=o.clone();m.material.onBeforeCompile=o.onBeforeCompile;m.material.customProgramCacheKey=o.customProgramCacheKey;for(let i=0;i<m.count;i++)m.setColorAt(i,f(i))},P3=a=>a.map(p=>[p[0],.95,p[1]]);
    TREES.plant(SKG,P3(LD.sakura),'cherry',.72,1.05);tint(i=>i%4===1?cc.setRGB(1.05,1.18,1.12):cc.setRGB(1,.86+.14*(i%3)/2,.95));if(LD.purple.length){TREES.plant(SKG,P3(LD.purple),'cherry',1.05,1.35);tint(()=>cc.setRGB(.74,.86,1.12))}if(LD.orange.length){TREES.plant(SKG,P3(LD.orange),'shade',.85,1.1);tint(i=>cc.setRGB(2.0,1.0-.16*(i%3),.5))}
    TREES.plant(SKG,P3(LD.shade),'shade',.85,1.2);TREES.plant(SKG,P3(LD.palms),'palm',.85,1.08);{const o=prs(LD.otree).filter((p,i)=>!MOB||i%3===0),a=o.filter((p,i)=>i%4),b=o.filter((p,i)=>!(i%4));TREES.plant(SKG,a.map(p=>[p[0],.5,p[1]]),'shade',.8,1.15);tint(i=>i%6===2?cc.setRGB(1.6,1.08,.7):cc.setRGB(.9,.95,.9));TREES.plant(SKG,b.map(p=>[p[0],.5,p[1]]),'palm',.8,1.05)}
    {const LK=prs(LD.lake),sh=[],pa=[];let acc=0,k=0;for(let i=0;i<LK.length;i++){const a=LK[i],b=LK[(i+1)%LK.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);let t=(16-acc);while(t<l){const x=a[0]+(b[0]-a[0])*t/l,z=a[1]+(b[1]-a[1])*t/l,o=outN(LK,x,z);if(o[1]>.25&&x>-200&&x<215){const q=[x+o[0]*(5+3*rnd()),.5,z+o[1]*(5+3*rnd())];if(!inR(PLOT,q[0],q[2]))(k++%3?sh:pa).push(q)}t+=16}acc=(acc+l)%16}
      TREES.plant(SKG,sh,'shade',.6,.9);TREES.plant(SKG,pa,'palm',.8,1.05)}
    // names
    const cen=a=>{let x=0,z=0;const n=a.length/2;for(let i=0;i<a.length;i+=2){x+=a[i]/n;z+=a[i+1]/n}return[x,z]},poi=(t,x,y,z)=>{const sp=tagSprite(t,null,.56,'#8fd8ff');sp.userData.pri=5;sp.userData.poi=1;sp.position.set(x,y,z);sc.add(sp)};
    Object.keys(SITE.bld).forEach(k=>{const B=SITE.bld[k],sp=tagSprite(B.n,'Building '+k+(B.rel?' \u00b7 ground + '+(B.lv-1)+' floors':' \u00b7 not released yet'),.9,B.rel?'#f3b6c8':'#9aa6b8');sp.position.set(B.top[0],B.lv*FH+14,B.top[1]);sp.userData.pri=9;sp.userData.vw=1;sp.userData.bn=1;sc.add(sp)});
    {const c=cen(LD.lake);poi('The lagoon',c[0]-40,8,c[1]+25)}{const c=cen(LD.pools[0]);poi('Beach pool',c[0],7,c[1])}if(LD.rpool[0])poi('Round pools',LD.rpool[0][0],7,LD.rpool[0][1]);{const c=cen(LD.courts[0]);poi('Sports courts',c[0],8,c[1])}
    {const c=cen(LD.shop);poi('Shops',c[0],12,c[1])}{const r=LD.roofpools[1],c=cen(r.p);poi('Pool on the 10th floor of Aya',c[0],r.lv*FH+6,c[1])}
    if(LD.pav[0])poi('Pavilion',LD.pav[0][0],9,LD.pav[0][1]);if(LD.kids[0])poi('Children\u2019s play',LD.kids[0][0],6,LD.kids[0][1]);poi('Plaza',LD.plaza[0],6,LD.plaza[1]);{const t=LD.trackline;poi('Running track',t[Math.floor(t.length/8)*2],6,t[Math.floor(t.length/8)*2+1])}
    const rp0=(LD.roofpools||[])[0];if(rp0&&rp0.c)poi('Pools on the 9th floor of Bina',rp0.c[0],rp0.lv*FH+7,rp0.c[1]);
  }
  let DAYP=null,NGTP=null;
  const realGround=style=>{const A='#4b4f56',A2='#5a5e65',K='#a8a59b';DAYP={};NGTP={};
    style.layers=style.layers.filter(l=>l.type!=='symbol'&&l.type!=='raster'&&!/hatching|boundary/.test(l.id));
    style.layers.forEach(l=>{const id=l.id,t=l.type,sl=l['source-layer'],prop=t==='background'?'background-color':t==='fill'?'fill-color':t==='line'?'line-color':null;if(!prop)return;let d=null,n='#000000';
      if(t==='background'){d='#d4cec2';n='#05070b'}
      else if(id==='water'||/^waterway/.test(id)){d='#2c6f8e';n='#040a12'}
      else if(id==='park'||/landcover_(wood|grass)|pitch|track|cemetery/.test(id)){d=id==='landcover_wood'?'#6f9461':'#8aa873';n='#04070a'}
      else if(id==='park_outline'){d='#7f9d6b'}
      else if(id==='landuse_residential'){d='#d1cbbf';n='#06080c'}
      else if(/hospital|school/.test(id)){d='#d3cab8';n='#06080c'}
      else if(id==='landcover_sand'){d='#e2d6b8';n='#06080c'}
      else if(/landcover_(ice|wetland)/.test(id)){d='#d6cdbb';n='#05070b'}
      else if(/aeroway/.test(id)){d=t==='fill'?'#cfc8b8':'#8f8f8f';n=t==='fill'?'#06080c':'#3a3020'}
      else if(id==='road_area_pattern'){d='#cbbfa9';n='#0a0b0e'}
      else if(id==='building'){d='#c3b9a6';n='#090a0d'}
      else if(t==='line'&&sl==='transportation'){
        if(/rail/.test(id)){d='#7a7a78'}
        else if(/path_pedestrian/.test(id)){d=/casing/.test(id)?'#b9ae98':'#c8bda7';n='#1c160e'}
        else if(/casing/.test(id)){d=K;n='#2a2014'}
        else if(/motorway|trunk_primary/.test(id)){d=A;n='#8c7a5e'}
        else if(/secondary_tertiary|link/.test(id)){d=A2;n='#6e5c44'}
        else{d=A2;n='#3d3225'}}
      if(!d)return;l.paint=l.paint||{};l.paint[prop]=d;if(t==='fill'){delete l.paint['fill-pattern'];delete l.paint['fill-outline-color']}if(/path_pedestrian/.test(id))delete l.paint['line-dasharray'];
      DAYP[id]=[prop,d];NGTP[id]=[prop,n]})};
  const frameGeo=(W,H,cx,cz,hole)=>{const P=[[-W/2,-H/2],[W/2,-H/2],[W/2,H/2],[-W/2,H/2],[-hole-cx,cz-hole],[hole-cx,cz-hole],[hole-cx,cz+hole],[-hole-cx,cz+hole]],ge=new THREE.BufferGeometry();
    ge.setAttribute('position',new THREE.Float32BufferAttribute(P.flatMap(p=>[p[0],p[1],0]),3));ge.setAttribute('normal',new THREE.Float32BufferAttribute(P.flatMap(()=>[0,0,1]),3));ge.setAttribute('uv',new THREE.Float32BufferAttribute(P.flatMap(p=>[p[0]/W+.5,p[1]/H+.5]),2));
    ge.setIndex([0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7]);return ge};
  async function loadMapGround(){if(mapOK||mapBusy||!GEO)return;mapBusy=true;let map,div;
    try{if(!window.maplibregl)await new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/maplibre-gl.js';s.onload=ok;s.onerror=()=>no(new Error('map library'));document.head.appendChild(s)});
      const style=await fetch('https://tiles.openfreemap.org/styles/liberty').then(r=>r.json());
      // no buildings of its own in 3D (ours stand on top), no shop icons, names in English
      style.layers=style.layers.filter(l=>l.type!=='fill-extrusion'&&!/^poi/.test(l.id));
      style.layers.forEach(l=>{if(l.type==='symbol'&&l.layout&&l.layout['text-field'])l.layout['text-field']=['coalesce',['get','name_en'],['get','name:latin'],['get','name']]});
      if(GREAL)realGround(style);
      div=document.createElement('div');div.style.cssText='position:fixed;left:-99999px;top:0;visibility:hidden';document.body.appendChild(div);
      const size=n=>{div.style.width=div.style.height=n+'px'};size(1024);
      map=new maplibregl.Map({container:div,style,interactive:false,attributionControl:false,preserveDrawingBuffer:true,fadeDuration:0,pixelRatio:2,center:[GEO.lon0,GEO.lat0],zoom:11});
      const an=ren.capabilities.getMaxAnisotropy();
      for(const[half,y,n,hole]of[[30000,.2,1024]].concat(MOB?[]:[[18000,.35,2048]]).concat([[6000,.5,MOB?1024:2048],[1500,.8,MOB?1024:2048]]).concat(GREAL?[[380,.92,MOB?1024:2048]]:[]).concat(MOB?[]:[[3300,.65,2048,1480]])){try{size(n);map.resize();
        const dLon=half/GEO.kx,dLat=half/GEO.kz;map.fitBounds([[GEO.lon0-dLon,GEO.lat0-dLat],[GEO.lon0+dLon,GEO.lat0+dLat]],{animate:false,padding:0});
        await new Promise((ok,no)=>{const t=setTimeout(()=>no(new Error('map tiles')),25000);map.once('idle',()=>{clearTimeout(t);ok()})});
        const b=map.getBounds(),src=map.getCanvas(),c=document.createElement('canvas');c.width=src.width;c.height=src.height;c.getContext('2d').drawImage(src,0,0);
        const w=b.getWest(),e=b.getEast(),so=b.getSouth(),no_=b.getNorth(),tx=new THREE.CanvasTexture(c);tx.encoding=THREE.sRGBEncoding;tx.anisotropy=an;let lt=null;
        if(GREAL){try{Object.entries(NGTP).forEach(([id,[pp,v]])=>map.setPaintProperty(id,pp,v));await new Promise(ok=>{const t=setTimeout(ok,9000);map.once('idle',()=>{clearTimeout(t);ok()});map.triggerRepaint()});
            const s2=map.getCanvas(),c2=document.createElement('canvas');c2.width=s2.width>>1;c2.height=s2.height>>1;c2.getContext('2d').drawImage(s2,0,0,c2.width,c2.height);lt=new THREE.CanvasTexture(c2);lt.encoding=THREE.sRGBEncoding}catch(x){lt=null}
          Object.entries(DAYP).forEach(([id,[pp,v]])=>{try{map.setPaintProperty(id,pp,v)}catch(x){}})}
        const W=(e-w)*GEO.kx,H=(no_-so)*GEO.kz,cx=((w+e)/2-GEO.lon0)*GEO.kx,cz=-((so+no_)/2-GEO.lat0)*GEO.kz,mt=DETAIL(new THREE.MeshLambertMaterial({map:tx,emissiveMap:lt||tx,emissive:lt?0xffffff:0xffcf96,emissiveIntensity:0}));if(hole){mt.polygonOffset=true;mt.polygonOffsetFactor=-1;mt.polygonOffsetUnits=-4}
        const m=new THREE.Mesh(hole?frameGeo(W,H,cx,cz,hole):new THREE.PlaneGeometry(W,H),mt);m.userData.ek=lt?6:1;m.rotation.x=-Math.PI/2;m.position.set(cx,y,cz);m.receiveShadow=true;m.renderOrder=-20;MAPG.add(m)}catch(x){if(!hole)throw x}}
      mapOK=true;applyMode()}catch(e){console.warn('map ground:',e&&e.message)}
    finally{mapBusy=false;try{map&&map.remove()}catch(e){}if(div)div.remove()}}
  function loadSat(){if(satLoaded||!GEO)return;satLoaded=true;const loader=new THREE.TextureLoader();loader.crossOrigin='anonymous';
    const L=(lon,lat)=>[(lon-GEO.lon0)*GEO.kx,-(lat-GEO.lat0)*GEO.kz];
    const ring=(z,rad,y)=>{const n=2**z,ll=(x,yy)=>[x/n*360-180,Math.atan(Math.sinh(Math.PI*(1-2*yy/n)))*180/Math.PI],tx=Math.floor((GEO.lon0+180)/360*n),la=GEO.lat0*Math.PI/180,ty=Math.floor((1-Math.log(Math.tan(la)+1/Math.cos(la))/Math.PI)/2*n);
      for(let dx=-rad;dx<=rad;dx++)for(let dy=-rad;dy<=rad;dy++){const x=tx+dx,yy=ty+dy,[w,nl]=ll(x,yy),[e,sl]=ll(x+1,yy+1),[x1,z1]=L(w,nl),[x2,z2]=L(e,sl);
        const U=`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${yy}/${x}`,go=n=>loader.load(U,t=>{t.encoding=THREE.sRGBEncoding;t.anisotropy=8;
          const m=new THREE.Mesh(new THREE.PlaneGeometry(x2-x1,z2-z1),new THREE.MeshLambertMaterial({map:t}));m.rotation.x=-Math.PI/2;m.position.set((x1+x2)/2,y,(z1+z2)/2);m.receiveShadow=true;m.material.color.setHex(DAY?0xffffff:0x4d5870);SATG.add(m)},undefined,()=>{if(n<4)setTimeout(()=>go(n+1),900*(n+1))});go(0)}};
    ring(13,3,.15);ring(15,4,.4);ring(17,3,1.6);$('t3att').textContent=' · imagery © Esri'}
  function setColors(alt){const t=Math.max(0,Math.min(1,alt/.349)),nk=DAY?NK:1,d=S01((alt+.02)/.12);
    const top=new THREE.Color(0x2f6fb8).lerp(new THREE.Color(0x3b5f9a),1-t).lerp(new THREE.Color(0x1f2a5c),1-d).lerp(new THREE.Color(0x050a16),nk),hor=new THREE.Color(0xbfdcf2).lerp(new THREE.Color(0xf2b27a),Math.pow(1-t,1.5)*.85).lerp(new THREE.Color(0xe2764a),(1-d)*.75).lerp(new THREE.Color(0x16223a),nk);
    skyU.top.value.copy(top);skyU.hor.value.copy(hor);skyU.gs.value=DAY?1-nk:0;sc.fog.color.copy(hor);ren.setClearColor(hor)}
  function applyMode(){box.classList.toggle('day',DAY);ren.toneMappingExposure=DAY?.82:1.05;hemi.intensity=DAY?.55:.55;hemi.color.setHex(DAY?0xe8f1ff:0x9fb0d8);hemi.groundColor.setHex(DAY?0x9c8f74:0x141b2c);
    dl.intensity=DAY?1.15:.35;dl.color.setHex(DAY?0xfff3df:0x9fb6ff);groundMat.color.setHex(DAY?0xc4b391:0x141c2c);sunDisc.visible=DAY;
    const C={walk:[0xe9dcc0,0x5a5446],sea:[0x1f6aa8,0x0f3552],water:[0x2b86c2,0x15507c],park:[0x5f9a43,0x1a3a2b],road:[0x7f7a72,0x2a3348],metro:[0xd23f3f,0xc23b3b]};
    if(GREAL){C.sea=[0x24688a,0x0b2a40];C.water=[0x2a6f8f,0x0c2c44]}Object.entries(FLAT).forEach(([k,ms])=>ms.forEach(m=>{if(m.material!==WATER)m.material.color.setHex(C[k][DAY?0:1]);m.visible=k==='metro'||!(SAT||mapOK)||(GREAL&&!SAT&&(k==='water'||k==='sea'))}));MAPG.visible=mapOK&&!SAT&&CTX.visible;MAPG.children.forEach(m=>{m.material.color.setHex(DAY?0xffffff:0x56617a);m.material.emissiveIntensity=(DAY?0:.16)*(m.userData.ek||1);m.material.needsUpdate=true});STARS.visible=!DAY;STARS.material.opacity=DAY?0:1;if(!SUN)SUNSET=false;box.classList.toggle('sunmode',SUN);
    BME((m,kd)=>{const T=kd!=='low'&&kd!=='frm';m.material.vertexColors=DAY;m.material.map=DAY?(kd==='tall'||kd==='tallU'?T_GLS:kd==='tallS'?T_STN:kd==='frm'?T_FRM:T_DAY):null;m.material.emissiveMap=T?T_LIT:null;m.material.emissive.setHex(T?0xffd9a0:DAY?0xffe1b0:0x10141d);m.userData.e0=DAY?0:kd==='tallU'?0:T?.55:1;m.material.needsUpdate=true});bmDim();
    HCM.forEach(m=>{HCNK(m,DAY?0:1);m.emissiveMap=m.userData.lit||T_LIT;m.emissive.setHex(0xffd9a0);m.emissiveIntensity=DAY?0:.5;m.reflectivity=DAY?.12:.04;m.needsUpdate=true});if(HCDEC)HCDEC.visible=!SAT;
    if(BURJ)BURJ.traverse(o=>{if(o.material){o.material.emissiveMap=T_LIT;o.material.emissive.setHex(0xfff0d0);o.material.emissiveIntensity=DAY?0:.5;o.material.needsUpdate=true}});
    shellMat.color.setHex(DAY?0x5f7fae:0x8fb3e6);shellMat.opacity=DAY?.36:.14;lines.material.color.setHex(DAY?0x3d5378:0x9fb6dc);lines.material.opacity=DAY?.5:.16;SATG.visible=SAT&&CTX.visible;SATG.children.forEach(m=>m.material.color.setHex(DAY?0xffffff:0x4d5870));
    ren.shadowMap.enabled=DAY;dl.castShadow=DAY;Object.values(BM).concat([g0,facade]).forEach(m=>m&&(m.material.needsUpdate=true));Object.values(FLAT).flat().forEach(m=>m.material.needsUpdate=true);SATG.children.forEach(m=>m.material.needsUpdate=true);
    facade.material.emissiveMap=T_LIT;facade.material.emissive.setHex(0xffe2b0);facade.material.emissiveIntensity=DAY?0:.8;facade.material.needsUpdate=true;
    setSun(SUN?+$('t3sr').value:15.5,true);
    [...$('t3x').children].forEach(b=>b.classList.toggle('on',{day:DAY,sat:SAT,top:TOPV,sun:SUN,real:REAL,tour:!!TOUR,present:PRES,music:MUSIC_ON,access:ACC_ON,income:!!INC,reach:REACHG.visible}[b.dataset.x]===true));$('t3x').querySelector('[data-x=day]').textContent=DAY?'🌙 Night':'☀️ Day'}
  // ---- the sun: real position for today in Dubai ----
  const defHour=()=>{const n=new Date(),h=(n.getUTCHours()+4+n.getUTCMinutes()/60)%24;return h<riseSet[0]-.3||h>riseSet[1]+.3?riseSet[1]-1:h};
  function sunAt(h){const d=new Date(),doy=Math.floor((d-new Date(d.getFullYear(),0,0))/864e5),g=2*Math.PI/365*(doy-1+(h-12)/24);
    const eot=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g));
    const decl=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g),lat=25.182*Math.PI/180;
    const tst=h*60+eot+4*55.253-240,ha=(tst/4-180)*Math.PI/180,alt=Math.asin(Math.sin(lat)*Math.sin(decl)+Math.cos(lat)*Math.cos(decl)*Math.cos(ha));
    let az=Math.acos(Math.max(-1,Math.min(1,(Math.sin(decl)-Math.sin(alt)*Math.sin(lat))/(Math.cos(alt)*Math.cos(lat)))));if(ha>0)az=2*Math.PI-az;return{alt,az}}
  const fmtH=h=>`${String(Math.floor(h)).padStart(2,'0')}:${String(Math.round((h%1)*60)%60).padStart(2,'0')}`;
  const riseSet=(()=>{let r=6,s=18;for(let h=4;h<9;h+=1/120)if(sunAt(h).alt>-.0145){r=h;break}for(let h=20;h>15;h-=1/120)if(sunAt(h).alt>-.0145){s=h;break}return[r,s]})();
  const dirs=['north','north-east','east','south-east','south','south-west','west','north-west'],dirOf=az=>dirs[Math.round(az/(Math.PI/4))%8];
  const sunVec=(h,r)=>{const{alt,az}=sunAt(h);return new THREE.Vector3(Math.sin(az)*Math.cos(alt)*r,Math.sin(alt)*r,-Math.cos(az)*Math.cos(alt)*r)};
  // the sun's path today across the sky, with sunrise and sunset markers
  let MUSIC_ON=true;try{MUSIC_ON=localStorage.getItem('music3d')!=='0'}catch(e){}
  const MUS={sun:new Audio('audio/sun.mp3'),tour:new Audio('audio/tour.mp3')};Object.values(MUS).forEach(a=>{a.preload='auto';a.volume=0});
  const fade=(a,to,ms,done)=>{clearInterval(a._f);const from=a.volume,t0=Date.now();a._f=setInterval(()=>{const k=Math.min(1,(Date.now()-t0)/ms);a.volume=Math.max(0,Math.min(1,from+(to-from)*k));if(k>=1){clearInterval(a._f);done&&done()}},40)};
  function stopMusic(fast){Object.values(MUS).forEach(a=>{if(!a.paused)fade(a,0,fast?200:1500,()=>a.pause())})}
  function music(k){Object.entries(MUS).forEach(([n,a])=>{if(n!==k&&!a.paused)fade(a,0,600,()=>a.pause())});if(!MUSIC_ON)return;const a=MUS[k];clearInterval(a._f);a.loop=true;a.currentTime=0;a.volume=0;a.play().then(()=>fade(a,.8,900)).catch(()=>{})}
  window.stopMusic3D=()=>stopMusic(true);
  const PATH=new THREE.Group();sc.add(PATH);
  const RS=3000,SB=new THREE.Group(),DOTS=[];let SK=1;
  // frames the sun's path close around the tower: sunrise on the left, sunset on the right, the tower in the middle
  function sunFrame(){const asp=box.clientWidth/Math.max(1,box.clientHeight),vf=21*Math.PI/180,hf=Math.atan(Math.tan(vf)*asp),Rw=asp<1?520:1000;SK=Rw/RS;PATH.scale.setScalar(SK);
    let x1=0,y1=0,z0=1e9,z1=-1e9;for(let h=riseSet[0];h<=riseSet[1];h+=.25){const v=sunVec(h,Rw);x1=Math.max(x1,Math.abs(v.x));y1=Math.max(y1,v.y);z0=Math.min(z0,v.z);z1=Math.max(z1,v.z)}
    const zc=(z0+z1)/2,top=Math.max(y1,400)+Rw*.2,d=Math.max((x1+Rw*(asp<1?.22:.45))/Math.tan(hf),1.6*top)*1.03;const ty=top*.38-(asp<1?d*.11:0);ctl.target.set(0,ty,zc);cam.position.set(0,ty+d*.07,zc-d)}
  (()=>{const pts=[];for(let h=riseSet[0];h<=riseSet[1]+.001;h+=.05)pts.push(sunVec(h,RS));
    const arc=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),300,24,8,false),new THREE.MeshBasicMaterial({color:0xffc04d,fog:false,transparent:true,opacity:.9}));PATH.add(arc);
    // ground line under the arc so the direction reads clearly
    const gp=pts.map(v=>new THREE.Vector3(v.x,2,v.z));PATH.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(gp),new THREE.LineDashedMaterial({color:0xffc04d,dashSize:160,gapSize:110,transparent:true,opacity:.7})));PATH.children[1].computeLineDistances();
    const dot=new THREE.SphereGeometry(40,16,10),dm=new THREE.MeshBasicMaterial({color:0xffe6a8,fog:false});
    // the moving sun on the arc, with a glow, and its ray down to the tower
    const gc=document.createElement('canvas');gc.width=gc.height=128;const gx=gc.getContext('2d'),gr=gx.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,236,170,1)');gr.addColorStop(.25,'rgba(255,205,90,.85)');gr.addColorStop(1,'rgba(255,170,60,0)');gx.fillStyle=gr;gx.fillRect(0,0,128,128);
    const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(gc),depthWrite:false,fog:false,transparent:true,blending:THREE.AdditiveBlending}));glow.scale.set(950,950,1);glow.material.opacity=.75;
    SB.add(new THREE.Mesh(new THREE.SphereGeometry(150,24,16),new THREE.MeshBasicMaterial({color:0xffd75e,fog:false})),glow);PATH.add(SB);
    const ray=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3(0,170,0)]),new THREE.LineDashedMaterial({color:0xffd75e,dashSize:120,gapSize:80,fog:false,transparent:true,opacity:.75}));ray.name='ray';PATH.add(ray);
    const mk=(h,t,sz=1.6,R=RS+520)=>{const v=sunVec(h,R);v.y=Math.max(v.y,sz>1.1?190:60);const c=document.createElement('canvas'),x=c.getContext('2d');x.font='700 42px Inter,system-ui,sans-serif';const W=Math.ceil(x.measureText(t).width)+44;c.width=W;c.height=90;x.fillStyle='rgba(11,18,34,.85)';x.beginPath();x.roundRect?x.roundRect(0,0,W,90,22):x.rect(0,0,W,90);x.fill();
      x.fillStyle='#ffd27a';x.font='700 42px Inter,system-ui,sans-serif';x.textBaseline='middle';x.fillText(t,22,46);const tx=new THREE.CanvasTexture(c);tx.encoding=THREE.sRGBEncoding;
      const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,depthTest:false,fog:false,transparent:true}));sp.position.copy(v);sp.userData.lbl=[c.width/90,sz];sp.userData.name=t;PATH.add(sp);LBL.push(sp)};
    for(let h=Math.ceil(riseSet[0]);h<riseSet[1];h++){const d=new THREE.Mesh(dot,dm);d.userData.hour=h;DOTS.push(d);d.position.copy(sunVec(h,RS));PATH.add(d);if(h%2===0||h===12)mk(h,`${h}:00`,.85,RS+430)}
    const r=sunAt(riseSet[0]),s=sunAt(riseSet[1]);mk(riseSet[0]+.15,`🌅 Sunrise ${fmtH(riseSet[0])}`,1.2);PATH.children[PATH.children.length-1].center.set(-.04,.5);mk(riseSet[1]-.15,`🌇 Sunset ${fmtH(riseSet[1])}`,1.2);PATH.children[PATH.children.length-1].center.set(1.04,.5);
    $('t3sun1').textContent=`🌅 Sunrise ${fmtH(riseSet[0])} (${dirOf(r.az)})`;$('t3sun2').textContent=`🌇 Sunset ${fmtH(riseSet[1])} (${dirOf(s.az)})`})();
  PATH.visible=false;
  // lights come on in the windows and along the streets as night falls (k: 0 day, 1 night)
  function dusk(k){if(BAR)BAR.userData.mats.forEach(m=>m.emissiveIntensity=k*.9);BME((m,kd)=>{m.userData.e0=k*(kd==='low'||kd==='frm'?.07:kd==='tallU'?0:.75)});bmDim();HCM.forEach(m=>{m.emissiveIntensity=k*.7;HCNK(m,k)});if(BURJ)BURJ.traverse(o=>{if(o.material)o.material.emissiveIntensity=k*.55});facade.material.emissiveIntensity=k*.85;facade.material.reflectivity=.035-.02*k;WAVEM.reflectivity=.3-.15*k;VAULTM.reflectivity=.32-.16*k;GDW.forEach(w=>w.m.material.color.setRGB(1-.74*k,1-.7*k,1-.58*k));MAPG.children.forEach(m=>{m.material.color.setRGB(1-.74*k,1-.7*k,1-.58*k);m.material.emissiveIntensity=k*.1*(m.userData.ek||1)});STARS.material.opacity=k;STARS.visible=k>.02}
  // how far along the sunset direction the sea begins
  function seaStart(az){if(SEAP){const sx=Math.sin(az),sz=-Math.cos(az),inside=(x,z)=>{let c=false;for(let i=0,j=SEAP.length-2;i<SEAP.length-1;j=i,i+=2){const xi=SEAP[i],zi=SEAP[i+1],xj=SEAP[j],zj=SEAP[j+1];if((zi>z)!==(zj>z)&&x<(xj-xi)*(z-zi)/(zj-zi)+xi)c=!c}return c};for(let d=1500;d<=14000;d+=250)if(inside(sx*d,sz*d))return d+300}return 9000}
  // a smooth camera move (used for the sunset view)
  function flyTo(p,t,ms){ctl.autoRotate=false;FLY={t0:performance.now(),ms,p0:cam.position.clone(),q0:ctl.target.clone(),p1:p,q1:t}}
  // the real sunset: from beside the tower, looking out to where the sun goes down over the sea
  function sunsetView(on){if(SUNSET===on)return;SUNSET=on;PATH.visible=SUN&&!on;setLabels(on?'tour':'sun');if(!on){sunFrame();return}
    const azS=sunAt(riseSet[1]).az,land=cam.aspect>=1,dl_=(land?26:0)*Math.PI/180,be=azS-Math.PI+dl_,R=land?700:420,lb=azS+dl_/2,P=new THREE.Vector3(Math.sin(be)*R,land?250:420,-Math.cos(be)*R),TD=land?3000:1200;
    flyTo(P,new THREE.Vector3(P.x+Math.sin(lb)*TD,land?190:273,P.z-Math.cos(lb)*TD),2600)}
  // the camera for the sun's day: always where the sun and the tower are both in the picture.
  // Wide screens: north-west of the tower at sunrise, low and looking up at midday, east of it at sunset. Phones: behind the tower, opposite the sun.
  function sunPose(h){const land=cam.aspect>=1,D=Math.PI/180,R0=riseSet[0],S0=riseSet[1],q=Math.max(0,Math.min(1,(h-R0)/(S0-R0))),{alt,az}=sunAt(h);let be,R,H;
    const key=K=>{let i=0;while(i<K.length-2&&K[i+1][0]<=q)i++;const a=K[i],b=K[i+1],t=S01((q-a[0])/(b[0]-a[0]));return a.map((v,j)=>v+(b[j]-v)*t)};
    if(land){const bR=Math.max(sunAt(R0).az/D-180+26,-82),bS=sunAt(S0).az/D-180+26,L=f=>bR+(bS-bR)*f,k=key([[0,bR,700,250],[.14,bR+8,720,200],[.32,bR+28,800,90],[.5,L(.36),820,60],[.64,L(.53),640,200],[.72,L(.6),560,120],[.8,L(.695),460,240],[.86,L(.797),520,335],[.93,bS-4,640,290],[1,bS,700,250]]);be=k[1]*D;R=k[2];H=k[3]}
    else{const k=key([[0,0,420,420],[.14,0,440,380],[.32,0,500,150],[.5,0,520,50],[.68,0,500,170],[.86,0,440,380],[1,0,420,420]]);be=az-Math.PI;R=k[2];H=k[3]}
    const P=new THREE.Vector3(Math.sin(be)*R,H,-Math.cos(be)*R),toT=Math.atan2(-P.x,P.z);let dA=az-toT;dA=Math.atan2(Math.sin(dA),Math.cos(dA));
    const yaw=toT+dA*.5,a=Math.max(alt,0),up=S01((a-6*D)/(14*D)),pitch=(land?-1.1:-7)*D*(1-up)+(a-(land?14:17)*D)*up;
    return[P,new THREE.Vector3(P.x+Math.sin(yaw)*Math.cos(pitch)*1500,P.y+Math.sin(pitch)*1500,P.z-Math.cos(yaw)*Math.cos(pitch)*1500)]}
  function setSun(h,quiet){HOUR=h;const{alt,az}=sunAt(h),aL=Math.max(alt,.26);dl.position.set(Math.sin(az)*Math.cos(aL)*3500,Math.sin(aL)*3500,-Math.cos(az)*Math.cos(aL)*3500);dl.target.position.set(0,0,0);sunDisc.position.copy(sunVec(h,SUN||VIEWU?26000:9000));sunDisc.scale.setScalar(SUN||VIEWU?5.2:1);sunDisc.material.color.setHex(0xfff2c8).lerp(C_RED,1-S01(alt/.22));SB.position.copy(sunVec(h,RS));SB.visible=false;{const ry=PATH.getObjectByName('ray');ry.geometry.setFromPoints([SB.position,new THREE.Vector3(0,170/SK,0)]);ry.computeLineDistances();ry.visible=false}sunDisc.visible=DAY&&alt>-.03;NK=DAY?1-S01((alt+.125)/.175):0;skyU.sun.value.copy(sunVec(h,1)).normalize();
    {const t=Math.max(0,Math.min(1,alt/.3));if(DAY){dl.color.setHex(0xffb070).lerp(C_DAY,t).lerp(C_MOON,NK);dl.intensity=(.3+.85*t)*(1-NK)+.1*NK;hemi.intensity=(.62-.07*t)*(1-NK)+.27*NK;hemi.color.setHex(0xe8f1ff).lerp(C_NH,NK);hemi.groundColor.setHex(0x9c8f74).lerp(C_NG,NK);ren.toneMappingExposure=.82+.2*NK;dusk(NK)}else{dl.color.setHex(0x9fb6ff);dl.intensity=.35}}setColors(alt);if(SUN&&SUNCAM&&!TOUR){const[p,t]=sunPose(h);cam.position.copy(p);ctl.target.copy(t)}
    // the sun's path of light on the sea, at sunset
    {const on=(SUN||VIEWU)&&DAY&&h>13&&alt<.22&&alt>-.04;GLIT.visible=on;if(on){const d0=seaStart(az),Lg=25500-d0,sx=Math.sin(az),sz=-Math.cos(az);GLIT.scale.set(2800,Lg,1);GLIT.position.set(sx*(d0+Lg/2),2.4,sz*(d0+Lg/2));GLIT.rotation.set(-Math.PI/2,-az,0,'YXZ');GLIT.material.opacity=S01((.22-alt)/.14)*S01((alt+.04)/.05)}}
    if(quiet)return;$('t3st').textContent=`Sun at ${fmtH(h)} today`;
    $('t3sd').textContent=alt<0?(h<12?'Before sunrise.':'After sunset.'):`The sun is in the ${dirOf(az)}, ${Math.round(alt*180/Math.PI)}° high. Units facing ${dirOf(az)} get the light${h>=riseSet[1]-1.5?' (sunset side)':h<=riseSet[0]+1.5?' (morning sun)':''}.`}
  let PLAY=null;$('t3sr').oninput=e=>setSun(+e.target.value);
  $('t3sp').onclick=()=>{if(PLAY){clearInterval(PLAY);PLAY=null;$('t3sp').textContent='▶ Play the day';stopMusic();return}music('sun');$('t3sp').textContent='⏸ Pause';SUNCAM=true;let h=Math.max(riseSet[0]-.75,+$('t3sr').value);if(h>riseSet[1]+.2)h=riseSet[0]-.75;
    PLAY=setInterval(()=>{const end=riseSet[1]+.72;h+=(h<riseSet[0]+.9||h>riseSet[1]-1)?.0075:.03;if(h>end){clearInterval(PLAY);PLAY=null;setTimeout(()=>{if(!PLAY)stopMusic()},2500);$('t3sp').textContent='▶ Play the day';h=end}$('t3sr').value=h;setSun(h)},40)};
  let saved=null;
  // One depth range from 30 cm in front of the eye to the horizon is too coarse: seen from a balcony high up, the layers of the ground (the map, the canal's moving water, the streets) get the same depth value,
  // and with every small turn of the head one or the other wins - the water and the map flicker. So high up, with the near edge under a metre, the picture is drawn in two goes:
  // the world first with its usual depth range (from 8 m), then, over a cleared depth, only what is within reach (the balcony; the tower's own wall on the way in).
  function draw(){if(!(cam.near<1&&cam.position.y>30&&!WALK)){ren.render(sc,cam);return}
    const n0=cam.near,f0=cam.far,cv=CTX.visible,mv=MAPG.visible,sv=SATG.visible,ac=ren.autoClearColor,su=ren.shadowMap.autoUpdate;
    try{cam.near=8;cam.updateProjectionMatrix();ren.render(sc,cam);
      cam.near=n0;cam.far=8.6;cam.updateProjectionMatrix();CTX.visible=MAPG.visible=SATG.visible=false;ren.autoClearColor=false;ren.shadowMap.autoUpdate=false;ren.render(sc,cam)}
    finally{CTX.visible=cv;MAPG.visible=mv;SATG.visible=sv;ren.autoClearColor=ac;ren.shadowMap.autoUpdate=su;cam.near=n0;cam.far=f0;cam.updateProjectionMatrix()}}
  function snapShare(){try{draw();const src=ren.domElement,W=src.width,H=src.height,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.drawImage(src,0,0);
      const k=Math.max(.6,W/1280),bh=Math.round(78*k),u=VIEWU||(sel&&sel.userData.u)||null,t1='Sakura Gardens'+(u?' \u00b7 '+u.u.replace(/^SG-/,'')+' \u00b7 '+(TYPE_EN[u.t]||u.t):''),t2='Exclusive sales \u00b7 f\u00e4m Properties \u00b7 Royals Team'+(AGN()?' \u00b7 '+AGN():'');
      g.fillStyle='rgba(11,18,34,.88)';g.fillRect(0,H-bh,W,bh);const lx=16*k,ls=bh-28*k;if(FAMIMG&&FAMIMG.complete&&FAMIMG.naturalWidth)g.drawImage(FAMIMG,lx,H-bh+14*k,ls,ls);else{g.fillStyle='#E8222E';g.fillRect(lx,H-bh+14*k,ls,ls)}
      g.textBaseline='alphabetic';g.fillStyle='#fff';g.font='700 '+Math.round(24*k)+'px Inter,system-ui,sans-serif';g.fillText(t1,lx+ls+14*k,H-bh+34*k,W-lx-ls-30*k);g.fillStyle='#e3c48f';g.font='500 '+Math.round(15*k)+'px Inter,system-ui,sans-serif';g.fillText(t2,lx+ls+14*k,H-bh+58*k,W-lx-ls-30*k);
      c.toBlob(async b=>{if(!b)return;const n='sakura-gardens'+(u?'-unit-'+u.u:'')+'.jpg',f=new File([b],n,{type:'image/jpeg'});try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:t1});return}}catch(e){if(e&&e.name==='AbortError')return}
        const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)},'image/jpeg',.92)}catch(e){console.warn('photo:',e&&e.message)}}
  const zoomBy=f=>{if(WALK&&WALK.k==='free'){if(f<1){WALK.go=null;FW.v=Math.min(16,FW.v+9)}else upAgain();return}if(TOUR||WALK||VIEWU)return;if(!SUN){const T0=ctl.target,P=under(0,0),d0=cam.position.distanceTo(T0),d1=Math.max(ctl.minDistance,Math.min(ctl.maxDistance,d0*f));if(f<1&&d0<=ctl.minDistance*1.3){toStreet(P);return}if(f<1){const k=d1/d0;flyTo(P.clone().add(cam.position.clone().sub(P).multiplyScalar(k)),P.clone().add(T0.clone().sub(P).multiplyScalar(k)),300);return}}const v=cam.position.clone().sub(ctl.target),d=Math.max(Math.max(18,ctl.minDistance||0),Math.min(ctl.maxDistance||7000,v.length()*f));flyTo(ctl.target.clone().add(v.setLength(d)),ctl.target.clone(),300)};
  addEventListener('keydown',e=>{if(!box.offsetParent||e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement||{}).tagName||''))return;if(e.key==='+'||e.key==='=')zoomBy(.68);else if(e.key==='-'||e.key==='_')zoomBy(1/.68)});
  $('t3x').onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;const x=b.dataset.x;if(x==='zin'||x==='zout'){zoomBy(x==='zin'?.68:1/.68);return}
    if(x==='shot'){snapShare();return}
    if(HCF)hcOff();if(x==='home'){if(TOUR||WALK||VIEWU)return;TOPV=false;selTower(-1);if(dline){sc.remove(dline);dline=null}$('t3i').hidden=true;flyTo(HPOS(),HTGT(),1200);applyMode();return}
    if(x==='street'){if(WALK&&WALK.k==='free'){upAgain();return}let P0;if(TOUR)stopTour();if(VIEWU){P0=cam.position.clone();P0.y=1;$('t3vb').onclick()}if(SUN)$('t3x').querySelector('[data-x=sun]').click();if(REACHG.visible)$('t3x').querySelector('[data-x=reach]').click();if(TOPV)TOPV=false;FLY=null;toStreet(P0);return}if(x==='walk'){if(WALK&&WALK.k==='free')walkOn(false);walkOn(!WALK);return}if(WALK&&!['day','music','real'].includes(x))walkOn(false);
    if(x==='day')DAY=!DAY;
    if(x==='sat'){SAT=!SAT;if(SAT){loadSat();DAY=true}}
    if(x==='top'){TOPV=!TOPV;ctl.autoRotate=false;if(TOPV){saved=[cam.position.clone(),ctl.target.clone()];ctl.target.set(0,0,0);cam.position.set(0,1150,1)}else if(saved){cam.position.copy(saved[0]);ctl.target.copy(saved[1])}}
    if(x==='sun'){SUN=!SUN;SUNSET=false;FLY=null;$('t3s').hidden=!SUN;PATH.visible=SUN;if(SUN){DAY=true;ctl.autoRotate=false;SUNCAM=true;if(ACC_ON)$('t3x').querySelector('[data-x=access]').click();if(!REAL)setReal(true);if(VIEWU)$('t3vb').onclick();SK=26000/RS;PATH.scale.setScalar(SK);PATH.children[0].visible=PATH.children[1].visible=false;if(TOUR)stopTour();setLabels('tour');sc.fog.near=9000;sc.fog.far=40000;cam.far=60000;cam.updateProjectionMatrix();ctl.maxDistance=Math.max(ctl.maxDistance,30000);const h=riseSet[0]-.75;$('t3sr').value=h;setSun(h);if(!PLAY)setTimeout(()=>$('t3sp').onclick(),700)}else{SUNCAM=false;cam.position.copy(HPOS());ctl.target.copy(HTGT());sc.fog.near=3000;sc.fog.far=11000;stopMusic();setLabels('all');if(PLAY){clearInterval(PLAY);PLAY=null;$('t3sp').textContent='▶ Play the day'}}}
    if(x==='real')setReal(!REAL)
    if(x==='skip'){if(TOUR){const T=TOUR,el=(performance.now()-T.t0)/1000;let i=0;while(i<T.SEQ.length-1&&T.SEQ[i+1].t0<=el)i++;T.t0-=((i<T.SEQ.length-1?T.SEQ[i+1].t0:T.end)-el)*1000+60;T.cp=null}return}
    if(x==='tspd'){const S=[1,1.5,2,3];TSPD=S[(S.indexOf(TSPD)+1)%S.length];$('t3x').querySelector('[data-x=tspd]').textContent='⏩ Speed ×'+TSPD;return}
    if(x==='tour'){if(TOUR)stopTour();else startTour()}
    if(x==='reach'){const on=!REACHG.visible;REACHG.visible=on;if(on){if(TOUR)stopTour();if(SUN)$('t3x').querySelector('[data-x=sun]').click();if(VIEWU)$('t3vb').onclick();if(WALK)walkOn(false);DAY=true;setLabels('tour');const o=overPose(ROUTES.flatMap(r=>r.P.map(p=>[p.x,p.z])),0,-1,600,1.55);$('t3lg').style.display='none';cam.far=Math.max(90000,o.H*5.2);cam.updateProjectionMatrix();ctl.maxDistance=Math.max(60000,o.H*1.6);sc.fog.near=Math.max(30000,o.H*2.4);sc.fog.far=Math.max(90000,o.H*6.5);ROUTES.forEach(r=>{r.widen(o.H*.004);r.set(1,'over',1,o.H/1000)});flyTo(o.pos,o.tgt,1800);$('t3i').classList.remove('twc','hcc','bst','cmpc');$('t3i').hidden=false;drvCard()}else{$('t3lg').style.display='';$('t3i').classList.remove('drv');DRS=null;DRO=false;Object.values(DRX).forEach(r=>r.set(0));ROUTES.forEach(r=>r.set(0));setLabels('all');sc.fog.near=3000;sc.fog.far=11000;ctl.maxDistance=7000;cam.far=40000;cam.updateProjectionMatrix();$('t3i').hidden=true;flyTo(HPOS(),HTGT(),1400)}}
    if(x==='income'){if(INC){INC=null;$('t3i').hidden=true;setLabels('all');paint()}else{if(TOUR)stopTour();if(SUN)$('t3x').querySelector('[data-x=sun]').click();if(ACC_ON)$('t3x').querySelector('[data-x=access]').click();if(VIEWU)$('t3vb').onclick();if(REAL)setReal(false);HEAT=null;setLabels('tour');
      INC={t0:performance.now()+900,fl:[...new Set(meshes.map(m=>m.userData.u.f))].sort((a,b)=>a-b)};flyTo(new THREE.Vector3(200,150,330),new THREE.Vector3(0,14,0),1300);incStep(performance.now())}}
    if(x==='access'){ACC_ON=!ACC_ON;ACCG.visible=ACC_ON;ACCK=null;if(ACC_ON){if(TOUR)stopTour();if(SUN)$('t3x').querySelector('[data-x=sun]').click();if(VIEWU)$('t3vb').onclick();DAY=true;const o=overPose(ACCP.filter(p=>Math.hypot(p[0],p[1])<560),0,1,100,1.22);flyTo(o.pos,o.tgt,1600);setLabels('tour');ACCT0=performance.now()+900;ACCI=-2}else{setLabels('all');$('t3i').hidden=true}}
    if(x==='music'){MUSIC_ON=!MUSIC_ON;try{localStorage.setItem('music3d',MUSIC_ON?'1':'0')}catch(e){}if(!MUSIC_ON)stopMusic(true)}
    if(x==='present'){PRES=true;box.classList.add('present');try{(box.requestFullscreen||box.webkitRequestFullscreen||(()=>{})).call(box)}catch(e){}setTimeout(()=>{resize();startTour(true)},400)}
    applyMode();if(x==='sun'&&SUN)setSun(+$('t3sr').value)};
  const TORD=['1BR','2BR','2BR Ultra','3BR','3BR Ultra','3BR Ultra + pool'],unReal=()=>{};
  const kR=v=>'AED '+(v>=1e6?(v/1e6).toFixed(v%1e6?2:0)+'M':Math.round(v/1000)+'K'),allU=()=>meshes.map(q=>q.userData.u),STN=u=>({available:'Available',reserved:'Reserved / on hold',booked:'Sold',notready:'Not ready yet'})[st(u)]||st(u);
  const tfSync=()=>{const S=(id,t,on)=>{const b=$(id);if(b){b.textContent=t;b.classList.toggle('on',on&&!HEAT)}};S('t3ty','Type: '+(TF==='all'?'All':(TYPE_EN[TF]||TF))+' \u25be',TF!=='all');S('t3vw','View: '+(VF==='all'?'All':VF)+' \u25be',VF!=='all');S('t3bg',(B0||B1?'Budget: '+(B0?kR(B0):'any')+' \u2013 '+(B1?kR(B1):'any'):'Budget')+' \u25be',!!(B0||B1));
    $('t3f').querySelectorAll('[data-t]').forEach(x=>{const k=x.dataset.t;if(k==='hp'||k==='hd')x.classList.toggle('on',HEAT===k);if(k==='avail')x.classList.toggle('on',AV&&!HEAT);if(k==='best')x.classList.toggle('on',!!BEST);if(k==='cmp')x.classList.toggle('on',!!CMP)})};
  const menuAt=b=>{const m=$('t3tm');m.hidden=false;const r=b.getBoundingClientRect(),br=box.getBoundingClientRect();m.style.left=Math.max(8,Math.min(br.width-m.offsetWidth-8,r.left-br.left))+'px';m.style.top=(r.bottom-br.top+6)+'px'};
  // the Type and View menus list every kind of home (or outlook) in the tower with how many are free right now
  const listMenu=(kind,b)=>{const m=$('t3tm'),cnt={},av={},key=kind==='type'?'t':'v',cur=kind==='type'?TF:VF;allU().forEach(u=>{const z=st(u);if(z==='booked'||!u[key])return;cnt[u[key]]=(cnt[u[key]]||0)+1;if(z==='available')av[u[key]]=(av[u[key]]||0)+1});
    const ks=Object.keys(cnt).sort((p,q)=>kind==='type'?(TORD.indexOf(p)+99)%99-(TORD.indexOf(q)+99)%99||p.localeCompare(q):(av[q]||0)-(av[p]||0)||p.localeCompare(q)),tot=Object.values(av).reduce((p,q)=>p+q,0);
    m.dataset.k=kind;m.innerHTML=[['all',kind==='type'?'All types':'All views',tot]].concat(ks.map(t=>[t,kind==='type'?(TYPE_EN[t]||t):t,av[t]||0])).map(([k,n,c])=>`<button data-ty="${esc(k)}" class="${cur===k?'on':''}">${esc(n)}<small>${c} available</small></button>`).join('');menuAt(b)};
  // the budget: two sliders over the tower's own range of yearly rents
  const budMenu=b=>{const m=$('t3tm'),R=allU().filter(u=>st(u)!=='booked'&&u.r).map(u=>u.r),lo=Math.floor(Math.min(...R)/50000)*50000,hi=Math.ceil(Math.max(...R)/50000)*50000;
    m.dataset.k='budget';m.innerHTML=`<div class="bud"><b>Budget \u00b7 price</b><div class="bv" id="t3bv"></div><label>From<input type="range" id="t3b0" min="${lo}" max="${hi}" step="50000" value="${B0||lo}"></label><label>Up to<input type="range" id="t3b1" min="${lo}" max="${hi}" step="50000" value="${B1||hi}"></label><div class="bn" id="t3bn"></div><div class="bb"><button data-b="clear">Any budget</button><button data-b="ok" class="on">Done</button></div></div>`;
    const x0=$('t3b0'),x1=$('t3b1'),up=e=>{let x=+x0.value,y=+x1.value;if(x>y){if(e&&e.target===x0)y=x;else x=y;x0.value=x;x1.value=y}B0=x<=lo?0:x;B1=y>=hi?0:y;$('t3bv').textContent=(B0?kR(B0):'Any')+' \u2013 '+(B1?kR(B1):'Any');$('t3bn').textContent=allU().filter(u=>st(u)==='available'&&(TF==='all'||u.t===TF)&&(VF==='all'||u.v===VF)&&(!B1||u.r<=B1)&&(!B0||u.r>=B0)).length+' available homes fit';if(e){HEAT=null;BEST=null;tfSync();paint()}};x0.oninput=x1.oninput=up;up();menuAt(b)};
  $('t3tm').onclick=e=>{e.stopPropagation();const d=e.target.closest('[data-b]');if(d){if(d.dataset.b==='clear'){B0=B1=0;HEAT=null;BEST=null;tfSync();paint()}$('t3tm').hidden=true;return}
    const b=e.target.closest('[data-ty]');if(!b)return;if($('t3tm').dataset.k==='view')VF=b.dataset.ty;else TF=b.dataset.ty;HEAT=null;BEST=null;$('t3tm').hidden=true;tfSync();unReal();paint();if($('t3i').classList.contains('bst')){$('t3i').classList.remove('bst');$('t3i').hidden=true}};
  ['pointerdown','wheel'].forEach(k=>$('t3tm').addEventListener(k,e=>e.stopPropagation()));
  box.addEventListener('pointerdown',e=>{if(!$('t3tm').hidden&&!e.target.closest('#t3tm,#t3ty,#t3vw,#t3bg'))$('t3tm').hidden=true},true);
  // ---- the best three homes for a client: among the free homes that fit the filters, the higher in the tower and the lower the rent per sq ft the better ----
  const uPos=u=>{const m=meshes.find(q=>q.userData.u===u);return m?new THREE.Box3().setFromObject(m).getCenter(new THREE.Vector3()):null};
  const goUnit=u=>{const c=uPos(u);if(!c)return;const d=u.fx?new THREE.Vector3(u.fx[2],0,u.fx[3]):new THREE.Vector3(1,0,0);flyTo(c.clone().addScaledVector(d,95).add(new THREE.Vector3(0,42,0)),c,1300)};
  const uRow=u=>`<b>${esc(u.u.replace(/^SG-/,''))}</b>${esc(TYPE_EN[u.t]||u.t)} \u00b7 floor ${u.f} \u00b7 ${fmt(u.s)} sq ft${u.v?'<br>'+esc(u.v):''}<br><em>AED ${fmt(u.r)}</em> \u00b7 AED ${fmt(Math.round(u.r/u.s))} per sq ft`;
  function best3(){if(HCF)hcOff();const P=allU().filter(u=>st(u)==='available'&&u.r&&u.s&&(TF==='all'||u.t===TF)&&(VF==='all'||u.v===VF)&&(!B1||u.r<=B1)&&(!B0||u.r>=B0)),el=$('t3i');el.classList.remove('hcc','cmpc');el.classList.add('twc','bst');CMP=null;selTower(-1);if(dline){sc.remove(dline);dline=null}
    if(!P.length){BEST=null;el.innerHTML='<b>Best 3 for this client</b>No free home fits these filters. Widen the budget, or choose another type or view.';el.hidden=false;tfSync();paint();return}
    const F=P.map(u=>u.f),f0=Math.min(...F),f1=Math.max(...F),V=P.map(u=>u.r/u.s),v0=Math.min(...V),v1=Math.max(...V),scr=u=>.5*(f1>f0?(u.f-f0)/(f1-f0):1)+.5*(v1>v0?1-(u.r/u.s-v0)/(v1-v0):1),S=P.slice().sort((p,q)=>scr(q)-scr(p)),out=[];
    for(const u of S){if(out.length>=3)break;if(!out.some(o=>o.f===u.f||(o.t===u.t&&o.v===u.v&&Math.abs(o.f-u.f)<3)))out.push(u)}for(const u of S){if(out.length>=3)break;if(!out.includes(u))out.push(u)}
    BEST=out;HEAT=null;unReal();tfSync();paint();const fl=[TF!=='all'?(TYPE_EN[TF]||TF):'',VF!=='all'?VF:'',B0||B1?(B0?kR(B0):'any')+' \u2013 '+(B1?kR(B1):'any'):''].filter(Boolean).join(' \u00b7 ');
    el.innerHTML=`<b>Best 3 for this client</b><span class="twb">${esc(fl||'Any type, any view, any budget')}</span>`+out.map(u=>`<div class="hcg b3">${uRow(u)}<br><a data-b3="go:${esc(u.u)}">Show on the tower</a> \u00b7 <a data-b3="vw:${esc(u.u)}">View from it</a> \u00b7 <a data-b3="op:${esc(u.u)}">Details</a></div>`).join('')+`<div class="tws">Chosen from ${P.length} free home${P.length>1?'s':''} that fit: the higher in the tower and the lower the rent per sq ft, the better; no two on the same floor.</div><button class="hcx" data-b3="x">Clear</button>`;el.hidden=false;
    ctl.autoRotate=false;flyTo(new THREE.Vector3(-420,330,760),new THREE.Vector3(0,190,0),1300)}
  function bestOff(quiet){const el=$('t3i'),was=BEST||el.classList.contains('bst');BEST=null;if(el.classList.contains('bst')){el.classList.remove('bst');if(!quiet)el.hidden=true}if(was){tfSync();paint()}}
  // ---- two homes side by side ----
  function cmpCard(){const el=$('t3i'),C=CMP||[];el.classList.remove('hcc','bst');el.classList.add('twc','cmpc');
    if(C.length<2){el.innerHTML='<b>Compare two homes</b>'+(C.length?'<div class="hcg b3">'+uRow(C[0])+'</div><div class="tws">Now tap a second home on the tower.</div>':'Tap one home on the tower, then another.')+'<br><button class="hcx" data-b3="cx">Stop comparing</button>';el.hidden=false;return}
    const [p,q]=C,row=(l,x,y,w)=>`<tr><th>${l}</th><td class="${w<0?'w':''}">${x}</td><td class="${w>0?'w':''}">${y}</td></tr>`,pp=p.r/p.s,pq=q.r/q.s,W=(x,y)=>x===y?0:x>y?-1:1;
    el.innerHTML='<b>Compare two homes</b><table class="cmp">'+row('',esc(p.u.replace(/^SG-/,'')),esc(q.u.replace(/^SG-/,'')),0)+row('Type',esc(TYPE_EN[p.t]||p.t),esc(TYPE_EN[q.t]||q.t),0)+row('Floor',p.f,q.f,W(p.f,q.f))+row('Size',fmt(p.s)+' sq ft',fmt(q.s)+' sq ft',W(p.s,q.s))+row('Rent a year','AED '+fmt(p.r),'AED '+fmt(q.r),-W(p.r,q.r))+row('Per sq ft','AED '+Math.round(pp),'AED '+Math.round(pq),-W(Math.round(pp),Math.round(pq)))+row('View',esc(p.v||''),esc(q.v||''),0)+row('Status',esc(STN(p)),esc(STN(q)),0)+`<tr><th></th><td><a data-b3="vw:${esc(p.u)}">View from it</a></td><td><a data-b3="vw:${esc(q.u)}">View from it</a></td></tr></table><div class="tws">The shaded figure is the better one: higher floor, larger home, lower rent. Tap another home to replace the first.</div><button class="hcx" data-b3="cx">Stop comparing</button>`;el.hidden=false}
  function cmpOff(){const el=$('t3i'),was=CMP;CMP=null;if(el.classList.contains('cmpc')){el.classList.remove('cmpc');el.hidden=true}if(was){tfSync();paint()}}
  $('t3i').addEventListener('click',e=>{const a=e.target.closest('[data-b3]');if(!a)return;e.stopPropagation();const i=a.dataset.b3.indexOf(':'),k=i<0?a.dataset.b3:a.dataset.b3.slice(0,i),id=i<0?'':a.dataset.b3.slice(i+1);if(k==='x'){bestOff();return}if(k==='cx'){cmpOff();return}const u=allU().find(q=>String(q.u)===id);if(!u)return;if(k==='go')goUnit(u);else if(k==='vw')viewFrom(u);else if(k==='op')openU(u.u)});
  $('t3f').onclick=async e=>{const b=e.target.closest('[data-t]');if(!b)return;const k=b.dataset.t,m=$('t3tm');if(k==='ctx'){const v=!CTX.visible;CTX.visible=v;SATG.visible=v&&SAT;MAPG.visible=v&&!SAT&&mapOK;b.classList.toggle('on',v);return}
    if(k==='type'||k==='view'||k==='budget'){if(!m.hidden&&m.dataset.k===k){m.hidden=true;return}if(k==='budget')budMenu(b);else listMenu(k,b);return}
    if(k==='hp'||k==='hd'){HEAT=HEAT===k?null:k;if(HEAT==='hd'&&!DEM){try{DEM=await call('unitDemand',TOKEN)}catch(x){DEM={}}}tfSync();paint();return}
    if(k==='avail'){AV=!AV;HEAT=null;BEST=null;tfSync();unReal();paint();return}
    if(k==='best'){if(BEST)bestOff();else best3();return}
    if(k==='cmp'){if(CMP)cmpOff();else{if(HCF)hcOff();bestOff(true);CMP=[];HEAT=null;unReal();tfSync();paint();cmpCard()}}};
  // ---- distances ----
  const DRIVE={'Sakura Gardens lagoon':'right behind the homes of Bina and Aya','Falcon City of Wonders':'the villa community across the lagoon','Sheikh Mohammed Bin Zayed Road (E311)':'the motorway to Sharjah, Downtown and Abu Dhabi, beside the project'};
  SITE.places.forEach(p=>{DRIVE[p[0]]=(p[3]/1000).toFixed(1)+' km by road, about '+Math.round(p[4]/60)+' min by car without traffic'});DRIVE['Downtown Dubai \u00b7 Burj Khalifa']=DRIVE['Burj Khalifa'];
  // ---- Drive times: all the places, nearest first, in groups; the one tapped is drawn on the map along its real road ----
  const DRX={};let DRL=null,DRG='fun',DRS=null,DRO=false;const DRC={fun:0xff7a45,shop:0x2196f3,learn:0x2fae74,care:0xe0435c,city:0x8e5cf7},DRN={fun:'Fun',shop:'Shopping',learn:'Schools',care:'Hospitals',city:'City'};
  const drvShow=n=>{Object.values(DRX).forEach(r=>r.set(0));ROUTES.forEach(r=>r.set(0));DRS=n;let L=ROUTES;if(n){const q=DRL.find(r=>r.n===n);if(!DRX[n])DRX[n]=MKR({n:q.n,look:[0,0,0],T:5,d:q.d,t:q.t,c:DRC[q.g],p:q.p,far:1});L=[DRX[n]]}
    const pt=L.flatMap(r=>r.P.map(p=>[p.x,p.z]));let dx=0,dz=-1;if(n){const e=pt[pt.length-1],l=Math.hypot(e[0],e[1])||1;dx=e[0]/l;dz=e[1]/l}const o=overPose(pt.concat([[0,0]]),dx,dz,600,n?1.7:1.55);
    cam.far=Math.max(40000,o.H*5.2);cam.updateProjectionMatrix();sc.fog.near=Math.max(12000,o.H*2.4);sc.fog.far=Math.max(40000,o.H*6.5);L.forEach(r=>{r.widen(o.H*.0045);r.set(1,'over',1,Math.max(.8,o.H/1000))});flyTo(o.pos,o.tgt,1500);drvCard()};
  function drvCard(){const el=$('t3i');el.classList.remove('twc','hcc','bst','cmpc');el.classList.add('drv');el.hidden=false;const km=d=>(d/1000).toFixed(1)+' km';
    const q=DRS&&DRL&&DRL.find(r=>r.n===DRS);if(q&&box.clientWidth<760&&!DRO)el.innerHTML=`<b>${esc(q.n)}</b><small>${km(q.d)} \u00b7 ${Math.ceil(q.t/60)} min by car, without traffic</small><button class="hcx" data-open="1">All places</button>`;else el.innerHTML='<b>By car from Sakura Gardens</b><small>Real roads, without traffic. Tap a place to see its road.</small>'+(DRL?`<div class="drt">${Object.entries(DRN).map(([k,v])=>`<button data-g="${k}"${k===DRG?' class="on"':''}>${v}</button>`).join('')}</div><div class="drl">${DRL.filter(r=>r.g===DRG).map(r=>`<button data-n="${esc(r.n)}"${r.n===DRS?' class="on"':''}><span>${esc(r.n)}</span><em>${km(r.d)}</em><i>${Math.ceil(r.t/60)} min</i></button>`).join('')}</div>${DRS?'<button class="hcx" data-all="1">Show the five main routes</button>':''}`:'<p>Loading\u2026</p>');
    el.onclick=e=>{const b=e.target.closest('button');if(!b||!el.classList.contains('drv'))return;e.stopPropagation();if(b.dataset.open){DRO=true;drvCard()}else if(b.dataset.g){DRG=b.dataset.g;drvCard()}else if(b.dataset.n){DRO=false;drvShow(b.dataset.n)}else if(b.dataset.all)drvShow(null)};
    if(!DRL)fetch('area/sk/routes.json?v=97').then(r=>r.json()).then(j=>{DRL=j;if(REACHG.visible)drvCard()}).catch(()=>{const p=el.querySelector('p');if(p)p.textContent='The list could not be loaded.'})}
  let dline=null;
  // ---- a tower in Business Bay or Downtown, picked on the map: its name, height, floors and status for everyone; sale and rent levels for the signed-in team only ----
  const selTower=i=>{if(SELG){CTX.remove(SELG);SELG.traverse(o=>{if(o.geometry)o.geometry.dispose()});SELG=null}const was=SELT;SELT=i;if(was>=0&&was!==i){const q=LBL.find(s=>s.userData.tw===was);if(q)q.userData.pri=q.userData.p0}if(i<0)return;const t=TWR[i],sp=LBL.find(s=>s.userData.tw===i);if(sp)sp.userData.pri=12.5;if(!t.V.length)return;
    const g={pos:[],idx:[],base:0},E=[];t.V.forEach(([pts,y0,y1])=>{const n=pts.length,st=n>14?Math.ceil(n/10):1;for(let k=0;k<n;k++){const a=pts[k],q=pts[(k+1)%n];g.pos.push(a[0],y0,a[1],q[0],y0,q[1],a[0],y1,a[1],q[0],y1,q[1]);g.idx.push(g.base,g.base+1,g.base+2,g.base+1,g.base+3,g.base+2);g.base+=4;E.push(a[0],y1,a[1],q[0],y1,q[1],a[0],y0,a[1],q[0],y0,q[1]);if(k%st===0)E.push(a[0],y0,a[1],a[0],y1,a[1])}});
    SELG=new THREE.Group();const bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.Float32BufferAttribute(g.pos,3));bg.setIndex(g.idx);
    const m1=new THREE.Mesh(bg,new THREE.MeshBasicMaterial({color:0xffc04a,transparent:true,opacity:.5,side:THREE.DoubleSide,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),m2=new THREE.Mesh(bg,new THREE.MeshBasicMaterial({color:0xffc861,transparent:true,opacity:.09,side:THREE.DoubleSide,depthWrite:false,depthTest:false}));m1.renderOrder=6;m2.renderOrder=6;
    const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(E,3));const ln=new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:0xffe2a8,transparent:true,opacity:.95,depthTest:false}));ln.renderOrder=7;SELG.add(m1,m2,ln);CTX.add(SELG)};
  // the tower under the pointer: the ray against each tower's own box (its footprint turned to its street grid, as tall as it stands)
  const pickTower=()=>{const o=rc.ray.origin,d=rc.ray.direction;let best=-1,bt=1e9;for(const t of TWR){const b=t.ob;if(!b)continue;const hh=Math.max(t.hr,8),a=b[4]*Math.PI/180,ca=Math.cos(a),sa=Math.sin(a),ox=o.x-b[0],oz=o.z-b[1],lx=ox*ca+oz*sa,lz=-ox*sa+oz*ca,dx=d.x*ca+d.z*sa,dz=-d.x*sa+d.z*ca;
      let t0=0,t1=1e9;const sl=(p,v,lo,hi)=>{if(Math.abs(v)<1e-9){if(p<lo||p>hi)t1=-1;return}let q=(lo-p)/v,r=(hi-p)/v;if(q>r){const s=q;q=r;r=s}if(q>t0)t0=q;if(r<t1)t1=r};
      sl(lx,dx,-b[2],b[2]);sl(o.y,d.y,0,hh);sl(lz,dz,-b[3],b[3]);if(t1>=t0&&t0<bt){bt=t0;best=t.i}}return best};
  const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],kAED=n=>n>=1e6?(n/1e6).toFixed(n>=1e7?0:1).replace(/\.0$/,'')+'M':Math.round(n/1e3)+'K';
  function twCard(t){const d=Math.hypot(t.x,t.z),H=t.h?(t.hs==='e'?'≈ ':'')+(Math.round(t.h*10)/10)+' m':'—',mo=/^(\d{4})-(\d\d)/.exec(t.dn||''),yr=(t.dn||'').slice(0,4);
    const st=t.st?(t.pg>=0&&t.pg<1?'Launched · not built yet':'Under construction'+(t.pg>=1?' · '+Math.round(t.pg)+'% built':''))+(mo&&t.dn>'2026-12'?' · handover '+MON[+mo[2]-1]+' '+mo[1]:!mo&&yr>'2026'?' · due '+yr:''):'Completed'+(yr?' '+yr:'');
    const m=Array.isArray(MKT)&&t.mk>=0&&MKT[t.mk],KD={h:'Hotel',o:'Offices',m:'Mall'}[t.kd]||'',reg=m&&nrm(m[0])!==nrm(t.n)?'In the DLD register: '+esc(m[0])+'<br>':'';
    let h=(t.im?`<img class="twi" alt="" loading="lazy" src="https://cloud.famproperties.com/project/large/${encodeURI(t.im)}" onerror="this.remove()">`:'')+`<b>${esc(t.n)}</b><span class="twb${t.st?' uc':''}">${st}</span>${KD&&t.mk<0?`<span class="twb kd">${KD}${t.op?' · '+esc(t.op):''}</span>`:''}<div class="twk"><span><i>Height</i>${H}</span><span><i>Floors</i>${t.f||'—'}</span>${t.un?`<span><i>Units</i>${t.un.toLocaleString('en-US')}</span>`:''}${t.dv?`<span><i>Developer</i>${esc(t.dv)}</span>`:''}</div>`;
    if(m){const L=[],ok=m[1]&&m[8]>=3;let pv=0;   // a sale level needs at least three sales in the last year; a rent that falls as the home gets bigger is a thin sample and is left out
      const R=[['Studio',m[3]],['1 BR',m[4]],['2 BR',m[5]],['3 BR',m[6]]].filter(x=>{if(!x[1]||x[1]<pv*.95)return false;pv=x[1];return true}).map(x=>`${x[0]} <em>${kAED(x[1])}</em>`);
      if(ok)L.push(`Sale · about <em>AED ${Math.round(m[1]).toLocaleString()}</em> per sq ft`);if(R.length)L.push('Rent per year · '+R.join(' · '));if(ok&&R.length&&m[7])L.push(`Gross yield · about <em>${m[7]}%</em>`);
      h+=L.length?`<div class="twp">${L.join('<br>')}<div class="tws">${reg}Medians of registered sales and leases (DLD, via DXBInteract) · team only</div></div>`:`<div class="twp"><div class="tws">${reg}Too few registered sales or leases to quote a level</div></div>`}
    else if(TOKEN&&t.mk>=0&&MKT===0)h+='<div class="twp"><div class="tws">Loading sale and rent levels…</div></div>';
    const src=[t.fl&2?'Final height not published yet'+(t.hr>8?' · what stands today is shown in bare concrete':''):t.hs==='e'?'Height estimated from the floor count':!t.h?'Height not published':t.fl&1?(t.bu?(t.bu[1]<6?'Hardly above the ground yet, going by its official completion figure: shown in gold as planned':'Shown as it stands, worked out from its official completion figure (an estimate): '+(t.bu[0]>=6?'glass to about '+Math.round(t.bu[0])+' m, ':'')+(t.bu[1]>=t.h-1?'frame topped out':'frame to about '+Math.round(t.bu[1])+' m; the rest, in gold, is still to be built')):'Shown as planned, at its announced height'):'',t.src===1?'Name as it stands on the map (OpenStreetMap)':''].filter(Boolean).join('<br>');
    return h+`<div class="tws">${d<1000?Math.round(d/10)*10+' m':(d/1000).toFixed(1)+' km'} from Sakura Gardens in a straight line${DRIVE[t.lb]?'<br>'+esc(DRIVE[t.lb]):''}${src?'<br>'+src:''}</div>`}
  function showTower(i){const t=TWR[i];if(AREA&&t.ar!==AREA)setArea(0);selTower(i);if(dline)sc.remove(dline);const g=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0,6,0),new THREE.Vector3(t.x,6,t.z)]);dline=new THREE.Line(g,new THREE.LineDashedMaterial({color:0xffc861,dashSize:30,gapSize:18,depthTest:false}));dline.computeLineDistances();dline.renderOrder=8;sc.add(dline);
    const el=$('t3i');el.classList.remove('hcc','bst','cmpc');el.classList.add('twc');el.innerHTML=twCard(t);el.hidden=false;
    if(TOKEN&&!GUEST&&MKT===null&&t.mk>=0){MKT=0;el.innerHTML=twCard(t);call('market',TOKEN).then(r=>{MKT=Array.isArray(r)?r:[];if(BBMH&&MKT.length){let hh=5381;for(const q of MKT){const n=String(q[0]);for(let i=0;i<n.length;i++)hh=((hh*33)^n.charCodeAt(i))>>>0}if(hh!==BBMH)MKT=[]}if(SELT>=0&&!$('t3i').hidden)$('t3i').innerHTML=twCard(TWR[SELT])}).catch(()=>{MKT=-1;if(SELT>=0&&!$('t3i').hidden)$('t3i').innerHTML=twCard(TWR[SELT])})}}
  // ---- search: type a tower's name, press Enter, and the camera goes straight to it and opens its card ----
  const nrm=q=>String(q).toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  function findTower(q0){const q=nrm(q0);if(!q)return -1;const qt=q.split(' '),sc=n0=>{const n=nrm(n0);if(n===q)return 100;if(n.startsWith(q))return 80;const w=n.split(' ');if(qt.every(a=>w.some(b=>b.startsWith(a))))return 60;return qt.every(a=>n.includes(a))?40:0};
    if(sc('Sakura Gardens')>=60)return -2;let best=-1,bs=0;TWR.forEach(t=>{const v=sc(t.n);if(!v)return;const k=v+Math.min(9,t.hr/60)-(t.fl&2?3:0);if(k>bs){bs=k;best=t.i}});return best}
  function goTower(i){if(TOUR)stopTour();if(HCF)hcOff();if(AREA&&i>=0&&TWR[i].ar!==AREA)setArea(0);if(i===-2){selTower(-1);flyTo(HPOS(),HTGT(),1400);const sp=LBL.find(q=>q.userData.name==='Sakura Gardens');if(sp)showPlace(sp);return}
    const t=TWR[i],h=Math.max(t.hr,50);showTower(i);
    const W=box.clientWidth,H=box.clientHeight,br=box.getBoundingClientRect(),cr=$('t3i').getBoundingClientRect(),tr=$('t3x').getBoundingClientRect();
    let x0=8,x1=W-8,y0=56,y1=H-16;if(tr.width>W*.6)y1=tr.top-br.top-8;else if(tr.width)x1=tr.left-br.left-8;
    if(cr.width>W*.55)y0=Math.min(H*.62,cr.bottom-br.top+10);else if(cr.width)x0=Math.min(W*.6,cr.right-br.left+10);
    const fw=Math.max(80,x1-x0),fh=Math.max(80,y1-y0),tv=Math.tan(cam.fov*Math.PI/360),th=tv*W/H,wd=t.ob?2*Math.hypot(t.ob[2],t.ob[3]):50;
    const D=Math.min(2600,Math.max(170,h*1.16/(2*tv*fh/H),wd*1.25/(2*th*fw/W)));
    // other towers that would stand between the camera and this one, for a camera on bearing a
    const b0=Math.atan2(cam.position.x-ctl.target.x,cam.position.z-ctl.target.z),hid=a=>{const cx=t.x+Math.sin(a)*D,cz=t.z+Math.cos(a)*D,cy=h*.5+D*.2;let n=0;
      const hit=(ox,oz,r,oh)=>{const ex=t.x-cx,ez=t.z-cz,l2=ex*ex+ez*ez,u=Math.max(0,Math.min(1,((ox-cx)*ex+(oz-cz)*ez)/l2));if(u>.97)return;if(Math.hypot(ox-cx-ex*u,oz-cz-ez*u)<r&&cy+(h*.55-cy)*u<oh)n++};
      TWR.forEach(o=>{if(o.i!==i&&o.ob&&o.hr>20)hit(o.ob[0],o.ob[1],Math.max(o.ob[2],o.ob[3])+8,o.hr)});hit(0,0,62,345);return n};
    let ba=b0,bn=1e9;for(const da of [0,.5,-.5,1,-1,1.6,-1.6,2.2,-2.2,3.14]){const n=hid(b0+da);if(n<bn){bn=n;ba=b0+da;if(!n)break}}
    const C=new THREE.Vector3(t.x+Math.sin(ba)*D,h*.5+D*.2,t.z+Math.cos(ba)*D),T=new THREE.Vector3(t.x,h*.5,t.z),f=T.clone().sub(C),d=f.length();f.normalize();
    const r=new THREE.Vector3(-f.z,0,f.x).normalize(),up=new THREE.Vector3().crossVectors(r,f),sh=r.multiplyScalar(-((x0+x1)/W-1)*d*th).add(up.multiplyScalar(((y0+y1)/H-1)*d*tv));
    flyTo(C.add(sh),T.add(sh),1500)}
  const skHome=v=>{const m=String(v).toUpperCase().replace(/^\s*SG[\s-]*/,'').match(/^\s*([ABD])[\s-]*(\d{1,3})\s*$/);if(!m)return null;const c='SG-'+m[1]+'-'+m[2].padStart(3,'0');return meshes.find(x=>x.userData.u.u===c)||null},
    skGoHome=m=>{const u=m.userData.u,F=u.fx;if(TOUR)stopTour();if(VIEWU)$('t3vb').onclick();if(!fit(u)||BEST||HEAT){TF='all';VF='all';B0=B1=0;BEST=null;HEAT=null;AV=false;tfSync()}sel=m;paint();selTower(-1);if(dline){sc.remove(dline);dline=null}
      if(F){const y=u.f*FH+FH*.5;flyTo(new THREE.Vector3(F[0]+F[2]*78,y+30,F[1]+F[3]*78),new THREE.Vector3(F[0],y,F[1]),1500)}
      const el=$('t3i');el.classList.remove('twc','hcc','bst','cmpc');el.innerHTML=`<b>${esc(u.u.replace(/^SG-/,''))} · ${esc(u.t)}</b>${esc(u.bn||'')} · ${u.f?'floor '+u.f:'ground floor'} · ${fmt(u.s)} sq ft<br>${esc(u.v||'')}<br><button class="hcx" id="skho">Open this home</button> <button class="hcx" id="skhv" style="background:#c29a5b;color:#10192b">View from it</button>`;el.hidden=false;
      $('skho').onclick=e=>{e.stopPropagation();openU(u.u)};$('skhv').onclick=e=>{e.stopPropagation();el.hidden=true;viewFrom(u)}};
  {const q=$('t3q'),go=()=>{const hm=skHome(q.value);if(hm){q.blur();skGoHome(hm);return}if(/^(al )?habtoor city$/.test(nrm(q.value))){q.blur();hcOn();return}const i=findTower(q.value);if(i===-1){q.classList.add('no');setTimeout(()=>q.classList.remove('no'),900);return}q.blur();goTower(i)};
    if(q){q.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'){e.preventDefault();go()}});q.addEventListener('keyup',e=>e.stopPropagation());
      q.addEventListener('input',()=>{const v=nrm(q.value);if(v&&(v===nrm('Sakura Gardens')||v==='al habtoor city'||TWR.some(t=>nrm(t.n)===v)))go()});['pointerdown','click','wheel'].forEach(k=>q.addEventListener(k,e=>e.stopPropagation()))}}

  // ---- the ground: every street painted from the map's own road data (lanes, kerbs, pavements, crossings, parks, plots), kept as tiles on a fixed grid in a few levels -
  //      wide ones for the whole view, finer ones round the place the camera looks at, the finest right under a close camera. When the view moves on, only the tiles newly in reach
  //      are painted, one at a time and a little each frame, while the others stay as they are: the picture never halts. Within 370 m of the tower the hand-built streets stay. ----
  const GDW=[],GDL=[],GDG=new THREE.Group();let GD=null,GDR=null;CTX.add(GDG);
  const GDLAMP=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,222,170,.62)');q.addColorStop(.32,'rgba(255,206,146,.3)');q.addColorStop(.68,'rgba(255,196,130,.09)');q.addColorStop(1,'rgba(255,196,130,0)');g.fillStyle=q;g.fillRect(0,0,64,64);return c})();   // the light one street lamp throws on the ground
  const gdInit=(d,WAT,REG)=>{GDR=REG;const dec=(a,i0)=>{const p=[];let x=0,z=0;for(let i=i0;i<a.length-1;i+=2){x=i===i0?a[i]:x+a[i];z=i===i0?a[i+1]:z+a[i+1];p.push(x/10,z/10)}return p},bb=p=>{let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let i=0;i<p.length;i+=2){if(p[i]<x0)x0=p[i];if(p[i]>x1)x1=p[i];if(p[i+1]<z0)z0=p[i+1];if(p[i+1]>z1)z1=p[i+1]}return[x0,z0,x1,z1]};
    const DEFL={m:4,t:3,p:3,s:2,e:2,r:2,u:2,M:1,T:1,P:1,S:1,E:1,v:1,k:2},RANK={f:0,a:0,c:0,d:0,v:1,r:2,u:2,k:2,e:3,E:3,s:4,S:4,p:5,P:5,t:6,T:6,m:7,M:7};
    const mkR=a=>{const c=a[0],f=a[4]||'',p=dec(a,5),n=a[1]||DEFL[c]||1,w=c==='v'?(f.includes('a')?5.6:f.includes('d')?3.2:4.6):c==='f'||c==='a'?2.2:c==='c'?2.6:c==='d'?6:n*3.5+(c==='m'||c==='t'?2.4:1);return{c,n,o:a[2],y:a[3],f,p,w,k:RANK[c]||0,b:bb(p)}},mkL=a=>{const p=dec(a,1);return{k:a[0],p,b:bb(p)}},mkW=(w,k)=>{const rs=w.map(r=>dec(r,0));return{k:k||'w',p:rs[0],rs,b:bb([].concat(...rs))}};
    const R=d.R.map(mkR);
    const L=d.L.map(mkL).concat((d.W||[]).map(w=>mkW(w)));
    const G={},put=(o,i,t)=>{for(let gx=Math.floor(o.b[0]/250);gx<=Math.floor(o.b[2]/250);gx++)for(let gz=Math.floor(o.b[1]/250);gz<=Math.floor(o.b[3]/250);gz++){const k=gx+','+gz;(G[k]=G[k]||[[],[],[]])[t].push(i)}};
    R.forEach((o,i)=>put(o,i,0));L.forEach((o,i)=>put(o,i,1));d.X.forEach((x,i)=>put({b:[x[0],x[1],x[0],x[1]]},i,2));
    // the district itself: south-east of Sheikh Zayed Road, between its two ends
    const cl=PLOT;
    GD={R,L,X:d.X,G,cl,ver:0,ext:[GDR.x0-900,GDR.z0-900,GDR.x1+900,GDR.z1+900]};const an=ren.capabilities.getMaxAnisotropy();
    // the horse-training track beside the tower (on the map: a sand track for horse racing, 'Godolphin') and the lakes inside it
    GD.GT=L.find(o=>o.k==='s'&&!o.rs&&Math.abs(o.b[0]-119)<5&&Math.abs(o.b[1]-20)<5&&Math.abs(o.b[2]-684)<5&&Math.abs(o.b[3]-519)<5)||null;GD.GW=GD.GT?L.filter(o=>o.k==='w'&&o.rs&&o.b[0]>=GD.GT.b[0]-5&&o.b[1]>=GD.GT.b[1]-5&&o.b[2]<=GD.GT.b[2]+5&&o.b[3]<=GD.GT.b[3]+5):[];
    // the rest of the map, out to six kilometres: its streets, greens, sands, waters, the land and the sea themselves, from a second file
    GD.add=d2=>{const r0=GD.R.length,l0=GD.L.length,x0=GD.X.length;(d2.R||[]).forEach(a=>GD.R.push(mkR(a)));(d2.L||[]).forEach(a=>GD.L.push(mkL(a)));(d2.W||[]).forEach(w=>GD.L.push(mkW(w)));(d2.Y||[]).forEach(w=>GD.L.push(mkW(w,'y')));(d2.E||[]).forEach(w=>GD.L.push(mkW(w,'e')));(d2.X||[]).forEach(x=>GD.X.push(x));
      for(let i=r0;i<GD.R.length;i++)put(GD.R[i],i,0);for(let i=l0;i<GD.L.length;i++)put(GD.L[i],i,1);for(let i=x0;i<GD.X.length;i++){const x=GD.X[i];put({b:[x[0],x[1],x[0],x[1]]},i,2)}
      if(d2.B)GD.ext=[Math.min(GD.ext[0],d2.B[0]),Math.min(GD.ext[1],d2.B[1]),Math.max(GD.ext[2],d2.B[2]),Math.max(GD.ext[3],d2.B[3])];GD.full=1;GD.ver++};
    try{const wm=(FLAT.water||[])[0];if(wm&&d.W&&d.W.length){const pos=[],idx=[];let base=0;// a water mapped as several separate pieces (two lakes as one), each with its own islands: a ring that lies inside no other is a piece, the rings inside it are its islands
      const inR=(r,p)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[i],b=r[j];if((a.y>p.y)!==(b.y>p.y)&&p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x)c=!c}return c};
      d.W.forEach(w=>{const rs=w.map(r=>{const p=dec(r,0),v=[];for(let i=0;i<p.length;i+=2)v.push(new THREE.Vector2(p[i],p[i+1]));if(v.length>1&&v[0].equals(v[v.length-1]))v.pop();return v}).filter(v=>v.length>2);if(!rs.length)return;
        const dep=rs.map((r,i)=>rs.reduce((n,q,j)=>n+(j!==i&&inR(q,r[0])?1:0),0));
        rs.forEach((r,i)=>{if(dep[i]&1)return;const hs=rs.filter((q,j)=>dep[j]===dep[i]+1&&inR(r,q[0])),all=[r].concat(hs);let tri;try{tri=THREE.ShapeUtils.triangulateShape(r,hs)}catch(e){return}
          all.forEach(q=>q.forEach(v=>pos.push(v.x,.55,v.y)));tri.forEach(t=>idx.push(base+t[0],base+t[1],base+t[2]));base+=all.reduce((n,q)=>n+q.length,0)})});
      if(idx.length){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();wm.geometry.dispose();wm.geometry=g}}}catch(e){console.warn('water banks:',e&&e.message)}
    // the levels: [a tile's side in metres, its picture's side in pixels, tiles a side, height, the camera distance up to which the level shows, drawing order, lane lines or not].
    // One drawing surface for each picture size is shared by all the tiles of that size: a tile's picture is painted on it and sent up to that tile's own texture at once.
    const CV={},mkC=(k,px)=>CV[k]||(CV[k]=(c=>{c.width=c.height=px;return{c,g:c.getContext('2d')}})(document.createElement('canvas')));
    (MOB?[[1000,512,3,.84,7000,-15,0],[240,512,3,.86,1500,-14,1]]:[[750,1024,4,.84,7000,-15,0],[180,512,4,.86,1500,-14,1],[50,512,4,.88,430,-13,1]]).forEach(([ts,px,N,y,far,ro,lanes])=>{
      const cv=mkC('d'+px,px),lv=mkC('n'+px,px>>1),size=ts*1.03,geo=new THREE.PlaneGeometry(size,size),L={ts,px,N,y,far,on:false,ci:1e9,cj:1e9,night:null,ver:-1,tiles:[]};GDL.push(L);
      for(let k=0;k<N*N;k++){const tx=new THREE.Texture(cv.c);tx.encoding=THREE.sRGBEncoding;tx.anisotropy=an;const ltx=new THREE.Texture(lv.c);ltx.encoding=THREE.sRGBEncoding;
        const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({map:tx,emissiveMap:ltx,emissive:0xffffff,emissiveIntensity:0,transparent:false,blending:THREE.CustomBlending,blendSrc:THREE.SrcAlphaFactor,blendDst:THREE.OneMinusSrcAlphaFactor,depthTest:false,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=y;m.receiveShadow=true;m.renderOrder=ro;m.visible=false;GDG.add(m);
        const W={L,g:cv.g,lg:lv.g,tx,ltx,m,size,px,y,lanes,key:null,want:null,stale:false,lok:false,job:null,cx:0,cz:0};L.tiles.push(W);GDW.push(W)}})};
  // the painting of one tile, as a job that can stop between its strokes: the frame loop gives it a little time each frame, so the picture never halts.
  // The day picture always; the picture of the lit streets only after dark.
  function* gdJob(W,cx,cz,night){const g=W.g,px=W.px,s=px/W.size,x0=cx-W.size/2,z0=cz-W.size/2,x1=x0+W.size,z1=z0+W.size,fine=!!W.lanes,ids=[new Set(),new Set(),new Set()];let n=0;
    // a long outline (the land, the sea, the canal) is cut to the tile, a little beyond its edge, before it is drawn: a small picture then costs a small drawing
    const KX0=x0-30,KX1=x1+30,KZ0=z0-30,KZ1=z1+30,clipP=p=>{let a=p;for(let e=0;e<4&&a.length>=6;e++){const o=[],m=a.length;for(let i=0;i<m;i+=2){const x=a[i],z=a[i+1],j=(i+2)%m,X=a[j],Z=a[j+1],
          ins=e===0?x>=KX0:e===1?x<=KX1:e===2?z>=KZ0:z<=KZ1,INS=e===0?X>=KX0:e===1?X<=KX1:e===2?Z>=KZ0:Z<=KZ1;if(ins)o.push(x,z);
          if(ins!==INS){if(e<2){const xe=e?KX1:KX0;o.push(xe,z+(Z-z)*(xe-x)/(X-x))}else{const ze=e===2?KZ0:KZ1;o.push(x+(X-x)*(ze-z)/(Z-z),ze)}}}a=o}return a.length>=6?a:null},cl=p=>p.length>160?clipP(p):p;
    for(let gx=Math.floor(x0/250);gx<=Math.floor(x1/250);gx++)for(let gz=Math.floor(z0/250);gz<=Math.floor(z1/250);gz++){const q=GD.G[gx+','+gz];if(q)q.forEach((a,t)=>a.forEach(i=>ids[t].add(i)))}
    const hit=b=>b[2]>=x0-20&&b[0]<=x1+20&&b[3]>=z0-20&&b[1]<=z1+20,path=p=>{g.beginPath();for(let i=0;i<p.length;i+=2)i?g.lineTo(p[i],p[i+1]):g.moveTo(p[i],p[i+1])};
    g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,px,px);g.setTransform(s,0,0,s,-x0*s,-z0*s);g.lineJoin='round';g.lineCap='round';g.setLineDash([]);g.globalCompositeOperation='source-over';
    // the land and the sea themselves (where the second file has them), the district's own paving over that, then plots, sites, greens, sands, courts, pools, squares, water
    const LC={y:'#d3cdc1',e:'#2c6f8e',h:'#e6dab8',b:'#d5cdb9',c:'#cfc4a8',g:'#8aa873',p:'#585c63',s:'#6f9f69',o:'#57b3d4',q:'#e4dfd3',w:'#2c6f8e',H:'#ecdcb6',K:'#e6bd6a',k:'#dc9aa0',r:'#c2685a'},LO={y:-3,e:-2,h:-1,b:0,c:1,q:2,H:2.4,g:3,K:3.2,k:3.4,r:3.6,p:4,s:5,o:6,w:7},LL=[...ids[1]].map(i=>GD.L[i]).filter(o=>hit(o.b)).sort((a,b)=>LO[a.k]-LO[b.k]);
    let paved=0;const pave=()=>{if(paved)return;paved=1;g.save();g.beginPath();g.rect(Math.max(x0,GDR.x0),Math.max(z0,GDR.z0),Math.min(x1,GDR.x1)-Math.max(x0,GDR.x0),Math.min(z1,GDR.z1)-Math.max(z0,GDR.z0));g.clip();path(GD.cl.flat());g.closePath();g.fillStyle='#d9d3c5';g.fill();g.restore()};
    for(const o of LL){if((++n&15)===0)yield;if(o===GD.GT||(GD.GW.length&&GD.GW.includes(o)))continue;if(LO[o.k]>=0)pave();if(o.rs){const RS=o.rs.map(cl).filter(Boolean);if(!RS.length)continue;g.beginPath();RS.forEach(p=>{for(let i=0;i<p.length;i+=2)i?g.lineTo(p[i],p[i+1]):g.moveTo(p[i],p[i+1]);g.closePath()});g.fillStyle=LC[o.k];g.fill('evenodd');if(o.k==='w'){g.lineWidth=Math.max(1.4/s,.8);g.strokeStyle='#9a968c';g.stroke()}else if(o.k==='e'){g.lineWidth=Math.max(1.1/s,.6);g.strokeStyle='#cdbf9c';g.stroke()}continue}
      {const P=cl(o.p);if(!P)continue;path(P)}g.closePath();g.fillStyle=LC[o.k];g.fill();if(o.k==='c'||o.k==='b'){g.lineWidth=Math.max(1.2/s,.5);g.strokeStyle=o.k==='c'?'#b0935a':'#b9b09a';g.stroke()}else if(o.k==='g'||o.k==='s'){g.lineWidth=Math.max(1/s,.4);g.strokeStyle='#789566';g.stroke()}}
    pave();const RR=[...ids[0]].map(i=>GD.R[i]).filter(o=>o.y>=0&&hit(o.b)).sort((a,b)=>a.y-b.y||a.k-b.k),st=(o,w,c)=>{path(o.p);g.lineWidth=w;g.strokeStyle=c;g.stroke()};yield;
    // paths and promenades
    for(const o of RR){if(o.k===0){st(o,o.w,o.c==='c'?'#7fa9a3':o.c==='d'?'#d9d4c8':'#dedacf');if((++n&63)===0)yield}}
    // offset a line sideways (for lane lines)
    const off=(p,d)=>{const q=[],n=p.length/2;for(let i=0;i<n;i++){const a=Math.max(0,i-1),b=Math.min(n-1,i+1);let dx=p[2*b]-p[2*a],dz=p[2*b+1]-p[2*a+1];const l=Math.hypot(dx,dz)||1;q.push(p[2*i]-dz/l*d,p[2*i+1]+dx/l*d)}return q};
    const AA=[0,1].map(lay=>RR.filter(o=>o.y===lay&&o.k>0));
    for(const lay of[0,1]){const A=AA[lay];if(!A.length)continue;
      if(lay)for(const o of A){g.save();g.translate(2.5,3.5);st(o,o.w+2,'rgba(20,24,32,.28)');g.restore();st(o,o.w+2.2,'#8d8a82');if((++n&31)===0)yield}          // a bridge: its shadow and its parapets
      else{for(const o of A){if(o.k>=2&&o.k<6){st(o,o.w+6.4,'#bfbbb1');if((++n&63)===0)yield}}for(const o of A){if(o.k>=2){st(o,o.w+.9,'#8f8b82');if((++n&63)===0)yield}}}                              // pavements both sides, then the kerb
      for(const o of A){st(o,o.w,o.k>=4?'#4b4f56':o.k>=2?'#53575e':'#5d6168');if((++n&63)===0)yield}
      if(fine){g.lineCap='butt';for(const o of A){if(o.k<2||o.f.includes('o'))continue;const nl=o.n,lw=(o.w-(o.k>=6?2.4:1))/nl,dash=[3,6];
          if(!o.o&&nl>=2){path(o.p);g.setLineDash([]);g.lineWidth=.22;g.strokeStyle='#e2bd45';g.stroke()}
          g.strokeStyle='rgba(255,255,255,.86)';g.lineWidth=.16;for(let i=1;i<nl;i++){const d=(i-nl/2)*lw;if(!o.o&&Math.abs(d)<.2)continue;path(off(o.p,d));g.setLineDash(dash);g.stroke()}
          if(o.k>=4){g.setLineDash([]);g.lineWidth=.18;for(const e of[-1,1]){path(off(o.p,e*(o.w/2-.45)));g.stroke()}}if((++n&15)===0){g.setLineDash([]);yield}}g.setLineDash([]);g.lineCap='round'}}
    // zebra crossings
    if(fine){g.fillStyle='rgba(255,255,255,.9)';[...ids[2]].forEach(i=>{const x=GD.X[i];if(x[0]<x0||x[0]>x1||x[1]<z0||x[1]>z1)return;g.save();g.translate(x[0],x[1]);g.rotate(x[2]*Math.PI/180);const w=x[3];for(let v=-w/2+.4;v<w/2-.3;v+=1.1)g.fillRect(-1.6,v,3.2,.55);g.restore()})}
    // the tower's own streets are built by hand: leave them clear
    if(!SAK&&x0<376&&x1>-376&&z0<376&&z1>-376){g.globalCompositeOperation='destination-out';const gr=g.createRadialGradient(0,0,338,0,0,372);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(0,0,374,0,7);g.fill();g.globalCompositeOperation='source-over'}
    // the horse-training track beside the tower: its oval of sand inside white rails, the grass within it and the two lakes. Drawn whole, after the clearing: none of the tower's own streets lies on it
    {const T=GD.GT;if(T&&hit(T.b)){path(T.p);g.closePath();g.fillStyle='#8fae78';g.fill();g.save();path(T.p);g.closePath();g.clip();path(T.p);g.closePath();g.lineWidth=50;g.strokeStyle='#f4f1e8';g.stroke();g.lineWidth=48.6;g.strokeStyle='#dcd2b4';g.stroke();g.restore();path(T.p);g.closePath();g.lineWidth=Math.max(.7,1.2/s);g.strokeStyle='#f4f1e8';g.stroke();
      for(const o of GD.GW){g.beginPath();o.rs.forEach(p=>{for(let i=0;i<p.length;i+=2)i?g.lineTo(p[i],p[i+1]):g.moveTo(p[i],p[i+1]);g.closePath()});g.fillStyle=LC.w;g.fill('evenodd');g.lineWidth=Math.max(1.4/s,.8);g.strokeStyle='#9a968c';g.stroke()}}}
    if(!night)return;yield;
    // after dark every street is lit the way streets are: the carriageway evenly lit to a warm grey, the pavements catching some of it, the markings clear, and lamp heads in tidy rows - facing each other across the wide roads, alternating on the narrow ones - each with its pool of light
    {const L=W.lg,h=px>>1,s2=s/2;L.setTransform(1,0,0,1,0,0);L.globalCompositeOperation='source-over';L.setLineDash([]);L.fillStyle='#030407';L.fillRect(0,0,h,h);L.setTransform(s2,0,0,s2,-x0*s2,-z0*s2);L.lineJoin='round';L.lineCap='round';
      const pL=p=>{L.beginPath();for(let i=0;i<p.length;i+=2)i?L.lineTo(p[i],p[i+1]):L.moveTo(p[i],p[i+1])},sL=(o,w,c)=>{pL(o.p);L.lineWidth=w;L.strokeStyle=c;L.stroke()};
      const PK=LL.filter(o=>o.k==='p'&&o.p);L.fillStyle='#322e28';for(const o of PK){pL(o.p);L.closePath();L.fill();if((++n&31)===0)yield}
      for(const lay of[0,1]){const A=AA[lay];if(!A.length)continue;
        for(const o of A){if(o.k>=2&&o.k<6){sL(o,o.w+6.4,'#24211c');if((++n&63)===0)yield}}for(const o of A){sL(o,o.w,o.k>=4?'#4d483f':o.k>=2?'#474239':'#3a362f');if((++n&63)===0)yield}
        if(fine){L.lineCap='butt';for(const o of A){if(o.k<2||o.f.includes('o'))continue;const nl=o.n,lw=(o.w-(o.k>=6?2.4:1))/nl;
            if(!o.o&&nl>=2){pL(o.p);L.setLineDash([]);L.lineWidth=.3;L.strokeStyle='#a48d45';L.stroke()}
            L.strokeStyle='#c4c0b1';L.lineWidth=.26;for(let i=1;i<nl;i++){const d=(i-nl/2)*lw;if(!o.o&&Math.abs(d)<.2)continue;pL(off(o.p,d));L.setLineDash([3,6]);L.stroke()}
            if(o.k>=4){L.setLineDash([]);for(const e of[-1,1]){pL(off(o.p,e*(o.w/2-.45)));L.stroke()}}if((++n&15)===0){L.setLineDash([]);yield}}L.setLineDash([]);L.lineCap='round'}}
      if(fine){L.fillStyle='#c4c0b1';[...ids[2]].forEach(i=>{const x=GD.X[i];if(x[0]<x0||x[0]>x1||x[1]<z0||x[1]>z1)return;L.save();L.translate(x[0],x[1]);L.rotate(x[2]*Math.PI/180);const w=x[3];for(let v=-w/2+.4;v<w/2-.3;v+=1.1)L.fillRect(-1.6,v,3.2,.55);L.restore()})}
      // car parks: the ground lit to the same warm grey, and their own lamps on a grid
      {L.globalCompositeOperation='lighter';for(const o of PK){const b=o.b;if(b[2]-b[0]<14||b[3]-b[1]<14)continue;L.save();pL(o.p);L.closePath();L.clip();for(let x=Math.ceil((b[0]+9)/34)*34-17;x<b[2];x+=34)for(let z=Math.ceil((b[1]+9)/34)*34-17;z<b[3];z+=34)if(x>x0-12&&x<x1+12&&z>z0-12&&z<z1+12)L.drawImage(GDLAMP,x-11,z-11,22,22);L.restore();if((++n&15)===0)yield}
        L.globalCompositeOperation='source-over'}
      L.globalCompositeOperation='lighter';const hd=Math.max(1,1.15/s2);
      for(const o of RR){if(o.k<1||o.f.includes('o'))continue;const p=o.p,both=o.w>=10.5,gap=o.k>=4?36:o.k>=2?38:44,r=o.k>=4?11.5:o.k>=2?9.5:7.5,of=o.w/2+1.3;let acc=gap/2,side=1;L.fillStyle='#ffe6ba';
        for(let i=0;i+3<p.length;i+=2){const ax=p[i],az=p[i+1],bx=p[i+2],bz=p[i+3],d=Math.hypot(bx-ax,bz-az);if(d<.01)continue;const ux=(bx-ax)/d,uz=(bz-az)/d;
          while(acc<d){for(const sd of both?[1,-1]:[side]){const x=ax+ux*acc-uz*of*sd,z=az+uz*acc+ux*of*sd;if(x>x0-r&&x<x1+r&&z>z0-r&&z<z1+r){L.drawImage(GDLAMP,x-r,z-r,2*r,2*r);L.fillRect(x-hd/2,z-hd/2,hd,hd)}}if(!both)side=-side;acc+=gap}acc-=d}
        if((++n&31)===0)yield}
      L.globalCompositeOperation='source-over'}}
  // every tile that is wanted now, painted at once (for tools and tests)
  const gdAll=()=>{if(!GD)return 0;const sv=window.GDBUD;window.GDBUD=1e9;let n=0;try{for(;n<600;n++){gdStep(performance.now());if(!GDJ&&!GDL.some(L=>L.on&&L.tiles.some(W=>W.want)))break}}finally{window.GDBUD=sv}return n};
  let GDMN=-1,GDJ=null;
  function gdStep(now){if(!GD)return;if(MAPG.children.length!==GDMN){GDMN=MAPG.children.length;MAPG.children.forEach(m=>{m.renderOrder=-20})}const on=!SAT&&CTX.visible;if(GDG.visible!==on)GDG.visible=on;if(!on)return;
    const mm=MAPG.children[0],ei=mm?mm.material.emissiveIntensity/(mm.userData.ek||1)*6:0;if(mm)for(const W of GDW){W.m.material.color.copy(mm.material.color);W.m.material.emissiveIntensity=W.lok?ei:0}
    const fx=ctl.target.x,fz=ctl.target.z,d=cam.position.distanceTo(ctl.target),night=!!(mm&&mm.material.emissiveIntensity>0),E=GD.ext,inE=fx>E[0]&&fx<E[2]&&fz>E[1]&&fz<E[3];
    for(const L of GDL){if(!(d<L.far&&inE)){if(L.on){L.on=false;L.tiles.forEach(W=>{W.m.visible=false;W.want=null});if(GDJ&&GDJ.L===L){GDJ.job=null;GDJ=null}}continue}
      const h=L.N>>1,ci=L.N&1?Math.floor(fx/L.ts):Math.round(fx/L.ts),cj=L.N&1?Math.floor(fz/L.ts):Math.round(fz/L.ts);if(L.on&&ci===L.ci&&cj===L.cj&&night===L.night&&GD.ver===L.ver)continue;
      if(!L.on){L.on=true;L.tiles.forEach(W=>{W.m.visible=W.key!==null})}if(GD.ver!==L.ver)L.tiles.forEach(W=>{W.stale=true});L.ci=ci;L.cj=cj;L.night=night;L.ver=GD.ver;
      // the cells in reach now. A tile that already shows one of them keeps it (and is painted again only if the map has grown since, or if its lit picture is missing after dark);
      // the cells not shown yet take the other tiles, the nearest cell first, each taking the tile that lies farthest out - which goes on showing its old place until its new picture is ready
      const want=new Map(),free=[];for(let i=ci-h;i<ci-h+L.N;i++)for(let j=cj-h;j<cj-h+L.N;j++)want.set(i+','+j,[i,j]);
      for(const W of L.tiles){const q=W.key!==null&&want.get(W.key);if(q){want.delete(W.key);W.want=W.stale||(night&&!W.lok)?q:null}else{W.want=null;free.push(W)}}
      const far=W=>W.key===null?1e9:Math.hypot(W.cx-fx,W.cz-fz),dc=q=>Math.hypot((q[0]+.5)*L.ts-fx,(q[1]+.5)*L.ts-fz);free.sort((a,b)=>far(a)-far(b));[...want.values()].sort((a,b)=>dc(a)-dc(b)).forEach(q=>{const W=free.pop();if(W)W.want=q});
      if(GDJ&&GDJ.L===L&&(!GDJ.want||GDJ.want[0]+','+GDJ.want[1]!==GDJ.jk||GDJ.jn!==night)){GDJ.job=null;GDJ=null}}
    // one tile at a time, the one nearest the place looked at first (counted in tiles of its own level); a little of it each frame, and when it is done its picture goes up to its texture at once
    const t0=performance.now(),bud=window.GDBUD||(TOUR?.7:2);
    for(;;){if(!GDJ){let best=null,bs=1e18;for(const L of GDL){if(!L.on)continue;for(const W of L.tiles){if(!W.want)continue;const sc=Math.hypot((W.want[0]+.5)*L.ts-fx,(W.want[1]+.5)*L.ts-fz)/L.ts;if(sc<bs){bs=sc;best=W}}}
        if(!best)break;const q=best.want;best.jk=q[0]+','+q[1];best.jn=night;best.jx=(q[0]+.5)*best.L.ts;best.jz=(q[1]+.5)*best.L.ts;best.job=gdJob(best,best.jx,best.jz,night);GDJ=best}
      const W=GDJ;let r;do{r=W.job.next()}while(!r.done&&performance.now()-t0<bud);if(!r.done)break;
      W.job=null;GDJ=null;W.tx.needsUpdate=true;ren.initTexture(W.tx);if(W.jn){W.ltx.needsUpdate=true;ren.initTexture(W.ltx)}W.key=W.jk;W.want=null;W.stale=false;W.lok=W.jn;W.cx=W.jx;W.cz=W.jz;W.m.position.set(W.jx,W.y,W.jz);W.m.visible=true;
      if(!window.GDBUD||performance.now()-t0>=bud)break}}
  // ---- Al Habtoor City as one place: its name on the map (or in the search) shows the city alone - the rest of the district dims and a card lists what stands in it ----
  const HCLIST=[['Homes',['Sakura Gardens','Noora Tower','Amna Tower','Meera Tower']],['Hotels',['Al Habtoor Palace','V Hotel Dubai','Hilton Dubai Al Habtoor City']],['Caf\u00e9s and restaurants on the Boulevard',['Fuze Caffe','Made Caf\u00e9 & Eatery','Motto by Made','Il Pastaio Dubai','Sirali']],['In the hotels',['World Cut Steakhouse','BQ French Kitchen & Bar','Le Patio','The Market']],['Show',['La Perle']]];
  const hcCard=()=>{const un=n=>{const t=TWR.find(q=>q.n===n),v=t&&t.un?t.un:n==='Sakura Gardens'?1739:0;return v?' <small>'+v.toLocaleString('en-US')+' units</small>':''};
    return '<b>Al Habtoor City</b><span class="twb">Al Habtoor Group \u00b7 Sheikh Zayed Road, on Dubai Water Canal</span>'+HCLIST.map(([g,L])=>'<div class="hcg"><i>'+g+'</i>'+L.map(n=>'<a data-hc="'+esc(n)+'">'+esc(n)+'</a>'+(g==='Homes'?un(n):'')).join(' \u00b7 ')+'</div>').join('')+'<div class="hcg"><i>By car</i>4 ways in \u00b7 3 ways out \u00b7 <a data-hc="acc">show them</a></div><button class="hcx" data-hc="x">Show the whole area again</button>'};
  function hcDim(k){HCK=k;bmDim()}
  // what stands back: everything but Al Habtoor City while it is shown on its own (HCK), and everything outside the district chosen (AREA: 1 Business Bay, 2 Downtown)
  function bmDim(){BME((m,kd,ar)=>{const out=AREA&&ar!==AREA,k=(HCK<1?HCK:1)*(out?(DAY?.34:.42):1),M=m.material;M.color.setHex(DAY?0xffffff:0x252f45).multiplyScalar(k);M.emissiveIntensity=(m.userData.e0||0)*(HCK<1?.3:1)*(out?.07:1);if(M.envMap!==undefined)M.reflectivity=k<1?.03:DAY?(kd==='tall'?.1:.02):.05});
    CTX.children.forEach(o=>{if(o.userData&&o.userData.dimk&&o.material)o.material.opacity=o.userData.dimk*(HCK<1||(AREA&&o.userData.ar!==AREA)?.22:1)})}
  function setArea(a,fly){if(a&&HCF)hcOff();AREA=a;bmDim();[...$('t3ar').children].forEach(b=>b.classList.toggle('on',+b.dataset.ar===a));if(SELT>=0&&a&&TWR[SELT].ar!==a){selTower(-1);const el=$('t3i');if(el.classList.contains('twc')){el.classList.remove('twc');el.hidden=true}}
    if(!fly||!a||TOUR||VIEWU||WALK)return;let n=0,cx=0,cz=0;const ds=[];TWR.forEach(t=>{if(t.ar===a&&!(t.fl&4)){cx+=t.x;cz+=t.z;n++}});if(!n)return;cx/=n;cz/=n;TWR.forEach(t=>{if(t.ar===a&&!(t.fl&4))ds.push(Math.hypot(t.x-cx,t.z-cz))});ds.sort((p,q)=>p-q);const R=ds[Math.floor(ds.length*.8)];      // four towers in five inside the picture: the district fills it
    // the whole district in the picture, seen from Sakura Gardens's side
    const T=new THREE.Vector3(cx,110,cz),dir=new THREE.Vector3(-cx,0,-cz).normalize().multiplyScalar(.74).setY(.52).normalize(),D=Math.min(4300,Math.max(1300,R*1.05/Math.tan(cam.fov*Math.PI/360)/Math.max(.55,Math.min(1,cam.aspect/1.5))));flyTo(T.clone().addScaledVector(dir,D),T,1500)}
  function hcOn(){if(TOUR)stopTour();const X=k=>$('t3x').querySelector('[data-x='+k+']');if(SUN)X('sun').click();if(ACC_ON)X('access').click();if(REACHG.visible)X('reach').click();if(INC)X('income').click();if(VIEWU)$('t3vb').onclick();if(WALK)walkOn(false);
    if(AREA)setArea(0);HCF=true;TOPV=false;selTower(-1);if(dline){sc.remove(dline);dline=null}DAY=true;applyMode();setLabels('hc');hcDim(.3);$('t3hc').hidden=false;
    const el=$('t3i');el.classList.remove('twc','bst','cmpc');el.classList.add('hcc');el.innerHTML=hcCard();el.hidden=false;
    // the whole city, tops and names included, in the part of the picture that the card and the tools leave free
    const W=box.clientWidth,H=box.clientHeight,br=box.getBoundingClientRect(),cr=el.getBoundingClientRect(),tr=$('t3x').getBoundingClientRect();let x0=8,x1=W-8,y0=56,y1=H-16;if(tr.width>W*.6)y1=tr.top-br.top-8;else if(tr.width)x1=tr.left-br.left-8;if(cr.width>W*.55)y0=Math.min(H*.6,cr.bottom-br.top+10);else if(cr.width)x0=Math.min(W*.6,cr.right-br.left+10);
    const fw=Math.max(80,x1-x0),fh=Math.max(80,y1-y0),tv=Math.tan(cam.fov*Math.PI/360),th=tv*W/H,T=new THREE.Vector3(135,186,-85),dir=new THREE.Vector3(-640,300,430).normalize(),D=Math.min(2400,Math.max(560,540/(2*tv*fh/H),400/(2*th*fw/W))),C=T.clone().add(dir.multiplyScalar(D));
    const f=T.clone().sub(C).normalize(),r=new THREE.Vector3(-f.z,0,f.x).normalize(),up=new THREE.Vector3().crossVectors(r,f),sh=r.multiplyScalar(-((x0+x1)/W-1)*D*th).add(up.multiplyScalar(((y0+y1)/H-1)*D*tv));flyTo(C.add(sh),T.add(sh),1600)}
  function hcOff(){if(!HCF)return;HCF=false;hcDim(1);$('t3hc').hidden=true;const el=$('t3i');if(el.classList.contains('hcc')){el.classList.remove('hcc');el.hidden=true}selTower(-1);if(dline){sc.remove(dline);dline=null}setLabels('all')}
  $('t3hc').onclick=e=>{e.stopPropagation();hcOff()};$('t3ar').addEventListener('click',e=>{const b=e.target.closest('[data-ar]');if(!b)return;e.stopPropagation();setArea(+b.dataset.ar,true)});
  $('t3i').addEventListener('click',e=>{const a=e.target.closest('[data-hc]');if(!a)return;e.stopPropagation();const k=a.dataset.hc;if(k==='x'){hcOff();return}if(k==='acc'){hcOff();$('t3x').querySelector('[data-x=access]').click();return}
    const sp=LBL.find(q=>q.userData.name===k);if(!sp)return;const p=sp.getWorldPosition(new THREE.Vector3()),g=Math.max(10,p.y-16),D=Math.max(150,g*1.25);flyTo(new THREE.Vector3(p.x-D*.72,g*.55+D*.42,p.z+D*.62),new THREE.Vector3(p.x,g*.5,p.z),1300)});
  function showPlace(sp){if(sp.userData.name==='Al Habtoor City'){hcOn();return}if(sp.userData.tw!==undefined||sp.userData.ti!==undefined){showTower(sp.userData.tw!==undefined?sp.userData.tw:sp.userData.ti);return}selTower(-1);$('t3i').classList.remove('twc','hcc','bst','cmpc');const p=sp.getWorldPosition(new THREE.Vector3()),d=Math.hypot(p.x,p.z),n=sp.userData.name;if(dline)sc.remove(dline);const hm=/^(\d+):00$/.exec(n);if(hm){sunTo(+hm[1]);return}if(/Sunrise|Sunset/.test(n)){sunTo(/Sunrise/.test(n)?riseSet[0]+.02:riseSet[1]-.02);return}
    if(n!=='Sakura Gardens'){const g=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0,6,0),new THREE.Vector3(p.x,6,p.z)]);dline=new THREE.Line(g,new THREE.LineDashedMaterial({color:0xffc861,dashSize:30,gapSize:18,depthTest:false}));dline.computeLineDistances();dline.renderOrder=8;sc.add(dline)}
    $('t3i').innerHTML=`<b>${esc(n)}</b>${n==='Sakura Gardens'?'Four buildings beside a lagoon · ground + 9 and ground + 10 floors · Falcon City of Wonders, Dubailand<br>Developer: HRE Development':`${d<1000?Math.round(d/10)*10+' m':(d/1000).toFixed(1)+' km'} in a straight line${DRIVE[n]?'<br>'+esc(DRIVE[n]):''}`}`;$('t3i').hidden=false}
  function sunTo(h){if(PLAY){clearInterval(PLAY);PLAY=null;$('t3sp').textContent='▶ Play the day';stopMusic()}$('t3sr').value=h;setSun(h);const{alt,az}=sunAt(h);
    $('t3i').innerHTML=`<b>☀️ Sun at ${fmtH(h)}</b>${Math.max(0,Math.round(alt*180/Math.PI))}° above the horizon · in the ${dirOf(az)}<br>units facing ${dirOf(az)} get the light`;$('t3i').hidden=false}
  // ---- view from a unit ----
  let VIEWU=null,back=null;paint();
  // Which way a home looks. The tower is a long bar: its two long sides face Al Habtoor City and the canal (north-east) and the Abu Dhabi side (south-west), its ends face Meydan (south-east)
  // and Sheikh Zayed Road with Al Safa Park (north-west) - the same four sides the developer's own floor plans name. A home looks straight out from the stretch of its floor's outline that it
  // touches itself, not out from the middle of the tower (on the long sides the two differ by up to 60 degrees). A corner home touches two sides: the view the unit list gives it says which is
  // its main one (a "Meydan" corner home looks out of the Meydan end); with no view listed, the longer side.
  const UFS={},VTGT={'Sea and Canal':350,'Canal and Business Bay':45,'Business Bay and Meydan':80,'Meydan':130,'Habtoor City':40,'City skyline (Abu Dhabi side)':220,'City skyline (Sheikh Zayed Road side)':240,'Sea and Al Safa':310};
  function unitSides(zn,k){const key=zn+'|'+k;if(key in UFS)return UFS[key];const pts=TG[zn].s[k],zp=ZP[zn],F=[40,130,220,310].map(b=>({b0:b,L:0,nx:0,ny:0,x:0,y:0}));
    if(pts&&zp&&zp.length>2){const n=pts.length,N=zp.length,TC=Math.cos(tw.rotation.y),TS=Math.sin(tw.rotation.y),ins=(px,py)=>{let c=false;for(let i=0,j=n-1;i<n;j=i++){const a=pts[i],b=pts[j];if((a[1]>py)!==(b[1]>py)&&px<(b[0]-a[0])*(py-a[1])/(b[1]-a[1])+a[0])c=!c}return c},
        near=(px,py)=>{let m=1e9;for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n],vx=b[0]-a[0],vy=b[1]-a[1],L=vx*vx+vy*vy||1,t=Math.max(0,Math.min(1,((px-a[0])*vx+(py-a[1])*vy)/L)),d=Math.hypot(px-a[0]-vx*t,py-a[1]-vy*t);if(d<m)m=d}return m};
      let A=0;for(let i=0;i<N;i++){const a=zp[i],b=zp[(i+1)%N];A+=a.x*b.y-b.x*a.y}const sg=A>0?1:-1;
      for(let i=0;i<N;i++){const a=zp[i],b=zp[(i+1)%N],ex=b.x-a.x,ey=b.y-a.y,L=Math.hypot(ex,ey);if(L<1e-6)continue;const st=Math.max(1,Math.ceil(L/1.2)),ox=ey/L*sg,oy=-ex/L*sg,l=L/st,        // (ox,oy): out of the tower
          br=(Math.atan2(ox*TC-oy*TS,ox*TS+oy*TC)*180/Math.PI+360)%360,f=F[Math.round(((br-40+360)%360)/90)%4];
        for(let q=0;q<st;q++){const t=(q+.5)/st,px=a.x+ex*t,py=a.y+ey*t;if(ins(px-ox*1.5,py-oy*1.5)||near(px-ox*1.5,py-oy*1.5)<.7){f.L+=l;f.nx+=ox*l;f.ny+=oy*l;f.x+=px*l;f.y+=py*l}}}}
    return UFS[key]=F.filter(f=>f.L>.5).map(f=>{const l=Math.hypot(f.nx,f.ny)||1,TC=Math.cos(tw.rotation.y),TS=Math.sin(tw.rotation.y),nx=f.nx/l,ny=f.ny/l;return{L:f.L,n:[nx,ny],c:[f.x/f.L,f.y/f.L],b:(Math.atan2(nx*TC-ny*TS,nx*TS+ny*TC)*180/Math.PI+360)%360}})}
  function unitFace(zn,k,vn){const all=unitSides(zn,k),tot=all.reduce((q,f)=>q+f.L,0),F=all.filter(f=>f.L>=3||f.L>=tot*.2);if(!F.length)return null;const t=VTGT[vn];let best=null,bs=-1;
    F.forEach(f=>{const sc=t===undefined?f.L:f.L*Math.max(.15,Math.cos((f.b-t)*Math.PI/180));if(sc>bs){bs=sc;best=f}});return best}
  function unitCam(u){const F=u.fx;if(!F)return null;let x=F[0],z=F[1];const y=u.f*FH,k=u.b,C=(SKCOL[k]||[])[u.f]||[];let bd=1e9,bc=null;C.forEach(c=>{const d=Math.hypot(c[0]-x,c[1]-z);if(d<bd){bd=d;bc=c}});if(bc&&bd<1.5){const tx=-F[3],tz=F[2],s=((x-bc[0])*tx+(z-bc[1])*tz)>=0?1:-1;x+=tx*s*(1.7-bd);z+=tz*s*(1.7-bd)}
    const lp=new THREE.Vector3(x-F[2]*1.0,y+1.62,z-F[3]*1.0),lt=new THREE.Vector3(x+F[2]*4,y+1.45,z+F[3]*4);return{lp,lt,f:u.f}}
  // the home the tour ends in, shown on the tower: a gold outline that shows through the glass while the camera is on its side of the tower, a soft glow and its number (a = how strongly, 0 hides it)
  let BALC=null,UMARK=null;const towerVis=v=>{shell.visible=lines.visible=v&&!REAL;facade.visible=roof.visible=v&&REAL;slabs.forEach(m=>m.visible=v&&!REAL)};
  function unitMark(u,r){const m=meshes.find(x=>x.userData.u===u);if(!m)return{show(){},kill(){}};const G=new THREE.Group();tw.add(G);
    const fill=new THREE.Mesh(m.geometry,new THREE.MeshBasicMaterial({color:0xffc64a,transparent:true,opacity:.5,depthWrite:false,depthTest:false,fog:false,side:THREE.DoubleSide})),edge=new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry,30),new THREE.LineBasicMaterial({color:0xfff2c8,fog:false,transparent:true,depthTest:false}));
    [fill,edge].forEach((o,i)=>{o.rotation.x=-Math.PI/2;o.position.y=m.position.y-FH*.06;o.scale.set(1,1,1.27);o.renderOrder=20+i;G.add(o)});
    const d=r.lt.clone().sub(r.lp).setY(0).normalize(),v=new THREE.Vector3(),c=document.createElement('canvas');c.width=c.height=128;const q=c.getContext('2d'),g=q.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,226,150,.95)');g.addColorStop(.3,'rgba(255,200,90,.45)');g.addColorStop(1,'rgba(255,190,70,0)');q.fillStyle=g;q.fillRect(0,0,128,128);
    const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,depthTest:false,blending:THREE.AdditiveBlending,fog:false}));glow.position.copy(r.lp).addScaledVector(d,-2.5);glow.renderOrder=19;sc.add(glow);
    const A=GUEST&&GUEST.A,tag=tagSprite(u.u.replace(/^SG-/,''),(A?'الطابق ':'Floor ')+r.f+(u.t&&!A?' · '+(TYPE_EN[u.t]||u.t):''),1,'#ffd27a');tag.position.copy(r.lp).addScaledVector(d,-2).setY(r.lp.y+11);tag.userData.pri=13;sc.add(tag);
    const o={show(a){a*=sm((v.copy(cam.position).sub(r.lp).setY(0).normalize().dot(d)-.05)/.3);const on=a>.01;G.visible=glow.visible=on;tag.visible=a>.25;if(!on)return;const p=.78+.22*Math.sin(performance.now()/240);fill.material.opacity=.42*a*p;edge.material.opacity=Math.min(1,a*1.4);glow.material.opacity=.8*a*p;glow.scale.setScalar(24+7*p)},
      kill(){tw.remove(G);sc.remove(glow);sc.remove(tag);const i=LBL.indexOf(tag);if(i>=0)LBL.splice(i,1);fill.material.dispose();edge.geometry.dispose();edge.material.dispose();glow.material.map.dispose();glow.material.dispose();tag.material.map.dispose();tag.material.dispose()}};o.show(0);return o}
  // the balcony the view is seen from: a long terrace like the tower's own bands - floor, glass balustrade, the slab above and the glass doors behind (it stands at the home's outer edge, facing the way the home looks)
  function balcony(r){if(!BALC){BALC=new THREE.Group();sc.add(BALC);const L=c=>new THREE.MeshLambertMaterial({color:c}),B=(w,h,d,x,y,z,m)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);BALC.add(o);return o};
      const c=document.createElement('canvas');c.width=512;c.height=256;const q=c.getContext('2d');q.fillStyle='#e9e3d7';q.fillRect(0,0,512,256);for(let i=0;i<4;i++){const x=8+i*126,g=q.createLinearGradient(0,20,0,256);g.addColorStop(0,'#2b3846');g.addColorStop(1,'#5a6571');q.fillStyle=g;q.fillRect(x,22,118,234);q.fillStyle='rgba(255,255,255,.07)';q.fillRect(x+8,22,26,234);q.strokeStyle='#23262b';q.lineWidth=5;q.strokeRect(x,22,118,236)}
      const tx=new THREE.CanvasTexture(c);tx.encoding=THREE.sRGBEncoding;tx.wrapS=THREE.RepeatWrapping;tx.repeat.set(4,1);
      const fc=document.createElement('canvas');fc.width=fc.height=128;{const q=fc.getContext('2d');q.fillStyle='#b9a58a';q.fillRect(0,0,128,128);for(let i=0;i<8;i++){q.fillStyle=i%2?'#b19c80':'#c2ae93';q.fillRect(0,i*16+1,128,14)}}const ft=new THREE.CanvasTexture(fc);ft.encoding=THREE.sRGBEncoding;ft.wrapS=ft.wrapT=THREE.RepeatWrapping;ft.repeat.set(12,2);
      B(36,.14,3.5,0,-1.69,-.75,new THREE.MeshLambertMaterial({map:ft}));B(36,.16,3.6,0,1.41,-.7,L(0xf3f0ea));
      const bw=new THREE.Mesh(new THREE.PlaneGeometry(36,2.96),new THREE.MeshLambertMaterial({map:tx}));bw.position.set(0,-.14,-2.45);BALC.add(bw);
      const gl=new THREE.Mesh(new THREE.PlaneGeometry(36,1.02),new THREE.MeshPhongMaterial({color:0xbfe2ea,transparent:true,opacity:.16,shininess:120,specular:0xffffff,side:THREE.DoubleSide,depthWrite:false}));gl.position.set(0,-1.11,.95);BALC.add(gl);
      B(36,.03,.045,0,-.585,.95,L(0x4d535b));for(let x=-17.6;x<=17.61;x+=2.2)B(.03,1.03,.03,x,-1.1,.95,L(0x4d535b));BALC.visible=false}
    const d=r.lt.clone().sub(r.lp).setY(0).normalize();BALC.position.copy(r.lp);BALC.rotation.y=Math.atan2(d.x,d.z);return BALC}
  // What a home really looks at: each landmark is counted only when it lies within the sweep of the home's own facade and no tall building stands between the two
  // (the same record of how high the city stands that the tour's flights read).
  const SIGHTS=(()=>{const LD=SITE.land,pick=(a,n)=>{const o=[],m=a.length/2;for(let i=0;i<n;i++){const j=Math.floor(i*m/n)*2;o.push([a[j],1,a[j+1]])}return o},mid=a=>{let x=0,z=0;const n=a.length/2;for(let i=0;i<a.length;i+=2){x+=a[i]/n;z+=a[i+1]/n}return[x,1,z]},lk=mid(LD.lake);
    return[['the lagoon',pick(LD.lake,14).map(p=>[(p[0]+lk[0])/2,1,(p[2]+lk[2])/2]).concat([lk])],['the beach pool',[mid(LD.pools[0])]],['the gardens and pools',LD.rpool.slice(0,3).map(c=>[c[0],1,c[1]]).concat([[LD.plaza[0],1,LD.plaza[1]]])],['Falcon City of Wonders',[[-120,8,-300],[20,8,-320],[150,8,-290]]],
      ['Downtown skyline and Burj Khalifa',[[-6232,400,-11219]]],['IMG Worlds of Adventure',[[-1797,35,1563]]],['Sheikh Mohammed Bin Zayed Road',[[-560,6,-330],[-760,6,-150],[-380,6,-520]]]]})();
  function inSight(r){const P=r.lp,fx=r.lt.x-r.lp.x,fz=r.lt.z-r.lp.z,fl=Math.hypot(fx,fz)||1,out=[];
    const clear=q=>{const dx=q[0]-P.x,dy=q[1]-P.y,dz=q[2]-P.z,L=Math.hypot(dx,dz);if(L<1||(dx*fx+dz*fz)/(L*fl)<.6||(q[1]<10&&(P.y-q[1])/L<.06))return false;      // water and roads count only where the home looks down on them (3.5 degrees or more), not edge-on in the distance
      const n=Math.ceil(L/7),stop=n-Math.ceil((q[1]>50?Math.min(170,L*.3):14)/7);for(let i=9;i<stop;i++){const f=i/n,x=P.x+dx*f,z=P.z+dz*f;if(Math.max(sigAt(x,z),inHC(x,z)?18:0)>P.y+dy*f+2)return false}return true};      // Al Habtoor City's own podiums and boulevard buildings stand about 18 m high
    SIGHTS.forEach(([n,qs])=>{if(qs.some(clear))out.push(n)});return out}
  function viewFrom(u){const r=unitCam(u);if(!r)return;if(WALK)walkOn(false);if(INC){INC=null;$('t3i').hidden=true}if(!VIEWU)back=[cam.position.clone(),ctl.target.clone()];VIEWU=u;TOUR=null;FLY=null;
    cam.position.copy(r.lp);ctl.target.copy(r.lp).addScaledVector(r.lt.clone().sub(r.lp).normalize(),.06);cam.near=.3;cam.fov=55;cam.updateProjectionMatrix();if(!SAK)balcony(r).visible=true;ctl.mouseButtons={LEFT:THREE.MOUSE.ROTATE,MIDDLE:THREE.MOUSE.DOLLY,RIGHT:THREE.MOUSE.ROTATE};ctl.touches={ONE:THREE.TOUCH.ROTATE,TWO:THREE.TOUCH.DOLLY_ROTATE};Object.assign(ctl,{autoRotate:false,enableZoom:false,enablePan:false,minDistance:0,maxDistance:10,maxPolarAngle:Math.PI*.8});ctl.rotateSpeed=-.35;
    shell.visible=lines.visible=false;facade.visible=roof.visible=true;paint();const az=Math.atan2(r.lt.x-r.lp.x,-(r.lt.z-r.lp.z));
    $('t3vt').innerHTML=`${esc(u.u.replace(/^SG-/,''))} · floor ${r.f}${u.v?' · '+esc(u.v):''} · facing ${dirs[(Math.round(az/(Math.PI/4))+8)%8]}${u.r?' · AED '+fmt(u.r):''}`+(s=>s.length?`<small class="t3is">In sight: ${s.map(esc).join(' · ')}</small>`:'')(inSight(r));$('t3vh').value=DAY&&HOUR?HOUR:15.5;$('t3v').hidden=false}
  // income view: the tower lights up floor by floor while a year's rent at asking prices adds up; leased units show in gold
  function incStep(now){const k=Math.max(0,Math.min(1,(now-INC.t0)/9000)),F=INC.fl,top=k>=1?1e9:k<=0?-1:F[Math.min(F.length-1,Math.floor(k*F.length))];let n=0,tot=0,nl=0,rl=0,na=0,ra=0;
    meshes.forEach(m=>{const u=m.userData.u,s=st(u),lit=u.f<=top;m.visible=true;const c=!lit?0x1b2438:s==='booked'?0xf5c04a:s==='reserved'?0xf0a83c:s==='available'?0x2ecc8a:0x8fa3c8;m.material.color.setHex(c);m.material.emissive.setHex(lit?c:0);m.material.emissiveIntensity=lit?.35:0;
      if(lit){n++;tot+=+u.r||0;if(s==='booked'){nl++;rl+=+u.r||0}else if(s==='available'){na++;ra+=+u.r||0}}});
    $('t3i').hidden=false;$('t3i').innerHTML=k<1?`<b>AED ${fmt(tot)} a year</b>${n} units at asking rents · up to floor ${top<0?'–':top}`:`<b>AED ${fmt(tot)} a year at asking rents</b>${n} units in the mandate · leased so far: ${nl} (AED ${fmt(rl)}) · available now: ${na} (AED ${fmt(ra)})`}
  // any hour of the day from inside the unit, and its own sunset: the light turns, the city lights come on
  const vStop=()=>{if(VPLAY){clearInterval(VPLAY);VPLAY=null;$('t3vs').textContent='🌅 Sunset'}};
  $('t3vh').oninput=e=>{vStop();if(!DAY){DAY=true;applyMode()}setSun(+e.target.value,true)};
  $('t3vs').onclick=()=>{if(VPLAY){vStop();return}if(!DAY){DAY=true;applyMode()}let h=riseSet[1]-1.1;$('t3vs').textContent='⏸ Pause';VPLAY=setInterval(()=>{h+=.0075;if(h>riseSet[1]+.72||!VIEWU){vStop();return}$('t3vh').value=h;setSun(h,true)},40)};
  $('t3vb').onclick=()=>{vStop();card(null);VIEWU=null;setSun(15.5,true);MAPBTN();cam.near=8;cam.fov=42;if(BALC)BALC.visible=false;cam.updateProjectionMatrix();$('t3v').hidden=true;shell.visible=lines.visible=!REAL;facade.visible=roof.visible=REAL;slabs.forEach(m=>m.visible=!REAL);Object.assign(ctl,{enableZoom:true,enablePan:true,minDistance:24,maxDistance:7000,maxPolarAngle:Math.PI*.49});ctl.rotateSpeed=.6;if(back){cam.position.copy(back[0]);ctl.target.copy(back[1])}paint()};
  // ---- presentation tour ----
  let TOUR=null,PRES=false;
  function setReal(v){REAL=v;facade.visible=roof.visible=REAL;shell.visible=lines.visible=!REAL;slabs.forEach(m=>m.visible=!REAL);paint();applyMode()}
  const endPres=()=>{if(!PRES)return;PRES=false;stopTour();box.classList.remove('present');try{document.fullscreenElement&&document.exitFullscreen()}catch(e){}setTimeout(resize,300);$('t3i').hidden=true};
  $('t3xe').onclick=endPres;document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&PRES)endPres()});
  // ---- labels: which ones show in each mode ----
  function setLabels(m){LMODE=m;CTX.children.forEach(o=>{if(o.isSprite){const n=o.userData.name;o.visible=m==='all'||(m==='sun'&&/Sakura Gardens|Metro/.test(n))||(m==='city'&&n==='Sakura Gardens')||(m==='hc'&&n==='Sakura Gardens')||(m==='tour'&&n==='Sakura Gardens')}
    else if(o.isLine&&o.material.type==='LineBasicMaterial')o.visible=m==='all'})}
  // ---- the presentation tour ----
  // through Al Habtoor City, up and around the tower, then an arrow that drives the real streets to each landmark with the camera behind it
  // and a running distance and time above it, a view of the whole route from above on arrival, and at the end the view from a real unit
  const HL=new THREE.Group();sc.add(HL);
  const sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},V3=(x,y,z)=>new THREE.Vector3(x,y,z),eio=x=>{x=Math.max(0,Math.min(1,x));return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2};
  // the view of a set of points from above: across the screen on a wide screen, up the screen on a phone
  function overPose(pts,dx,dz,pad,kk){pad=pad||140;kk=kk||1.3;const asp=cam.aspect,land=asp>=1;let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;pts.forEach(([x,z])=>{const a=x*dx+z*dz,b=-x*dz+z*dx;a0=Math.min(a0,a);a1=Math.max(a1,a);b0=Math.min(b0,b);b1=Math.max(b1,b)});
    const ac=(a0+a1)/2,bc=(b0+b1)/2,ha=(a1-a0)/2+pad,hb=(b1-b0)/2+pad,H=(land?Math.max(ha/(.384*asp),hb/.33):Math.max(ha/.33,hb/(.384*asp)))*kk;
    let vx=land?-dz:dx,vz=land?dx:dz;if(land&&vz>0){vx=-vx;vz=-vz}const cx=ac*dx-bc*dz+vx*H*.09,cz=ac*dz+bc*dx+vz*H*.09;return{pos:V3(cx-vx*H*.42,H,cz-vz*H*.42),tgt:V3(cx,0,cz),H}}
  // ---- how far a car gets from the tower in 5, 10 and 15 minutes without traffic (areas from the road network, in tens of metres) ----
  const REACHG=new THREE.Group();REACHG.visible=false;sc.add(REACHG);
  const REACH=[].map(([min,col,op,a],i)=>{
    const P=[];for(let k=0;k<a.length;k+=2)P.push([a[k]*10,a[k+1]*10]);const sh=new THREE.Shape(P.map(p=>new THREE.Vector2(p[0],-p[1])));   // flat on the ground: shape y is north
    const f=new THREE.Mesh(new THREE.ShapeGeometry(sh),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:op,depthWrite:false,fog:false,side:THREE.DoubleSide}));f.rotation.x=-Math.PI/2;f.position.y=4+i*.5;f.renderOrder=3;
    const ln=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(P.map(p=>V3(p[0],5+i*.5,p[1]))),new THREE.LineBasicMaterial({color:col,fog:false}));
    let top=P[0];P.forEach(p=>{if(p[1]<top[1])top=p});const tg=tagSprite(`${min} min`,'by car',1.1);tg.position.set(top[0],60,top[1]);tg.renderOrder=13;REACHG.add(f,ln,tg);return P});
  // ---- ways in and out by car: where the road map's routing reaches and leaves the tower's entrance (to be confirmed on site) ----
  const ACCG=new THREE.Group();ACCG.visible=false;sc.add(ACCG);
  const ACCTXT='<b>4 ways in · 3 ways out</b>In: from Sheikh Zayed Road, from the south road, along Al Habtoor City Boulevard, and under the bridge at the canal in front of V Hotel. Out: to Sheikh Zayed Road, along Al Habtoor City Boulevard, and under the bridge at the canal in front of V Hotel.';
  const ACC=[].map(a=>{
    const pts=[];for(let i=0;i<a.p.length;i+=2)pts.push([a.p[i],a.p[i+1]]);const inn=a.k==='in',off=inn?7:-7;   // each direction keeps to its own side of the street
    const P=pts.map((p,i)=>{const q=pts[Math.min(pts.length-1,i+1)],o=pts[Math.max(0,i-1)],dx=q[0]-o[0],dz=q[1]-o[1],l=Math.hypot(dx,dz)||1;return V3(p[0]-dz/l*off,7,p[1]+dx/l*off)});
    const curve=new THREE.CatmullRomCurve3(P,false,'centripetal'),L=curve.getLength(),SEG=Math.max(40,Math.round(L/8));
    const tube=new THREE.Mesh(new THREE.TubeGeometry(curve,SEG,6,6,false),new THREE.MeshBasicMaterial({color:inn?0x16a34a:0xf97316,fog:false}));
    const sh=new THREE.Shape(),S=12;sh.moveTo(0,S);sh.lineTo(S*.7,-S*.7);sh.lineTo(0,-S*.3);sh.lineTo(-S*.7,-S*.7);sh.closePath();const cg=new THREE.ShapeGeometry(sh),cm=new THREE.MeshBasicMaterial({color:0xffffff,fog:false,side:THREE.DoubleSide}),ch=[];
    for(let i=0;i<Math.max(3,Math.round(L/100));i++){const m=new THREE.Mesh(cg,cm);m.rotation.order='YXZ';ch.push(m)}
    const e=curve.getPointAt(L>900?(inn?.52:.56):(inn?.03:.78)),tg=tagSprite(a.n,a.s,.95);tg.position.set(e.x,50,e.z);tg.renderOrder=13;const g=new THREE.Group();g.add(tube,tg,...ch);ACCG.add(g);return Object.assign(a,{pts,curve,L,SEG,tube,ch,tg,g})});
  const ACCP=ACC.flatMap(a=>a.pts);
  // arrows flow along each way; in the tour (ACCK 0..1) the ways are drawn one after another
  // entrances appear one after another (1, 2, 3), then clear, then the exits (1, 2). In the tour ACCK (0..1) drives it; from the button it plays in a loop.
  let ACCT0=0,ACCI=-2;const NIN=ACC.filter(a=>a.k==='in').length,NOUT=ACC.length-NIN,ACCU=NIN+NOUT+1.1;
  function accStep(now){const tU=ACCK!==null?ACCK*ACCU:(((now-ACCT0)/1000)%(ACCU*2.6+1.5))/2.6;let cur=-1,ii=0,io=0;
    ACC.forEach((a,i)=>{const inn=a.k==='in',t0=inn?ii++:NIN+.55+io++,p=Math.max(0,Math.min(1,(tU-t0)/.7)),on=inn?tU<NIN+.42:tU>=NIN+.55;a.g.visible=on&&p>0;if(a.g.visible&&tU>=t0)cur=i;a.tube.geometry.setDrawRange(0,Math.floor(p*a.SEG)*36);a.tg.visible=p>.25;
      a.ch.forEach((m,j)=>{const u=((now/1000*55/a.L)+j/a.ch.length)%1;m.visible=u<p;const A=a.curve.getPointAt(u),t=a.curve.getTangentAt(u);m.position.set(A.x,A.y+7,A.z);m.rotation.set(-Math.PI/2,Math.atan2(-t.x,-t.z),0)})});
    if(cur!==ACCI){ACCI=cur;if(cur>=0){const a=ACC[cur],inn=a.k==='in',n=ACC.filter((x,i)=>x.k===a.k&&i<=cur).length;$('t3i').hidden=false;$('t3i').innerHTML=`<b>${inn?'Way in':'Way out'} ${n} of ${inn?NIN:NOUT}</b>${a.s.charAt(0).toUpperCase()+a.s.slice(1)}`}}}
  // real routes from the tower's entrance, from OpenStreetMap routing: d = metres by road, t = seconds without traffic, p = the path
  let MKR=null;const ROUTES=SITE.routes.map(r=>({n:r.n,look:[r.x,20,r.z],T:r.T,d:r.d,t:r.t,c:r.c,cap:r.cap,p:r.p,far:1})).map(MKR=r=>{
    const P=[];for(let i=0;i<r.p.length;i+=2){const x=r.p[i],z=r.p[i+1];if(!r.e&&i){const x0=r.p[i-2],z0=r.p[i-1],n=Math.ceil(Math.hypot(x-x0,z-z0)/30);for(let k=1;k<n;k++){const qx=x0+(x-x0)*k/n,qz=z0+(z-z0)*k/n,la=SZF.LAT(qx,qz);P.push(V3(qx,6+(0),qz))}}
      const la=SZF.LAT(x,z);P.push(V3(x,6+(r.e?r.e[i/2]:0),z))}
    const curve=new THREE.CatmullRomCurve3(P,false,'centripetal');curve.arcLengthDivisions=Math.max(300,Math.round(curve.getLength()/5));curve.updateArcLengths();
    const L=curve.getLength(),SEG=Math.max(60,Math.round(L/10)),RAD=6,g=new THREE.Group(),hex='#'+new THREE.Color(r.c).getHexString();
    const line=new THREE.Mesh(new THREE.TubeGeometry(curve,SEG,r.walk?2.6:5.5,RAD,false),new THREE.MeshBasicMaterial({color:r.c,fog:false}));
    const lineW=new THREE.Mesh(new THREE.BufferGeometry(),new THREE.MeshBasicMaterial({color:r.c,fog:false,depthTest:false,transparent:true,opacity:.95}));lineW.renderOrder=10;lineW.visible=false;
    const edge=dt=>{const m=new THREE.Mesh(new THREE.BufferGeometry(),new THREE.MeshBasicMaterial({color:0x0e1626,fog:false,depthTest:dt,transparent:!dt}));m.scale.y=.3;m.position.y=4.2;return m},lineC=edge(true),lineWC=edge(false);lineC.geometry=new THREE.TubeGeometry(curve,SEG,r.walk?4.6:9.5,RAD,false);lineWC.renderOrder=9;lineWC.visible=false;
    // the arrow that travels the route, lying on the street and pointing the way
    const S=r.walk?11:26,sh=new THREE.Shape();sh.moveTo(0,S);sh.lineTo(S*.62,-S*.75);sh.lineTo(0,-S*.36);sh.lineTo(-S*.62,-S*.75);sh.closePath();
    const arrow=new THREE.Group(),a1=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:2.5,bevelEnabled:false}),new THREE.MeshBasicMaterial({color:0xffffff,fog:false})),a2=new THREE.Mesh(new THREE.ShapeGeometry(sh),new THREE.MeshBasicMaterial({color:0x10192b,fog:false}));
    a1.rotation.x=a2.rotation.x=-Math.PI/2;a2.scale.setScalar(1.3);a1.position.y=1.2;arrow.add(a2,a1);
    // the running distance and time above the arrow
    const cc=document.createElement('canvas');cc.width=560;cc.height=132;const cx=cc.getContext('2d'),ctex=new THREE.CanvasTexture(cc);ctex.encoding=THREE.sRGBEncoding;
    const cnt=new THREE.Sprite(new THREE.SpriteMaterial({map:ctex,depthTest:false,fog:false,transparent:true}));cnt.renderOrder=14;cnt.center.set(.5,0);cnt.userData={lbl:[560/132,1.15],name:r.n};LBL.push(cnt);let last='';
    const write=t=>{if(t===last)return;last=t;cx.clearRect(0,0,560,132);cx.fillStyle='rgba(16,25,43,.95)';cx.beginPath();cx.roundRect?cx.roundRect(0,0,560,132,30):cx.rect(0,0,560,132);cx.fill();cx.fillStyle=hex;cx.fillRect(0,0,14,132);
      cx.fillStyle='#fff';cx.font='700 60px Inter,system-ui,sans-serif';cx.textBaseline='middle';cx.textAlign='center';cx.fillText(t,287,70);ctex.needsUpdate=true};
    const fmtD=m=>r.walk&&m<995?`${Math.round(m/10)*10} m`:`${(m/1000).toFixed(1)} km`,end=P[P.length-1];
    const ring=new THREE.Mesh(new THREE.RingGeometry(r.walk?16:30,r.walk?25:46,48),new THREE.MeshBasicMaterial({color:r.c,fog:false,side:THREE.DoubleSide,depthTest:false,transparent:true,opacity:.9}));ring.rotation.x=-Math.PI/2;ring.position.set(end.x,9,end.z);ring.renderOrder=10;
    const tg=tagSprite(r.n,`${fmtD(r.d)} · about ${Math.ceil(r.t/60)} min ${r.walk?'on foot':'by car'}`,1.25),TB=tg.userData.lbl[1];tg.position.set(end.x,r.walk?55:85,end.z);tg.renderOrder=13;
    g.add(lineC,line,lineWC,lineW,arrow,cnt,ring,tg);g.visible=false;HL.add(g);
    // u: how far along the route (0 hides it) · mode: 'go' on the way, 'done' arrived, 'over' seen from above · pop: the label coming in · rs: ring size from above
    const set=(u,mode,pop,rs)=>{g.visible=u>0;if(!g.visible)return null;u=Math.min(1,u);const mp=mode==='map',go=mode==='go'||mp,ov=mode==='over'||mp;line.visible=lineC.visible=!ov;lineW.visible=lineWC.visible=ov;{const n=Math.floor(u*SEG)*RAD*6;line.geometry.setDrawRange(0,n);lineC.geometry.setDrawRange(0,n);lineW.geometry.setDrawRange(0,mp?n:Infinity);lineWC.geometry.setDrawRange(0,mp?n:Infinity)}
      const A=curve.getPointAt(u),t=curve.getTangentAt(u);arrow.position.set(A.x,A.y+3,A.z);arrow.rotation.y=Math.atan2(-t.x,-t.z);arrow.visible=!ov;
      cnt.visible=go&&u*L>15;cnt.position.set(A.x,A.y+(r.walk?15:32),A.z);if(go)write(`${fmtD(r.d*u)} · ${Math.round(r.t*u/60)} min`);
      ring.visible=!go||mp;tg.visible=!go;ring.position.set(mp?A.x:end.x,9,mp?A.z:end.z);pop=pop===undefined?1:pop;tg.userData.lbl[1]=TB*(.55+.45*sm(pop));tg.userData.ob=sm(pop*1.6);ring.scale.setScalar((ov?rs||1:1)*(1+.14*Math.sin(performance.now()/170)));return A};
    const widen=rad=>{lineW.geometry.dispose();lineW.geometry=new THREE.TubeGeometry(curve,SEG,rad,RAD,false);lineWC.geometry.dispose();lineWC.geometry=new THREE.TubeGeometry(curve,SEG,rad*1.55,RAD,false)};
    return Object.assign(r,{P,L,curve,set,widen,hideTag:()=>{tg.visible=false}})});
  // the three amenity floors (from the tower's brochure), as glowing bands with their names
  // ---- the view names round the tower: each sits on the side of the tower that the homes carrying that view in the unit list look out from (north-east: the canal and Business Bay; south-east end: Meydan;
  // south-west: the city skyline; north-west end: the sea and Al Safa); Burj Khalifa on its true bearing ----
  tw.updateMatrixWorld(true);   // everything below that is placed from the tower's own axes needs its turn on the map applied first
  {const acc={};UNITS.forEach(u=>{if(!u.fx||!u.v)return;const a=acc[u.v]||(acc[u.v]=[0,0,0]);a[0]+=u.fx[0]+u.fx[2]*30;a[1]+=u.fx[1]+u.fx[3]*30;a[2]++});Object.keys(acc).forEach((n,k)=>{const a=acc[n],sp=tagSprite(n,null,.8,'#5fd0c5');sp.position.set(a[0]/a[2],20+(k%3)*9,a[1]/a[2]);sp.userData.pri=8;sp.userData.vw=1;sc.add(sp)})}
  // ---- a client's own unit: a gold line round the tower at its floor, and its name on the side it looks out from ----
  let GRING=null;
  if(!SAK){if(GUEST){tw.updateMatrixWorld(true);const u=GUEST.u,r=unitCam(u),y=u.f*FH+FH/2;
    const c2=new THREE.CatmullRomCurve3(ZP[ZONE(u.f)].map(p=>V3(p.x*1.03,y,-(p.y-5)*1.03-5)),true,'centripetal');GRING=new THREE.Mesh(new THREE.TubeGeometry(c2,220,.75,6,true),new THREE.MeshBasicMaterial({color:0xf7c552,fog:false}));tw.add(GRING);
    if(r){const d=r.lt.clone().sub(r.lp).setY(0).normalize(),sp=tagSprite(GUEST.A?'بيتك':'Your home',(GUEST.A?'وحدة ':'Unit ')+u.u,.8,'#f7c552');sp.position.copy(r.lp).addScaledVector(d,9).setY(y+9);sp.userData.pri=12;sp.userData.shop=1;sc.add(sp)}}}
  // ---- street names: small and quiet, only when you are close enough to need them ----
  if(!SAK){{const streetSprite=t=>{const c=document.createElement('canvas'),g=c.getContext('2d'),F='600 40px Inter,system-ui,sans-serif';g.font=F;const W=Math.ceil(g.measureText(t).width)+24;c.width=W;c.height=60;g.font=F;g.textBaseline='middle';g.lineJoin='round';g.lineWidth=7;g.strokeStyle='rgba(14,22,38,.82)';g.strokeText(t,12,31);g.fillStyle='#f4f7fb';g.fillText(t,12,31);
      const tx=new THREE.CanvasTexture(c);tx.encoding=THREE.sRGBEncoding;const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,depthTest:false,fog:false,transparent:true}));sp.renderOrder=8;sp.userData={lbl:[W/60,.6],name:t,pri:2,st:1};LBL.push(sp);return sp};
    [['Sheikh Zayed Road',265,-537],['Sheikh Zayed Road',-597,492],['Al Meydan Street',-294,269],["Al A'amal Street",991,-403],['Marasi Drive',1172,-386],['Al Mustaqbal Street',1178,-1117],['Burj Khalifa Street',1489,-1204],['Al Wasl Road',-839,-1297],['Al Hadiqa Street',-1176,-378],['Al Asayel Street',1314,1076],['First Al Khail Street',173,1039],['Al Khail Road',2067,781],['Umm Amara Street',361,-1164]].forEach(([t,x,z])=>{const sp=streetSprite(t);sp.position.set(x,9,z);CTX.add(sp)})}}
  if(!SAK){{const place=t=>{const c=document.createElement('canvas'),g=c.getContext('2d'),F='600 34px Inter,system-ui,sans-serif';g.font=F;const W=Math.ceil(g.measureText(t).width)+44;c.width=W;c.height=56;g.font=F;g.fillStyle='rgba(16,25,43,.86)';g.beginPath();g.moveTo(10,4);g.lineTo(W-10,4);g.quadraticCurveTo(W-2,4,W-2,12);g.lineTo(W-2,44);g.quadraticCurveTo(W-2,52,W-10,52);g.lineTo(10,52);g.quadraticCurveTo(2,52,2,44);g.lineTo(2,12);g.quadraticCurveTo(2,4,10,4);g.fill();g.fillStyle='#e3c48f';g.beginPath();g.arc(20,28,6,0,7);g.fill();g.fillStyle='#fff';g.textBaseline='middle';g.fillText(t,34,29);
      const tx=new THREE.CanvasTexture(c);tx.encoding=THREE.sRGBEncoding;const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,depthTest:false,fog:false,transparent:true}));sp.renderOrder=9;sp.userData={lbl:[W/56,.62],name:t,pri:5,poi:1};LBL.push(sp);return sp};
    [['World Cut Steakhouse',134,-119],['BQ French Kitchen & Bar',73,-157],['Le Patio',173,-233],['The Market',213,-234],['Fuze Caffe',221,-144],['Il Pastaio Dubai',175,-93],['Sirali',188,-120],['Made Café & Eatery',349,-152],['Motto by Made',336,-168],['Way in and out · under the bridge',118,-282,20]].forEach(([t,x,z,y])=>{const sp=place(t);sp.userData.hc=1;sp.position.set(x,y||13,z);CTX.add(sp)})}}
  // ---- the foot of the tower at street level: paving, lit shopfronts under a canopy, trees, and the two car showrooms on the Sheikh Zayed Road corners ----
  const WALKW=[],LIFTS=[];let WALKP=null,PTX=null,TWRING=null;
  if(!SAK){{const pv=new THREE.Shape(rrect(128.5,112.5,18).map(q=>V2(q.x+5.25,q.y-.25)));pv.holes.push(new THREE.Path(scl(POD,.99)));const pc=document.createElement('canvas');pc.width=pc.height=256;{const q=pc.getContext('2d'),T=['#d6d0c3','#cfc8ba','#dbd5c9','#cac3b4','#d2cbbd','#d8d1c2'];q.fillStyle='#b7af9f';q.fillRect(0,0,256,256);let h=5;for(let r=0;r<16;r++)for(let k=-1;k<8;k++){h=(h*16807)%2147483647;q.fillStyle=T[h%6];q.fillRect(k*32+(r%2?16:0)+.6,r*16+.6,30.8,14.8)}}const ptx=new THREE.CanvasTexture(pc);ptx.wrapS=ptx.wrapT=THREE.RepeatWrapping;ptx.repeat.set(1/4.8,1/4.8);ptx.encoding=THREE.sRGBEncoding;ptx.anisotropy=8;PTX=ptx;
    const pm=new THREE.Mesh(new THREE.ShapeGeometry(pv),new THREE.MeshLambertMaterial({map:ptx}));pm.rotation.x=-Math.PI/2;pm.position.y=1.02;pm.receiveShadow=true;tw.add(pm);
    const cv=document.createElement('canvas');cv.width=cv.height=256;const g=cv.getContext('2d');g.fillStyle='#19212f';g.fillRect(0,0,256,256);const gr=g.createLinearGradient(0,40,0,256);gr.addColorStop(0,'#ffe9c2');gr.addColorStop(1,'#c9a268');g.fillStyle=gr;g.fillRect(9,42,238,204);g.fillStyle='#19212f';g.fillRect(124,42,8,204);
    const stx=new THREE.CanvasTexture(cv);stx.wrapS=THREE.RepeatWrapping;stx.encoding=THREE.sRGBEncoding;const sm=new THREE.MeshLambertMaterial({map:stx,emissive:0xffe2b0,emissiveMap:stx,emissiveIntensity:.4,side:THREE.DoubleSide});
    const P=scl(POD,1.006);for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],len=a.distanceTo(b);if(len<.4)continue;const gq=new THREE.PlaneGeometry(len,5.6),uv=gq.attributes.uv;for(let k=0;k<uv.count;k++)uv.setX(k,uv.getX(k)*len/6.5);const m=new THREE.Mesh(gq,sm);m.position.set((a.x+b.x)/2,3.85,-(a.y+b.y)/2);m.rotation.y=Math.atan2(b.y-a.y,b.x-a.x);tw.add(m)}
    const cs=new THREE.Shape(scl(POD,1.05));cs.holes.push(new THREE.Path(scl(POD,.99)));const cm=new THREE.Mesh(new THREE.ExtrudeGeometry(cs,{depth:.4,bevelEnabled:false}),new THREE.MeshLambertMaterial({color:0x3a3128}));cm.rotation.x=-Math.PI/2;cm.position.y=6.85;cm.castShadow=true;tw.add(cm);
    const sign=t=>{const c=document.createElement('canvas');c.width=1024;c.height=120;const q=c.getContext('2d');q.fillStyle='#121824';q.fillRect(0,0,1024,120);q.fillStyle='#f3f5f9';q.font='600 62px Inter,system-ui,sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText(t.toUpperCase().split('').join('\u2009'),512,62);const x=new THREE.CanvasTexture(c);x.encoding=THREE.sRGBEncoding;x.anisotropy=8;return new THREE.MeshBasicMaterial({map:x})};
    const front=(w,x,z,ry,mat,h,y)=>{const gq=new THREE.PlaneGeometry(w,h);if(mat===sm){const uv=gq.attributes.uv;for(let k=0;k<uv.count;k++)uv.setX(k,uv.getX(k)*Math.round(w/6.5))}const m=new THREE.Mesh(gq,mat);m.position.set(x,y,z);m.rotation.y=ry;tw.add(m)};
    [['Bugatti',35.7,1,14.6],['Pagani',21.7,0,10.8]].forEach(([n,z,corner,ty])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(17,6.6,14),new THREE.MeshLambertMaterial({color:0x161c28}));m.position.set(48.6,4.35,z);m.castShadow=true;tw.add(m);const sg=sign(n);
      front(14,57.16,z,Math.PI/2,sm,4.9,3.55);front(10.2,57.18,z,Math.PI/2,sg,1.2,6.78);if(corner){front(17,48.6,z+7.06,0,sm,4.9,3.55);front(10.2,48.6,z+7.08,0,sg,1.2,6.78)}
      const sp=tagSprite(n,'showroom',.6);sp.position.set(60,ty,z);sp.userData.pri=9;sp.userData.shop=1;sp.userData.near=1;tw.add(sp)});
    {const sp=tagSprite('Bugatti · Pagani','showrooms',.6);sp.position.set(60,12.5,28.7);sp.userData.pri=9;sp.userData.shop=1;sp.userData.near=0;tw.add(sp)}
    const tp=[];for(let x=54;x>=-44;x-=12.25)tp.push([x,-54.2]);
    TWTREE=tp.map(([x,z])=>[x,1,z]);
    // the walk along the front of the tower: out along the kerb past the showrooms, back along the shopfronts (it never crosses a lane where cars drive)
    const pts=[[-30,43.9],[-12,43.9],[12,43.9],[36,43.9],[44,44.9],[52,45.1],[59.4,44.2],[60.8,38],[60.8,0],[60.8,-38],[59,-48.2],[48,-52.8],[10,-52.8],[-30,-52.8],[-38,-51.4],[-39.6,-49.7],[-38,-47.7],[-30,-46.8],[10,-46.8],[46,-46.8],[54.6,-44.4],[58.7,-37],[58.9,0],[58.9,30],[58.9,41],[57,44],[50,43.9],[42,43.5],[36,42.5],[20,42.3],[0,42.5],[-20,42.3],[-30,42.4],[-33,43.7]].map(q=>tw.localToWorld(new THREE.Vector3(q[0],0,q[1])));WALKP=new THREE.CatmullRomCurve3(pts,true,'centripetal');
    // ---- the main entrance, on the side that faces Al Habtoor City, as it is on the ground (satellite imagery of 2026, and the people who work there):
    //      the glazed lobby under a white free-form canopy, and in front of it one long asphalt court, about 30 m deep, that is all car park -
    //      bays against the tower's pavement, an aisle, two rows of bays either side of a kerbed strip of palms, a second aisle, trees along the far kerb.
    //      A service lane runs on round the tower (the canal side and the inland end), and the parking continues along the Sheikh Zayed Road front. ----
    {let rs=23;const rnd=()=>(rs=rs*16807%2147483647)/2147483647,cvs=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),c);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t};
      const grain=(q,w,h,n,a)=>{for(let i=0;i<n;i++){const v=70+rnd()*60|0;q.fillStyle='rgba('+v+','+(v+1)+','+(v+4)+','+a+')';q.fillRect(rnd()*w,rnd()*h,1+rnd()*1.5,1+rnd()*1.5)}};
      const tAs=cvs(256,256,q=>{q.fillStyle='#4d5055';q.fillRect(0,0,256,256);grain(q,256,256,2600,.45)});tAs.repeat.set(1/6,1/6);
      const tBay=cvs(128,256,q=>{q.fillStyle='#565a5f';q.fillRect(0,0,128,256);grain(q,128,256,1300,.4);q.fillStyle='rgba(238,236,228,.92)';q.fillRect(0,0,5,256);q.fillRect(0,0,128,5)});
      const tZeb=cvs(64,64,q=>{q.fillStyle='#4d5055';q.fillRect(0,0,64,64);q.fillStyle='rgba(240,238,230,.95)';q.fillRect(0,0,64,34)});
      const LM=o=>new THREE.MeshLambertMaterial(Object.assign({polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-5},o)),mAs=LM({map:tAs}),mBay=LM({map:tBay}),mSett=LM({map:ptx,color:0xb9b2a6}),mKerb=new THREE.MeshLambertMaterial({color:0xc4bfb3});
      // a flat piece of ground in the tower's own axes; rep = how many times the picture repeats across and along, sw = bays that run the other way
      const flat=(x0,z0,x1,z1,y,mat,rep,sw)=>{const g=new THREE.PlaneGeometry(x1-x0,z1-z0),uv=g.attributes.uv;for(let k=0;k<uv.count;k++){const u=uv.getX(k),v=uv.getY(k);if(rep)sw?uv.setXY(k,v*rep[0],u*rep[1]):uv.setXY(k,u*rep[0],v*rep[1]);else uv.setXY(k,(x0+u*(x1-x0)),(z0+(1-v)*(z1-z0)))}const m=new THREE.Mesh(g,mat);m.rotation.x=-Math.PI/2;m.position.set((x0+x1)/2,y,(z0+z1)/2);m.receiveShadow=true;tw.add(m);return m};
      const box=(w,h,d,x,y,z,mat,sh)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);if(sh!==0)m.castShadow=true;m.receiveShadow=true;tw.add(m);return m};
      const Y=1.085,BW=2.6;
      const tGr=cvs(256,256,q=>{q.fillStyle='#4a7a39';q.fillRect(0,0,256,256);for(let i=0;i<7000;i++){const g=86+rnd()*70|0;q.fillStyle='rgba('+(g*.55|0)+','+g+','+(g*.42|0)+',.55)';q.fillRect(rnd()*256,rnd()*256,1,2+rnd()*3)}});tGr.repeat.set(1/3,1/3);
      const tPl=cvs(256,256,q=>{q.fillStyle='#dcd8cf';q.fillRect(0,0,256,256);for(let r=0;r<8;r++)for(let k=0;k<8;k++){q.fillStyle=(r+k)%2?'#d2cdc2':'#e5e1d9';q.fillRect(k*32+1,r*32+1,30,30)}});tPl.repeat.set(1/2.4,1/2.4);
      const tLane=cvs(64,256,q=>{q.fillStyle='#4d5055';q.fillRect(0,0,64,256);grain(q,64,256,700,.45);q.fillStyle='rgba(236,234,226,.9)';q.fillRect(30.5,0,3,110)});
      const mLawn=LM({map:tGr}),mPath=LM({map:ptx,color:0xf2eee6}),mPlz=LM({map:tPl}),mKf=LM({color:0xcfcabf}),mLane=LM({map:tLane}),mHedge=new THREE.MeshLambertMaterial({color:0x2f5f2b});
      // flat pieces of any outline, given as [x,z] points in the tower's own axes (x towards Sheikh Zayed Road, z towards Al Habtoor City)
      const poly=(pts,y,mat,holes)=>{const sh=new THREE.Shape(pts.map(q=>V2(q[0],-q[1])));(holes||[]).forEach(h=>sh.holes.push(new THREE.Path(h.map(q=>V2(q[0],-q[1])))));const m=new THREE.Mesh(new THREE.ShapeGeometry(sh),mat);m.rotation.x=-Math.PI/2;m.position.y=y;m.receiveShadow=true;tw.add(m);return m};
      const arc=(cx,cz,r,a0,a1,n)=>{const o=[];for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*Math.PI/180;o.push([cx+Math.cos(a)*r,cz+Math.sin(a)*r])}return o},circ=(cx,cz,r)=>arc(cx,cz,r,0,352.5,47);
      const disc=(cx,cz,r,y,mat)=>poly(circ(cx,cz,r),y,mat),ring=(cx,cz,r0,r1,y,mat)=>poly(circ(cx,cz,r1),y,mat,[circ(cx,cz,r0)]);
      const inset=(P,d)=>{let A=0;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];A+=a[0]*b[1]-b[0]*a[1]}const sg=A>0?1:-1;return P.map((q,i)=>{const a=P[(i+P.length-1)%P.length],b=P[(i+1)%P.length],e1=[q[0]-a[0],q[1]-a[1]],e2=[b[0]-q[0],b[1]-q[1]],l1=Math.hypot(e1[0],e1[1])||1,l2=Math.hypot(e2[0],e2[1])||1,
        n1=[-e1[1]/l1*sg,e1[0]/l1*sg],n2=[-e2[1]/l2*sg,e2[0]/l2*sg],bx=n1[0]+n2[0],bz=n1[1]+n2[1],bl=Math.hypot(bx,bz)||1,k=d/Math.max(.35,(n1[0]*bx+n1[1]*bz)/bl);return[q[0]+bx/bl*k,q[1]+bz/bl*k]})};
      const garden=pts=>{poly(pts,1.094,mKf);poly(inset(pts,.32),1.104,mLawn)};
      // clipped hedges (a strip between two radii round a centre; angles in degrees, 0 = towards Sheikh Zayed Road, 90 = towards Al Habtoor City) and flowering shrubs
      const hedge=(pts,h)=>{const m=new THREE.Mesh(new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(q=>V2(q[0],-q[1]))),{depth:h,bevelEnabled:false}),mHedge);m.rotation.x=-Math.PI/2;m.position.y=1.1;m.castShadow=m.receiveShadow=true;tw.add(m);return m};
      const hArc=(cx,cz,r0,r1,a0,a1,h)=>{const n=Math.max(6,Math.abs(a1-a0)/6|0);return hedge(arc(cx,cz,r1,a0,a1,n).concat(arc(cx,cz,r0,a1,a0,n)),h)};
      const FL=[],GRN=[0x6aa85a,0x5c9a50,0x78b466],PUR=[0xb48cf0,0xc9a2ff,0x9c74e0,0x6aa85a],WHT=[0xffffff,0xffd0ea,0xffffff,0x78b466];
      const dots=(pts,pal,s0,s1)=>pts.forEach(q=>FL.push([q[0]+(rnd()-.5)*.5,q[1]+(rnd()-.5)*.5,s0+rnd()*(s1-s0),pal[rnd()*pal.length|0]]));
      const pal=[],shd=[];
      const ZA=44.7,ZB=49.9,ZC=55.7,ZD=60.5,ZE=61.7,ZF=66.5,ZG=72.2,XI=-64.2,XS=67.4,XM=39.6,FB=[];
      const tSd=cvs(256,256,q=>{q.fillStyle='#d9ceb6';q.fillRect(0,0,256,256);grain(q,256,256,2200,.14)});tSd.repeat.set(1/7,1/7);const mSand=LM({map:tSd}),mZeb=LM({map:tZeb});
      flat(XI,ZA,-52,ZG,1.072,mAs);flat(-52,ZA,-42.1,ZC,1.072,mAs);flat(-42.1,ZA,XM,ZG,1.072,mAs);flat(XM,ZB,XS,ZG,1.072,mAs);      // the court, in asphalt (the pavement in front of the showroom stays pavement); the boulevard of Al Habtoor City starts at the lane in front of the tower's inland end: its street at x -63.3 to -52.2, its wide pavement at x -52 to -42.1, from z 54.6 outwards
      flat(-24,ZA,18,ZB,Y,mSett);flat(-2,ZB,2,ZC,Y+.006,mZeb,[1,6]);   // the drop-off under the canopy, in setts, and the crossing from the doors to the cars
      // a row of bays: n bays from x0, between z0 and z1, the cars nose in towards the tower (-1) or away from it (1); about three bays in four are taken
      const row=(x0,n,z0,z1,nose)=>{flat(x0,z0,x0+n*BW,z1,Y+.004,mBay,[n,nose<0?1:-1]);for(let i=0;i<n;i++)if(i%11!==6&&rnd()<.76)FB.push([x0+(i+.5)*BW+(rnd()-.5)*.16,(z0+z1)/2+(rnd()-.5)*.3,(nose<0?1:-1)*Math.PI/2+(rnd()-.5)*.05])};
      row(-42.6,7,ZA,ZB,-1);row(18.2,8,ZA,ZB,-1);row(-41.6,36,ZC,ZD,1);row(-41.6,36,ZE,ZF,-1);   // every row stops short of the boulevard and of the crossing that leads to it
      // the first metres of the boulevard, from the lane in front of the tower outwards: its street, the narrow pavement on the residences' side and the wide one on the hotels' side, with their kerbs
      flat(-52,ZC,-42.1,ZG+4.2,1.078,mPath);flat(-66.7,ZC,-63.6,ZG+4.2,1.078,mPath);[-52.15,-63.45].forEach(x=>box(.3,.16,ZG+4.2-ZC,x,1.14,(ZG+4.2+ZC)/2,mKerb,0));flat(-63.3,ZG,-52.3,ZG+4.2,1.066,mAs);
      flat(-49.35,ZB,-45.35,ZC,Y+.006,mZeb,[1,6]);   // the crossing from the tower's pavement over the lane to the boulevard's wide pavement
      // the kerbed strip between the two middle rows: a palm every third bay, a lamp post between the palms
      box(94.4,.2,ZE-ZD,5.4,1.17,(ZD+ZE)/2,mKerb);for(let x=-39;x<=47;x+=7.8)pal.push([x,1.25,(ZD+ZE)/2]);
      {const LP=[];for(let x=-27.3;x<=43;x+=15.6)LP.push(x);const M=new THREE.Matrix4(),mPole=new THREE.MeshLambertMaterial({color:0x2c2f34}),mHead=new THREE.MeshLambertMaterial({color:0x4a4336,emissive:0xfff0c8,emissiveIntensity:.15});NIGHTM.push([mHead,.15,1.6]);
        const pole=new THREE.InstancedMesh(mergeG([new THREE.CylinderGeometry(.07,.1,8.3,6).translate(0,4.15,0),new THREE.BoxGeometry(.1,.1,3.4).translate(0,8.3,0)]),mPole,LP.length),head=new THREE.InstancedMesh(mergeG([new THREE.BoxGeometry(.42,.09,.9).translate(0,8.22,-1.45),new THREE.BoxGeometry(.42,.09,.9).translate(0,8.22,1.45)]),mHead,LP.length);
        LP.forEach((x,i)=>{M.makeTranslation(x,1.25,(ZD+ZE)/2);pole.setMatrixAt(i,M);head.setMatrixAt(i,M)});pole.castShadow=true;pole.frustumCulled=head.frustumCulled=false;tw.add(pole,head)}
      // the far kerb with its verge and shade trees, the kerb round the inland end, and the open sandy ground beyond, as far as the hotels' garden
      box(XS+41.9,.18,.4,(XS-41.9)/2,1.15,ZG+.2,mKerb);flat(-41.9,ZG+.4,XS,ZG+4.2,1.09,mPath);for(let x=-39;x<=62;x+=9.5)shd.push([x,1.1,ZG+2.3]);flat(-42.7,ZG+4.2,56,125.2,1.066,mSand);
      [-22.4,19.6].forEach(x=>pal.push([x,1.1,43.4]));
      // the service lane round the tower: along the canal side and across the inland end, joining the court to the street in front (both are on OpenStreetMap)
      flat(-71,-63.2,67.4,-56.6,1.072,mAs);flat(67.4,-63.2,75.9,-60,1.072,mAs);flat(-71,-56.6,XI,ZG,1.072,mAs);
      // the way the cars go round: up the street, right into the court past the doors, right again at the inland end, back along the canal side (always the same way round, so no two ever meet)
      {const R=6.5,C=[[71.65,-59.9],[71.65,52.8],[-67.6,52.8],[-67.6,-59.9]],o=[];C.forEach((c,i)=>{const a=C[(i+3)%4],b=C[(i+1)%4],u1=[Math.sign(c[0]-a[0]),Math.sign(c[1]-a[1])],u2=[Math.sign(b[0]-c[0]),Math.sign(b[1]-c[1])];
          for(let k=0;k<=6;k++){const t=k/6,w=1-t,x=w*w*(c[0]-u1[0]*R)+2*w*t*c[0]+t*t*(c[0]+u2[0]*R),z=w*w*(c[1]-u1[1]*R)+2*w*t*c[1]+t*t*(c[1]+u2[1]*R);o.push([x,z])}
          const n=Math.max(1,Math.round((Math.abs(b[0]-c[0])+Math.abs(b[1]-c[1])-2*R)/12));for(let k=1;k<n;k++)o.push([c[0]+u2[0]*(R+(Math.abs(b[0]-c[0])+Math.abs(b[1]-c[1])-2*R)*k/n),c[1]+u2[1]*(R+(Math.abs(b[0]-c[0])+Math.abs(b[1]-c[1])-2*R)*k/n)])});
        o.push(o[0]);TWRING=o.flatMap(q=>{const v=tw.localToWorld(new THREE.Vector3(q[0],0,q[1]));return[v.x,v.z]})}
      // parking, as on the master plan: a row of bays against the tower's pavement and a row across the lane, along the whole Sheikh Zayed Road front and on past the corner
      const Z1=-37,N1=30,Z2=-40,N2=54;flat(67.4,-60,75.9,56,1.072,mLane,[1,116/12]);flat(62.4,Z1,67.4,Z1+N1*BW,Y,mBay,[N1,-1],1);flat(75.9,Z2,80.9,Z2+N2*BW,Y+.006,mBay,[N2,1],1);
      {const CC=[0xf4f4f2,0xf4f4f2,0xe9e9e6,0x17181a,0x1c1d20,0x8e9196,0x5c6068,0x6e1a1c,0x1b2a48,0xb9b4a6],pm=paintMat();pm.emissiveIntensity=.04;const cars={sedan:[],suv:[],royal:[],exec:[],gt:[],cab:[],sport:[],lsuv:[]},M=new THREE.Matrix4(),Q=new THREE.Quaternion(),S=new THREE.Vector3(1,1,1),P=new THREE.Vector3(),AX=new THREE.Vector3(0,1,0);
        const park=(x,z,ry)=>cars[carKind(rnd(),1)].push([x,z,ry+(rnd()-.5)*.05]);
        for(let i=0;i<N1;i++){if(i%9===4)continue;if(rnd()<.72)park(64.9,Z1+(i+.5)*BW+(rnd()-.5)*.2,Math.PI)}
        for(let i=0;i<N2;i++){if(i%8===6)continue;if(rnd()<.62)park(78.4,Z2+(i+.5)*BW+(rnd()-.5)*.2,0)}
        FB.forEach(q=>cars[carKind(rnd(),1)].push(q));
        Object.entries(cars).forEach(([k,a],kk)=>{if(!a.length)return;const m=new THREE.InstancedMesh(VEH[k],pm,a.length),c=new THREE.Color();a.forEach((q,i)=>{M.compose(P.set(q[0],Y,q[1]),Q.setFromAxisAngle(AX,q[2]),S);m.setMatrixAt(i,M);m.setColorAt(i,c.setHex((CARCOL[k]||CC)[(i*7+kk*3)%(CARCOL[k]||CC).length]))});m.castShadow=true;m.frustumCulled=false;tw.add(m)})}
      for(let z=-36;z<=100;z+=15.6)pal.push([82.6,1.1,z]);pal.push([64.9,1.1,Z1-1.7]);
      TWTREE=TWTREE.concat(pal);TWSH=shd
      // the lobby: tall glazing in bronze frames between stone piers, revolving doors in the middle
      const tLob=cvs(1024,256,q=>{q.fillStyle='#2a2119';q.fillRect(0,0,1024,256);for(let k=0;k<10;k++){const x=k*102.4+5,g=q.createLinearGradient(0,10,0,250);g.addColorStop(0,'#5d4a2e');g.addColorStop(.45,'#e9c98f');g.addColorStop(1,'#fff0cf');q.fillStyle=g;q.fillRect(x,12,92.4,238);q.fillStyle='rgba(42,33,25,.9)';q.fillRect(x,92,92.4,4);q.fillRect(x+44.2,96,4,154)}
        q.fillStyle='#17120d';q.fillRect(460,120,104,136);const g=q.createLinearGradient(0,128,0,256);g.addColorStop(0,'#f6e3b8');g.addColorStop(1,'#fff6df');q.fillStyle=g;q.fillRect(468,128,88,128);q.fillStyle='#17120d';q.fillRect(510,128,4,128)});
      {const m=new THREE.Mesh(new THREE.PlaneGeometry(30,7.2),new THREE.MeshLambertMaterial({map:tLob,emissive:0xffe2b0,emissiveMap:tLob,emissiveIntensity:.5}));m.position.set(0,1.05+3.6,41.06);tw.add(m);NIGHTM.push([m.material,.5,1.25])}
      const mStone=new THREE.MeshLambertMaterial({color:0xd9cfbb}),mBronze=new THREE.MeshLambertMaterial({color:0x1d1b1a});[-15.7,15.7].forEach(x=>box(1.4,7.5,1.3,x,1.05+3.75,41.2,mStone));
      // the canopy over the drop-off: a white free-form roof - a full round lobe in front of the doors that tapers away along the tower towards the inland end
      // (its outline is the one on the satellite image), on slim white columns, with a lit soffit; the tower's name is on the wall above the doors
      {const K=[[16.2,40.3],[17.6,44.2],[16.6,49.2],[13.2,53.8],[8.2,56.8],[2.6,57.2],[-2.4,55.2],[-6,51.2],[-8.2,47.6],[-10.6,45.3],[-14,43.9],[-18,42.9],[-21.4,41.8],[-22.4,40.3]];
        const O=new THREE.CatmullRomCurve3(K.map(q=>new THREE.Vector3(q[0],0,q[1])),false,'centripetal').getPoints(72).map(p=>V2(p.x,-p.z)),sh=new THREE.Shape(O);
        const top=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.46,bevelEnabled:true,bevelThickness:.12,bevelSize:.2,bevelSegments:2,curveSegments:4}),new THREE.MeshPhongMaterial({color:0xf5f4f0,shininess:30,specular:0x444444}));top.rotation.x=-Math.PI/2;top.position.y=8.55;top.castShadow=true;tw.add(top);
        const tS=cvs(128,128,q=>{q.fillStyle='#e9e6df';q.fillRect(0,0,128,128);for(let i=0;i<2;i++)for(let j=0;j<2;j++){const g=q.createRadialGradient(32+i*64,32+j*64,0,32+i*64,32+j*64,17);g.addColorStop(0,'#fffaf0');g.addColorStop(.4,'#ffe9c0');g.addColorStop(1,'rgba(233,230,223,0)');q.fillStyle=g;q.fillRect(i*64,j*64,64,64)}});tS.repeat.set(1/5,1/5);
        const mS=new THREE.MeshLambertMaterial({map:tS,emissive:0xffe9c4,emissiveMap:tS,emissiveIntensity:.45,side:THREE.DoubleSide}),so=new THREE.Mesh(new THREE.ShapeGeometry(sh,4),mS);so.rotation.x=-Math.PI/2;so.position.y=8.4;tw.add(so);NIGHTM.push([mS,.45,1.5]);
        const mW=new THREE.MeshPhongMaterial({color:0xf2f1ec,shininess:40});[[13,51.6],[5.6,54.8],[-3.4,52],[-9.4,46.3]].forEach(q=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(.19,.26,7.4,12),mW);c.position.set(q[0],1.05+3.7,q[1]);c.castShadow=true;tw.add(c)});
        const tN=cvs(1024,64,q=>{q.fillStyle='#2b2622';q.fillRect(0,0,1024,64);q.fillStyle='#e3c282';q.font='600 44px Georgia,"Times New Roman",serif';q.textAlign='center';q.textBaseline='middle';try{q.letterSpacing='12px'}catch(e){}q.fillText('AL HABTOOR TOWER',512,34)}),n1=new THREE.Mesh(new THREE.PlaneGeometry(13.6,.85),new THREE.MeshBasicMaterial({map:tN}));n1.position.set(0,10.6,40.72);tw.add(n1)}
      {const sp=tagSprite('Main entrance','lobby · drop-off · parking',.62);sp.position.set(0,14.5,50);sp.userData.pri=9;sp.userData.shop=1;sp.userData.near=0;tw.add(sp)}}
    // ---- the walkway along the tower's side of the bridge (the way across the canal on foot), with a glass lift and stairs at each end ----
    const conc=new THREE.MeshLambertMaterial({color:0xcfcabd}),steel=new THREE.MeshLambertMaterial({color:0x3b4048}),glass=new THREE.MeshPhongMaterial({color:0xa8cbdb,transparent:true,opacity:.24,shininess:120,specular:0xffffff,envMap:ENV,reflectivity:.5,combine:THREE.MixOperation,side:THREE.DoubleSide,depthWrite:false}),
      lampM=new THREE.MeshLambertMaterial({color:0x4a4336,emissive:0xfff0c8,emissiveIntensity:.2});NIGHTM.push([lampM,.2,1.6]);
    const secs=[];for(let t=146;t<=412.01;t+=19)secs.push([...SZF.P(t,0),FPY,t]);const box=(pr,m)=>{const o=new THREE.Mesh(sweep(secs,()=>pr,1),m);o.castShadow=o.receiveShadow=true;CTX.add(o);return o};
    box([[-22.7,0,-22.7],[-17.05,0,-17.05],[-17.05,-.55,0],[-22.7,-.55,0],[-22.7,0,0]],new THREE.MeshLambertMaterial({map:ptx}));box([[-22.78,1.22,0],[-22.6,1.22,0],[-22.6,1.14,0],[-22.78,1.14,0],[-22.78,1.22,0]],steel);box([[-22.72,1.14,0],[-22.66,1.14,0],[-22.66,.05,0],[-22.72,.05,0],[-22.72,1.14,0]],glass).castShadow=false;box([[-17.12,1.75,0],[-17.06,1.75,0],[-17.06,.7,0],[-17.12,.7,0],[-17.12,1.75,0]],glass).castShadow=false;
    {const n=Math.floor(266/2.6),pm=new THREE.InstancedMesh(new THREE.BoxGeometry(.07,1.2,.07),steel,n),M=new THREE.Matrix4();for(let i=0;i<n;i++){const q=SZF.P(146+i*2.6,-22.69);pm.setMatrixAt(i,M.makeTranslation(q[0],FPY+.6,q[1]))}pm.frustumCulled=false;CTX.add(pm)}
    const ry=Math.atan2(-SZF.u[1],SZF.u[0]),H=FPY-1.02,put=(g,t,lat)=>{const q=SZF.P(t,lat);g.position.set(q[0],0,q[1]);g.rotation.y=ry;CTX.add(g);return g},mesh=(g,geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o};
    // a lift: a steel frame glazed all round, a glass car with a lit ceiling and sliding doors on both sides (in from the street side, out onto the walkway)
    const mkLift=t=>{const g=put(new THREE.Group(),t,-25.2),top=FPY+3.2;[[-1.4,-1.4],[1.4,-1.4],[-1.4,1.4],[1.4,1.4]].forEach(q=>mesh(g,new THREE.BoxGeometry(.18,top-.9,.18),steel,q[0],(top+.9)/2,q[1]).castShadow=true);
      [-1.4,1.4].forEach(x=>mesh(g,new THREE.BoxGeometry(.05,top-1,2.6),glass,x,(top+1)/2,0));mesh(g,new THREE.BoxGeometry(2.6,H-2.5,.05),glass,0,1.02+2.5+(H-2.5)/2,1.4);mesh(g,new THREE.BoxGeometry(2.6,H-.2,.05),glass,0,1.02+(H-.2)/2,-1.4);mesh(g,new THREE.BoxGeometry(3.2,.3,3.2),steel,0,top+.15,0).castShadow=true;
      [[1.02+2.45,1.4],[FPY+2.45,-1.4],[FPY-.12,-1.4]].forEach(q=>mesh(g,new THREE.BoxGeometry(2.8,.16,.2),steel,0,q[0],q[1]));
      const cab=new THREE.Group();cab.position.y=1.02;g.add(cab);mesh(cab,new THREE.BoxGeometry(2.4,.12,2.5),steel,0,.04,0);mesh(cab,new THREE.BoxGeometry(2.4,.1,2.5),steel,0,2.5,0);mesh(cab,new THREE.BoxGeometry(1.8,.04,1.9),lampM,0,2.44,0);[-1.2,1.2].forEach(x=>mesh(cab,new THREE.BoxGeometry(.04,2.4,2.4),glass,x,1.3,0));
      const doors=[];[1.27,-1.27].forEach(z=>[-1,1].forEach(sd=>{const d=mesh(cab,new THREE.BoxGeometry(1.02,2.3,.04),glass,sd*.5,1.25,z);d.userData.sd=sd;doors.push(d)}));
      const L={g,cab,y0:1.02,H,door:v=>doors.forEach(d=>{d.scale.x=1-.86*v;d.position.x=d.userData.sd*(.5+.43*v)})};L.door(1);LIFTS.push(L);
      // the landing between the lift, the stairs and the walkway
      const sd=t<300?1:-1;mesh(g,new THREE.BoxGeometry(4.2,.5,4.2),conc,sd*3.5,FPY-.25,-.6).castShadow=true;mesh(g,new THREE.BoxGeometry(2.8,.5,1.3),conc,0,FPY-.25,-2.05);mesh(g,new THREE.BoxGeometry(2.6,3.1,.05),glass,0,FPY+1.6,1.4);
      [[sd*5.55,-.6,.07,4.2],[sd*3.5,1.47,4.2,.07]].forEach(q=>mesh(g,new THREE.BoxGeometry(q[2],1.15,q[3]),glass,q[0],FPY+.6,q[1]))};
    mkLift(150);mkLift(404);
    // the walkway ends at the second lift: a glass rail across its end
    {const g=put(new THREE.Group(),412,-19.9);mesh(g,new THREE.BoxGeometry(.06,1.1,5.6),glass,0,FPY+.6,0);mesh(g,new THREE.BoxGeometry(.09,.08,5.65),steel,0,FPY+1.18,0)}
    // the stairs beside each lift: two flights with a landing, down towards the canal
    const mkStair=(t,dir)=>{const g=put(new THREE.Group(),t,-24.9),gs=[];for(let i=0;i<58;i++)gs.push(new THREE.BoxGeometry(.3,.17,2.1).translate(dir*(i*.29+(i>=29?1.7:0)+.15),FPY-(i+1)*.17+.085,0));
      gs.push(new THREE.BoxGeometry(1.7,.17,2.1).translate(dir*(29*.29+.85),FPY-29*.17-.085,0));const st=new THREE.Mesh(mergeG(gs),conc);st.castShadow=st.receiveShadow=true;g.add(st);
      const len=Math.hypot(8.41,4.93),an=Math.atan2(4.93,8.41);[0,1].forEach(f=>[-1.05,1.05].forEach(z=>{const r=mesh(g,new THREE.BoxGeometry(len,.06,.06),steel,dir*(4.2+f*10.11),FPY-2.46-f*4.93+1.0,z);r.rotation.z=-dir*an;const k=mesh(g,new THREE.BoxGeometry(len,.5,.05),conc,dir*(4.2+f*10.11),FPY-2.46-f*4.93-.2,z);k.rotation.z=-dir*an}))};
    mkStair(155.3,1);mkStair(398.7,-1)}}
  // ---- street lamps: tall double-armed ones down the middle of Sheikh Zayed Road, shorter ones along the pavements and the walkway; at night the lamp heads light up and each has a soft glow ----
  const HALO=[];let GLOWP=null;
  const LAMP=(()=>{const lm=paintMat();NIGHTM.push([lm,0,2.4]);const DK=[.2,.21,.23],LT=[1,.93,.76],ry=Math.atan2(-SZF.u[1],SZF.u[0]),M=new THREE.Matrix4(),R=new THREE.Matrix4().makeRotationY(ry);
    const tall=VEH.join([VEH.part(new THREE.CylinderGeometry(.11,.17,12.6,8).translate(0,6.3,0),DK,0),...[-1,1].flatMap(sd=>[VEH.part(new THREE.BoxGeometry(.12,.1,2.7).translate(0,12.5,sd*1.4),DK,0),VEH.part(new THREE.BoxGeometry(.38,.14,.95).translate(0,12.42,sd*2.5),LT,0,1)])]),
      low=VEH.join([VEH.part(new THREE.CylinderGeometry(.06,.085,5,6).translate(0,2.5,0),DK,0),VEH.part(new THREE.CylinderGeometry(.34,.2,.16,10).translate(0,5.06,0),DK,0),VEH.part(new THREE.CylinderGeometry(.3,.3,.05,10).translate(0,4.96,0),LT,0,1)]);
    return{add:(kind,pts)=>{if(!pts.length)return;const m=new THREE.InstancedMesh(kind==='tall'?tall:low,lm,pts.length);pts.forEach((q,i)=>{m.setMatrixAt(i,M.copy(R).setPosition(q[0],q[1],q[2]));if(kind==='tall')[-1,1].forEach(sd=>HALO.push(q[0]-SZF.w[0]*sd*2.5,q[1]+12.3,q[2]-SZF.w[1]*sd*2.5));else HALO.push(q[0],q[1]+4.95,q[2])});m.frustumCulled=false;CTX.add(m)},
      glow:()=>{if(GLOWP||!HALO.length)return;const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d'),g=q.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,236,190,1)');g.addColorStop(.25,'rgba(255,214,150,.55)');g.addColorStop(1,'rgba(255,200,120,0)');q.fillStyle=g;q.fillRect(0,0,64,64);
        const bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.Float32BufferAttribute(HALO,3));GLOWP=new THREE.Points(bg,new THREE.PointsMaterial({map:new THREE.CanvasTexture(c),size:9,sizeAttenuation:true,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));GLOWP.frustumCulled=false;GLOWP.visible=false;CTX.add(GLOWP)}}})();
  if(!SAK){{const L=(t,lat,y)=>{const q=SZF.P(t,lat);return[q[0],y,q[1]]},a=[],b=[];for(let t=-980;t<=1380;t+=46)a.push(L(t,18.9,1.08+SZF.H(t)+.2));LAMP.add('tall',a);
    for(let t=152;t<=408;t+=23.3)b.push(L(t,-22.4,FPY));for(let t=-55;t<=140;t+=27.8)b.push(L(t,-60.9,1.06));for(let t=452;t<=972;t+=32.5)b.push(L(t,-46.6,1.02));for(let z=-48;z<=50;z+=24.5)b.push(L(z-125.8,-62.1,1.02));LAMP.add('low',b);
    // zebra crossings where the ways on foot cross a street
    const zc=document.createElement('canvas');zc.width=64;zc.height=8;{const q=zc.getContext('2d');q.fillStyle='rgba(240,238,230,.92)';q.fillRect(0,0,34,8)}const zt=new THREE.CanvasTexture(zc);zt.wrapS=THREE.RepeatWrapping;zt.encoding=THREE.sRGBEncoding;
    [[[151.6,-60.3],[151.6,-48.3],4],[[1006,-46],[1018,-46],3.6]].forEach(([p0,p1,w])=>{const A=SZF.P(p0[0],p0[1]),B=SZF.P(p1[0],p1[1]),len=Math.hypot(B[0]-A[0],B[1]-A[1]),t2=zt.clone();t2.needsUpdate=true;t2.repeat.set(len,1);
      const m=new THREE.Mesh(new THREE.PlaneGeometry(len,w),new THREE.MeshBasicMaterial({map:t2,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-6})),g=new THREE.Group();m.rotation.x=-Math.PI/2;g.add(m);g.position.set((A[0]+B[0])/2,1.13,(A[1]+B[1])/2);g.rotation.y=Math.atan2(-(B[1]-A[1]),B[0]-A[0]);g.renderOrder=3;m.renderOrder=3;CTX.add(g)})
    // the street in front of Al Habtoor City as someone on foot sees it: a sharp road, kerbs, paving and lawn laid over the drawn site plan and the map (street level only; from the air the plan itself shows)
    {STREET=new THREE.Group();STREET.visible=false;CTX.add(STREET);let h=11;const rnd=()=>(h=h*16807%2147483647)/2147483647;
      const cv=(w,fn)=>{const c=document.createElement('canvas');c.width=c.height=w;fn(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t};
      const road=cv(512,q=>{q.fillStyle='#3a3d42';q.fillRect(0,0,512,512);for(let i=0;i<9000;i++){const v=40+rnd()*34|0;q.fillStyle='rgba('+(v+8)+','+(v+9)+','+(v+12)+',.5)';q.fillRect(rnd()*512,rnd()*512,1+rnd()*1.6,1+rnd()*1.6)}
        const X=m=>m/13.1*512;q.fillStyle='rgba(236,234,226,.9)';q.fillRect(X(.35),0,X(.12),512);q.fillRect(X(12.63),0,X(.12),512);q.fillRect(X(6.49),0,X(.12),128)});road.repeat.set(1/13.1,1/12);
      const asph=cv(256,q=>{q.fillStyle='#3a3d42';q.fillRect(0,0,256,256);for(let i=0;i<2600;i++){const v=40+rnd()*34|0;q.fillStyle='rgba('+(v+8)+','+(v+9)+','+(v+12)+',.5)';q.fillRect(rnd()*256,rnd()*256,1+rnd()*1.6,1+rnd()*1.6)}});asph.repeat.set(1/6,1/6);
      const grass=cv(256,q=>{q.fillStyle='#4c7b3a';q.fillRect(0,0,256,256);for(let i=0;i<7000;i++){const g=88+rnd()*70|0;q.fillStyle='rgba('+(g*.55|0)+','+g+','+(g*.42|0)+',.55)';q.fillRect(rnd()*256,rnd()*256,1,2+rnd()*3)}});grass.repeat.set(1/3,1/3);
      const L=o=>new THREE.MeshLambertMaterial(Object.assign({side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-5},o));
      const strip=(t0,t1,a,b,y,mat,u0)=>{const m=new THREE.Mesh(sweep([[...SZF.P(t0,0),y],[...SZF.P(t1,0),y]],()=>[[a,0,u0===undefined?a:u0],[b,0,u0===undefined?b:u0+(b-a)]],1),mat);m.receiveShadow=true;STREET.add(m);return m};
      const pav=L({map:PTX});
      strip(-70.5,212,-61.3,-48.2,1.075,L({map:road}),0);           // the street
      strip(-49.4,212,-70,-61.6,1.085,pav);strip(-25.4,138,-47.9,-44.6,1.085,pav);   // its pavements
      strip(138,190,-47.9,-23,1.085,pav);strip(173,187,-23,12,1.085,pav);strip(173,228,12,26,1.085,pav);   // the foot of the lift and the stairs, then under the bridge towards the canal
      strip(440,1003.5,-47.7,-41.7,1.085,pav);strip(1019.5,1040,-47.7,-41.7,1.085,pav);strip(1040,1078,-58,-37.5,1.085,pav);strip(398,440,-47.7,-23,1.085,pav);   // north bank: the pavement beside the metro line, and the square at the station entrance
      {const r2=road.clone();r2.needsUpdate=true;r2.repeat.set(1/8,1/12);STW.push(strip(469,959,-56,-48,1.075,L({map:r2}),0),strip(1003.5,1019.5,-62,-36,1.075,L({map:asph})))}   // the street on the north bank, and the slip road the way crosses
      strip(13,45,-86,-70,1.082,pav);                    // the lawn at the corner of Al Habtoor City
      const kerb=new THREE.MeshLambertMaterial({color:0xbdb8ad});[[-61.6,-61.3,-49.4,212],[-48.2,-47.9,-25.4,212],[-48,-47.7,469,959]].forEach(([a,b,ta,tb])=>{const m=new THREE.Mesh(sweep([[...SZF.P(ta,0),1.06],[...SZF.P(tb,0),1.06]],()=>[[a,0,0],[a,.16,.16],[b,.16,.46],[b,0,.62]],1),kerb);m.castShadow=m.receiveShadow=true;STREET.add(m);if(ta>400)STW.push(m)});STREET.userData={road,asph,grass,pav,L}}}}
  // ---- street level: walk round the foot of the tower, to the canal or to the metro; drag to look around ----
  let WALK=null,wdrag=null;
  const wpath=a=>{const c=new THREE.CatmullRomCurve3(a.map(q=>new THREE.Vector3(q[0],0,q[1])),false,'centripetal');c.arcLengthDivisions=Math.max(600,a.length*60);return c};
  const WALKS={tower:{c:(()=>{const p=prs(SITE.land.walk);p.push(p[0]);return wpath(p)})(),loop:1,m:2,n:'Round the gardens',t:'Through the gardens: past the plaza and the pond, the round pools and the pavilion'},
    beach:{c:wpath(prs(SITE.land.walk2)),m:2,n:'To the beach pools',t:'From the round pools, through the garden, to the water between Bina and Daya',end:'You are at the edge of the beach pools'},
    lagoon:{c:wpath(prs(SITE.land.trackline)),m:4,n:'Along the lagoon',t:'On the running track, from the courts along the whole lagoon side',end:'You are at the end of the running track'}};
  // how high the walker stands at a point of a way: on the raised Al Habtoor City deck, on a footbridge, or on the ground
  const wup=P=>0;
  Object.values(WALKS).forEach(w=>{w.L=w.c.getLength();if(w.loop)return;if(w===WALKS.metro){const at=q=>{let b=0,bd=1e18;for(let i=0;i<=6000;i++){const P=w.c.getPointAt(i/6000),d=(P.x-q[0])*(P.x-q[0])+(P.z-q[1])*(P.z-q[1]);if(d<bd){bd=d;b=i/6000}}return b*w.L};w.lv={a:at(WAYS.LIFT[0]),b:at(WAYS.LIFT[1]),h:FPY-1.02}}
    const n=Math.ceil(w.L/3),pts=[];for(let i=0;i<=n;i++){const P=w.c.getPointAt(i/n),sq=i/n*w.L;const up=w.lv&&sq>w.lv.a&&sq<w.lv.b;pts.push(new THREE.Vector3(P.x,1.25+(up?w.lv.h:wup(P)),P.z))}
    w.line=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),n,.14,5,false),new THREE.MeshBasicMaterial({color:0xf7c552,transparent:true,opacity:.8,fog:false}));w.line.visible=false;sc.add(w.line)});
  // the trees are planted once the ways on foot are known, so that none stands in the middle of a way
  if(!SAK){{const way=[],v=new THREE.Vector3();Object.values(WALKS).forEach(w=>{const n=Math.ceil(w.L/2);for(let i=0;i<=n;i++){const P=w.c.getPointAt(i/n);way.push(P.x,P.z)}});
    const free=(par,d)=>p=>{v.set(p[0],p[1],p[2]);par.localToWorld(v);for(let i=0;i<way.length;i+=2)if(Math.hypot(way[i]-v.x,way[i+1]-v.z)<d)return false;return true};
    // (Al Habtoor City arrives with the surroundings, which can be after this point: its trees are planted when both are there)
    PLANT=()=>{if(TWTREE){TREES.plant(tw,TWTREE.filter(free(tw,2.6)),'palm',.8,1.02);TWTREE=null}if(TWSH){TREES.plant(tw,TWSH.filter(free(tw,3)),'shade',.8,1.08);TWSH=null}if(HCTREE&&HCTREE.g.parent){const g=HCTREE.g;g.updateMatrixWorld(true);TREES.plant(g,HCTREE.palm.filter(free(g,3.4)),'palm',.9,1.18);TREES.plant(g,HCTREE.shade.filter(free(g,4.2)),'shade',.85,1.2);HCTREE=null}if(PRTREE){TREES.plant(CTX,PRTREE.filter(free(CTX,3)),'palm',.8,1.05);PRTREE=null}};PLANT()}}
  const WSP=[1,2,4,8,16,32],wtime=sec=>sec<60?Math.round(sec)+' s':Math.floor(sec/60)+' min'+(Math.round(sec%60/10)*10%60?' '+Math.round(sec%60/10)*10%60+' s':'');
  // ---- real 360° photos: each one is a point that opens from the walk or from above (the list fills up as the photos arrive) ----
  const PANOS=[],PSP=[];
  PANOS.forEach(p=>{const sp=tagSprite('360° · '+p.n,'real photo',.62,'#7fd4ff');sp.position.set(p.at[0],p.at[1],p.at[2]);sp.userData.pri=10;sp.userData.shop=1;sp.userData.pano=p;sc.add(sp);PSP.push(sp)});
  function openPano(p){if(WALK)WALK.stop=true;const o=document.createElement('div');o.className='pano';o.innerHTML=`<canvas></canvas><b>${esc(p.n)}</b><span>Real photo · drag to look around</span><button>✕ Close</button>`;document.body.appendChild(o);
    const cv=o.querySelector('canvas'),r=new THREE.WebGLRenderer({canvas:cv,antialias:true}),s=new THREE.Scene(),c=new THREE.PerspectiveCamera(70,1,.1,400);c.rotation.order='YXZ';r.outputEncoding=THREE.sRGBEncoding;
    let yaw=0,pit=0,base=0,arc=2*Math.PI,vh=Math.PI/2,dg=null,raf=0,dirty=true,f0=70;
    const fit=()=>{const w=o.clientWidth||1,h=o.clientHeight||1;r.setPixelRatio(Math.min(2,devicePixelRatio||1));r.setSize(w,h,false);c.aspect=w/h;c.fov=Math.min(f0,vh*2*180/Math.PI*.98);c.updateProjectionMatrix();dirty=true};
    const clampv=()=>{const vf=c.fov*Math.PI/360,hf=Math.atan(Math.tan(vf)*c.aspect),py=Math.max(0,vh-vf),yy=arc>6.2?1e9:Math.max(0,arc/2-hf);pit=Math.max(-py,Math.min(py,pit));yaw=Math.max(-yy,Math.min(yy,yaw))};
    new THREE.TextureLoader().load(p.f,tx=>{tx.encoding=THREE.sRGBEncoding;const ar=tx.image.width/tx.image.height;let g;
      if(ar<2.6&&!p.deg){g=new THREE.SphereGeometry(100,72,48);vh=Math.PI/2;base=Math.PI/2}
      else{arc=Math.min(360,p.deg||(ar>5.2?360:180))*Math.PI/180;const h=100*arc/ar;g=new THREE.CylinderGeometry(100,100,h,96,1,true,Math.PI-arc/2,arc);vh=Math.atan(h/200)}
      g.scale(-1,1,1);s.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:tx,side:THREE.DoubleSide})));fit()},undefined,()=>{o.querySelector('span').textContent='This photo could not be loaded.'});
    const draw=()=>{raf=requestAnimationFrame(draw);if(!dirty)return;dirty=false;clampv();c.rotation.set(pit,base+(p.yaw||0)+yaw,0);r.render(s,c)};
    cv.addEventListener('pointerdown',e=>{dg=[e.clientX,e.clientY,yaw,pit];try{cv.setPointerCapture(e.pointerId)}catch(x){}});
    cv.addEventListener('pointermove',e=>{if(!dg)return;const k=c.fov/70*.0045;yaw=dg[2]+(e.clientX-dg[0])*k;pit=dg[3]+(e.clientY-dg[1])*k;dirty=true});
    cv.addEventListener('pointerup',()=>{dg=null});cv.addEventListener('wheel',e=>{e.preventDefault();f0=Math.max(30,Math.min(85,f0+Math.sign(e.deltaY)*4));fit()},{passive:false});
    const close=()=>{cancelAnimationFrame(raf);removeEventListener('resize',fit);s.traverse(m=>{if(m.geometry){m.geometry.dispose();if(m.material.map)m.material.map.dispose();m.material.dispose()}});r.dispose();try{r.forceContextLoss()}catch(x){}o.remove()};
    o.querySelector('button').onclick=close;addEventListener('resize',fit);fit();draw()}
  const walkHide=h=>{if(STREET)STREET.visible=!!h;STW.forEach(m=>m.visible=true);STV=null};let STV=false;
  const walkInfo=m=>{if(WALK.k==='free'){freeInfo();return}const R=WALKS[WALK.k];Object.entries(WALKS).forEach(([k,w])=>{if(w.line)w.line.visible=k===WALK.k});$('t3i').hidden=false;
    $('t3i').innerHTML=`<b>Street level</b>${m||R.t} · drag to look around · tap to stop or carry on<div class="wk">${Object.entries(WALKS).map(([k,w])=>`<button data-w="${k}"${k===WALK.k?' class="on"':''}>${w.n}</button>`).join('')}${PANOS.map((p,i)=>`<button data-p="${i}">360° ${esc(p.n)}</button>`).join('')}<button data-w="x">✕ Leave</button></div>
      <div class="wk ws"><span>Speed</span><button data-s="-1" aria-label="Slower">−</button><em id="wsp"></em><button data-s="1" aria-label="Faster">+</button><span id="wtm"></span></div><input type="range" id="wsl" min="0" max="1000" value="${Math.round(WALK.s*1000)}" aria-label="Where you are on the way">`;walkMeter()};
  const walkMeter=()=>{if(!WALK||WALK.k==='free')return;const R=WALKS[WALK.k],e=$('wsp');if(!e)return;e.textContent=WALK.m===1?'walking pace':'×'+WALK.m;$('wtm').textContent=R.loop?'one lap '+wtime(R.L/(1.4*WALK.m)):WALK.s>=1?'arrived':wtime((1-WALK.s)*R.L/(1.4*WALK.m))+' left';const sl=$('wsl');if(sl&&!WALK.scrub)sl.value=Math.round(WALK.s*1000)};
  function walkOn(v,k){const wb=$('t3x').querySelector('[data-x=walk]');
    if(v&&!WALK){if(TOUR)stopTour();if(VIEWU)$('t3vb').onclick();if(SUN)$('t3x').querySelector('[data-x=sun]').click();FLY=null;ctl.autoRotate=false;if(!REAL)setReal(true);
      WALK={k:'tower',m:WALKS.tower.m,s:.04,yaw:0,pitch:.1,last:performance.now(),back:[cam.position.clone(),ctl.target.clone()]};ctl.enabled=false;cam.fov=66;cam.near=.5;cam.updateProjectionMatrix();wb.classList.add('on');setLabels('all');walkHide(true)}
    if(v){if(k&&WALKS[k]&&(k!==WALK.k||WALK.s>=1)){if(k!==WALK.k)WALK.m=WALKS[k].m;WALK.k=k;WALK.s=k==='tower'?.04:0;WALK.h=undefined;WALK.e=undefined;WALK.yaw=0;WALK.pitch=.1}WALK.stop=false;walkInfo()}
    else if(WALK){ctl.enabled=true;cam.fov=42;cam.near=8;cam.updateProjectionMatrix();cam.position.copy(WALK.back[0]);ctl.target.copy(WALK.back[1]);if(WALK.sv){Object.assign(dl.shadow.camera,{left:-900,right:900,top:900,bottom:-900});dl.shadow.camera.updateProjectionMatrix();dl.shadow.normalBias=2.2;dl.shadow.bias=-.0008;dl.target.position.set(0,0,0);dl.position.copy(WALK.sv);dl.target.updateMatrixWorld()}WALK=null;wb.classList.remove('on');$('t3i').hidden=true;walkHide(false);Object.values(WALKS).forEach(w=>{if(w.line)w.line.visible=false})}}
  $('t3i').addEventListener('input',e=>{if(e.target.id==='wsl'&&WALK){WALK.scrub=true;WALK.s=Math.min(1,+e.target.value/1000);WALK.h=undefined;WALK.e=undefined;if(WALK.s<1&&!WALKS[WALK.k].loop)WALK.stop=false;walkMeter()}});$('t3i').addEventListener('change',e=>{if(e.target.id==='wsl'&&WALK)WALK.scrub=false});
  $('t3i').addEventListener('click',e=>{if(e.target.closest('[data-sv]')&&WALK){const lat=25.182170376190477-cam.position.z/110540,lon=55.25317321904762+cam.position.x/100740.09,a=(WALK.h||0)+WALK.yaw,hd=((Math.atan2(Math.sin(a),-Math.cos(a))*180/Math.PI)+360)%360;WALK.stop=true;open(`https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${lat.toFixed(6)},${lon.toFixed(6)}&heading=${hd.toFixed(0)}&pitch=0&fov=90`,'_blank','noopener');return}const sb=e.target.closest('[data-s]');if(sb&&WALK){const i=Math.max(0,Math.min(WSP.length-1,WSP.indexOf(WALK.m)+(+sb.dataset.s)));WALK.m=WSP[i];walkMeter();return}const b=e.target.closest('[data-w],[data-p]');if(!b||!WALK)return;if(b.dataset.p!==undefined){openPano(PANOS[+b.dataset.p]);return}if(b.dataset.w==='x')walkOn(false);else walkOn(true,b.dataset.w)});
  function walkStep(now){if(WALK.k==='free'){freeStep(now);return}const W=WALK,R=WALKS[W.k],dt=Math.min(.1,Math.max(0,(now-W.last)/1000));W.last=now;
    // the level the way is on here (the walkway on the bridge), and the ride in the lift that takes the walker up or down to it
    const lv=R.lv,on=sq=>lv&&sq>lv.a&&sq<lv.b,hw=q=>lv.h*SZF.H(SZF.T(q.x,q.z))/SZF.HD;if(W.e===undefined){W.e=on(W.s*R.L)?hw(R.c.getPointAt(Math.min(1,W.s))):0;W.ride=null;if(lv){LIFTS[0].cab.position.y=LIFTS[0].y0+(W.s*R.L>lv.a?lv.h:0);LIFTS[1].cab.position.y=LIFTS[1].y0+(W.s*R.L>lv.b?0:lv.h);LIFTS.forEach(l=>l.door(1))}}
    if(W.ride){const q=W.ride,k=(now-q.t0)/1000,m=Math.max(0,Math.min(1,(k-1.5)/6));W.e=q.from+(q.to-q.from)*m*m*(3-2*m);q.lift.cab.position.y=q.lift.y0+W.e;q.lift.door(k<1.5?1-k/1.5:k>7.5?Math.min(1,(k-7.5)/1.3):0);if(k>9){W.ride=null;W.e=q.to;walkInfo()}}
    else if(!wdrag&&!W.stop&&!W.scrub){let s1=W.s+dt*1.4*W.m/R.L;if(lv){const a=lv.a/R.L,b=lv.b/R.L,up=W.s<=a&&s1>a,dn=W.s<=b&&s1>b;if(up||dn){s1=(up?a:b)+1e-7;W.ride={t0:now,from:up?0:lv.h,to:up?lv.h:0,lift:LIFTS[up?0:1]};walkInfo(up?'In the first lift, up to the walkway on the bridge':'In the second lift, back down to the street')}}
      W.s=s1;if(R.loop)W.s%=1;else if(W.s>=1){W.s=1;W.stop=true;walkInfo(R.end)}}
    if((W.fc=(W.fc||0)+1)%8===0)walkMeter();
    const sp=Math.min(1,W.s),P=R.c.getPointAt(sp),T=R.c.getTangentAt(Math.min(.999,sp));let a=Math.atan2(T.x,T.z);if(R.loop)a+=((T.x*-P.z-T.z*-P.x)>0?-1:1)*.42;if(W.ride)a=Math.atan2(SZF.u[0],SZF.u[1]);else if(lv)W.e=on(sp*R.L)?hw(P):0;   // on the walkway the walker is as high as the bridge
    if(W.h===undefined)W.h=a;else W.h+=Math.atan2(Math.sin(a-W.h),Math.cos(a-W.h))*Math.min(1,dt*3);a=W.h+W.yaw;const y=2.75+(W.e>.5?0:wup(P))+W.e;
    if(DAY){if(!W.sv||dl.target.position.lengthSq()<1e-6){W.sv=dl.position.clone().sub(dl.target.position);Object.assign(dl.shadow.camera,{left:-95,right:95,top:95,bottom:-95});dl.shadow.camera.updateProjectionMatrix();dl.shadow.normalBias=.14;dl.shadow.bias=-.0004}dl.target.position.set(P.x,0,P.z);dl.position.copy(dl.target.position).add(W.sv);dl.target.updateMatrixWorld()}
    cam.position.set(P.x,y,P.z);tmp.set(P.x+Math.sin(a)*Math.cos(W.pitch)*12,y+Math.sin(W.pitch)*12,P.z+Math.cos(a)*Math.cos(W.pitch)*12);cam.lookAt(tmp);ctl.target.copy(tmp)}
  ren.domElement.addEventListener('pointerdown',e=>{if(WALK)wdrag=[e.clientX,e.clientY,WALK.yaw,WALK.pitch]});addEventListener('pointerup',()=>{wdrag=null});
  ren.domElement.addEventListener('pointermove',e=>{if(WALK&&wdrag){WALK.yaw=wdrag[2]+(e.clientX-wdrag[0])*.005;WALK.pitch=Math.max(-.45,Math.min(1.1,wdrag[3]+(e.clientY-wdrag[1])*.004))}});
  // ---- life: traffic on Sheikh Zayed Road and Al Khail Road, cars in the Al Habtoor City streets, boats on the canal, ships at sea, people on the walkways and the footbridges ----
  const LIFE=[],M4L=new THREE.Matrix4(),lifeS=new THREE.Vector3();let carMat=null;
  if(!SAK){{const mkP=(a,off,rev)=>{const n=a.length/2,p=[];for(let i=0;i<n;i++)p.push([a[2*i],a[2*i+1]]);if(rev)p.reverse();const X=[],Z=[];for(let i=0;i<n;i++){const A=p[Math.max(0,i-1)],B=p[Math.min(n-1,i+1)],l=Math.hypot(B[0]-A[0],B[1]-A[1])||1;X.push(p[i][0]-(B[1]-A[1])/l*off);Z.push(p[i][1]+(B[0]-A[0])/l*off)}
      const S=[0];for(let i=1;i<n;i++)S.push(S[i-1]+Math.hypot(X[i]-X[i-1],Z[i]-Z[i-1]));return{X,Z,S,L:S[n-1]}};
    let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
    const fleet=(geo,mat,cols,sets)=>{const N=sets.reduce((a,q)=>a+q.n,0),m=new THREE.InstancedMesh(geo,mat,N),c=new THREE.Color();m.frustumCulled=false;let k=0;
      sets.forEach(q=>{q.i0=k;const pre=q.s;q.s=[];for(let i=0;i<q.n;i++){q.s.push(pre?pre[i]:(i+rnd()*.7)*q.P.L/q.n);m.setColorAt(k++,c.setHex(cols[Math.floor(rnd()*cols.length)]))}});CTX.add(m);const f={m,sets};LIFE.push(f);return f};
    // roads (OpenStreetMap centre lines, metres from the tower; the offset is to the right of travel, the fast lane on the left)
    const SZR=[2897,-4331,1788,-2550,1453,-2025,1286,-1782,-2161,2332,-2370,2613,-2470,2774,-4003,5469,-4221,5753,-4462,5979],AKR=[4226,-117,3969,-125,3809,-116,3239,-29,3073,36,2741,226,2589,338,2408,482,2067,781,1917,930,1708,1163,1045,1961,963,2100,905,2238,842,2527,788,4237],
      CAN=[-2071,-1623,-2019,-1572,-1914,-1521,-1801,-1487,-1695,-1480,-1562,-1443,-1425,-1366,-1228,-1230,-1148,-1146,-999,-875,-929,-797,-702,-675,-613,-574,-522,-493,-453,-452,-375,-430,-225,-418,-48,-430,97,-425,229,-374,499,-157,705,-50,1154,37,1368,51,1530,40,1777,-147,2013,-237,2214,-140,2432,-63,2560,-56,2698,-67,2816,-107,2933,-166,3025,-235,3102,-312,3191,-445];
    // Sheikh Zayed Road: traffic in its marked lanes, each way, up and over the bridge (the fast lane is the one by the median); each slot on a lane takes one kind of vehicle
    const gap=MOB?92:62,lanes=[],szh=(x,z)=>SZF.H(SZF.T(x,z)),SBL=[[25.05,33],[28.7,30],[32.35,27],[39.65,24],[46.95,21]],NBL=[[12.78,33],[9.13,30],[5.48,27],[-1.83,24],[-9.13,21]];
    (MOB?[0,2,4]:[0,1,2,3,4]).forEach(j=>lanes.push({P:mkP(SZR,SBL[j][0]-34.5),v:SBL[j][1],y:1.12,hf:szh,slow:j===4},{P:mkP(SZR,34.5-NBL[j][0],1),v:NBL[j][1],y:1.12,hf:szh,slow:j===4}));
    [[-3.6,30],[3.6,26]].forEach(([o,v])=>lanes.push({P:mkP(AKR,o),v,y:1,thin:1.7},{P:mkP(AKR,34+o,1),v,y:1,thin:1.7}));
    // round the tower and through its car park, one way round; and Al Habtoor City Boulevard, up one side and back down the other, turning at each end
    if(TWRING)lanes.push({P:mkP(TWRING,0),v:5.2,y:1.1,n:MOB?3:5,Y:{h:0}});
    {const W=(px,py)=>{const v=hcW(px,py,0);return[v.x,v.z]},a=W(384,566.5),b=W(1232,566.5),l=Math.hypot(b[0]-a[0],b[1]-a[1]),r=[-(b[1]-a[1])/l,(b[0]-a[0])/l],c0=W(384,574.75),sg=((c0[0]-a[0])*r[0]+(c0[1]-a[1])*r[1])>0?1:-1,o=[],OF=9.6;
      const ln=(x0,x1,py)=>{for(let k=0;k<=30;k++)o.push(W(x0+(x1-x0)*k/30,py))},ut=(px,dir,sd)=>{for(let k=1;k<12;k++){const t=Math.PI*k/12;o.push(W(px+dir*Math.sin(t)*OF,566.5+sd*Math.cos(t)*OF))}};
      ln(384,1232,566.5+sg*OF);ut(1232,1,sg);ln(1232,384,566.5-sg*OF);ut(384,-1,-sg);o.push(o[0]);lanes.push({P:mkP(o.flat(),0),v:6.5,y:1,hc:1,n:MOB?3:6,Y:{h:0}})}   // it turns back before the tower's car park, not inside it
    const TYP={sedan:[],suv:[],taxi:[],van:[],bus:[],royal:[],exec:[],gt:[],cab:[],sport:[],lsuv:[]};lanes.forEach(l=>{const n=l.n||Math.round(l.P.L/gap/(l.thin||1)),by={};for(let i=0;i<n;i++){const r=rnd(),ty=l.slow&&r<.07?'bus':carKind(r);(by[ty]=by[ty]||[]).push((i+.15+rnd()*.55)*l.P.L/n)}
      Object.entries(by).forEach(([ty,st])=>TYP[ty].push(Object.assign({},l,{n:st.length,s:st})))});
    carMat=paintMat();const CC=[0xffffff,0xf4f4f4,0xe8e8e6,0xd9dde2,0xb9bec6,0x8d949c,0x2b2f36,0x15171b,0x101113,0x7c1518,0x1d3d6e,0xcfc6ae,0x5b6770,0xffffff];
    Object.entries(TYP).forEach(([ty,sets])=>{if(sets.length)fleet(VEH[ty],carMat,ty==='taxi'?[0xe9dfc4]:ty==='bus'?[0xc8102e,0xe9e9e9]:CARCOL[ty]||CC,sets)});
    // boats on the Dubai Water Canal and ships out at sea, each with its wake
    const hs=new THREE.Shape();hs.moveTo(-6,-1.8);hs.lineTo(3,-1.8);hs.lineTo(7,0);hs.lineTo(3,1.8);hs.lineTo(-6,1.8);hs.closePath();
    const SEA=[-3792,-3313,-7516,1130],PC=mkP(CAN,15),PCr=mkP(CAN,15,1),hull=(pts,d)=>{const sh=new THREE.Shape();pts.forEach((q,i)=>i?sh.lineTo(q[0],q[1]):sh.moveTo(q[0],q[1]));sh.closePath();return new THREE.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false}).rotateX(-Math.PI/2)};
    const GLS=[.07,.1,.14],WH=[1,1,1],yacht=VEH.join([VEH.part(hull([[-7,-2],[2.5,-2.1],[6,-1.25],[8.2,0],[6,1.25],[2.5,2.1],[-7,2]],1.5),WH,1),VEH.part(hull([[-7.05,-2.05],[2.5,-2.15],[6.05,-1.3],[8.3,0],[6.05,1.3],[2.5,2.15],[-7.05,2.05]],.34),[.08,.14,.26],0),
        VEH.part(new THREE.BoxGeometry(7.4,1.25,3.3).translate(-.9,2.1,0),WH,1),...[-1,1].map(sd=>VEH.part(new THREE.BoxGeometry(6.6,.5,.05).translate(-.9,2.25,sd*1.66),GLS,0)),VEH.part(new THREE.BoxGeometry(.05,.6,2.7).translate(2.82,2.25,0),GLS,0),
        VEH.part(new THREE.BoxGeometry(4.2,1,2.7).translate(-1.7,3.2,0),WH,1),...[-1,1].map(sd=>VEH.part(new THREE.BoxGeometry(3.6,.42,.05).translate(-1.7,3.3,sd*1.36),GLS,0)),VEH.part(new THREE.BoxGeometry(4.6,.1,3).translate(-1.7,3.78,0),WH,1),VEH.part(new THREE.CylinderGeometry(.04,.04,1.6,5).translate(-2.6,4.6,0),[.3,.3,.32],0)]),
      WD=[.46,.3,.17],abra=VEH.join([VEH.part(hull([[-5,-1.45],[3,-1.55],[5.6,0],[3,1.55],[-5,1.45]],.95),WD,0),VEH.part(hull([[-4.6,-1.2],[2.8,-1.3],[4.9,0],[2.8,1.3],[-4.6,1.2]],.2).translate(0,.86,0),[.62,.46,.3],0),VEH.part(new THREE.BoxGeometry(7.2,.12,3.1).translate(-.6,2.75,0),[.93,.9,.82],0),
        ...[-3.6,-.6,2.4].flatMap(x=>[-1,1].map(sd=>VEH.part(new THREE.CylinderGeometry(.05,.05,1.75,5).translate(x,1.88,sd*1.25),WD,0))),VEH.part(new THREE.BoxGeometry(5.6,.4,.5).translate(-.6,1.25,0),[.36,.23,.13],0)]);
    const wg=new THREE.BufferGeometry();wg.setAttribute('position',new THREE.Float32BufferAttribute([-5.5,.12,0,-34,.12,5.2,-34,.12,-5.2],3));const wkM=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.3,depthWrite:false,side:THREE.DoubleSide}),wake=f=>{f.wake=new THREE.InstancedMesh(wg,wkM,f.m.count);f.wake.frustumCulled=false;CTX.add(f.wake);return f};
    const boatM=paintMat();NIGHTM.push([boatM,.05,.5]);wake(fleet(yacht,boatM,[0xffffff,0xf6f3ea,0xffffff,0xe9eef4,0x1c2a44],[{P:PC,n:MOB?2:3,v:4.6,y:.9,sc:1.25},{P:PCr,n:2,v:3.9,y:.9,sc:1.1}]));
    wake(fleet(abra,boatM,[0xffffff],[{P:mkP(CAN,30),n:MOB?1:2,v:3.1,y:.9,sc:1.15},{P:mkP(CAN,30,1),n:MOB?2:3,v:2.8,y:.9,sc:1.15}]));
    {const m=new THREE.Mesh(abra,boatM);m.position.set(307.4,.9,-275.8);m.rotation.y=Math.atan2(-.636,.772);m.scale.setScalar(1.15);CTX.add(m)}
    const bf=wake(fleet(mergeG([new THREE.ExtrudeGeometry(hs,{depth:1.3,bevelEnabled:false}).rotateX(-Math.PI/2),new THREE.BoxGeometry(4.4,1.25,2.5).translate(-1.4,1.9,0)]),new THREE.MeshLambertMaterial({color:0xffffff}),[0xffffff,0xf4efe4,0xffffff,0xe8eef5],[{P:mkP(SEA,0),n:2,v:6,y:.9,sc:6},{P:mkP(SEA,280,1),n:1,v:5,y:.9,sc:4.5}]));
    // people: on the pavements, the walkway over the bridge and the canal promenades only, in both directions, and never across a lane where cars are driven
    {const fr=a=>a.flatMap(q=>SZF.P(q[0],q[1])),ppl=[],PW=[[fr([[-171.8,-63.7],[-86,-63.7]]),3,1.04],[fr([[-82.7,-74],[-82.7,-160]]),3,1.04],[fr([[-52,-63.5],[138,-63.5]]),5,1.08],[fr([[156,-20.5],[398,-20.5]]),5,FPY],
        [[146,-350,167,-342,195,-333,212,-324,228,-314,245,-304,260,-292,284,-275,306,-257,328,-238,350,-219,405,-169,420,-154,435,-141,451,-127,467,-115,483,-102,500,-91,517,-80,535,-69],8,1.02,1],
        [[153,-469,177,-467,200,-459,206,-457,240,-443,265,-431,284,-422,304,-411,324,-400,343,-389,362,-376,380,-362,398,-348,415,-333,431,-318,442,-308,486,-271],6,1.02,1],
        [fr([[1066,-54],[1150,-54]]),3,1.02],[fr([[448,-44.5],[975,-44.5]]),5,1.02]];
      [[330,527,1240,527,5],[450,588.4,1240,588.4,4]].forEach(q=>{const a=hcW(q[0],q[1],0),b=hcW(q[2],q[3],0);PW.push([[a.x,a.z,b.x,b.z],q[4],1.09])});
      const sets={man:[],robe:[]};PW.forEach(([a,n,y,pr])=>{n=MOB?Math.ceil(n/2):n;[0,1].forEach(rv=>{const nr=Math.round(n*.35),P=mkP(a,.95,rv);[['man',n-nr,1.32],['robe',nr,1.12]].forEach(([k,m,v])=>{if(m>0)sets[k].push({P,n:m,v:v*(rv?.93:1),y,fade:3,sc:1.3,pp:1,hf:pr?PROMH:null})})})});
      Object.entries(sets).forEach(([k,st])=>{const m=PEOPLE.crowd(k,st,rnd);if(m){CTX.add(m);LIFE.push({m,sets:st})}})}}}
  // ---- life at Sakura Gardens: traffic on the project's own road and on the real streets around it (kept to the right, in their lanes), people in the gardens and on the running track, garden and street lamps ----
  let SKROADS=null,SKPLAY=null;
  {let sd=23;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,LD=SITE.land,
      mkP=(p,off,rev)=>{p=p.slice();if(rev)p.reverse();const n=p.length,X=[],Z=[];for(let i=0;i<n;i++){const A=p[Math.max(0,i-1)],B=p[Math.min(n-1,i+1)],l=Math.hypot(B[0]-A[0],B[1]-A[1])||1;X.push(p[i][0]-(B[1]-A[1])/l*off);Z.push(p[i][1]+(B[0]-A[0])/l*off)}const S=[0];for(let i=1;i<n;i++)S.push(S[i-1]+Math.max(.001,Math.hypot(X[i]-X[i-1],Z[i]-Z[i-1])));return{X,Z,S,L:S[n-1]}},
      smooth=(p,st)=>{const c=new THREE.CatmullRomCurve3(p.map(q=>new THREE.Vector3(q[0],0,q[1])),false,'centripetal');c.arcLengthDivisions=p.length*20;return c.getSpacedPoints(Math.max(2,Math.ceil(c.getLength()/st))).map(q=>[q.x,q.z])},
      CC=[0xffffff,0xf4f4f4,0xe8e8e6,0xb9bec6,0x8d949c,0x2b2f36,0x101113,0x7c1518,0x1d3d6e,0xcfc6ae];
    carMat=carMat||paintMat();
    const traffic=lanes=>{const T={};lanes.forEach(l=>{const by={};for(let i=0;i<l.n;i++){const r=rnd(),ty=l.lux?['royal','sport','gt','lsuv','exec','cab','lsuv','sport'][i%8]:carKind(r);(by[ty]=by[ty]||[]).push((i+.15+rnd()*.5)*l.P.L/l.n)}Object.entries(by).forEach(([ty,s])=>(T[ty]=T[ty]||[]).push(Object.assign({},l,{n:s.length,s})))});
      Object.entries(T).forEach(([ty,sets])=>{const N=sets.reduce((a,q)=>a+q.n,0),m=new THREE.InstancedMesh(VEH[ty],carMat,N),c=new THREE.Color(),cols=ty==='taxi'?[0xe9dfc4]:CARCOL[ty]||CC;m.frustumCulled=false;m.castShadow=true;let k=0;sets.forEach(q=>{q.i0=k;for(let i=0;i<q.n;i++)m.setColorAt(k++,c.setHex(cols[Math.floor(rnd()*cols.length)]))});CTX.add(m);LIFE.push({m,sets})})};
    // in from the main road, along the project's road, round the roundabout by the lagoon, and out again towards the motorway
    const RD=[[-31.9,108.6],[-42.8,96.7],[-50.6,86.3],[-62.7,74],[-68.4,65.7],[-78.2,55.1],[-86.7,44.5],[-90.8,36.3],[-94.4,24.1],[-103,15.8],[-124.7,-2.7],[-153.6,-24.1],[-178.3,-30.8],[-183.4,-36],[-186.1,-44],[-185.4,-50.5],[-182.3,-59.4],[-185.5,-90]],RB=[-174.6,-106.9],
      IN=[[486,205],[459,171],[438,152],[411,134],[379,119],[346,107],[310,96],[272,87],[235,82],[184,81],[156,83],[122,88],[89,98],[61,106],[36,112],[10,118],[-20,125],[-31,122]],ring=[];
    for(let a=-108;a<=205;a+=9){const t=a*Math.PI/180;ring.push([RB[0]+14*Math.cos(t),RB[1]-14*Math.sin(t)])}
    const q0=prs(SITE.routes[0].p),j0=q0.findIndex(q=>Math.hypot(q[0]+39.2,q[1]-131)<3),OUT=[];if(j0>0){let L=0;for(let i=j0;i<q0.length&&L<1500;i++){OUT.push(q0[i]);if(i>j0)L+=Math.hypot(q0[i][0]-q0[i-1][0],q0[i][1]-q0[i-1][1])}}
    const trip=mkP(smooth(IN.concat(RD,ring,RD.slice().reverse(),[[-34,118]],OUT),4),1.75);
    traffic([{P:trip,v:8.5,y:.95,n:MOB?10:22,fade:12,lux:1}]);
    // the streets of the district, once the map's own road data is in
    SKROADS=()=>{const L=[],near=p=>Math.hypot(p[0],p[1])<(MOB?1500:2600);let tot=0;
      GD.R.forEach(r=>{if(!/^[mtpsEer]$/i.test(r.c)||r.c==='u')return;const pts=[];for(let i=0;i+1<r.p.length;i+=2)pts.push([r.p[i],r.p[i+1]]);let a=pts.findIndex(near);if(a<0)return;let b=pts.length-1;while(b>a&&!near(pts[b]))b--;a=Math.max(0,a-1);b=Math.min(pts.length-1,b+1);const p=pts.slice(a,b+1);let len=0;for(let i=1;i<p.length;i++)len+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);
        const big=/^[mt]$/i.test(r.c),mid=/^[pse]$/i.test(r.c);if(len<(big?120:mid?260:330))return;const d=Math.min(...p.map(q=>Math.hypot(q[0],q[1])));if(!big&&!mid&&(d>900||(p[0][0]===-36.4&&len<330)))return;
        const n=Math.max(1,r.n),gap=(big?170:mid?210:260)*(MOB?2.2:1),v=big?28:mid?16:8,one=r.o||n===1&&big;
        if(one){for(let j=0;j<n;j++){if(big&&n>4&&(j===n-1))continue;L.push({len,o:{P:mkP(p,(j-(n-1)/2)*3.5),v:v-j*(big?1.6:.8),y:.95,n:Math.max(1,Math.round(len/gap)),fade:14}})}}
        else[0,1].forEach(rv=>L.push({len,o:{P:mkP(p,1.75,rv),v:v*(rv?.94:1),y:.95,n:Math.max(1,Math.round(len/gap)),fade:14}}))});
      const cap=MOB?170:620,sum=L.reduce((a,q)=>a+q.o.n,0),k=Math.min(1,cap/Math.max(1,sum));L.forEach(q=>{q.o.n=k<1?Math.floor(q.o.n*k+rnd()):q.o.n});const go=L.filter(q=>q.o.n>0).map(q=>q.o);traffic(go);window.__SKCARS=go.reduce((a,q)=>a+q.n,0)};
    // people: strolling the garden ways in both directions, runners on the track, children in the play garden
    {const loop=prs(LD.walk);loop.push(loop[0]);const W1=smooth(loop,2),W2=smooth(prs(LD.walk2),2),W3=smooth(prs(LD.trackline),2.5),h=q=>MOB?Math.ceil(q/2):q,sets={man:[],robe:[]},add=(k,p,off,rv,n,v,sc,pp)=>sets[k].push({P:mkP(p,off,rv),n,v,y:.97,sc:sc||1.15,pp});
      [0,1].forEach(rv=>{add('man',W1,.8,rv,h(13),1.2*(rv?.93:1));add('robe',W1,.8,rv,h(5),1.05);add('man',W2,.7,rv,h(4),1.1,0,1);add('robe',W2,.7,rv,1,1,0,1);add('man',W3,.8,rv,h(6),2.9,0,1);add('man',W3,1.5,rv,h(3),1.3,0,1)});
      LD.kids.forEach((c,i)=>{const o=[];for(let a=0;a<=20;a++)o.push([c[0]+Math.cos(a*Math.PI/10)*c[2]*.72,c[1]+Math.sin(a*Math.PI/10)*c[2]*.72]);add('man',o,0,i&1,2,1.5+i*.1,.78)});
      {const c=LD.plaza,o=[];for(let a=0;a<=28;a++)o.push([c[0]+Math.cos(a*Math.PI/14)*c[2]*.7,c[1]+Math.sin(a*Math.PI/14)*c[2]*.7]);add('man',o,0,0,h(4),.9);add('robe',o,1.4,1,h(3),.85)}
      // ---- games on the courts and people in the pools. Every figure has shoulders, elbows, hips and knees that are set from here each frame
      {const part=(g0,tone,limb,seg)=>{const g=g0.index?g0.toNonIndexed():g0,n=g.attributes.position.count;[['tone',tone],['limb',limb||0],['seg',seg||0]].forEach(([k,v])=>g.setAttribute(k,new THREE.BufferAttribute(new Float32Array(n).fill(v),1)));return g},
          cy=(r1,r2,y0,y1,z,s)=>new THREE.CylinderGeometry(r1,r2,y1-y0,s||7).translate(0,(y0+y1)/2,z||0),ball=(r,y,z,x)=>new THREE.SphereGeometry(r,9,7).translate(x||0,y,z||0),
          joinP=gs=>{const K={position:3,normal:3,tone:1,limb:1,seg:1},o=new THREE.BufferGeometry();for(const k in K){const A=[];gs.forEach(g=>{const a=g.attributes[k].array;for(let i=0;i<a.length;i++)A.push(a[i])});o.setAttribute(k,new THREE.Float32BufferAttribute(A,K[k]))}return o},
          // tone 0 = top, 1 = shorts, 2 = skin, 3 = hair, 4 = shoes
          fig=(swim,rk)=>joinP([...(rk?[part(cy(.017,.017,.69,.84,.245),3,4,1),part(new THREE.CylinderGeometry(.132,.132,.038,16).scale(1.12,1,1).rotateZ(Math.PI/2).translate(0,.56,.245),1,4,1),part(new THREE.CylinderGeometry(.112,.112,.044,16).scale(1.12,1,1).rotateZ(Math.PI/2).translate(0,.56,.245),0,4,1)]:[]),part(cy(.2,.155,1.1,1.45,0,9),0),part(cy(.155,.17,.86,1.1,0,9),swim?0:0),part(cy(.172,.165,.8,.94,0,9),1),
            ...[-1,1].flatMap(s=>{const L=s<0?1:2,A=s<0?3:4,z=s*.09,q=s*.245;return[part(cy(.092,.07,.48,.9,z),1,L),part(ball(.068,.48,z),2,L),part(cy(.064,.045,.06,.48,z),2,L,1),part(new THREE.BoxGeometry(.25,.085,.105).translate(.05,.045,z),swim?2:4,L,1),
              part(ball(.075,1.4,q),swim?2:0,A),part(cy(.056,.047,1.12,1.41,q),swim?2:0,A),part(ball(.047,1.12,q),2,A),part(cy(.045,.036,.85,1.12,q),2,A,1),part(ball(.05,.82,q),2,A,1)]}),
            part(cy(.048,.06,1.43,1.53),2),part(ball(.108,1.62),2),part(new THREE.SphereGeometry(.116,9,6,0,6.283,0,1.4).translate(-.014,1.632,0),3)]),
          mt=new THREE.MeshLambertMaterial({color:0xffffff});
        mt.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float tone;attribute float limb;attribute float seg;attribute vec3 c2;attribute vec3 skin;attribute vec4 pA;attribute vec4 pB;\nvec2 rt(vec2 p,float py,float a){float c=cos(a),s=sin(a);p.y-=py;return vec2(p.x*c-p.y*s,p.x*s+p.y*c+py);}')
          .replace('#include <color_vertex>','#ifdef USE_INSTANCING_COLOR\nvColor=tone<.5?instanceColor:tone<1.5?c2:tone<2.5?skin:tone<3.5?vec3(.08,.06,.05):vec3(.9);\n#endif')
          .replace('#include <begin_vertex>','#include <begin_vertex>\nif(limb>.5){float a=limb<1.5?pA.x:limb<2.5?pA.y:limb<3.5?pA.z:pA.w;float b=limb<1.5?pB.x:limb<2.5?pB.y:limb<3.5?pB.z:pB.w;float py=limb<2.5?.9:1.4;if(seg>.5)transformed.xy=rt(transformed.xy,limb<2.5?.48:1.12,b);transformed.xy=rt(transformed.xy,py,a);}')};
        const SKN=[0xe6bd98,0xd3a37c,0xb98560,0x9a6a48,0xf0cdaa,0x7d553a],group=(list,swim,par,rk)=>{const N=list.length,g=fig(swim,rk),m=new THREE.InstancedMesh(g,mt,N),c=new THREE.Color(),A={c2:3,skin:3,pA:4,pB:4};for(const k in A){A[k]=new THREE.InstancedBufferAttribute(new Float32Array(N*A[k]),A[k]);g.setAttribute(k,A[k])}A.pA.usage=A.pB.usage=THREE.DynamicDrawUsage;
              list.forEach((q,i)=>{const s=SKN[(i*5+(q.sk||0))%6];m.setColorAt(i,c.setHex(q.top===undefined?s:q.top));c.setHex(q.sh);A.c2.setXYZ(i,c.r,c.g,c.b);c.setHex(s);A.skin.setXYZ(i,c.r,c.g,c.b)});m.frustumCulled=false;m.castShadow=true;par.add(m);return{m,A}},
          pose=(G,i,a,b)=>{G.A.pA.setXYZW(i,a[0],a[1],a[2],a[3]);G.A.pB.setXYZW(i,b[0],b[1],b[2],b[3])},done=G=>{G.m.instanceMatrix.needsUpdate=G.A.pA.needsUpdate=G.A.pB.needsUpdate=true},
          M=new THREE.Matrix4(),Q=new THREE.Quaternion(),V=new THREE.Vector3(),SC=new THREE.Vector3(),UPV=new THREE.Vector3(0,1,0),X=new THREE.Vector3(),Y=new THREE.Vector3(),Z=new THREE.Vector3(),
          ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,mixA=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k),K=1.12,
          stand=(G,i,x,y,z,ry)=>{M.compose(V.set(x,y,z),Q.setFromAxisAngle(UPV,ry),SC.set(K,K,K));G.m.setMatrixAt(i,M)},
          run=(t,ph,v)=>{const w=t*9.2+ph,am=Math.min(.8,v*.17),s=Math.sin(w),k=x=>-(.12+am*1.25*Math.max(0,x));return[[s*am,-s*am,-s*am*.8+.1,s*am*.8+.1],[k(Math.cos(w)),k(-Math.cos(w)),1.1,1.1]]};
        // ---------- the courts
        const C=LD.court,CG=new THREE.Group();CG.position.set(C[0],1.1,C[1]);CG.rotation.y=-C[2]*Math.PI/180;CTX.add(CG);const bx=-C[3]/2+15.6,nx=C[3]/2-10.8;
        const BT=[0xf2f2ee,0x1c4f8f],PL=group([0,1,2,3,4,5].map(i=>({top:BT[i<3?0:1],sh:i<3?0x20242c:0xf2f2ee,sk:i})),false,CG),VP=group([0,1,2,3].map(i=>({top:i<2?0xf0b429:0x1f8a70,sh:0x20242c,sk:i+2})),false,CG,true),
          bt=(()=>{const c=document.createElement('canvas');c.width=128;c.height=64;const x=c.getContext('2d');x.fillStyle='#d9691e';x.fillRect(0,0,128,64);x.strokeStyle='#2a1a12';x.lineWidth=3;[0,32,64,96,128].forEach(q=>{x.beginPath();x.moveTo(q,0);x.lineTo(q,64);x.stroke()});x.beginPath();x.moveTo(0,32);x.lineTo(128,32);x.stroke();const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t})(),
          BB=new THREE.Mesh(new THREE.SphereGeometry(.165,14,10),new THREE.MeshLambertMaterial({map:bt})),VB=new THREE.Mesh(new THREE.SphereGeometry(.068,12,8),new THREE.MeshLambertMaterial({color:0xdcf03c,emissive:0x4a5210}));BB.castShadow=VB.castShadow=true;CG.add(BB,VB);
        // basketball, three against three. One attack lasts T seconds; then the other three attack the other hoop. Keys: time, along the court, across it
        const T=8.5,O=[[[0,-9,0],[1.6,-2.5,1],[3,4.6,2.2],[4.6,7,3.4],[6,7.4,3],[T,2,1]],[[0,-3,-4],[1.6,1.5,-4.8],[3,6,-4.7],[3.8,6.8,-4.5],[5.2,6.8,-4.5],[6.4,6.2,-4],[T,3,-3]],[[0,-5,3],[1.6,1.8,5],[3,8.8,5],[4.6,9.8,3.4],[6,9.4,2.8],[T,5,2]]],
          D=[[[0,-2,-1],[1.6,.4,.6],[3,6.7,1.4],[4.6,8.7,1.4],[5.6,11.2,.5],[6.6,11.9,.2],[7.1,11.6,.1],[T,9,0]],[[0,-3,3],[1.6,4,3.7],[3,10.6,3.7],[4.6,11.6,2.3],[5.6,11.4,2.6],[6.6,8.6,4.6],[T,3,4]],[[0,-5,-2],[1.6,3.2,-3.1],[3,8.3,-3.7],[3.8,8.6,-3.4],[5.2,8.6,-3.4],[6.4,8.2,-3.2],[T,5,-3]]],
          kf=(A,t)=>{let i=0;while(i<A.length-2&&t>A[i+1][0])i++;const a=A[i],b=A[i+1],h=b[0]-a[0],u=Math.max(0,Math.min(1,(t-a[0])/h)),tg=(j,d)=>{const p=A[Math.max(0,j-1)],n=A[Math.min(A.length-1,j+1)];return(n[d]-p[d])/(n[0]-p[0])*h},o=[];for(let d=1;d<3;d++){const m0=tg(i,d),m1=tg(i+1,d),u2=u*u,u3=u2*u;o.push((2*u3-3*u2+1)*a[d]+(u3-2*u2+u)*m0+(-2*u3+3*u2)*b[d]+(u3-u2)*m1)}return o},
          HD=new Float32Array(12),turn=(j,a,dt)=>{let d=a-HD[j];d=Math.atan2(Math.sin(d),Math.cos(d));HD[j]+=d*Math.min(1,dt*7);return HD[j]};
        const hand=(p,h,f,s,y)=>[p[0]+Math.cos(h)*f+Math.sin(h)*s,y,p[1]-Math.sin(h)*f+Math.cos(h)*s],arc=(a,b,u,h)=>[mix(a[0],b[0],u),mix(a[1],b[1],u)+4*h*u*(1-u),mix(a[2],b[2],u)];
        const basket=(t,dt)=>{const cyc=t%(2*T),h2=cyc>=T?1:0,u=cyc-h2*T,sg=h2?-1:1,P=[],W=[];
          for(let j=0;j<6;j++){const off=(j<3)===!h2,k=j%3,A=(off?O:D)[k],p=kf(A,u),q=kf(A,Math.min(T,u+.05)),q0=kf(A,Math.max(0,u-.05)),s=Math.min(T,u+.05)-Math.max(0,u-.05);P.push([p[0]*sg,p[1]*sg]);W.push([(q[0]-q0[0])/s*sg,(q[1]-q0[1])/s*sg])}
          const o1=h2?3:0,o2=o1+1,d1=h2?0:3,d2=d1+2,rim=[12.7*sg,3.05,0];let holder=u<3.2?o1:u<3.7?-1:u<4.75?o2:u<6.75?-1:d1;
          const jump=Math.max(0,Math.sin(Math.PI*Math.max(0,Math.min(1,(u-4.45)/.62))))*.5,HH=[];
          const eye=holder>=0?P[holder]:u<3.7?P[o2]:u<6?[rim[0],0]:P[d1];
          for(let j=0;j<6;j++){const v=Math.hypot(W[j][0],W[j][1]);let a;if(j===o2&&u>3.6&&u<5.8)a=Math.atan2(-(0-P[j][1]),rim[0]-P[j][0]);else if(j===o1&&u>2.7&&u<4)a=Math.atan2(-(P[o2][1]-P[j][1]),P[o2][0]-P[j][0]);else if(v>1.3)a=Math.atan2(-W[j][1],W[j][0]);else a=Math.atan2(-(eye[1]-P[j][1]),eye[0]-P[j][0]+.001);HH.push(turn(j,a,dt))}
          const by=.17+.78*Math.abs(Math.cos(t*5.6)),drib=j=>hand(P[j],HH[j],.5,.3,by),chest=j=>hand(P[j],HH[j],.46,0,1.4);let b;
          const up=ss(4.1,4.55,u),top=()=>{const c=chest(o2),q=hand(P[o2],HH[o2],.24,.05,2.32+jump);return[mix(c[0],q[0],up),mix(c[1],q[1],up),mix(c[2],q[2],up)]};
          if(u<3)b=drib(o1);else if(u<3.2)b=mixA(drib(o1),chest(o1),ss(3,3.18,u));else if(u<3.7)b=arc(chest(o1),chest(o2),(u-3.2)/.5,.18);else if(u<4.75)b=top();
          else if(u<5.75){const r=hand(P[o2],HH[o2],.24,.05,2.82);b=arc(r,rim,(u-4.75)/1,1.45)}else if(u<6.2)b=[rim[0],mix(3.05,.17,Math.pow((u-5.75)/.45,2)),0];
          else if(u<6.75){const w=(u-6.2)/.55,c=chest(d1);b=[mix(rim[0],c[0],w),mix(.17,c[1],w)+.35*Math.sin(Math.PI*w),mix(0,c[2],w)]}else if(u<7.3)b=chest(d1);else b=mixA(chest(d1),drib(d1),ss(7.3,7.55,u));
          for(let j=0;j<6;j++){const v=Math.hypot(W[j][0],W[j][1]);let[a,e]=run(t,j*1.7,v),y=0;const dr=(j===o1&&u<3.05)||(j===d1&&u>7.35);
            if(v<1.2){const q=1-v/1.2;a=mixA(a,[.28,-.1,1.1,1.1],q);e=mixA(e,[-.5,-.35,.7,.7],q)}
            if(dr){a[3]=.35+.55*(by-.17);e[3]=.35+.95*(by-.17)}
            if((j===o1&&u>3&&u<3.25)||(j===o2&&u>3.55&&u<4.3)||(j===d1&&u>6.65&&u<7.4)){a[2]=a[3]=.72;e[2]=e[3]=1.05}
            if(j===o1&&u>=3.2&&u<3.75){const q=1-ss(3.4,3.75,u);a[2]=a[3]=mix(a[3],1.45,q);e[2]=e[3]=mix(e[3],.1,q)}
            if(j===o2&&u>=4.1&&u<5.8){const q=u<5.3?up:1-ss(5.3,5.8,u);a[2]=mix(a[2],2.55,q);a[3]=mix(a[3],2.7,q);e[2]=e[3]=mix(1.0,u>4.72?.12:.75,q);y=jump;if(u<4.45){const z=ss(4.1,4.35,u);a[0]=a[1]=mix(a[0],.4,z);e[0]=e[1]=mix(e[0],-.75,z)}else if(y>.02){a[0]=.05;a[1]=-.08;e[0]=e[1]=-.2}}
            if(j===d2&&u>4.3&&u<5.6){const q=ss(4.3,4.6,u)*(1-ss(5.2,5.6,u));a[2]=a[3]=mix(a[2],2.95,q);e[2]=e[3]=mix(e[2],.05,q);y=.32*Math.max(0,Math.sin(Math.PI*Math.max(0,Math.min(1,(u-4.55)/.6))))}
            pose(PL,j,a,e);stand(PL,j,bx+P[j][0],y,P[j][1],HH[j])}
          BB.position.set(bx+b[0],b[1],b[2]);BB.rotation.z=-t*4;done(PL)};
        // padel, two against two: a rally of six strokes that begins again. The ball flies as a ball does (9.8 m/s2), bounces once, and twice comes back off the glass
        // [player, contact point: along, height, across; stroke; how the ball goes on: seconds of each piece, and the points it touches on the way]
        const PD=[{p:0,at:[-6.9,.82,2.3],k:'f',d:[1.0,.42,.5],via:[[7.2,.05,-1.4],[9.93,.95,-1.75]]},{p:2,at:[7.0,.8,-2.1],k:'f',d:[.72],via:[]},{p:1,at:[-2.5,1.45,-1.9],k:'v',d:[.68,.5],via:[[5.6,.05,1.7]]},
            {p:3,at:[7.3,.75,2.4],k:'f',d:[1.55],via:[]},{p:0,at:[-4.9,2.42,1.4],k:'o',d:[.5,.4,.6],via:[[6.6,.05,-1.2],[9.93,1.25,-1.6]]},{p:2,at:[7.3,.95,-2.0],k:'f',d:[1.05,.45],via:[[-5.0,.05,1.9]]}];
        let PT=0;PD.forEach((q,i)=>{q.t=PT;q.L=q.d.reduce((a,b)=>a+b,0);PT+=q.L;const n=PD[(i+1)%6];q.pts=[q.at,...q.via,n.at];q.sd=q.at[0]<0?1:-1;q.th=Math.acos(Math.max(-1,Math.min(1,(1.4-q.at[1]/K)/.84)));q.st=[q.at[0]-q.sd*.84*Math.sin(q.th)*K,q.at[2]-q.sd*.245*K]});
        const PB=t=>{let q=PD[0];for(const o of PD)if(t>=o.t)q=o;let u=t-q.t,k=0;while(k<q.d.length-1&&u>q.d[k]){u-=q.d[k];k++}const a=q.pts[k],b=q.pts[k+1],D=q.d[k],f=Math.min(1,u/D);return[mix(a[0],b[0],f),mix(a[1],b[1],f)+4.9*D*D*f*(1-f),mix(a[2],b[2],f)]},
          // where each one stands: at his strokes, and between them back in the middle of his half of the court
          PS=[0,1,2,3].map(j=>{const h=PD.filter(q=>q.p===j),sd=j<2?1:-1,o=[],base=j===0?[-6,2.2]:j===1?[-3.2,-2.2]:j===2?[6.2,-2.3]:[5.8,2.4];h.forEach((q,i)=>{const n=h[(i+1)%h.length],g=((n.t-q.t)%PT+PT)%PT||PT;o.push([q.t-.12,...q.st],[q.t+.22,...q.st]);if(g>2.6)o.push([q.t+Math.min(1.5,g*.4),...base],[q.t+g-1.25,...base])});return{sd,h,o}}),
          PP=(s,t)=>{const o=s.o,n=o.length;let a=o[n-1],b=o[0],ta=a[0]-PT,tb=b[0];for(let i=0;i<n;i++){const A=o[i],B=o[(i+1)%n],x=A[0],y=B[0]+(i===n-1?PT:0);for(const w of[-PT,0,PT])if(t>=x+w&&t<y+w){a=A;b=B;ta=x+w;tb=y+w}}const f=ss(ta,tb,t);return[mix(a[1],b[1],f),mix(a[2],b[2],f)]};
        const padel=(t,dt)=>{const L=t%PT,b=PB(L);VB.position.set(nx+b[0],b[1],b[2]);PS.forEach((s,j)=>{const p=PP(s,L),q=PP(s,(L+.06)%PT),v=Math.hypot(q[0]-p[0],q[1]-p[1])/.06;let d=1e9,H=null;s.h.forEach(h=>{let e=L-h.t;while(e<-PT/2)e+=PT;while(e>PT/2)e-=PT;if(Math.abs(e)<Math.abs(d)){d=e;H=h}});
            let[a,e]=run(t,j*1.7,Math.min(4,v)),y=0;const w=Math.min(1,v/1.4);a=mixA([.4,-.12,.95,.95],a,w);e=mixA([-.62,-.5,.75,.7],e,w);
            const pre=ss(-.62,-.3,d)*(1-ss(.3,.62,d));if(pre>0){const c=H.th,vol=H.k==='v',ov=H.k==='o',b0=ov?4.0:vol?c-.55:-.85,f1=ov?.9:vol?c+.22:2.15,sw=d<0?mix(b0,c,Math.pow(ss(-.24,.06,d)*1.0,1)/ss(-.24,.06,0)):mix(c,f1,ss(-.1,.3,d)*1.0-ss(-.1,.3,0)+ss(-.1,.3,0)*ss(0,.3,d)),el=d<0?mix(ov?1.5:.35,0,ss(-.22,-.02,d)):mix(0,vol?.1:.7,ss(.04,.34,d));
              a[3]=mix(a[3],sw,pre);e[3]=mix(e[3],el,pre);a[2]=mix(a[2],ov?2.3*(1-ss(-.2,.05,d))+.5:.75,pre);a[0]=mix(a[0],.5,pre);a[1]=mix(a[1],-.35,pre);e[0]=mix(e[0],-.65,pre);e[1]=mix(e[1],-.35,pre)}
            const f=Math.atan2(-(b[2]-p[1]),(b[0]-p[0])*s.sd)*s.sd,ry=(s.sd>0?0:Math.PI)+Math.max(-.55,Math.min(.55,isFinite(f)?f:0))*(1-ss(-.4,-.16,d)*(1-ss(.1,.4,d)));
            pose(VP,j,a,e);stand(VP,j,nx+p[0],y,p[1],ry)});done(VP)};window.__PAD={PB,PD,PS,PP,get PT(){return PT}};
        // ---------- the pools: swimmers doing the crawl up and down, others standing in the water, two throwing a ball
        const SU=[undefined,undefined,0x17375e,undefined,0xc2453b,undefined,0x1d7a78],SHT=[0x1d3f72,0xd9503f,0x1b1d22,0x2a8f86,0xe0a63a],LN=[];(LD.swim||[]).forEach((s,i)=>{const P=mkP(prs(s.slice(1)),0),n=P.L>24&&!MOB?2:1;for(let k=0;k<n;k++)LN.push({P,y:s[0],s0:P.L*k/n+i*2.3,v:.95+.12*(i%3)})});
        const WD=(LD.wade||[]).filter((q,i)=>!MOB||i%2===0||q[2]>5),TS=LD.toss?[[LD.toss[0],LD.toss[1],1],[LD.toss[2],LD.toss[3],1]]:[],SW=group(LN.map((q,i)=>({top:SU[i%7],sh:SU[i%7]||SHT[i%5],sk:i})),true,CTX),ST=group(WD.concat(TS).map((q,i)=>({top:SU[(i+2)%7],sh:SU[(i+2)%7]||SHT[(i+1)%5],sk:i+3})),true,CTX);SW.m.castShadow=false;
        const foam=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'rgba(255,255,255,.75)');g.addColorStop(.45,'rgba(255,255,255,.28)');g.addColorStop(.72,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);const t=new THREE.CanvasTexture(c),m=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:.75,depthWrite:false}),LN.length*3+WD.length+TS.length);NIGHTM.push&&0;m.frustumCulled=false;m.renderOrder=5;CTX.add(m);return m})(),
          fo=(i,x,y,z,ry,a,b)=>{M.compose(V.set(x,y,z),Q.setFromAxisAngle(UPV,ry),SC.set(a,1,b));foam.setMatrixAt(i,M)},TB=new THREE.Mesh(new THREE.SphereGeometry(.24,14,10),new THREE.MeshLambertMaterial({color:0xffd23f}));if(TS.length){TB.castShadow=true;CTX.add(TB)}
        const pools=t=>{LN.forEach((q,i)=>{const P=q.P,d=(q.s0+t*q.v)%P.L;let k=0;while(k<P.S.length-2&&P.S[k+1]<d)k++;const u=(d-P.S[k])/(P.S[k+1]-P.S[k]),x=mix(P.X[k],P.X[k+1],u),z=mix(P.Z[k],P.Z[k+1],u),e=(d+1.1)%P.L;let k2=0;while(k2<P.S.length-2&&P.S[k2+1]<e)k2++;const u2=(e-P.S[k2])/(P.S[k2+1]-P.S[k2]),ax=mix(P.X[k2],P.X[k2+1],u2)-x,az=mix(P.Z[k2],P.Z[k2+1],u2)-z,l=Math.hypot(ax,az)||1,w=t*3.3+i*1.9,r=Math.sin(w)*.32;
              Y.set(ax/l,.07,az/l).normalize();X.set(0,-1,0).addScaledVector(Y,Y.y).normalize();Z.crossVectors(X,Y);const xr=X.clone().multiplyScalar(Math.cos(r)).addScaledVector(Z,Math.sin(r));Z.crossVectors(xr,Y);M.makeBasis(xr,Y,Z).scale(SC.set(K,K,K));const by=q.y+.03+.025*Math.sin(w*2);M.setPosition(x-Y.x*1.1*K,by-Y.y*1.1*K,z-Y.z*1.1*K);SW.m.setMatrixAt(i,M);
              const rec=a=>.15+.75*Math.max(0,-Math.sin(a)),a1=Math.PI-w,a2=-w,fl=Math.sin(t*13+i)*.2;pose(SW,i,[fl,-fl,a1,a2],[-.12,-.12,rec(a1),rec(a2)]);
              const ry=Math.atan2(-az,ax),hx=ax/l,hz=az/l,p1=.8+.25*Math.sin(w*2);fo(i*3,x+hx*.75,q.y+.06,z+hz*.75,ry,1.3*p1,1.25);fo(i*3+1,x-hx*1.25,q.y+.06,z-hz*1.25,ry,1.5+.3*Math.sin(t*13),.85);fo(i*3+2,x-hx*2.5,q.y+.055,z-hz*2.5,ry,2.2,1.1)});done(SW);
            WD.concat(TS).forEach((q,i)=>{const n=WD.length,ts=i>=n,o=ts?TS[1-(i-n)]:null,w=t*1.5+i*2.1,ry=ts?Math.atan2(-(o[1]-q[1]),o[0]-q[0]):i*2.4+.5*Math.sin(t*.35+i),x=q[0]+(ts?0:.35*Math.sin(t*.4+i)),z=q[1]+(ts?0:.35*Math.cos(t*.33+i));let a=[.1,-.1,1.15+.35*Math.sin(w),1.15-.35*Math.sin(w)],e=[-.2,-.2,.45,.45];
              if(ts){const f=(t/1.5+(i-n))%2,c=f<.5?1-ss(0,.35,f):ss(1.45,1.9,f);a[2]=a[3]=mix(1.0,2.5,c);e[2]=e[3]=mix(.5,.35,c)}else if(i%4===1){const s=Math.max(0,Math.sin(t*2.4+i));a[2]=1.1+.9*s;a[3]=1.9-.8*s}
              pose(ST,i,a,e);stand(ST,i,x,q[2]-1.2*K+.04*Math.sin(w),z,ry);const s=1.35+.22*Math.sin(w*1.4);fo(LN.length*3+i,x,q[2]+.055,z,0,s,s)});done(ST);foam.instanceMatrix.needsUpdate=true;
            if(TS.length){const f=(t/1.5)%2,r=f<1?0:1,u=f-r,a=TS[r],b=TS[1-r],l=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/l*.35,uz=(b[1]-a[1])/l*.35,p=arc([a[0]+ux,1.95,a[1]+uz],[b[0]-ux,1.95,b[1]-uz],u,1.1);TB.position.set(p[0],p[1],p[2]);TB.rotation.set(t*2,0,t*2)}};
        let t0=0;SKPLAY=t=>{if(!isFinite(t))return;const dt=Math.max(0,Math.min(.1,t-t0));t0=t;if(cam.position.lengthSq()>640000)return;basket(t,dt||.016);padel(t,dt);pools(t)};window.__SKP=SKPLAY}
      // people on the red square, walking round its beds
      (LD.tipbeds||[]).forEach((c,i)=>{const o=[];for(let t=0;t<=16;t++)o.push([c[0]+Math.cos(t*Math.PI/8)*(c[2]+1),c[1]+Math.sin(t*Math.PI/8)*(c[2]+1)]);add(i%3===2?'robe':'man',o,0,i&1,2,1.1)});
      {const W4=smooth(prs(LD.shopwalk),2);[0,1].forEach(rv=>{add('man',W4,.6,rv,h(8),1.1,0,1);add('robe',W4,.6,rv,h(4),1,0,1)})}
      Object.entries(sets).forEach(([k,st])=>{const m=PEOPLE.crowd(k,st,rnd);if(m){CTX.add(m);LIFE.push({m,sets:st})}});
      // lamps: low ones along the garden ways, tall ones by the road; warm light on the ground after dark
      const lm=paintMat();lm.emissiveIntensity=.03;NIGHTM.push([lm,.03,1.7]);const DK=[.16,.16,.17],LT=[1,.86,.62],
        low=VEH.join([VEH.part(new THREE.CylinderGeometry(.05,.07,3.1,6).translate(0,1.55,0),DK,0),VEH.part(new THREE.CylinderGeometry(.27,.2,.09,10).translate(0,3.2,0),DK,0),VEH.part(new THREE.CylinderGeometry(.19,.19,.14,10).translate(0,3.08,0),LT,0,1)]),
        tall=VEH.join([VEH.part(new THREE.CylinderGeometry(.08,.13,7.6,7).translate(0,3.8,0),DK,0),VEH.part(new THREE.BoxGeometry(1.9,.1,.12).translate(.85,7.6,0),DK,0),VEH.part(new THREE.BoxGeometry(.8,.1,.3).translate(1.5,7.53,0),LT,0,1)]),A=[],B=[],
        put=(arr,P,st)=>{for(let d=st/2;d<P.L;d+=st){let i=0;while(i<P.S.length-2&&P.S[i+1]<d)i++;const u=(d-P.S[i])/(P.S[i+1]-P.S[i]),dx=P.X[i+1]-P.X[i],dz=P.Z[i+1]-P.Z[i];arr.push([P.X[i]+dx*u,P.Z[i]+dz*u,Math.atan2(-dz,dx)])}};
      put(A,mkP(W1,2),MOB?34:20);put(A,mkP(W3,2.4),MOB?44:28);const RS=smooth(RD.slice(0,-1),3);put(B,mkP(RS,-6),30);
      const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),U=new THREE.Vector3(0,1,0),V=new THREE.Vector3(),one=new THREE.Vector3(1,1,1);
      [[low,A,0],[tall,B,-Math.PI/2]].forEach(([g,a,t])=>{const m=new THREE.InstancedMesh(g,lm,a.length);a.forEach((q,i)=>m.setMatrixAt(i,M.compose(V.set(q[0],.9,q[1]),Q.setFromAxisAngle(U,q[2]+t),one)));m.frustumCulled=false;CTX.add(m)});
      const tx=new THREE.CanvasTexture(GDLAMP);tx.encoding=THREE.sRGBEncoding;const gm=new THREE.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.75,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-8}),gg=new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),gl=new THREE.InstancedMesh(gg,gm,A.length+B.length);
      A.concat(B).forEach((q,i)=>{const s=i<A.length?9:17;gl.setMatrixAt(i,M.compose(V.set(q[0],1.12,q[1]),Q.identity(),new THREE.Vector3(s,1,s)))});gl.frustumCulled=false;gl.renderOrder=4;CTX.add(gl);SKCOL.glow=gl}}
  function lifeStep(now){if(SKPLAY)SKPLAY(now/1000);if(SKROADS&&GD&&GD.full){const f=SKROADS;SKROADS=null;try{f()}catch(e){console.warn('traffic:',e&&e.message)}}if(SKCOL.glow)SKCOL.glow.visible=!DAY||NK>.45;const t=now/1000;if(carMat)carMat.emissiveIntensity=.12+1.6*(DAY?NK:1);PEOPLE.U.value=t;LIFE.forEach(f=>{f.sets.forEach(q=>{const P=q.P,S=P.S,Y=q.Y;
      if(Y&&Y.f!==now){const dt=Math.max(0,t-(Y.t===undefined?t:Y.t));Y.t=t;if(Y.need)Y.h+=dt*q.v;Y.need=false;Y.f=now;Y.sw=-1;   // one clock for the whole lane: while someone on foot is in front of a car, the lane holds
        if(cam.position.y<9&&(WALK||TOUR)){const cx=cam.position.x,cz=cam.position.z;let bd=20;for(let j=0;j+1<S.length;j++){const ax=P.X[j],az=P.Z[j],vx=P.X[j+1]-ax,vz=P.Z[j+1]-az,l2=vx*vx+vz*vz||1,u=Math.max(0,Math.min(1,((cx-ax)*vx+(cz-az)*vz)/l2)),ex=ax+vx*u-cx,ez=az+vz*u-cz,dd=ex*ex+ez*ez;if(dd<bd){bd=dd;Y.sw=S[j]+(S[j+1]-S[j])*u}}}}
      for(let i=0;i<q.n;i++){let d=Y?((q.s[i]+t*q.v-Y.h)%P.L+P.L)%P.L:(q.s[i]+t*q.v)%(q.pp?2*P.L:P.L),back=0;if(Y&&Y.sw>=0){const a=((Y.sw-d)%P.L+P.L)%P.L;if(a>2.4&&a<16)Y.need=true}if(d>P.L){d=2*P.L-d;back=1}let lo=0,hi=S.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(S[m]<=d)lo=m;else hi=m}
        const u=(d-S[lo])/((S[hi]-S[lo])||1),dx=P.X[hi]-P.X[lo],dz=P.Z[hi]-P.Z[lo];let wx=P.X[lo]+dx*u,wz=P.Z[lo]+dz*u,k=(q.sc||1)*(q.fade&&!q.pp?Math.max(.001,Math.min(1,d/q.fade,(P.L-d)/q.fade)):1);
        if(q.pp){const low=cam.position.y-q.y-(q.hf?q.hf(wx,wz):0);k*=low<7?.77:low<32?.77+.23*(low-7)/25:1;
          if(low<3.4){let ex=wx-cam.position.x,ez=wz-cam.position.z;const dd=Math.hypot(ex,ez),R=2.3;if(dd<R){if(dd<.05){ex=-dz;ez=dx}const l=Math.hypot(ex,ez)||1,p=(R-dd)*.9;wx+=ex/l*p;wz+=ez/l*p}}}

        M4L.makeRotationY(back?Math.atan2(dz,-dx):Math.atan2(-dz,dx));if(k!==1)M4L.scale(lifeS.set(k,k,k));let wy=q.y+(q.bob?Math.abs(Math.sin(t*6.5+i*1.7))*.07:0);
        if(q.hc){const ax=(wx-HCT.x)/HCT.s,az=(wz-HCT.z)/HCT.s,px=ax*HCc-az*HCs,py=ax*HCs+az*HCc,din=Math.min(px-300,1220-px,py-160,990-py)*HCT.s;if(din>0)wy+=.08}   // the Al Habtoor City plan lies a little above the street map
        if(q.hf)wy+=q.hf(wx,wz);M4L.setPosition(wx,wy,wz);f.m.setMatrixAt(q.i0+i,M4L);if(f.wake)f.wake.setMatrixAt(q.i0+i,M4L);if(f.head)f.head.setMatrixAt(q.i0+i,M4L)}});
      f.m.instanceMatrix.needsUpdate=true;if(f.wake)f.wake.instanceMatrix.needsUpdate=true;if(f.head)f.head.instanceMatrix.needsUpdate=true})}
  // ---- labels never sit on top of each other: the more important one stays, the other fades out ----
  const shown=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true},LB=[];let LBT=0,LFADE=1;$('t3ln').addEventListener('input',e=>{LFADE=+e.target.value/100});
  const OBS=[],OBI=['t3i','t3p','t3v','t3x','t3f','t3ar','t3nm','t3lg','t3s','t3hc'];let OBT=0;   // the boxes and buttons that lie over the picture: a name that would sit under one of them is not shown
  function labelsStep(LK){if(SKCOL.shrubs)SKCOL.shrubs.visible=!(VIEWU||(TOUR&&SKINB));const el=ren.domElement,W=el.clientWidth||1,H=el.clientHeight||1,tf=Math.tan(cam.fov*Math.PI/360),now=performance.now(),dt=Math.min(.1,(now-LBT)/1000);LBT=now;LB.length=0;
    if(now-OBT>240){OBT=now;OBS.length=0;const cr=el.getBoundingClientRect();for(const id of OBI){const e=$(id);if(!e||e.hidden||!e.offsetWidth)continue;const cs=getComputedStyle(e);if(cs.visibility==='hidden'||+cs.opacity<.06)continue;const r=e.getBoundingClientRect();OBS.push([r.left-cr.left-4,r.top-cr.top-4,r.right-cr.left+4,r.bottom-cr.top+4])}}
    if(SELG)SELG.visible=!TOUR&&!VIEWU&&!WALK;
    LBL.forEach(sp=>{const u=sp.userData;if(u.tw!==undefined){const t=TWR[u.tw];let v=LMODE==='all'&&!VIEWU&&!SUN&&!TOUR&&!WALK&&LFADE>.79&&(!AREA||t.ar===AREA||SELT===u.tw);if(v){const d=cam.position.distanceTo(sp.position);v=SELT===u.tw||(t.fl&2?d<2600:t.hr*H/(2*d*tf)>(MOB?42:33))}sp.visible=v;if(!v){u.dk=0;u.dt=0;if(u.ln)u.ln.visible=false;return}if(u.lazy){u.lazy=0;twTex(sp,t)}}
      if(u.vw||u.shop)sp.visible=!VIEWU&&!TOUR&&LMODE!=='none'&&(u.shop?true:!SUN&&!WALK&&LMODE!=='hc');if(u.bn)sp.visible=!VIEWU&&!WALK&&!SUN&&(TOUR?LMODE==='bn':LMODE==='all');if(u.far&&!VIEWU&&!TOUR&&cam.position.y<70)sp.visible=false;if(u.near!==undefined&&sp.visible)sp.visible=(cam.position.distanceTo(sp.getWorldPosition(tmp))<170)===!!u.near;if(u.st)sp.visible=LMODE==='all'&&!VIEWU&&!SUN&&cam.position.distanceTo(sp.position)<3400;if(u.poi)sp.visible=(LMODE==='all'&&!VIEWU&&!SUN&&!TOUR&&cam.position.distanceTo(sp.position)<520)||(LMODE==='hc'&&!!u.hc);if(u.ln)u.ln.visible=sp.visible;if(!sp.visible)return;const d=cam.position.distanceTo(sp.getWorldPosition(tmp)),wh=Math.max(2.5,d*.035)*u.lbl[1]*LK,s=wh/(sp.parent?sp.parent.scale.x:1);sp.scale.set(s*u.lbl[0],s,1);
      if(u.pri===undefined)u.pri=u.name==='Sakura Gardens'?10:sp.renderOrder===14?12:HCL.includes(sp)?4:sp.renderOrder===12?11:sp.parent===PATH?7:u.lbl[1]>1?6:3;
      u.lf=LFADE>=1?1:Math.max(0,Math.min(1,(LFADE-(12-Math.min(12,u.pri))/9*.8)/.18));if(u.lf<=0){u.dt=0;return}if(!shown(sp)){u.dt=1;return}if(WALK&&!u.shop&&d>(u.st?520:760)){u.dt=0;return}tmp.project(cam);if(tmp.z>1||Math.abs(tmp.x)>1.3||Math.abs(tmp.y)>1.3){u.dt=1;return}
      const h=wh*H/(2*d*tf),w=h*u.lbl[0],px=(tmp.x*.5+.5)*W,py=(.5-tmp.y*.5)*H;u.bx=[px-w*sp.center.x,py-h*(1-sp.center.y),px+w*(1-sp.center.x),py+h*sp.center.y];u.sd=d;LB.push(sp)});
    LB.sort((a,b)=>(b.userData.pri+(b.userData.dt?.5:0))-(a.userData.pri+(a.userData.dt?.5:0))||a.userData.sd-b.userData.sd);
    let ntw=0;for(let i=0;i<LB.length;i++){const a=LB[i].userData.bx;let ok=1;if(LB[i].userData.pri<10&&LB[i].renderOrder!==13)for(const o of OBS)if(a[0]<o[2]&&a[2]>o[0]&&a[1]<o[3]&&a[3]>o[1]){ok=0;break}for(let j=0;j<i&&ok;j++){const q=LB[j].userData;if(q.dt&&a[0]<q.bx[2]+5&&a[2]>q.bx[0]-5&&a[1]<q.bx[3]+3&&a[3]>q.bx[1]-3)ok=0}if(ok&&LB[i].userData.tw!==undefined&&++ntw>(MOB?18:38)&&SELT!==LB[i].userData.tw)ok=0;LB[i].userData.dt=ok}
    LBL.forEach(sp=>{const u=sp.userData;if(u.dk===undefined)u.dk=1;u.dk+=((u.dt===0?0:1)-u.dk)*Math.min(1,dt*9);const lf=u.lf===undefined?1:u.lf;sp.material.opacity=(u.ob===undefined?1:u.ob)*u.dk*lf;if(u.ln)u.ln.material.opacity=.55*u.dk*lf;if(u.tw!==undefined&&u.dt===0&&u.dk<.03)sp.visible=false})}
  const AMEN=new THREE.Group();AMEN.visible=false;tw.add(AMEN);
  if(!SAK){[[8,'Level 8','270° outdoor pool · indoor pool'],[47,'Level 47','infinity pool · leisure deck'],[70,'Level 70','infinity pool · sky restaurant']].forEach(([f,t1,t2])=>{const o=ZP[ZONE(f===47?46:f===70?69:f)],y=f*FH+FH/2;
    const c=new THREE.CatmullRomCurve3(o.map(p=>V3(p.x*1.06,y,-(p.y-5)*1.06-5)),true,'centripetal'),m=new THREE.Mesh(new THREE.TubeGeometry(c,160,2.2,6,true),new THREE.MeshBasicMaterial({color:0xffd27a,fog:false}));AMEN.add(m);
    const tg=tagSprite(t1,t2,1.05);tg.position.set(ZL[ZONE(f===47?46:f===70?69:f)]+38,y,0);AMEN.add(tg)});}
  const TBTN=()=>$('t3x').querySelector('[data-x=tour]');let TSPD=1;
  // a title or end card over the picture (null hides it)
  let CARDT=null;function card(html,dark){clearTimeout(CARDT);const c=$('t3c');if(!html){c.style.opacity=0;return}c.innerHTML=FAM(MOB?54:72)+html;c.classList.toggle('dark',!!dark);c.style.opacity=1}
  // a real picture of the place beside the 3D (null hides it)
  let PHT=null;function photo(f,cap){clearTimeout(PHT);const p=$('t3p');if(!f){p.style.opacity=0;return}const show=()=>{$('t3pi').src='area/'+f+'.webp';$('t3pc').textContent=cap||'';p.style.opacity=1};if(+p.style.opacity>0){p.style.opacity=0;PHT=setTimeout(show,280)}else show()}
  // camera easing that keeps its speed across a change of scene (no sudden stop, no jump)
  const sdamp=(cur,tgt,vel,st,dt)=>{const o=2/st,x=o*dt,e=1/(1+x+.48*x*x+.235*x*x*x),cx=cur.x-tgt.x,cy=cur.y-tgt.y,cz=cur.z-tgt.z,tx=(vel.x+o*cx)*dt,ty=(vel.y+o*cy)*dt,tz=(vel.z+o*cz)*dt;vel.set((vel.x-o*tx)*e,(vel.y-o*ty)*e,(vel.z-o*tz)*e);cur.set(tgt.x+(cx+tx)*e,tgt.y+(cy+ty)*e,tgt.z+(cz+tz)*e)};
  const TAR={"<b>Al Habtoor City Boulevard</b>palms, cafés and restaurants between the hotels and the residences": "<b>بوليفارد الحبتور سيتي</b>نخيل ومقاهٍ ومطاعم بين الفنادق والأبراج السكنية", "<b>The main entrance</b>a drop-off under the white canopy, and the car park right at the door": "<b>المدخل الرئيسي</b>إنزال تحت المظلة البيضاء، ومواقف السيارات أمام الباب مباشرة", "<b>Sakura Gardens</b>345 m · homes on levels 8 to 85": "<b>برج الحبتور</b>345 متراً · الشقق من الطابق 8 إلى الطابق 85", "<b>Al Habtoor City</b>Hilton, V Hotel Dubai, Al Habtoor Palace, La Perle and the residences": "<b>الحبتور سيتي</b>هيلتون، في هوتيل، قصر الحبتور، لا بيرل والأبراج السكنية", "<b>Sakura Gardens</b>on Sheikh Zayed Road": "<b>برج الحبتور</b>على شارع الشيخ زايد", "<b>Above the city</b>Burj Khalifa and Downtown, right behind the crown": "<b>فوق المدينة</b>برج خليفة وداون تاون خلف قمة البرج مباشرة", "<b>Exclusive leasing</b>by fäm Properties · Royals Team": "<b>تأجير حصري</b>فام العقارية · فريق رويالز", "<b>Five infinity pools</b>three full amenity floors: 8th, 47th and 70th": "<b>خمسة مسابح إنفينيتي</b>ثلاثة طوابق كاملة للمرافق: 8 و47 و70", "<b>Level 8</b>270° outdoor pool, indoor pool and leisure deck": "<b>الطابق 8</b>مسبح خارجي بإطلالة 270°، مسبح داخلي ومنطقة استرخاء", "<b>Level 47</b>infinity pools and leisure decks": "<b>الطابق 47</b>مسابح إنفينيتي ومناطق استرخاء", "<b>Level 70</b>infinity pools, leisure decks and the Sky Restaurant": "<b>الطابق 70</b>مسابح إنفينيتي، مناطق استرخاء ومطعم سكاي", "<b>Also in the tower</b>high-tech gyms · sauna and spa · kids' centre · sports café": "<b>وفي البرج أيضاً</b>نوادي رياضية حديثة · ساونا وسبا · مركز للأطفال · كافيه رياضي", "<b>Ways in and out by car</b>one at a time": "<b>المداخل والمخارج بالسيارة</b>واحداً واحداً", "<b>Dubai Water Canal</b>": "<b>قناة دبي المائية</b>", "<b>Business Bay Metro</b>": "<b>مترو الخليج التجاري</b>", "<b>Burj Khalifa</b>": "<b>برج خليفة</b>", "<b>Jumeirah beach</b>": "<b>شاطئ جميرا</b>", "a walk through Al Habtoor City to the canal promenade": "مشياً عبر الحبتور سيتي إلى ممشى القناة", "by car · Red Line, next stop: Burj Khalifa / Dubai Mall": "بالسيارة · الخط الأحمر، المحطة التالية: برج خليفة / دبي مول", "on foot: the lift in front of V Hotel up to the footbridge, then straight along to the station": "مشياً: المصعد أمام في هوتيل إلى جسر المشاة، ثم مباشرة إلى المحطة", "Downtown Dubai and Dubai Mall": "داون تاون دبي ودبي مول", "the sea · 2.7 km away in a straight line": "البحر · 2.7 كم بخط مستقيم", "<b>Everything close</b>the canal, the metro, Downtown and the sea": "<b>كل شيء قريب</b>القناة، المترو، داون تاون والبحر", "<b>Golden hour</b>the view from your home in the tower": "<b>الساعة الذهبية</b>الإطلالة من بيتك في البرج", "Level 8 · pool and leisure deck": "الطابق 8 · المسبح ومنطقة الاسترخاء", "Level 47 · infinity pool": "الطابق 47 · مسبح إنفينيتي", "Level 70 · infinity pool": "الطابق 70 · مسبح إنفينيتي", "Level 70 · Sky Restaurant": "الطابق 70 · مطعم سكاي", "High-tech gyms": "نوادي رياضية حديثة", "Sauna and spa": "ساونا وسبا", "Kids' centre": "مركز الأطفال", "Sports café": "كافيه رياضي", "<small>fäm Properties · Royals Team</small><h2>AL HABTOOR TOWER</h2><p>Sheikh Zayed Road · Dubai Water Canal · exclusive leasing</p>": "<small>فام العقارية · فريق رويالز</small><h2>برج الحبتور</h2><p>شارع الشيخ زايد · قناة دبي المائية · تأجير حصري</p>", "<small>exclusive sales</small><h2>SAKURA GARDENS</h2>": "<small>تأجير حصري</small><h2>برج الحبتور</h2>", "fäm Properties · Royals Team": "فام العقارية · فريق رويالز", "The view from your home": "الإطلالة من بيتك", "on foot: along the pavement, under the bridge and along the canal promenade": "مشياً: على الرصيف، تحت الجسر، ثم على ممشى القناة", "on foot: one lift up to the walkway on the bridge, across the canal, a second lift down, then along beside the metro to the station": "مشياً: مصعد إلى ممشى الجسر، عبور القناة، مصعد ثانٍ للنزول، ثم بجانب خط المترو إلى المحطة", "<b>The canal at your door</b>": "<b>القناة على باب بيتك</b>", "a promenade of palms, water buses and yachts, minutes from the tower": "ممشى بالنخيل، باصات مائية ويخوت، على دقائق من البرج", "<b>Across the canal on foot</b>": "<b>عبور القناة مشياً</b>", "one lift up to the walkway on the bridge, a second one down after the canal, the metro beside you": "مصعد للطلوع إلى ممشى الجسر، ومصعد ثانٍ للنزول بعد القناة، والمترو بجانبك", "Red Line · one stop to Burj Khalifa and Dubai Mall": "الخط الأحمر · محطة واحدة إلى برج خليفة ودبي مول"},TKEYS=Object.keys(TAR).sort((a,b)=>b.length-a.length),tx=h=>{if(!h||!(GUEST&&GUEST.A))return h;let o=h;for(const k of TKEYS)if(o.includes(k))o=o.split(k).join(TAR[k]);return o};
  const TITLE='<small>fäm Properties · Royals Team</small><h2>SAKURA GARDENS</h2><p>Falcon City of Wonders · Dubailand · exclusive sales</p>';
  function tsnap(){try{const c=$('t3kc'),d=ren.domElement;if(c.width!==d.width||c.height!==d.height){c.width=d.width;c.height=d.height}c.getContext('2d').drawImage(d,0,0);if(TOUR.xg){TOUR.xg=0;TOUR.xs=1}else TOUR.snap=TOUR.grab}catch(e){}}
  function stopTour(keep){const was=TOUR;TOUR=null;cam.fov=42;cam.near=8;if(!REACHG.visible)cam.far=40000;cam.updateProjectionMatrix();if(BALC)BALC.visible=false;if(UMARK)UMARK.show(0);if(!keep)towerVis(true);ROUTES.forEach(r=>r.set(0));ACCK=null;ACCG.visible=ACC_ON;setLabels('all');$('t3k').style.opacity=0;$('t3kc').style.opacity=0;box.classList.remove('touring');TBTN().textContent='🎬 Tour';TBTN().classList.remove('on');sc.fog.near=3000;sc.fog.far=11000;
    if(was&&!keep)ctl.target.y=Math.max(0,Math.min(ctl.target.y,cam.position.y-25));if(!keep){stopMusic();$('t3i').hidden=true;card(null)}AMEN.visible=false;photo(null)}
  function startTour(full){FLY=null;$('t3tm').hidden=true;if(BEST||CMP){BEST=null;CMP=null;$('t3i').classList.remove('bst','cmpc');tfSync();paint()}if(WALK)walkOn(false);if(VIEWU)$('t3vb').onclick();ctl.autoRotate=false;if(REACHG.visible)$('t3x').querySelector('[data-x=reach]').click();
    if(SUN){SUN=false;SUNSET=false;$('t3s').hidden=true;PATH.visible=false;if(PLAY){clearInterval(PLAY);PLAY=null;$('t3sp').textContent='▶ Play the day'}}
    SKINB=false;DAY=true;if(!REAL)setReal(true);ROUTES.forEach(r=>r.set(0));box.classList.add('touring');TBTN().textContent='■ Stop tour';
    // the home the tour ends in: an available one, high up, looking over the lagoon (then the gardens)
    const av=UNITS.filter(u=>st(u)==='available'&&u.fx),score=u=>(/^Lagoon view/.test(u.v)?3:/lagoon/i.test(u.v)?2:/Sakura|Beach/.test(u.v)?1.4:0)+u.f*.22+(u.fx[4]>6.5?.25:0),cand=av.map(u=>({u,r:unitCam(u)})).filter(c=>c.r).sort((a,b)=>score(b.u)-score(a.u));
    const c0=(window.__BEST&&cand.find(c=>c.u.u===window.__BEST))||cand[0],best=(c0&&c0.u)||null,uc=c0&&c0.r,bestAz=uc?Math.atan2(uc.lt.x-uc.lp.x,-(uc.lt.z-uc.lp.z)):0;
    const spline=K=>{const P=new THREE.CatmullRomCurve3(K.map(k=>k[0]),false,'centripetal'),Q=new THREE.CatmullRomCurve3(K.map(k=>k[1]),false,'centripetal');return k=>[P.getPoint(sm(k)),Q.getPoint(sm(k))]},
      glide=K=>{const P=new THREE.CatmullRomCurve3(K.map(k=>k[0]),false,'centripetal'),Q=new THREE.CatmullRomCurve3(K.map(k=>k[1]),false,'centripetal');return k=>{const e=.68*k+.32*sm(k);return[P.getPoint(e),Q.getPoint(e)]}},
            KP=n=>SITE.tour[n].map(k=>[V3(k[0],k[1],k[2]),V3(k[3],k[4],k[5])]);
    const C0=V3(0,13,-6);
    // 0. in from high over the south-west · 1. once round the four buildings, over the lagoon · 2. low over the water, along the lagoon side
    // 3. the beach pool · 4. through the gardens: the round pools, the plaza, the pavilion, the court · 5. the pools up on Bina · 6. what is inside
    // (2 to 5 follow key points worked out on the site plan and checked to stay clear of every building)
    const s0=spline([[V3(-980,560,1320),V3(0,30,0)],[V3(-700,360,930),V3(0,22,-6)],[V3(-470,215,640),V3(0,15,-10)],[V3(-330,150,470),C0]]),
      s1=k=>{const e=sm(k),b=(215+214*e)*Math.PI/180,R=372-70*Math.sin(Math.PI*e),h=150-58*e;return[V3(Math.sin(b)*R,h,-Math.cos(b)*R-10),V3(0,13+4*e,-8-22*e)]},
      s2=glide(KP('lagoon')),s3=glide(KP('beach')),s4=glide(KP('gardens')),s5=glide(KP('deck')),
      s6=k=>{const e=sm(k),b=(70+115*e)*Math.PI/180,R=300;return[V3(Math.sin(b)*R,120,-Math.cos(b)*R),V3(0,14,0)]};
    // one place at a time: the arrow sets off along the road, the camera goes with it, then the whole route from above
    const over=overPose,drive=r=>{const lag=r.lag||420,H=r.H||160,lead=170,be=140*Math.PI/180,RE=430,E=V3(Math.sin(be)*RE,210,-Math.cos(be)*RE),a0=420,a1=1500,LKp=V3(r.look[0],r.look[1],r.look[2]);
        const P0=r.curve.getPointAt(0),t0=r.curve.getTangentAt(0),e=r.P[r.P.length-1],dx=e.x-P0.x,dz=e.z-P0.z,dl=Math.hypot(dx,dz)||1;let OV=null;
        return(k,dt)=>{if(!OV){OV=r.L>12000?over(r.P.map(p=>[p.x,p.z]).concat([[0,0]]),dx/dl,dz/dl,500,1.72):over(r.P.map(p=>[p.x,p.z]).concat([[0,0]]),dx/dl,dz/dl);r.widen(OV.H*(r.L>12000?.0042:.0052))}
          const LG=r.L>12000,u=eio(dt/r.T),s=u*r.L,af=dt-r.T,arr=sm(af/1.1),A=r.set(dt<=0?.0001:u,af<0?(LG?'map':'go'):af<2.4&&!LG?'done':'over',af/.6,LG&&af<0?Math.max(1.4,cam.position.y/1000*.8):OV.H/1000);
          if(LG){const g=sm(dt/Math.min(3,r.T*.38));return[E.clone().lerp(OV.pos,g),V3(0,14,0).lerp(OV.tgt,g)]}   // a long way: the camera rises over the whole route and the line runs along it, with the distance counting at its head
          const ucv=(s-lag)/r.L,C=ucv>0?r.curve.getPointAt(ucv):P0.clone().addScaledVector(t0,s-lag),F=r.curve.getPointAt(Math.min(1,(s+lead)/r.L)),w=sm((s-a0)/(a1-a0));
          const Hc=(H+200*(1-sm((s-a1)/900))+Math.min(520,r.L*.016)*Math.sin(Math.PI*Math.min(1,u)))*(1-arr)+(r.AH||130)*arr,pos=E.clone().lerp(V3(C.x,Hc,C.z),w),tgt=V3(0,14,0).lerp(V3(A.x,20,A.z),sm(dt/1.2)*.35).lerp(V3(F.x,10,F.z),w).lerp(LKp,arr);
          if(af>1.6){const wy=sm((af-1.6)/1.8),wx=sm((af-2.3)/1.3);pos.set(pos.x+(OV.pos.x-pos.x)*wx,pos.y+(OV.pos.y-pos.y)*wy,pos.z+(OV.pos.z-pos.z)*wx);tgt.lerp(OV.tgt,wy)}return[pos,tgt]}};
    let ALL=null;const wide=k=>{if(!ALL){ALL=over(ROUTES.flatMap(r=>r.P.map(p=>[p.x,p.z])),0,-1,600,1.5);ROUTES.forEach(r=>r.widen(ALL.H*.004))}return[ALL.pos.clone().add(V3(0,-ALL.H*.05*k,0)),ALL.tgt]};
    const PH='sk/ph/',SEQ=[{d:9.5,f:s0,cut:1,lab:'city',far:1,caps:[[0,'<b>Sakura Gardens</b>four buildings beside a lagoon · Falcon City of Wonders, Dubailand','city']]},
      {d:19,f:s1,st:.6,lab:'bn',caps:[[0,'<b>Aya · Bina · Cira · Daya</b>ground + 9 and ground + 10 floors, every home with its own balcony','bn'],[.42,'<b>The lagoon</b>right behind the homes · Falcon City of Wonders across the water','bn'],[.8,'<b>Exclusive sales</b>by fäm Properties · Royals Team','bn']]},
      {d:13,f:s2,cut:1,st:.7,near:.8,lab:'none',caps:[[0,'<b>Homes on the lagoon</b>Bina and Aya look straight over the water','none',0,PH+'lake_facades','The lagoon side']]},
      {d:12,f:s3,cut:1,st:.7,lab:'none',caps:[[0,'<b>Shops between Bina and Daya</b>glass fronts on the street, a planted terrace with round green rooflights on top','none',0,PH+'aerial_beach','The shops and the beach pool'],[.3,'<b>The beach pool</b>sand, palms and a lagoon-shaped pool in the courtyard of Bina','none',0,PH+'beach_pool','Beach pool'],[.55,'<b>The beach pool</b>loungers and cabanas at the water’s edge','none',0,PH+'pool_loungers','By the pool']]},
      {d:18,f:s4,cut:1,st:.7,lab:'none',caps:[[0,'<b>Gardens in blossom</b>cherry trees between the buildings, and a cluster of round pools','none',0,PH+'round_pools','The round pools'],[.3,'<b>The plaza and the pond</b>in the courtyard of Aya','none',0,PH+'garden_pools','In the gardens'],
        [.55,'<b>The pavilion</b>shade under the white canopies','none',0,PH+'pavilion','The pavilion'],[.78,'<b>Sport</b>a basketball court and a padel court behind glass, and a running track along the lagoon side','none',0,PH+'sports','The courts'],[.9,'<b>Sport</b>a basketball court and a padel court behind glass, and a running track along the lagoon side','none',0,PH+'jogging','The running track']]},
      {d:11,f:s5,cut:1,st:.7,lab:'none',caps:[[0,'<b>Pools in the sky</b>on the 9th floor of Bina · Aya has its own on the 10th floor','none',0,PH+'infinity_pool','Infinity pool'],[.6,'<b>Training outdoors</b>red terraces at the top of Daya','none',0,PH+'roof_track','The training terrace']]},
      {d:15,f:s6,cut:1,st:.8,lab:'none',caps:[[0,'<b>Inside</b>a lobby like a hotel’s','none',0,PH+'am_lobby','The lobby'],[.17,'<b>Inside</b>the gym','none',0,PH+'am_gym','The gym'],[.34,'<b>Inside</b>the clubhouse','none',0,PH+'am_club','The clubhouse'],[.5,'<b>Inside</b>co-working rooms','none',0,PH+'am_cowork','Co-working'],[.66,'<b>Inside</b>games room and podcast studio','none',0,PH+'am_gaming','Games room'],[.82,'<b>Inside</b>sauna, and a nursery for the little ones','none',0,PH+'am_sauna','The sauna']]}];
    ROUTES.forEach((r,i)=>SEQ.push({d:2.2+r.T+4.8,pre:2.2,st:.34,far:1,cut:i===0?1:0,f:drive(r),route:r,lab:'tour',caps:[[0,`<b>${r.n}</b>${r.cap}`]]}));
    SEQ.push({d:8,st:.7,cut:1,f:wide,all:1,far:1,lab:'tour',caps:[[0,'<b>Everything close</b>IMG Worlds, Global Village, Silicon Oasis, Downtown and the airport']]});
    // the last scene: out in front of the chosen home (lit in gold) · in towards its balcony · a turn on the balcony · the view, slowly from side to side
    if(uc){const dd=uc.lt.clone().sub(uc.lp).setY(0).normalize(),rt=V3(-dd.z,0,dd.x),C=uc.lp.clone(),hi=Math.max(C.y+10,TOP*FH+16),
        RG=Object.values(SITE.bld).map(b=>b.fl[0]),pin=(x,z,r)=>{let c=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)if((r[i+1]>z)!==(r[j+1]>z)&&x<(r[j]-r[i])*(z-r[i+1])/(r[j+1]-r[i+1])+r[i])c=!c;return c},
        free=(()=>{for(let d=4;d<240;d+=2)if(RG.some(r=>pin(C.x+dd.x*d,C.z+dd.z*d,r)))return d;return 240})(),open=free>150,dOut=open?120:Math.max(16,Math.min(60,free*.55)),
        PA0=C.clone().addScaledVector(dd,open?235:dOut+25).addScaledVector(rt,open?95:22).setY(hi+60),PA=C.clone().addScaledVector(dd,dOut).addScaledVector(rt,open?34:0).setY(open?C.y+34:Math.max(C.y+26,TOP*FH+10)),PB=C.clone().addScaledVector(dd,Math.min(13,Math.max(5,free-5))).setY(C.y+1.4);
      const dA=10,dB=6.5,dC=5,dD=11,DT=dA+dB+dC+dD,kA=dA/DT,kB=(dA+dB)/DT,kC=(dA+dB+dC)/DT,yawD=e=>{const K=[[0,0],[.22,-.5],[.66,.62],[1,0]];let i=0;while(i<K.length-2&&K[i+1][0]<=e)i++;const a=K[i],b=K[i+1];return a[1]+(b[1]-a[1])*sm((e-a[0])/(b[0]-a[0]))},
        look=(p,yaw,dy)=>p.clone().addScaledVector(dd,Math.cos(yaw)*8).addScaledVector(rt,Math.sin(yaw)*8).setY(p.y+dy);
      if(UMARK)UMARK.kill();UMARK=unitMark(best,uc);
      SEQ.push({d:DT,st:.5,cut:1,lab:'none',f:k=>{const T=TOUR;SKINB=k>=kB+.6*(kC-kB);
          if(k<kA){const e=sm(k/kA);UMARK.show(1);return[PA0.clone().lerp(PA,e),C.clone().setY(C.y-2+2*e)]}
          if(k<kB){const e=sm((k-kA)/(kB-kA));UMARK.show(1-.8*sm((e-.4)/.6));return[PA.clone().lerp(PB,e),C.clone()]}
          if(k<kC){const e=sm((k-kB)/(kC-kB)),p=PB.clone().lerp(uc.lp,sm(e*1.15));UMARK.show(.2*(1-e));return[p,look(p,Math.PI*(1-e),-.5*e),42+13*e,.3]}
          UMARK.show(0);const e=(k-kC)/(1-kC);return[uc.lp.clone(),look(uc.lp,yawD(e),-.5+.1*sm(e)),55,.3]},
        caps:[[0,`<b>A home in ${esc(best.bn||'Sakura Gardens')}</b>${esc(best.u.replace(/^SG-/,''))} · floor ${best.f} · ${esc(best.t)}`],[kB+.02,`<b>The view from ${esc(best.u.replace(/^SG-/,''))}</b>floor ${best.f} · ${esc(best.v)} · facing ${dirOf((bestAz+2*Math.PI)%(2*Math.PI))}`]]})}
    if(!full)for(let i=SEQ.length-1;i>=0;i--){const q=SEQ[i];if(q.all||q.f===s6||(q.route&&!/IMG|Burj/.test(q.route.n)))SEQ.splice(i,1)}
    if(window.__SEQSEL){const K=window.__SEQSEL;for(let i=SEQ.length-1;i>=0;i--)if(!K.includes(i))SEQ.splice(i,1)}
    let t=0;SEQ.forEach(s=>{s.t0=t;t+=s.d});
    TOUR={t0:performance.now(),SEQ,end:t,best,bestAz,i:-1,ci:-1};['lake_facades','beach_pool','pool_loungers','round_pools','garden_pools','pavilion','sports','jogging','infinity_pool','roof_track','am_lobby','am_gym','am_club','am_cowork','am_gaming','am_sauna'].forEach(f=>{new Image().src='area/'+PH+f+'.webp'});ACCI=-2;applyMode();music('tour')}
  function tourStep(now){const T=TOUR;{const d=Math.min(250,Math.max(0,now-(T.rl||now)));T.rl=now;T.t0-=d*(TSPD-1)}const el=(now-T.t0)/1000;
    if(el>=T.end){stopTour(true);setTimeout(()=>{if(!TOUR)stopMusic()},9000);
      if(T.best){viewFrom(T.best);$('t3i').hidden=false;$('t3i').innerHTML=GUEST&&GUEST.A?`<b>الإطلالة من بيتك</b>وحدة ${T.best.u} · الطابق ${T.best.f}`:`<b>${'View from '+T.best.u.replace(/^SG-/,'')}</b>${GUEST?'Unit '+T.best.u+' · ':''}Floor ${T.best.f} · facing ${dirOf((T.bestAz+2*Math.PI)%(2*Math.PI))}${T.best.r?' · AED '+fmt(T.best.r):''}`}else{$('t3i').hidden=true;flyTo(HPOS(),HTGT(),2600)}
      applyMode();setSun(riseSet[1]-.45,true);
      // the tour ends inside the unit: its sunset plays, night falls, then the closing card
      if(T.best){setTimeout(()=>{if(VIEWU&&!TOUR&&!VPLAY)$('t3vs').onclick()},900);CARDT=setTimeout(()=>{if(VIEWU&&!TOUR){card(tx(`<small>exclusive sales</small><h2>SAKURA GARDENS</h2><p>fäm Properties · Royals Team${AGN()?' · '+esc(AGN()):''}</p>`),true);CARDT=setTimeout(()=>card(null),8000)}},12500)}return}
    let i=0;while(i<T.SEQ.length-1&&T.SEQ[i+1].t0<=el)i++;const s=T.SEQ[i],nx=T.SEQ[i+1],te=el-s.t0;
    if(i!==T.i){T.i=i;T.ci=-1;if(s.lab)setLabels(s.lab);ROUTES.forEach(r=>{if(r!==s.route){r.set(s.all?1:0,'over',1,2.2);if(s.all&&r.dup)r.hideTag()}});if(!s.acc&&!ACC_ON){ACCG.visible=false;ACCK=null}sc.fog.near=s.far?9000:3000;sc.fog.far=s.far?36000:11000}
    const pre=s.pre||0,k=Math.max(0,Math.min(1,(te-pre)/(s.d-pre))),[P,Q,FV,NR]=s.f(k,te-pre),dt=Math.min(.25,Math.max(0,(now-(T.lt||now))/1000));T.lt=now;T.nr=NR||s.near||0;
    if(s.keep&&P.y<400){const r=Math.hypot(P.x,P.z),R=s.keep+45;if(r<R){const q=R/Math.max(r,1);P.x*=q;P.z*=q}}   // the aim point of the camera stays clear of the tower
    if(!T.cp||(s.cut&&te<.3)){T.cp=P.clone();T.ct=Q.clone();T.vp=V3(0,0,0);T.vt=V3(0,0,0)}else{sdamp(T.cp,P,T.vp,s.st||.55,dt);sdamp(T.ct,Q,T.vt,(s.st||.55)*.85,dt)}
    if(s.keep&&T.cp.y<400){const r=Math.hypot(T.cp.x,T.cp.z);if(r<s.keep){const nx=T.cp.x/Math.max(r,1),nz=T.cp.z/Math.max(r,1),vr=T.vp.x*nx+T.vp.z*nz;T.cp.x=nx*s.keep;T.cp.z=nz*s.keep;if(vr<0){T.vp.x-=vr*nx;T.vp.z-=vr*nz}}}   // and the camera itself slides round it, never through
    // a flight along a route clears whatever stands in its way: it looks along its own course for the next second, rises ahead of a tower and comes down behind it
    {let want=0;if(s.route&&T.cp.y<700){let nd=0;const vx=T.vp.x,vz=T.vp.z,n=Math.max(1,Math.min(26,Math.ceil(Math.hypot(vx,vz)/26)));for(let i=0;i<=n;i++){const f=i/n,h=topAt(T.cp.x+vx*f,T.cp.z+vz*f);if(h>nd)nd=h}if(nd)want=Math.max(0,nd+30-T.cp.y)}
      // ... and what is still to be built of a tower next door (the gold part of Safa Two stands on the ring these flights swing round the tower on): the nearer the flight comes to it the higher it stays,
      //     28 m clear of the planned top where it crosses it, and it comes down gently behind it like behind any other tower
      let fl=0;if(s.route){if(!T.pl){T.pl=[];TWR.forEach(t=>{if(Math.hypot(t.x,t.z)<420)t.V.forEach(q=>{if((q[3]&1)&&!(q[3]&16)&&q[2]>120&&q[0].length>2){let cx=0,cz=0,R=0;q[0].forEach(p=>{cx+=p[0];cz+=p[1]});cx/=q[0].length;cz/=q[0].length;q[0].forEach(p=>{R=Math.max(R,Math.hypot(p[0]-cx,p[1]-cz))});T.pl.push([cx,cz,R,q[2]+28])}})})}
        for(const p of T.pl)if(T.cp.y<p[3]){const k=Math.max(0,Math.min(1,1-(Math.hypot(T.cp.x-p[0],T.cp.z-p[1])-p[2])/200)),u=(p[3]-T.cp.y)*k*k*(3-2*k);if(u>fl)fl=u}if(fl>want)want=fl}
      T.lf=T.lf||0;T.lf+=want>T.lf?Math.min(want-T.lf,dt*300):-Math.min(T.lf-want,dt*(s.route?60:170));if(T.lf<fl)T.lf=fl}
    cam.position.copy(T.cp);cam.position.y+=T.lf;ctl.target.copy(T.ct);{const h=cam.position.y,hi=s.far&&h>5500,cf=hi?Math.max(40000,h*5.2):40000;sc.fog.near=hi?h*2.4:s.far?9000:3000;sc.fog.far=hi?h*6.5:s.far?36000:11000;if(Math.abs(cam.far-cf)>cf*.03){cam.far=cf;cam.updateProjectionMatrix()}}{const f=FV||s.fov||42;if(Math.abs(cam.fov-f)>.03){cam.fov=s.cut&&te<.3?f:cam.fov+(f-cam.fov)*Math.min(1,dt*3.2);cam.updateProjectionMatrix()}}
    {const dz=i>0&&s.cut&&T.snap===i;$('t3k').style.opacity=Math.max(i===0?1-(el-1.7)/1.1:s.cut&&!dz?1-te/.5:0,0);$('t3kc').style.opacity=dz?Math.max(0,1-te/.9):T.xt?Math.max(0,1-(el-T.xt)/.75):0;T.grab=nx&&nx.cut&&s.d-te<.14?i+1:0}if(i===0&&!T.ttl){T.ttl=1;card(tx(TITLE))}if(T.ttl===1&&el>2.3){T.ttl=2;card(null)}if(el<2.6)$('t3i').hidden=true;else if(T.ttl===2){T.ttl=3;$('t3i').hidden=false}
    const hs=riseSet[0]+.7+(riseSet[1]-.6-riseSet[0]-.7)*Math.min(1,el/T.end);setSun(hs,true);
    let ci=0;while(ci<s.caps.length-1&&s.caps[ci+1][0]<=k)ci++;
    if(ci!==T.ci){T.ci=ci;AMEN.visible=!!s.caps[ci][3];photo(s.caps[ci][4]||null,tx(s.caps[ci][5]));if(s.caps[ci][2])setLabels(s.caps[ci][2]);$('t3i').hidden=false;$('t3i').dir=GUEST&&GUEST.A?'rtl':'ltr';$('t3i').innerHTML=tx(s.caps[ci][1])}}
  setInterval(()=>{if(PRES&&!TOUR){if(VIEWU)$('t3vb').onclick();setTimeout(()=>PRES&&!TOUR&&startTour(true),3000)}},9000);
  // ---- picking ----
  const rc=new THREE.Raycaster(),mv=new THREE.Vector2();let down=null;
  const ray=e=>{const r=ren.domElement.getBoundingClientRect();mv.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);rc.setFromCamera(mv,cam)};
  const pick=e=>{ray(e);const h=rc.intersectObjects(meshes.filter(m=>m.visible))[0];return h&&h.object};
  ren.domElement.addEventListener('pointerdown',e=>down=[e.clientX,e.clientY]);
  ren.domElement.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||VIEWU||WALK)return;const o=pick(e),t=$('t3t');if(!o){const ti=TWR.length&&!TOUR&&!SUN?pickTower():-1;if(ti<0){t.hidden=true;return}const r=box.getBoundingClientRect();t.hidden=false;t.style.left=(e.clientX-r.left)+'px';t.style.top=(e.clientY-r.top)+'px';t.textContent=TWR[ti].n;return}const u=o.userData.u,r=box.getBoundingClientRect();
    t.hidden=false;t.style.left=(e.clientX-r.left)+'px';t.style.top=(e.clientY-r.top)+'px';t.textContent=`${u.u} · ${TYPE_EN[u.t]||u.t} · ${u.s.toLocaleString()} sqft`});
  ren.domElement.addEventListener('pointerup',e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>6||VIEWU)return;if(PSP.length){ray(e);const ph=rc.intersectObjects(PSP.filter(q=>q.visible))[0];if(ph){openPano(ph.object.userData.pano);return}}if(WALK){if(WALK.k==='free')freeTap(e);else WALK.stop=!WALK.stop;return}
    ray(e);if(SUN){const dh=rc.intersectObjects(DOTS)[0];if(dh){sunTo(dh.object.userData.hour);return}}const lh=rc.intersectObjects(LBL.filter(s=>s.visible&&s.parent&&s.parent.visible))[0];if(lh){showPlace(lh.object);return}
    const o=pick(e);if(!o){const ti=TWR.length&&!TOUR&&!SUN?pickTower():-1;if(ti>=0){showTower(ti);return}$('t3i').hidden=true;selTower(-1);if(dline){sc.remove(dline);dline=null}return}if(GUEST){viewFrom(o.userData.u);return}if(CMP){const u=o.userData.u;if(!CMP.includes(u)){CMP.push(u);if(CMP.length>2)CMP.shift()}paint();cmpCard();return}sel=o;paint();openU(o.userData.u.u)});
  function resize(){const w=box.clientWidth,h=box.clientHeight;ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
  addEventListener('resize',resize);resize();setSun(15.5,true);
  // ---- down to the street: zoom goes to the place under the finger, all the way to eye level; there you walk freely (stick, arrow keys, wheel, or a tap on the ground) ----
  const ZA={x:0,y:0,t:0,b:0},SOLID={x:1e9,z:1e9,R:260,g:new Map(),cov:[],n:0},FW={v:0,jx:0,jz:0,k:{},pin:null,pts:new Map()},GP=new THREE.Vector3();
  ctl.zoomSpeed=2.3;ctl.minDistance=24;
  const inPoly=(x,z,a)=>{let c=false;for(let i=0,j=a.length-2;i<a.length;j=i,i+=2)if((a[i+1]>z)!==(a[j+1]>z)&&x<(a[j]-a[i])*(z-a[i+1])/(a[j+1]-a[i+1])+a[i])c=!c;return c};
  const wetAt=(x,z)=>{if(typeof SAK==='undefined')return inPoly(x,z,BANK[0].concat(BANK[1]));const L=SITE.land;return inPoly(x,z,L.lake)||L.pools.some(p=>inPoly(x,z,p))||L.ponds.some(p=>inPoly(x,z,p))||L.rpool.some(p=>Math.hypot(x-p[0],z-p[1])<p[2])};
  // the ground under a walker: the pavement, the raised promenade, or the road where it climbs to its bridge (only when he is already on it)
  const floorAt=(x,z,f0)=>{let f=PROMH(x,z);if(typeof SAK==='undefined'){const h=Math.abs(SZF.LAT(x,z))<37?SZF.H(SZF.T(x,z)):0;if(h>.02&&Math.abs(h-(f0||0))<1.1)f=Math.max(f,h)}else f=0;return f};
  // the walls near a place, taken from the model itself: every upright face that a person would meet, kept as lines on the ground
  function solids(x,z){const S=SOLID,R=S.R,A=new THREE.Vector3(),B=new THREE.Vector3(),C=new THREE.Vector3(),M=new THREE.Matrix4(),bs=new THREE.Sphere();S.x=x;S.z=z;S.g=new Map();S.cov=[];S.n=0;
    const skip=new Set([sky,STARS,MAPG,SATG]);LIFE.forEach(f=>skip.add(f.m));
    const seg=(a,b)=>{if(Math.hypot(a[0]-b[0],a[1]-b[1])<.05)return;S.n++;const q=[a[0],a[1],b[0],b[1]],i0=Math.floor(Math.min(a[0],b[0])/8),i1=Math.floor(Math.max(a[0],b[0])/8),j0=Math.floor(Math.min(a[1],b[1])/8),j1=Math.floor(Math.max(a[1],b[1])/8);if((i1-i0+1)*(j1-j0+1)>900)return;for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const k=i*65536+j;let l=S.g.get(k);if(!l)S.g.set(k,l=[]);l.push(q)}};
    const tri=()=>{const lo=Math.min(A.y,B.y,C.y),hi=Math.max(A.y,B.y,C.y);if(hi<1.9)return;const x0=Math.min(A.x,B.x,C.x),x1=Math.max(A.x,B.x,C.x),z0=Math.min(A.z,B.z,C.z),z1=Math.max(A.z,B.z,C.z);if(x1<x-R||x0>x+R||z1<z-R||z0>z+R)return;
      if(lo>4&&x1>x-110&&x0<x+110&&z1>z-110&&z0<z+110){const ar=Math.abs((B.x-A.x)*(C.z-A.z)-(C.x-A.x)*(B.z-A.z));if(ar>.5)S.cov.push([A.x,A.z,B.x,B.z,C.x,C.z]);if(lo>6)return}
      // where the face crosses the height of a person's chest above the pavement
      const y=Math.max(2.05,lo+.001)<=2.9?Math.max(2.05,lo+.001):0;if(!y||hi<y)return;const p=[];[[A,B],[B,C],[C,A]].forEach(([a,b])=>{if((a.y<y)!==(b.y<y)){const k=(y-a.y)/(b.y-a.y);p.push([a.x+(b.x-a.x)*k,a.z+(b.z-a.z)*k])}});if(p.length>1)seg(p[0],p[1])};
    const mesh=(m,W)=>{const g=m.geometry,P=g.attributes.position,I=g.index;if(!P)return;if(!g.boundingSphere)g.computeBoundingSphere();bs.copy(g.boundingSphere).applyMatrix4(W);if(Math.hypot(bs.center.x-x,bs.center.z-z)>bs.radius+R)return;const n=I?I.count:P.count,s=g.drawRange,a0=s.start||0,a1=Math.min(n,s.count===Infinity?n:a0+s.count);
      for(let i=a0;i+2<a1;i+=3){const a=I?I.getX(i):i,b=I?I.getX(i+1):i+1,c=I?I.getX(i+2):i+2;A.fromBufferAttribute(P,a).applyMatrix4(W);B.fromBufferAttribute(P,b).applyMatrix4(W);C.fromBufferAttribute(P,c).applyMatrix4(W);tri()}};
    (function go(o){if(!o.visible||skip.has(o)||o.isSprite)return;if(o.isInstancedMesh){const q=o.geometry.attributes.position;if(o.instanceMatrix.usage!==THREE.DynamicDrawUsage&&q&&q.count<420&&o.count<4000&&!o.userData.life){/* small things as they are */for(let i=0;i<o.count;i++){o.getMatrixAt(i,M);M.premultiply(o.matrixWorld);const dx=M.elements[12]-x,dz=M.elements[14]-z;if(dx*dx+dz*dz<R*R)mesh(o,M)}}
        // parked cars and the like: a box round each
        else if(o.instanceMatrix.usage!==THREE.DynamicDrawUsage&&q&&o.count<4000){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();const b=o.geometry.boundingBox;for(let i=0;i<o.count;i++){o.getMatrixAt(i,M);M.premultiply(o.matrixWorld);const dx=M.elements[12]-x,dz=M.elements[14]-z;if(dx*dx+dz*dz>R*R)continue;A.set(b.min.x,b.min.y,b.min.z).applyMatrix4(M);B.set(b.max.x,b.max.y,b.max.z).applyMatrix4(M);const t=Math.max(A.y,B.y)-Math.min(A.y,B.y),w=Math.hypot(A.x-B.x,A.z-B.z);if(t<.9||t>3.6||w<2.5||w>9||Math.min(A.y,B.y)>1.9)continue;const c=[[b.min.x,b.min.z],[b.max.x,b.min.z],[b.max.x,b.max.z],[b.min.x,b.max.z]].map(e=>{C.set(e[0],0,e[1]).applyMatrix4(M);return[C.x,C.z]});c.forEach((e,k)=>seg(e,c[(k+1)%4]))}}}else if(o.isMesh)mesh(o,o.matrixWorld);o.children.forEach(go)})(sc)}
  const wallD=(x,z)=>{let d=1e9;const i=Math.floor(x/8),j=Math.floor(z/8);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const l=SOLID.g.get((i+a)*65536+j+b);if(l)for(const s of l){const dx=s[2]-s[0],dz=s[3]-s[1],k=Math.max(0,Math.min(1,((x-s[0])*dx+(z-s[1])*dz)/(dx*dx+dz*dz))),e=Math.hypot(s[0]+dx*k-x,s[1]+dz*k-z);if(e<d)d=e}}return d};
  const roofed=(x,z)=>SOLID.cov.some(t=>{const s=(a,b,c,d)=>(x-c)*(b-d)-(a-c)*(z-d),d1=s(t[0],t[1],t[2],t[3]),d2=s(t[2],t[3],t[4],t[5]),d3=s(t[4],t[5],t[0],t[1]);return !((d1<0||d2<0||d3<0)&&(d1>0||d2>0||d3>0))});
  const crosses=(x0,z0,x1,z1)=>{const seen=new Set(),n=Math.ceil(Math.hypot(x1-x0,z1-z0)/4)+1;for(let q=0;q<=n;q++){const k=Math.floor((x0+(x1-x0)*q/n)/8)*65536+Math.floor((z0+(z1-z0)*q/n)/8);if(seen.has(k))continue;seen.add(k);const l=SOLID.g.get(k);if(l)for(const s of l){const r=(a,b,c,d,e,f)=>(c-a)*(f-b)-(d-b)*(e-a);if(r(x0,z0,x1,z1,s[0],s[1])*r(x0,z0,x1,z1,s[2],s[3])<0&&r(s[0],s[1],s[2],s[3],x0,z0)*r(s[0],s[1],s[2],s[3],x1,z1)<0)return true}}return false};
  // the nearest open place to stand: outside, clear of the walls and of the water, on the viewer's side of whatever is in the way
  // (first a place with room round it and something to look at ahead; if there is none, any open ground)
  function openSpot(x,z,h){for(const[W,A,R]of[[6,17,75],[4,11,95],[2.2,0,130]])for(let r=0;r<R;r+=r<30?2.5:5){const n=r?Math.max(8,Math.round(r*.9)):1;for(let i=0;i<n;i++){const a=h+Math.PI+(i%2?-1:1)*Math.ceil(i/2)*2*Math.PI/n,px=x+Math.sin(a)*r,pz=z+Math.cos(a)*r;if(wallD(px,pz)<W||wetAt(px,pz)||roofed(px,pz))continue;const g=r>4?a+Math.PI:h;if(A&&crosses(px,pz,px+Math.sin(g)*A,pz+Math.cos(g)*A))continue;return[px,pz]}}return null}
  // the point of the ground (or of a home of the building) that a place on the screen shows
  const OWN=typeof SAK==='undefined'?[{c:[0,0,48],h:TOP*FH}]:Object.keys(SITE.bld).map(k=>({p:SITE.bld[k].sl[0],h:SITE.bld[k].sl.length*FH}));
  function under(nx,ny){mv.set(nx,ny);rc.setFromCamera(mv,cam);const o=rc.ray.origin,d=rc.ray.direction,D=cam.position.distanceTo(ctl.target);let t=d.y<-.01?(1-o.y)/d.y:1e9;t=Math.min(t,Math.max(D*2.2,60));
    // the project's own buildings first: walk along the line of sight near them
    {const b=-(o.x*d.x+o.z*d.z)/Math.max(1e-6,d.x*d.x+d.z*d.z),w=260/Math.max(.05,Math.hypot(d.x,d.z));for(let q=Math.max(0,b-w);q<Math.min(t,b+w);q+=3){const x=o.x+d.x*q,y=o.y+d.y*q,z=o.z+d.z*q;if(OWN.some(B=>y<B.h&&(B.c?Math.hypot(x-B.c[0],z-B.c[1])<B.c[2]:inPoly(x,z,B.p)))){t=q;break}}}
    // then the towers around
    const i=TWR.length?pickTower():-1;if(i>=0){const T=TWR[i],q=Math.max(0,((T.x-o.x)*d.x+(T.z-o.z)*d.z)/Math.max(1e-6,d.x*d.x+d.z*d.z)-22);if(q<t&&o.y+d.y*q<T.hr)t=q}
    return o.clone().addScaledVector(d,t)}
  function toStreet(P,at){if(WALK&&WALK.k==='free')return true;const dir=new THREE.Vector3();cam.getWorldDirection(dir);let h=Math.atan2(dir.x,dir.z);if(Math.hypot(dir.x,dir.z)<.05){const u=new THREE.Vector3(0,1,0).applyQuaternion(cam.quaternion);h=Math.atan2(u.x,u.z)}
    let FX=null;if(!P){const g=under(0,0);if(Math.hypot(g.x,g.z)<(typeof SAK==='undefined'?75:230)||(Math.hypot(ctl.target.x,ctl.target.z)<40&&cam.position.distanceTo(ctl.target)>250)){FX=typeof SAK==='undefined'?[-1,-70,30,-42]:[-159.4,-18.6,-135,-30];P=new THREE.Vector3(FX[0],1,FX[1])}else P=Math.hypot(g.x-cam.position.x,g.z-cam.position.z)<1500?g:new THREE.Vector3(ctl.target.x,0,ctl.target.z)}
    const p0=cam.position.clone(),q0=cam.position.clone().addScaledVector(dir,60),f0=cam.fov;if(WALK)walkOn(false);walkOn(true);
    sc.updateMatrixWorld(true);solids(P.x,P.z);const s=FX&&wallD(P.x,P.z)>1.5?[P.x,P.z]:openSpot(P.x,P.z,h);if(!s){walkOn(false);alertMsg('There is no open ground here. Try a street beside it.');return false}
    if(FX)h=Math.atan2(FX[2]-FX[0],FX[3]-FX[1]);else if(Math.hypot(P.x-s[0],P.z-s[1])>4)h=Math.atan2(P.x-s[0],P.z-s[1]);
    Object.assign(WALK,{k:'free',x:s[0],z:s[1],f:floorAt(s[0],s[1],0),h,yaw:0,pitch:.12,go:null,near:1,drop:{t0:performance.now(),ms:Math.min(2200,900+p0.distanceTo(tmp.set(s[0],3,s[1]))*.8),p0,q0,f0}});cam.position.copy(p0);cam.lookAt(q0);cam.fov=f0;cam.updateProjectionMatrix();FW.v=0;FW.pts.clear();walkInfo();return true}
  function upAgain(){if(!WALK||WALK.k!=='free')return;const e=cam.position.clone(),a=(WALK.h||0)+WALK.yaw,g=new THREE.Vector3(e.x,1,e.z),t=e.clone().add(new THREE.Vector3(Math.sin(a)*12,0,Math.cos(a)*12));walkOn(false);cam.position.copy(e);ctl.target.copy(t);ZA.t=0;const R=Math.hypot(e.x,e.z),b0=R>12?Math.atan2(e.x,e.z):a+Math.PI;let b=b0;for(let i=0;i<12;i++){b=b0+(i%2?-1:1)*Math.ceil(i/2)*.52;let hi=0;for(let d=20;d<=130;d+=10)hi=Math.max(hi,topAt(e.x+Math.sin(b)*d,e.z+Math.cos(b)*d));if(hi<60)break}flyTo(new THREE.Vector3(e.x+Math.sin(b)*125,110,e.z+Math.cos(b)*125),g,1100)}
  const freeInfo=()=>{Object.values(WALKS).forEach(w=>{if(w.line)w.line.visible=false});$('t3i').hidden=false;$('t3i').innerHTML=`<b>Street level</b>${MOB?'Drag to look · stick to walk · tap the ground to go there':'Drag to look · arrow keys or wheel to walk · click the ground to go there'}<div class="wk"><button data-fr="up">⬆ Back up</button><button data-w="tower">${WALKS.tower.n}</button></div>`};
  $('t3i').addEventListener('click',e=>{if(e.target.closest('[data-fr=up]'))upAgain()});
  box.insertAdjacentHTML('beforeend','<div class="fstk" id="fstk" hidden aria-label="Walk"><i></i></div>');
  {const el=$('fstk'),kn=el.firstChild;let id=null;const mvk=e=>{const r=el.getBoundingClientRect(),q=r.width/2;let x=(e.clientX-r.left-q)/q,y=(e.clientY-r.top-q)/q;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}FW.jx=Math.abs(x)<.12?0:x;FW.jz=Math.abs(y)<.12?0:-y;kn.style.transform=`translate(${x*q*.62}px,${y*q*.62}px)`};
    el.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();id=e.pointerId;try{el.setPointerCapture(id)}catch(x){}if(WALK)WALK.go=null;mvk(e)});el.addEventListener('pointermove',e=>{if(e.pointerId===id)mvk(e)});['pointerup','pointercancel','lostpointercapture'].forEach(k=>el.addEventListener(k,e=>{if(e.pointerId!==id)return;id=null;FW.jx=FW.jz=0;kn.style.transform=''}))}
  const ARW={ArrowUp:'f',ArrowDown:'b',ArrowLeft:'l',ArrowRight:'r',KeyW:'f',KeyS:'b',KeyA:'l',KeyD:'r'};
  addEventListener('keydown',e=>{if(!WALK||WALK.k!=='free'||VIEW!=='tower'||document.querySelector('dialog[open]')||/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement||{}).tagName||''))return;if(e.key==='Escape'){upAgain();return}const k=ARW[e.code];if(!k||e.ctrlKey||e.metaKey||e.altKey)return;e.preventDefault();FW.k[k]=1;FW.fast=e.shiftKey;WALK.go=null});
  addEventListener('keyup',e=>{const k=ARW[e.code];if(k)FW.k[k]=0});addEventListener('blur',()=>{FW.k={}});
  const cvs=ren.domElement,ndc=(x,y)=>{const r=cvs.getBoundingClientRect();return[(x-r.left)/r.width*2-1,-(y-r.top)/r.height*2+1]};
  cvs.addEventListener('wheel',e=>{if(WALK&&WALK.k==='free'){e.preventDefault();if(WALK.drop)return;if(e.deltaY<0){WALK.go=null;WALK.out=0;FW.v=Math.min(18,FW.v+8)}else{WALK.out=(WALK.out||0)+Math.min(120,Math.abs(e.deltaY)*(e.deltaMode?33:1));if(WALK.out>240)upAgain()}return}
    if(WALK||TOUR||VIEWU||SUN)return;ctl.zoomSpeed=2.3;const p=ndc(e.clientX,e.clientY);ZA.x=p[0];ZA.y=p[1];ZA.t=performance.now();ZA.b=0;
    // already as near as it gets (to the front of the tower, say) and still asking for more: then down to the street in front of it
    if(e.deltaY<0&&atMin()){if(++ZA.n>3){ZA.n=0;e.preventDefault();e.stopImmediatePropagation();toStreet(under(p[0],p[1]))}}else ZA.n=0},{passive:false,capture:true});
  // two fingers: from above they zoom to the place between them; on the street, apart is forward and together is back up
  const atMin=()=>!FLY&&cam.position.distanceTo(ctl.target)<=ctl.minDistance*1.08;ZA.n=0;
  const two=()=>{const a=[...FW.pts.values()];return a.length===2?[(a[0][0]+a[1][0])/2,(a[0][1]+a[1][1])/2,Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])]:null};
  cvs.addEventListener('pointerdown',e=>{ctl.zoomSpeed=e.pointerType==='touch'?1.25:2.3;if(e.pointerType!=='touch')return;FW.pts.set(e.pointerId,[e.clientX,e.clientY]);const q=two();FW.pin=q;if(q){wdrag=null;FW.min=!WALK&&!TOUR&&!VIEWU&&!SUN&&atMin()}},true);
  addEventListener('pointermove',e=>{if(!FW.pts.has(e.pointerId))return;FW.pts.set(e.pointerId,[e.clientX,e.clientY]);const q=two();if(!q||!FW.pin)return;if(WALK&&WALK.k==='free'){wdrag=null;const d=q[2]-FW.pin[2];if(WALK.drop)return;if(d>14){FW.v=Math.min(16,FW.v+d*.12);FW.pin=q}else if(d<-70)upAgain();return}if(!WALK&&!TOUR&&!VIEWU&&!SUN){const p=ndc(q[0],q[1]);ZA.x=p[0];ZA.y=p[1];ZA.t=performance.now();ZA.b=0;if(FW.min&&q[2]-FW.pin[2]>50){FW.min=false;toStreet(under(p[0],p[1]))}}},true);
  ['pointerup','pointercancel'].forEach(k=>addEventListener(k,e=>{FW.pts.delete(e.pointerId);FW.pin=null;if(FW.pts.size)FW.multi=performance.now()},true));
  // after each step of the controls: keep the place under the finger where it is while the picture grows, and land when there is no more height to lose
  let ZD=0,ZPP=null,ZPT=0;
  function zoomAt(){const d=cam.position.distanceTo(ctl.target),live=performance.now()-ZA.t<700;if(live&&ZD&&!FLY&&d<ZD*.9995){if(!ZPP||ZPT!==ZA.x+ZA.y*7){ZPT=ZA.x+ZA.y*7;ZPP=under(ZA.x,ZA.y)}const k=(1-d/ZD);GP.copy(ZPP).sub(ctl.target).multiplyScalar(k);cam.position.add(GP);ctl.target.add(GP);if(d<=ctl.minDistance*1.06&&ctl.target.y<16){ZA.t=0;ZD=0;const p=ZPP;ZPP=null;toStreet(p);return}}
    else if(!live)ZPP=null;ZD=d}
  function freeStep(now){const W=WALK,dt=Math.min(.06,Math.max(0,(now-W.last)/1000));W.last=now;const eye=2.75;
    if(DAY){if(!W.sv||dl.target.position.lengthSq()<1e-6){W.sv=dl.position.clone().sub(dl.target.position);Object.assign(dl.shadow.camera,{left:-95,right:95,top:95,bottom:-95});dl.shadow.camera.updateProjectionMatrix();dl.shadow.normalBias=.14;dl.shadow.bias=-.0004}dl.target.position.set(W.x,0,W.z);dl.position.copy(dl.target.position).add(W.sv);dl.target.updateMatrixWorld()}
    let vx=0,vz=0;if(!W.drop){const a=W.h+W.yaw,s=Math.sin(a),c=Math.cos(a),K=FW.k,run=FW.fast?15:6.5;let f=(K.f?1:0)-(K.b?1:0),r=(K.r?1:0)-(K.l?1:0),sp=run;if(FW.jx||FW.jz){f=FW.jz;r=FW.jx;sp=9*Math.hypot(FW.jx,FW.jz);const l=Math.hypot(f,r);f/=l;r/=l}
        vx=(s*f-c*r)*sp;vz=(c*f+s*r)*sp;if(FW.v>.05){vx+=s*FW.v;vz+=c*FW.v;FW.v*=Math.exp(-dt*2.4)}else FW.v=0;
        if(W.go){const dx=W.go[0]-W.x,dz=W.go[1]-W.z,l=Math.hypot(dx,dz);if(l<.5)W.go=null;else{const q=Math.min(14,2+l*1.3);vx+=dx/l*q;vz+=dz/l*q}}
        W.sx=(W.sx||0)+(vx-(W.sx||0))*Math.min(1,dt*9);W.sz=(W.sz||0)+(vz-(W.sz||0))*Math.min(1,dt*9);
        const L=Math.hypot(W.sx,W.sz)*dt,n=Math.max(1,Math.ceil(L/.35)),ok=(x,z)=>wallD(x,z)>.75&&!wetAt(x,z),x0=W.x,z0=W.z;for(let i=0;i<n&&L>1e-4;i++){const mx=W.sx*dt/n,mz=W.sz*dt/n,stuck=!ok(W.x,W.z),far=(x,z)=>ok(x,z)||(stuck&&wallD(x,z)>wallD(W.x,W.z)&&!wetAt(x,z));if(far(W.x+mx,W.z+mz)){W.x+=mx;W.z+=mz}else if(far(W.x+mx,W.z))W.x+=mx;else if(far(W.x,W.z+mz))W.z+=mz;else break}
        if(W.go&&L>.01&&Math.hypot(W.x-x0,W.z-z0)<L*.12){if((W.jam=(W.jam||0)+dt)>.5)W.go=null}else W.jam=0;
        const R=Math.hypot(W.x,W.z);if(R>6400){W.x*=6400/R;W.z*=6400/R}
        if(Math.hypot(W.x-SOLID.x,W.z-SOLID.z)>SOLID.R*.72)solids(W.x,W.z);W.f+=(floorAt(W.x,W.z,W.f)-W.f)*Math.min(1,dt*8)}
    const a=W.h+W.yaw,y=eye+W.f;GP.set(W.x+Math.sin(a)*Math.cos(W.pitch)*12,y+Math.sin(W.pitch)*12,W.z+Math.cos(a)*Math.cos(W.pitch)*12);tmp.set(W.x,y,W.z);
    if(W.drop){const q=W.drop,k=S01((now-q.t0)/q.ms);tmp.lerpVectors(q.p0,tmp,k);GP.lerpVectors(q.q0,GP,k);cam.fov=q.f0+(66-q.f0)*k;cam.updateProjectionMatrix();if(k>=1)W.drop=null}
    W.near=Math.max(.5,Math.min(8,(tmp.y-4)*.12));cam.position.copy(tmp);cam.lookAt(GP);ctl.target.copy(GP)}
  function freeTap(e){if(!WALK||WALK.drop||performance.now()-(FW.multi||0)<400)return;ray(e);const o=rc.ray.origin,d=rc.ray.direction;if(d.y>-.012)return;const t=(1.05+WALK.f-o.y)/d.y,x=o.x+d.x*t,z=o.z+d.z*t,l=Math.hypot(x-WALK.x,z-WALK.z);if(l>140||l<.8)return;WALK.go=[x,z]}
  const tmp=new THREE.Vector3();
  (function loop(now){requestAnimationFrame(loop);{const h=REAL&&SKHY()&&!VIEWU;if(h!==SKHYV){SKHYV=h;paint()}}if(VIEW!=='tower')return;if(FLY&&!TOUR){const k=S01((performance.now()-FLY.t0)/FLY.ms);cam.position.lerpVectors(FLY.p0,FLY.p1,k);ctl.target.lerpVectors(FLY.q0,FLY.q1,k);if(k>=1)FLY=null}
    if(GUEST){box.classList.toggle('gbusy',!!(VIEWU||WALK||TOUR));if(GRING)GRING.visible=!VIEWU}if(TOUR){tourStep(performance.now());if(TOUR)cam.lookAt(ctl.target)}else if(WALK)walkStep(performance.now());else if(SUN&&SUNCAM)cam.lookAt(ctl.target);else{ctl.update();if(!VIEWU)zoomAt()}if(!!(WALK&&WALK.k==='free')===$('fstk').hidden){const on=$('fstk').hidden;$('fstk').hidden=!on;box.classList.toggle('street',on);$('t3x').querySelector('[data-x=street]').classList.toggle('on',on);$('t3x').querySelector('[data-x=walk]').classList.toggle('on',!!WALK&&!on);FW.k={};FW.jx=FW.jz=0}if(ACCG.visible)accStep(performance.now());if(INC)incStep(performance.now());
    {const now=performance.now();if(CTX.visible)lifeStep(now);TRAINS.forEach(t=>{const s=t.at((now/1000+t.off*t.T)%t.T);t.cars.forEach((m,k)=>{const u=(s+(2-k)*17.7)/t.L;m.visible=u>0&&u<1;if(!m.visible)return;const A=t.c.getPointAt(u),tg=t.c.getTangentAt(u);m.position.copy(A);m.rotation.y=Math.atan2(tg.x,tg.z)})});const nq=DAY?NK:1;NIGHTM.forEach(q=>{q[0].emissiveIntensity=q[1]+(q[2]-q[1])*nq});NIGHTL.forEach(q=>{q[0].lightMapIntensity=q[1]*nq});WATU.uT.value=now/1000;WATU.uSunDir.value.copy(dl.position).normalize();WATU.uSun.value.copy(dl.color).multiplyScalar(DAY?dl.intensity*(1-.6*NK):.2);WATU.uDeep.value.setRGB(.02-.012*nq,.21-.17*nq,.27-.2*nq);
      WFALL.forEach(m=>{m.map.offset.y=(now/1000*.6)%1;m.opacity=m.userData.o*(.55+.6*nq);m.color.setHSL(.57+.07*Math.sin(now/5000),.55*nq,.8)});if(GLOWP){GLOWP.visible=nq>.04;GLOWP.material.opacity=.9*nq}if(FAIRY){FAIRY.visible=nq>.04;FAIRY.material.opacity=nq}
      // if frames stay slow, draw fewer pixels (phones): never below the screen's own size
      const dt=now-(FT[0]||now);FT[0]=now;if(dt<400){FT[1]=FT[1]*.95+dt*.05;FT[2]++}if(FT[2]>140&&FT[1]>44&&ren.getPixelRatio()>1){ren.setPixelRatio(Math.max(1,ren.getPixelRatio()-.25));resize();FT[2]=0}}if(!VIEWU&&!TOUR&&!WALK){if(cam.position.y<6)cam.position.y=6;if(!SUN&&ctl.target.y<0)ctl.target.y=0;const cr=Math.hypot(cam.position.x,cam.position.z);if(false){const k=85/Math.max(cr,1);cam.position.x*=k;cam.position.z*=k;if(cr<1)cam.position.z=85}}
  if(!VIEWU&&!TOUR&&!WALK){const t=ctl.target,r=Math.hypot(t.x,t.z),R0=6500;if(r>R0){const k=1-R0/r;cam.position.x-=t.x*k;cam.position.z-=t.z*k;t.x-=t.x*k;t.z-=t.z*k}}sky.position.copy(cam.position);STARS.position.copy(cam.position);sky.scale.setScalar(cam.far>41000?cam.far*.95/20000:1);
    const LK=Math.min(1,.45+cam.aspect*.55);{const dT=cam.position.distanceTo(ctl.target),nr=VIEWU?.3:WALK?(WALK.k==='free'&&WALK.near)||.5:TOUR&&TOUR.nr?TOUR.nr:Math.max(4,Math.min(Math.max(260,cam.position.y*.03),Math.min(cam.position.y*.3,dT*.04)));if(Math.abs(nr-cam.near)>cam.near*.15){cam.near=nr;cam.updateProjectionMatrix()}
      const cd=cam.position.length(),sh=DAY&&(SUN||!!TOUR||(dl.castShadow?cd<4600:cd<3800));if(dl.castShadow!==sh)dl.castShadow=sh;
      const nearHC=LMODE==='city'||LMODE==='hc'||(LMODE==='all'&&!SUN&&cam.position.distanceTo(tmp.set(240,150,-130))<2800);HCL.forEach(sp=>sp.visible=nearHC)}if(STREET&&!WALK){const q=TOUR&&TOUR.SEQ[TOUR.i],v=TOUR?!!(q&&q.street):cam.position.y<600&&Math.hypot(cam.position.x-120,cam.position.z+100)<1100;if(v!==STV){STV=v;STREET.visible=v;STW.forEach(m=>m.visible=false)}}/* the streets built by hand show in the tour's scenes at street level, and in the ordinary view whenever the camera is close enough to see them */gdStep(now);labelsStep(LK);draw();if(TOUR&&(TOUR.grab||TOUR.xg))tsnap()})();
  ['access','income'].forEach(k=>{const b=$('t3x').querySelector('[data-x='+k+']');if(b)b.hidden=true});$('t3ar').hidden=true;{const b=$('t3x').querySelector('[data-x=reach]');if(b)b.textContent='🚗 Drive times'}{const b=$('t3f').querySelector('[data-t=avail]');if(b)b.hidden=true;$('t3q').placeholder='🔍 Find B-911'}DAY=true;setReal(true);
  T3={sak:1,SITE,skGoHome,skHome,resize,paint,viewFrom,cam,ctl,tw,sc,showTower,get towers(){return TWR},get TOUR(){return TOUR},stopTour,get GDW(){return GDW},get GDL(){return GDL},get GD(){return GD},gdAll,ren,startTour,get WALK(){return WALK},toStreet,upAgain,solids,SOLID,wallD,wetAt,roofed,openSpot,zoomBy,FW,walkOn,openPano,walkAt:v=>{if(WALK){WALK.s=Math.max(0,Math.min(1,v));WALK.h=undefined;WALK.e=undefined}}};return T3}
