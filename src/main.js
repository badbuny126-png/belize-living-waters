import * as THREE from 'three';
import './style.css';

const app=document.querySelector('#app');
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x9bc4c2);
scene.fog=new THREE.Fog(0x9bc4c2,38,110);
const camera=new THREE.PerspectiveCamera(62,innerWidth/innerHeight,.1,180);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.1;
app.prepend(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xd8f1ee,0x49645a,2));
const sun=new THREE.DirectionalLight(0xffe0ad,2.2);
sun.position.set(-18,28,12);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
const material=(color,roughness=1)=>new THREE.MeshStandardMaterial({color,roughness});
const sand=material(0xd4c39a),grass=material(0x647d50),wood=material(0x805b3e),darkWood=material(0x493b2d),roof=material(0x77766a),white=material(0xe5dfca),red=material(0x9b5944),leaf=material(0x315c45),leaf2=material(0x52734a),gold=material(0xd9bd7c);
const box=(w,h,d,m,x,y,z)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;scene.add(o);return o;};
const cyl=(rt,rb,h,m,x,y,z,seg=8)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),m);o.position.set(x,y,z);o.castShadow=true;scene.add(o);return o;};

// Fictional lagoon island.
const water=new THREE.Mesh(new THREE.PlaneGeometry(180,180),new THREE.MeshStandardMaterial({color:0x397e78,roughness:.3,metalness:.1}));
water.rotation.x=-Math.PI/2;water.position.y=-.2;scene.add(water);
const island=new THREE.Mesh(new THREE.CylinderGeometry(24,26,1.5,64),sand);island.position.y=-.05;scene.add(island);
const turf=new THREE.Mesh(new THREE.CylinderGeometry(22.8,24,1,64),grass);turf.position.y=.35;turf.receiveShadow=true;scene.add(turf);
const beach=new THREE.Mesh(new THREE.TorusGeometry(23.4,.8,5,100),sand);beach.rotation.x=Math.PI/2;beach.position.y=.1;scene.add(beach);
for(let i=0;i<9;i++){const a=i/9*Math.PI*2,r=42,h=5+Math.sin(i*4)*2;const hill=new THREE.Mesh(new THREE.ConeGeometry(5,h,6),material(0x788d7d));hill.position.set(Math.cos(a)*r,h/2-1,Math.sin(a)*r);scene.add(hill);}

function house(x,z,paint){for(const dx of [-1.25,1.25])for(const dz of [-1,1])cyl(.09,.12,1.8,darkWood,x+dx,.85,z+dz,6);box(3.1,1.5,2.6,paint,x,2,z);box(3.5,.18,3,roof,x,2.85,z);box(1.05,.8,.08,wood,x,1.95,z-1.34);box(3.7,.13,.5,wood,x,1.25,z-1.55);}
house(-8,1,white);house(0,1,material(0xe0d2b5));house(8,1,material(0xc8d0b9));house(-7,11,material(0xc9b99b));
for(let i=0;i<8;i++){const z=7+i*1.25;box(1.4,.18,1.2,wood,0,.9,z);cyl(.1,.12,1.7,darkWood,-.55,.15,z,6);cyl(.1,.12,1.7,darkWood,.55,.15,z,6);}
for(let z=7;z<17;z+=2){box(.14,.12,1.3,gold,-.7,1.45,z);box(.14,.12,1.3,gold,.7,1.45,z);}
function mangrove(x,z,s=1){cyl(.18*s,.3*s,2.5*s,wood,x,1.55*s,z,7);for(let k=0;k<5;k++){const a=k/5*Math.PI*2;const root=cyl(.045*s,.12*s,1.5*s,darkWood,x+Math.cos(a)*.55*s,.65*s,z+Math.sin(a)*.55*s,5);root.rotation.z=Math.cos(a)*.45;root.rotation.x=Math.sin(a)*.45;}for(let k=0;k<5;k++){const a=k/5*Math.PI*2;const crown=new THREE.Mesh(new THREE.IcosahedronGeometry(1.15*s,1),k%2?leaf:leaf2);crown.position.set(x+Math.cos(a)*.55*s,3.1*s,z+Math.sin(a)*.55*s);crown.scale.set(1,.7,1);scene.add(crown);}}
for(let i=0;i<30;i++){const a=i/30*Math.PI*2,r=20+Math.sin(i*7)*1.2;mangrove(Math.cos(a)*r,Math.sin(a)*r,.7+(i%4)*.12);}
for(let i=0;i<7;i++)mangrove(-14+i*1.3,15,.75);

// Coastal bar beacon.
const bx=14,bz=-9;
cyl(.95,1.25,4.8,white,bx,2.8,bz,12);cyl(1.15,1.15,.22,red,bx,4.55,bz,12);cyl(.9,.9,.22,white,bx,4.78,bz,12);
const lantern=new THREE.Mesh(new THREE.CylinderGeometry(.68,.72,.95,8),new THREE.MeshStandardMaterial({color:0x9fb9b2,metalness:.55,roughness:.3,transparent:true,opacity:.65}));lantern.position.set(bx,5.35,bz);scene.add(lantern);
const cap=new THREE.Mesh(new THREE.ConeGeometry(.82,.6,8),red);cap.position.set(bx,6.1,bz);scene.add(cap);
const beaconLight=new THREE.PointLight(0xffd98b,0,24);beaconLight.position.set(bx,5.4,bz);scene.add(beaconLight);
const beam=new THREE.SpotLight(0xffe5aa,0,45,Math.PI/7,.45,1.2);beam.position.set(bx,5.5,bz);beam.target.position.set(0,1,0);scene.add(beam,beam.target);

// Village chair.
const npc=new THREE.Group();npc.position.set(0,1,4.1);scene.add(npc);
const body=new THREE.Mesh(new THREE.CapsuleGeometry(.28,.7,4,8),material(0x456c68));body.position.y=.8;npc.add(body);
const head=new THREE.Mesh(new THREE.SphereGeometry(.23,12,10),material(0x9a7055));head.position.y=1.42;npc.add(head);
const hat=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.06,12),gold);hat.position.y=1.67;npc.add(hat);
const marker=new THREE.Mesh(new THREE.ConeGeometry(.16,.32,8),gold);marker.position.y=2.1;npc.add(marker);

// Player placeholder avatar.
const player=new THREE.Group();scene.add(player);
const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.3,.65,4,8),material(0x315b68));torso.position.y=.75;player.add(torso);
const face=new THREE.Mesh(new THREE.SphereGeometry(.22,12,10),material(0x9b7258));face.position.y=1.36;player.add(face);
const pack=new THREE.Mesh(new THREE.BoxGeometry(.38,.48,.18),wood);pack.position.set(0,.83,.32);player.add(pack);
player.position.set(0,0,12);
const reflectors=[];
for(const p of [[-13,7],[12,12],[17,-1]]){const g=new THREE.Group();const ring=new THREE.Mesh(new THREE.TorusGeometry(.32,.07,8,16),gold);ring.rotation.x=Math.PI/2;g.add(ring);const post=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.6,6),white);post.position.y=.25;g.add(post);g.position.set(p[0],.65,p[1]);scene.add(g);reflectors.push(g);}

let mission=0,collected=0,beaconOn=false,started=false,yaw=0,cameraYaw=0;
const saved=JSON.parse(localStorage.getItem('lw-save')||'null');
if(saved){mission=saved.mission||0;collected=saved.collected||0;beaconOn=!!saved.beaconOn;player.position.set(saved.x||0,0,saved.z||12);reflectors.forEach((o,i)=>o.visible=!(saved.found||[]).includes(i));if(beaconOn)turnBeaconOn();}
function turnBeaconOn(){beaconOn=true;beaconLight.intensity=3.2;beam.intensity=2.4;marker.visible=false;}
function save(){localStorage.setItem('lw-save',JSON.stringify({mission,collected,beaconOn,x:player.position.x,z:player.position.z,found:reflectors.map((o,i)=>o.visible?null:i).filter(v=>v!==null)}));}
function updateUI(){const title=document.querySelector('#mission-title'),progress=document.querySelector('#mission-progress'),obj=document.querySelector('#journal-objectives');if(mission===0){title.textContent='Visit the village chair';progress.textContent='Find the village council chair at the dock.';obj.textContent='Speak with the village chair to learn what the storm damaged.';}else if(mission===1){title.textContent='Recover the reflectors';progress.textContent=collected+' of 3 channel reflectors recovered.';obj.textContent='Search the lagoon paths and collect all three reflectors ('+collected+'/3).';}else if(mission===2){title.textContent='Relight the bar beacon';progress.textContent='Return to the beacon and restore its light.';obj.textContent='Find the beacon on the eastern sandbar and interact.';}else{title.textContent='Beacon restored';progress.textContent='The lagoon is safer tonight. Mission complete.';obj.textContent='The beacon is shining. The village is grateful for your help.';}}
updateUI();
function toast(message){const el=document.querySelector('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),2400);}
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
function interact(){if(!started)return;if(mission===0&&distance(player.position,npc.position)<3.2){mission=1;toast('The storm damaged the channel markers. Find the three reflectors.');save();updateUI();return;}if(mission===1){const index=reflectors.findIndex(o=>o.visible&&distance(player.position,o.position)<2.5);if(index>=0){reflectors[index].visible=false;collected++;if(collected===3){mission=2;toast('All three reflectors recovered. Return to the beacon.');}else toast('Reflector recovered · '+collected+'/3');save();updateUI();return;}}if(mission===2&&distance(player.position,{x:bx,z:bz})<3.5){turnBeaconOn();mission=3;toast('The bar beacon is shining again. Mission complete!');save();updateUI();return;}if(distance(player.position,npc.position)<3.2){toast(mission===0?'The village chair is ready to speak with you.':'Thank you for helping our lagoon community.');return;}if(distance(player.position,{x:bx,z:bz})<3.5){toast(beaconOn?'The beacon is shining over the channel.': 'The beacon is waiting for its replacement reflectors.');return;}toast('Nothing nearby to interact with.');}
document.querySelector('#interact').addEventListener('pointerdown',e=>{e.preventDefault();interact();});
document.querySelector('#journal-button').onclick=()=>document.querySelector('#journal').classList.remove('hidden');
document.querySelector('#close-journal').onclick=()=>document.querySelector('#journal').classList.add('hidden');
document.querySelector('#start-button').onclick=()=>{started=true;document.querySelector('#start-screen').classList.add('hidden');toast('Welcome to the lagoon. Find the village chair at the dock.');};

// Mobile joystick and right-side camera drag.
let move={x:0,y:0},stickPointer=null,lookPointer=null,lastLook=null;
const zone=document.querySelector('#stick-zone'),knob=document.querySelector('#stick-knob');
function updateStick(e){const r=zone.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),max=43,len=Math.hypot(dx,dy)||1,k=Math.min(1,max/len);move={x:dx/max*k,y:dy/max*k};knob.style.left='calc(50% + '+move.x*max+'px)';knob.style.top='calc(50% + '+move.y*max+'px)';}
function resetStick(){move={x:0,y:0};stickPointer=null;knob.style.left='50%';knob.style.top='50%';}
zone.addEventListener('pointerdown',e=>{stickPointer=e.pointerId;zone.setPointerCapture(e.pointerId);updateStick(e);});
zone.addEventListener('pointermove',e=>{if(e.pointerId===stickPointer)updateStick(e);});
zone.addEventListener('pointerup',resetStick);zone.addEventListener('pointercancel',resetStick);
renderer.domElement.addEventListener('pointerdown',e=>{if(e.clientX>innerWidth*.48){lookPointer=e.pointerId;lastLook={x:e.clientX,y:e.clientY};}});
renderer.domElement.addEventListener('pointermove',e=>{if(e.pointerId===lookPointer&&lastLook){cameraYaw-=(e.clientX-lastLook.x)*.006;lastLook={x:e.clientX,y:e.clientY};}});
renderer.domElement.addEventListener('pointerup',e=>{if(e.pointerId===lookPointer){lookPointer=null;lastLook=null;}});
renderer.domElement.addEventListener('pointercancel',()=>{lookPointer=null;lastLook=null;});
addEventListener('keydown',e=>{if(e.key==='w'||e.key==='ArrowUp')move.y=-1;if(e.key==='s'||e.key==='ArrowDown')move.y=1;if(e.key==='a'||e.key==='ArrowLeft')move.x=-1;if(e.key==='d'||e.key==='ArrowRight')move.x=1;if(e.key==='e'||e.key===' ')interact();});
addEventListener('keyup',e=>{if(['w','s','a','d','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))move={x:0,y:0};});

let previous=performance.now(),frames=0,fps=0,fpsTimer=0;
function animate(now){requestAnimationFrame(animate);const dt=Math.min((now-previous)/1000,.04);previous=now;frames++;fpsTimer+=dt;if(fpsTimer>=1){fps=frames;frames=0;fpsTimer=0;document.querySelector('#debug').textContent='FPS '+fps+' · X '+player.position.x.toFixed(1)+' · Z '+player.position.z.toFixed(1)+' · MISSION '+mission;}
if(started){const forward=new THREE.Vector3(-Math.sin(cameraYaw),0,-Math.cos(cameraYaw)),right=new THREE.Vector3(Math.cos(cameraYaw),0,-Math.sin(cameraYaw)),dir=forward.multiplyScalar(-move.y).add(right.multiplyScalar(move.x));if(dir.lengthSq()>.001){dir.normalize();player.position.addScaledVector(dir,5.2*dt);player.rotation.y=Math.atan2(dir.x,dir.z);}player.position.x=THREE.MathUtils.clamp(player.position.x,-20,20);player.position.z=THREE.MathUtils.clamp(player.position.z,-19,20);}
const desired=new THREE.Vector3(player.position.x+Math.sin(cameraYaw)*10,7.5,player.position.z+Math.cos(cameraYaw)*10);camera.position.lerp(desired,.09);camera.lookAt(player.position.x,1.1,player.position.z-2);water.position.y=-.2+Math.sin(now*.0005)*.025;renderer.render(scene,camera);}
requestAnimationFrame(animate);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));});
