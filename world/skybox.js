import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.118/build/three.module.js';
import { scene } from '../main.js';

function loadSkybox(){
const cubeTextureLoader = new THREE.CubeTextureLoader();

const textures = cubeTextureLoader.load([
  './world/textures/skybox/posx.jpg',
  './world/textures/skybox/negx.jpg',
  './world/textures/skybox/posy.jpg',
  './world/textures/skybox/negy.jpg',
  './world/textures/skybox/posz.jpg',
  './world/textures/skybox/negz.jpg'
]);

scene.background = textures;
}

loadSkybox();