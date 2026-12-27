import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.118/build/three.module.js';
import {scene} from '../main.js';

export function setLights(scene){

const primaryLight = new THREE.AmbientLight(0xecedd5, 0.8);
scene.add(primaryLight);

const seconderyLight = new THREE.DirectionalLight(0x6ef5a2, 0.3);
seconderyLight.position.set(0,0,0);
scene.add(seconderyLight);

console.log("lights are added");
}