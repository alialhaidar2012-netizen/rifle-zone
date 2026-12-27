import {delta} from './main.js';
import {camera} from './main.js';
import { renderer } from './main.js';

camera.rotation.order = 'XYZ';

let mausX = 0;
let mausY = 0;

const  sensitivity = 2;

document.addEventListener('click', () => {
  renderer.domElement.requestPointerLock();
  mausX = 0;
  mausY = 0;
});

document.addEventListener('mousemove', (event) => {
  if(document.pointerLockElement === renderer.domElement){
    mausX = event.movementX * 0.002;
    mausY = event.movementY * 0.002;
  }
});

export function convertMovements(){
  let directionX = mausX * sensitivity;
  let directionY = mausY * sensitivity;
  
  if (directionY > 0){
   directionY = Math.min(mausY * sensitivity, Math.PI/2);
  
  }else if(directionY < 0){
   directionY = Math.max(mausY * sensitivity, -(Math.PI/2)); 
  }

  camera.rotation.x -= directionX;
  camera.rotation.y -= directionY;
}