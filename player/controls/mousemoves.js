import {camera} from '../../main.js';
import { renderer } from '../../main.js';

let mouseX = 0;
let mouseY = 0;

const  sensitivity = 2;

document.addEventListener('click', () => {
  renderer.domElement.requestPointerLock();
  mouseX = 0;
  mouseY = 0;
});

document.addEventListener('mousemove', (event) => {
  if(document.pointerLockElement === renderer.domElement){
    mouseX = event.movementX * 0.002;
    mouseY = event.movementY * 0.002;
  }
});

export function convertMovements(){
  let directionX = mouseY * sensitivity; //thats not as in 2D(you move along the axis), here in 3D it rotatetes on the axis
  let directionY = mouseX * sensitivity; //thats not as in 2D(you move along the axis), here in 3D it rotatetes on the axis
  
  //make a limit for rotation
const limit = Math.PI / 2 - 0.1; // a bit under 90 degrees to avoid Gimbal Lock

camera.rotation.x = Math.max(-limit, Math.min(limit, camera.rotation.x));

  camera.rotation.x -= directionX;
  camera.rotation.y -= directionY;
  
  //reset so that it doesn't rotates every frame although the mouse doesn't moves
  mouseX = 0;
  mouseY = 0;
}