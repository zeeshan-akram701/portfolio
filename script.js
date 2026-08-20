//proejcts filtering sections javascript

const filterButtons = document.querySelectorAll(".filter-btn");

const projects =
  document.querySelectorAll(".project-item");


filterButtons.forEach((button) => {

  button.addEventListener("click", () => {

    // Remove active class
    filterButtons.forEach((btn) => {

      btn.classList.remove("active");

    });


    // Add active class
    button.classList.add("active");


    // Get selected category
    const filter =
      button.dataset.filter;


    projects.forEach((project) => {

      const category =
        project.dataset.category;


      if (
        filter === "all" ||
        category === filter
      ) {

        project.style.display = "block";

      } else {

        project.style.display = "none";

      }

    });

  });

});

////////////////////////////////// back to top button //////////////////////////////
const backToTop = document.querySelector("#back-to-top");


// Show / hide button
window.addEventListener("scroll", function () {

    if (window.scrollY > 500) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});


// Scroll to top
backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});