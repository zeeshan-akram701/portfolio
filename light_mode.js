var light=document.getElementById("light-mode");
light.addEventListener("click",function(){
    document.body.classList.toggle("light-m");
    light.textContent=document.body.classList.contains("light-m")?"dark":"light";
});

