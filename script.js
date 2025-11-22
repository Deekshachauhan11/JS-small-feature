let hour = document.querySelector("#hour");
let min = document.querySelector("#min");
let sec = document.querySelector("#sec");

let btn = document.querySelector("#start");
let sbtn = document.querySelector("#stop");
let reset = document.querySelector("#reset")

let hou = 0;
let minutes = 0;
let pal = 0;
let timer;

btn.addEventListener("click", function () {
  if (timer) return;

  timer = setInterval(function (val) {
    pal++;
    sec.innerHTML = pal;
    if (pal === 60) {
      pal = 0;
      minutes++;
      min.innerHTML = minutes;
    }
    if (minutes === 60) {
      minutes = 0;
      hou++;
      hour.innerHTML = hou;
    }
    if (hou === 24) {
      hou = 0;
      hour.innerHTML = hou;
    }
  }, 1000);
});


sbtn.addEventListener("click",function(){
    clearInterval(timer)
    timer = null;
})

reset.addEventListener("click", function(){
    clearInterval(timer)
    timer = null;


    hou = 0
    minutes = 0
    pal = 0

    hour.innerHTML = "00"
    min.innerHTML = "00"
    sec.innerHTML = "00"
})