// Smooth Scroll Animation

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

  sections.forEach((section) => {

    const sectionTop = section.getBoundingClientRect().top;

    if(sectionTop < window.innerHeight - 100){

      section.style.opacity = "1";
      section.style.transform = "translateY(0px)";

    }

  });

});

// Initial Hidden State

sections.forEach((section) => {

  section.style.opacity = "0";
  section.style.transform = "translateY(50px)";
  section.style.transition = "all 1s ease";

});


// Typing Effect

const text = [
  "Aspiring Data Scientist",
  "Web Developer",
  "Machine Learning Enthusiast"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type(){

  if(count === text.length){
    count = 0;
  }

  currentText = text[count];

  letter = currentText.slice(0, ++index);

  document.querySelector(".hero-content h3").textContent = letter;

  if(letter.length === currentText.length){

    count++;
    index = 0;

    setTimeout(type, 1500);

  }else{

    setTimeout(type, 100);

  }

})();

// Dark / Light Mode Toggle

const toggleBtn = document.getElementById("theme-toggle");

toggleBtn.addEventListener("click", () => {

  document.body.classList.toggle("light-mode");

  if(document.body.classList.contains("light-mode")){

    toggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';

  }else{

    toggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';

  }

});

// Certificate Popup

const popup = document.getElementById("certificate-popup");

const popupImg = document.getElementById("popup-img");

const closeBtn = document.getElementById("close-btn");

function openCertificate(imageSrc){

  popup.style.display = "flex";

  popupImg.src = imageSrc;
}

// Close Popup

closeBtn.addEventListener("click", () => {

  popup.style.display = "none";

});

// Close when clicking outside image

popup.addEventListener("click", (e) => {

  if(e.target === popup){

    popup.style.display = "none";

  }

});

// Back To Top Button

const topBtn = document.getElementById("top-btn");

window.addEventListener("scroll", () => {

  if(window.scrollY > 300){

    topBtn.classList.add("show");

  }else{

    topBtn.classList.remove("show");

  }

});

topBtn.addEventListener("click", () => {

  window.scrollTo({
    top:0,
    behavior:"smooth"
  });

});