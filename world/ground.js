import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.118/build/three.module.js';
import {scene} from '../main.js';

export function loadTexture(scene){
const textureLoader = new THREE.TextureLoader();

const grassTexture = textureLoader.load(
    './world/textures/ground/grass_texture.png' 
);

grassTexture.wrapS = THREE.RepeatWrapping; //set tiles on this axe
grassTexture.wrapT = THREE.RepeatWrapping; // set tiles on this axe
grassTexture.repeat.set(20, 20);
grassTexture.wrapS = THREE.sRGBEncoding; //more lightness

scaleGround(grassTexture);
}

function scaleGround(grassTexture){
  const groundSquares = new THREE.PlaneGeometry(400, 400);
  const material = new THREE.MeshStandardMaterial({map: grassTexture}); //map is like a pattern to use and MeshStandardMaterial makes the right surface

  const ground = new THREE.Mesh(groundSquares, material); //combinies geometry (shape) and material(look) into a 3D object 

  setPostition(ground);
}

function setPostition(ground){
  ground.rotation.x = -(Math.PI/2); //the "-" is so that the ground is directed too us
  scene.add(ground);
  console.log("ground added to the scene");
}