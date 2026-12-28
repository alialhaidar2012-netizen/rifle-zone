document.addEventListener("keydown", (event)=> {
    if(event.code === 'keyW') goForwards();  //use event.code as a more modern version instead of event.which
    if(event.code === 'keyS') goBackwards();
    if(event.code === 'Space' && !event.repeat) jump(); //"!event.repeat" prevents repeated jumps while holding space
});

document.addEventListener("keyup", (event)=> {
    if(event.code === 'keyW') goForwards();  //use event.code as a more modern version instead of event.which
    if(event.code === 'keyS') goBackwards();
});

function goForwards(){
   
}

function goBackwards(){

}

function jump(){

}