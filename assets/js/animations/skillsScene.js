import { resizeRenderer } from "../utils/resizeRenderer.js";
import { softLights } from "../utils/softLights.js";
import { mat } from "../utils/materials.js";
import { pastel } from "../utils/constants.js";

export function initSkillsScene(){
  const canvas=document.getElementById('skills-canvas');
  if(!canvas) return;

  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.setClearColor(0,0);
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(55,2,.1,100);
  camera.position.z=14;
  softLights(scene);

  const pool=[
    new THREE.SphereGeometry(.55,16,16),
    new THREE.IcosahedronGeometry(.5,0),
    new THREE.OctahedronGeometry(.45,0),
    new THREE.BoxGeometry(.6,.6,.6),
    new THREE.CylinderGeometry(.35,.35,.6,12),
  ];

  const bubbles=[];
  for(let i=0;i<18;i++){
    const m=new THREE.Mesh(pool[i%pool.length],mat(pastel[i%pastel.length]));
    m.position.set((Math.random()-.5)*20,(Math.random()-.5)*5,(Math.random()-.5)*3);
    m.userData={rx:(Math.random()-.5)*.018,ry:(Math.random()-.5)*.022,fy:.3+Math.random()*.5,fo:Math.random()*Math.PI*2,oy:m.position.y};
    scene.add(m);bubbles.push(m);
  }

  let t=0;
  function animate(){
    requestAnimationFrame(animate);
    t+=.007;
    bubbles.forEach(m=>{
      m.rotation.x+=m.userData.rx;
      m.rotation.y+=m.userData.ry;
      m.position.y=m.userData.oy+Math.sin(t*m.userData.fy+m.userData.fo)*.38;
    });
    resizeRenderer(renderer,camera,canvas);
    renderer.render(scene,camera);
  }
  animate();
}