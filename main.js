import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.118/build/three.module.js';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.118/examples/jsm/loaders/GLTFLoader.js';

import { setLights } from './world/light.js'; 
import { loadTexture } from './world/ground.js';

export const scene = new THREE.Scene(); 
export const renderer = new THREE.WebGLRenderer();

const clock = new THREE.Clock();
const camera = new THREE.PerspectiveCamera(90, window.innerWidth / window.innerHeight, 0.1, 1000);

setLights(scene);
loadTexture(scene);

let mixer;

renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

camera.position.set(0, 17, 5);


function animate(){
   requestAnimationFrame(animate);

   let delta = clock.getDelta();
   
   if(mixer){
    mixer.update(delta);
   }
    
   controls.update();
   renderer.render(scene, camera);
}
animate();