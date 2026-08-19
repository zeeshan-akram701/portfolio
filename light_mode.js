var light=document.getElementById("light-mode");

//stores into the local torage 
var savedTheme= localStorage.getItem("theme");
if(savedTheme==="light"){
    document.body.classList.add("light-m");
    light.textContent="Dark";
}
else{
    light.textContent="Light";
}


light.addEventListener("click",function(){
    document.body.classList.toggle("light-m");
    //check which theme is active and live 
    if(document.body.classList.contains("light-m")){
        localStorage.setItem("theme","light");
        light.textContent="Dark";
    }
    else{
        localStorage.setItem("theme","dark");
        light.textContent="Light";
    }

    // light.textContent=document.body.classList.contains("light-m")?"dark":"light";
});



