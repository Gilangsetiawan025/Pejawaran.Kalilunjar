// ===============================
// HAMBURGER MENU
// ===============================
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

if (hamburger && navLinks) {
  hamburger.addEventListener("click", function (e) {
    e.stopPropagation();
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("active");
  });
}

// ===============================
// DROPDOWN GEOGRAFIS
// ===============================
const dropdown = document.querySelector(".dropdown");
const dropdownToggle = document.querySelector(".dropdown-toggle");

if (dropdown && dropdownToggle) {

  // klik tombol geografis
  dropdownToggle.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();

    dropdown.classList.toggle("active");
  });

  // klik di luar → tutup dropdown
  document.addEventListener("click", function () {
    dropdown.classList.remove("active");
  });

  // cegah klik isi dropdown nutup
  dropdown.addEventListener("click", function (e) {
    e.stopPropagation();
  });

  // reset saat reload
  window.addEventListener("load", function () {
    dropdown.classList.remove("active");
  });
}
