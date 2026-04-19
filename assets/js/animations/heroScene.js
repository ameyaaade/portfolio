import { pastel } from "../utils/constants.js";
import { resizeRenderer } from "../utils/resizeRenderer.js";
import { softLights } from "../utils/softLights.js";
import { mat } from "../utils/materials.js";

export function initHeroScene(){
  const canvas=document.getElementById('hero-canvas');
  if(!canvas) return;

  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.setClearColor(0,0);

  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(55,2,0.1,200);
  camera.position.z=22;
  softLights(scene);

  const shapes=[];
  function add(geo,color,x,y,z){
    const m=new THREE.Mesh(geo,mat(color));
    m.position.set(x,y,z);
    m.userData={rx:(Math.random()-.5)*.013,ry:(Math.random()-.5)*.016,fa:.3+Math.random()*.7,fs:.4+Math.random()*.5,fo:Math.random()*Math.PI*2,oy:y};
    scene.add(m);shapes.push(m);
  }

  add(new THREE.SphereGeometry(1.6,24,24),0xf9c9a8,-7,2,0);
  add(new THREE.IcosahedronGeometry(1.3,0),0xf4a7b9,5,3,-1);
  add(new THREE.OctahedronGeometry(1.1,0),0xa8d8c8,0,-2,1);
  add(new THREE.SphereGeometry(.9,16,16),0xb8d4f0,-3,-3,2);
  add(new THREE.IcosahedronGeometry(.8,1),0xc9bef5,7,-1,-2);
  add(new THREE.OctahedronGeometry(.7,0),0xe8d5b0,-5,4,-3);
  add(new THREE.SphereGeometry(.55,12,12),0xf4a7b9,3,5,1);
  add(new THREE.BoxGeometry(.9,.9,.9),0xa8d8c8,-9,-1,1);
  add(new THREE.BoxGeometry(.65,.65,.65),0xc9bef5,9,1,-2);

  let mx=0,my=0;
  window.addEventListener('mousemove',e=>{mx=(e.clientX/innerWidth-.5)*2;my=(e.clientY/innerHeight-.5)*2;});
  window.addEventListener('touchmove',e=>{
    const t=e.touches[0];
    mx=(t.clientX/innerWidth-.5)*2;my=(t.clientY/innerHeight-.5)*2;
  },{passive:true});

  let t=0;
  function animate(){
    requestAnimationFrame(animate);
    t+=.008;
    shapes.forEach(m=>{
      m.rotation.x+=m.userData.rx;
      m.rotation.y+=m.userData.ry;
      m.position.y=m.userData.oy+Math.sin(t*m.userData.fs+m.userData.fo)*.007*60*m.userData.fa*.01;
    });
    scene.rotation.y+=(mx*.04-scene.rotation.y)*.05;
    scene.rotation.x+=(-my*.025-scene.rotation.x)*.05;
    resizeRenderer(renderer,camera,canvas);
    renderer.render(scene,camera);
  }
  animate();
}