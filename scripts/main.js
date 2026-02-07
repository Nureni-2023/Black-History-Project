document.addEventListener("DOMContentLoaded", () => {
  console.log("Website Loaded");

  // Smooth Scroll for Navigation Links
  document.querySelectorAll("nav ul li a").forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.querySelector(e.target.getAttribute("href"));
      target.scrollIntoView({ behavior: "smooth" });
    });
  });
});
