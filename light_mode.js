var light=document.getElementById("light-mode");
light.addEventListener("click",function(){
    document.body.classList.toggle("light-mode");
    light.textContent=document.body.classList.contains("light-mode")?"dark":"light";
});

