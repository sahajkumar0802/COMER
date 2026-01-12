const navList = document.querySelector(".navlist");
const hamburger = document.querySelector(".hamburger");
const icon = hamburger.querySelector("i");

hamburger.addEventListener("click", () => {
    icon.classList.toggle("fa-xmark");
  navList.classList.toggle("navlist-active");

  icon.classList.toggle("fa-bars");
  
});


