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




//////////////////////////////////typing effect code for the hero section ///////////////////


const typingText = document.querySelector("#typing-content");

const words = [
    "Web Developer",
    "Frontend Developer",
    "Full Stack Developer",
    "JavaScript Developer"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;


function typeEffect() {

    const currentWord = words[wordIndex];


    // Typing
    if (!isDeleting) {

        typingText.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

    }


    // Deleting
    else {

        typingText.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

    }


    // Finished typing
    if (!isDeleting && charIndex === currentWord.length) {

        isDeleting = true;

    }


    // Finished deleting
    if (isDeleting && charIndex === 0) {

        isDeleting = false;

        wordIndex =
            (wordIndex + 1) % words.length;

    }


    setTimeout(
        typeEffect,
        isDeleting ? 90 : 130
    );

}


typeEffect();


//////////////////////////////////////scroll reveal animation //////////////////////////

const revealElements =
    document.querySelectorAll(".reveal");


const observer = new IntersectionObserver(
    function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    }
);


revealElements.forEach(function(element) {

    observer.observe(element);

});


/////////////////////////////////search input field for the projects section //////////////////////////

const searchInput =
    document.querySelector("#project-search");

const projectCards =
    document.querySelectorAll(".project-card");


searchInput.addEventListener("input", function () {

    const searchValue =
        searchInput.value.toLowerCase();


    projectCards.forEach(function (card) {

        const cardText =
            card.textContent.toLowerCase();


        const matches =
            cardText.includes(searchValue);


        if (matches) {

            card.style.display = "";

        } else {

            card.style.display = "none";

        }

    });

});



////////////////////////////////github project integration code for the projects section ////////////////

const githubContainer =
    document.querySelector("#github-projects-container");


async function getGitHubRepos() {

    try {

        const response =
            await fetch(
                "https://api.github.com/users/zeeshan-akram701/repos"
            );


        if (!response.ok) {

            throw new Error(
                "Failed to fetch GitHub repositories"
            );

        }


        const data =
            await response.json();


        githubContainer.innerHTML = "";


        data.forEach(function (repo) {

            const card =
                document.createElement("div");


            card.classList.add("github-card");


            card.innerHTML = `

                <h3>
                    ${repo.name}
                </h3>

                <p>
                    ${
                        repo.description ||
                        "No description available."
                    }
                </p>

                <p>
                    Language:
                    ${repo.language || "Not specified"}
                </p>

                <a
                    href="${repo.html_url}"
                    target="_blank"
                    rel="noopener noreferrer">

                    View on GitHub

                </a>

            `;


            githubContainer.appendChild(card);

        });


    } catch (error) {

        console.error(error);

        githubContainer.innerHTML =
            "<p>Unable to load GitHub projects.</p>";

    }

}


getGitHubRepos();