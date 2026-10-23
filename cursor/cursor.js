var main = document.querySelector('main')
var cursor = document.querySelector("#cursor")

main.addEventListener('mousemove', function(det){

    cursor.style.left = det.x + 'px';
     cursor.style.top = det.y + 'px';

    
})