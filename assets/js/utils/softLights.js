export function softLights(scene){
  scene.add(new THREE.AmbientLight(0xfff8f0,0.95));
  const d = new THREE.DirectionalLight(0xffd8b8,1.1);
  d.position.set(4,6,5);
  scene.add(d);
  const d2 = new THREE.DirectionalLight(0xb8d4ff,0.5);
  d2.position.set(-4,-3,4);
  scene.add(d2);
}