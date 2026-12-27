import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.118/build/three.module.js';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.118/examples/jsm/loaders/GLTFLoader.js';
import {camera} from '../main.js';

export function loadRifle(camera){
  const rifleLoader = new GLTFLoader();
  
  rifleLoader.load(
    './player/rifle_textures/rifle.glb'
  );
  
  (rifle) => {
  const rifle = gltf.scene;

  rifle.postition.set(0.35, -0.35, -0.8);
  rifle.rotation.set(0, Math.PI / 2, 0);
  rifle.scale.set(0.5, 0.5, 0.5);

  camera.add(rifle); //we want to have a ego-perspective
  },
  (error) => {
    console.error('The rifle could not be loaded', error);
  }
}