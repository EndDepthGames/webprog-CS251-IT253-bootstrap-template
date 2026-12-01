// get all the nav links for my web
var navLinks = document.getElementsByClassName("nav-link");

// when you click a link, it turns white (is active) and the others don't
for (var i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function () {
    // take active off every link
    for (var j = 0; j < navLinks.length; j++) {
      navLinks[j].classList.remove("active");
    }
    // put active on the one I clicked
    this.classList.add("active");

    // close the menu 
    var menu = document.getElementById("navbarSupportedContent");
    if (menu.classList.contains("show")) {
      menu.classList.remove("show");
    }
  });
}
