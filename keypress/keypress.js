

var body = document.querySelector('body');
var h2 = document.querySelector("h2");
var box = document.querySelector('.box');


body.addEventListener('keypress', function(dets){
    h2.innerHTML = dets.code
    
})