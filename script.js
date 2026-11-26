/* ===== CONTENT: edit freely, the 3D scene reads from this ===== */
const CORE={name:"The Core",theme:"Identity · Origin · Connection",desc:"The center of everything. Every world here orbits one person: Putra Dif Wajong. Pick a planet to see which part of me it holds.",colors:["#ffe9a8","#ffffff"]};
const WORLDS=[
{id:"verdant",name:"Verdant",theme:"Nature",orbit:16,size:1.5,colors:["#1f9d6e","#2fd1c0"],desc:"Calm and life. Forests, water and quiet places. A gallery of the places that calm me."},
{id:"resonance",name:"Resonance",theme:"Music",orbit:24,size:2.1,colors:["#6f56d9","#c9c6ff"],rings:true,featured:true,desc:"Emotional and expressive. A crystalline world of violet storms and silver rings that hum with sound. The first world being developed."},
{id:"atelier",name:"Atelier",theme:"Art",orbit:32,size:1.7,colors:["#f0a15a","#ef7c8e"],desc:"Imagination in amber and coral. A home for drawings, designs and visual experiments."},
{id:"nexus",name:"Nexus",theme:"Technology",orbit:40,size:1.8,colors:["#19b8e8","#3a62ff"],desc:"Discovery in cyan and electric blue. My portfolio: the code, tools and projects I build."},
{id:"arcadia",name:"Arcadia",theme:"Gaming",orbit:48,size:2.2,colors:["#3a5bff","#d44fd0"],desc:"Adventure in blue and magenta. Favorite games, worlds and the stories inside them."},
{id:"memoria",name:"Memoria",theme:"Experiences",orbit:56,size:1.6,colors:["#d9a441","#8f5a2b"],desc:"Reflection in gold and bronze. Trips, events and moments worth keeping."},
{id:"horizon",name:"Horizon",theme:"Future · Dreams · Possibilities",orbit:65,size:2.4,colors:["#e8d9a0","#1b2a5e"],desc:"Pale gold against midnight blue. What I hope to become, and what comes next."}
];



if(typeof THREE==='undefined'){document.body.insertAdjacentHTML('beforeend','<p style="position:fixed;inset:0;display:grid;place-items:center;z-index:20;text-align:center;padding:24px">Library 3D gagal dimuat. Periksa koneksi internet lalu muat ulang halaman.</p>')}
const cv=document.getElementById('c');
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true});
R.setPixelRatio(Math.min(devicePixelRatio,innerWidth<700?1.5:2));
const S=new THREE.Scene();S.background=new THREE.Color(0x04050d);
const cam=new THREE.PerspectiveCamera(55,1,.1,2000);
function resize(){R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
addEventListener('resize',resize);resize();

function glowTex(c){const g=document.createElement('canvas');g.width=g.height=256;const x=g.getContext('2d');const r=x.createRadialGradient(128,128,0,128,128,128);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.18,c);r.addColorStop(.5,'rgba(255,170,60,.18)');r.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=r;x.fillRect(0,0,256,256);return new THREE.CanvasTexture(g)}
function surfTex(a,b,seed){const g=document.createElement('canvas');g.width=512;g.height=256;const x=g.getContext('2d');let s=seed;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
 const l=x.createLinearGradient(0,0,0,256);l.addColorStop(0,a);l.addColorStop(.5,b);l.addColorStop(1,a);x.fillStyle=l;x.fillRect(0,0,512,256);
 for(let i=0;i<260;i++){x.globalAlpha=.05+rnd()*.12;x.fillStyle=rnd()>.5?a:b;const y=rnd()*256;x.beginPath();x.ellipse(rnd()*512,y,20+rnd()*90,2+rnd()*10,0,0,7);x.fill()}
 x.globalAlpha=1;const t=new THREE.CanvasTexture(g);t.wrapS=THREE.RepeatWrapping;return t}

// stars
(function(){const n=2500,p=new Float32Array(n*3);for(let i=0;i<n;i++){const u=Math.random()*2-1,a=Math.random()*Math.PI*2,q=Math.sqrt(1-u*u),m=500+Math.random()*400;p.set([q*Math.cos(a)*m,u*m,q*Math.sin(a)*m],i*3)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));S.add(new THREE.Points(g,new THREE.PointsMaterial({color:0xcfd6ff,size:1.6,sizeAttenuation:false,transparent:true,opacity:.85})))})();

// ===== grand planet helpers =====
const extra=[];
const tex=c=>{const t=new THREE.CanvasTexture(c);t.wrapS=THREE.RepeatWrapping;t.anisotropy=4;return t};
function hash(x,y,s){const n=Math.sin(x*127.1+y*311.7+s*74.7)*43758.5453;return n-Math.floor(n)}
function vnoise(x,y,s,P){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf),h=(a,b)=>hash(((a%P)+P)%P,b,s);return (h(xi,yi)*(1-u)+h(xi+1,yi)*u)*(1-v)+(h(xi,yi+1)*(1-u)+h(xi+1,yi+1)*u)*v}
function fbm(u,v,s,B,o){let t=0,a=.5;for(let i=0;i<o;i++){const f=Math.pow(2,i);t+=a*vnoise(u*B*f,v*B*f*.5,s+i*7,B*f);a*=.5}return t/(1-Math.pow(.5,o))*.5+.0}
function planetTex(w,seed){const W=512,H=256,mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},c1=mk(),c2=mk(),x1=c1.getContext('2d'),x2=c2.getContext('2d'),i1=x1.createImageData(W,H),i2=x2.createImageData(W,H);
 const A=new THREE.Color(w.colors[0]),B=new THREE.Color(w.colors[1]),D=A.clone().multiplyScalar(.3),L=B.clone().lerp(new THREE.Color(1,1,1),.5),O=B.clone().multiplyScalar(.5),col=new THREE.Color(),kd=w.kind;
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const u=i/W,v=j/H;let n;
  if(kd==='gas'){n=.5+.5*Math.sin((v+fbm(u,v,seed,3,4)*.8)*Math.PI*(9+seed%6));n=n*.6+fbm(u,v,seed+3,6,4)*.8}else n=fbm(u,v,seed,4,6)*2;
  n=Math.max(0,Math.min(1,n));
  if(kd==='land'){if(n<.5)col.copy(O).lerp(B,n/.5);else col.copy(A).lerp(L,Math.max(0,(n-.62)*3))}
  else if(kd==='crystal'){const e=Math.abs(n-.5)*4;col.copy(A).lerp(B,Math.min(1,e)).lerp(L,Math.max(0,e-1.2))}
  else{if(n<.4)col.copy(D).lerp(A,n/.4);else if(n<.7)col.copy(A).lerp(B,(n-.4)/.3);else col.copy(B).lerp(L,(n-.7)/.3)}
  const k=(j*W+i)*4;i1.data[k]=col.r*255;i1.data[k+1]=col.g*255;i1.data[k+2]=col.b*255;i1.data[k+3]=255;i2.data[k]=i2.data[k+1]=i2.data[k+2]=n*255;i2.data[k+3]=255}
 x1.putImageData(i1,0,0);x2.putImageData(i2,0,0);return{map:tex(c1),bump:tex(c2)}}
function cloudTex(s){const W=512,H=256,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),im=x.createImageData(W,H);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const n=fbm(i/W,j/H,s+50,5,5)*2,a=Math.max(0,Math.min(1,(n-.5)*3)),k=(j*W+i)*4;im.data[k]=im.data[k+1]=im.data[k+2]=255;im.data[k+3]=a*210}x.putImageData(im,0,0);return tex(c)}
function atmo(r,color,p){return new THREE.Mesh(new THREE.SphereGeometry(r,48,32),new THREE.ShaderMaterial({uniforms:{c:{value:new THREE.Color(color)},p:{value:p}},vertexShader:'varying vec3 vN;varying vec3 vV;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',fragmentShader:'uniform vec3 c;uniform float p;varying vec3 vN;varying vec3 vV;void main(){float f=pow(1.-abs(dot(vN,vV)),p);gl_FragColor=vec4(c,f*.9);}',transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}))}
const KIND={verdant:'land',resonance:'crystal',atelier:'gas',nexus:'rock',arcadia:'gas',memoria:'rock',horizon:'gas'};
const MOONS={verdant:[[2.6,.28,.5]],atelier:[[2.7,.24,.6]],arcadia:[[2.5,.34,.35],[3.3,.2,-.25]],memoria:[[2.8,.3,.4]],horizon:[[2.4,.4,.2]]};
const RINGS={nexus:'#5fd7ff',horizon:'#f1deaa'};
let MT=null;
// core
const core=new THREE.Mesh(new THREE.SphereGeometry(4,48,32),new THREE.MeshBasicMaterial({map:planetTex({colors:['#ff8a1c','#fff1b5'],kind:'rock'},5).map}));S.add(core);
const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex('rgba(255,205,110,.55)'),blending:THREE.AdditiveBlending,depthWrite:false}));glow.scale.set(34,34,1);S.add(glow);
S.add(new THREE.PointLight(0xfff0cc,1.7,0,0));S.add(new THREE.AmbientLight(0x2a2f55,.55));
core.userData={core:true};

const planets=[],pick=[core],labelsEl=document.getElementById('labels');
WORLDS.forEach((w,i)=>{
 const kd=KIND[w.id]||'rock',T=planetTex({colors:w.colors,kind:kd},11+i*37),cr=kd==='crystal';
 const m=new THREE.Mesh(new THREE.SphereGeometry(w.size,64,48),new THREE.MeshStandardMaterial({map:T.map,bumpMap:T.bump,bumpScale:kd==='gas'?0:cr?1.2:.7,roughness:cr?.28:.85,metalness:cr?.35:.05,emissive:new THREE.Color(w.colors[0]),emissiveIntensity:cr?.14:.07}));
 m.add(atmo(w.size*1.14,w.colors[1],2.6));
 if(kd==='land'||w.id==='nexus'){const cl=new THREE.Mesh(new THREE.SphereGeometry(w.size*1.025,48,32),new THREE.MeshStandardMaterial({map:cloudTex(i),transparent:true,depthWrite:false,roughness:1}));m.add(cl);extra.push(dt=>{cl.rotation.y+=dt*.05})}
 if(RINGS[w.id])[[1.45,1.9,.22],[1.95,2.05,.42],[2.15,2.7,.16]].forEach(s=>{const rm=new THREE.Mesh(new THREE.RingGeometry(w.size*s[0],w.size*s[1],128),new THREE.MeshBasicMaterial({color:RINGS[w.id],transparent:true,opacity:s[2],side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));rm.rotation.x=Math.PI/2.4;m.add(rm)});
 (MOONS[w.id]||[]).forEach((mo,k)=>{MT=MT||planetTex({colors:['#6b6b73','#cbc8c0'],kind:'rock'},3);const mm=new THREE.Mesh(new THREE.SphereGeometry(mo[1],32,24),new THREE.MeshStandardMaterial({map:MT.map,bumpMap:MT.bump,bumpScale:.8,roughness:1})),d=w.size*mo[0];let a=k*2.3;m.add(mm);extra.push(dt=>{a+=mo[2]*dt;mm.position.set(Math.cos(a)*d,Math.sin(a*.7)*d*.12,Math.sin(a)*d)})});
 const pivot=new THREE.Group();pivot.rotation.x=(i%3-1)*.05;S.add(pivot);
 w.ang=i*1.1+.4;w.speed=.06/Math.sqrt(w.orbit/16)*.3;
 pivot.add(m);m.userData={w,pivot};
 const pts=[];for(let k=0;k<=128;k++){const a=k/128*Math.PI*2;pts.push(new THREE.Vector3(Math.cos(a)*w.orbit,0,Math.sin(a)*w.orbit))}
 const ring=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0x6e75b8,transparent:true,opacity:.22}));pivot.add(ring);
 if(w.rings){w.ringMeshes=[];for(let k=0;k<5;k++){const r0=w.size*(1.55+k*.34);const rm=new THREE.Mesh(new THREE.RingGeometry(r0,r0+.09+(k%2)*.05,128),new THREE.MeshBasicMaterial({color:k%2?0xc9c6ff:0x8f7bff,transparent:true,opacity:.7,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));rm.rotation.x=Math.PI/2.25;m.add(rm);w.ringMeshes.push(rm)}}
 const b=document.createElement('button');b.className='lbl'+(w.featured?' feat':'');b.textContent=w.name;b.onclick=()=>select(w);labelsEl.appendChild(b);w.lbl=b;
 w.mesh=m;planets.push(w);pick.push(m);
});
const clb=document.createElement('button');clb.className='lbl';clb.textContent='The Core';clb.onclick=()=>select(CORE,core);labelsEl.appendChild(clb);

/* ===== CAMERA (free: orbit, zoom, move) ===== */
const cs={th:.6,ph:1.25,d:11,t:new THREE.Vector3(),dd:11,focus:null};
const keys={};
function camUpdate(dt){
 if(cs.focus){const p=new THREE.Vector3();cs.focus.getWorldPosition(p);cs.t.lerp(p,Math.min(1,dt*3))}
 cs.d+=(cs.dd-cs.d)*Math.min(1,dt*3);
 const sp=cs.d*.9*dt,f=new THREE.Vector3(-Math.sin(cs.th),0,-Math.cos(cs.th)),r=new THREE.Vector3(Math.cos(cs.th),0,-Math.sin(cs.th));
 let mv=false;if(!introOn){
  if(keys.w||keys.arrowup){cs.t.addScaledVector(f,sp);mv=1}if(keys.s||keys.arrowdown){cs.t.addScaledVector(f,-sp);mv=1}
  if(keys.a||keys.arrowleft){cs.t.addScaledVector(r,-sp);mv=1}if(keys.d||keys.arrowright){cs.t.addScaledVector(r,sp);mv=1}}
 if(mv){cs.focus=null}
 cs.t.clampLength(0,90);
 cam.position.set(cs.t.x+cs.d*Math.sin(cs.ph)*Math.sin(cs.th),cs.t.y+cs.d*Math.cos(cs.ph),cs.t.z+cs.d*Math.sin(cs.ph)*Math.cos(cs.th));
 cam.lookAt(cs.t);
}
let drag=null,lastD=0;const ptrs=new Map();
cv.addEventListener('pointerdown',e=>ptrs.set(e.pointerId,e));
['pointerup','pointercancel'].forEach(t=>cv.addEventListener(t,e=>{ptrs.delete(e.pointerId);lastD=0}));
cv.addEventListener('pointermove',e=>{if(!ptrs.has(e.pointerId))return;ptrs.set(e.pointerId,e);if(ptrs.size===2&&!introOn){const v=[...ptrs.values()],d=Math.hypot(v[0].clientX-v[1].clientX,v[0].clientY-v[1].clientY);if(lastD)cs.dd=Math.max(3,Math.min(200,cs.dd*lastD/d));lastD=d;if(drag)drag.m=99}});
cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,m:0};cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(!drag||introOn||ptrs.size>1)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.m+=Math.abs(dx)+Math.abs(dy);drag.x=e.clientX;drag.y=e.clientY;cs.th-=dx*.006;cs.ph=Math.max(.15,Math.min(3,cs.ph-dy*.006))});
cv.addEventListener('pointerup',e=>{if(drag&&drag.m<6&&!introOn)clickAt(e);drag=null});
cv.addEventListener('wheel',e=>{if(introOn)return;e.preventDefault();cs.dd=Math.max(3,Math.min(200,cs.dd*(1+Math.sign(e.deltaY)*.12)))},{passive:false});
let pinch=0;
cv.addEventListener('touchmove',e=>{if(false){const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);if(pinch)cs.dd=Math.max(3,Math.min(200,cs.dd*pinch/d));pinch=d}},{passive:true});
cv.addEventListener('touchend',()=>pinch=0);
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName))return;const k=e.key.toLowerCase();keys[k]=true;if(k==='m')toggleMap();if(k==='home')goHome();if(k==='escape'){closePanel();document.getElementById('map').classList.remove('on')}});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
const ray=new THREE.Raycaster(),mp=new THREE.Vector2();
function clickAt(e){mp.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);ray.setFromCamera(mp,cam);const h=ray.intersectObjects(pick,false)[0];if(h){const o=h.object;o.userData.core?select(CORE,core):select(o.userData.w)}else if(panel.classList.contains('open'))closePanel()}
cv.addEventListener('dblclick',e=>clickAt(e));

/* ===== PAGE CONTENT: isi foto, video, teks di sini ===== */
const CONTACT_EMAIL='12510352@student.unklab.ac.id'; // ganti dengan emailmu
/* photo: src:'photos/a.jpg' | photos: src:['photos/1.jpg','photos/2.jpg'], n = jumlah kotak kosong | video: src:'videos/choir.mp4' atau link YouTube */
const PAGES={
core:[{t:'photo',src:'photos/foto_almet.jpg',cap:'Wajong, Putra '},{t:'text',h:'Who I am',p:'I am a Christ-centered person, who always strives to do what I do with Christ, who every day always prioritizes Christ through His habits and His character as Lord and Savior.'},{t:'text',h:'A short history',p:'My name is Putra Dif Wajong, but most people call me Putra. I come from Tomohon, Indonesia, and graduated from SMA Negeri 1 Tomohon. I am currently a second-year university student majoring in Informatics at Universitas Klabat. Since childhood, I have had a sstrong passion for music and art. Music has always been an important part of my life, and i enjoy singing, playing music, and exploring different forms of creativity. I currently participate in my faculty choir, where I continue to develop my musical abilities and gain new experiences. Besides music, I am also interested in technology, computers, and gaming. My interest in Informatics comes from my curiosity about how technology works and how it can be used to create sommthing meaningful. In the future, I hope to explore software development, game development, and even virtual reality technology. Throughout my journey, I have learned that personal growth requires patience, discipline, and a willingness to face challenges. University life has given me opportunities to learn new things, meet different people, and develop both academically and personallly. I also value my faith and believe that God should remain an important part of my life. Through my studies, musicm friendships, and spiritual journey, I hope to become a better person and use my abilities to make a postive impact on others. This is only the beginning of my story. I still have many things to learn, many dreams to pursue, and many experiences waiting ahead of me.'}],
verdant:[{t:'text',h:'Nature, to me',p:'Nature is one of the things I appreciate in life. Growing up in Tomohon, I have been surrounded by beautiful natural landscapes, from green mountains and hills to fresh air and peaceful surroundings. These experiences have helped me appreciate the beauty of the environment and the importance of preserving it. For me, nature is more than just a beautiful view. It is a reminder of Gods creation and how wonderfully everything has been made. The mountains, trees, rivers, animals, and even the smallest details of nature reflect the beauty and complexity of His work. I believe that humans have a responsibility to take care of the environment, not simply enjoy what it provides. Protecting nature means preserving the world for future generations and respecting the life that God has created. Whenever I see the beauty of nature, I am reminded to be grateful for the world around me. It gives me a sense of peace, inspiration, and a deeper appreciation for Gods creation.'},{t:'photos',src:['photos/nature.jpeg', 'photos/nature1.jpeg', 'photos/nature2.jpeg', 'photos/nature3.jpeg', 'photos/nature4.jpeg', 'photos/nature5.jpeg', 'photos/nature6.jpeg', 'photos/nature7.jpeg', 'photos/nature8.jpeg', 'photos/nature9.jpeg'],n:10},{t:'text',h:'Psalms 104:24-25',p:'"O LORD, how manifold are Your works! In wisdom You have made them all; The earth is full of Your possessions— This great and wide sea, In which are innumerable teeming things, Living things both small and great."'}],
resonance:[{t:'text',h:'Conducting & choir',p:'Voice of Computer Science is the first choir that i join, so many memories together, and here it is.'},{t:'photos',src:['photos/vocs.jpeg','photos/vocs1.jpeg','photos/vocs2.jpeg','photos/vocs3.jpeg','photos/vocs4.jpeg','photos/vocs5.jpeg','photos/vocs6.jpeg','photos/vocs7.jpeg','photos/vocs8.jpeg','photos/vocs9.jpeg','photos/vocs10.jpeg','photos/vocs11.jpeg','photos/vocs12.jpeg','photos/vocs13.jpeg','photos/vocs14.jpeg'],n:12},{t:'form'}],
atelier:[{t:'text',h:'Art & experiments',p:'A space for drawings, action, designs and visual ideas. Tell me what you want this world to hold and I will reshape it.'},{t:'carousel',src:['photos/art1.png','photos/art.jpeg','photos/art2.jpeg','photos/art3.jpeg','photos/art4.jpeg'],n:5}],
nexus:[{t:'text',h:'What I build with',p:'I write code for the web and beyond. These are the languages I work with and how much i master it.'},{t:'skills',items:[['HTML',80,'Structure and semantics'],['CSS',75,'Layout, animation and responsive design'],['JavaScript',70,'Interactivity and apps'],['Python',90,'Scripts and automation']]},{t:'text',h:'Projects',p:''},{t:'projects',items:[{n:'WAJONG’S VERSE',d:'This interactive 3D universe.',link:''},{n:'VOCS Website',d:'Website about voice of computer science, and a form if you want to join.',link:''}]}],
arcadia:[{t:'text',h:'Games I love',p:'Mobile Legends is one of my favorite games, there is so much that i learn while playing ml, the hardships, the lagging, but i cherised every moment of it. There is also a simple games that i play like sudoku to make my mind sharper.'},{t:'photos',src:['photos/nexus.jpeg','photos/nexus1.jpeg','photos/nexus2.jpeg','photos/nexus4.jpeg','photos/nexus5.jpeg'],n:5}],
memoria:[{t:'photos',src:['photos/memo.jpeg','photos/memo1.jpeg','photos/memo2.jpeg','photos/memo3.jpeg','photos/memo4.jpeg','photos/memo5.jpeg','photos/memo6.jpeg','photos/memo7.jpeg','photos/memo8.jpeg','photos/memo9.jpeg'],n:9}],
horizon:[{t:'photo',src:'photos/horison.jpeg',cap:'Smiling even though there is so much unknown ahead of me'},{t:'text',h:'What comes next',p:'Looking back at the journey, I realize that my life is slowly becoming a process of discovering who I am and who I want to become. I have explored many different interests, including technology, music, art, nature, faith, and personal development. Although these interests may seem unrelated, they are all parts of my identity. I believe that what comes next in my life is not simply about choosing one path, but learning how to bring all these different parts of myself together. As an Informatics student, one of my biggest goals is to understand technology beyond what I learn in the classroom. I want to become better at programming, explore game development, and eventually work with virtual reality and artificial intelligence. I have always been fascinated by the idea of creating something that allows people to experience a different world. This ambition has also inspired me to develop WAJONG VERSE, a personal digital universe where I can combine technology, creativity, music, and imagination. I hope that one day this idea will become more than just a concept and turn into something real.However, I do not want my future to revolve around technology alone. Music and art have always been important parts of my life. From playing music and participating in choir to exploring painting, photography, and other creative activities, I have discovered that artistic expression gives me another way to understand the world. I want to continue developing these abilities because I believe that creativity should remain part of my life, regardless of what profession I eventually pursue. Perhaps one day I can combine my knowledge of technology with my love for music and art to create experiences that people can see, hear, and interact with. Another important part of my journey is personal growth. Throughout my university life, I have realized that becoming the person I want to be requires more than academic knowledge. I need to develop discipline, confidence, responsibility, and consistency. I also want to improve physically, mentally, and spiritually. My relationship with God is an important foundation in this process because I believe that success should not only be measured by achievements but also by the character I develop and the way I treat others. I want to become someone who continues learning, remains humble, and understands the importance of faith in everyday life. As I look toward the next five years, I imagine myself gradually building a stronger foundation in computer science, exploring new creative possibilities, developing personal projects, and discovering the direction in which I want to specialize. I know that there will be difficulties, unexpected changes, and moments when I may question my decisions. Not everything will happen according to my plans, but I hope to use every experience as an opportunity to learn and grow. I do not expect to have everything figured out immediately. Instead, I want to make progress through small but meaningful steps. Ultimately, I believe that what comes next in my life is a journey toward becoming someone who can bring together science, art, music, faith, and imagination into something meaningful. I do not know exactly where this journey will lead me, but I know the kind of person I want to become. I want to be a creator, a learner, an artist, and someone who uses his abilities to make a positive contribution to the world. My next chapter is not simply about becoming a better student or achieving a successful career; it is about discovering my purpose and becoming someone who knows why he does what he does.'},{t:'egg',label:'✦ Press me',src:'photos/loml.jpeg',cap:'You found the secret!, She is the one that keep me going forward in life'}]
};
function esc(s){return String(s).split('&').join('&amp;').split('<').join('&lt;').split(`'`).join('&#39;')}
function slot(src,label,cap){return src?`<figure class='fig'><img src='${esc(src)}' alt='${esc(cap||label)}' loading='lazy'>${cap?`<figcaption>${esc(cap)}</figcaption>`:''}</figure>`:`<div class='ph'>${label}</div>`}
function yt(s){const a=s.includes('youtu.be/')?s.split('youtu.be/')[1]:s.includes('v=')?s.split('v=')[1]:'';return a.slice(0,11)}
function blocks(w){const id=w===CORE?'core':w.id;return (PAGES[id]||[]).map(b=>{
 if(b.t==='text')return `<h3 class='serif'>${b.h}</h3>${b.p?`<p>${b.p}</p>`:''}`;
 if(b.t==='photo')return slot(b.src,'Photo',b.cap);
 if(b.t==='easteregg')return `<div class='egg-wrap'><button class='egg-trigger' type='button' data-easteregg aria-expanded='false'><span class='egg-star' aria-hidden='true'>✧</span><span><b>A secret beyond the horizon</b><small>Click to reveal</small></span></button><div class='egg-reveal' hidden><img src='photos/horizon-easter-egg.jpg' alt='A hidden picture from Horizon'><p class='egg-fallback' hidden>A little secret is waiting here. The picture can be added when it is ready.</p></div></div>`;
 if(b.t==='photos'){const a=b.src||[],n=Math.max(a.length,b.n||0);let g='';for(let i=0;i<n;i++)g+=slot(a[i],'Photo '+(i+1));return `<div class='grid'>${g}</div>`}
 if(b.t==='video'){if(!b.src)return `<div class='ph v'>Video: ${b.title}<br>(add your file)</div>`;const y=yt(b.src);return y?`<iframe class='vd' src='https://www.youtube.com/embed/${y}' title='${esc(b.title)}' allowfullscreen></iframe>`:`<video class='vd' src='${esc(b.src)}' controls preload='metadata'></video>`}
 if(b.t==='carousel'){const a=b.src||[],n=Math.max(a.length,b.n||0);let s='',d='';for(let i=0;i<n;i++){s+=`<div class='slide'>${slot(a[i],'Photo '+(i+1))}</div>`;d+='<i></i>'}return `<div class='car' data-n='${n}'><div class='track'>${s}</div><button class='cb prev' aria-label='Previous photo'>\u2039</button><button class='cb next' aria-label='Next photo'>\u203a</button><div class='dots'>${d}</div></div>`}
 if(b.t==='egg')return `<div class='egg'><button class='egg-b' data-egg>${b.label||'✦ A little secret'}</button><div class='egg-r'>${slot(b.src,'Your surprise photo',b.cap)}</div></div>`;
 if(b.t==='skills')return b.items.map(s=>`<div class='card'><b>${s[0]}</b><span>${s[2]}</span><div class='bar'><i style='width:${s[1]}%'></i></div></div>`).join('');
 if(b.t==='projects')return b.items.map(p=>`<div class='card'><b>${p.n}</b><span>${p.d}</span>${p.link?`<br><a href='${esc(p.link)}' target='_blank' rel='noopener'>View project</a>`:''}</div>`).join('');
 if(b.t==='form')return `<h3 class='serif'>Need a choir conductor?</h3><p>Tell me about your event or group and I will get back to you.</p><input name='n' placeholder='Your name' autocomplete='name'><input name='e' type='email' placeholder='Your email' autocomplete='email'><input name='ev' placeholder='Event or occasion, and date'><textarea name='m' placeholder='Your message'></textarea><div class='row'><button class='pri' data-send>Send by email</button></div>`;
 return ''}).join('')}
function wireCar(){panel.querySelectorAll('.car').forEach(c=>{const n=+c.dataset.n,t=c.querySelector('.track');let i=0;const go=k=>{i=(k+n)%n;t.style.transform='translateX(-'+i*100+'%)';c.querySelectorAll('.dots i').forEach((d,j)=>d.classList.toggle('on',j===i))};c.querySelector('.prev').onclick=()=>go(i-1);c.querySelector('.next').onclick=()=>go(i+1);go(0)})}
function wireEgg(){panel.querySelectorAll('[data-egg]').forEach(b=>{const r=b.nextElementSibling,l=b.textContent;b.onclick=()=>{const o=r.classList.toggle('on');b.textContent=o?'✦ Shh… you found it':l}})}
function wireForm(){const b=panel.querySelector('[data-send]');if(!b)return;b.onclick=()=>{const f=k=>panel.querySelector('[name='+k+']').value.trim();if(!f('n')||!f('m')){b.textContent='Please add your name and message';return}location.href='mailto:'+CONTACT_EMAIL+'?subject='+encodeURIComponent('Choir conducting inquiry from '+f('n'))+'&body='+encodeURIComponent(f('m')+'\n\nFrom: '+f('n')+' ('+f('e')+')\nEvent: '+f('ev'))}}
/* ===== SELECTION & PANELS ===== */
const panel=document.getElementById('panel'),spot=document.getElementById('spot');
function focusOn(obj,size){cs.focus=obj;cs.dd=size*4.2;cs.ph=1.3}
function select(w,obj){
 const isCore=w===CORE;focusOn(isCore?core:w.mesh,isCore?4:w.size);spot.classList.remove('on');
 let bl=blocks(w),pre='';const mk=bl.startsWith('<figure')?'</figure>':bl.startsWith("<div class='ph'>")?'</div>':'';if(mk){const k=bl.indexOf(mk)+mk.length;pre=bl.slice(0,k);bl=bl.slice(k)}let h=pre+`<h2 class="serif">${w.name}</h2><div class="th">${w.theme}</div><p>${w.desc}</p>`;
 if(w.spots)h+=`<p><b>Places on this world</b></p><ul>${w.spots.map((s,i)=>`<li tabindex="0" data-i="${i}"><b>${s.n}</b><span>Select to read more</span></li>`).join('')}</ul>`;
 h+=bl;h+=`<div class="row">${w.spots?'':''}<button data-a="close">Back to universe</button>${w===CORE?'':'<button data-a="home">Return to Core</button>'}</div>`;
 panel.innerHTML=h;panel.classList.add('open');
 wireEgg();
 panel.querySelectorAll('li').forEach(li=>{const go=()=>{const s=w.spots[li.dataset.i];spot.innerHTML=`<b class="serif" style="font-size:1.3rem">${s.n}</b><p style="margin:.4rem 0 .6rem;color:#d9d6e6">${s.d}</p><small style="color:var(--dim)">Photos, scores and recordings will appear here.</small>`;spot.classList.add('on')};li.onclick=go;li.onkeydown=e=>{if(e.key==='Enter')go()}});
 wireForm();wireCar();panel.scrollTop=0;panel.querySelector('[data-a=close]').onclick=closePanel;{const hb=panel.querySelector('[data-a=home]');if(hb)hb.onclick=goHome}
}
function closePanel(){panel.classList.remove('open');spot.classList.remove('on');cs.focus=null;cs.dd=Math.max(cs.dd,30)}
function goHome(){stopTour();closePanel();cs.focus=core;cs.dd=14;cs.ph=1.2;select(CORE)}

/* ===== MAP ===== */
const mapEl=document.getElementById('map');
function toggleMap(){mapEl.classList.toggle('on')}
const READY=['resonance']; // dunia yang sudah punya isi (titik penuh di legenda). Tambah id lain jika sudah siap.
(function(){const sv=document.getElementById('mapsvg');let h='<circle r="3.5" fill="#ffd47a"/>';
 WORLDS.forEach((w,i)=>{const r=w.orbit*1.45,cx=Math.cos(w.ang)*r,cy=Math.sin(w.ang)*r;h+=`<circle class="orb" data-i="${i}" r="${r}" fill="none" stroke="#6e75b8" stroke-opacity=".35"/><circle class="dot" data-i="${i}" cx="${cx}" cy="${cy}" r="${3+w.size}" fill="${w.colors[0]}"/><circle class="mp" data-i="${i}" tabindex="0" role="button" aria-label="${w.name}" cx="${cx}" cy="${cy}" r="${7+w.size}" fill="transparent" style="cursor:pointer"/>`});
 sv.innerHTML=h;
 const L=document.createElement('div');L.id='mapleft';
 L.innerHTML="<h4>7 WORLDS · 1 UNIVERSE</h4>"+WORLDS.map((w,i)=>`<button class="lg" data-i="${i}"><i style="${READY.includes(w.id)?'background:'+w.colors[0]:'border:2px solid '+w.colors[0]}"></i><span>${w.name}</span><small>${w.theme}</small></button>`).join('')+"<p class='note'>Filled = has content · Hollow = still growing</p>";
 const Rt=document.createElement('div');Rt.id='mapright';
 const tip=document.createElement('button');tip.id='maptip';tip.style.cssText='position:fixed;display:none;z-index:8;transform:translate(-50%,-130%);white-space:nowrap';
 mapEl.append(L,Rt,tip);let cur=null,tm;
 const card=i=>{if(i==null){Rt.innerHTML="<p class='note'>Hover a world to preview it.</p>";return}const w=WORLDS[i],rd=READY.includes(w.id);Rt.innerHTML=`<h3 class="serif" style="color:${w.colors[1]}">${w.name}</h3><div class="th">${w.theme}</div><p>${w.desc}</p><p class="st">${rd?'Featured world · open now':'Still growing'}</p><p class="note">Click to explore \u2192</p>`};
 const hl=i=>{sv.querySelectorAll('.dot').forEach(d=>{const w=WORLDS[d.dataset.i];d.setAttribute('r',3+w.size+(+d.dataset.i===i?2:0));d.setAttribute('stroke',+d.dataset.i===i?'#fff':'none');d.setAttribute('stroke-width','1.2')});sv.querySelectorAll('.orb').forEach(o=>{o.setAttribute('stroke-opacity',+o.dataset.i===i?.9:.35);o.setAttribute('stroke-width',+o.dataset.i===i?1.6:1)})};
 const prev=i=>{clearTimeout(tm);cur=WORLDS[i];hl(i);card(i)};
 const clr=()=>{tm=setTimeout(()=>{tip.style.display='none';hl(null);card(null)},250)};
 const show=c=>{prev(+c.dataset.i);const r=c.getBoundingClientRect();tip.textContent=cur.name+' \u00b7 '+cur.theme;tip.style.left=(r.left+r.width/2)+'px';tip.style.top=(r.top+r.height/2)+'px';tip.style.display='block'};
 const go=()=>{if(cur){mapEl.classList.remove('on');tip.style.display='none';select(cur);hl(null);card(null)}};
 sv.querySelectorAll('.mp').forEach(c=>{c.onpointerenter=()=>show(c);c.onpointerleave=clr;c.onfocus=()=>show(c);c.onblur=clr;c.onclick=()=>{show(c);go()};c.onkeydown=e=>{if(e.key==='Enter'){show(c);go()}}});
 L.querySelectorAll('.lg').forEach(b=>{const i=+b.dataset.i;b.onpointerenter=()=>{tip.style.display='none';prev(i)};b.onpointerleave=clr;b.onfocus=()=>prev(i);b.onblur=clr;b.onclick=()=>{prev(i);go()}});
 tip.onpointerenter=()=>clearTimeout(tm);tip.onpointerleave=clr;tip.onclick=go;card(null)})();
document.getElementById('bMap').onclick=toggleMap;document.getElementById('mapClose').onclick=toggleMap;
document.getElementById('bHome').onclick=goHome;

/* ===== TOUR ===== */
let tour=null;
function stopTour(){clearInterval(tour);tour=null;document.getElementById('bTour').textContent='Guided tour'}
document.getElementById('bTour').onclick=()=>{if(tour){stopTour();return}let i=0;const step=()=>{select(WORLDS[i%WORLDS.length]);i++};step();tour=setInterval(step,7000);document.getElementById('bTour').textContent='Stop tour'};

/* ===== AUDIO (opt-in, generated) ===== */
let ac,an,level=0,on=false;const bS=document.getElementById('bSound');
bS.onclick=()=>{if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();an=ac.createAnalyser();an.fftSize=64;const m=ac.createGain();m.gain.value=0;m.connect(an);an.connect(ac.destination);ac.m=m;
  [110,164.8,220,277.2,329.6].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain();o.type=i%2?'triangle':'sine';o.frequency.value=f;g.gain.value=.12/(1+i*.3);l.frequency.value=.07+i*.03;lg.gain.value=.06;l.connect(lg);lg.connect(g.gain);o.connect(g);g.connect(m);o.start();l.start()})}
 on=!on;ac.resume();ac.m.gain.linearRampToValueAtTime(on?.5:0,ac.currentTime+1.5);bS.textContent=on?'Sound on':'Sound off';bS.setAttribute('aria-pressed',on)};

/* ===== INTRO (30s, skippable) ===== */
let introOn=true,it=0;const t1=document.getElementById('t1'),t2=document.getElementById('t2'),huds=[...document.querySelectorAll('.hud')];
core.visible=true;glow.material.opacity=0;core.material.color.setScalar(0);planets.forEach(w=>w.mesh.parent.visible=false);
function endIntro(){if(!introOn)return;introOn=false;t1.classList.remove('on');t2.classList.remove('on');document.getElementById('intro').style.display='none';document.getElementById('skip').style.display='none';
 core.material.color.setScalar(1);glow.material.opacity=1;planets.forEach(w=>w.mesh.parent.visible=true);cs.d=cs.dd=75;cs.ph=1.0;cs.t.set(0,0,0);huds.forEach(h=>h.classList.remove('hide'))}
document.getElementById('skip').onclick=endIntro;
function introStep(dt){if(!started){core.material.color.setScalar(.35);glow.material.opacity=.4;cs.th+=dt*.03;cs.d=cs.dd=22;cs.ph=1.4;return}it+=dt;const lerp=(a,b,k)=>a+(b-a)*Math.max(0,Math.min(1,k));
 {const b=it<7?lerp(0,1,(it-1)/3):it<19?lerp(1,.4,(it-7)/2):lerp(.4,1,(it-19)/5);core.material.color.setScalar(b);glow.material.opacity=b}
 cs.d=cs.dd=it<7?lerp(26,16,(it-3)/4):it<19?lerp(16,12,(it-7)/12):lerp(12,75,(it-19)/6);cs.ph=lerp(1.45,1.0,(it-19)/6);cs.th+=dt*.05;
 if(it>7&&it<12.5)t1.classList.add('on');if(it>12.5){t1.classList.remove('on');t2.classList.add('on')}if(it>19){t2.classList.remove('on')}
 if(it>19){planets.forEach(w=>w.mesh.parent.visible=true)}
 if(it>=25)endIntro()}

/* ===== LANDING -> CINEMATIC ===== */
if(matchMedia('(pointer:coarse)').matches)document.getElementById('hint').textContent='Drag to rotate \u00b7 Pinch to zoom \u00b7 Tap a world to explore';
let started=false;const land=document.getElementById('landing');
document.getElementById('goStart').onclick=()=>{started=true;land.classList.add('gone');document.getElementById('skip').style.display='block'};
document.getElementById('goSkip').onclick=()=>{land.classList.add('gone');endIntro()};
/* ===== LOOP ===== */
const clock=new THREE.Clock(),v=new THREE.Vector3();
function frame(){const dt=Math.min(clock.getDelta(),.05);
 if(introOn)introStep(dt);
 if(an){const a=new Uint8Array(an.frequencyBinCount);an.getByteFrequencyData(a);let s=0;a.forEach(x=>s+=x);level+=((s/a.length/255)-level)*.1}else level*=.95;
 core.rotation.y+=dt*.05;extra.forEach(f=>f(dt));if(!introOn){core.material.color.setScalar(1);glow.material.opacity=1}
 planets.forEach((w,i)=>{w.ang+=w.speed*dt;w.mesh.position.set(Math.cos(w.ang)*w.orbit,0,Math.sin(w.ang)*w.orbit);w.mesh.rotation.y+=dt*.2;
  if(w.ringMeshes)w.ringMeshes.forEach((r,k)=>{const p=1+level*.5*(1+k*.15)+Math.sin(performance.now()/900+k)*.01;r.scale.set(p,p,1);r.material.opacity=.45+level*1.2});
  if(w.lbl){w.mesh.getWorldPosition(v);v.y+=w.size+.8;v.project(cam);const vis=!introOn&&v.z<1&&it>=0;w.lbl.style.display=vis?'block':'none';w.lbl.style.transform=`translate(${(v.x*.5+.5)*innerWidth}px,${(-v.y*.5+.5)*innerHeight}px) translate(-50%,-100%)`}});
 v.set(0,5,0).project(cam);clb.style.display=introOn?'none':'block';clb.style.transform=`translate(${(v.x*.5+.5)*innerWidth}px,${(-v.y*.5+.5)*innerHeight}px) translate(-50%,-100%)`;
 camUpdate(dt);R.render(S,cam);requestAnimationFrame(frame)}
planets.forEach(w=>w.mesh.parent.visible=false);
frame();
