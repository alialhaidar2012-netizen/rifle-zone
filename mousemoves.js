import {delta} from './main.js';
import {camera} from './main.js';
import { renderer } from './main.js';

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
    mouseX = event.movementY * 0.002; //thats not as in 2D(you move along the axis), here in 3D it rotatetes on the axis
    mouseY = event.movementX * 0.002; //thats not as in 2D(you move along the axis), here in 3D it rotatetes on the axis
  }
});

export function convertMovements(){
camera.rotation.order = 'YXZ';
  let directionX = mouseY * sensitivity; //thats not as in 2D(you move along the axis), here in 3D it rotatetes on the axis
  let directionY = mouseX * sensitivity; //thats not as in 2D(you move along the axis), here in 3D it rotatetes on the axis
  
  //make a limit for rotation
  if (directionX > 0){
   directionX = Math.min(mouseY * sensitivity, Math.PI/2);
  
  }else if(directionX < 0){
   directionX = Math.max(mouseY * sensitivity, -(Math.PI/2)); 
  }

  camera.rotation.x -= directionX;
  camera.rotation.y -= directionY;
  
  //reset so that it doesn't rotates every frame although the mouse doesn't moves
  mouseX = 0;
  mouseY = 0;
}