let startbtn = document.getElementById('stbtn');
let stopbtn = document.getElementById('stopbtn');
let resetbtn = document.getElementById('resetbtn');
let displaytime = document.querySelector('.timedisplay');

let msec = 0;
let secs = 0;
let mins = 0;
let timerid = null;

 function start(){
    msec++;
    if(msec == 100){
        msec = 0;
        secs++;
        if(secs == 60){
            secs = 0;
            mins++;
        }

    }
     displaytime.innerHTML = `${mins}:${secs}:${msec}`;
 }

 startbtn.addEventListener('click', ()=>{
    if(timerid !== null){
        clearInterval(timerid);
    }
    timerid = setInterval(start, 10);
 })

 stopbtn.addEventListener('click', ()=>{
    clearInterval(timerid);
 })

 resetbtn.addEventListener('click', ()=>{
    clearInterval(timerid);
    msec = 0;
    secs = 0;
    mins = 0;
     displaytime.innerHTML = '00 : 00 : 00';
 })

