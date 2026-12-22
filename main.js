import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const scene=new THREE.Scene();scene.background=new THREE.Color(0xb9dcd8);scene.fog=new THREE.Fog(0xb9dcd8,25,55);
const camera=new THREE.PerspectiveCamera(48,innerWidth/innerHeight,.1,100);camera.position.set(8,7,12);
const renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;document.body.appendChild(renderer.domElement);
const orbit=new OrbitControls(camera,renderer.domElement);orbit.target.set(0,1.4,0);orbit.enableDamping=true;orbit.maxPolarAngle=Math.PI*.49;orbit.minDistance=5;orbit.maxDistance=19;
scene.add(new THREE.HemisphereLight(0xeaffff,0x6b8580,2));const sun=new THREE.DirectionalLight(0xfff2dc,2.5);sun.position.set(-5,10,7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);scene.add(sun);
const mat=(c,r=.8,e={})=>new THREE.MeshStandardMaterial({color:c,roughness:r,...e});
const M={floor:mat(0xf1f4f1),wall:mat(0xf5f7f5),wall2:mat(0xe7eeeb),teal:mat(0x43b9ad),darkTeal:mat(0x247f79),pink:mat(0xf2c5ce),white:mat(0xffffff),metal:mat(0x9daeb0,.3,{metalness:.7}),dark:mat(0x34474a),wood:mat(0xb68c72),plant:mat(0x428b69)};
function add(g,m,p=scene,pos=[0,0,0]){const o=new THREE.Mesh(g,m);o.position.set(...pos);o.castShadow=true;o.receiveShadow=true;p.add(o);return o}
function cube(p,s,m,v){return add(new THREE.BoxGeometry(...s),m,p,v)}
function ball(p,r,m,v,sc=[1,1,1]){const o=add(new THREE.SphereGeometry(r,20,16),m,p,v);o.scale.set(...sc);return o}

/* Room */
cube(scene,[16,.25,14],M.floor,[0,-.15,0]);
cube(scene,[16,6,.25],M.wall,[0,2.85,-6.9]);
cube(scene,[11.5,5.55,.08],M.teal,[-.3,2.95,-6.73]);
cube(scene,[.25,6,14],M.wall2,[-8,2.85,0]);cube(scene,[.25,6,14],M.wall2,[8,2.85,0]);
cube(scene,[4.8,.05,5.2],mat(0x5bc5b7,.95),[-1.2,.015,-.2]);
cube(scene,[11.7,.1,.12],M.white,[-.3,5.7,-6.62]);
cube(scene,[11.7,.1,.12],M.white,[-.3,.2,-6.62]);
for(const x of [-4,0,4]){cube(scene,[2,.08,1],M.white,[x,5.72,-1.5]);const l=new THREE.PointLight(0xffffff,.65,10);l.position.set(x,5.2,-1.5);scene.add(l)}
/* Reception */
cube(scene,[3.3,1.05,.85],M.teal,[5.8,.52,3.9]);cube(scene,[3.5,.12,1],M.white,[5.8,1.1,3.9]);
const sc=document.createElement('canvas');sc.width=512;sc.height=128;const sx=sc.getContext('2d');sx.fillStyle='#347d79';sx.fillRect(0,0,512,128);sx.fillStyle='white';sx.font='bold 48px Arial';sx.textAlign='center';sx.fillText('DR. MARIAM',256,80);
add(new THREE.PlaneGeometry(2.3,.58),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(sc)}),scene,[5.8,2.1,-6.7]);
/* Storage cabinets */
for(let i=0;i<3;i++){cube(scene,[1.35,1.1,.55],M.white,[-6.9,3.8,-4.7+i*1.55]);cube(scene,[1.38,.08,.6],M.teal,[-6.9,4.38,-4.7+i*1.55])}
/* Dental chair */
const chair=new THREE.Group();chair.position.set(-1.1,0,-.1);scene.add(chair);add(new THREE.CylinderGeometry(.55,.68,.25,24),M.metal,chair,[0,.18,0]);cube(chair,[.42,.75,.42],M.darkTeal,[0,.62,0]);
const seat=new THREE.Group();seat.position.set(0,1.05,-.15);chair.add(seat);cube(seat,[1.45,.28,2.05],M.teal,[0,0,.15]);cube(seat,[1.42,1.65,.28],M.teal,[0,.83,-.78]);cube(seat,[1.25,.18,.25],M.white,[0,1.7,-.78]);cube(chair,[1.6,.13,.35],M.white,[0,1,1.05]);
for(const x of [-.52,.52])cube(chair,[.12,.12,.85],M.white,[x,.92,.9]);
/* Dental lamp */
const lamp=new THREE.Group();lamp.position.set(-1.1,3.6,-.4);scene.add(lamp);const arm=add(new THREE.CylinderGeometry(.055,.055,1.45,12),M.metal,lamp,[0,0,0]);arm.rotation.z=Math.PI/2.7;const arm2=add(new THREE.CylinderGeometry(.05,.05,1.1,12),M.metal,lamp,[.55,.55,0]);arm2.rotation.z=-.6;const lampHead=add(new THREE.CylinderGeometry(.48,.38,.2,24),M.white,lamp,[.9,1,.05]);lampHead.rotation.x=Math.PI/2;add(new THREE.CircleGeometry(.31,24),new THREE.MeshBasicMaterial({color:0xfff4cf}),lamp,[.9,.89,.16]);const spot=new THREE.SpotLight(0xfff1d0,2,8,Math.PI/5,.5);spot.position.set(-.2,4.4,-.4);spot.target.position.set(-1.1,1.3,-.1);scene.add(spot,spot.target);
/* Instrument trolley */
const trolley=new THREE.Group();trolley.position.set(-3.7,0,.2);scene.add(trolley);cube(trolley,[1.15,.1,.8],M.white,[0,1.25,0]);cube(trolley,[1.15,.1,.8],M.white,[0,.55,0]);for(const x of [-.48,.48])for(const z of [-.3,.3]){add(new THREE.CylinderGeometry(.035,.035,.72,8),M.metal,trolley,[x,.9,z]);add(new THREE.CylinderGeometry(.09,.09,.08,12),M.dark,trolley,[x,.12,z])}for(let i=0;i<3;i++){const tool=add(new THREE.CylinderGeometry(.025,.025,.55,8),M.metal,trolley,[-.28+i*.28,1.58,0]);tool.rotation.z=.2}
/* Desk and computer */
cube(scene,[2.2,.12,1.1],M.wood,[4.9,1.6,-2.8]);cube(scene,[.12,1.5,.12],M.metal,[4,.8,-2.8]);cube(scene,[.12,1.5,.12],M.metal,[5.8,.8,-2.8]);cube(scene,[1.2,.85,.12],M.dark,[4.9,2.15,-3.1]);
const screenCanvas=document.createElement('canvas');screenCanvas.width=512;screenCanvas.height=320;const screenCtx=screenCanvas.getContext('2d');
screenCtx.fillStyle='#9ed8e3';screenCtx.fillRect(0,0,512,320);
const normalScreenTexture=new THREE.CanvasTexture(screenCanvas);
const xrayCanvas=document.createElement('canvas');xrayCanvas.width=512;xrayCanvas.height=320;const xrayCtx=xrayCanvas.getContext('2d');
xrayCtx.fillStyle='#07182a';xrayCtx.fillRect(0,0,512,320);xrayCtx.fillStyle='#d5eff4';
for(let i=0;i<16;i++){const x=70+i*24;const top=i<8?92:112;const rootHeight=i<8?70:54;const toothWidth=i===7||i===8?13:15;
 xrayCtx.beginPath();xrayCtx.moveTo(x-top/9,top);xrayCtx.bezierCurveTo(x-22,top+12,x-15,top+60,x-7,top+68);xrayCtx.bezierCurveTo(x-2,top+rootHeight,x+2,top+rootHeight,x+7,top+68);xrayCtx.bezierCurveTo(x+15,top+60,x+22,top+12,x+toothWidth,top);xrayCtx.fill();}
xrayCtx.fillStyle='#65a8b5';xrayCtx.font='20px Arial';xrayCtx.fillText('DENTAL RADIOGRAPH',18,38);xrayCtx.fillStyle='#9bd4dc';xrayCtx.fillRect(18,48,160,4);
const xrayTexture=new THREE.CanvasTexture(xrayCanvas);
const screenMaterial=mat(0x91c9c8,.25,{emissive:0x91c9c8,emissiveIntensity:.12,map:normalScreenTexture});
const screen=cube(scene,[1.08,.68,.035],screenMaterial,[4.9,2.15,-3.02]);
cube(scene,[.16,.25,.12],M.metal,[4.9,1.65,-3.1]);cube(scene,[.65,.06,.35],M.metal,[4.9,1.49,-3.1]);
/* Plants */
function plant(x,z){add(new THREE.CylinderGeometry(.27,.22,.48,16),M.pink,scene,[x,.24,z]);for(let i=0;i<7;i++){const a=i*Math.PI*2/7;const l=add(new THREE.ConeGeometry(.12,.8,8),M.plant,scene,[x+Math.cos(a)*.2,.78,z+Math.sin(a)*.2]);l.rotation.z=Math.cos(a)*.45;l.rotation.x=Math.sin(a)*.45}}
plant(6.9,-4.8);plant(-6.7,5.2);

/* Clinic details */
for(let x=-7.5;x<=7.5;x+=1.5)cube(scene,[.018,.012,14],mat(0xc2d5cf),[x,-.135,0]);
for(let z=-6.5;z<=6.5;z+=1.5)cube(scene,[15.5,.012,.018],mat(0xc2d5cf),[0,-.132,z]);
cube(scene,[2.8,.12,.65],M.white,[6.7,1.25,-5.7]);for(let i=0;i<3;i++)cube(scene,[2.65,.04,.7],M.teal,[6.7,1.5+i*.48,-5.7]);
for(let i=0;i<3;i++){cube(scene,[.7,.65,.08],M.white,[6.7+i*.85,3.05,-6.72]);cube(scene,[.55,.04,.12],M.pink,[6.7+i*.85,2.93,-6.62])}
const clock=add(new THREE.CylinderGeometry(.38,.38,.08,32),M.white,scene,[7.55,4.35,-6.7]);clock.rotation.x=Math.PI/2;
const clockFace=add(new THREE.CircleGeometry(.29,32),M.dark,scene,[7.55,4.35,-6.64]);clockFace.scale.set(1,.88,1);
for(let i=0;i<12;i++){const a=i*Math.PI/6;ball(scene,.018,M.white,[7.55+Math.cos(a)*.22,4.35+Math.sin(a)*.22,-6.58],[1,1,.3])}
const clockHand=add(new THREE.BoxGeometry(.018,.23,.015),M.white,scene,[7.55,4.44,-6.54]);
const suction=add(new THREE.CylinderGeometry(.035,.035,2.25,12),M.dark,scene,[2.5,2.55,-.9]);suction.rotation.z=.35;
const suctionTip=add(new THREE.CylinderGeometry(.055,.035,.42,12),M.metal,scene,[2.95,1.62,-.9]);suctionTip.rotation.z=.35;

/* Cartoon people */
function person(o){const g=new THREE.Group(),skin=mat(o.skin),hair=mat(o.hair),top=mat(o.top),bottom=mat(o.bottom),shoe=mat(o.shoe);
cube(g,[.62,.78,.34],top,[0,1.48,0]);if(o.coat){cube(g,[.68,.83,.12],M.white,[0,1.48,.21]);cube(g,[.08,.5,.04],M.teal,[0,1.45,.285])}
cube(g,[.17,.22,.17],skin,[0,1.98,0]);ball(g,.34,skin,[0,2.27,0],[.95,1.08,.92]);ball(g,.36,hair,[0,2.48,-.04],[1,.68,1]);for(let i=0;i<7;i++)ball(g,.1,hair,[-.25+i*.083,2.58,.18]);
if(o.long){ball(g,.34,hair,[0,2.24,-.23],[1.05,1.15,.65]);cube(g,[.16,.85,.16],hair,[-.29,1.9,-.12]);cube(g,[.16,.85,.16],hair,[.29,1.9,-.12])}
const eyes=[];
for(const x of [-.115,.115])eyes.push(ball(g,.045,M.dark,[x,2.3,.31],[.8,1,.5]));
const smile=add(new THREE.TorusGeometry(.075,.012,6,16,Math.PI),M.dark,g,[0,2.16,.31]);smile.rotation.z=Math.PI;
const mouthOpen=ball(g,.075,mat(0xa85d62),[0,2.14,.33],[1.15,.45,.12]);mouthOpen.visible=false;
const la=new THREE.Group();la.position.set(-.39,1.78,0);g.add(la);const ra=new THREE.Group();ra.position.set(.39,1.78,0);g.add(ra);
for(const a of [la,ra]){cube(a,[.19,.48,.2],top,[0,-.22,0]);cube(a,[.16,.25,.17],skin,[0,-.57,.01]);ball(a,.105,skin,[0,-.7,.015])}
const ll=new THREE.Group();ll.position.set(-.18,1.12,0);g.add(ll);const rl=new THREE.Group();rl.position.set(.18,1.12,0);g.add(rl);for(const l of [ll,rl]){cube(l,[.24,.76,.25],bottom,[0,-.39,0]);cube(l,[.29,.16,.42],shoe,[0,-.81,.09])}
g.userData={la,ra,ll,rl,eyes,smile,mouthOpen};return g}
const mariam=person({hair:0x30201e,skin:0xe8b99d,top:0xfafafa,bottom:0x397d78,shoe:0xffffff,long:true,coat:true});mariam.position.set(1.7,0,.7);scene.add(mariam);
const patient=person({hair:0x392b25,skin:0xc98e68,top:0xf0c2a0,bottom:0x526a83,shoe:0x343a42});patient.position.set(-1.1,.15,.1);patient.scale.setScalar(.78);patient.userData.ll.rotation.x=-Math.PI/2;patient.userData.rl.rotation.x=-Math.PI/2;scene.add(patient);
const treatmentMirror=add(new THREE.CylinderGeometry(.025,.025,.48,10),M.metal,mariam.userData.ra,[0,-.62,.02]);treatmentMirror.rotation.z=-.35;
const treatmentTip=add(new THREE.SphereGeometry(.055,12,8),M.white,mariam.userData.ra,[.08,-.86,.02]);
treatmentMirror.visible=false;treatmentTip.visible=false;
function label(text){const c=document.createElement('canvas');c.width=512;c.height=128;const x=c.getContext('2d');x.fillStyle='#26504dcc';x.beginPath();x.roundRect(35,12,442,100,35);x.fill();x.fillStyle='white';x.font='bold 43px Arial';x.textAlign='center';x.fillText(text,256,78);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false}));s.scale.set(1.6,.4,1);return s}
const name=label('Dr. Mariam');mariam.add(name);name.position.set(0,3.15,0);

/* Interactions are playful visual role-play, not medical instructions */
const msg=document.querySelector('#message'),status=document.querySelector('#status'),patientName=document.querySelector('#patientName');
const names=['Noah','Sofia','Adam','Lina','Omar','Maya'];let idx=0,mode='welcome';
let nextStage=0,nextStarted=0;
const copy={
welcome:["Welcome! Please relax—your smile is in good hands. 🦷","Dr. Mariam is ready"],
examine:["Open wide, please... no, not that wide—it's a tiny tooth! 😄","Gentle examination in progress"],
clean:["Sparkle mode activated. Follow the bright light! ✨","Polishing and cleaning"],
xray:["The super-tooth scanner is ready—hold still, hero! 🦸","Pretend X-ray in progress"],
smile:["Big smile! The camera almost missed those bright teeth. 😁","Patient is smiling proudly"],
next:["Next patient, please—same smile, fresh bravery! 👋","New patient is on the chair"],
reset:["Freshly prepared for the next brave visitor. 🪥","Clinic room reset"]
};
function action(a){mode=a;msg.textContent=copy[a][0];status.textContent=copy[a][1];if(a==='next'){nextStage=0;nextStarted=performance.now();patientName.textContent='Current patient';status.textContent='Leaving the clinic'}if(a==='reset'){nextStage=0;seat.rotation.x=0;screen.material.map=normalScreenTexture;screen.material.emissive.set(0x91c9c8);screen.material.emissiveIntensity=.12}}
document.querySelectorAll('[data-action]').forEach(b=>b.addEventListener('click',()=>action(b.dataset.action)));
document.querySelector('#photo').addEventListener('click',()=>{renderer.render(scene,camera);const a=document.createElement('a');a.download='Dr-Mariam-Dental-Hospital.png';a.href=renderer.domElement.toDataURL('image/png');a.click();msg.textContent='A lovely memory from Dr. Mariam’s clinic! 📸'});
function animate(t){requestAnimationFrame(animate);const s=t*.001,d=mariam.userData,p=patient.userData;
const blink=()=>Math.sin(s*1.7)>0.985?0.12:1;
d.eyes.forEach(e=>e.scale.y=blink());p.eyes.forEach(e=>e.scale.y=blink());
d.smile.scale.setScalar(mode==='smile'||mode==='welcome'?1.08:.82);p.smile.scale.setScalar(mode==='smile'?1.45:.9);
d.mouthOpen.visible=mode==='examine'||mode==='clean';p.mouthOpen.visible=mode==='examine'||mode==='xray';

let targetX=1.7,targetZ=.7,targetRot=0,leftArm=0,rightArm=0,patientArmL=0,patientArmR=0;
if(mode==='welcome'){targetRot=Math.sin(s*.7)*.08;rightArm=-.48+Math.sin(s*2.1)*.08}
if(mode==='examine'){targetX=.55;targetZ=.35;targetRot=-.48;leftArm=-.28+Math.sin(s*2.8)*.05;rightArm=.78+Math.sin(s*3.2)*.12;patientArmL=.42;patientArmR=-.42}
if(mode==='clean'){targetX=.45;targetZ=.18;targetRot=-.62;leftArm=-.42;rightArm=.92+Math.sin(s*8)*.14;patientArmL=.22;patientArmR=-.22;p.mouthOpen.scale.y=.75+Math.sin(s*4)*.12}
if(mode==='xray'){targetX=.95;targetZ=.55;targetRot=-.28;leftArm=-.18;rightArm=.72;patientArmL=.55;patientArmR=-.55;screen.material.map=xrayTexture;screen.material.emissive.set(0x86c7d1);screen.material.emissiveIntensity=.38}
else if(mode!=='reset'){screen.material.map=normalScreenTexture;screen.material.emissive.set(0x91c9c8);screen.material.emissiveIntensity=.12}
if(mode==='smile'){targetRot=-.12;leftArm=-.12;rightArm=.18;patientArmL=-.82;patientArmR=.82;p.smile.rotation.z=Math.PI}
if(mode==='next'){
 const elapsed=performance.now()-nextStarted;
 if(elapsed<1350){targetX=1.05;targetZ=.55;targetRot=-.35;leftArm=-.18;rightArm=.35;patientArmL=.15;patientArmR=-.15;p.ll.rotation.x+=(0-p.ll.rotation.x)*.12;p.rl.rotation.x+=(0-p.rl.rotation.x)*.12;patient.position.y+=(0-patient.position.y)*.05;patient.position.x+=((-4.8-patient.position.x)*.018);patient.position.z+=(4.8-patient.position.z)*.018;p.smile.scale.setScalar(1.25)}
 else{
  if(nextStage===0){nextStage=1;idx=(idx+1)%names.length;patientName.textContent=names[idx];status.textContent='Entering the clinic';patient.position.set(-6.2,0,6.2);patient.rotation.set(0,Math.PI,0);patient.scale.setScalar(.78);p.ll.rotation.x=0;p.rl.rotation.x=0}
  const elapsedIn=elapsed-1350;
  if(elapsedIn<1700){patient.position.x+=((-1.1-patient.position.x)*.018);patient.position.z+=((-.1-patient.position.z)*.018);patient.rotation.y+=(Math.PI-patient.rotation.y)*.025;patientArmL=-.25;patientArmR=.25}
  else{patient.rotation.x+=(0-patient.rotation.x)*.08;patient.rotation.z+=(0-patient.rotation.z)*.08;patient.rotation.y+=(0-patient.rotation.y)*.04;patient.position.y+=(.15-patient.position.y)*.06;p.ll.rotation.x+=(-Math.PI/2-p.ll.rotation.x)*.08;p.rl.rotation.x+=(-Math.PI/2-p.rl.rotation.x)*.08;targetX=.45;targetZ=.18;targetRot=-.62;leftArm=-.18;rightArm=.62;patientArmL=.55;patientArmR=-.55;status.textContent='New patient seated'}
 }
}
const smooth=.075;
mariam.position.x+=(targetX-mariam.position.x)*smooth;
mariam.position.z+=(targetZ-mariam.position.z)*smooth;
mariam.position.y=Math.sin(s*1.9)*.012;
mariam.rotation.y+=(targetRot-mariam.rotation.y)*smooth;
d.la.rotation.z+=(leftArm-d.la.rotation.z)*smooth;
d.ra.rotation.z+=(rightArm-d.ra.rotation.z)*smooth;
p.la.rotation.z+=(patientArmL-p.la.rotation.z)*smooth;
p.ra.rotation.z+=(patientArmR-p.ra.rotation.z)*smooth;
treatmentMirror.visible=mode==='examine'||mode==='clean';
treatmentTip.visible=mode==='examine'||mode==='clean';
lampHead.rotation.z+=(mode==='clean'?Math.sin(s*2)*.08-lampHead.rotation.z:.03-lampHead.rotation.z)*smooth;
if(['examine','clean','xray'].includes(mode))seat.rotation.x+=(-.12-seat.rotation.x)*smooth;else seat.rotation.x+=(0-seat.rotation.x)*smooth;
if(mode==='next'){const step=Math.sin(s*5)*.055;d.ll.rotation.x=step;d.rl.rotation.x=-step}else{d.ll.rotation.x+=((0-d.ll.rotation.x)*smooth);d.rl.rotation.x+=((0-d.rl.rotation.x)*smooth)}
clockHand.rotation.z=-(s*.12)% (Math.PI*2);
orbit.update();renderer.render(scene,camera)}
requestAnimationFrame(animate);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
setTimeout(()=>{const l=document.querySelector('#loading');l.style.opacity='0';setTimeout(()=>l.remove(),750)},900);
