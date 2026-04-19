import { resizeRenderer } from "../utils/resizeRenderer.js";
import { softLights } from "../utils/softLights.js";
import { mat } from "../utils/materials.js";
import { pastel } from "../utils/constants.js";

export function initContactScene(){
  const canvas=document.getElementById('contact-canvas');
  if(!canvas) return;

  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.setClearColor(0,0);
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(50,2,.1,100);
  camera.position.z=10;
  softLights(scene);

  const heartMeshes=[];
  const N=26;
  for(let i=0;i<N;i++){
    const a=(i/N)*Math.PI*2;
    const hx=16*Math.pow(Math.sin(a),3)*0.145;
    const hy=(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*0.145;
    const m=new THREE.Mesh(new THREE.SphereGeometry(.2+Math.random()*.07,10,10),mat(0xf4a7b9));
    m.position.set(hx,hy+.3,0);
    m.userData={bx:hx,by:hy+.3,spd:.4+Math.random()*.4,off:Math.random()*Math.PI*2};
    scene.add(m);heartMeshes.push(m);
  }

  const stars=[];
  for(let i=0;i<10;i++){
    const r=2.8+Math.random()*2.3;
    const a=Math.random()*Math.PI*2;
    const m=new THREE.Mesh(new THREE.OctahedronGeometry(.13+Math.random()*.08,0),mat(pastel[i%pastel.length]));
    m.position.set(Math.cos(a)*r,(Math.random()-.5)*2.5,Math.sin(a)*r*.4);
    m.userData={rx:.02,ry:.03,r,baseA:a,spd:(Math.random()-.5)*.008};
    scene.add(m);stars.push(m);
  }

  let t=0;
  function animate(){
    requestAnimationFrame(animate);
    t+=.012;
    heartMeshes.forEach(m=>{
      m.position.y=m.userData.by+Math.sin(t*m.userData.spd+m.userData.off)*.07;
      m.position.z=Math.cos(t*m.userData.spd+m.userData.off)*.1;
    });
    stars.forEach(m=>{
      m.rotation.x+=m.userData.rx;
      m.rotation.y+=m.userData.ry;
      m.userData.baseA+=m.userData.spd;
      m.position.x=Math.cos(m.userData.baseA)*m.userData.r;
      m.position.z=Math.sin(m.userData.baseA)*m.userData.r*.4;
    });
    resizeRenderer(renderer,camera,canvas);
    renderer.render(scene,camera);
  }
  animate();
}