const button=document.getElementById('confettiButton');
button.addEventListener('click',()=>{
confetti({
    particleCount:120, angle:60, spread: 100, origin:{x:0.5,y:0.5},
    colors:['#ff6f61, #4a90e2, #50c878']
});
confetti({
    particleCount:120, angle:60, spread: 100, origin:{x:0.5,y:0.5},
    colors:['#ff6f61, #4a90e2, #50c878']
});
});