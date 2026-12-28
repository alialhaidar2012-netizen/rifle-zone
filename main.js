import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.118/build/three.module.js';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.118/examples/jsm/loaders/GLTFLoader.js';

import { setLights } from './world/light.js'; 
import { loadTexture } from './world/ground.js';
import {convertMovements} from './player/controls/mousemoves.js'
const clock = new THREE.Clock();

export const scene = new THREE.Scene(); 
export const renderer = new THREE.WebGLRenderer();
export let delta;
export const camera = new THREE.PerspectiveCamera(90, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.rotation.order = 'YXZ';

setLights(scene);
loadTexture(scene);

let mixer;

renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

camera.position.set(0, 17, 5);


function animate(){
   requestAnimationFrame(animate);
   
   delta = clock.getDelta();
   if(mixer){
    mixer.update(delta);
   }
    
   convertMovements();

   renderer.render(scene, camera);
}
animate();