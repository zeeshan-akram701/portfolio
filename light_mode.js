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


/////////////////////////////////////////////////////////////////

// mobile navbar menu toggle

const menuToggle = document.querySelector("#menu-toggle");

const navRight = document.querySelector("nav .right");

const menuIcon = menuToggle.querySelector("i");

const navLinks = document.querySelectorAll("nav .right a");


// Toggle mobile menu

menuToggle.addEventListener("click", function () {

    navRight.classList.toggle("active");


    // Check menu state

    if (navRight.classList.contains("active")) {

        menuIcon.classList.remove("fa-bars");

        menuIcon.classList.add("fa-xmark");

        menuToggle.setAttribute(
            "aria-label",
            "Close navigation"
        );

    } else {

        menuIcon.classList.remove("fa-xmark");

        menuIcon.classList.add("fa-bars");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation"
        );

    }

});


// Close menu after clicking a link

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navRight.classList.remove("active");

        menuIcon.classList.remove("fa-xmark");

        menuIcon.classList.add("fa-bars");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation"
        );

    });

});
