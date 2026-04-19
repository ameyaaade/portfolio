import { resizeRenderer } from "../utils/resizeRenderer.js";
import { softLights } from "../utils/softLights.js";
import { mat } from "../utils/materials.js";
import { pastel } from "../utils/constants.js";

export function initAboutScene(){
  const canvas=document.getElementById('about-canvas');
  if(!canvas) return;

  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.setClearColor(0,0);
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(45,2,.1,100);
  camera.position.z=9;
  softLights(scene);

  const donut=new THREE.Mesh(
    new THREE.TorusGeometry(2.2,.75,24,64),
    new THREE.MeshPhongMaterial({color:0xf9c9a8,shininess:90,specular:0xfff0e8,transparent:true,opacity:0.88})
  );
  scene.add(donut);

  const orbs=[];
  [[0xf4a7b9,3.6,0],[0xa8d8c8,3.2,1.2],[0xb8d4f0,3.8,2.4],[0xc9bef5,3.4,3.6]].forEach(([c,r,a])=>{
    const m=new THREE.Mesh(new THREE.SphereGeometry(.32,16,16),mat(c));
    m.userData={r,angle:a,speed:.005+Math.random()*.004,isOrb:true};
    scene.add(m);orbs.push(m);
  });

  for(let i=0;i<5;i++){
    const m=new THREE.Mesh(new THREE.BoxGeometry(.2,.2,.2),mat(pastel[i%pastel.length]));
    m.position.set((Math.random()-.5)*7,(Math.random()-.5)*4,(Math.random()-.5)*2);
    m.userData={rx:.012*(Math.random()-.5),ry:.015*(Math.random()-.5)};
    scene.add(m);orbs.push(m);
  }

  let t=0;
  function animate(){
    requestAnimationFrame(animate);
    t+=.01;
    donut.rotation.x=Math.sin(t*.4)*.3;
    donut.rotation.y+=.007;
    orbs.forEach(m=>{
      if(m.userData.isOrb){
        m.userData.angle+=m.userData.speed;
        m.position.x=Math.cos(m.userData.angle)*m.userData.r;
        m.position.y=Math.sin(m.userData.angle*.7)*1.5;
        m.position.z=Math.sin(m.userData.angle)*m.userData.r*.35;
      } else {
        m.rotation.x+=m.userData.rx;
        m.rotation.y+=m.userData.ry;
      }
    });
    resizeRenderer(renderer,camera,canvas);
    renderer.render(scene,camera);
  }
  animate();
}