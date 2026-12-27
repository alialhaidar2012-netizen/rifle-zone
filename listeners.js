import {renderer} from 'main.js';

document.addEventListener('mousemove', (event) => {
  if(document.pointerLockElement === renderer.domElement){
    mausX = event.movementX * 0.002;
    mausY = event.movementY * 0.002;
  }
});

document.addEventListener('click', () => {
  renderer.domElement.requestPointerLock();
  mausX = 0;
  mausY = 0;
});