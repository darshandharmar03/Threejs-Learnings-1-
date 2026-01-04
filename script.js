const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100);
/*const geometry = new THREE.BoxGeometry(2,2,2);
const material = new THREE.MeshBasicMaterial({ color: 0x00ff00, wireframe: false });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);       Basic Structure */
/*Grouping Elements */
const cubegeo = new THREE.BoxGeometry(1,1,1);
const cubemat = new THREE.MeshBasicMaterial({color:"red"});
const cube = new THREE.Mesh(cubegeo,cubemat);
cube.position.x = -2;   /*You can move cube alone */
const spheregeo = new THREE.SphereGeometry(2,20,20);    
const spheremat = new THREE.MeshBasicMaterial({color:"violet"});
const sphere =new THREE.Mesh(spheregeo,spheremat);
sphere.position.x = 4;   /*You can move sphere alone*/
const group= new THREE.Group();
group.add(cube);
group.add(sphere);
group.position.x = -2;   /*you can move both the positions */             
scene.add(group);
camera.position.z = 8;
const canvas = document.querySelector("canvas");
const renderer = new THREE.WebGLRenderer({ canvas: canvas });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.render(scene, camera);
/*function animate() {
    window.requestAnimationFrame(animate);
    cube.rotation.x += 0.2;
    cube.rotation.y += 0.01;
    cube.rotation.z += 0.001;
    renderer.render(scene, camera);
}
animate();*/
/* Exact way to animate */
let clock = new THREE.Clock();
function animate(){
    window.requestAnimationFrame(animate);
    cube.rotation.y = clock.getElapsedTime()*7;
    renderer.render(scene,camera);
}
animate();
