import {Canvas,useFrame} from '@react-three/fiber';
import {useEffect,useRef,useState} from 'react';
import {CanvasTexture,SRGBColorSpace,type Group} from 'three';
import {Html,RoundedBox,Line} from '@react-three/drei';
import {freshStation,stationAct,type StationAction,type StationState} from '@/lib/station-actions';
import {OrbitControls,Environment,Lightformer} from '@react-three/drei';
import {RigidBody,CuboidCollider} from '@react-three/rapier';
import {X} from 'lucide-react';
import {Button} from '@/components/ui/button';
import type {VehiclePalette} from '@/components/VehicleAppearance';
import {roverTerrainHeight} from '@/lib/rover-driving';
export function StationBuilding({x,z,palette}:{x:number;z:number;palette:VehiclePalette}){
 return <RigidBody type="fixed" position={[x,roverTerrainHeight(x,z),z]}><CuboidCollider args={[3,2,3]} position={[0,2,0]}/>
  <mesh position={[0,1.6,0]} castShadow receiveShadow><cylinderGeometry args={[3,3.2,3.2,24]}/><meshStandardMaterial color={palette.body} roughness={.6}/></mesh>
  <mesh position={[0,3.2,0]} castShadow><sphereGeometry args={[3,24,12,0,Math.PI*2,0,Math.PI/2]}/><meshStandardMaterial color={palette.metal} metalness={.4} roughness={.5}/></mesh>
  <mesh position={[0,1.1,3.05]}><boxGeometry args={[1.4,2.2,.3]}/><meshStandardMaterial color={palette.accent} emissive={palette.accent} emissiveIntensity={.4}/></mesh>
  <mesh position={[2.4,4.4,0]}><cylinderGeometry args={[.04,.04,2]}/><meshStandardMaterial color={palette.metal}/></mesh>
  {/* illustrative detail: foundation ring, wall ribs, airlock frame, windows, solar arrays, antenna dish, beacon */}
  <mesh position={[0,.12,0]} receiveShadow castShadow><cylinderGeometry args={[3.5,3.6,.24,40]}/><meshStandardMaterial color={palette.metal} roughness={.8}/></mesh>
  {Array.from({length:12},(_,i)=>{const a=i/12*Math.PI*2;return <mesh key={i} position={[Math.sin(a)*3.12,1.6,Math.cos(a)*3.12]} rotation={[0,a,0]} castShadow><boxGeometry args={[.12,3.2,.12]}/><meshStandardMaterial color={palette.metal} metalness={.6} roughness={.35}/></mesh>;})}
  {[1,2.4].map(y=><mesh key={y} position={[0,y,0]}><torusGeometry args={[3.13,.05,8,48]}/><meshStandardMaterial color={palette.metal} metalness={.6} roughness={.35}/></mesh>)}
  <mesh position={[0,1.2,3.3]} castShadow><boxGeometry args={[2,2.6,.6]}/><meshStandardMaterial color={palette.metal} metalness={.5} roughness={.4}/></mesh>
  <mesh position={[0,1.1,3.62]}><boxGeometry args={[1.3,2.1,.05]}/><meshStandardMaterial color={palette.accent} emissive={palette.accent} emissiveIntensity={.5}/></mesh>
  {[-1.1,1.1].map(a=><mesh key={a} position={[Math.sin(a+Math.PI/2)*3.05,2.1,Math.cos(a+Math.PI/2)*3.05]} rotation={[0,a+Math.PI/2,0]}><circleGeometry args={[.35,24]}/><meshStandardMaterial color={palette.wheel} emissive={palette.accent} emissiveIntensity={.25} metalness={.9} roughness={.05}/></mesh>)}
  {[-1,1].map(side=><group key={side} position={[side*5,0,-1]}><mesh position={[0,.8,0]}><cylinderGeometry args={[.06,.06,1.6]}/><meshStandardMaterial color={palette.metal}/></mesh><mesh position={[0,1.6,0]} rotation={[-.6,0,0]} castShadow><boxGeometry args={[2.4,.05,1.4]}/><meshStandardMaterial color={palette.wheel} metalness={.8} roughness={.2} emissive={palette.accent} emissiveIntensity={.08}/></mesh></group>)}
  <group position={[-1.6,4.4,-1.2]}><mesh position={[0,.4,0]}><cylinderGeometry args={[.05,.05,.8]}/><meshStandardMaterial color={palette.metal}/></mesh><mesh position={[0,.9,0]} rotation={[-.8,0,0]}><sphereGeometry args={[.6,24,12,0,Math.PI*2,0,Math.PI/3]}/><meshStandardMaterial color={palette.body} side={2} metalness={.3}/></mesh></group>
  <mesh position={[2.4,5.45,0]}><sphereGeometry args={[.1,12,8]}/><meshStandardMaterial color={palette.accent} emissive={palette.accent} emissiveIntensity={2}/></mesh>
 </RigidBody>;
}
function Chair({p,r,c}:{p:[number,number,number];r:number;c:string}){return <group position={p} rotation={[0,r,0]}><mesh position={[0,.45,0]}><boxGeometry args={[.5,.08,.5]}/><meshStandardMaterial color={c}/></mesh><mesh position={[0,.8,-.22]}><boxGeometry args={[.5,.7,.06]}/><meshStandardMaterial color={c}/></mesh>{([[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]] as const).map(([a,b],i)=><mesh key={i} position={[a,.22,b]}><boxGeometry args={[.05,.44,.05]}/><meshStandardMaterial color={c}/></mesh>)}</group>;}
function Person({action,palette}:{action:StationAction;palette:VehiclePalette}){
 const arm=useRef<Group>(null),head=useRef<Group>(null);
 useFrame(({clock})=>{const t=clock.elapsedTime;if(arm.current)arm.current.rotation.x=action==='eat'||action==='drink'?-2.2+Math.sin(t*3)*.35:action==='sleep'?0:-.1;if(head.current)head.current.position.y=1.72+(action==='sleep'?Math.sin(t*1.2)*.02:0);});
 const seated=action!=='stand'&&action!=='sleep';
 // stand: near the table; sit: on the chair at z=1.5 facing the table; sleep: lying flat on the bunk bed
 const pose:{p:[number,number,number];r:[number,number,number]}=action==='sleep'?{p:[3.5,.78,-.56],r:[Math.PI/2,0,0]}:seated?{p:[0,-.25,1.5],r:[0,Math.PI,0]}:{p:[0,0,2.8],r:[0,0,0]};
 const legs=seated?[-Math.PI/2,-Math.PI/2]:[0,0];
 return <group position={pose.p} rotation={pose.r}>
  <group ref={head} position={[0,1.72,0]}><mesh position={[0,0,0]}><sphereGeometry args={[.24,20,14]}/><meshStandardMaterial color={palette.body}/></mesh><mesh position={[0,0,-.18]}><sphereGeometry args={[.15,16,10]}/><meshStandardMaterial color={palette.wheel} metalness={.6} roughness={.2}/></mesh></group>
  <mesh position={[0,1.05,0]}><boxGeometry args={[.5,.65,.32]}/><meshStandardMaterial color={palette.body}/></mesh>
  <mesh position={[0,1.1,.2]}><boxGeometry args={[.4,.5,.12]}/><meshStandardMaterial color={palette.metal}/></mesh>
  <group ref={arm} position={[.32,1.3,0]}><mesh position={[0,-.28,0]}><boxGeometry args={[.13,.56,.13]}/><meshStandardMaterial color={palette.body}/></mesh>
   {(action==='eat'||action==='drink')&&<mesh position={[0,-.6,0]}>{action==='eat'?<sphereGeometry args={[.08,12,8]}/>:<cylinderGeometry args={[.07,.06,.16,12]}/>}<meshStandardMaterial color={action==='eat'?palette.rock:palette.accent}/></mesh>}</group>
  <mesh position={[-.32,1.02,0]}><boxGeometry args={[.13,.56,.13]}/><meshStandardMaterial color={palette.body}/></mesh>
  {[-.13,.13].map((x,i)=><group key={x} position={[x,.72,0]} rotation={[legs[i]??0,0,0]}><mesh position={[0,-.36,0]}><boxGeometry args={[.17,.72,.17]}/><meshStandardMaterial color={palette.body}/></mesh></group>)}
 </group>;
}
function SleepZzz(){return <Html position={[3.5,1.6,.3]} center><span className="station-zzz">Z z z</span></Html>;
}
/** Original geometry inspired by NASA Destiny references, not a measured replica. */
function AlphaStructure(){
 const drawn=useRef(0);
 const [surface,setSurface]=useState<{panel:string;metal:string;dark:string;rail:string;light:string;screen:string;map:CanvasTexture}|null>(null);
 useEffect(()=>{
  const css=getComputedStyle(document.documentElement),canvas=document.createElement('canvas');canvas.width=512;canvas.height=1024;
  const ctx=canvas.getContext('2d');if(!ctx)return;
  const read=(token:string)=>{ctx.fillStyle=css.getPropertyValue(token).trim();ctx.fillRect(0,0,1,1);const d=ctx.getImageData(0,0,1,1).data;return `rgb(${d[0]},${d[1]},${d[2]})`;};
  const panel=read('--habitat-panel'),metal=read('--habitat-metal'),dark=read('--habitat-dark'),rail=read('--habitat-rail'),light=read('--habitat-light'),screen=read('--habitat-screen');
  ctx.fillStyle=panel;ctx.fillRect(0,0,512,1024);
  // Fabric grain, recessed access panels, ventilation slots and printed rack identifiers.
  for(let y=0;y<1024;y+=4){ctx.fillStyle=y%8===0?metal:panel;ctx.globalAlpha=.07;ctx.fillRect(0,y,512,1);}ctx.globalAlpha=1;
  ctx.fillStyle=dark;ctx.fillRect(25,30,462,52);ctx.fillStyle=light;ctx.font='22px monospace';ctx.fillText('ALPHA / SYSTEMS RACK',42,64);
  ctx.fillStyle=dark;ctx.fillRect(48,120,416,240);ctx.fillStyle=screen;ctx.font='18px monospace';ctx.fillText('HABITAT / SIMULATION',66,156);
  for(let i=0;i<6;i++){ctx.fillRect(68,184+i*23,80+(i*41)%250,3);ctx.fillText(['AIR LOOP','POWER BUS','THERMAL','COMMS','WATER','STORAGE'][i]??'',68,200+i*23);}
  for(let row=0;row<4;row++){const y=405+row*135;ctx.strokeStyle=metal;ctx.lineWidth=3;ctx.strokeRect(28,y,456,115);ctx.fillStyle=dark;ctx.font='17px monospace';ctx.fillText(`ACCESS ${String(row+1).padStart(2,'0')} / LATCH`,55,y+30);for(let v=0;v<12;v++)ctx.fillRect(55,y+52+v*3,220,1);ctx.fillStyle=rail;ctx.fillRect(400,y+55,28,12);}
  for(const x of [16,496])for(let y=12;y<1024;y+=96){ctx.fillStyle=metal;ctx.beginPath();ctx.arc(x,y,4,0,Math.PI*2);ctx.fill();}
  const map=new CanvasTexture(canvas);map.colorSpace=SRGBColorSpace;map.anisotropy=4;setSurface({panel,metal,dark,rail,light,screen,map});return()=>map.dispose();
 },[]);
 useFrame(({gl})=>{if(surface&&++drawn.current>=3)gl.domElement.parentElement?.setAttribute('data-interior-ready','true');});
 if(!surface)return null;
 const {panel,metal,dark,rail,light,screen,map}=surface;
 const box=(key:string,p:[number,number,number],size:[number,number,number],color:string)=> <mesh key={key} position={p} castShadow receiveShadow><boxGeometry args={size}/><meshStandardMaterial color={color} roughness={.7} metalness={color===metal?.6:.08}/></mesh>;
 return <group name="NASA-reference Habitat Alpha interior">
  {box('deck',[0,-.12,0],[10,.24,10],metal)}
  {Array.from({length:10},(_,i)=>box(`deck-${i}`,[0,.012,-4.5+i],[9.7,.018,.97],dark))}
  {[-4.85,4.85].map(x=>box(`wall-${x}`,[x,1.9,0],[.2,3.8,10],panel))}
  {box('rear',[0,1.9,-4.95],[10,3.8,.2],panel)}
  {box('ceiling',[0,3.86,0],[10,.16,10],panel)}
  {[-1,1].map(side=><group key={side}>
   <mesh position={[side*4.45,3.5,0]} rotation={[0,0,side*Math.PI/4]}><boxGeometry args={[1.05,.12,10]}/><meshStandardMaterial color={metal} roughness={.6}/></mesh>
   {[-3.55,-1.75,.05,1.85].map((z,i)=><group key={z} position={[side*4.2,0,z]} rotation={[0,-side*Math.PI/2,0]}>
    <RoundedBox args={[1.65,2.95,.7]} radius={.06} smoothness={2} position={[0,1.53,0]} castShadow receiveShadow><meshStandardMaterial color={metal} roughness={.55} metalness={.45}/></RoundedBox>
    <mesh position={[0,1.53,.357]}><planeGeometry args={[1.52,2.8]}/><meshStandardMaterial map={map} roughness={.78}/></mesh>
    {[-.68,.68].map(x=><mesh key={x} position={[x,1.5,.43]}><cylinderGeometry args={[.025,.025,2.45,8]}/><meshStandardMaterial color={metal} metalness={.75} roughness={.3}/></mesh>)}
    {box(`latch-${i}`,[.5,.85,.44],[.07,.2,.07],rail)}
    <Line points={[[.45,2.9,.4],[.45,3.25,.4],[-.6,3.28,.4],[-.65,3.45,.1]]} color={dark} lineWidth={3}/>
   </group>)}
   {box(`rail-${side}`,[side*3.75,3.35,-.6],[.04,.04,7.5],rail)}
   {box(`lamp-${side}`,[side*2.55,3.73,-.6],[.13,.055,7.5],light)}
   <mesh position={[side*2.55,3.69,-.6]}><boxGeometry args={[.1,.035,7.4]}/><meshStandardMaterial color={light} emissive={light} emissiveIntensity={2.5}/></mesh>
  </group>)}
  <group position={[0,1.65,-4.74]}>
   <RoundedBox args={[2.7,3.25,.22]} radius={.32} smoothness={4}><meshStandardMaterial color={metal} metalness={.65} roughness={.4}/></RoundedBox>
   <RoundedBox args={[2.36,2.91,.24]} radius={.29} smoothness={4} position={[0,0,.12]}><meshStandardMaterial color={dark} roughness={.85}/></RoundedBox>
   <RoundedBox args={[2.16,2.71,.15]} radius={.27} smoothness={4} position={[0,0,.27]}><meshStandardMaterial color={panel} roughness={.65}/></RoundedBox>
   <mesh position={[0,.4,.36]}><circleGeometry args={[.32,40]}/><meshStandardMaterial color={dark} metalness={.5} roughness={.18}/></mesh>
   <mesh position={[.65,-.2,.41]} rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.04,.04,.42,12]}/><meshStandardMaterial color={rail} metalness={.5} roughness={.3}/></mesh>
  </group>
  {box('hatch-marker',[0,3.36,-4.68],[2.2,.08,.06],rail)}
  {[-2.4,2.4].map(x=><group key={x} position={[x,1.7,-4.69]}>
   {box('stowage',[0,0,0],[1.45,2.8,.28],panel)}
   {[-.8,0,.8].map(y=><RoundedBox key={y} args={[1.2,.65,.32]} radius={.07} smoothness={2} position={[0,y,.2]}><meshStandardMaterial color={metal} roughness={.95}/></RoundedBox>)}
   {box('strap-v',[0,0,.39],[.06,2.5,.025],dark)}
  </group>)}
  <group position={[-3.1,.94,-2.3]} rotation={[0,Math.PI/2,0]}>
   {box('desk',[0,0,0],[1.4,.08,.8],panel)}
   {box('laptop-base',[0,.065,0],[.62,.04,.4],dark)}
   <mesh position={[0,.29,-.2]} rotation={[-.15,0,0]}><boxGeometry args={[.62,.4,.035]}/><meshStandardMaterial color={dark}/></mesh>
   <mesh position={[0,.29,-.175]} rotation={[-.15,0,0]}><planeGeometry args={[.54,.32]}/><meshStandardMaterial color={screen} emissive={screen} emissiveIntensity={.35}/></mesh>
  </group>
  <spotLight position={[0,3.6,1]} angle={1.25} penumbra={.65} intensity={60} distance={14} castShadow shadow-mapSize={[1024,1024]} shadow-normalBias={.025}/>
  <pointLight position={[0,2.8,-3.5]} color={light} intensity={12} distance={9}/>
 </group>;
}
function Room({palette,state,alpha}:{palette:VehiclePalette;state:StationState;alpha:boolean}){
 return <>
  {alpha?<AlphaStructure/>:<><mesh rotation={[-Math.PI/2,0,0]} receiveShadow><circleGeometry args={[5,48]}/><meshStandardMaterial color={palette.metal} roughness={.8}/></mesh>
  <mesh position={[0,1.8,0]}><cylinderGeometry args={[5,5,3.6,48,1,true]}/><meshStandardMaterial color={palette.body} side={1} roughness={.7}/></mesh>
  <mesh position={[0,1.6,-4.9]}><circleGeometry args={[.8,32]}/><meshStandardMaterial color={palette.ground} emissive={palette.ground} emissiveIntensity={.6}/></mesh>
  <mesh position={[0,3.6,0]} rotation={[Math.PI/2,0,0]}><circleGeometry args={[5,48]}/><meshStandardMaterial color={palette.metal}/></mesh></>}
  {/* table with food and drinks */}
  <mesh position={[0,.75,0]} castShadow><cylinderGeometry args={[1,1,.08,32]}/><meshStandardMaterial color={palette.wheel}/></mesh>
  <mesh position={[0,.37,0]}><cylinderGeometry args={[.08,.2,.74]}/><meshStandardMaterial color={palette.metal}/></mesh>
  {[0,1,2,3].map(i=>{const a=i*Math.PI/2;return <Chair key={i} p={[Math.sin(a)*1.5,0,Math.cos(a)*1.5]} r={a+Math.PI} c={alpha?palette.metal:palette.accent}/>;})}
  {Array.from({length:state.drinks},(_,i)=><mesh key={`cup${i}`} position={[Math.cos(i*2.1)*.55,.86,Math.sin(i*2.1)*.55]}><cylinderGeometry args={[.07,.06,.16,16]}/><meshStandardMaterial color={palette.accent}/></mesh>)}
  <mesh position={[0,.8,0]}><cylinderGeometry args={[.32,.25,.05,24]}/><meshStandardMaterial color={palette.body}/></mesh>
  {Array.from({length:state.food},(_,i)=><mesh key={`f${i}`} position={[Math.cos(i*1.3)*.15,.87,Math.sin(i*1.3)*.15]}><sphereGeometry args={[.07,12,8]}/><meshStandardMaterial color={i%2?palette.rock:palette.ground}/></mesh>)}
  {/* Bravo retains its original furnishings. */}
  {!alpha&&<>
  <mesh position={[3.4,1,-2.4]} rotation={[0,-.6,0]}><boxGeometry args={[.9,2,.8]}/><meshStandardMaterial color={palette.body} metalness={.3}/></mesh>
  <mesh position={[-3.2,.5,-2.6]} rotation={[0,.7,0]}><boxGeometry args={[2.2,1,.7]}/><meshStandardMaterial color={palette.metal}/></mesh>
  {[0,1,2].map(i=><mesh key={`b${i}`} position={[-3.2+Math.cos(.7)*(i-1)*.5,1.15,-2.6-Math.sin(.7)*(i-1)*.5]}><cylinderGeometry args={[.06,.06,.3,12]}/><meshStandardMaterial color={palette.accent} transparent opacity={.8}/></mesh>)}
  <group position={[-2.6,0,2.6]} rotation={[0,2.3,0]}><mesh position={[0,.35,0]}><boxGeometry args={[2,.4,.8]}/><meshStandardMaterial color={palette.accent}/></mesh><mesh position={[0,.75,-.35]}><boxGeometry args={[2,.6,.15]}/><meshStandardMaterial color={palette.accent}/></mesh></group>
  <group position={[3,0,2.8]}><mesh position={[0,.25,0]}><cylinderGeometry args={[.25,.2,.5]}/><meshStandardMaterial color={palette.wheel}/></mesh><mesh position={[0,.8,0]}><sphereGeometry args={[.45,12,10]}/><meshStandardMaterial color={palette.ground}/></mesh></group>
  </>}
  {/* bunk bed */}<group position={[3.5,0,.3]}><mesh position={[0,.35,0]}><boxGeometry args={[1,.5,2.2]}/><meshStandardMaterial color={palette.metal}/></mesh><mesh position={[0,.68,0]}><boxGeometry args={[.95,.16,2.1]}/><meshStandardMaterial color={palette.body}/></mesh><mesh position={[0,.8,-.85]}><boxGeometry args={[.7,.12,.35]}/><meshStandardMaterial color={palette.accent}/></mesh></group>
  <Person action={state.action} palette={palette}/>
  {state.action==='sleep'&&<SleepZzz/>}
  {!alpha&&<pointLight position={[0,3,0]} intensity={25} castShadow/>}
 </>;
}
export default function StationInterior({name,palette,onLeave,label}:{name:string;palette:VehiclePalette;onLeave:()=>void;label:(en:string,ru:string,az:string)=>string}){
 const [state,setState]=useState(freshStation);
 const alpha=name==='Habitat Alpha';
 const actions:{id:StationAction;text:string;off?:boolean}[]=[{id:'eat',text:label('Eat','Поесть','Ye'),off:!state.food},{id:'drink',text:label('Drink','Попить','İç'),off:!state.drinks},{id:'sit',text:label('Sit down','Сесть','Otur')},{id:'sleep',text:label('Sleep','Спать','Yat')},{id:'stand',text:label('Stand up','Встать','Ayağa qalx')}];
 return <div className="station-interior" role="dialog" aria-label={name}><header><div><strong>{name}</strong><small>{label('Rest area · illustrative habitat, not a real NASA facility','Зона отдыха · условный модуль, не объект NASA','İstirahət zonası · nümunə modul, real NASA obyekti deyil')}</small></div><Button variant="map" onClick={onLeave}><X/>{label('Go outside','Выйти наружу','Çölə çıx')}</Button></header>
  <div className="station-viewport"><Canvas shadows camera={{position:alpha?[2.3,2.4,4.1]:[0,2.2,4.2],fov:alpha?68:60,near:.08,far:30}} dpr={[1,1.5]} gl={{antialias:true}}><color attach="background" args={[palette.wheel]}/>{!alpha&&<ambientLight intensity={.8}/>}<Environment resolution={128}><Lightformer position={[0,3.5,0]} intensity={alpha?2:1.5} scale={8}/><Lightformer position={[-4,2,0]} rotation={[0,Math.PI/2,0]} intensity={.8} scale={[6,3,1]}/></Environment><Room palette={palette} state={state} alpha={alpha}/><OrbitControls target={alpha?[0,1.5,-2]:[0,.9,0]} maxDistance={alpha?5.8:4.6} minDistance={1.5} maxPolarAngle={Math.PI/2.05} enablePan={false}/></Canvas>
  {alpha&&<aside className="station-reference"><strong>{label('NASA-inspired interior','Интерьер по мотивам NASA','NASA-dan ilhamlanan interyer')}</strong><span>{label('Destiny laboratory references · original Mars habitat interpretation, not an exact replica.','По материалам лаборатории Destiny · авторский марсианский модуль, не точная копия.','Destiny laboratoriyası nümunələri · orijinal Mars modulu, dəqiq surət deyil.')}</span><a href="https://www.nasa.gov/international-space-station/destiny-laboratory-module/" target="_blank" rel="noreferrer">{label('NASA source ↗','Источник NASA ↗','NASA mənbəyi ↗')}</a><small>{label('Drag to look around · scroll or pinch to zoom','Перетаскивайте для обзора · прокрутка или жест для масштаба','Baxmaq üçün sürüşdürün · böyütmək üçün təkər və ya jest')}</small></aside>}</div>
  <div className="station-actions" role="group">{actions.map(a=><Button key={a.id} variant={state.action===a.id?'default':'map'} disabled={a.off} aria-pressed={state.action===a.id} onClick={()=>setState(s=>stationAct(s,a.id))}>{a.text}</Button>)}<small>{label(`Food ${state.food} · Drinks ${state.drinks}`,`Еда ${state.food} · Напитки ${state.drinks}`,`Yemək ${state.food} · İçki ${state.drinks}`)}</small></div>
 </div>;
}
