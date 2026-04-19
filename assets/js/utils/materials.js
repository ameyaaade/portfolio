export function mat(color){
  return new THREE.MeshPhongMaterial({
    color,
    shininess:80,
    specular:0xffffff,
    transparent:true,
    opacity:0.78
  });
}